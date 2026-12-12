# Cloudflare migration — D1 + R2

Status: **migration complete (phases 0–6)**, verified 12 December 2026. The
app runs entirely on Cloudflare Workers + D1 + R2 (`files.medil.io`) with
Better Auth; all Worker secrets are set and the OAuth redirect URIs are
registered in the Google/GitHub consoles. Data was imported from the phase 0
export (4 users, 21 courses, 26 exercises, 827 papers, 8 threads, personal
data) and all 742 PDFs were copied to the `medil-files` bucket under
`papers/annales/` with `pdf_url` remapped to `https://files.medil.io/…`.
Supabase is frozen as the pre-migration backup source (local export in
`backups/`, gitignored); the legacy `SUPABASE_SERVICE_ROLE_KEY` Worker secret
was deleted at cutover. The one email/password user must use the
password-reset flow on first sign-in (no exportable hash); OAuth users keep
their provider sign-in.

## Phase 0 — audit and backup

Export: `backups/phase0-20261212-001743/` (gitignored, contains personal data).

| Table | Rows |
| --- | ---: |
| profiles | 4 |
| courses | 21 |
| exercises | 26 |
| papers | 827 |
| daily_challenges | 2 |
| forum_threads | 8 |
| forum_replies | 15 |
| newsletter_subscribers | 0 |
| user_saves | 3 |
| user_completed | 1 |
| user_likes | 7 |
| challenge_completions | 0 |

- **Auth users: 4.** Three signed up with Google/GitHub OAuth and one with
  email/password. `profiles` and `auth.users` match 1:1. OAuth provider IDs are
  in `auth-users.json` (`user_metadata.provider_id`, plus linked identities for
  the owner account); the email/password account has no exportable password
  hash.
- Forum content is all seeded editorial content (`author_id = null`); there is
  no user-generated forum data yet. It is still included in the export.
- The largest exported row is **4.5 KB**, so no content needs splitting for
  D1's 2 MB row limit. Run `npm run check:d1-rows` to re-check the editorial
  source and the latest export.
- Auth users are exported **without password hashes**; the Auth Admin API does
  not expose them. After cutover the email/password user needs a password
  reset; the three OAuth users can sign in with the same provider.
- Storage exports contain object metadata, not file bytes. Both buckets are
  public:
  - `covers`: empty (only `.emptyFolderPlaceholder`).
  - `papers`: 742 PDFs under `annales/` (664.5 MB) plus a placeholder. The
    827 paper rows contain 819 PDF URLs (76 duplicates); all but one resolve
    to an object. The stale reference is
    `papers/1795829049599-tanlao.pdf`.

The PostgREST export is a logical backup. For a byte-exact Postgres dump,
`pg_dump` with the database password (or the Supabase CLI) is still required.

Re-run the audit with:

```bash
python3 scripts/audit-supabase.py              # new backups/phase0-<stamp>/
python3 scripts/audit-supabase.py --resume     # continue the latest export
python3 scripts/audit-supabase.py --skip-storage
```

The script reads `.env.local` / `.env.seed`, never prints secrets, and writes
one NDJSON file per table plus auth and storage metadata.

## Phase 1 — Cloudflare resources

| Resource | Name | Binding | Status |
| --- | --- | --- | --- |
| D1 | `medil-db` (`01687599-ceb4-44be-bd2c-577e353ca690`, WEUR) | `DB` | created, migrations applied |
| R2 | `medil-files` | `FILES` | created 2026-12-12 (empty; objects copied in a later phase) |
| Worker | `medil` | — | existing deployment |

Wrangler config (`wrangler.jsonc`) now declares `DB` with
`migrations_dir: "drizzle/migrations"` and `FILES`.

Secrets:

| Secret | Status |
| --- | --- |
| `BETTER_AUTH_SECRET` | set (generated) |
| `SUPABASE_SERVICE_ROLE_KEY` | set (legacy, remove after cutover) |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | set (user-provided 2026-12-12) |
| `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET` | set (user-provided 2026-12-12) |
| `RESEND_API_KEY` | set (verified: `medil.io` domain verified) |

R2 is enabled and the bucket exists:

```bash
npx wrangler r2 bucket list   # medil-files
```

Set the remaining secrets with `npx wrangler secret put <NAME>`.

A local `.dev.vars` (gitignored, mode `600`) was created for Workers preview
with a separate generated `BETTER_AUTH_SECRET` and the existing Supabase
development values.

## Phase 2 — Drizzle schema for D1

Schema: `db/schema/` (auth, content, forum, personal, search).
Migrations: `drizzle/migrations/0000`–`0003`, applied both locally and remotely.

### Type mapping

| Supabase/Postgres | D1/SQLite |
| --- | --- |
| `uuid` | `text` (UUID string, SQL default) |
| `timestamptz` | `text` (ISO-8601 UTC) |
| `jsonb` | `text` JSON (`mode: "json"`) |
| `text[]` | `text` JSON array |
| `boolean` | `integer` 0/1 (`mode: "boolean"`) |
| `numeric` | `real` |
| `date` | `text` (`YYYY-MM-DD`) |

`profiles` is merged into Better Auth's `user` table. The extra columns are
`is_admin`, `grade` and `avatar_url`; `created_by` / `author_id` now reference
`user.id`. Auth dates (`user`, `session`, `account`, `verification`) use
millisecond integers because that is what the Better Auth Drizzle adapter
expects.

### Search

