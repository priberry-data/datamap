// Put the pieces together: one entry per table, view, storage bucket, Firestore collection, Realtime Database path
// and Storage rules path, with the columns that look personal and who can read it.
import { initParser, parserReady, parseSqlFile, loadParserWasm, compareBytes, findBidi } from "./rolelock.mjs";
import { classifyColumn, classifyContainerName, CATEGORY_ORDER } from "./classify.mjs";
import { supabaseFromCode, orderSqlFiles } from "./supabase.mjs";
import { parseRulesFile, parseRtdbRules } from "./firebase.mjs";
import { readAppCode } from "./appcode.mjs";
import { reachText, REACH_ORDER, anyOf as anyOfLevels } from "./reach.mjs";
import { fixPromptFor } from "./prompts.mjs";
import { VERSION } from "./version.mjs";

export const PERSONAL = new Set(["high", "medium"]);
const RANK = { high: 3, medium: 2, low: 1 };
const KIND_ORDER = ["table", "view", "bucket", "collection", "rtdb-path", "storage-path"];

function mergeCats(list) {
  const m = new Map();
  for (const c of list) {
    const cur = m.get(c.category);
    if (!cur || RANK[c.confidence] > RANK[cur.confidence]) m.set(c.category, { category: c.category, confidence: c.confidence });
  }
  return [...m.values()].sort((a, b) => CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category));
}

function entry({ platform, kind, schema = null, name, columns = [], reach, why = [], at = null, evidence = [], sources = [], viaFunctions = [], tableName = null }) {
  const cols = columns.map((c) => ({ name: c.name, type: c.type ?? null, categories: classifyColumn(c.name, c.type, tableName ?? name), from: c.from ?? sources }));
  const containerCats = ["bucket", "collection", "rtdb-path", "storage-path"].includes(kind) ? classifyContainerName(name) : [];
  // What a function hands back, narrowed to the personal columns of this table.
  const via = viaFunctions
    .filter((v) => reach !== "anyone" && !(reach === "signed-in" && v.by === "signed-in"))
    .map(({ wholeRow, gives, ...v }) => ({ ...v, columns: cols.filter((c) => c.categories.some((x) => PERSONAL.has(x.confidence)) && (wholeRow || gives.includes(c.name))).map((c) => c.name) }))
    .filter((v) => v.columns.length);
  const categories = mergeCats([...cols.flatMap((c) => c.categories), ...containerCats]);
  return {
    id: `${platform}:${kind}:${schema ? `${schema}.` : ""}${name}`,
    platform,
    kind,
    schema,
    name,
    display: schema && schema !== "public" ? `${schema}.${name}` : name,
    columns: cols,
    nameHints: containerCats,
    categories,
    personal: categories.some((c) => PERSONAL.has(c.confidence)),
    reach,
    reachText: reachText(reach, platform),
    basis: "code",
    why,
    at,
    evidence,
    viaFunctions: via,
    sources: [...new Set(sources)].sort(compareBytes),
    live: null,
  };
}

export async function ensureParser(wasm) {
  if (parserReady()) return;
  await initParser({ wasm: wasm ?? loadParserWasm().bytes });
}

