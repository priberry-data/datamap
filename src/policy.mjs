// What a policy expression proves about who gets through. Every answer is an upper bound: "members" means the files
// prove that nobody gets through without signing in AND without a check that looks the caller up (a role, a team, a
// row of their own somewhere). What can't be proven is "unknown". Nothing here runs SQL.
//
// The proof rests on two facts about Postgres:
//   1. auth.uid() is null for a visitor who isn't signed in, and `x = null` is never true. So a condition that must
//      hold and compares something with the caller's id lets no visitor in.
//   2. A subquery that finds no row makes EXISTS false, IN (...) not true, and a scalar subquery null.
import { parseExpression, isCallerId, literal, strings, rangeVarName, walk, funcNameParts } from "./rolelock.mjs";
import { anyOf, allOf } from "./reach.mjs";

const MAX_DEPTH = 40;
// Who a view's own query returns rows to, or null when it doesn't narrow them. auth.uid() inside a view is still the
// caller's id, whoever owns the view.
export const viewRows = (view, ctx) => rowsFor(view.query?.SelectStmt, ctx, {}, 0);
// Does the view's query depend on the caller, or on a function of the app's own, in a way that isn't worked out above?
export function viewAsks(view, ctx) {
  let hit = false;
  walk(view.query?.SelectStmt?.whereClause, (t, n) => {
    if (t !== "FuncCall") return !hit;
    const p = strings(n.funcname);
    if (p[0] === "auth" || [...ctx.model.functions.values()].some((f) => f.name === p.at(-1))) hit = true;
    return !hit;
  }, 20000);
  return hit;
}
// A policy on the row alone: the rows it matches are open to everyone it covers.
export const opensSomeRows = (node, ctx) => classify(node, { ...ctx, rows: true }) === "anyone";

const NARROW = new Set(["signed-in", "members", "owner", "service-role"]);
const uncast = (n) => { let x = n; for (let i = 0; i < 8 && x?.TypeCast; i++) x = x.TypeCast.arg; return x; };
const lit = (n) => literal(n) ?? literal(uncast(n));

// `(select <expr>)` with nothing else in it is just <expr>: the form Supabase recommends for speed.
function unwrap(node) {
  let x = uncast(node);
  for (let i = 0; i < 6; i++) {
    const sel = x?.SubLink?.subLinkType === "EXPR_SUBLINK" ? x.SubLink.subselect?.SelectStmt : null;
    if (!sel || sel.fromClause || sel.whereClause || sel.valuesLists || sel.op !== undefined && sel.op !== "SETOP_NONE" || sel.targetList?.length !== 1) break;
    x = uncast(sel.targetList[0].ResTarget?.val);
  }
  return x;
}

const fields = (n) => {
  const c = uncast(n)?.ColumnRef;
  if (!c || (c.fields ?? []).some((f) => f.A_Star)) return null;
  return strings(c.fields);
};

// auth.jwt() -> 'a' ->> 'b': the path of keys, or null when it is something else.
function jwtPath(node, depth = 0) {
  const x = unwrap(node);
  if (!x || depth > 6) return null;
  if (x.FuncCall) {
    const p = funcNameParts(x.FuncCall);
    return p.length === 2 && p[0] === "auth" && p[1] === "jwt" ? [] : null;
  }
  const a = x.A_Expr;
  if (a?.kind === "AEXPR_OP" && ["->", "->>"].includes(strings(a.name)[0])) {
    const l = jwtPath(a.lexpr, depth + 1);
    const k = lit(a.rexpr)?.value;
    return l && typeof k === "string" ? [...l, k] : null;
  }
  return null;
}
const isCallerEmail = (node) => {
  const x = unwrap(node);
  if (x?.FuncCall) { const p = funcNameParts(x.FuncCall); return p.length === 2 && p[0] === "auth" && p[1] === "email"; }
  const j = jwtPath(node);
  return !!j && j.length === 1 && j[0] === "email";
};

