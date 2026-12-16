// node --test scripts/test-geo-probe.mjs
// Exercise the installed model adapter offline, including the serialized request.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { after, beforeEach, mock, test } from "node:test";
import "tsx/cjs";

const require = createRequire(import.meta.url);
const { NextRequest } = require("next/server");
const dataset = Array.from({ length: 51 }, (_, i) => ({ _id: String(i), text: "Question " + i }));
const env = {
  OPENROUTER_API_KEY: "test-only", CRON_SECRET: "test-only",
  SANITY_WRITE_TOKEN: "test-only", NEXT_PUBLIC_SANITY_PROJECT_ID: "mock-project",
};
const originals = Object.fromEntries(Object.keys(env).map(k => [k, process.env[k]]));
Object.assign(process.env, env);

let calls, writes, prompts, reply, followUps, rows;
mock.method(require("next/server"), "after", callback => followUps.push(callback));
mock.method(require("@sanity/client"), "createClient", () => ({
  async fetch(query, params) {
    if (query.includes('"geoCompetitor"')) return [];
    if (query.includes('"geoRun"')) return rows;
    assert.match(query, /"geoPrompt"/);
    return params?.id ? prompts.filter(p => p._id === params.id) : prompts;
  },
  async create(doc) { writes.push(doc); },
}));
mock.method(globalThis, "fetch", async (url, init) => {
  assert.equal(String(url), "https://openrouter.ai/api/v1/chat/completions");
  const body = JSON.parse(init.body);
  calls.push(body);
  return reply(body);
});
const { GET, POST } = require("../src/app/api/cron/geo-probe/route.ts");
const { computeShareOfVoice, getLatestRunsMatrix } = require("../src/lib/geo/queries.ts");

function answer(content = "See https://huamei.io/craft/rigid", reason = "stop") {
  return Response.json({
    choices: [{ index: 0, message: { role: "assistant", content }, finish_reason: reason }],
  });
}
function run(query = "", method = "GET") {
  const req = new NextRequest("https://example.test/api/cron/geo-probe" + query, {
    method, headers: { authorization: "Bearer test-only" },
  });
  return method === "POST" ? POST(req) : GET(req);
}
beforeEach(() => {
  calls = []; writes = []; followUps = []; rows = [];
  prompts = dataset;
  reply = () => answer();
});
after(() => {
  mock.restoreAll();
  for (const [key, value] of Object.entries(originals)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

test("six daily samples cover 51 questions without chaining or increasing batch size", async t => {
  const clock = t.mock.method(Date, "now", () => 0);
  const seen = new Set();
  for (let day = 0; day < 6; day++) {
    clock.mock.mockImplementation(() => Date.UTC(2026, 11, 16 + day));
    const r = await run();
    const result = await r.json();
    assert.equal(r.status, 200);
    assert.equal(result.ok, true);
    assert.equal(result.valid, 30);
    assert.equal(result.chained, false);
    const ids = new Set(writes.slice(-30).map(d => d.prompt._ref));
    assert.equal(ids.size, 10);
    ids.forEach(id => seen.add(id));
  }
  assert.equal(seen.size, 51);
  assert.equal(calls.length, 180);
  assert.ok(calls.every(c => c.max_tokens === 1024));
  assert.ok(writes.every(d => d.ourDomainCited));
  assert.equal(followUps.length, 0);
});

test("a small pool runs once per engine and invalid filters run nothing", async () => {
  prompts = dataset.slice(0, 3);
  assert.equal((await (await run("?batchSize=25")).json()).valid, 9);
  assert.equal((await run("?engine=unknown")).status, 400);
  assert.equal((await run("?batchSize=bad")).status, 400);
  assert.equal((await run("?promptId=unknown")).status, 404);
  prompts = [];
  assert.equal((await run()).status, 503);
  assert.equal(calls.length, 9);
});

test("empty and truncated output are failures without citations", async () => {
  reply = ({ model }) => model.includes("claude") ? answer("   ") :
    model.includes("openai") ? answer("https://huamei.io", "length") : answer();
  const result = await (await run("?promptId=2", "POST")).json();
  assert.equal(result.ok, false);
  assert.equal(result.failures, 2);
  assert.equal(result.valid, 1);
  assert.equal(writes.filter(d => d.error && !d.ourDomainCited).length, 2);
});

test("an all-error batch fails with no SDK retries and no next batch", async () => {
  reply = () => Response.json({ error: { message: "Unavailable" } }, { status: 503 });
  const r = await run("?batchSize=2", "POST");
  assert.equal(r.status, 502);
  const result = await r.json();
  assert.equal(result.ok, false);
  assert.equal(result.valid, 0);
  assert.equal(result.failures, 6);
  assert.equal(calls.length, 6);
  assert.equal(followUps.length, 0);
  assert.equal((await run("?promptId=1&engine=claude")).status, 502);
});

test("successful manual sweeps still queue the next batch", async () => {
  const result = await (await run("?batchSize=3&engine=openai", "POST")).json();
  assert.equal(result.valid, 3);
  assert.equal(result.chained, true);
  assert.equal(result.nextOffset, 3);
  assert.equal(followUps.length, 1);
});

test("non-branded answers exclude failed, blank and brand-prompted responses", async () => {
  rows = [
    { error: "quota", promptText: "supplier?", responseText: "" },
    { responseText: "   ", promptText: "supplier?" },
    { responseText: "Huamei", promptText: "Is Huamei a manufacturer?" },
  ];
  const unavailable = computeShareOfVoice(await getLatestRunsMatrix());
  assert.equal(unavailable.shareOfVoicePct, null);
  assert.equal(unavailable.failedRuns, 2);
  assert.equal(unavailable.brandedRuns, 1);
  rows.push({ responseText: "Huamei", promptText: "supplier?", ourBrandMentioned: true });
  assert.equal(computeShareOfVoice(await getLatestRunsMatrix()).shareOfVoicePct, 0);
  rows.push({ responseText: "https://huamei.io", promptText: "supplier?", ourDomainCited: true, ourBrandMentioned: true });
  const summary = computeShareOfVoice(await getLatestRunsMatrix());
  assert.equal(summary.shareOfVoicePct, 50);
  assert.equal(summary.huameiMentioned, 1);
});
