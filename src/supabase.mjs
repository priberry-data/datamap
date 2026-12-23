// Supabase from code: tables, views and storage buckets, and who can read each one. The SQL is parsed and applied by
// Rolelock's migration model (src/rolelock.mjs); this file only reads the model's grants, Row Level Security and
// SELECT policies and turns them into one of the five reach answers (src/reach.mjs).
//
// When in doubt the answer is "unknown": a policy expression Data Map can't prove, a restrictive policy over a broad
// one, a statement inside a DO block or other conditional code, a statement Rolelock couldn't model or that a real
// `supabase db push` would reject, or a SQL file that couldn't be read at all.
import { buildModel, hasPrivilege, isCallerId, literal, strings, rangeVarName, walk, funcNameParts, sortMigrations, isMigrationName, compareBytes } from "./rolelock.mjs";
import { anyOf, allOf } from "./reach.mjs";

const where = (p) => (p && p.file ? { file: p.file, line: p.line || null } : null);

// Order SQL files the way they would run: each supabase/migrations folder in the CLI's order, then every other
// .sql file (schema dumps, seed files, loose scripts) by path.
// Files the Supabase CLI applies: supabase/migrations/<timestamp>_name.sql and declarative supabase/schemas/*.sql.
export function isAppliedPath(p) {
  return (/(^|\/)supabase\/migrations\/[^/]+$/.test(p) && isMigrationName(p)) || /(^|\/)supabase\/schemas\/.+\.sql$/.test(p);
}

export function orderSqlFiles(paths) {
  const mig = paths.filter((p) => /(^|\/)supabase\/migrations\/[^/]+$/.test(p) && isMigrationName(p));
  const rest = paths.filter((p) => !mig.includes(p)).sort(compareBytes);
  return [...sortMigrations(mig), ...rest];
}

export function buildSupabaseModel(parsed) {
  return buildModel(parsed);
}

// ---------------------------------------------------------------------------------------------------------------
// Policy expressions -> reach

function isAuthRole(node, depth = 0) {
  if (!node || depth > 6) return false;
  if (node.TypeCast) return isAuthRole(node.TypeCast.arg, depth + 1);
  if (node.FuncCall) {
    const p = funcNameParts(node.FuncCall);
    return p.length === 2 && p[0] === "auth" && p[1] === "role";
  }
  if (node.SubLink?.subLinkType === "EXPR_SUBLINK") {
    const sel = node.SubLink.subselect?.SelectStmt;
    if (sel && !sel.fromClause && sel.targetList?.length === 1) return isAuthRole(sel.targetList[0].ResTarget?.val, depth + 1);
  }
  if (node.A_Expr?.kind === "AEXPR_OP" && strings(node.A_Expr.name)[0] === "->>") {
    const l = node.A_Expr.lexpr?.FuncCall ? funcNameParts(node.A_Expr.lexpr.FuncCall) : null;
    return !!(l && l[0] === "auth" && l[1] === "jwt" && literal(node.A_Expr.rexpr)?.value === "role");
  }
  return false;
}

const columnName = (n) => {
  const c = n?.TypeCast ? n.TypeCast.arg : n;
  const f = c?.ColumnRef ? strings(c.ColumnRef.fields) : null;
  return f ? f[f.length - 1] : null;
};

// (storage.foldername(name))[n] or storage.filename(name), optionally cast: a part of the file's path.
function isFolderPart(node, depth = 0) {
  if (!node || depth > 4) return false;
  if (node.TypeCast) return isFolderPart(node.TypeCast.arg, depth + 1);
  const fc = node.A_Indirection ? node.A_Indirection.arg?.FuncCall : node.FuncCall;
  if (!fc) return false;
  const p = funcNameParts(fc);
  const arg = fc.args?.[0];
  return p.length === 2 && p[0] === "storage" && (p[1] === "foldername" || p[1] === "filename") && fc.args?.length === 1 && columnName(arg) === "name";
}