// Inside a function, a parameter that was given the caller's id is the caller's id. A bare name that is also a column
// of a table being read means the COLUMN in a SQL function, so it is not trusted unless the table's columns are known
// and don't include it: `where user_id = user_id` is true for every row.
function isCaller(node, env) {
  if (isCallerId(node)) return true;
  if (!env.fn) return false;
  const x = unwrap(node);
  if (x?.ParamRef) return env.fn.callerAt.has(x.ParamRef.number);
  const f = fields(x);
  if (!f) return false;
  if (f.length === 2) return f[0] === env.fn.name && env.fn.caller.has(f[1]);
  return f.length === 1 && env.fn.caller.has(f[0]) && !(env.shadow ?? []).some((cols) => cols == null || cols.has(f[0]));
}
const isParam = (node, env) => {
  const x = unwrap(node);
  if (!env.fn) return false;
  if (x?.ParamRef) return true;
  const f = fields(x);
  return !!f && env.fn.params.has(f.at(-1));
};
const isColumn = (node, env) => fields(node) != null && !isParam(node, env);

// The tables of a FROM list (null for a subquery or function) and the join conditions every row must meet: those of
// inner joins, but not of an outer join, which keeps rows that don't match.
function readFrom(list) {
  const tables = [], conds = [];
  const visit = (n, depth, must) => {
    if (depth > 12) return false;
    if (n.RangeVar) { tables.push(rangeVarName(n.RangeVar)); return true; }
    if (n.RangeSubselect || n.RangeFunction) { tables.push(null); return true; }
    const j = n.JoinExpr;
    if (!j || j.isNatural) return false;
    const type = j.jointype ?? "JOIN_INNER";
    if (type === "JOIN_INNER" && j.quals && must) conds.push(j.quals);
    return visit(j.larg, depth + 1, must && (type === "JOIN_INNER" || type === "JOIN_LEFT")) && visit(j.rarg, depth + 1, must && (type === "JOIN_INNER" || type === "JOIN_RIGHT"));
  };
  return (list ?? []).every((n) => visit(n, 0, true)) && tables.length ? { tables, conds } : null;
}
const conjuncts = (n, out = []) => {
  if (n?.BoolExpr?.boolop === "AND_EXPR") for (const a of n.BoolExpr.args ?? []) conjuncts(a, out);
  else if (n) out.push(n);
  return out;
};

// Who can make this SELECT return a row? A level when a condition that must hold narrows it, else null.
// Aggregates return a row even when nothing matches, so any function in the select list is refused, as are set
// operations, WITH, GROUP BY and HAVING.
// bare: only whether a row exists matters (EXISTS, IS NOT NULL), not what is in it.
function rowsFor(sel, ctx, env, depth, bare = false) {
  if (!sel || depth > MAX_DEPTH) return null;
  if ((sel.op !== undefined && sel.op !== "SETOP_NONE") || sel.withClause || sel.groupClause || sel.havingClause || sel.valuesLists) return null;
  let call = false;
  walk(sel.targetList ?? [], (t) => { if (t === "FuncCall") call = true; return !call; }, 5000);
  if (call) return null;
  const from = readFrom(sel.fromClause);
  if (!from) return null;
  const cols = from.tables.map((t) => {
    const r = ctx.model?.tables.get(`${t?.schema ?? "public"}.${t?.name}`);
    return r && !r.external && r.columnsComplete !== false ? r.columns : null;
  });
  // A table whose columns aren't known could have a column of the parameter's name, unless the name can only be a
  // parameter by convention (_user_id, p_user_id).
  const byConvention = env.fn && [...env.fn.caller].every((n) => /^(_|p_|v_|in_)/.test(n));
  const inner = { ...env, inQuery: true, shadow: [...(env.shadow ?? []), ...cols.map((c) => c ?? (byConvention ? new Map() : null))] };
  const all = [...from.conds, sel.whereClause].flatMap((c) => conjuncts(c));
  const levels = all.map((c) => classify(c, { ...ctx, bucket: null, rows: true }, inner, depth + 1));
  const hits = levels.filter((l) => NARROW.has(l));
  if (!hits.length) return null;
  if (hits.includes("service-role")) return "service-role";
  if (hits.every((l) => l === "signed-in")) return "signed-in";
  // A check on raw_user_meta_data is one anybody signed in can pass: they write it themselves.
  if (userEditable(all)) return "signed-in";
  // `exists (select 1 from profiles where id = auth.uid())`: a profile table has a row for every user,
  // so this is no narrower than being signed in. When the row's value is compared with something, it is.
  if (bare && from.tables.length === 1 && all.length === 1 && hits[0] === "owner") {
    if (/^(user_?)?(profiles?|users?|accounts?)$/.test(from.tables[0]?.name ?? "")) return "signed-in";
  }
  return "members";
}

