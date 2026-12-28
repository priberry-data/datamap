# Changelog

## 0.3.2 (28 December 2026)

We followed Data Map's own fix prompts word for word on test databases. Some left the data open, and some broke the app.

- Fixed: the prompts for a table, a storage bucket or a Firebase path that is open could add a strict rule and leave the open
  one in place. The open one still wins. They now say to list every rule first and remove the open ones in the same change.
  **If you followed one of these prompts before, run Data Map again.**
- Fixed: replacing a policy written for all commands also stopped people saving. The prompt now asks for those rules too.
- The prompt for a view asks who reads it first. Running it with the caller's rights can empty a public list, and breaks a view
  that reads `auth.users`.
- Firebase: a rule lower down can't take back what a higher one allows, and lists must filter on the owner.

## 0.3.1 (28 December 2026)

- Fixed: the prompt for a table without Row Level Security could leave it open. Old policies do nothing while it is off, and start
  working when it is turned on, so one that lets everyone in keeps the table readable. The prompt now says to look at those first. It
  also keeps forms and other writes from the browser working.
- The prompts say to grant a new table only to the roles that read it. New Supabase tables may start with no access at all.

## 0.3.0 (28 December 2026)

- Fixed: Data Map said "anyone with the public key" about apps that have no public key. It took every database for a
  Supabase one. Of 57 public apps with SQL files that don't name Supabase in them, 34 got that answer; 28 of them don't use
  Supabase anywhere we can see, and now get "unknown", with a prompt to check your own server's routes. Any mention of
  Supabase in the project keeps the old answer, and `--supabase` asks for it. `--fail-on anyone` no longer fails on such
  an app; `--fail-on unknown` does. JSON has a new `platform` value, `database`.
- New: Prisma and Drizzle schemas are read, for tables and columns. A table of the same name in another app of the
  repository, or in another schema, is listed on its own with "unknown".
- Fixed: a `REVOKE` on every table in a file the Supabase CLI skips could make later tables look closed.
- Fixed: Lovable's migrations from before August 2025 have a dash in their name. Data Map read them last, so an old rule
  could undo a newer one: a closed table could be called open, and an open one closed or unknown. They now run in order.
- Labels, checked against 343 columns read by hand. Found now: `cnic`, `nic`, `nin`, `bvn`, `identidade`, ID cards,
  `bank_details`, `document_number` in a table of people, `license_number` in a table of drivers, `clinical_data`. No longer
  counted: age limits, ages of pets and products, `card_` words that aren't bank cards, the last four characters of an
  API key, and the health of a tyre or a server.

## 0.2.1 (25 December 2026)

- Fewer wrong guesses, read by hand off 389 more public apps. No longer counted as personal data: how an order was paid
  (`payment_method`), the condition of a car or a product, the age of a building, a doctor's or a clinic's licence number,
  a supplier's tax number, and a reference such as `votes.voter_id`.
- Fixed: `blood_type` was missed. Also found now: `birth_year`, `dates_of_birth`, `identity_number`, `numero_conta`.

## 0.2.0 (25 December 2026)

- New answer: "signed-in users who pass a check", for rules that look the caller up first (a role, a team). It used to be
  "unknown". Data Map now follows the functions your policies call, `EXISTS` and `IN` over a table searched by the caller's
  id, `auth.email()` and `auth.jwt()`. `--fail-on unknown` doesn't fail on it.
- `DO` blocks that loop over a list written in the block are worked out statement by statement.
- Fixed: a table whose Row Level Security is switched on by such a loop was called open to anyone.
- Fixed: the prompt for an open file bucket could hide files people need. It now leaves profile pictures and the like
  public, and looks at the paths your app uploads to before writing a rule for each user's own folder.
- Fixed: a view that filters by the signed-in user was called open to anyone.
- Fixed: dynamic SQL that can't let anyone new in (a trigger, a constraint, a dropped policy, rights on a function) made
  every table "unknown".
- A table any signed-in user can read is now reported as that, with the doubt next to it, not as "unknown".
- A warning is taken back to "unknown" in two cases: a later `DO` block drops policies it finds at run time, or the open
  policy is only in a SQL file that isn't a migration.
- New "also" line: an owner-rights database function that outsiders can call, that never looks at who is calling, and that
  can hand back a personal column of the table. The table's own answer doesn't change. In JSON: `viaFunctions`.
- Fewer wrong guesses about what a column holds, read off the 52,271 columns of 217 public apps: `ip_address` is no longer
  also a postal address, `error_message` isn't a private message, `position` isn't a location, and a content hash isn't a
  password. About 1 in 7 of the old guesses are gone. A bare `name` in `contact_messages` or `team_members` now counts as a
  person's name.
- A policy that opens only some rows (`is_public = true`) says so in its reasons.

## 0.1.0

First release.