`0001_fts_search.sql` creates `search_content` as an FTS5 table with:

```sql
tokenize = 'unicode61 remove_diacritics 2'
```

Triggers keep it in sync with published courses, exercises, papers and forum
threads. "reduction" matches "réduction" without pg_trgm/unaccent. Query input
is normalized and quoted by `lib/search/normalize.ts` (`toFts5Query`), which is
also used by the local-fallback search path.

Ranking uses:

```sql
order by bm25(search_content, 0, 0, 5.0, 0, 1.0)
```

(title weighted 5×, body 1×; lower scores are better).

### Triggers and limits

- `0002_updated_at_triggers.sql` ports `set_updated_at()`.
- `0003_forum_likes_triggers.sql` ports the upvote counters.
- JSON columns have a 1.9 MB `CHECK` safety budget below D1's 2 MB row cap.
- `npm run check:d1-rows` validates both `data/medil-editorial.js` and the
  latest phase 0 export.

Validated locally with the full phase 0 content export (899 rows):

- all rows inserted under the D1 constraints;
- 881 FTS rows for 21 courses, 26 exercises, 826 published papers and 8
  threads;
- `reduction`, `algebre`, `methode` and `endomorphismes` matched their accented
  French equivalents;
- the test rows were removed afterwards, leaving the local database empty.

## Apply / verify

```bash
npx drizzle-kit generate
npx wrangler d1 migrations apply medil-db --local
npx wrangler d1 migrations apply medil-db --remote
npx wrangler d1 execute medil-db --local --command "SELECT count(*) FROM search_content"
```

## Phases 3–4 — application rewrite and storage (done in code)

- Data layer: Drizzle/D1 everywhere (`lib/db`, `lib/content/public.ts`,
  server actions in `lib/admin`, `lib/forum`, `lib/personal`, `lib/profile`,
  `lib/newsletter`). Authorization previously enforced by RLS now lives in
  the server actions (`user_id = session.user.id`, `user.is_admin`).
- Auth: Better Auth (`lib/auth.ts`, `app/api/auth/[...all]`) with
  email/password + email verification/password reset via Resend
  (`lib/auth/emails.ts`) and Google/GitHub social providers (enabled when
  their env vars are set). Verified live: both providers generate
  `https://medil.io/api/auth/callback/{google,github}` redirects.
  Password pages: `/mot-de-passe-oublie`, `/reinitialiser-mot-de-passe`.
- Storage: uploads go to the `FILES` R2 binding (`lib/storage/actions.ts`,
  admin-only, keys `covers/…` / `papers/…`). Public files are served from
  the `files.medil.io` custom domain attached to `medil-files`
  (`files.medil.io` ownership active, SSL provisioning). Public base URL:
  `NEXT_PUBLIC_FILES_URL` / `FILES_PUBLIC_URL`, default
  `https://files.medil.io`.
- Scripts: `scripts/seed.mjs` writes D1 via `wrangler d1 execute`
  (`--remote` default, `--local` supported, `--dry-run` verified).
  `scripts/import-annales.mjs` mirrors PDFs to R2 via the S3 API
  (`R2_ACCOUNT_ID`/`CLOUDFLARE_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`,
  `R2_SECRET_ACCESS_KEY`, `R2_BUCKET`, `FILES_PUBLIC_URL`) and writes paper
  rows to D1.
- Phase 0 re-export (2026-12-12): `backups/phase0-20261212-012753/` —
  identical counts (4 users, 827 papers, 743 storage objects).

## Phases 5–6 — data import, storage copy, cutover (done)

1. Storage copy: all 742 PDFs from Supabase Storage `papers/annales/` copied
   to R2 `medil-files` under the same `papers/annales/` prefix; inventory
   verified exact (742/742, no missing/extra). `covers` was empty.
2. Data import: editorial seed + phase 0 export imported into remote D1 —
   users (+ credential account for the email user, unusable hash until
   reset), full 827 papers with `pdf_url` remapped to `files.medil.io`,
   courses/exercises/forum upserts, saves/completed/likes, and forum
   views/upvotes reset to the exported values (likes triggers would
   otherwise double-count). Remote counts match the export exactly;
   `search_content` FTS holds 881 rows.
3. Cutover: latest code deployed to the `medil` Worker (custom domains
   `medil.io` / `www.medil.io`); live smoke tests pass (home, cours,
   concours, exercices, forum, recherche, auth session, paper PDF on R2).
   Rollback remains `wrangler rollback` to the previous version.
4. Cleanup: Supabase env vars removed from `.env.example`,
   `.dev.vars.example` and both GitHub workflows; `SUPABASE_*` build secrets
   no longer referenced; privacy page now names Cloudflare (Workers/D1/R2);
   legacy `SUPABASE_SERVICE_ROLE_KEY` Worker secret deleted; `@supabase/*`
   dependencies already removed. The Supabase project itself can now be
   paused/deleted (keep the local `backups/` export as the last copy).

## Security notes

- D1 has no RLS. Every personal query must include `user_id = session.user.id`;
  admin checks must use `user.is_admin`. The old policies in
  `supabase/migrations/0006_rls_policies.sql` are now an application-layer
  checklist, not an enforced boundary.
- `user.email` is no longer in a separate profile table. Never expose the
  `user` table through a public query or API response.
- R2 objects are private by default at the bucket level; public covers/papers
  should be served through the Worker or a custom domain, not by making the
  whole bucket public.
