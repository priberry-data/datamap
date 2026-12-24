// DO blocks that loop over a list written in the block itself:
//   foreach t in array array['orders', 'invoices'] loop execute format('alter table public.%I enable row level security', t); ...
// Data Map works out the exact statements such a block runs, and treats them like any other statement in the file.
// It never guesses: a query, a function call, a condition or an exception handler it can't settle from the text
// leaves the whole block as it was (unknown).
import { parseExpression, literal, strings, tryParse, tryParsePlpgsql } from "./rolelock.mjs";

const LIMIT = 3000;
class Stop extends Error {}
const stop = () => { throw new Stop(); };
const uncast = (n) => { let x = n; while (x?.TypeCast) x = x.TypeCast.arg; return x; };
const quoteIdent = (s) => (/^[a-z_][a-z0-9_]*$/.test(s) ? s : `"${s.replace(/"/g, '""')}"`);
const text = (v) => (typeof v === "string" ? v : typeof v === "number" ? String(v) : stop());

function format([template, ...args]) {
  if (typeof template !== "string") stop();
  let i = 0;
  const out = template.replace(/%(?:(\d+)\$)?(.?)/gs, (_, at, k) => {
    if (k === "%" && !at) return "%";
    if (at) i = Number(at) - 1;
    if (!"IsL".includes(k) || !k || i < 0 || i >= args.length) stop();
    const v = text(args[i++]);
    return k === "I" ? quoteIdent(v) : k === "L" ? `'${v.replace(/'/g, "''")}'` : v;
  });
  return out;
}

function evaluate(node, env) {
  const x = uncast(node);
  if (!x) stop();
  const l = literal(x);
  if (l) return l.kind === "null" ? null : l.value;
  if (x.ColumnRef) {
    const f = strings(x.ColumnRef.fields);
    if (f.length !== (x.ColumnRef.fields ?? []).length) stop();
    const v = f.length === 1 ? env.get(f[0]) : f.length === 2 ? env.get(f[0])?.[f[1]] : undefined;
    return v === undefined ? stop() : v;
  }
  if (x.A_ArrayExpr) return (x.A_ArrayExpr.elements ?? []).map((e) => evaluate(e, env));
  if (x.FuncCall) {
    const p = strings(x.FuncCall.funcname).filter((s) => s !== "pg_catalog");
    const args = (x.FuncCall.args ?? []).map((a) => evaluate(a, env));
    if (p.length !== 1 || x.FuncCall.func_variadic) stop();
    if (p[0] === "format") return format(args);
    if (p[0] === "quote_ident" && args.length === 1) return quoteIdent(text(args[0]));
    if (p[0] === "lower" && args.length === 1) return text(args[0]).toLowerCase();
    return stop();
  }
  const a = x.A_Expr;
  if (a?.kind === "AEXPR_OP") {
    const op = strings(a.name)[0], [v, w] = [evaluate(a.lexpr, env), evaluate(a.rexpr, env)];
    if (op === "||") return text(v) + text(w);
    if (v == null || w == null || typeof v !== typeof w || typeof v === "object") stop();
    if (op === "=") return v === w;
    if (op === "<>") return v !== w;
  }
  if (a?.kind === "AEXPR_IN") {
    const v = evaluate(a.lexpr, env), list = (a.rexpr?.List?.items ?? []).map((i) => evaluate(i, env));
    if (v == null || list.some((i) => typeof i !== typeof v)) stop();
    return strings(a.name)[0] === "=" ? list.includes(v) : !list.includes(v);
  }
  if (x.BoolExpr) {
    const v = x.BoolExpr.args.map((n) => evaluate(n, env));
    if (v.some((b) => typeof b !== "boolean")) stop();
    return x.BoolExpr.boolop === "AND_EXPR" ? v.every(Boolean) : x.BoolExpr.boolop === "OR_EXPR" ? v.some(Boolean) : !v[0];
  }
  if (x.CaseExpr) {
    const c = x.CaseExpr, on = c.arg ? evaluate(c.arg, env) : undefined;
    for (const w of (c.args ?? []).map((n) => n.CaseWhen)) {
      const v = evaluate(w.expr, env);
      if (v == null || (c.arg ? typeof v !== typeof on : typeof v !== "boolean")) stop();
      if (c.arg ? v === on : v) return evaluate(w.result, env);
    }
    return c.defresult ? evaluate(c.defresult, env) : null;
  }
  if (x.NullTest) return (evaluate(x.NullTest.arg, env) == null) === (x.NullTest.nulltesttype === "IS_NULL");
  return stop();
}

const query = (e) => e?.PLpgSQL_expr?.query ?? stop();
const value = (e, env) => {
  const r = parseExpression(query(e));
  return r.ok ? evaluate(r.value, env) : stop();
};

