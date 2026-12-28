# Data Map

**What personal data does my app hold, where, and who can read it?** Data Map reads your Supabase, Firebase,
Prisma or Drizzle project and draws the answer: every table, view, storage bucket and Firebase collection, the columns that look
like personal data, and who can read each one.

```bash
npx @priberry/datamap ./my-app
```

Built for apps made with Lovable, Bolt, v0, Replit, Cursor and Claude Code. Free and open source, on Mac, Windows and
Linux.

It reads the files on your computer. It never runs your code, never reads a value from your data, and sends
nothing anywhere. One mode, `--live --mine`, asks your own Supabase project for row counts, and nothing else.

## What it checks

For each table, view, bucket, collection and rules path:

- **Which columns look personal**, from the column's name and type: email, phone, name, address, date of birth,
  government ID (Aadhaar, PAN, SSN, passport, CPF, DNI and more), payment or bank details, health, location,
  passwords or tokens, API keys, chat messages, IP addresses, and photos of people (for buckets). Names in Hindi
  (in Latin letters), Spanish and Portuguese count too: `naam`, `janm_tithi`, `telefono`, `direccion`, `senha`.
  Every label is a **guess**, with a confidence: high, medium or low. Only high and medium count as personal data
  in the summary.
- **Who can read it**, one of six answers:

  | Answer | Means |
  |---|---|
  | anyone with the public key | the anon key in your app is enough (for Firebase: anyone with the app's config) |
  | any signed-in user | anyone who signs up can read every row |
  | signed-in users who pass a check | the rules look the caller up first: a role, a team, a list |
  | only the row's owner | each user reads their own rows |
  | only the service role | no rule lets the browser in (for Firebase: only your servers' admin SDK) |
  | unknown | Data Map couldn't prove any of the above |

  "Unknown" is the default. There is no "closed" answer.
- **How it learned it**: from code (migrations and rules files), or from code and the live project.

It reads:

- Supabase: `supabase/migrations/*.sql` in the order the Supabase CLI runs them, then any other `.sql` file in the
  project. Tables, views, grants, Row Level Security, `CREATE POLICY`, storage buckets (`insert into
  storage.buckets`) and the policies on `storage.objects`. The SQL is parsed with the real Postgres grammar and
  applied by Rolelock's migration model ([Rolelock](https://github.com/priberry-data/rolelock)), so comments, quoted names and statement order are
  handled the way Postgres handles them. Lovable's older file names (a dash after the date, until July 2025) run in
  the order of their date.
- Prisma (`*.prisma`) and Drizzle (`pgTable`, `mysqlTable`, `sqliteTable`): tables and columns. A schema never says who
  can read a table, so on its own it gives "unknown".
- Whether the project uses Supabase at all: the word anywhere in the files above, or in a `package.json` or a similar
  list of packages, a README, an example env file or a page. With no sign of it there is no public key, so Data Map says "unknown"
  and leaves "who can read it" to your server's code. If your database is on Supabase and the files never say so, add
  `--supabase`.
- Firebase: `firestore.rules`, `storage.rules` and `database.rules.json`.
- Generated Supabase types (`database.types.ts`, `types.ts`), for columns.
- The app's own code, as syntax trees: `.from('profiles').select('email, phone')`, `.insert({ ... })`,
  `storage.from('avatars')`, `collection(db, 'users')`, `setDoc` / `addDoc` and `ref(db, 'path')`.

## Run it

You need Node 22.18 or a later 22.x, or Node 24.11 or later. There is nothing else to install.

```bash
npx @priberry/datamap path/to/your-app            # the map, in plain words
npx @priberry/datamap path/to/your-app --json     # everything, as JSON
npx @priberry/datamap path/to/your-app --sarif    # personal data that is open or unknown, as SARIF
npx @priberry/datamap path/to/your-app --md report.md
npx @priberry/datamap path/to/your-app --fail-on anyone   # exit 1 if anyone can read personal data
```

Exit codes: 0 the map was made; 1 `--fail-on` matched; 2 a usage error, a refused key or address, or a folder that
can't be read.

### Example

On `fixtures/lovable-app` (a made-up app):

```text
6 tables, 1 view and 3 storage buckets hold what looks like personal data.
5 can be read by anyone with the public key: orders (shipping_address, pincode, payment_last4), profiles (full_name, email, phone, date_of_birth), public_profiles (full_name, email), avatars (photos of people), invoices (payment or bank details).
1 can be read by any signed-in user: kyc_records (aadhaar_number, pan_number, bank_account_number, ifsc).
For 1, who can read it is unknown: leads (email, whatsapp).
3 are limited to the owner or the service role in the files.
Fix prompts: 7 below, one per place, worst first.

The map
  orders  table · read by: anyone with the public key · from code · supabase/migrations/20250101000000_init.sql:15 · fix 3
      shipping_address: postal address (high guess)
      pincode: postal address (high guess)
      payment_last4: payment or bank details (high guess)
      why: Row Level Security is on; read by its SELECT policies
      why: policy "Orders are viewable by everyone" lets in every row, for anyone
```

Each fix prompt can be pasted into your coding agent. It names the table and columns, says what is wrong in plain
words, and asks the agent to show the change before applying it. After the prompts comes a short "What this
means" line for each kind of data under India's DPDP Act 2023 and the EU GDPR (not legal advice), with links to
the official texts. The DPDP section numbers were checked against the Act's official text; the DPDP Act's duties
start in phases under the DPDP Rules 2025.

## Live mode: your own Supabase project

```bash
DATAMAP_SUPABASE_KEY=<your anon or publishable key> \
  npx @priberry/datamap path/to/your-app --live --mine --url https://<project>.supabase.co
```

- **Owner only.** It runs only with `--mine`, which says the project is yours. Checking someone else's database
  without permission isn't OK.
- **Public key only.** It takes the anon key (a JWT whose role is `anon`) or an `sb_publishable_` key. A
  `service_role` key, an `sb_secret_` key, or a JWT with any other role is refused before any connection is made.
  The key is never printed or saved.
- **Counts, never rows.** For each table your code names, it sends one `HEAD /rest/v1/<table>?limit=0` with
  `Prefer: count=exact`. That returns a status and a row count, which a stranger with your public key could already
  get. It never asks for the table list, a column, a row or a file, never writes, and never follows a redirect.
- What it changes: a table whose rows the public key can read becomes "anyone", whatever the files say. A table
  that answers with 0 rows stays as the files say (empty, or hidden by its rules: not proof either way). A table
  the files call open but that refuses the key becomes "unknown", because the two disagree.

## What it can't see

- **Values.** Every data label is a guess from a name. A column called `notes` may hold health data and won't be
  flagged; a column called `email` may be empty.
- **The dashboard.** Policies and buckets made in the Supabase or Firebase dashboard aren't in your files. Live
  mode catches open Supabase tables; it doesn't read policies or buckets.
- **Your server's own checks.** When the browser reaches the data through your own server (Prisma, Drizzle and most plain
  Postgres apps), the server's code decides who sees what. Data Map lists the columns and gives you a prompt that has
  your coding agent list every route that reads them.
- **Code built at run time**: a table name made from a variable, or SQL inside `EXECUTE`. A `DO` block that only loops
  over a list written in it is worked out exactly. Dynamic SQL that can't let anyone new in (a trigger, a constraint, a
  dropped policy) is set aside. Anything else makes what it could change "unknown", and so do statements that don't
  parse and SQL files that can't be read.