// -> "anyone" (always true), "signed-in", "owner", "service-role" (always false) or "unknown".
// ctx.bucket: when set, `bucket_id = 'x'` is true for bucket x and false for any other bucket.
export function classifyExpr(node, ctx = {}, depth = 0) {
  if (!node || depth > 40) return "unknown";
  const lit = node.A_Const ? literal(node) : null;
  if (lit && lit.kind === "bool") return lit.value ? "anyone" : "service-role";
  if (node.TypeCast && node.TypeCast.arg?.A_Const) {
    const l = literal(node.TypeCast.arg);
    if (l && (l.value === true || l.value === "true" || l.value === "t")) return "anyone";
    if (l && (l.value === false || l.value === "false" || l.value === "f")) return "service-role";
  }
  const b = node.BoolExpr;
  if (b) {
    const parts = (b.args ?? []).map((a) => classifyExpr(a, ctx, depth + 1));
    if (b.boolop === "AND_EXPR") return allOf(parts) ?? "unknown";
    if (b.boolop === "OR_EXPR") return anyOf(parts) ?? "unknown";
    return "unknown";
  }
  const nt = node.NullTest;
  if (nt && nt.nulltesttype === "IS_NOT_NULL" && isCallerId(nt.arg)) return "signed-in";
  const a = node.A_Expr;
  if (a && a.kind === "AEXPR_OP" && strings(a.name)[0] === "=") {
    const [l, r] = [a.lexpr, a.rexpr];
    // The caller's id against a plain column (optionally cast), or a storage path part such as
    // (storage.foldername(name))[1]. auth.uid() = coalesce(user_id, auth.uid()) is not owner-only.
    const ownerSide = (x) => columnName(x) != null || isFolderPart(x);
    if ((isCallerId(l) && ownerSide(r)) || (isCallerId(r) && ownerSide(l))) return "owner";
    const roleLit = isAuthRole(l) ? literal(r) ?? literal(r?.TypeCast?.arg) : isAuthRole(r) ? literal(l) ?? literal(l?.TypeCast?.arg) : null;
    if (roleLit) return roleLit.value === "authenticated" ? "signed-in" : roleLit.value === "anon" ? "anyone" : "unknown";
    if (ctx.bucket != null) {
      const col = columnName(l) ?? columnName(r);
      const val = literal(l)?.value ?? literal(r)?.value ?? literal(l?.TypeCast?.arg)?.value ?? literal(r?.TypeCast?.arg)?.value;
      if (col === "bucket_id" && typeof val === "string") return val === ctx.bucket ? "anyone" : "service-role";
    }
  }
  if (a && a.kind === "AEXPR_IN" && ctx.bucket != null && columnName(a.lexpr) === "bucket_id" && strings(a.name)[0] === "=") {
    const vals = (a.rexpr?.List?.items ?? []).map((x) => literal(x)?.value);
    if (vals.length && vals.every((v) => typeof v === "string")) return vals.includes(ctx.bucket) ? "anyone" : "service-role";
  }
  return "unknown";
}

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

