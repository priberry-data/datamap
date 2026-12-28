// Supabase from code: tables, views and storage buckets, and who can read each one. The SQL is parsed and applied by
// Rolelock's migration model (src/rolelock.mjs); this file only reads the model's grants, Row Level Security and
// SELECT policies and turns them into one of the five reach answers (src/reach.mjs).
//
// When in doubt the answer is "unknown": a policy expression Data Map can't prove, a restrictive policy over a broad
// one, a statement inside a DO block or other conditional code, a statement Rolelock couldn't model or that a real
// `supabase db push` would reject, or a SQL file that couldn't be read at all.
import { buildModel, hasPrivilege, literal, strings, rangeVarName, walk, sortMigrations, isMigrationName, compareBytes } from "./rolelock.mjs";
import { anyOf, allOf } from "./reach.mjs";
import { classify, viewRows, viewAsks, opensSomeRows } from "./policy.mjs";
import { unroll } from "./unroll.mjs";
import { functionReads } from "./functions.mjs";
import { dynamicEffect, executeTemplate, doBlockMayChangeAccess } from "./dynamic.mjs";

const where = (p) => (p && p.file ? { file: p.file, line: p.line || null } : null);

// Order SQL files the way they would run: each supabase/migrations folder in the CLI's order, then every other
// .sql file (schema dumps, seed files, loose scripts) by path.
// Files the Supabase CLI applies: supabase/migrations/<timestamp>_name.sql and declarative supabase/schemas/*.sql.
export function isAppliedPath(p) {
  return (/(^|\/)supabase\/migrations\/[^/]+$/.test(p) && isMigrationName(p)) || /(^|\/)supabase\/schemas\/.+\.sql$/.test(p);
}

// A dash and a typed name (20250610120000-add-orders.sql): the CLI skips such a file, so it is never proof of an
// answer (isAppliedPath stays false), but its time still says where its statements belong among the others.
const TIMED = /^[0-9]{14}-[^/]*\.sql$/;
const inMigrations = (p) => /(^|\/)supabase\/migrations\/[^/]+$/.test(p);
const base = (p) => p.slice(p.lastIndexOf("/") + 1);

export function orderSqlFiles(paths) {
  const mig = paths.filter((p) => inMigrations(p) && (isMigrationName(p) || TIMED.test(base(p))));
  const set = new Set(mig);
  return [...sortMigrations(mig), ...paths.filter((p) => !set.has(p)).sort(compareBytes)];
}

export function buildSupabaseModel(parsed) {
  return buildModel(parsed);
}

// ---------------------------------------------------------------------------------------------------------------
// Policy expressions -> reach

const columnName = (n) => {
  const c = n?.TypeCast ? n.TypeCast.arg : n;
  const f = c?.ColumnRef ? strings(c.ColumnRef.fields) : null;
  return f ? f[f.length - 1] : null;
};

// What a policy expression proves: src/policy.mjs.
export { classify as classifyExpr } from "./policy.mjs";

const mentionsBucketId = (node) => {
  let found = false;
  walk(node, (t, n) => {
    if (t === "ColumnRef" && strings(n.fields).at(-1) === "bucket_id") found = true;
    return !found;
  }, 20000);
  return found;
};

// ---------------------------------------------------------------------------------------------------------------
// Reach of one relation from its grants, Row Level Security and SELECT policies.

function policyReach(policies, { anonSelect, authSelect, bucket = null, proof = {} }) {
  const levels = [];
  const evidence = [];
  const notes = [];
  for (const p of policies) {
    if (!(p.command === "select" || p.command === "all")) continue;
    if (!p.permissive) continue;
    if (bucket != null && p.using && mentionsBucketId(p.using) && classify(p.using, { ...proof, bucket }) === "service-role") continue;
    const roles = p.roles ?? [];
    const forAnon = anonSelect && (roles.includes("public") || roles.includes("anon"));
    const forAuth = authSelect && (roles.includes("public") || roles.includes("authenticated"));
    if (!forAnon && !forAuth) continue;
    let cls = p.using ? classify(p.using, { ...proof, bucket }) : "unknown";
    if (p.where?.conditional || p.where?.via) {
      cls = "unknown";
      notes.push("conditional-policy");
    }
    if (cls === "service-role") continue;
    const some = cls === "unknown" && opensSomeRows(p.using, { ...proof, bucket });
    evidence.push({ policy: p.name, at: where(p.where), reads: cls, ...(some ? { some: forAnon ? "anyone" : "signed-in" } : {}) });
    if (forAnon) levels.push(cls === "anyone" ? "anyone" : cls === "unknown" ? "unknown" : null);
    if (forAuth) levels.push(cls === "anyone" || cls === "signed-in" ? "signed-in" : cls);
  }
  const restrictive = policies.filter((p) => !p.permissive && (p.command === "select" || p.command === "all"));
  return { level: anyOf(levels), evidence, restrictive, notes };
}

