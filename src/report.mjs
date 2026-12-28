// Output: plain-words terminal report, --json, --sarif and --md. Every string that came from the project is cleaned
// first (control characters, bidi and invisible characters removed by Rolelock's stripUnsafe), then escaped for the
// format it goes into. No timestamps and no absolute paths, so the same project gives the same bytes on any machine.
import { stripUnsafe } from "./rolelock.mjs";
import { CATEGORIES, CATEGORY_ORDER } from "./classify.mjs";
import { lawLinesFor, LAW_SOURCES, NOT_LEGAL_ADVICE } from "./law.mjs";
import { VERSION } from "./version.mjs";

const PERSONAL = new Set(["high", "medium"]);
const s = (x) => stripUnsafe(x).replace(/[\r\n\t]+/g, " ");

const KIND_WORD = { table: ["table", "tables"], view: ["view", "views"], bucket: ["storage bucket", "storage buckets"], collection: ["Firestore collection", "Firestore collections"], "rtdb-path": ["Realtime Database path", "Realtime Database paths"], "storage-path": ["Firebase Storage path", "Firebase Storage paths"] };
const plural = (n, kind) => `${n} ${KIND_WORD[kind][n === 1 ? 0 : 1]}`;

function listKinds(entries) {
  const counts = new Map();
  for (const e of entries) counts.set(e.kind, (counts.get(e.kind) ?? 0) + 1);
  const parts = Object.keys(KIND_WORD).filter((k) => counts.has(k)).map((k) => plural(counts.get(k), k));
  return parts.length <= 1 ? parts.join("") : `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}`;
}

export function personalColumnNames(e) {
  const cols = e.columns.filter((c) => c.categories.some((x) => PERSONAL.has(x.confidence))).map((c) => c.name);
  if (cols.length) return cols;
  return e.nameHints.filter((h) => PERSONAL.has(h.confidence)).map((h) => CATEGORIES[h.category]);
}

const short = (e) => `${s(e.display)} (${personalColumnNames(e).slice(0, 5).map(s).join(", ")}${personalColumnNames(e).length > 5 ? ", ..." : ""})`;

// Functions that hand back the table's personal columns past its rules (src/functions.mjs). Said beside the answer,
// which stays as it is.
export function functionLine(e) {
  const v = e.viaFunctions ?? [];
  if (!v.length || e.reach === "anyone") return null; // live mode may have found the table open
  const by = v.some((x) => x.by === "anyone") ? "anyone" : "any signed-in user";
  const hit = v.filter((x) => (by === "anyone") === (x.by === "anyone"));
  const names = [...new Set(hit.map((x) => `${s(x.function)}()`))];
  const cols = [...new Set(hit.flatMap((x) => x.columns))];
  return `${by} can call ${names.slice(0, 3).join(", ")}${names.length > 3 ? ` and ${names.length - 3} more` : ""}, which can hand back ${cols.slice(0, 4).map(s).join(", ")}${cols.length > 4 ? ", ..." : ""} past these rules and never ${names.length > 1 ? "look" : "looks"} at who is calling. Check that this is meant.`;
}

// The opening sentences, e.g. "7 tables hold personal data. 2 can be read by anyone with the public key: profiles (email, phone), ..."
export function headline(result) {
  const personal = result.entries.filter((e) => e.personal);
  const lines = [];
  if (!result.entries.length) {
    lines.push("Data Map found no tables, buckets or Firebase paths in this folder.");
    return lines;
  }
  if (!personal.length) {
    lines.push(`Nothing here looks like personal data by its name (${listKinds(result.entries)} read). Names can mislead: this is a guess.`);
    return lines;
  }
  const verb = personal.length === 1 ? "holds" : "hold";
  lines.push(`${listKinds(personal)} ${verb} what looks like personal data.`);
  const groups = [
    ["anyone", (n, hit) => `${n} can be read by anyone${hit.every((e) => e.platform === "supabase") ? " with the public key" : ""}`],
    ["signed-in", (n) => `${n} can be read by any signed-in user`],
    ["unknown", (n) => `For ${n}, who can read ${n === 1 ? "it" : "them"} is unknown`],
  ];
  for (const [level, words] of groups) {
    const hit = personal.filter((e) => e.reach === level);
    if (!hit.length) continue;
    const sentence = `${words(hit.length, hit)}: ${hit.slice(0, 6).map(short).join(", ")}${hit.length > 6 ? `, and ${hit.length - 6} more` : ""}.`;
    lines.push(sentence);
  }
  const narrow = personal.filter((e) => e.reach === "owner" || e.reach === "service-role").length;
  const checked = personal.filter((e) => e.reach === "members").length;
  if (checked) lines.push(`${checked} can be read only by signed-in users who pass a check in the files, such as a role or a team.`);
  const via = personal.filter(functionLine).length;
  if (narrow) lines.push(`${narrow} ${narrow === 1 ? "is" : "are"} limited to the owner or the service role in the files.`);
  if (via) lines.push(`${via} of these ${via === 1 ? "has" : "have"} a side door: a database function outsiders can call that can hand back personal data past the rules. See "also" in the map.`);
  return lines;
}

