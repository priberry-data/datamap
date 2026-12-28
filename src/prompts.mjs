// Fix prompts to paste into a coding agent (Lovable, Bolt, v0, Replit, Cursor, Claude Code...).
// Every name that comes from the project goes through Rolelock's name allowlist (safeName): a table, column, bucket
// or policy name with anything but letters, digits, _ and $ becomes "an unusual name", so a hostile identifier can't
// put instructions into a prompt. Prompts never carry code from the project, values or URLs.
import { safeName, lintPrompt, stripUnsafe } from "./rolelock.mjs";
import { CATEGORIES, CATEGORY_ORDER } from "./classify.mjs";

const PERSONAL = new Set(["high", "medium"]);

// Bucket and Firebase path names may hold "-", "/" and {wildcards}: allow those, still nothing that reads as prose.
const PATHISH = /^[A-Za-z0-9_$.{}=*/-]{1,120}$/;
const safePathName = (s) => (PATHISH.test(String(s)) && !String(s).includes("..") ? String(s) : "an unusual name");

export function personalColumns(e, max = 6) {
  return e.columns.filter((c) => c.categories.some((x) => PERSONAL.has(x.confidence)));
}

function what(e) {
  const cols = personalColumns(e).map((c) => safeName(c.name));
  const cats = CATEGORY_ORDER.filter((c) => e.categories.some((x) => x.category === c && PERSONAL.has(x.confidence))).map((c) => CATEGORIES[c]);
  if (cols.length) return `columns that look like personal data (${[...new Set(cols)].slice(0, 8).join(", ")}${cols.length > 8 ? " and more" : ""})`;
  return `data that looks personal by its name (${cats.join(", ")})`;
}

function relName(e) {
  const parts = [e.schema ?? "public", e.name].map((p) => safeName(p));
  return parts.includes("an unusual name") ? "a table with an unusual name" : parts.join(".");
}

const policyNames = (e) => [...new Set(e.evidence.filter((x) => x.policy != null && (x.reads === "anyone" || x.reads === "signed-in" || x.reads === "unknown")).map((x) => safeName(x.policy)))];