// files: [{ path, kind: "sql" | "rules" | "code", text }]; unread: [{ path, kind, reason }]
export async function buildMap({ files, unread = [], capped = null, dir = "." }, options = {}) {
  await ensureParser(options.wasm);
  const sqlFiles = files.filter((f) => f.kind === "sql");
  const byPath = new Map(sqlFiles.map((f) => [f.path, f.text]));
  const notes = [];
  const unreadSql = unread.filter((u) => u.kind === "sql").map((u) => u.path);
  const hidden = files.map((f) => ({ file: f.path, line: findBidi(f.text) })).filter((h) => h.line);
  if (hidden.length) notes.push({ code: "hidden-text", count: hidden.length, where: hidden.slice(0, 20) });
  const parsed = orderSqlFiles([...byPath.keys()]).map((p) => parseSqlFile(p, byPath.get(p)));
  const sb = supabaseFromCode(parsed, { unreadSql, texts: byPath });
  notes.push(...sb.notes);
  const app = readAppCode(files.filter((f) => f.kind === "code"));
  if (app.unparsed.length) notes.push({ code: "code-unparsed", count: app.unparsed.length, where: app.unparsed.slice(0, 20) });

  const entries = [];
  // Supabase tables and views from SQL, with columns the types and app code add.
  const seen = new Map();
  for (const r of sb.relations) {
    const e = { platform: "supabase", kind: r.kind, schema: r.schema, name: r.name, columns: r.columns.map((c) => ({ ...c, from: ["migrations"] })), reach: r.reach, why: r.why, at: r.at, evidence: r.evidence, viaFunctions: r.viaFunctions, sources: ["migrations"] };
    seen.set(`${r.schema}\u0000${r.name}`, e);
  }
  const addCols = (e, cols, src) => {
    for (const c of cols) {
      const cur = e.columns.find((x) => x.name === c.name);
      if (cur) {
        if (!cur.from.includes(src)) cur.from = [...cur.from, src];
        if (!cur.type && c.type) cur.type = c.type;
      } else e.columns.push({ name: c.name, type: c.type ?? null, from: [src] });
    }
    if (!e.sources.includes(src)) e.sources.push(src);
  };
  const onlyFromCode = (kind, schema, name, at, src) => ({
    platform: "supabase", kind, schema, name, columns: [], reach: "unknown", at, evidence: [], sources: [],
    why: [sqlFiles.length ? `no SQL file creates it (it may have been made in the dashboard), so its rules aren't in the project` : "the project has no SQL files, so its rules aren't in the project"],
    viaFunctions: sb.viaFunctions.get(`${schema}\u0000${name}`) ?? [],
    _src: src,
  });
  for (const t of app.types.values()) {
    const k = `public\u0000${t.name}`;
    if (!seen.has(k)) seen.set(k, onlyFromCode(t.kind, "public", t.name, t.at, "types"));
    addCols(seen.get(k), t.columns, "types");
  }
  for (const t of app.tables.values()) {
    const k = `${t.schema}\u0000${t.name}`;
    if (!seen.has(k)) seen.set(k, onlyFromCode("table", t.schema, t.name, t.at, "app code"));
    addCols(seen.get(k), [...t.columns].map((name) => ({ name })), "app code");
  }
  for (const e of seen.values()) {
    delete e._src;
    entries.push(entry({ ...e, tableName: e.name }));
  }
  // Supabase storage buckets.
  const buckets = new Map();
  for (const b of sb.buckets) if (b.name != null) buckets.set(b.name, entry({ platform: "supabase", kind: "bucket", name: b.name, reach: b.reach, why: b.why, at: b.at, evidence: b.evidence, sources: ["migrations"] }));
  for (const b of sb.buckets) if (b.name == null) notes.push({ code: "bucket-unreadable", count: 1, where: [b.at] });
  for (const b of app.buckets.values()) {
    if (buckets.has(b.name)) {
      const e = buckets.get(b.name);
      if (!e.sources.includes("app code")) e.sources = [...e.sources, "app code"].sort(compareBytes);
    } else buckets.set(b.name, entry({ platform: "supabase", kind: "bucket", name: b.name, reach: "unknown", why: ["no SQL file creates this bucket (it may have been made in the dashboard), so whether it is public isn't in the project"], at: b.at, sources: ["app code"] }));
  }
  entries.push(...buckets.values());

  // Firebase.
  const rulesFiles = files.filter((f) => f.kind === "rules");
  const firestoreRules = rulesFiles.filter((f) => /(^|\/)firestore\.rules$/.test(f.path) || /(^|\/)[^/]*firestore[^/]*\.rules$/i.test(f.path));
  const storageRules = rulesFiles.filter((f) => /(^|\/)storage\.rules$/.test(f.path));
  const rtdbRules = rulesFiles.filter((f) => /(^|\/)database\.rules\.json$/.test(f.path));
  const unreadRules = unread.filter((u) => u.kind === "rules").map((u) => u.path);
  const fsParsed = firestoreRules.map((f) => parseRulesFile(f.path, f.text, "firestore"));
  const fsEntries = fsParsed.flatMap((p) => p.entries);
  const fsErrors = fsParsed.some((p) => p.errors) || unreadRules.some((p) => /firestore/i.test(p));
  // A document in a collection named only in code: what every rules file says about /<name>/<some id>.
  const fsLevelFor = (name) => (fsParsed.length ? anyOfLevels(fsParsed.map((p) => p.levelFor([name, "\u0000doc"]))) : null);
  for (const e of fsEntries) {
    const cols = [];
    const appColl = e.firstSegment ? app.firestore.get(e.firstSegment) : null;
    if (appColl && e.name.split("/").length <= 2) for (const c of appColl.columns) cols.push({ name: c });
    entries.push(entry({ platform: "firebase", kind: "collection", name: e.name, columns: cols, reach: e.reach, why: e.why, at: e.at, sources: appColl && cols.length ? ["firestore.rules", "app code"] : ["firestore.rules"], tableName: e.firstSegment }));
  }
  for (const c of app.firestore.values()) {
    if (fsEntries.some((e) => e.firstSegment === c.name)) continue;
    let reach = "unknown";
    const why = [];
    if (!firestoreRules.length) why.push("the project has no firestore.rules file; the rules may be set in the Firebase console");
    else {
      reach = fsErrors ? (fsLevelFor(c.name) === "anyone" ? "anyone" : "unknown") : fsLevelFor(c.name);
      why.push(reach === "service-role" ? "no rule in firestore.rules covers it, and Firestore denies what no rule allows" : fsErrors && reach === "unknown" ? "part of firestore.rules couldn't be read" : "no rule names it; wildcard matches in firestore.rules cover it");
    }
    entries.push(entry({ platform: "firebase", kind: "collection", name: c.name, columns: [...c.columns].map((name) => ({ name })), reach, why, at: c.at, sources: ["app code"] }));
  }
  const rtParsed = rtdbRules.map((f) => parseRtdbRules(f.path, f.text));
  for (const [i, p] of rtParsed.entries()) if (p.unread) notes.push({ code: "rules-unparsed", count: 1, where: [{ file: rtdbRules[i].path, line: null }] });
  const rtEntries = rtParsed.flatMap((p) => p.entries);
  for (const e of rtEntries) entries.push(entry({ platform: "firebase", kind: "rtdb-path", name: e.name, reach: e.reach, why: e.why, at: e.at, sources: ["database.rules.json"] }));
  for (const c of app.rtdb.values()) {
    if (rtEntries.some((e) => e.firstSegment === c.name)) continue;
    const root = rtEntries.find((e) => e.name.startsWith("/ "));
    const reach = root && root.reach !== "service-role" ? root.reach : rtdbRules.length && !rtParsed.some((p) => p.unread) ? "service-role" : "unknown";
    const why = [rtdbRules.length ? (reach === "service-role" ? "no .read rule in database.rules.json allows it" : "read through the root .read rule") : "the project has no database.rules.json; the rules may be set in the Firebase console"];
    entries.push(entry({ platform: "firebase", kind: "rtdb-path", name: c.name, reach, why, at: c.at, sources: ["app code"] }));
  }
  for (const f of storageRules) {
    const p = parseRulesFile(f.path, f.text, "storage");
    for (const e of p.entries) entries.push(entry({ platform: "firebase", kind: "storage-path", name: e.name, reach: e.reach, why: e.why, at: e.at, sources: ["storage.rules"] }));
  }
  for (const f of [...firestoreRules, ...storageRules]) {
    const p = parseRulesFile(f.path, f.text, "x");
    if (p.errors) notes.push({ code: "rules-unparsed", count: p.errors, where: [{ file: f.path, line: null }] });
  }

  entries.sort((a, b) => compareBytes(a.platform, b.platform) || KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind) || compareBytes(a.display, b.display));
  const result = {
    tool: "datamap",
    version: VERSION,
    mode: "code",
    dir,
    read: {
      files: files.length,
      sql: sqlFiles.length,
      rules: rulesFiles.length,
      code: files.length - sqlFiles.length - rulesFiles.length,
      unread: unread.map((u) => ({ path: u.path, kind: u.kind, reason: u.reason })),
      capped,
    },
    entries,
    notes,
    fixes: [],
  };
  finalize(result);
  return result;
}

// Fix prompts and the summary numbers. Run again after live results are merged in.
export function finalize(result) {
  for (const e of result.entries) e.reachText = reachText(e.reach, e.platform);
  result.fixes = [];
  const worst = [...result.entries].filter((e) => e.personal && ["anyone", "signed-in", "unknown"].includes(e.reach)).sort((a, b) => REACH_ORDER.indexOf(a.reach) - REACH_ORDER.indexOf(b.reach) || compareBytes(a.id, b.id));
  let n = 0;
  for (const e of worst) {
    const prompt = fixPromptFor(e);
    if (!prompt) continue;
    e.fix = ++n;
    result.fixes.push({ n, id: e.id, prompt });
  }
  const personal = result.entries.filter((e) => e.personal);
  result.summary = {
    places: result.entries.length,
    personal: personal.length,
    byReach: Object.fromEntries(REACH_ORDER.map((r) => [r, personal.filter((e) => e.reach === r).length])),
    categories: CATEGORY_ORDER.filter((c) => personal.some((e) => e.categories.some((x) => x.category === c && PERSONAL.has(x.confidence)))),
  };
  return result;
}