// Is this value null for a visitor who isn't signed in? -> the level of the people it isn't null for, or null.
function valueFor(node, ctx, env, depth, bare = false) {
  if (depth > MAX_DEPTH) return null;
  const x = unwrap(node);
  const sel = x?.SubLink?.subLinkType === "EXPR_SUBLINK" ? x.SubLink.subselect?.SelectStmt : null;
  if (sel) {
    const l = rowsFor(sel, ctx, env, depth + 1, bare || constantOnly(sel));
    return l && userEditable(sel.targetList) ? "signed-in" : l;
  }
  if (x?.FuncCall) return throughFunction(x.FuncCall, ctx, env, depth + 1, (body, e, c) => valueFor(body, c, e, depth + 2, bare));
  const j = jwtPath(node);
  if (j && j.length > 1 && j[0] === "app_metadata") return "members";
  if (j && j.length > 1 && j[0] === "user_metadata") return "signed-in"; // each user can write their own
  return null;
}
// raw_user_meta_data is written by the user, so a role read from it is one anybody signed in can give themselves.
const constantOnly = (sel) => (sel.targetList ?? []).every((t) => lit(t.ResTarget?.val));
function userEditable(list) {
  let hit = false;
  walk(list ?? [], (t, n) => { if (t === "ColumnRef" && strings(n.fields).at(-1) === "raw_user_meta_data") hit = true; return !hit; }, 5000);
  return hit;
}

// Follow a call into a function the migrations define. use(expression, env) judges what it returns.
function throughFunction(fc, ctx, env, depth, use) {
  if (!ctx.model || depth > MAX_DEPTH || (ctx.stack ?? []).length > 5) return null;
  const parts = funcNameParts(fc);
  const [schema, name] = parts.length > 1 ? parts.slice(-2) : [null, parts[0]];
  if (fc.agg_star || fc.over || fc.agg_filter || fc.func_variadic) return null;
  const args = fc.args ?? [];
  if (args.some((a) => a.NamedArgExpr)) return null;
  const found = [...ctx.model.functions.values()].filter((f) => f.name === name && (schema ? f.schema === schema : true));
  const f = found[0];
  if (found.length !== 1 || !ctx.trusted?.(f) || f.kind !== "function" || f.inArgs.length !== args.length || (ctx.stack ?? []).includes(f.key)) return null;
  const caller = new Set(), callerAt = new Set(), params = new Set(f.args.map((a) => a.name).filter(Boolean));
  args.forEach((a, i) => {
    if (!isCaller(a, env)) return;
    callerAt.add(i + 1);
    if (f.inArgs[i].name) caller.add(f.inArgs[i].name);
  });
  const next = { fn: { name, caller, callerAt, params }, shadow: [] };
  const inside = { ...ctx, stack: [...(ctx.stack ?? []), f.key] };
  let expr = null;
  if (f.language === "sql") {
    if (f.body?.read !== "full" || f.body.sql.length !== 1) return null;
    const sel = f.body.sql[0].node?.SelectStmt;
    if (!sel) return null;
    if (sel.fromClause) {
      const l = rowsFor(sel, inside, next, depth + 1, constantOnly(sel));
      return l && userEditable(sel.targetList) ? "signed-in" : l;
    }
    if (sel.whereClause || sel.targetList?.length !== 1 || (sel.op !== undefined && sel.op !== "SETOP_NONE") || sel.valuesLists) return null;
    expr = sel.targetList[0].ResTarget?.val;
  } else if (f.language === "plpgsql") {
    // Only the body that is a single RETURN: anything with variables or branches isn't followed.
    const m = /^\s*begin\s+return\s+([^;]+);\s*end\s*;?\s*$/i.exec(String(f.bodyText ?? "").replace(/--[^\n]*/g, " "));
    if (!m || /^(query|next)\b/i.test(m[1])) return null;
    const r = parseExpression(m[1]);
    expr = r?.ok ? r.value ?? r.node ?? r.expr : null;
  }
  return expr ? use(expr, next, inside) : null;
}