export function fixPromptFor(e) {
  const at = e.at?.file ? ` (Data Map found it in ${safePathName(e.at.file)})` : "";
  let text = null;
  if (e.platform === "supabase" && (e.kind === "table" || e.kind === "view")) {
    const t = relName(e);
    const kindWord = e.kind === "view" ? "view" : "table";
    const head = `In my Supabase project, the ${kindWord} ${t}${at} has ${what(e)}.`;
    const ownerPolicy = `add a SELECT policy so each signed-in user reads only their own rows, for example using ((select auth.uid()) = user_id) with the column that holds the owner's id`;
    const pub = "If some columns really must be public, move only those into a separate table with Row Level Security on and one read-only policy, copy the rows you already have, leave the personal ones out, and grant select on it only to the roles that read it.";
    const end = "Write the change as a new migration, show it to me before applying it, and then list who can read this " + kindWord + " afterwards.";
    const policies = policyNames(e);
    // Policies do nothing while Row Level Security is off and start to work when it goes on, so an old open one keeps the table open.
    const oldRules = "First list the policies the table already has. They do nothing now but start working once Row Level Security is on, so drop each one that lets in more people than it should. Keep any marked restrictive: they only tighten access.";
    const writes = "If the browser adds, changes or deletes rows in it, add policies for those too, limited to the user's own rows, or they stop working. If a form adds rows without signing in, let one policy allow only adding them. If admins need to see every row, give them their own policy, based on a role users can't change.";
    const orm = ["Prisma", "Drizzle"].find((x) => e.sources.includes(`${x} schema`));
    if (e.kind === "view" && e.why.some((w) => /owner's rights/.test(w))) {
      text = `${head} The view runs with its owner's rights, so Row Level Security on its tables doesn't apply, and ${e.reach === "anyone" ? "anyone with the public anon key" : "any signed-in user"} can read every row through it. First find who reads this view. If no browser code does, revoke select on it from anon and authenticated. If other people are meant to see its rows, keep it and take the personal columns out. If each user should see only their own rows, recreate it with (security_invoker = true) so the tables' own policies apply. Don't do that for a view that reads auth.users: it would stop working, so revoke select or take the personal columns out instead. ${end}`;
    } else if (e.reach === "anyone" && e.why.includes("Row Level Security is off") && orm && !e.sources.includes("app code")) {
      // The app reads it through Prisma or Drizzle on the server: no browser needs a policy.
      text = `${head} Row Level Security is off on it, so anyone with the public anon key can read every row. My app reads this table through ${orm} on the server, so the browser needs no way in. First check two things and tell me: that no browser code reads ${t} with the Supabase client, and that the database user in my server's connection string owns the table or can bypass Row Level Security (Supabase's own postgres user does). If both hold, drop any policy the table already has (it would start working), turn Row Level Security on for ${t} and add no policy: my server keeps working and the public key gets nothing. If either doesn't, stop and tell me. ${end}`;
    } else if (e.reach === "anyone" && e.why.includes("Row Level Security is off")) {
      text = `${head} Row Level Security is off on it, so anyone with the public anon key can read every row. ${oldRules} Then turn Row Level Security on for ${t} and ${ownerPolicy}. ${writes} Don't add a policy that lets anon read. ${pub} ${end}`;
    } else if (e.reach === "anyone") {
      text = `${head} A SELECT policy${policies.length ? ` (${policies.join(", ")})` : ""} lets anyone with the public anon key read every row. First list every policy on ${t}: one that lets everyone in keeps it open whatever you add. In one migration, drop each policy that lets in more people than it should and ${ownerPolicy}. Give anon no SELECT policy. If a policy you drop is written for all commands, it also let the app save. ${writes} ${pub} ${end}`;
    } else if (e.reach === "signed-in") {
      text = `${head} ${e.why.includes("Row Level Security is off") ? "Row Level Security is off and anon has no select grant, so any signed-in user can read every row. " + oldRules + " Then turn Row Level Security on. " + writes : `A SELECT policy${policies.length ? ` (${policies.join(", ")})` : ""} lets any signed-in user read every row, not only their own. First list every policy on ${t}, and in the same migration as the new one drop each that lets in more people than it should: while an old one is there, a new one closes nothing. If a policy you drop is written for all commands, it also let the app save. ` + writes} Anyone can sign up, so this is close to public. Change it: ${ownerPolicy}. If users must see each other's rows (a team or a shared list), limit it to members of the same team, and move personal columns they don't need out of reach. ${end}`;
    } else {
      text = `${head} Data Map couldn't work out from the migrations who can read it. Look at its grants, whether Row Level Security is on, and every SELECT policy on it (also any made in the Supabase dashboard). Tell me in plain words who can read which rows today: anyone with the anon key, any signed-in user, only the row's owner, or only the service role. If it is more than the row's owner, the fix is to drop every policy that lets in more people and ${ownerPolicy}. Don't change anything until you've shown me what you found.`;
    }
  } else if (e.platform === "supabase" && e.kind === "bucket") {
    const b = safePathName(e.name);
    if (e.reach === "anyone") text = `In my Supabase project, the storage bucket ${b}${at} has ${what(e)}, and anyone can download its files. If other people are meant to see these files (profile pictures, for example), leave the bucket public, tell me so, and stop there. Otherwise make the bucket private (public = false) in a new migration, drop each storage.objects policy that lets everyone, or every signed-in user, reach its files (while one is there, a new one closes nothing; if it also serves other buckets, narrow it to those instead, or their files disappear too), add policies so each signed-in user reads, and where the app needs it uploads, replaces and deletes, only files in their own folder (for example (storage.foldername(name))[1] = (select auth.uid())::text), and change the app to show files with signed URLs that expire. If the app saved public links in the database, save the file's path instead and make the link when it is shown. First look at the paths my app uploads to: a rule for each user's own folder hides every file stored under any other path, old ones included. If the paths are different, write the rule to fit them, or plan how to move the files. Show me the migration and the code changes before applying them.`;
    else if (e.reach === "signed-in") text = `In my Supabase project, any signed-in user can read every file in the storage bucket ${b}${at}, which has ${what(e)}. List every policy on storage.objects that reaches this bucket, because one open policy is enough. Drop each one that lets every signed-in user in (if it also serves other buckets, narrow it to those instead, or their files disappear too), and add one so each user reads only files in their own folder (for example (storage.foldername(name))[1] = (select auth.uid())::text). First look at the paths my app uploads to: a rule for each user's own folder hides every file stored under any other path, old ones included. If the paths are different, write the rule to fit them, or plan how to move the files. Show me the migration before applying it.`;
    else text = `In my Supabase project, Data Map couldn't tell who can read the storage bucket ${b}${at}, which has ${what(e)}. Check whether the bucket is public and list every policy on storage.objects that applies to it, then tell me in plain words who can download its files. Don't change anything until you've shown me what you found.`;
  } else if (e.platform === "database") {
    const t = e.schema ? relName(e) : safeName(e.name) === "an unusual name" ? "a table with an unusual name" : safeName(e.name);
    text = `In my app's database, the ${e.kind === "view" ? "view" : "table"} ${t}${at} has ${what(e)}. My own server's code decides who can read it, and Data Map doesn't work that out. Find every route, server action and API handler that reads this ${e.kind === "view" ? "view" : "table"}. For each one tell me in plain words who can call it (anyone, any signed-in user, or only the owner of the row), whether it checks that the row belongs to the caller, and which of these columns it sends back. Point out any that sends back a password, a token or another person's details. Don't change anything until you've shown me what you found.`;
  } else if (e.platform === "firebase") {
    const p = safePathName(e.name);
    const file = e.at?.file && /rules/.test(e.at.file) ? safePathName(e.at.file) : e.kind === "rtdb-path" ? "database.rules.json" : e.kind === "storage-path" ? "storage.rules" : "firestore.rules";
    const at = e.at?.file && !/rules/.test(e.at.file) ? ` (Data Map found it in ${safePathName(e.at.file)})` : "";
    const owner = e.kind === "rtdb-path" ? `".read": "auth != null && auth.uid === $uid" under a $uid key` : e.kind === "storage-path" ? "allow read: if request.auth != null && request.auth.uid == userId, with the user's id as a folder in the path" : "allow read: if request.auth != null && request.auth.uid == userId (or == resource.data.ownerId, with the field that holds the owner's id)";
    // Firebase rules add up: any rule that allows a read is enough, so a stricter one beside or below it closes nothing.
    const cover = e.kind === "rtdb-path"
      ? "First find every .read rule on this path and on each path above it. A rule lower down can't take back what a higher one allows, so move the open one down to only the paths that must stay public."
      : `First find every rule that covers this path, wider ones such as {document=**} or {allPaths=**} included. Any one that allows the read is enough, so narrow or remove each open one: a stricter rule beside it changes nothing. If a wide rule also serves other paths, give those their own rules first, or they stop working. "allow read, write" also lets the app save, so keep a write rule for the owner.`;
    const lists = e.kind === "collection" ? " Every query that lists these documents must then filter on the owner's id, or it fails." : "";
    if (e.reach === "anyone") text = `In my Firebase project, ${file}${at} lets anyone read ${p}, which has ${what(e)}. ${cover} Then let only the owner read their own data: ${owner}.${lists} Keep anything that must be public in a separate collection without personal fields. Show me the new rules and how to test them in the Firebase emulator before deploying.`;
    else if (e.reach === "signed-in") text = `In my Firebase project, ${file}${at} lets any signed-in user read ${p}, which has ${what(e)}. Anyone can sign up, so this is close to public. ${cover} Then let only the owner read their own data: ${owner}.${lists} Show me the new rules and how to test them in the Firebase emulator before deploying.`;
    else text = `In my Firebase project, Data Map couldn't tell who can read ${p}${at}, which has ${what(e)}. Find the rules that apply to it (${file}, or the Firebase console if the file isn't in the project) and tell me in plain words who can read it. Don't change anything until you've shown me what you found.`;
  }
  if (!text) return null;
  const clean = stripUnsafe(text);
  if (lintPrompt(clean).length) return null;
  return clean;
}
