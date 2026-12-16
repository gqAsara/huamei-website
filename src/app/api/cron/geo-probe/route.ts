import { NextResponse, type NextRequest } from "next/server";
import { after } from "next/server";
import { createClient } from "@sanity/client";
import { ENGINES, probeEngine, type Engine } from "@/lib/geo/engines";
import { analyzeCitations, type CompetitorDef } from "@/lib/geo/citations";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300; // 5 min cap per Vercel function invocation

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
const writeToken = process.env.SANITY_WRITE_TOKEN;
const cronSecret = process.env.CRON_SECRET;
const adminPassword = process.env.ADMIN_PASSWORD;

const DEFAULT_BATCH_SIZE = 10;
const MAX_BATCH_SIZE = 25;

type PromptDoc = { _id: string; text: string };
type CompetitorDoc = { brand: string; domains: string[] };

function client() {
  if (!projectId || !writeToken) {
    throw new Error("Sanity write env not configured");
  }
  return createClient({
    projectId,
    dataset,
    apiVersion: "2025-01-01",
    token: writeToken,
    useCdn: false,
  });
}

function isAuthorized(req: NextRequest): boolean {
  if (!cronSecret && !adminPassword) return true; // dev fallback
  const auth = req.headers.get("authorization") ?? "";
  if (cronSecret && auth === `Bearer ${cronSecret}`) return true;
  if (adminPassword && auth.startsWith("Basic ")) {
    try {
      const decoded = atob(auth.slice(6));
      const presentedPass = decoded.split(":").slice(1).join(":");
      if (presentedPass === adminPassword) return true;
    } catch {
      // fall through
    }
  }
  const url = new URL(req.url);
  if (cronSecret && url.searchParams.get("secret") === cronSecret) return true;
  return false;
}

async function processOne(
  c: ReturnType<typeof client>,
  prompt: PromptDoc,
  competitors: CompetitorDef[],
  engine: Engine,
) {
  const result = await probeEngine(engine, prompt.text);
  const analysis = analyzeCitations(result.text, result.citedUrls, competitors);
  await c.create({
    _type: "geoRun",
    prompt: { _type: "reference", _ref: prompt._id },
    promptText: prompt.text,
    engine,
    model: result.model,
    runAt: new Date().toISOString(),
    responseText: result.text,
    citedUrls: result.citedUrls,
    ourDomainCited: analysis.ourDomainCited,
    ourBrandMentioned: analysis.ourBrandMentioned,
    ourCitationContext: analysis.ourCitationContext,
    competitorsCited: analysis.competitorsCited,
    error: result.error,
  });
  return !result.error;
}

async function runProbes(
  c: ReturnType<typeof client>,
  prompts: PromptDoc[],
  competitors: CompetitorDoc[],
  engines: Engine[],
) {
  const results = await Promise.allSettled(
    prompts.flatMap((prompt) =>
      engines.map((engine) => processOne(c, prompt, competitors, engine)),
    ),
  );
  const valid = results.filter((r) => r.status === "fulfilled" && r.value).length;
  const failures = results.length - valid;
  if (failures) console.warn(`[geo-probe] ${failures}/${results.length} failed`);
  return { ok: failures === 0, runs: results.length, valid, failures };
}

/**
 * Fire the next batch in the chain. Uses Bearer CRON_SECRET so the
 * recipient route authorizes server-to-server regardless of how the
 * current invocation was authenticated.
 *
 * The kickoff fetch is wrapped in `next/server`'s `after()` so Vercel
 * keeps the outbound TCP connection alive *past* the response. Without
 * `after()`, cron-triggered runs would freeze the function instance
 * the moment the handler returns, killing the unawaited fetch before
 * the TCP handshake completes — manifesting as "first batch ran, no
 * chain links followed" (the 5/14–5/25 silent-chain pattern; see
 * ADR-0010).
 */
function kickNextBatch(req: NextRequest, nextOffset: number, batchSize: number, engineFilter: string | null) {
  if (!cronSecret) {
    console.warn("[geo-probe] cron secret missing — cannot chain to next batch");
    return false;
  }
  const url = new URL(req.url);
  url.searchParams.set("offset", String(nextOffset));
  url.searchParams.set("batchSize", String(batchSize));
  if (engineFilter) url.searchParams.set("engine", engineFilter);
  url.searchParams.delete("secret");
  url.searchParams.delete("promptId"); // don't carry the single-prompt filter into batches
  const target = url.toString();
  after(async () => {
    try {
      const res = await fetch(target, {
        method: "POST",
        headers: { Authorization: `Bearer ${cronSecret}` },
      });
      if (!res.ok) console.warn(`[geo-probe] chain failed offset=${nextOffset}: ${res.status}`);
    } catch (err) {
      console.warn("[geo-probe] chain fetch error", err);
    }
  });
  return true;
}

