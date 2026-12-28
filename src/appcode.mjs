// What the app's own code says about its data, read as syntax trees (Rolelock's Babel wrapper), never run:
//   Supabase:  supabase.from('profiles').select('email, phone') / .insert({ ... }) / .update / .upsert / .eq('col')
//              supabase.storage.from('avatars')
//              generated types: Database['public']['Tables'][name]['Row'] in database.types.ts and similar files
//   Firebase:  collection(db, 'users'), doc(db, 'users', id), db.collection('users'), ref(db, 'users/...'),
//              and the keys of objects passed to setDoc / addDoc / updateDoc / set / update / push next to them.
// Only string literals count. A table name built at run time is not followed.
import { parseTs } from "./rolelock.mjs";
import { drizzleTable, tableCreators, SNAKE } from "./orm.mjs";

const MAX_NODES = 400000;

function strVal(n) {
  if (!n) return null;
  if (n.type === "StringLiteral") return n.value;
  if (n.type === "TemplateLiteral" && n.expressions.length === 0 && n.quasis.length === 1) return n.quasis[0].value.cooked ?? null;
  return null;
}

const propName = (m) => (m?.type === "MemberExpression" || m?.type === "OptionalMemberExpression") && !m.computed && m.property?.type === "Identifier" ? m.property.name : (m?.computed ? strVal(m.property) : null);

function objectKeys(n) {
  if (!n) return [];
  if (n.type === "ArrayExpression") return n.elements.flatMap((e) => objectKeys(e));
  if (n.type !== "ObjectExpression") return [];
  const out = [];
  for (const p of n.properties) {
    if (p.type !== "ObjectProperty" && p.type !== "ObjectMethod") continue;
    if (p.computed) continue;
    const k = p.key?.type === "Identifier" ? p.key.name : strVal(p.key);
    if (k) out.push(k);
  }
  return out;
}

