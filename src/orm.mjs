// Tables described outside SQL, and whether the project uses Supabase at all.
//   Prisma:   model User { email String @map("email_address") @@map("users") } in *.prisma
//   Drizzle:  pgTable("users", { email: text("email") }) and the MySQL and SQLite forms, read as syntax trees by
//             src/appcode.mjs, which calls drizzleTable() here.
// Both say what the columns are, never who can read them: that is decided by the app's server code, or by Row Level
// Security when the database is Supabase's.

const NATIVE = [[/@db\.Uuid\b/, "uuid"], [/@db\.Inet\b/, "inet"], [/@db\.Date\b/, "date"], [/@db\.(Time|Timetz)\b/, "time"]];
const PRISMA_TYPES = { String: "text", Int: "integer", BigInt: "bigint", Float: "double precision", Decimal: "numeric", Boolean: "boolean", DateTime: "timestamptz", Json: "jsonb", Bytes: "bytea" };

const quoted = (text, attr) => new RegExp(`${attr}\\(\\s*(?:name\\s*:\\s*)?"((?:[^"\\\\]|\\\\.)*)"`).exec(text)?.[1] ?? null;

// Drop /* */ comments, keeping the line count.
function withoutBlocks(text) {
  let out = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === "\n") q = false;
    else if (c === "\\" && q) { out += c + (text[++i] ?? ""); continue; }
    else if (c === '"') q = !q;
    else if (!q && c === "/" && text[i + 1] === "/") {
      const e = text.indexOf("\n", i);
      if (e < 0) break;
      out += "\n"; i = e; continue;
    } else if (!q && c === "/" && text[i + 1] === "*") {
      const e = text.indexOf("*/", i + 2), end = e < 0 ? text.length : e + 2;
      for (let k = i; k < end; k++) if (text[k] === "\n") out += "\n";
      i = end - 1; continue;
    }
    out += c;
  }
  return out;
}

function blocksOf(text) {
  const lines = withoutBlocks(text).split("\n");
  const blocks = [];
  let cur = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!cur) {
      const m = /^(model|view|type|enum|datasource|generator)\s+([A-Za-z][A-Za-z0-9_]*)\s*\{(.*)$/.exec(line);
      if (!m) continue;
      cur = { kind: m[1], id: m[2], line: i + 1, body: [] };
      const rest = m[3].trim();
      if (rest.endsWith("}")) {
        cur.body.push(rest.slice(0, -1).trim());
        blocks.push(cur);
        cur = null;
      } else if (rest) cur.body.push(rest);
    } else if (line.startsWith("}")) {
      blocks.push(cur);
      cur = null;
    } else {
      cur.body.push(line);
    }
  }
  return blocks;
}

const typeOf = (name) => (Object.hasOwn(PRISMA_TYPES, name) ? PRISMA_TYPES[name] : "enum");

// One schema can be a folder of files, so models and types are known across all of them.
// files: [{ path, text }] -> [{ path, provider, tables: [{ kind, schema, name, columns: [{ name, type }], at }] }]
export function parsePrismaFiles(files) {
  const parsed = files.map((f) => ({ path: f.path, blocks: blocksOf(f.text) }));
  const all = parsed.flatMap((p) => p.blocks);
  const relations = new Set(all.filter((b) => b.kind === "model" || b.kind === "view").map((b) => b.id));
  const embedded = new Set(all.filter((b) => b.kind === "type").map((b) => b.id));
  return parsed.map(({ path, blocks }) => {
    const source = blocks.find((b) => b.kind === "datasource");
    const provider = source ? (/\bprovider\s*=\s*"([^"]*)"/.exec(source.body.join("\n"))?.[1] ?? null) : null;
    const tables = [];
    for (const b of blocks) {
      if (b.kind !== "model" && b.kind !== "view") continue;
      const text = b.body.filter((l) => l.startsWith("@@")).join("\n");
      const columns = [];
      for (const l of b.body) {
        const m = /^([A-Za-z][A-Za-z0-9_]*)\s+(Unsupported\("([^"]*)"\)|[A-Za-z][A-Za-z0-9_]*)(\[\])?(\?)?(\s.*)?$/.exec(l);
        if (!m || relations.has(m[2])) continue; // a relation has no column of its own
        const attrs = m[6] ?? "";
        const native = NATIVE.find(([re]) => re.test(attrs))?.[1];
        const base = m[3]?.replace(/\(.*$/, "").trim() ?? native ?? (embedded.has(m[2]) ? "jsonb" : typeOf(m[2]));
        columns.push({ name: quoted(attrs, "(?<!@)@map") ?? m[1], type: `${base}${m[4] ? "[]" : ""}` });
      }
      tables.push({ kind: b.kind === "view" ? "view" : "table", schema: quoted(text, "@@schema") ?? "public", name: quoted(text, "@@map") ?? b.id, columns, at: { file: path, line: b.line } });
    }
    return { path, provider, tables };
  });
}

// ---------------------------------------------------------------------------------------------------------------
// Drizzle. str() and prop() are src/appcode.mjs's readers of literals and member names.

const TABLE_CALL = { pgTable: "postgresql", mysqlTable: "mysql", sqliteTable: "sqlite" };
const DRIZZLE_TYPES = { text: "text", varchar: "text", char: "text", citext: "text", uuid: "uuid", integer: "integer", int: "integer", serial: "integer", bigserial: "bigint", bigint: "bigint", smallint: "integer", real: "real", numeric: "numeric", decimal: "numeric", doublePrecision: "double precision", boolean: "boolean", timestamp: "timestamptz", datetime: "timestamptz", date: "date", time: "time", json: "jsonb", jsonb: "jsonb", inet: "inet", cidr: "inet", geometry: "geometry", point: "point" };

