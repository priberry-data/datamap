// Which tables a database function hands out past their own rules.
//
// A `security definer` function runs with its owner's rights, so Row Level Security on the tables it reads doesn't
// apply to it. If outsiders may call it and nothing in it looks at who is calling, the table's own answer isn't the
// whole story. Data Map says so beside the answer and never changes the answer: whether an id in its arguments is hard
// enough to guess, or the rows it picks are meant to be public, is for a person to read.
//
// Most such functions are harmless: they return a total, a link, a yes. So one is named only when the files show that
// the body was read in full, neither it nor a function it calls asks for the caller, it doesn't ask for a secret
// (a token, a password), and a column it puts in its result is one the map calls personal. `gives` holds the columns it
// may put there; src/map.mjs, which knows what is personal, does that last step.
import { canExecute, walk, strings, rangeVarName } from "./rolelock.mjs";

const SCALAR = new Set(["bool", "boolean", "void", "trigger", "event_trigger", "int2", "int4", "int8", "integer", "bigint", "smallint", "numeric", "float4", "float8", "uuid", "date", "time", "timetz", "timestamp", "timestamptz", "interval"]);
const CALLER = /^(uid|jwt|role|email)$/;
const SECRET = /(^|_)(token|secret|otp|password|passcode|passwd|pin|hash)$/i;

const nodesOf = (f) => [...(f.body?.sql ?? []), ...(f.body?.plpgsql?.statements ?? []), ...(f.body?.plpgsql?.exprs ?? [])].map((x) => x.node);

function readBody(f) {
  const tables = [];
  const ctes = new Set();
  const calls = new Set();
  let caller = false;
  const gives = new Set(); // columns named in what a query selects, or put into JSON
  const aliases = new Map(); // alias -> table name
  let star = false; // a `select *` that can reach the result
  const collect = (root) => walk(root, (t, n) => {
    if (t === "SelectStmt") return false; // an inner query is read on its own
    if (t === "ColumnRef") { const last = n.fields?.at(-1); if (last?.String) gives.add(last.String.sval); }
    return true;
  }, 50000);
  const selected = (sel) => {
    for (const x of sel.targetList ?? []) collect(x);
    return (sel.targetList ?? []).some((x) => x.ResTarget?.val?.ColumnRef?.fields?.at(-1)?.A_Star);
  };
  for (const e of f.body?.plpgsql?.exprs ?? []) walk(e.node, (t, n) => { if (t === "FuncCall" && /json|row/.test(strings(n.funcname).at(-1) ?? "")) collect(n); }, 50000);
  for (const node of nodesOf(f)) {
    walk(node, (type, n) => {
      if (type === "SelectStmt" && selected(n) && f.language === "sql") star = true;
      if (type === "RangeSubselect" && n.subquery?.SelectStmt && selected(n.subquery.SelectStmt)) star = true;
      if (type === "RangeVar" && n.alias) aliases.set(n.alias.aliasname, n.relname);
    }, 50000);
    walk(node, (type, n) => {
      if (type === "CommonTableExpr") ctes.add(n.ctename);
      else if (type === "RangeVar") tables.push(rangeVarName(n)); // FROM and JOIN; a write's own target isn't one of these
      else if (type === "SQLValueFunction" && /SESSION_USER/.test(n.op ?? "")) caller = true;
      else if (type === "FuncCall") {
        const p = strings(n.funcname);
        if ((p[0] === "auth" && CALLER.test(p.at(-1))) || p.at(-1) === "current_setting") caller = true;
        else calls.add(p.at(-1));
      }
    }, 50000);
  }
  return { tables: tables.filter((t) => t && (t.schema || !ctes.has(t.name))), calls, caller, gives, whole: (table) => star || gives.has(table) || [...aliases].some(([a, t]) => t === table && gives.has(a)) };
}

const returnsRows = (f) => {
  if (f.returnsTrigger) return false;
  if (f.args.some((a) => ["FUNC_PARAM_OUT", "FUNC_PARAM_INOUT", "FUNC_PARAM_TABLE"].includes(a.mode))) return true;
  return !!f.returns?.name && !SCALAR.has(f.returns.name);
};

// Map of "schema\0table" -> [{ function, by: "anyone" | "signed-in", wholeRow, gives, at }]. doubt(f): true when a statement Data Map
// couldn't follow may have locked the function.
export function functionReads(model, { doubt = () => false } = {}) {
  const all = [...model.functions.values()];
  const cache = new Map();
  const body = (f) => {
    if (!cache.has(f)) cache.set(f, readBody(f));
    return cache.get(f);
  };
  const asksCaller = (f, depth = 0, seen = new Set()) => {
    if (seen.has(f)) return false;
    seen.add(f);
    const b = body(f);
    if (b.caller) return true;
    if (depth >= 5) return true; // too deep to say nothing checks
    return all.some((g) => b.calls.has(g.name) && (g.body?.read !== "full" || asksCaller(g, depth + 1, seen)));
  };
  const out = new Map();
  for (const f of all) {
    if (f.kind !== "function" || f.schema !== "public" || !f.securityDefiner || f.body?.read !== "full" || !returnsRows(f)) continue;
    const by = canExecute(f, "anon").granted ? "anyone" : canExecute(f, "authenticated").granted ? "signed-in" : null;
    if (!by || doubt(f) || f.inArgs.some((a) => SECRET.test(a.name ?? "")) || asksCaller(f)) continue;
    // `returns setof people`: every column of that table.
    const rowOf = f.returns?.name ?? null;
    const outs = f.args.filter((a) => ["FUNC_PARAM_OUT", "FUNC_PARAM_INOUT", "FUNC_PARAM_TABLE"].includes(a.mode)).map((a) => a.name);
    const gives = [...new Set([...body(f).gives, ...outs])];
    for (const t of new Set(body(f).tables.map((x) => `${x.schema ?? "public"}\u0000${x.name}`))) {
      if (!out.has(t)) out.set(t, []);
      const list = out.get(t);
      if (!list.some((x) => x.function === f.name && x.by === by)) list.push({ function: f.name, by, wholeRow: rowOf === t.split("\u0000")[1] || (/^(jsonb?|record)$/.test(rowOf ?? "") && body(f).whole(t.split("\u0000")[1])), gives, at: f.where?.file ? { file: f.where.file, line: f.where.line } : null });
    }
  }
  return out;
}