const confWord = (c) => `${c.confidence} guess`;

export function render(result, { color = false } = {}) {
  const b = (t) => (color ? `\x1b[1m${t}\x1b[22m` : t);
  const d = (t) => (color ? `\x1b[2m${t}\x1b[22m` : t);
  const L = [];
  const r = result.read;
  L.push(b(`Data Map ${VERSION}`) + d(` · ${s(result.dir)} · read ${r.files} file${r.files === 1 ? "" : "s"} (${r.sql} SQL, ${r.rules} rules, ${r.schema ? `${r.schema} Prisma, ` : ""}${r.code} code); ran none of it`));
  if (result.live) L.push(d(`Live: asked ${result.live.asked} table${result.live.asked === 1 ? "" : "s"} for a row count with the public key; no rows were requested.`));
  L.push("");
  for (const line of headline(result)) L.push(line);
  if (result.fixes.length) L.push(`Fix prompt${result.fixes.length > 1 ? "s" : ""}: ${result.fixes.length} below, one per place, worst first.`);
  L.push("");
  L.push(b("The map"));
  if (!result.entries.length) L.push("  (empty)");
  for (const e of result.entries) {
    const kind = KIND_WORD[e.kind][0];
    const at = e.at?.file ? ` · ${s(e.at.file)}${e.at.line ? `:${e.at.line}` : ""}` : "";
    L.push(`  ${b(s(e.display))}  ${kind} · read by: ${e.reachText} · from ${e.basis === "code" ? "code" : "code and the live project"}${at}${e.fix ? ` · fix ${e.fix}` : ""}`);
    const cols = e.columns.filter((c) => c.categories.length);
    for (const c of cols) L.push(`      ${s(c.name)}: ${c.categories.map((x) => `${CATEGORIES[x.category]} (${confWord(x)})`).join(", ")}`);
    for (const h of e.nameHints) L.push(`      name suggests ${CATEGORIES[h.category]} (${confWord(h)})`);
    if (e.live) L.push(d(`      live: ${s(e.live.text)}`));
    for (const w of e.why.slice(0, 4)) L.push(d(`      why: ${s(w)}`));
    const also = functionLine(e);
    if (also) L.push(`      also: ${also}`);
  }
  if (result.fixes.length) {
    L.push("");
    L.push(b("Fix prompts") + d(" (paste one into your coding agent)"));
    for (const f of result.fixes) L.push(`  ${f.n}. ${s(f.prompt)}`);
  }
  const cats = result.summary.categories;
  if (cats.length) {
    L.push("");
    L.push(b("What this means") + d(` (${NOT_LEGAL_ADVICE})`));
    for (const l of lawLinesFor(cats)) L.push(`  ${CATEGORIES[l.category]}: ${l.text}`);
    L.push(d(`  DPDP Act 2023 (official text): ${LAW_SOURCES.dpdp}`));
    L.push(d(`  GDPR (official text): ${LAW_SOURCES.gdpr}`));
  }
  L.push("");
  L.push(b("What Data Map can't see"));
  for (const line of cantSee(result)) L.push(`  ${line}`);
  return L.join("\n") + "\n";
}