// The first call in text("email").notNull().unique(): the column builder itself.
function builderOf(node) {
  let cur = node;
  for (let i = 0; cur && i < 40; i++) {
    if (cur.type !== "CallExpression") return null;
    if (cur.callee?.type === "Identifier") return cur;
    if (cur.callee?.type !== "MemberExpression") return null;
    if (cur.callee.object?.type === "Identifier") return { ...cur, callee: cur.callee.property }; // t.text("email")
    cur = cur.callee.object;
  }
  return null;
}

// The name on the left of `x = call(`, found by looking back from the call so that a long line costs nothing.
function assigned(text, call) {
  const out = [];
  for (const m of text.matchAll(call)) {
    const left = /([A-Za-z_$][\w$]*)\s*=\s*$/.exec(text.slice(Math.max(0, m.index - 120), m.index));
    if (left) out.push([left[1], m]);
  }
  return out;
}

export const SNAKE = /\bcasing: ?["']snake_case["']/;
const snake = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1_$2").toLowerCase();

// Names other files give to things, collected once over the whole project:
//   const hr = pgSchema("hr")                                  schemas: hr -> { name, provider }
//   const createTable = pgTableCreator((n) => `shop_${n}`)     makers (the T3 starter's way)
//   import { pgTable as table } from "drizzle-orm/pg-core"     makers
// A name given two meanings in a project is left out of schemas, so it is never guessed.
export function drizzleNames(files) {
  const schemas = new Map(), makers = new Map(), twice = new Set();
  let snakeCase = false;
  for (const { text } of files) {
    if (!/drizzle/.test(text)) continue;
    snakeCase ||= SNAKE.test(text);
    for (const [name, m] of assigned(text, /\b(pg|mysql)Schema\(\s*["'`]([^"'`\n]{1,63})["'`]\s*\)/g)) {
      const cur = schemas.get(name);
      if (cur && cur.name !== m[2]) twice.add(name);
      schemas.set(name, { name: m[2], provider: TABLE_CALL[`${m[1]}Table`] });
    }
    for (const [name, m] of assigned(text, /\b(pg|mysql|sqlite)TableCreator\(/g)) makers.set(name, TABLE_CALL[`${m[1]}Table`]);
    for (const m of text.matchAll(/\b(pg|mysql|sqlite)Table as ([A-Za-z_$][\w$]*)/g)) makers.set(m[2], TABLE_CALL[`${m[1]}Table`]);
  }
  for (const n of twice) schemas.delete(n);
  return { schemas, makers, snakeCase };
}

// A call node -> { name, provider, schema, columns, spread } when it makes a Drizzle table, else null.
// schema is null when the file it comes from doesn't say which one it is.
export function drizzleTable(n, str, { schemas = new Map(), makers = new Map(), snakeCase = false } = {}) {
  const c = n.callee;
  let provider = c?.type !== "Identifier" ? null : Object.hasOwn(TABLE_CALL, c.name) ? TABLE_CALL[c.name] : makers.get(c.name);
  const viaSchema = !provider && c?.type === "MemberExpression" && !c.computed && c.property?.name === "table";
  if (!provider && !viaSchema) return null;
  const name = str(n.arguments[0]);
  let cols = n.arguments[1];
  if (cols?.type === "ArrowFunctionExpression") cols = cols.body; // pgTable("users", (t) => ({ ... }))
  if (cols?.type === "BlockStatement") cols = cols.body.find((x) => x.type === "ReturnStatement")?.argument;
  if (name == null || cols?.type !== "ObjectExpression") return null;
  const columns = [];
  let spread = false;
  for (const p of cols.properties) {
    if (p.type === "SpreadElement") spread = true;
    if (p.type !== "ObjectProperty" || p.computed) continue;
    const key = p.key?.type === "Identifier" ? p.key.name : str(p.key);
    const b = builderOf(p.value);
    if (!key || !b) continue;
    columns.push({ name: str(b.arguments[0]) ?? (snakeCase ? snake(key) : key), type: Object.hasOwn(DRIZZLE_TYPES, b.callee?.name ?? "") ? DRIZZLE_TYPES[b.callee.name] : null });
  }
  const from = viaSchema && c.object?.type === "Identifier" ? schemas.get(c.object.name) : null;
  // x.table("y", { ... }) is a common shape in other libraries: without a known schema it counts only when every value
  // is a known column builder.
  if (viaSchema && !from && (!columns.length || columns.some((x) => x.type == null))) return null;
  return { name, provider: provider ?? from?.provider ?? null, schema: viaSchema ? (from?.name ?? null) : "public", columns, spread };
}

// ---------------------------------------------------------------------------------------------------------------
// Does anything in the files point to Supabase? Without a sign of it there is no public key and no API over the
// tables, so "anyone with the public key" would be an answer about a database this app doesn't have.
// The word anywhere is enough, a README or a comment included: a Prisma app whose database is on Supabase often says so
// nowhere else, and its tables are behind Supabase's API all the same. A wrong yes gives the answer Data Map gave before 0.3.0.

const WORD = /supabase/i;
// Row Level Security, the schemas and helpers Supabase adds, or a GRANT, REVOKE or policy for its API roles
// (a column may be called "authenticated").
const IN_SQL = /\brow\s+level\s+security\b|\bcreate\s+policy\b|\bauth\s*\.\s*(uid|jwt|role|email|users)\b|\bstorage\s*\.\s*(buckets|objects)\b|\b(grant|revoke)\b[^;]{1,300}\b(to|from)\s[^;]{0,60}\b(anon|authenticated|service_role)\b/i;

export function signOfSupabase(files) {
  return files.find((f) => WORD.test(f.path) || WORD.test(f.text) || (f.kind === "sql" && IN_SQL.test(f.text)))?.path ?? null;
}