// PostgREST select text: "id, email, phone, orders(address), alias:column, col::text" -> top-level column names.
export function selectColumns(text) {
  const out = [];
  let depth = 0;
  let cur = "";
  for (const c of String(text).slice(0, 4000)) {
    if (c === "(") depth++;
    else if (c === ")") depth--;
    if (depth === 0 && c === ",") {
      out.push(cur);
      cur = "";
    } else if (depth === 0 && c !== ")") cur += c;
  }
  out.push(cur);
  return out
    .map((s) => s.trim())
    .filter((s) => s && s !== "*" && !s.endsWith("("))
    .map((s) => s.replace(/\(.*$/s, "").split("::")[0])
    .map((s) => (s.includes(":") ? s.slice(s.indexOf(":") + 1) : s).replace(/^!?inner$/, "").replace(/!.*$/, "").trim())
    .filter((s) => /^[A-Za-z_][A-Za-z0-9_]*$/.test(s));
}

function walkAst(root, visit) {
  const stack = [root];
  let n = 0;
  while (stack.length) {
    const cur = stack.pop();
    if (!cur || typeof cur !== "object") continue;
    if (++n > MAX_NODES) return false;
    if (Array.isArray(cur)) {
      for (let i = cur.length - 1; i >= 0; i--) stack.push(cur[i]);
      continue;
    }
    if (typeof cur.type === "string") visit(cur);
    for (const k of Object.keys(cur)) {
      if (k === "loc" || k === "start" || k === "end" || k === "extra" || k === "range") continue;
      const v = cur[k];
      if (v && typeof v === "object") stack.push(v);
    }
  }
  return true;
}

// From a call chain like a.b().from('x').select('...').eq('c', v) find the .from('x') call underneath.
function fromCallBelow(node, depth = 0) {
  let cur = node;
  while (cur && depth++ < 50) {
    if (cur.type === "CallExpression" || cur.type === "OptionalCallExpression") {
      const callee = cur.callee;
      if (propName(callee) === "from" && strVal(cur.arguments[0]) != null) return { name: strVal(cur.arguments[0]), storage: propName(callee.object) === "storage", schema: schemaOf(callee.object) };
      cur = callee?.object ?? null;
    } else if (cur.type === "MemberExpression" || cur.type === "OptionalMemberExpression") cur = cur.object;
    else if (cur.type === "AwaitExpression" || cur.type === "TSNonNullExpression" || cur.type === "TSAsExpression") cur = cur.expression ?? cur.argument;
    else return null;
  }
  return null;
}

// supabase.schema('billing').from('invoices')
function schemaOf(obj) {
  if (obj && (obj.type === "CallExpression" || obj.type === "OptionalCallExpression") && propName(obj.callee) === "schema") return strVal(obj.arguments[0]);
  return null;
}

const FIRESTORE_WRITES = new Set(["setDoc", "addDoc", "updateDoc"]);
const FILTERS = new Set(["eq", "neq", "gt", "gte", "lt", "lte", "like", "ilike", "is", "in", "contains", "match", "order"]);

// -> { supabaseTables: Map<"schema.name", {schema, name, columns:Set, at}>, buckets: Map, firestore: Map, rtdb: Map, types: Map, unparsed }
export function readAppCode(files) {
  const out = { tables: new Map(), buckets: new Map(), firestore: new Map(), rtdb: new Map(), types: new Map(), drizzle: [], unparsed: [] };
  const table = (schema, name, at) => {
    const key = `${schema ?? "public"}\u0000${name}`;
    if (!out.tables.has(key)) out.tables.set(key, { schema: schema ?? "public", name, columns: new Set(), at });
    return out.tables.get(key);
  };
  const coll = (map, name, at) => {
    if (!map.has(name)) map.set(name, { name, columns: new Set(), at });
    return map.get(name);
  };
  const snakeCase = files.some((f) => SNAKE.test(f.text));
  for (const f of files) {
    if (!/\.(m|c)?[jt]sx?$/.test(f.path)) continue;
    // Cheap test first: most files never touch a database.
    if (!/\.from\(|collection\(|\bdoc\(|\bref\(|Tables|\.collection\(|\b(pg|mysql|sqlite)Table(Creator)?\b|\.table\(/.test(f.text)) continue;
    const r = parseTs(f.path.replace(/\.cjs$/, ".js").replace(/\.cts$/, ".ts"), f.text);
    if (!r.ok) {
      out.unparsed.push({ file: f.path, line: r.line ?? null, code: r.code });
      continue;
    }
    const at = (n) => ({ file: f.path, line: n.loc?.start?.line ?? null });
    const creators = tableCreators(f.text);
    walkAst(r.ast, (n) => {
      if (n.type === "CallExpression" || n.type === "OptionalCallExpression") {
        const name = propName(n.callee);
        const callee = n.callee;
        const dz = drizzleTable(n, strVal, { creators, snakeCase });
        if (dz) {
          // const hr = pgSchema("hr"); hr.table("staff", { ... })
          const owner = callee?.type === "MemberExpression" && callee.object?.type === "Identifier" ? callee.object.name : null;
          const schema = owner ? [...f.text.matchAll(/([A-Za-z_$][\w$]*)\s*=\s*pgSchema\(\s*["'`]([^"'`]+)["'`]\s*\)/g)].find((m) => m[1] === owner)?.[2] : null;
          out.drizzle.push({ kind: "table", schema: schema ?? "public", ...dz, at: at(n) });
        }
        // Supabase query builder
        if (name && (callee?.type === "MemberExpression" || callee?.type === "OptionalMemberExpression")) {
          if (name === "from" && strVal(n.arguments[0]) != null) {
            const tname = strVal(n.arguments[0]);
            if (propName(callee.object) === "storage") coll(out.buckets, tname, at(n));
            else if (/^[A-Za-z_][A-Za-z0-9_$ -]{0,62}$/.test(tname)) table(schemaOf(callee.object), tname, at(n));
          } else if (["select", "insert", "update", "upsert"].includes(name) || FILTERS.has(name)) {
            const from = fromCallBelow(callee.object);
            if (from && !from.storage) {
              const t = table(from.schema, from.name, at(n));
              if (name === "select") for (const c of selectColumns(strVal(n.arguments[0]) ?? "")) t.columns.add(c);
              else if (FILTERS.has(name)) {
                const c = strVal(n.arguments[0]);
                if (c && /^[A-Za-z_][A-Za-z0-9_]*$/.test(c)) t.columns.add(c);
              } else for (const k of objectKeys(n.arguments[0])) t.columns.add(k);
            }
          } else if (name === "collection" && strVal(n.arguments[0]) != null) {
            coll(out.firestore, strVal(n.arguments[0]).split("/")[0], at(n));
          }
        }
        // Firebase modular API
        if (callee?.type === "Identifier") {
          const fn = callee.name;
          if ((fn === "collection" || fn === "doc" || fn === "collectionGroup") && n.arguments.length >= 2) {
            const p = strVal(n.arguments[1]);
            if (p) coll(out.firestore, p.split("/").filter(Boolean)[0] ?? p, at(n));
          } else if (fn === "ref" && n.arguments.length >= 2) {
            const p = strVal(n.arguments[1]);
            if (p) coll(out.rtdb, p.split("/").filter(Boolean)[0] ?? p, at(n));
          } else if (FIRESTORE_WRITES.has(fn) && n.arguments.length >= 2) {
            const target = n.arguments[0];
            const tc = target?.type === "CallExpression" && target.callee?.type === "Identifier" && ["collection", "doc"].includes(target.callee.name) ? strVal(target.arguments[1]) : null;
            if (tc) {
              const c = coll(out.firestore, tc.split("/").filter(Boolean)[0] ?? tc, at(n));
              for (const k of objectKeys(n.arguments[1])) c.columns.add(k);
            }
          }
        }
      }
      // Generated Supabase types: Tables: { profiles: { Row: { email: string | null } } }
      if (n.type === "TSPropertySignature" && !n.computed && ["Tables", "Views"].includes(n.key?.name ?? strVal(n.key))) {
        const lit = n.typeAnnotation?.typeAnnotation;
        if (lit?.type !== "TSTypeLiteral") return;
        for (const m of lit.members) {
          if (m.type !== "TSPropertySignature") continue;
          const tname = m.key?.name ?? strVal(m.key);
          const body = m.typeAnnotation?.typeAnnotation;
          if (!tname || body?.type !== "TSTypeLiteral") continue;
          const row = body.members.find((x) => x.type === "TSPropertySignature" && (x.key?.name ?? strVal(x.key)) === "Row");
          const rowLit = row?.typeAnnotation?.typeAnnotation;
          if (rowLit?.type !== "TSTypeLiteral") continue;
          const cols = [];
          for (const c of rowLit.members) {
            if (c.type !== "TSPropertySignature") continue;
            const cname = c.key?.name ?? strVal(c.key);
            if (cname) cols.push({ name: cname, type: tsType(c.typeAnnotation?.typeAnnotation) });
          }
          const key = `${n.key?.name ?? strVal(n.key)}\u0000${tname}`;
          if (!out.types.has(key)) out.types.set(key, { kind: (n.key?.name ?? strVal(n.key)) === "Views" ? "view" : "table", name: tname, columns: cols, at: at(m) });
        }
      }
    });
  }
  return out;
}

function tsType(t) {
  if (!t) return null;
  if (t.type === "TSUnionType") {
    const parts = t.types.filter((x) => x.type !== "TSNullKeyword" && x.type !== "TSUndefinedKeyword");
    return parts.length === 1 ? tsType(parts[0]) : null;
  }
  if (t.type === "TSStringKeyword") return "string";
  if (t.type === "TSNumberKeyword") return "number";
  if (t.type === "TSBooleanKeyword") return "boolean";
  if (t.type === "TSArrayType") return `${tsType(t.elementType) ?? "unknown"}[]`;
  if (t.type === "TSTypeReference" && t.typeName?.type === "Identifier") return t.typeName.name === "Json" ? "json" : null;
  return null;
}