export function cantSee(result) {
  const out = [];
  out.push("Every data label is a guess from a column or folder name. Data Map never reads a value.");
  const hosted = result.entries.some((e) => e.platform !== "database") || !result.entries.length;
  if (hosted) out.push(result.live ? "Rules changed in the dashboard show up only for the tables live mode asked about." : "Rules changed in the Supabase or Firebase dashboard aren't in your files: run live mode on your own project (--live --mine) for Supabase tables.");
  if (result.entries.some((e) => e.reach === "members")) out.push("Who passes a check: Data Map sees that the rule looks the caller up, not who is on the list or whether someone can add themselves to it.");
  const unread = result.read.unread.filter((u) => !["code", "manifest"].includes(u.kind));
  if (unread.length) out.push(`${unread.length} SQL or rules file${unread.length > 1 ? "s" : ""} couldn't be read (${unread.slice(0, 4).map((u) => `${s(u.path)}: ${u.reason}`).join("; ")}${unread.length > 4 ? "; ..." : ""}). Anything they could change is shown as unknown.`);
  const codeUnread = result.read.unread.filter((u) => u.kind === "code").length;
  if (codeUnread) out.push(`${codeUnread} code file${codeUnread > 1 ? "s were" : " was"} not read (too large, not text, or past the caps).`);
  if (result.read.capped) out.push(`Stopped at a limit (${s(result.read.capped)}): not every file was read.`);
  for (const n of result.notes) {
    const where = (n.where ?? []).slice(0, 3).map((w) => `${s(w.file)}${w.line ? `:${w.line}` : ""}`).join(", ");
    const text = {
      "sql-unparsed": `${n.count} SQL statement${n.count > 1 ? "s" : ""} couldn't be parsed (${where}). Tables they name are shown as unknown.`,
      "sql-unmodelled": `${n.count} SQL statement${n.count > 1 ? "s" : ""} could change access in ways Data Map doesn't model (${where}). Tables they could touch are shown as unknown.`,
      "code-unparsed": `${n.count} code file${n.count > 1 ? "s" : ""} couldn't be parsed (${where}); table names in them weren't collected.`,
      "rules-unparsed": `Part of a rules file couldn't be read (${where}). Paths it could change are shown as unknown.`,
      "hidden-text": `Hidden characters (bidi controls or invisible text) are in ${n.count} file${n.count > 1 ? "s" : ""} (${where}). They can make code read differently from how it runs.`,
      "no-supabase": "Nothing in this folder points to Supabase, so Data Map gives no answer about who can read its tables. If the database is on Supabase, run it again with --supabase.",
      "schema-partial": `${n.count === 1 ? "A Drizzle table takes" : `${n.count} Drizzle tables take`} some columns from another object, which Data Map doesn't follow, so those columns are missing here (${where}).`,
      "other-database": "Tables in a database that isn't Postgres are listed with their columns only: who can read them is up to your server's code.",
      "bucket-unreadable": `A storage bucket is created from a query Data Map couldn't read (${where}).`,
      "left-out": [n.temp ? `${n.temp} TEMP table${n.temp > 1 ? "s" : ""} (from one-off scripts; they last one session and the API never serves them)` : "", n.test ? `${n.test} table${n.test > 1 ? "s" : ""} first created in a test folder` : ""].filter(Boolean).join(" and ") + " left out of the map.",
    }[n.code];
    if (text) out.push(text);
  }
  out.push("Tables, buckets and paths named only in code built at run time aren't found.");
  return out;
}

// ---------------------------------------------------------------------------------------------------------------

export function toJson(result) {
  return JSON.stringify(deepClean(result), null, 2) + "\n";
}

function deepClean(v) {
  if (typeof v === "string") return stripUnsafe(v);
  if (Array.isArray(v)) return v.map(deepClean);
  if (v && typeof v === "object") {
    const o = {};
    for (const k of Object.keys(v)) o[stripUnsafe(k)] = deepClean(v[k]);
    return o;
  }
  return v;
}