// The rows of a FOR ... IN query that reads only a written-out list: [{ column: value }].
function listRows(sql, env) {
  const r = tryParse(sql);
  const s = r.ok && r.value.stmts?.length === 1 ? r.value.stmts[0].stmt?.SelectStmt : null;
  const plain = (q) => q && (q.op === undefined || q.op === "SETOP_NONE") && !q.withClause && !q.whereClause && !q.groupClause && !q.havingClause && !q.limitCount && !q.limitOffset && !q.distinctClause;
  if (!plain(s)) stop();
  const fromValues = (q, names) => q.valuesLists.map((row) => Object.fromEntries((row.List?.items ?? []).map((v, i) => [names?.[i] ?? `column${i + 1}`, evaluate(v, env)])));
  const unnest = (fc, name) => {
    const v = fc && strings(fc.funcname).join(".") === "unnest" && fc.args?.length === 1 ? evaluate(fc.args[0], env) : stop();
    return Array.isArray(v) ? v.map((e) => ({ [name]: e })) : stop();
  };
  if (s.valuesLists) return fromValues(s);
  const targets = (s.targetList ?? []).map((t) => t.ResTarget);
  if (!s.fromClause) return targets.length === 1 ? unnest(targets[0].val?.FuncCall, targets[0].name ?? "unnest") : stop();
  if (s.fromClause.length !== 1) stop();
  const sub = s.fromClause[0].RangeSubselect, fn = s.fromClause[0].RangeFunction;
  let rows;
  if (sub) {
    const q = sub.subquery?.SelectStmt;
    if (!plain(q) || !q.valuesLists) stop();
    rows = fromValues(q, strings(sub.alias?.colnames ?? []));
  } else if (fn && !fn.ordinality && fn.functions?.length === 1) {
    rows = unnest(fn.functions[0].List?.items?.[0]?.FuncCall, strings(fn.alias?.colnames ?? [])[0] ?? fn.alias?.aliasname ?? "unnest");
  } else stop();
  if (targets.length === 1 && targets[0].val?.ColumnRef?.fields?.some((f) => f.A_Star)) return rows;
  return rows.map((row) => Object.fromEntries(targets.map((t) => {
    const f = strings(t.val?.ColumnRef?.fields ?? []);
    const c = f.at(-1);
    return c != null && Object.hasOwn(row, c) ? [t.name ?? c, row[c]] : stop();
  })));
}

function run(body, env, datums, out) {
  const bind = (v, row) => {
    if (v?.PLpgSQL_rec) return env.set(v.PLpgSQL_rec.refname, row);
    const fields = v?.PLpgSQL_row?.fields;
    const values = Object.values(row);
    if (!fields || fields.length !== values.length) stop();
    fields.forEach((f, i) => env.set(f.name, values[i]));
  };
  const nameOf = (n) => datums[n]?.PLpgSQL_var?.refname ?? stop();
  for (const node of body ?? []) {
    const k = Object.keys(node)[0], s = node[k];
    if (out.length > LIMIT) stop();
    if (k === "PLpgSQL_stmt_return" && !s.expr) return;
    if (k === "PLpgSQL_stmt_raise" && s.elog_level < 21) continue;
    if (k === "PLpgSQL_stmt_block" && !s.exceptions) run(s.body, env, datums, out);
    else if (k === "PLpgSQL_stmt_foreach_a" && !s.slice) {
      const list = value(s.expr, env);
      if (!Array.isArray(list)) stop();
      for (const v of list) { env.set(nameOf(s.varno), v); run(s.body, env, datums, out); }
    } else if (k === "PLpgSQL_stmt_fors") {
      for (const row of listRows(query(s.query), env)) { bind(s.var, row); run(s.body, env, datums, out); }
    } else if (k === "PLpgSQL_stmt_assign") {
      const m = /^\s*"?([a-z_][\w$]*)"?\s*:?=\s*([\s\S]+)$/i.exec(query(s.expr));
      const r = m ? parseExpression(m[2]) : null;
      if (!r?.ok || m[1].toLowerCase() !== nameOf(s.varno)) stop();
      env.set(nameOf(s.varno), evaluate(r.value, env));
    } else if (k === "PLpgSQL_stmt_if") {
      const yes = (e) => { const v = value(e, env); return typeof v === "boolean" ? v : stop(); };
      const branch = yes(s.cond) ? s.then_body : (s.elsif_list ?? []).map((e) => e.PLpgSQL_if_elsif).find((e) => yes(e.cond))?.stmts ?? s.else_body;
      run(branch, env, datums, out);
    } else if (k === "PLpgSQL_stmt_dynexecute" && !s.into && !s.params) out.push({ sql: text(value(s.query, env)), line: s.lineno ?? 1 });
    else if (k === "PLpgSQL_stmt_execsql" && !s.into) out.push({ sql: query(s.sqlstmt), line: s.lineno ?? 1, fixed: true });
    else stop();
  }
}

// st: a DoStmt from parseSqlFile. -> the statements it runs, or null when that can't be told from its text.
export function unroll(st) {
  const p = tryParsePlpgsql(st.text);
  const fn = p.ok && p.value.plpgsql_funcs?.length === 1 ? p.value.plpgsql_funcs[0].PLpgSQL_function : null;
  if (!fn?.action) return null;
  const out = [];
  try {
    const env = new Map();
    for (const d of fn.datums ?? []) if (d.PLpgSQL_var?.default_val) env.set(d.PLpgSQL_var.refname, value(d.PLpgSQL_var.default_val, env));
    run([fn.action], env, fn.datums ?? [], out);
    const names = new Set(env.keys());
    return out.flatMap(({ sql, line, fixed }) => {
      const r = tryParse(sql);
      if (!r.ok) stop();
      return (r.value.stmts ?? []).map(({ stmt }) => {
        const kind = Object.keys(stmt)[0];
        // Nested code, and plain SQL that uses one of the block's variables, aren't followed.
        if (kind === "DoStmt" || kind === "CreateFunctionStmt" || kind === "CallStmt" || kind === "SelectStmt") stop();
        if (fixed && [...names].some((n) => new RegExp(`(^|[^\\w$])${n.replace(/\$/g, "\\$")}($|[^\\w$])`, "i").test(sql))) stop();
        const at = st.line + line - 1;
        return { index: st.index, kind, node: stmt[kind], base: 0, start: 0, end: sql.length, line: at, endLine: at, text: sql, unrolled: true };
      });
    });
  } catch (e) {
    if (e instanceof Stop || e instanceof RangeError) return null;
    throw e;
  }
}
