// Live mode, only ever against a fake Supabase REST server on 127.0.0.1 started here.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import path from "node:path";
import { assertIsolatedHome, FIXTURES, runCli, fakeAnonKey, fakeServiceKey, fakeSecretKey, fakePublishableKey, fakeJwt, mapDir, find } from "./helpers.mjs";
import { checkKey, liveCheck, mergeLive } from "../src/live.mjs";
import { finalize } from "../src/map.mjs";

assertIsolatedHome();

let server;
let base;
const requests = [];
// Per-table answers: rows visible, refused, missing. Anything else: 0 rows.
const TABLES = { profiles: { status: 200, count: 42 }, orders: { status: 200, count: 0 }, health_notes: { status: 401 }, kyc_records: { status: 200, count: 3 } };

before(async () => {
  server = http.createServer((req, res) => {
    const u = new URL(req.url, "http://127.0.0.1");
    requests.push({ method: req.method, path: u.pathname, search: u.search, query: [...u.searchParams.entries()], headers: { ...req.headers } });
    const name = decodeURIComponent(u.pathname.replace(/^\/rest\/v1\//, ""));
    const t = TABLES[name] ?? { status: 404 };
    const headers = { "content-type": "application/json" };
    if (t.status === 200) headers["content-range"] = `*/${t.count}`;
    res.writeHead(t.status, headers);
    // A body that would be row data, so a test notices if it is ever read. HEAD responses never carry it.
    res.end(req.method === "HEAD" ? undefined : JSON.stringify([{ email: "row-data@example.invalid" }]));
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => new Promise((r) => server.close(r)));

test("service key refused: a service_role JWT, an sb_secret_ key, other roles and junk", () => {
  assert.deepEqual(checkKey(fakeServiceKey()), { ok: false, reason: "secret-key" });
  assert.deepEqual(checkKey(fakeSecretKey()), { ok: false, reason: "secret-key" });
  assert.deepEqual(checkKey(fakeJwt({ role: "authenticated" })), { ok: false, reason: "not-anon" });
  assert.deepEqual(checkKey(fakeJwt({ ref: "x" })), { ok: false, reason: "not-anon" });
  assert.equal(checkKey("eyJnot.a.jwt").ok, false);
  assert.equal(checkKey("").ok, false);
  assert.equal(checkKey("hello").ok, false);
  assert.equal(checkKey(fakeAnonKey()).ok, true);
  assert.equal(checkKey(fakePublishableKey()).ok, true);
});

test("service key refused: the CLI stops before any request and never prints the key", async () => {
  const before = requests.length;
  for (const key of [fakeServiceKey(), fakeSecretKey()]) {
    const r = await runCli([path.join(FIXTURES, "lovable-app"), "--live", "--mine", "--url", base, "--key", key]);
    assert.equal(r.code, 2);
    assert.match(r.stderr, /secret key/);
    assert.ok(!r.stdout.includes(key) && !r.stderr.includes(key));
  }
  // From the environment too.
  const r = await runCli([path.join(FIXTURES, "lovable-app"), "--live", "--mine", "--url", base], { env: { DATAMAP_SUPABASE_KEY: fakeServiceKey() } });
  assert.equal(r.code, 2);
  assert.equal(requests.length, before, "no request may reach the server with a refused key");
});

test("service key refused: liveCheck throws before fetching", async () => {
  let fetched = 0;
  await assert.rejects(liveCheck({ url: base, key: fakeServiceKey(), tables: [{ name: "profiles" }], fetcher: () => fetched++ }), /secret key/);
  assert.equal(fetched, 0);
});

test("live mode is owner only: no --mine, no request", async () => {
  const before = requests.length;
  const r = await runCli([path.join(FIXTURES, "lovable-app"), "--live", "--url", base, "--key", fakeAnonKey()]);
  assert.equal(r.code, 2);
  assert.match(r.stderr, /your own app/);
  assert.equal(requests.length, before);
});

test("live mode refuses addresses that aren't a project origin", async () => {
  for (const url of ["http://example.invalid", "https://user:pw@x.supabase.invalid", "https://x.supabase.invalid/rest/v1", "ftp://x"]) {
    const r = await runCli([path.join(FIXTURES, "lovable-app"), "--live", "--mine", "--url", url, "--key", fakeAnonKey()]);
    assert.equal(r.code, 2, url);
  }
});

test("row data never requested: every request is a HEAD count with limit=0 for a named table", async () => {
  const start = requests.length;
  const key = fakeAnonKey();
  const r = await runCli([path.join(FIXTURES, "lovable-app"), "--live", "--mine", "--url", base, "--key", key, "--json"]);
  assert.equal(r.code, 0, r.stderr);
  const seen = requests.slice(start);
  assert.ok(seen.length >= 5, "it asked about the tables the code names");
  for (const q of seen) {
    assert.equal(q.method, "HEAD");
    assert.match(q.path, /^\/rest\/v1\/[A-Za-z0-9_%-]+$/);
    assert.deepEqual(q.query, [["limit", "0"]], "only limit=0: no select, no filters, no order");
    assert.equal(q.headers.prefer, "count=exact");
    assert.equal(q.headers.range, undefined, "no Range header (that asks for rows)");
    assert.equal(q.headers.apikey, key);
    assert.equal(q.headers.authorization, `Bearer ${key}`);
  }
  assert.ok(!seen.some((q) => q.path === "/rest/v1/" || q.path === "/rest/v1"), "the table listing is never asked for");
  assert.ok(!r.stdout.includes(key), "the key is never printed");
  assert.ok(!r.stdout.includes("row-data@example.invalid"));
  const out = JSON.parse(r.stdout);
  const e = (n) => out.entries.find((x) => x.name === n && x.kind === "table");
  assert.equal(e("profiles").live.rows, 42);
  assert.equal(e("kyc_records").reach, "anyone", "rows visible to the public key widen signed-in to anyone");
  assert.equal(e("health_notes").live.answer, "refused");
  assert.equal(e("orders").reach, "anyone", "0 rows never narrows what the files show");
  assert.equal(out.mode, "code+live");
});

test("row data never requested: a publishable key goes in apikey only", async () => {
  const start = requests.length;
  const key = fakePublishableKey();
  const r = await runCli([path.join(FIXTURES, "lovable-app"), "--live", "--mine", "--url", base, "--json"], { env: { DATAMAP_SUPABASE_KEY: key } });
  assert.equal(r.code, 0, r.stderr);
  for (const q of requests.slice(start)) {
    assert.equal(q.method, "HEAD");
    assert.equal(q.headers.authorization, undefined);
    assert.equal(q.headers.apikey, key);
  }
});

test("live: 0 rows and no answer stay unknown for a table known only by name", async () => {
  const r = await mapDir(path.join(FIXTURES, "lovable-app"));
  const fetcher = async (url) => {
    const name = new URL(url).pathname.split("/").pop();
    if (name === "leads") return { status: 200, headers: new Headers({ "content-range": "*/0" }) };
    throw new Error("timeout");
  };
  const live = await liveCheck({ url: base, key: fakeAnonKey(), tables: [{ name: "leads" }, { name: "messages" }], fetcher });
  mergeLive(r, live);
  finalize(r);
  assert.equal(find(r, "leads").reach, "unknown");
  assert.equal(find(r, "leads").live.answer, "no-rows-visible");
  assert.equal(find(r, "messages").reach, "owner");
  assert.equal(find(r, "messages").live.answer, "no-answer");
});

test("live: redirects are not followed", async () => {
  let opts;
  await liveCheck({ url: base, key: fakeAnonKey(), tables: [{ name: "t" }], fetcher: async (u, o) => ((opts = o), { status: 302, headers: new Headers() }) });
  assert.equal(opts.redirect, "manual");
  assert.equal(opts.method, "HEAD");
});