// SELECT on the table, or on any of its columns (GRANT SELECT (email) ON t TO anon): either lets the role read.
function canSelect(rel, role) {
  const t = hasPrivilege(rel, role, "select");
  if (t.granted) return t;
  for (const r of [role, "public"]) {
    const e = rel?.grants?.get(r)?.get("select");
    if (e && e.columns && e.columns.size) return { granted: true, via: "column", role: r, source: "explicit" };
  }
  return t;
}

function relationReach(model, rel, ctx) {
  const r = relationReachInner(model, rel, ctx);
  const uncertain = uncertaintyFor(model, rel, ctx);
  const name = rel.name;
  if (r.level === "anyone" && r.rlsOff && model.unknownEffects.some((u) => u.rls)) return { ...r, level: "unknown", why: [...r.why, "a loop Data Map couldn't follow switches Row Level Security on for some tables, and this may be one"] };
  // "Anyone" and "any signed-in user" are warnings: doubt is said next to them and doesn't take them back, unless it is
  // about the very policy that opens the table. A later block that drops policies found at run time may have dropped it, and
  // one written only in a SQL file nothing applies may never have existed.
  const open = r.evidence.filter((x) => x.reads === "anyone" || x.reads === "signed-in");
  if (open.length && (r.level === "anyone" || r.level === "signed-in") && open.every((x) => ctx.dropBlocks.some((d) => namesIt(d.text, name) && comesAfter(d, x.at, ctx)))) return { ...r, level: "unknown", why: [...r.why, ...uncertain] };
  if (r.level === "signed-in" && (r.rlsOff ? isAppliedPath(rel.where?.file ?? "") : open.some((x) => isAppliedPath(x.at?.file ?? "")) || !ctx.applied)) return uncertain.length ? { ...r, why: [...r.why, ...uncertain] } : r;
  if (uncertain.length && r.level !== "anyone") return { ...r, level: "unknown", why: [...r.why, ...uncertain] };
  return r;
}

function relationReachInner(model, rel, ctx) {
  const anon = canSelect(rel, "anon");
  const auth = canSelect(rel, "authenticated");
  const why = [];
  const evidence = [];
  // Supabase's default grants let anon and authenticated select every new table; only a change from that is said.
  for (const [g, who] of [[anon, "anon"], [auth, "authenticated"]]) if (!g.granted) why.push(`${who} has no select grant`);
  let level;
  if (rel.kind === "view") {
    if (!anon.granted && !auth.granted) level = "service-role";
    else if (!rel.securityInvoker) {
      // A view without security_invoker reads its tables with its owner's rights: their Row Level Security doesn't apply.
      level = anon.granted ? "anyone" : "signed-in";
      why.push("the view runs with its owner's rights (no security_invoker), so the tables' Row Level Security doesn't apply");
    } else {
      const base = rel.base ? model.tables.get(rel.base) ?? model.views.get(rel.base) : null;
      if (base && base !== rel) {
        const r = relationReach(model, base, ctx);
        level = r.level;
        why.push("the view uses the caller's rights (security_invoker), so it follows its table's rules");
        evidence.push(...r.evidence);
      } else {
        level = "unknown";
        why.push("the view uses the caller's rights, and Data Map couldn't tell which table's rules apply");
      }
    }
    const own = level === "service-role" ? null : viewRows(rel, ctx.proof);
    if (own) {
      const narrowed = allOf([level, own]);
      if (narrowed !== level) {
        level = narrowed;
        why.push("the view's own query returns only rows it links to the signed-in user");
      }
    }
    if (!own && (level === "anyone" || level === "signed-in") && viewAsks(rel, ctx.proof)) {
      level = "unknown";
      why.push("the view's own query asks who the caller is in a way Data Map can't work out");
    }
    if (rel.where?.conditional || rel.where?.via) level = "unknown";
    return { level, why, evidence };
  }
  if (!anon.granted && !auth.granted) {
    level = "service-role";
  } else if (!rel.rls.enabled) {
    level = anon.granted ? "anyone" : "signed-in";
    why.push("Row Level Security is off");
    return { level, why, evidence, rlsOff: true };
  } else {
    if (rel.rls.where) evidence.push({ rls: "on", at: where(rel.rls.where) });
    const pr = policyReach([...rel.policies.values()], { anonSelect: anon.granted, authSelect: auth.granted, proof: ctx.proof });
    evidence.push(...pr.evidence);
    level = pr.level ?? "service-role";
    if (pr.level == null) why.push("Row Level Security is on and no SELECT policy lets anon or authenticated in");
    else {
      why.push("Row Level Security is on; read by its SELECT policies");
      const words = { anyone: "every row, for anyone", "signed-in": "every row, for any signed-in user", members: "signed-in users who pass its check", owner: "each user's own rows", unknown: "rows Data Map can't work out" };
      for (const p of pr.evidence.slice(0, 3)) why.push(`policy "${String(p.policy).slice(0, 80)}" lets in ${p.some ? `${p.some === "anyone" ? "anyone" : "any signed-in user"}, to the rows that match its condition` : words[p.reads] ?? "unknown rows"}`);
    }
    if (pr.restrictive.length && (level === "anyone" || level === "signed-in")) {
      level = "unknown";
      why.push("a restrictive policy narrows the permissive ones in a way Data Map doesn't work out");
    }
    if (pr.notes.includes("conditional-policy")) why.push("a policy is created inside conditional code (a DO block or function)");
    if (rel.rls.where?.conditional || rel.rls.where?.via) {
      level = level === "anyone" ? level : "unknown";
      why.push("Row Level Security is switched on inside conditional code, which may never run");
    }
  }
  return { level, why, evidence };
}