// Markdown: every project string is escaped so it can't become a link, image, HTML, heading or table cell.
export function md(text) {
  return s(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/([\\`*_{}[\]()#+!|~-])/g, "\\$1");
}

export function toMarkdown(result) {
  const L = [];
  L.push(`# Data Map report`);
  L.push("");
  L.push(`Data Map ${VERSION}. Folder: ${md(result.dir)}. Read ${result.read.files} file${result.read.files === 1 ? "" : "s"} (${result.read.sql} SQL, ${result.read.rules} rules, ${result.read.schema ? `${result.read.schema} Prisma, ` : ""}${result.read.code} code). No code was run.${result.live ? ` Live: ${result.live.asked} tables asked for a row count with the public key; no rows were requested.` : ""}`);
  L.push("");
  for (const line of headline(result)) L.push(md(line));
  L.push("");
  L.push("## The map");
  L.push("");
  L.push("| Place | Kind | Who can read it | Personal data (guesses) | Learned from | Where |");
  L.push("|---|---|---|---|---|---|");
  for (const e of result.entries) {
    const cats = e.columns.filter((c) => c.categories.length).map((c) => `${md(c.name)}: ${c.categories.map((x) => `${CATEGORIES[x.category]} (${x.confidence})`).join(", ")}`);
    for (const h of e.nameHints) cats.push(`name suggests ${CATEGORIES[h.category]} (${h.confidence})`);
    const where = e.at?.file ? `${md(e.at.file)}${e.at.line ? `:${e.at.line}` : ""}` : "";
    L.push(`| ${md(e.display)} | ${KIND_WORD[e.kind][0]} | ${e.reachText}${e.live ? `; live: ${md(e.live.text)}` : ""}${functionLine(e) ? `<br>also: ${md(functionLine(e))}` : ""} | ${cats.join("<br>") || "none found"} | ${e.basis === "code" ? "code" : "code and live project"} | ${where} |`);
  }
  if (result.fixes.length) {
    L.push("");
    L.push("## Fix prompts");
    L.push("");
    L.push("Paste one into your coding agent.");
    for (const f of result.fixes) {
      L.push("");
      L.push(`### ${f.n}`);
      L.push("");
      L.push("```text");
      L.push(s(f.prompt).replace(/`{3,}/g, "'''"));
      L.push("```");
    }
  }
  if (result.summary.categories.length) {
    L.push("");
    L.push("## What this means");
    L.push("");
    L.push(`_${NOT_LEGAL_ADVICE}_`);
    L.push("");
    for (const l of lawLinesFor(result.summary.categories)) L.push(`- **${CATEGORIES[l.category]}**: ${l.text}`);
    L.push("");
    L.push(`Official texts: [DPDP Act 2023](${LAW_SOURCES.dpdp}), [GDPR](${LAW_SOURCES.gdpr}).`);
  }
  L.push("");
  L.push("## What Data Map can't see");
  L.push("");
  for (const line of cantSee(result)) L.push(`- ${md(line)}`);
  return L.join("\n") + "\n";
}

// ---------------------------------------------------------------------------------------------------------------

const SARIF_RULES = [
  { id: "datamap/personal-data-anyone", name: "PersonalDataReadableByAnyone", text: "Personal data anyone with the public key can read", level: "error" },
  { id: "datamap/personal-data-signed-in", name: "PersonalDataReadableBySignedInUsers", text: "Personal data any signed-in user can read", level: "warning" },
  { id: "datamap/personal-data-reach-unknown", name: "PersonalDataReachUnknown", text: "Personal data whose readers Data Map couldn't work out", level: "warning" },
];
const RULE_FOR = { anyone: 0, "signed-in": 1, unknown: 2 };

const uriOf = (p) => String(p).split("/").map((seg) => encodeURIComponent(stripUnsafe(seg))).join("/");

export function toSarif(result) {
  const results = [];
  for (const e of result.entries) {
    if (!e.personal || !Object.hasOwn(RULE_FOR, e.reach)) continue;
    const rule = SARIF_RULES[RULE_FOR[e.reach]];
    const cols = personalColumnNames(e).map(s).join(", ");
    const r = {
      ruleId: rule.id,
      ruleIndex: RULE_FOR[e.reach],
      level: rule.level,
      message: { text: `${s(e.display)} (${KIND_WORD[e.kind][0]}) holds what looks like personal data (${cols}); read by: ${e.reachText}.${e.fix ? ` Fix prompt ${e.fix} in the report.` : ""}` },
      partialFingerprints: { datamapId: s(e.id) },
      properties: { reach: e.reach, categories: e.categories.map((c) => c.category), basis: e.basis },
    };
    if (e.at?.file) r.locations = [{ physicalLocation: { artifactLocation: { uri: uriOf(e.at.file), uriBaseId: "%SRCROOT%" }, ...(e.at.line ? { region: { startLine: e.at.line } } : {}) } }];
    results.push(r);
  }
  const sarif = {
    $schema: "https://json.schemastore.org/sarif-2.1.0.json",
    version: "2.1.0",
    runs: [
      {
        tool: { driver: { name: "Data Map", version: VERSION, informationUri: "https://priberry.com", rules: SARIF_RULES.map((x) => ({ id: x.id, name: x.name, shortDescription: { text: x.text }, defaultConfiguration: { level: x.level } })) } },
        results,
      },
    ],
  };
  return JSON.stringify(sarif, null, 2) + "\n";
}

export { CATEGORY_ORDER };
