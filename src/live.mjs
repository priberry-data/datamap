// Live mode: your own Supabase project, with its PUBLIC key. Owner only (--live --mine), like greenlitlab --mine.
//
// What it asks, per table name it already knows (from your code): one HEAD request to /rest/v1/<table>?limit=0 with
// `Prefer: count=exact`. A HEAD response has no body and limit=0 asks for no rows, so the answer is only a status and
// a row count, which a stranger with the same public key could already get. Nothing else is requested: no table
// listing, no column probes, no row contents, no writes, no sign-in.
//
// The key is checked before any connection is made. A service_role key, an sb_secret_ key, a JWT whose role isn't
// anon, or anything that doesn't look like a Supabase public key is refused. The key is never printed or stored.
const MAX_TABLES = 200;
const TIMEOUT_MS = 15000;

function jwtRole(key) {
  const parts = key.split(".");
  if (parts.length !== 3) return { ok: false };
  try {
    const payload = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
    if (!payload || typeof payload !== "object") return { ok: false };
    return { ok: true, role: typeof payload.role === "string" ? payload.role : null };
  } catch {
    return { ok: false };
  }
}

// -> { ok: true, kind: "jwt-anon" | "publishable" } or { ok: false, reason }
export function checkKey(key) {
  const k = String(key ?? "").trim();
  if (!k) return { ok: false, reason: "missing" };
  if (k.length > 4096 || /\s/.test(k)) return { ok: false, reason: "not-a-public-key" };
  if (/^sb_secret_/i.test(k)) return { ok: false, reason: "secret-key" };
  if (/^sb_publishable_[A-Za-z0-9_-]{8,}$/.test(k)) return { ok: true, kind: "publishable" };
  if (k.startsWith("eyJ")) {
    const r = jwtRole(k);
    if (!r.ok) return { ok: false, reason: "not-a-public-key" };
    if (r.role === "service_role" || r.role === "supabase_admin" || r.role === "postgres") return { ok: false, reason: "secret-key" };
    if (r.role !== "anon") return { ok: false, reason: "not-anon" };
    return { ok: true, kind: "jwt-anon" };
  }
  return { ok: false, reason: "not-a-public-key" };
}

export const KEY_REFUSALS = Object.freeze({
  missing: "Live mode needs your project's public (anon or publishable) key: pass --key or set DATAMAP_SUPABASE_KEY.",
  "secret-key": "That is a secret key (service_role or sb_secret_). Data Map never takes one: it skips every security rule. Use the public anon or publishable key. If the secret key was pasted somewhere it shouldn't be, rotate it in Supabase.",
  "not-anon": "That key's role isn't anon. Data Map takes only the public anon or publishable key.",
  "not-a-public-key": "That doesn't look like a Supabase public key (an anon JWT or an sb_publishable_ key).",
});

// The project address: https only (http only for this computer), no user name, password, path or query.
export function checkUrl(u) {
  let url;
  try {
    url = new URL(String(u ?? "").trim());
  } catch {
    return { ok: false, reason: "That isn't a web address. Use your project's address, like https://<project>.supabase.co" };
  }
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if (url.protocol !== "https:" && !(url.protocol === "http:" && local)) return { ok: false, reason: "The project address must start with https://" };
  if (url.username || url.password) return { ok: false, reason: "The project address must not hold a user name or password." };
  if ((url.pathname !== "/" && url.pathname !== "") || url.search || url.hash) return { ok: false, reason: "Use the project address only, like https://<project>.supabase.co, with no path." };
  return { ok: true, origin: url.origin };
}

export const MINE_REQUIRED = "Live mode runs only on your own app. Add --mine to say this project is yours: checking someone else's database without permission isn't OK.";