function policyReach(policies, { anonSelect, authSelect, bucket = null }) {
  const levels = [];
  const evidence = [];
  const notes = [];
  for (const p of policies) {
    if (!(p.command === "select" || p.command === "all")) continue;
    if (!p.permissive) continue;
    if (bucket != null && p.using && mentionsBucketId(p.using) && classifyExpr(p.using, { bucket }) === "service-role") continue;
    const roles = p.roles ?? [];
    const forAnon = anonSelect && (roles.includes("public") || roles.includes("anon"));
    const forAuth = authSelect && (roles.includes("public") || roles.includes("authenticated"));
    if (!forAnon && !forAuth) continue;
    let cls = p.using ? classifyExpr(p.using, { bucket }) : "unknown";
    if (p.where?.conditional || p.where?.via) {
      cls = "unknown";
      notes.push("conditional-policy");
    }
    if (cls === "service-role") continue;
    evidence.push({ policy: p.name, at: where(p.where), reads: cls });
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
    if (rel.where?.conditional || rel.where?.via) level = "unknown";
    return { level, why, evidence, viaRls: null };
  }
  if (!anon.granted && !auth.granted) {
    level = "service-role";
  } else if (!rel.rls.enabled) {
    level = anon.granted ? "anyone" : "signed-in";
    why.push("Row Level Security is off");
  } else {
    if (rel.rls.where) evidence.push({ rls: "on", at: where(rel.rls.where) });
    const pr = policyReach([...rel.policies.values()], { anonSelect: anon.granted, authSelect: auth.granted });
    evidence.push(...pr.evidence);
    level = pr.level ?? "service-role";
    if (pr.level == null) why.push("Row Level Security is on and no SELECT policy lets anon or authenticated in");
    else {
      why.push("Row Level Security is on; read by its SELECT policies");
      const words = { anyone: "every row, for anyone", "signed-in": "every row, for any signed-in user", owner: "each user's own rows", unknown: "rows Data Map can't work out" };
      for (const p of pr.evidence.slice(0, 3)) why.push(`policy "${String(p.policy).slice(0, 80)}" lets in ${words[p.reads] ?? "unknown rows"}`);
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

// What could have changed this relation without Data Map seeing it.
function uncertaintyFor(model, rel, ctx) {
  const out = [];
  const name = rel.name;
  if (model.unknownEffects.some((u) => u.table == null || u.table === name)) out.push("a statement Data Map couldn't model may change it");
  if (model.wouldErrors.some((w) => w.object === name || w.object === rel.key)) out.push("a statement about it would fail on `supabase db push`");
  if (ctx.unreadSql.length) out.push(`${ctx.unreadSql.length} SQL file${ctx.unreadSql.length > 1 ? "s" : ""} couldn't be read`);
  const lower = name.toLowerCase();
  if (ctx.unparsedTexts.some((t) => t.includes(lower))) out.push("a SQL statement that names it couldn't be parsed");
  // Rolelock applies statements inside DO blocks so they can add a finding; here a DO block could also be what takes
  // access away (enable row level security, revoke), and it may be guarded or never reached.
  if (ctx.looseTexts.some((t) => t.includes(lower))) out.push("a SQL file that isn't a migration changes its access, and it may never have run");
  if (ctx.doTexts.some((t) => t.includes(lower))) out.push("a DO block that names it may change who can read it, and it may never run");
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
// Some statements Rolelock can't model still say plainly what they touch, in their own text:
// - dynamic SQL that grants or revokes rights on functions (execute format('revoke all on function %s from anon'))
//   can't change who reads a table or bucket, so it is set aside;
// - dynamic SQL whose text names one table literally (execute format('grant select (%s) on wiredesk.articles to
//   anon')) can only change that table, so it is narrowed to that table's name;
// - a function created inside a DO block defines a function, not a grant or a policy, so it is set aside.
// Anything else stays an unknown effect on every table. Returns null (set aside) or the effect to keep.
const DYN_FUNCTION = /\bexecute\s+(format\s*\(\s*)?'\s*(grant|revoke)\b[^']*\bon\s+(all\s+)?(function|functions|procedure|procedures|routine|routines)\b[^']*'/i;
const DYN_ONE_TABLE = /\bexecute\s+(format\s*\(\s*)?'\s*(grant|revoke)\b[^']*?\bon\s+(table\s+)?((?:[a-z_][a-z0-9_]*\.)?([a-z_][a-z0-9_]*))\s+(to|from)\b[^']*'/i;
const NESTED_FUNCTION = /^\s*create\s+(or\s+replace\s+)?function\b/i;
export function scopeUnknownEffect(u, texts) {
  if (u.table != null) return u;
  const text = texts.get(u.file);
  if (typeof text !== "string" || !Number.isInteger(u.line)) return u;
  const line = text.split(/\r?\n/)[u.line - 1];
  if (typeof line !== "string") return u;
  if (u.code === "dynamic-sql") {
    if (DYN_FUNCTION.test(line) && !/\b(table|tables|schema|sequence|bucket|policy)\b/i.test(line.replace(/\bon\s+(all\s+)?(function|functions|procedure|procedures|routine|routines)\b/i, ""))) return null;
    const m = DYN_ONE_TABLE.exec(line);
    if (m && !/%[sIL]/.test(m[4]) && !/^(all|function|functions|schema|sequence|sequences)$/i.test(m[5])) return { ...u, table: m[5].toLowerCase() };
    return u;
  }
  if (u.code === "nested-definition-in-do-block" && NESTED_FUNCTION.test(line)) return null;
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

export function supabaseFromCode(parsedFiles, { unreadSql = [], texts = new Map() } = {}) {
  const fullModel = buildModel(parsedFiles);
  const model = { ...fullModel, unknownEffects: fullModel.unknownEffects.map((u) => scopeUnknownEffect(u, texts)).filter(Boolean) };
  const unparsedTexts = [];
  for (const p of parsedFiles) {
    if (!p.unparsed.length) continue;
    const t = texts.get(p.path);
    if (typeof t === "string") unparsedTexts.push(t.toLowerCase());
  }
  const doTexts = parsedFiles.flatMap((p) => p.statements.filter((st) => st.kind === "DoStmt").map((st) => st.text.toLowerCase()));
  // Statements that change access, from SQL files the Supabase CLI doesn't apply (scripts, seed files, dumps).
  const ACCESS = new Set(["AlterTableStmt", "CreatePolicyStmt", "AlterPolicyStmt", "DropStmt", "GrantStmt", "RenameStmt", "ViewStmt", "AlterOwnerStmt", "DoStmt", "CreateFunctionStmt"]);
  const looseTexts = parsedFiles.filter((p) => !isAppliedPath(p.path)).flatMap((p) => p.statements.filter((st) => ACCESS.has(st.kind)).map((st) => st.text.toLowerCase()));
  const ctx = { unreadSql, unparsedTexts, doTexts, looseTexts };
  // A TEMP table lives for one database session and is never served by the API, so a table that is only ever
  // created as TEMP (one-off scripts) is left out. Tables first created in a test folder (test helpers, fixtures)
  // aren't the app's tables either. Both are counted in a note, never silently dropped.
  const tempOnly = tempOnlyTables(parsedFiles);
  // Counted from the files, not from the relations: Rolelock 0.1.2 no longer lists TEMP tables at all.
  const leftOut = { temp: tempOnly.size, test: 0 };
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
    relations.push({ kind: rel.kind === "view" ? "view" : "table", schema: rel.schema, name: rel.name, columns, at: where(rel.where), reach: r.level, why: r.why, evidence: r.evidence });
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
    const pr = objects ? policyReach([...objects.policies.values()], { anonSelect: true, authSelect: true, bucket: b.id }) : { level: null, evidence: [] };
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
    if (model.unknownEffects.some((u) => u.table == null || u.table === "objects")) unc.push("a statement Data Map couldn't model may change the storage policies");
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
  return { relations, buckets, notes, hasStorageObjects: !!objects };
}