const isRole = (node) => {
  const x = unwrap(node);
  if (x?.FuncCall) { const p = funcNameParts(x.FuncCall); return p.length === 2 && p[0] === "auth" && p[1] === "role"; }
  const j = jwtPath(node);
  return !!j && j.length === 1 && j[0] === "role";
};
// (storage.foldername(name))[n] or storage.filename(name): a part of the file's path.
function isFolderPart(node) {
  const x = uncast(node);
  const fc = x?.A_Indirection ? x.A_Indirection.arg?.FuncCall : x?.FuncCall;
  if (!fc) return false;
  const p = funcNameParts(fc);
  return p.length === 2 && p[0] === "storage" && ["foldername", "filename"].includes(p[1]) && fc.args?.length === 1 && fields(fc.args[0])?.at(-1) === "name";
}

// ctx.bucket: when set, `bucket_id = 'x'` is true for bucket x and false for any other bucket.
// ctx.rows: a condition on the row alone (is_published = true) lets anyone read the rows it matches: "anyone". Without
// it such a condition is "unknown", which is how the caller tells "every row" from "some rows".
export function classify(node, ctx = {}, env = {}, depth = 0) {
  if (!node || depth > MAX_DEPTH) return "unknown";
  const rowOnly = ctx.rows ? "anyone" : "unknown";
  const go = (n) => classify(n, ctx, env, depth + 1);
  const l0 = lit(node);
  if (l0) {
    if (l0.value === true || l0.value === "true" || l0.value === "t") return "anyone";
    if (l0.value === false || l0.value === "false" || l0.value === "f") return "service-role";
    return "unknown";
  }
  const x = unwrap(node);
  if (x !== uncast(node)) return go(x);
  const b = x.BoolExpr;
  if (b) {
    if (b.boolop === "AND_EXPR") return allOf(b.args.map(go)) ?? "unknown";
    if (b.boolop === "OR_EXPR") return anyOf(b.args.map(go)) ?? "unknown";
    const inner = uncast(b.args?.[0]);
    return inner?.ColumnRef && isColumn(inner, env) ? rowOnly : "unknown";
  }
  if (x.ColumnRef) return isColumn(x, env) ? rowOnly : "unknown";
  if (x.BooleanTest) return isColumn(x.BooleanTest.arg, env) ? rowOnly : "unknown";
  if (x.NullTest) {
    const { arg, nulltesttype } = x.NullTest;
    if (nulltesttype === "IS_NOT_NULL" && isCaller(arg, env)) return "signed-in";
    if (isColumn(arg, env)) return rowOnly;
    return (nulltesttype === "IS_NOT_NULL" && valueFor(arg, ctx, env, depth + 1, true)) || "unknown";
  }
  const s = x.SubLink;
  if (s) {
    const sel = s.subselect?.SelectStmt;
    if (s.subLinkType === "EXISTS_SUBLINK") return rowsFor(sel, ctx, env, depth + 1, true) ?? "unknown";
    if (s.subLinkType === "ANY_SUBLINK" && (!s.operName || strings(s.operName)[0] === "=")) {
      const l = rowsFor(sel, ctx, env, depth + 1);
      if (l) return l;
      // x in (select my_team_ids(auth.uid()))
      if (sel && !sel.fromClause && !sel.whereClause && sel.targetList?.length === 1) return valueFor(sel.targetList[0].ResTarget?.val, ctx, env, depth + 1) ?? "unknown";
    }
    // `(select is_admin())` was unwrapped above; a scalar subquery with a FROM that returns the yes or no itself:
    if (s.subLinkType === "EXPR_SUBLINK") return valueFor(x, ctx, env, depth + 1) ?? "unknown";
    return "unknown";
  }
  if (x.FuncCall) return throughFunction(x.FuncCall, ctx, env, depth + 1, (body, e, c) => inFunction(classify(body, { ...c, bucket: null, rows: false }, e, depth + 2))) ?? "unknown";
  const a = x.A_Expr;
  if (!a) return "unknown";
  const op = strings(a.name)[0];
  const [l, r] = [a.lexpr, a.rexpr];
  if (op === "=" && a.kind === "AEXPR_OP") {
    for (const [me, other] of [[l, r], [r, l]]) {
      // An email is a check, not ownership: whether it was confirmed is a project setting the files don't show.
      if (isCallerEmail(me) && isColumn(other, env)) return "members";
      // The caller's id against a column or a part of a file's path. auth.uid() = coalesce(user_id,
      // auth.uid()) is not owner-only.
      if (isCaller(me, env) && (isColumn(other, env) || isFolderPart(other))) return "owner";
      if (isRole(me) && lit(other)) return { authenticated: "signed-in", anon: "anyone", service_role: "service-role" }[lit(other).value] ?? "unknown";
      if (ctx.bucket != null && fields(me)?.at(-1) === "bucket_id" && typeof lit(other)?.value === "string") return lit(other).value === ctx.bucket ? "anyone" : "service-role";
    }
  }
  if (a.kind === "AEXPR_IN" && op === "=" && ctx.bucket != null && fields(l)?.at(-1) === "bucket_id") {
    const vals = (r?.List?.items ?? []).map((v) => lit(v)?.value);
    if (vals.length && vals.every((v) => typeof v === "string")) return vals.includes(ctx.bucket) ? "anyone" : "service-role";
  }
  if (op === "=" && ["AEXPR_OP", "AEXPR_IN", "AEXPR_OP_ANY"].includes(a.kind)) {
    // A value looked up for the caller is null for a visitor, and null equals nothing.
    const v = valueFor(l, ctx, env, depth + 1) ?? (a.kind === "AEXPR_IN" ? null : valueFor(r, ctx, env, depth + 1));
    if (v) return v;
  }
  // A comparison of the row's own columns with fixed values or the clock.
  const fixed = (n) => {
    const y = uncast(n);
    if (!y || lit(n) || isColumn(n, env) || isFolderPart(n) || y.SQLValueFunction) return true;
    if (y.FuncCall) return funcNameParts(y.FuncCall).at(-1) === "now" && !y.FuncCall.args;
    if (y.List) return y.List.items.every(fixed);
    if (y.A_ArrayExpr) return (y.A_ArrayExpr.elements ?? []).every(fixed);
    return false;
  };
  if (["AEXPR_OP", "AEXPR_IN", "AEXPR_OP_ANY", "AEXPR_LIKE", "AEXPR_ILIKE"].includes(a.kind) && l && r && fixed(l) && fixed(r) && (isColumn(l, env) || isColumn(r, env) || isFolderPart(l) || isFolderPart(r))) return rowOnly;
  return "unknown";
}
// "Owner" inside a function is about a row of some other table: outside it, that is a check, not the row's owner.
const inFunction = (l) => (l === "owner" ? "members" : l);