// tables: [{ schema, name }] (only schema public is asked; others aren't served by default and are listed as not asked).
// -> { asked, results: Map<name, { status, rows, answer }>, notAsked: [...], keyRejected, requests }
export async function liveCheck({ url, key, tables, fetcher = globalThis.fetch, timeoutMs = TIMEOUT_MS }) {
  const k = checkKey(key);
  if (!k.ok) throw Object.assign(new Error(KEY_REFUSALS[k.reason]), { code: "key-refused", reason: k.reason });
  const u = checkUrl(url);
  if (!u.ok) throw Object.assign(new Error(u.reason), { code: "url-refused" });
  const headers = { apikey: key.trim(), prefer: "count=exact", accept: "application/json" };
  if (k.kind === "jwt-anon") headers.authorization = `Bearer ${key.trim()}`;
  const names = [...new Set(tables.filter((t) => (t.schema ?? "public") === "public").map((t) => t.name))].sort();
  const notAsked = tables.filter((t) => (t.schema ?? "public") !== "public").map((t) => `${t.schema}.${t.name}`);
  const asked = names.slice(0, MAX_TABLES);
  if (names.length > MAX_TABLES) notAsked.push(`${names.length - MAX_TABLES} more tables (cap ${MAX_TABLES})`);
  const results = new Map();
  for (const name of asked) {
    const target = `${u.origin}/rest/v1/${encodeURIComponent(name)}?limit=0`;
    let status = 0;
    let range = "";
    try {
      const res = await fetcher(target, { method: "HEAD", headers, redirect: "manual", signal: AbortSignal.timeout(timeoutMs) });
      status = res.status;
      range = res.headers?.get?.("content-range") ?? "";
    } catch {
      status = 0;
    }
    const m = /\/(\d+)$/.exec(range);
    const rows = m ? Number(m[1]) : null;
    let answer;
    if (status >= 200 && status < 300) answer = rows == null ? "answered-no-count" : rows > 0 ? "rows-visible" : "no-rows-visible";
    else if (status === 401 || status === 403) answer = "refused";
    else if (status === 404) answer = "not-found";
    else if (status >= 300 && status < 400) answer = "redirect-not-followed";
    else answer = "no-answer";
    results.set(name, { status, rows: answer === "rows-visible" || answer === "no-rows-visible" ? rows : null, answer });
  }
  const keyRejected = asked.length > 0 && [...results.values()].every((r) => r.answer === "refused");
  return { asked: asked.length, results, notAsked, keyRejected };
}

export const LIVE_TEXT = Object.freeze({
  "rows-visible": (r) => `answered the public key with ${r.rows.toLocaleString("en-US")} row${r.rows === 1 ? "" : "s"} it can read`,
  "no-rows-visible": () => "answered the public key with 0 rows: the table is empty, or its rules hide every row (not proof either way)",
  "answered-no-count": () => "answered the public key, without a row count",
  refused: () => "refused the public key (no select grant for anon)",
  "not-found": () => "not found: no such table, or the API doesn't serve it",
  "redirect-not-followed": () => "answered with a redirect, which Data Map doesn't follow",
  "no-answer": () => "no answer (timeout or server error): not tested",
});

// Merge live answers into a code-mode result. Live evidence only ever widens what code said, except a refusal,
// which turns a code "anyone" into "unknown" (the files and the live project disagree).
export function mergeLive(result, live) {
  result.mode = "code+live";
  for (const e of result.entries) {
    if (e.platform !== "supabase" || (e.kind !== "table" && e.kind !== "view") || (e.schema ?? "public") !== "public") continue;
    const r = live.results.get(e.name);
    if (!r) continue;
    e.live = { answer: r.answer, rows: r.rows, text: LIVE_TEXT[r.answer](r) };
    if (live.keyRejected) continue;
    if (r.answer === "rows-visible") {
      if (e.reach !== "anyone") e.why = [...e.why, `live: the public key can read ${r.rows} row${r.rows === 1 ? "" : "s"}`];
      e.reach = "anyone";
      e.basis = e.basis === "code" ? "code+live" : e.basis;
    } else if (r.answer === "refused" && e.reach === "anyone") {
      e.reach = "unknown";
      e.why = [...e.why, "live: the project refused the public key, unlike what the files say (a change made outside the migrations?)"];
      e.basis = "code+live";
    } else e.basis = "code+live";
  }
  result.live = { asked: live.asked, notAsked: live.notAsked, keyRejected: live.keyRejected };
  return result;
}
