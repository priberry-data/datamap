// Statements Data Map can't fully follow, sorted by whether they could let more people read something. Reach answers
// are upper bounds, so a statement that can only narrow access, or that doesn't touch reading at all, can be set
// aside. Anything not matched here keeps counting as unknown, for every table.
const NAME = String.raw`(?:%[IsL]|"[^"]+"|[a-z_][\w$]*)(?:\.(?:%[IsL]|"[^"]+"|[a-z_][\w$]*))?`;
const ON = String.raw`\s+on\s+(?:table\s+)?(?:only\s+)?`;
const re = (s) => new RegExp(`^${s}\\s*$`, "is");
const REST = String.raw`(?:(?!%s)[\s\S])*`; // no %s: whatever is put there could be anything

const HARMLESS = [
  re(String.raw`drop\s+trigger\s[\s\S]*`),
  re(String.raw`create\s+(?:or\s+replace\s+)?(?:constraint\s+)?trigger\s${REST}`),
  re(String.raw`alter\s+table\s+(?:if\s+exists\s+)?(?:only\s+)?${NAME}\s+drop\s+constraint\s+(?:if\s+exists\s+)?${NAME}(?:\s+cascade)?`),
  re(String.raw`alter\s+table\s+(?:if\s+exists\s+)?(?:only\s+)?${NAME}\s+add\s+constraint\s+${NAME}\s+(?:check|unique|foreign\s+key|primary\s+key)\b${REST}`),
  re(String.raw`alter\s+publication\s+${NAME}\s+(?:add|drop)\s+table\s+${NAME}`),
  re(String.raw`(?:alter|drop)\s+(?:function|procedure|routine)\s[\s\S]*`),
  re(String.raw`(?:grant|revoke)\s[^;]*?\son\s+(?:all\s+)?(?:function|functions|procedure|procedures|routine|routines)\s[\s\S]*`),
  re(String.raw`(?:create\s+(?:unique\s+)?|drop\s+)index\s${REST}`),
  re(String.raw`comment\s+on\s${REST}`),
  re(String.raw`revoke\s[\s\S]*`),
  re(String.raw`grant\s${REST}\sto\s+(?:service_role|postgres)(?:\s*,\s*(?:service_role|postgres))*`),
  // A dropped permissive policy lets fewer people in; a restrictive one never counted towards an answer.
  re(String.raw`drop\s+policy\s[\s\S]*`),
  re(String.raw`create\s+policy\s+${NAME}${ON}${NAME}\s+as\s+restrictive\b[\s\S]*`),
  re(String.raw`create\s+policy\s+${NAME}${ON}${NAME}\s+(?:as\s+permissive\s+)?for\s+(?:insert|update|delete)\b[\s\S]*`),
];
// Rights every new table already has on Supabase: these change something only where a migration took them away.
const GRANT = re(String.raw`grant\s+(?:all(?:\s+privileges)?|[a-z,\s]+?)${ON}${NAME}\s+to\s+(?:(?:anon|authenticated|service_role|postgres)\s*,?\s*)+`);
// It can only narrow access, but a table it covers isn't open to everyone after all.
const RLS_ON = re(String.raw`alter\s+table\s+(?:if\s+exists\s+)?(?:only\s+)?${NAME}\s+(?:enable|force)\s+row\s+level\s+security`);
const LITERAL_TABLE = [
  /^(?:alter\s+table\s+(?:if\s+exists\s+)?(?:only\s+)?)(?:public\.)?("?)([a-z_][\w$]*)\1(?=\s)(?!\.)/is,
  new RegExp(String.raw`^(?:create|alter)\s+policy\s+${NAME}${ON}(?:public\.)?("?)([a-z_][\w$]*)\1(?=\s)`, "is"),
  new RegExp(String.raw`^grant\s+[a-z,\s()%]+?${ON}(?:public\.)?("?)([a-z_][\w$]*)\1(?=\s)`, "is"),
];

// The text EXECUTE runs, when it is one quoted template: execute '...' or execute format('...', args). Null when it is
// joined from pieces or held in a variable.
export function executeTemplate(text) {
  const m = /^\s*execute\s+(format\s*\(\s*)?/i.exec(text);
  if (!m) return null;
  let i = m[0].length, out = "";
  const q = text.slice(i);
  const dollar = /^\$([a-z_]*)\$/i.exec(q);
  if (dollar) {
    const end = q.indexOf(dollar[0], dollar[0].length);
    if (end < 0) return null;
    out = q.slice(dollar[0].length, end);
    i += end + dollar[0].length;
  } else {
    if (text[i] !== "'") return null;
    for (i++; ; i++) {
      if (i >= text.length) return null;
      if (text[i] !== "'") { out += text[i]; continue; }
      if (text[i + 1] === "'") { out += "'"; i++; continue; }
      break;
    }
    i++;
  }
  const after = text.slice(i);
  return (m[1] ? /^\s*[,)]/ : /^\s*(;|using\b|$)/i).test(after) ? out : null;
}

// -> null (can't widen who reads anything), { table } (only that table), { grant: true } (only tables whose rights
// were taken away), { rls: true } (switches Row Level Security on for tables it doesn't name) or undefined (could be anything).
export function dynamicEffect(template) {
  if (template == null || /--|\/\*/.test(template)) return undefined;
  const parts = template.split(";").map((p) => p.trim()).filter(Boolean);
  if (!parts.length) return undefined;
  const found = parts.map((p) => {
    if (HARMLESS.some((r) => r.test(p))) return null;
    if (GRANT.test(p)) return { grant: true };
    if (RLS_ON.test(p)) return { rls: true };
    for (const r of LITERAL_TABLE) { const m = r.exec(p); if (m && !/%s/.test(p.replace(/^grant\s+select\s*\(\s*%s\s*\)/i, ""))) return { table: m[2].toLowerCase() }; }
    return undefined;
  });
  if (found.includes(undefined)) return undefined;
  const rest = found.filter(Boolean);
  if (!rest.length) return null;
  return new Set(rest.map((r) => JSON.stringify(r))).size === 1 ? rest[0] : undefined;
}

// A DO block that says nothing about policies, rights, Row Level Security, views or other code can't change who reads
// a table (it adds a type, a constraint, a column, a publication).
const ACCESS_WORDS = /\b(policy|policies|grant|revoke|security|rename|owner|view|rule|execute|perform|call|schema|inherit|drop\s+table|create\s+table)\b|\b(?!(?:exists|in|and|or|not|if|elsif|when|values|check|unique|key|references|using|array|any|all|count|now|format|coalesce|lower|upper|numeric|varchar|char|to_regclass|to_regtype|format_type|current_schema|bool_or|array_agg|enum|index|decimal|vector)\b)[a-z_][\w$]*(?:\.[a-z_][\w$]*)?\s*\(/i;
export function doBlockMayChangeAccess(text) {
  // Table and column lists look like calls: insert into t (a, b), references t (id), add constraint x unique (a).
  const t = text.replace(/--[^\n]*/g, " ").replace(/'(?:[^']|'')*'/g, "''")
    .replace(/\b(insert\s+into|references|constraint|on)\s+[\w$."]+\s*\(/gi, " ")
    .replace(/\bpg_(?:policies|policy)\b/gi, "policy");
  return ACCESS_WORDS.test(t);
}