// Whole names only: "orders" isn't named by "work_orders".
const comesAfter = (d, at, ctx) => {
  const f = ctx.fileOrder.get(at?.file);
  return f === undefined || d.order > f || (d.order === f && d.line > at.line);
};
const namesIt = (text, name) => {
  const n = name.toLowerCase();
  for (let i = text.indexOf(n); i >= 0; i = text.indexOf(n, i + 1)) {
    if (!/[a-z0-9_$]/.test(text[i - 1] ?? " ") && !/[a-z0-9_$]/.test(text[i + n.length] ?? " ")) return true;
  }
  return false;
};

// Could be about any table at all.
const anyTable = (u) => u.table == null && !u.grant && !u.rls;
const rightsTaken = (rel) => !canSelect(rel, "anon").granted || !canSelect(rel, "authenticated").granted;

// What could have changed this relation without Data Map seeing it.
function uncertaintyFor(model, rel, ctx) {
  const out = [];
  const name = rel.name;
  if (model.unknownEffects.some((u) => anyTable(u) || u.table === name || (u.grant && rightsTaken(rel)))) out.push("a statement Data Map couldn't model may change it");
  if (model.wouldErrors.some((w) => w.object === name || w.object === rel.key)) out.push("a statement about it would fail on `supabase db push`");
  if (ctx.unreadSql.length) out.push(`${ctx.unreadSql.length} SQL file${ctx.unreadSql.length > 1 ? "s" : ""} couldn't be read`);
  if (ctx.unparsedTexts.some((t) => namesIt(t, name))) out.push("a SQL statement that names it couldn't be parsed");
  // Rolelock applies statements inside DO blocks so they can add a finding; here a DO block could also be what takes
  // access away (enable row level security, revoke), and it may be guarded or never reached.
  if (ctx.looseTexts.some((t) => namesIt(t, name))) out.push("a SQL file that isn't a migration changes its access, and it may never have run");
  if (ctx.doTexts.some((t) => namesIt(t, name))) out.push("a DO block that names it may change who can read it, and it may never run");
  return out;
}

// ---------------------------------------------------------------------------------------------------------------
// Storage buckets: `insert into storage.buckets (id, name, public) values (...)`, and `update storage.buckets set public`.