export async function GET(req: NextRequest) {
  return run(req);
}

export async function POST(req: NextRequest) {
  return run(req);
}

async function run(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }

  const url = new URL(req.url);
  const promptIdFilter = url.searchParams.get("promptId");
  const engineFilter = url.searchParams.get("engine") as Engine | null;
  if (engineFilter !== null && !ENGINES.includes(engineFilter)) {
    return NextResponse.json({ ok: false, error: "invalid engine" }, { status: 400 });
  }
  const engines = engineFilter ? [engineFilter] : ENGINES;

  // Vercel's scheduled GET runs one rotating sample. The admin "Run all"
  // button uses POST, which retains explicit pagination and self-chaining.
  const daily = req.method === "GET" && !url.searchParams.has("offset");
  const start = Number(url.searchParams.get("offset") ?? 0);
  const size = Number(url.searchParams.get("batchSize") ?? DEFAULT_BATCH_SIZE);
  if (!Number.isSafeInteger(start) || start < 0 || !Number.isSafeInteger(size) || size < 1) {
    return NextResponse.json({ ok: false, error: "invalid batch parameters" }, { status: 400 });
  }
  const batchSize = Math.min(req.method === "GET" ? DEFAULT_BATCH_SIZE : MAX_BATCH_SIZE, size);

  let c;
  try {
    c = client();
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : String(err) },
      { status: 500 },
    );
  }

  const [prompts, competitors] = await Promise.all([
    promptIdFilter
      ? c.fetch<PromptDoc[]>(`*[_type=="geoPrompt" && _id==$id]{ _id, text }`, { id: promptIdFilter })
      : c.fetch<PromptDoc[]>(
          `*[_type=="geoPrompt" && isActive==true] | order(priority asc, _createdAt asc, _id asc){ _id, text }`,
        ),
    c.fetch<CompetitorDoc[]>(`*[_type=="geoCompetitor" && isActive==true]{ brand, domains }`),
  ]);

  if (promptIdFilter) {
    if (!prompts.length) {
      return NextResponse.json({ ok: false, error: "prompt not found" }, { status: 404 });
    }
    const summary = await runProbes(c, prompts, competitors, engines);
    return NextResponse.json(
      { ...summary, mode: "single-prompt", promptId: promptIdFilter },
      { status: summary.valid ? 200 : 502 },
    );
  }

  const total = prompts.length;
  if (!total) {
    return NextResponse.json({ ok: false, runs: 0, valid: 0, error: "no active prompts" }, { status: 503 });
  }
  if (start >= total) {
    return NextResponse.json({ ok: false, total, error: "offset out of range" }, { status: 400 });
  }

  // Move forward by one batch each UTC day. Wrap inside a batch so a
  // 51-prompt pool has ten unique prompts per day and full coverage in six days.
  const day = Math.floor(Date.now() / 86_400_000);
  const offset = daily ? (day * batchSize) % total : start;
  const batch = prompts.slice(offset, offset + batchSize);
  if (daily && batch.length < Math.min(batchSize, total)) {
    batch.push(...prompts.slice(0, Math.min(batchSize, total) - batch.length));
  }

  const summary = await runProbes(c, batch, competitors, engines);
  const nextOffset = offset + batch.length;
  const remaining = daily ? 0 : total - nextOffset;
  // Stop a failed manual sweep before it spends more on later batches.
  const shouldChain = req.method === "POST" && remaining > 0 &&
    url.searchParams.get("chain") !== "0" && summary.valid > 0;
  const chained = shouldChain && kickNextBatch(req, nextOffset, batchSize, engineFilter);

  return NextResponse.json({
    ...summary,
    ok: summary.ok && (!shouldChain || chained),
    mode: daily ? "daily" : "batched",
    processed: batch.length,
    offset,
    nextOffset: remaining ? nextOffset : null,
    total,
    remaining,
    done: remaining === 0,
    chained,
  }, { status: summary.valid === 0 ? 502 : shouldChain && !chained ? 503 : 200 });
}
