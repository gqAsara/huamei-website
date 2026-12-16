import Link from "next/link";
import {
  getAllPrompts,
  getLatestRunsMatrix,
  dedupeMatrixToLatest,
  computeShareOfVoice,
  getRecentRunCount,
  type Prompt,
  type RunSummary,
} from "@/lib/geo/queries";
import { RunButton } from "./RunButton";
import "./geo.css";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "HuameiGEO",
  robots: { index: false, follow: false },
};

const ENGINES = ["claude", "openai", "perplexity"] as const;

function CitationCell({ r }: { r: RunSummary | undefined }) {
  if (!r) return <td className="cell empty">—</td>;
  if (r.error) {
    return (
      <td className="cell err" title={r.error}>
        ✗
      </td>
    );
  }
  if (r.ourDomainCited) return <td className="cell cited" title="Domain cited">●</td>;
  if (r.ourBrandMentioned) return <td className="cell mentioned" title="Brand mentioned (no link)">◐</td>;
  return <td className="cell missed" title="Not cited">○</td>;
}

function StageGroup({ label }: { label: string }) {
  return (
    <tr className="group">
      <td colSpan={ENGINES.length + 2} className="group-head">
        {label}
      </td>
    </tr>
  );
}

export default async function GeoDashboard({
  searchParams,
}: {
  searchParams: Promise<{ triggered?: string }>;
}) {
  const params = await searchParams;
  const justTriggered = params.triggered === "1";

  const [prompts, runsAll, recentRunsLast10Min] = await Promise.all([
    getAllPrompts(),
    getLatestRunsMatrix(),
    getRecentRunCount(600), // 10 min window for "probing now" indicator
  ]);

  const activeIds = new Set(prompts.filter((p) => p.isActive).map((p) => p._id));
  const latest = dedupeMatrixToLatest(runsAll.filter((r) => activeIds.has(r.promptId)));
  const sov = computeShareOfVoice(latest);
  const isProbing = recentRunsLast10Min > 0;

  // Index: promptId × engine → latest run
  const byKey = new Map<string, RunSummary>();
  for (const r of latest) byKey.set(`${r.promptId}::${r.engine}`, r);

  // Group prompts by stage
  const stages: { key: string; label: string }[] = [
    { key: "discovery", label: "Discovery" },
    { key: "evaluation", label: "Evaluation" },
    { key: "comparison", label: "Comparison" },
    { key: "decision", label: "Decision" },
    { key: "procurement", label: "Procurement" },
  ];
  const byStage = new Map<string, Prompt[]>();
  for (const p of prompts) {
    if (!p.isActive) continue;
    const arr = byStage.get(p.stage) ?? [];
    arr.push(p);
    byStage.set(p.stage, arr);
  }

  return (
    <main className="geo-wrap">
      <header className="geo-head">
        <h1>HuameiGEO</h1>
        <div className="geo-sub">
          {activeIds.size} active prompts · {ENGINES.length} engines · up to 10 prompts per day
        </div>
        <div className="geo-actions">
          <RunButton />
          <Link className="btn" href="/studio">↗ Manage prompts in Studio</Link>
          {isProbing ? (
            <span className="probing-indicator">
              <span className="dot" /> {recentRunsLast10Min} attempts in the last 10 minutes
            </span>
          ) : null}
        </div>
        {justTriggered ? (
          <div className="run-banner">
            Probe requested. Refresh this page to check the results.
          </div>
        ) : null}
      </header>

      <section className="geo-sov">
        <div className="geo-sov-row">
          <div className="metric">
            <div className="num">{sov.shareOfVoicePct === null ? "N/A" : `${sov.shareOfVoicePct}%`}</div>
            <div className="lbl">huamei.io cited in valid non-branded answers</div>
          </div>
          <div className="metric">
            <div className="num">{sov.huameiCited}</div>
            <div className="lbl">cited (domain link)</div>
          </div>
          <div className="metric">
            <div className="num">{sov.huameiMentioned}</div>
            <div className="lbl">brand mentioned without a link</div>
          </div>
          <div className="metric">
            <div className="num">{sov.totalRuns}</div>
            <div className="lbl">valid non-branded answers</div>
          </div>
        </div>
        <div className="geo-sub">
          Latest attempt per active prompt and engine in the last 7 days.
          Excluded {sov.failedRuns} failed or empty attempts and {sov.brandedRuns} branded answers.
        </div>
        {sov.competitorCounts.length > 0 ? (
          <div className="geo-comp">
            <span className="lbl">Top competitor citations:</span>
            {sov.competitorCounts.slice(0, 5).map((c) => (
              <span key={c.brand} className="chip">
                {c.brand} · {c.count}
              </span>
            ))}
          </div>
        ) : null}
      </section>

      <section className="geo-matrix">
        <table>
          <thead>
            <tr>
              <th className="th-prompt">Prompt</th>
              <th className="th-prio">P</th>
              {ENGINES.map((e) => (
                <th key={e} className="th-eng">{e}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {stages.map(({ key, label }) => {
              const list = byStage.get(key) ?? [];
              if (list.length === 0) return null;
              return (
                <>
                  <StageGroup key={`g-${key}`} label={label} />
                  {list.map((p) => (
                    <tr key={p._id}>
                      <td className="td-prompt">
                        <Link href={`/admin/geo/${encodeURIComponent(p._id)}`}>
                          {p.text}
                        </Link>
                      </td>
                      <td className="td-prio">{p.priority}</td>
                      {ENGINES.map((e) => (
                        <CitationCell key={e} r={byKey.get(`${p._id}::${e}`)} />
                      ))}
                    </tr>
                  ))}
                </>
              );
            })}
          </tbody>
        </table>
      </section>

      <footer className="geo-foot">
        <div>● cited &middot; ◐ mentioned &middot; ○ not cited &middot; ✗ error &middot; — no run in the last 7 days</div>
        <div>Click any prompt to see the full response from each engine.</div>
      </footer>
    </main>
  );
}