function bucketsFrom(parsedFiles) {
  const buckets = new Map();
  const isBuckets = (rv) => {
    const n = rangeVarName(rv);
    return n && n.name === "buckets" && (n.schema === "storage");
  };
  for (const p of parsedFiles) {
    for (const s of p.statements) {
      const at = { file: p.path, line: s.line };
      if (s.kind === "InsertStmt" && isBuckets(s.node.relation)) {
        const cols = (s.node.cols ?? []).map((c) => c.ResTarget?.name);
        const rows = s.node.selectStmt?.SelectStmt?.valuesLists ?? [];
        if (!rows.length) {
          buckets.set(`?${at.file}:${at.line}`, { id: null, public: null, at });
          continue;
        }
        for (const row of rows) {
          const vals = (row.List?.items ?? []).map((v) => literal(v) ?? literal(v?.TypeCast?.arg));
          const get = (c) => {
            const i = cols.indexOf(c);
            return i >= 0 ? vals[i] : undefined;
          };
          const id = get("id")?.value ?? get("name")?.value;
          if (typeof id !== "string") continue;
          const pub = get("public");
          const isPub = pub === undefined ? false : pub && (pub.value === true || pub.value === "true") ? true : pub && (pub.value === false || pub.value === "false") ? false : null;
          buckets.set(id, { id, public: isPub, at });
        }
      } else if (s.kind === "UpdateStmt" && isBuckets(s.node.relation)) {
        const sets = (s.node.targetList ?? []).map((t) => t.ResTarget).filter((t) => t?.name === "public");
        if (!sets.length) continue;
        const val = literal(sets[0].val) ?? literal(sets[0].val?.TypeCast?.arg);
        const pub = val && (val.value === true || val.value === "true") ? true : val && (val.value === false || val.value === "false") ? false : null;
        let target = null;
        const w = s.node.whereClause?.A_Expr;
        if (w && strings(w.name)[0] === "=" && ["id", "name"].includes(columnName(w.lexpr))) target = literal(w.rexpr)?.value ?? null;
        for (const b of buckets.values()) {
          if (target == null || b.id === target) {
            b.public = target == null ? (b.public === true || pub === true ? null : b.public) : pub;
            b.at = { file: p.path, line: s.line };
          }
        }
      }
    }
  }
  return [...buckets.values()];
}

// ---------------------------------------------------------------------------------------------------------------

