// Who can read something. Six answers, and "unknown" is the default whenever Data Map can't prove one of the others.
// There is no "closed" answer: the narrowest is "only the service role" (or, for Firebase, only your servers'
// admin access), and it is given only when the files show it.
export const REACH = Object.freeze({
  ANYONE: "anyone",
  SIGNED_IN: "signed-in",
  MEMBERS: "members",
  OWNER: "owner",
  SERVICE: "service-role",
  UNKNOWN: "unknown",
});

export const REACH_TEXT = Object.freeze({
  anyone: "anyone with the public key",
  "signed-in": "any signed-in user",
  members: "signed-in users who pass a check",
  owner: "only the row's owner",
  "service-role": "only the service role",
  unknown: "unknown",
});

// Firebase has no service role: its admin SDK on your servers plays that part. Same levels, its own words.
export const REACH_TEXT_FIREBASE = Object.freeze({
  anyone: "anyone with the app's config",
  "signed-in": "any signed-in user",
  members: "signed-in users who pass a check",
  owner: "only the document's owner",
  "service-role": "only your servers (admin SDK)",
  unknown: "unknown",
});

export const reachText = (level, platform) => (platform === "firebase" ? REACH_TEXT_FIREBASE : REACH_TEXT)[level] ?? "unknown";

// Broadest first. Used to sort and to pick the worst answer.
export const REACH_ORDER = ["anyone", "signed-in", "unknown", "members", "owner", "service-role"];
export const broader = (a, b) => (REACH_ORDER.indexOf(a) <= REACH_ORDER.indexOf(b) ? a : b);

// Combine the answers of several grants that each let someone in (permissive policies, OR, rule branches):
// any "anyone" wins; otherwise an unknown one could be anything, so it stays unknown; then the broadest known answer.
export function anyOf(levels) {
  const ls = levels.filter(Boolean);
  if (!ls.length) return null;
  if (ls.includes("anyone")) return "anyone";
  if (ls.includes("unknown")) return "unknown";
  if (ls.includes("signed-in")) return "signed-in";
  if (ls.includes("members")) return "members";
  if (ls.includes("owner")) return "owner";
  return "service-role";
}

// Combine conditions that must all hold (AND): the narrowest known one decides. An unknown condition next to a
// narrower known one doesn't widen it; next to only broader ones it leaves the answer unknown.
export function allOf(levels) {
  const ls = levels.filter(Boolean);
  if (!ls.length) return null;
  if (ls.includes("service-role")) return "service-role";
  if (ls.includes("owner")) return "owner";
  if (ls.includes("members")) return "members";
  if (ls.includes("unknown")) return "unknown";
  if (ls.includes("signed-in")) return "signed-in";
  return "anyone";
}
