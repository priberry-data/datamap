// Tables described outside SQL, and whether the project uses Supabase at all.
//   Prisma:   model User { email String @map("email_address") @@map("users") } in *.prisma
//   Drizzle:  pgTable("users", { email: text("email") }) and the MySQL and SQLite forms, read as syntax trees by
//             src/appcode.mjs, which calls drizzleTable() here.
// Both say what the columns are, never who can read them: that is decided by the app's server code, or by Row Level
// Security when the database is Supabase's.

const NATIVE = [[/@db\.Uuid\b/, "uuid"], [/@db\.Inet\b/, "inet"], [/@db\.Date\b/, "date"], [/@db\.(Time|Timetz)\b/, "time"]];
const PRISMA_TYPES = { String: "text", Int: "integer", BigInt: "bigint", Float: "double precision", Decimal: "numeric", Boolean: "boolean", DateTime: "timestamptz", Json: "jsonb", Bytes: "bytea" };

// Drop // comments, but not inside a string.
const uncomment = (line) => {
  let q = false;
  for (let i = 0; i < line.length; i++) {
    if (line[i] === "\\" && q) i++;
    else if (line[i] === '"') q = !q;
    else if (!q && line[i] === "/" && line[i + 1] === "/") return line.slice(0, i);
  }
  return line;
};
const quoted = (text, attr) => new RegExp(`${attr}\\(\\s*(?:name\\s*:\\s*)?"((?:[^"\\\\]|\\\\.)*)"`).exec(text)?.[1] ?? null;

// -> { provider, tables: [{ kind, schema, name, columns: [{ name, type }], at }] }
export function parsePrisma(path, text) {
  const lines = text.split("\n");
  const blocks = [];
  let cur = null;
  for (let i = 0; i < lines.length; i++) {
    const line = uncomment(lines[i]).trim();
    if (!cur) {
      const m = /^(model|view|type|enum|datasource|generator)\s+([A-Za-z][A-Za-z0-9_]*)\s*\{(.*)$/.exec(line);
      if (!m) continue;
      cur = { kind: m[1], id: m[2], line: i + 1, body: [] };
      const rest = m[3].trim();
      if (rest.endsWith("}")) {
        cur.body.push(rest.slice(0, -1));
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
  const relations = new Set(blocks.filter((b) => b.kind === "model" || b.kind === "view").map((b) => b.id));
  const embedded = new Set(blocks.filter((b) => b.kind === "type").map((b) => b.id));
  const source = blocks.find((b) => b.kind === "datasource");
  const provider = source ? (/\bprovider\s*=\s*"([^"]*)"/.exec(source.body.join("\n"))?.[1] ?? null) : null;
  const tables = [];
  for (const b of blocks) {
    if (b.kind !== "model" && b.kind !== "view") continue;
    const all = b.body.join("\n");
    const columns = [];
    for (const l of b.body) {
      const m = /^([A-Za-z][A-Za-z0-9_]*)\s+(Unsupported\("([^"]*)"\)|[A-Za-z][A-Za-z0-9_]*)(\[\])?(\?)?(\s.*)?$/.exec(l);
      if (!m || relations.has(m[2])) continue; // a relation has no column of its own
      const attrs = m[6] ?? "";
      const native = NATIVE.find(([re]) => re.test(attrs))?.[1];
      const base = m[3] ?? native ?? (embedded.has(m[2]) ? "jsonb" : PRISMA_TYPES[m[2]] ?? "enum");
      columns.push({ name: quoted(attrs, "(?<!@)@map") ?? m[1], type: `${base}${m[4] ? "[]" : ""}` });
    }
    tables.push({ kind: b.kind === "view" ? "view" : "table", schema: quoted(all, "@@schema") ?? "public", name: quoted(all, "@@map") ?? b.id, columns, at: { file: path, line: b.line } });
  }
  return { provider, tables };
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

// const createTable = pgTableCreator((name) => `shop_${name}`): the T3 starter's way. Map of local name -> provider.
export function tableCreators(text) {
  const out = new Map();
  for (const m of text.matchAll(/\b([A-Za-z_$][\w$]*) = (pg|mysql|sqlite)TableCreator\(/g)) out.set(m[1], TABLE_CALL[`${m[2]}Table`]);
  return out;
}
export const SNAKE = /\bcasing: ?["']snake_case["']/;
const snake = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1_$2").toLowerCase();

// A call node -> { name, provider, columns } when it makes a Drizzle table, else null.
export function drizzleTable(n, str, { creators = new Map(), snakeCase = false } = {}) {
  const c = n.callee;
  let provider = c?.type === "Identifier" ? (Object.hasOwn(TABLE_CALL, c.name) ? TABLE_CALL[c.name] : creators.get(c.name)) : null;
  const viaSchema = !provider && c?.type === "MemberExpression" && !c.computed && c.property?.name === "table";
  if (!provider && !viaSchema) return null;
  const name = str(n.arguments[0]);
  let cols = n.arguments[1];
  if (cols?.type === "ArrowFunctionExpression") cols = cols.body; // pgTable("users", (t) => ({ ... }))
  if (name == null || cols?.type !== "ObjectExpression") return null;
  const columns = [];
  for (const p of cols.properties) {
    if (p.type !== "ObjectProperty" || p.computed) continue;
    const key = p.key?.type === "Identifier" ? p.key.name : str(p.key);
    const b = builderOf(p.value);
    if (!key || !b) continue;
    columns.push({ name: str(b.arguments[0]) ?? (snakeCase ? snake(key) : key), type: Object.hasOwn(DRIZZLE_TYPES, b.callee?.name ?? "") ? DRIZZLE_TYPES[b.callee.name] : null });
  }
  // schema.table("x", { ... }) is a common shape in other libraries: it counts only when every value is a known builder.
  if (viaSchema && (!columns.length || columns.some((x) => x.type == null))) return null;
  return { name, provider: provider ?? "postgresql", columns };
}

// ---------------------------------------------------------------------------------------------------------------
// Does anything in the files point to Supabase? Without a sign of it there is no public key and no API over the
// tables, so "anyone with the public key" would be an answer about a database this app doesn't have.
// The word anywhere is enough, a README or a comment included: a Prisma app whose database is on Supabase often says so
// nowhere else, and its tables are behind Supabase's API all the same. A wrong yes gives the answer Data Map gave before 0.3.0.

const WORD = /supabase/i;
// Row Level Security, the schemas and helpers Supabase adds, or its API roles.
const IN_SQL = /\brow\s+level\s+security\b|\bcreate\s+policy\b|\bauth\s*\.\s*(uid|jwt|role|email|users)\b|\bstorage\s*\.\s*(buckets|objects)\b|\b(anon|authenticated|service_role)\b/i;

export function signOfSupabase(files) {
  return files.find((f) => WORD.test(f.path) || WORD.test(f.text) || (f.kind === "sql" && IN_SQL.test(f.text)))?.path ?? null;
}