// parsedFiles: rolelock parseSqlFile() results, in run order. unreadSql: paths of SQL files that couldn't be read.
// -> { relations: [...], buckets: [...], notes: [...] }
// Some statements Rolelock can't model still say plainly what they could do (src/dynamic.mjs):
// - null: it can't let anyone new read a table (a trigger, a constraint, a dropped policy, rights on a function);
// - a named table: it can only change that one;
// - grant: it gives rights every new table already has, so it matters only where a migration took them away.
// Anything else stays an unknown effect on every table.
const NESTED_FUNCTION = /^\s*create\s+(or\s+replace\s+)?function\b/i;
const NOT_ABOUT_READING = new Set(["alter-unknown-function", "trigger-on-unknown-relation"]);
export function scopeUnknownEffect(u, texts) {
  if (NOT_ABOUT_READING.has(u.code)) return null;
  if (u.table != null) return u;
  const text = texts.get(u.file);
  if (typeof text !== "string" || !Number.isInteger(u.line)) return u;
  const lines = text.split(/\r?\n/);
  if (typeof lines[u.line - 1] !== "string") return u;
  if (u.code === "dynamic-sql") {
    // Two statements on one line can't be told apart, so the line must hold one EXECUTE, however it starts.
    const from = lines.slice(u.line - 1, u.line + 60).join("\n");
    const at = lines[u.line - 1].search(/\bexecute\s+(?!function\b|procedure\b)/i);
    if (at < 0 || (lines[u.line - 1].replace(/'(?:[^']|'')*'/g, "").match(/\bexecute\b/gi) ?? []).length > 1) return u;
    const e = dynamicEffect(executeTemplate(from.slice(at)));
    return e === undefined ? u : e && { ...u, ...e };
  }
  if (u.code === "nested-definition-in-do-block" && NESTED_FUNCTION.test(lines[u.line - 1])) return null;
  return u;
}

const SQL_TEST_PATH = /(^|\/)(tests?|__tests__|__mocks__|spec|specs|e2e|fixtures?|testdata)\//i;

// Names created with CREATE TEMP TABLE (or CREATE TEMP TABLE ... AS) and never as a normal table or view.
export function tempOnlyTables(parsedFiles) {
  const temp = new Set();
  const normal = new Set();
  for (const p of parsedFiles) {
    for (const s of p.statements) {
      const rv = s.kind === "CreateStmt" ? s.node?.relation : s.kind === "CreateTableAsStmt" ? s.node?.into?.rel : s.kind === "ViewStmt" ? s.node?.view : null;
      if (!rv?.relname) continue;
      (rv.relpersistence === "t" ? temp : normal).add(rv.relname);
    }
  }
  return new Set([...temp].filter((n) => !normal.has(n)));
}

// REVOKE on every table, on a schema or as a default: it narrows tables without naming them, so nothing later can tell
// that a table's answer rests on it.
const isRevoke = (n) => !!n && !n.is_grant;
const blanketRevoke = (st) => (st.kind === "AlterDefaultPrivilegesStmt" && isRevoke(st.node?.action)) || (st.kind === "GrantStmt" && isRevoke(st.node) && (st.node.targtype === "ACL_TARGET_ALL_IN_SCHEMA" || st.node.objtype === "OBJECT_SCHEMA"));

export function supabaseFromCode(given, { unreadSql = [], texts = new Map() } = {}) {
  // Beside real migrations, a file the CLI doesn't apply may never have run: a blanket REVOKE in it proves nothing.
  const files = given.some((p) => isAppliedPath(p.path)) ? given.map((p) => (isAppliedPath(p.path) || !p.statements.some(blanketRevoke) ? p : { ...p, statements: p.statements.filter((st) => !blanketRevoke(st)) })) : given;
  const parsedFiles = files.map((p) => (p.statements.some((st) => st.kind === "DoStmt") ? { ...p, statements: p.statements.flatMap((st) => (st.kind === "DoStmt" ? unroll(st) ?? [st] : [st])) } : p));
  const fullModel = buildModel(parsedFiles);
  const model = { ...fullModel, unknownEffects: fullModel.unknownEffects.map((u) => scopeUnknownEffect(u, texts)).filter(Boolean) };
  const unparsedTexts = [];
  for (const p of parsedFiles) {
    if (!p.unparsed.length) continue;
    const t = texts.get(p.path);
    if (typeof t === "string") unparsedTexts.push(t.toLowerCase());
  }
  const doTexts = parsedFiles.flatMap((p) => p.statements.filter((st) => st.kind === "DoStmt" && doBlockMayChangeAccess(st.text)).map((st) => st.text.toLowerCase()));
  // Statements that change access, from SQL files the Supabase CLI doesn't apply (scripts, seed files, dumps).
  const ACCESS = new Set(["AlterTableStmt", "CreatePolicyStmt", "AlterPolicyStmt", "DropStmt", "GrantStmt", "RenameStmt", "ViewStmt", "AlterOwnerStmt", "DoStmt", "CreateFunctionStmt"]);
  const looseTexts = parsedFiles.filter((p) => !isAppliedPath(p.path)).flatMap((p) => p.statements.filter((st) => ACCESS.has(st.kind)).map((st) => st.text.toLowerCase()));
  const dropBlocks = parsedFiles.flatMap((p, order) => p.statements.filter((st) => st.kind === "DoStmt" && /\bdrop\s+policy\b/i.test(st.text) && doBlockMayChangeAccess(st.text)).map((st) => ({ text: st.text.toLowerCase(), order, line: st.line })));
  const fileOrder = new Map(parsedFiles.map((p, i) => [p.path, i]));
  const ctx = { dropBlocks, fileOrder, unreadSql, unparsedTexts, doTexts, looseTexts, applied: parsedFiles.some((p) => isAppliedPath(p.path)) };
  // A policy that calls a function is only as good as Data Map's copy of that function: it must come from a migration
  // that always runs, and nothing unread may have replaced it.
  const blind = unreadSql.length > 0 || model.unknownEffects.some(anyTable);
  const named = (texts, f) => texts.some((t) => namesIt(t, f.name));
  ctx.proof = {
    model,
    trusted: (f) => !blind && !!f.where?.file && isAppliedPath(f.where.file) && !f.where.conditional && !f.where.via && !named(unparsedTexts, f) && !named(doTexts, f) && !named(looseTexts, f),
  };
  // A TEMP table lives for one database session and is never served by the API, so a table that is only ever
  // created as TEMP (one-off scripts) is left out. Tables first created in a test folder (test helpers, fixtures)
  // aren't the app's tables either. Both are counted in a note, never silently dropped.
  const tempOnly = tempOnlyTables(parsedFiles);
  // Counted from the files, not from the relations: Rolelock 0.1.2 no longer lists TEMP tables at all.
  const leftOut = { temp: tempOnly.size, test: 0 };
  // Functions that read a table past its rules. Skipped when the function isn't in a migration that always runs, or when
  // something Data Map couldn't follow takes rights on functions away: by its name, or by a name built at run time.
  const doTextsAll = parsedFiles.flatMap((p) => p.statements.filter((st) => st.kind === "DoStmt").map((st) => st.text.toLowerCase()));
  const locks = [...doTextsAll, ...unparsedTexts, ...looseTexts].filter((t) => /\brevoke\b/.test(t) && /\b(function|routine|procedure)s?\b/.test(t));
  const viaFunctions = functionReads(model, {
    doubt: (f) => !f.where?.file || (ctx.applied && !isAppliedPath(f.where.file)) || !!f.where.conditional || locks.some((t) => namesIt(t, f.name) || /%[is1]|\|\|/.test(t) || /\ball\s+(functions|routines)\b/.test(t)),
  });
  const relations = [];
  for (const rel of [...model.tables.values(), ...model.views.values()]) {
    if (rel.external) continue;
    if (tempOnly.has(rel.name)) continue;
    if (rel.where?.file && SQL_TEST_PATH.test(rel.where.file)) { leftOut.test++; continue; }
    const exposed = rel.schema === "public";
    const columns = [...(rel.columns?.entries() ?? [])].map(([name, c]) => ({ name, type: c?.type ? `${c.type.name}${c.type.array ? "[]" : ""}` : null }));
    let r;
    if (!exposed) {
      r = { level: "unknown", why: [`it is in the ${rel.schema} schema; whether the API serves that schema is set in config.toml or the dashboard`], evidence: [] };
    } else {
      r = relationReach(model, rel, ctx);
    }
    relations.push({ kind: rel.kind === "view" ? "view" : "table", schema: rel.schema, name: rel.name, columns, at: where(rel.where), reach: r.level, why: r.why, evidence: r.evidence, viaFunctions: viaFunctions.get(`${rel.schema}\u0000${rel.name}`) ?? [] });
  }
  // Buckets and the policies on storage.objects.
  const objects = [...model.tables.values()].find((t) => t.schema === "storage" && t.name === "objects");
  const buckets = [];
  for (const b of bucketsFrom(parsedFiles)) {
    if (b.id == null) {
      buckets.push({ name: null, at: b.at, reach: "unknown", why: ["a bucket is created from a query Data Map couldn't read"], evidence: [] });
      continue;
    }
    const why = [];
    let level;
    const pr = objects ? policyReach([...objects.policies.values()], { anonSelect: true, authSelect: true, bucket: b.id, proof: ctx.proof }) : { level: null, evidence: [] };
    if (b.public === true) {
      level = "anyone";
      why.push("the bucket is public: anyone with a file's address can download it");
    } else if (b.public == null) {
      level = pr.level === "anyone" ? "anyone" : "unknown";
      why.push("whether the bucket is public is set in a way Data Map couldn't read");
    } else {
      level = pr.level ?? "service-role";
      why.push(pr.level == null ? "the bucket is private and no SELECT policy on storage.objects lets anon or authenticated read it" : "the bucket is private; read by the SELECT policies on storage.objects");
    }
    const unc = [];
    if (model.unknownEffects.some((u) => anyTable(u) || u.table === "objects")) unc.push("a statement Data Map couldn't model may change the storage policies");
    if (unreadSql.length) unc.push(`${unreadSql.length} SQL file${unreadSql.length > 1 ? "s" : ""} couldn't be read`);
    if (unc.length && level !== "anyone") {
      level = "unknown";
      why.push(...unc);
    }
    buckets.push({ name: b.id, at: b.at, reach: level, why, evidence: pr.evidence ?? [] });
  }
  const notes = [];
  const unparsed = parsedFiles.flatMap((p) => p.unparsed.map((u) => ({ file: p.path, line: u.line, code: u.code })));
  if (unparsed.length) notes.push({ code: "sql-unparsed", count: unparsed.length, where: unparsed.slice(0, 20) });
  if (leftOut.temp || leftOut.test) notes.push({ code: "left-out", temp: leftOut.temp, test: leftOut.test });
  if (fullModel.unknownEffects.length) notes.push({ code: "sql-unmodelled", count: fullModel.unknownEffects.length, setAside: fullModel.unknownEffects.length - model.unknownEffects.length, where: fullModel.unknownEffects.slice(0, 20).map((u) => ({ file: u.file, line: u.line, code: u.code })) });
  return { relations, buckets, notes, viaFunctions, hasStorageObjects: !!objects };
}