- **Policies it can't read.** Data Map knows `true`, `false`, `auth.uid()`, `auth.role()`, `auth.email()` and
  `auth.jwt()` compared with a column or a fixed value, `bucket_id = '<name>'`, `EXISTS` and `IN` over a table that is
  searched by the caller's id, and functions in your migrations that do one of those (`has_role(auth.uid(), 'admin')`),
  joined with AND and OR. Anything else is "unknown".
- **Who passes a check.** "Signed-in users who pass a check" means the check is there and a stranger who signs up
  doesn't pass it by signing up. Data Map doesn't work out who is on the list, or whether someone can add themselves
  to it: look at who can insert into the table the check reads.
  Firebase rules: `true`, `false`, `request.auth != null`, `request.auth.uid == <path variable or resource.data
  field>`, and functions with no arguments.
- **All that functions hand back.** An owner-rights (`security definer`) database function can return rows whatever the
  table's rules say. When outsiders can call one, nothing in it looks at who is calling, and the files show it can hand
  back a personal column, Data Map adds an "also" line to that table. It leaves out functions that ask for a token or a
  password, ones it can't read in full, and edge functions using the secret key. Rolelock checks some of those.
- **Who signs up.** "Any signed-in user" is close to "anyone" when sign-up is open. Data Map doesn't read your
  sign-up settings.

## Privacy rules

- Reads only `.sql`, `.prisma`, Firebase rules and JavaScript or TypeScript files, and looks for the word "supabase" in
  package lists, README files, example env files (never `.env` itself), web pages and other source files. Never follows a symlink, skips
  `node_modules`, `.git` and build folders, and stops at fixed limits (5,000 files, 4 MB per SQL or rules file,
  1 MB per code file, 64 MB in all). A folder inside the project that has its own `.git` (a git worktree of
  another branch, or a nested repository) is a separate project: it is skipped and named on stderr, so another
  branch's migrations never change this project's map.
- Never runs project code, never reads `.env` files, never reads a value from your data.
- The output holds names (tables, columns, policies, file paths), never values, keys or absolute paths, and no
  timestamps: the same project gives the same bytes.
- Names from the project are cleaned of control, bidi and invisible characters before printing, escaped in
  Markdown and SARIF, and never put into a fix prompt unless they are plain identifiers.
- Live mode: see above. Nothing is sent anywhere else, ever.

## Tests

```bash
npm ci --ignore-scripts && npm test
```

The test runner points `HOME`, `USERPROFILE`, the `XDG_*` folders and `GIT_CONFIG_GLOBAL` at a temporary folder and
sets `GIT_CONFIG_NOSYSTEM=1`. Live mode is tested only against a fake Supabase server on `127.0.0.1` that the test
starts. Fixtures (`fixtures/`) hold only made-up names; fake keys are built at run time.

`src/rolelock-src/` is a copy of the Rolelock files Data Map uses, unedited; `SOURCE.json` there names the release and
the hash of each file. What people install is `dist/`: one file and the Postgres parser, built from `src/`. A test
rebuilds it and compares.

## License

Apache-2.0. The packages built into `dist/` are listed with their licenses in `dist/THIRD-PARTY-NOTICES.txt`.
