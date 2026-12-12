# MEDIL — Next.js + Cloudflare

MEDIL is a French CPGE resource platform: courses, corrected exercises,
concours papers, a daily challenge and a community forum. It covers the
MPSI → MP / PSI, MP2I → MPI and PCSI → PC / PSI pathways, including the
classes étoile (MP*, MPI*, PC*, PSI*).

This repository is the migration of the original static SPA to a server-rendered
Next.js app with a real database, real authentication and a secure admin area.
The visual design is intentionally unchanged: the original CSS lives in
`app/globals.css` and the original assets are in `public/assets/`.

The original static site has been removed; the editorial seed data now lives in
`data/medil-editorial.js`.

> **Cloudflare migration complete:** the app runs on Cloudflare Workers with
> D1 (data), R2 (files, served at `files.medil.io`) and Better Auth. Supabase
> is kept only as the frozen pre-migration backup source. See
> [`docs/cloudflare-migration.md`](docs/cloudflare-migration.md).

## Stack

- **Next.js 16** (App Router, React 19, TypeScript)
- **Cloudflare D1 + R2** (data and files), **Better Auth** (email/password, Google, GitHub)
- **Cloudflare Workers** via `@opennextjs/cloudflare`
- **KaTeX** rendered on the server, `sanitize-html` for editorial HTML
- No Tailwind, no component-library redesign

## Filières couvertes

| Voie | Première année (sup) | Seconde année (spé) |
| --- | --- | --- |
| Maths et physique | MPSI | MP, MP*, PSI, PSI* |
| Maths, physique et informatique | MP2I | MPI, MPI* |
| Physique, chimie et maths | PCSI | PC, PC*, PSI, PSI* |

The canonical list lives in `lib/content/taxonomy.ts`. It drives the public
filters, the admin forms and the `search_content` metadata. The database check
constraints live in the Drizzle schema (`db/schema/`) and migrations
(`drizzle/migrations/`).

Classes étoile only exist in seconde année in the French CPGE system, so there
is intentionally no `MPSI*`, `MP2I*` or `PCSI*`.

## Requirements

- Node.js **20.9+** (22 LTS recommended)
- npm
- A Cloudflare account for deployment

## Quick start

```bash
npm install
cp .env.example .env.local
# Fill in the Cloudflare / Better Auth values in .env.local (see .env.example)
npm run dev
```

Open <http://localhost:3000>.

The app will not render real content until the migrations are applied and the
seed has run.

> **Legacy setup (pre-migration archive):** sections 1–5 below describe the
> original Supabase installation. The app now runs entirely on Cloudflare
> (D1/R2/Better Auth) — follow [`docs/cloudflare-migration.md`](docs/cloudflare-migration.md)
> for the current setup, and `npm run seed` / `npm run import:annales` for
> content imports.

## 1. Create the Supabase project

Create a **new** Supabase project. This migration deliberately starts from an
empty database: editorial content is imported from `data/medil-editorial.js`, while old
auth users and personal data are not migrated.

From **Project Settings → API**, copy:

- Project URL → `NEXT_PUBLIC_SUPABASE_URL`
- `anon` / publishable key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `service_role` key → `SUPABASE_SERVICE_ROLE_KEY` (server-only, never commit)

Also set `NEXT_PUBLIC_SITE_URL` to the canonical origin, e.g.
`http://localhost:3000` locally or `https://medil.io` in production.

## 2. Apply the migrations

Run the files in `supabase/migrations/` **in numeric order**:

1. `0001_profiles_and_helpers.sql`
2. `0002_content_tables.sql`
3. `0003_forum_and_newsletter.sql`
4. `0004_personal_tables.sql`
5. `0005_indexes_and_search.sql`
6. `0006_rls_policies.sql`
7. `0007_storage.sql`
8. `0008_forum_likes_triggers.sql`
9. `0009_expand_filieres.sql`

### Option A — SQL Editor

Open the Supabase SQL Editor and paste each file in order. The migrations are
written to be idempotent, but they are intended for a fresh project.

### Option B — Supabase CLI

```bash
npx supabase link --project-ref <your-project-ref>
npx supabase db push
```

`0007_storage.sql` creates the public `covers` and `papers` buckets and their
admin-only write policies.

## 3. Configure Auth

In **Authentication → Providers**:

- Enable **Email**.
- Optionally enable **Google** and **GitHub** for parity with the old site.
- In the Google / GitHub developer console, register
  `https://<project-ref>.supabase.co/auth/v1/callback` as the authorized
  redirect URI. Supabase then forwards to the app's `/auth/callback` route.

In **Authentication → URL Configuration**:

- **Site URL**: `http://localhost:3000` in development, `https://medil.io` in
  production.
- **Redirect URLs**:
  - `http://localhost:3000/**`
  - `http://127.0.0.1:3000/**` (Supabase treats `localhost` and `127.0.0.1`
    as different origins)
  - `https://medil.io/**`
  - any Cloudflare preview URL you use

Email confirmation can stay enabled in production; the local config leaves it
off so local signups are instant. Enable **Confirm email** only where needed.

Branded email templates live in `supabase/templates/` and are wired for local
development through `supabase/config.toml` (`[auth.email.template.*]`). For the
hosted project, paste the same HTML into **Authentication → Email Templates**.
Keep the Supabase **Site URL** and **Redirect URLs** in sync with
`NEXT_PUBLIC_SITE_URL`.

### Custom SMTP (required for real users)

Supabase's built-in email service only delivers to project team members and is
rate-limited, so production signups need a custom SMTP provider in
**Authentication → Emails → SMTP Settings**. Resend is the simplest option here
because the domain already lives on Cloudflare:

1. In Resend → **Domains**, add `medil.io` and create the DNS records it shows
   in Cloudflare. Keep them **DNS only** (proxy off):
   - MX `send` → `feedback-smtp.<region>.amazonses.com`, priority 10
   - TXT `send` → `v=spf1 include:amazonses.com ~all`
   - TXT `resend._domainkey` → the DKIM value Resend gives you
   - optional TXT `_dmarc` → `v=DMARC1; p=none;`
2. In Supabase SMTP settings:
   - Host `smtp.resend.com`, port `465` (SSL) or `587` (STARTTLS)
   - Username `resend`, password = the Resend API key
   - Sender `no-reply@medil.io`, name `MEDIL`
3. Sign up with a real address and check inbox/spam, then raise
   **Authentication → Rate Limits → Emails per hour** if needed.

Other providers use the same fields: Brevo `smtp-relay.brevo.com:587`, SendGrid
`smtp.sendgrid.net:587` (username `apikey`), Mailgun `smtp.mailgun.org:587`,
Amazon SES `email-smtp.<region>.amazonaws.com:587`. The sender address must be
on a domain verified by the provider.

### Sender avatar (logo in the inbox)

The picture next to `no-reply@medil.io` in Gmail, Apple Mail, etc. is **not**
part of the email HTML and cannot be set by Resend or Supabase. The receiving
inbox chooses it. The logo assets for the supported mechanisms live in
`public/brand/`:

- `medil-avatar-1024.png` — for Gravatar, a Google/Microsoft account, or Apple
  Branded Mail (1024×1024).
- `medil-bimi.svg` — square, solid-background SVG Tiny PS logo for BIMI.

Quickest free options:

1. **Gravatar** (Thunderbird, Airmail, Postbox, and some others): create a
   Gravatar account for the sender address and upload `medil-avatar-1024.png`.
   Gravatar sends a verification e-mail, so the address must be able to receive
   mail (`medil.io` currently has no MX record; route `no-reply@` temporarily
   or use a sender address that can receive mail).
2. **Google/Microsoft profile**: add a profile picture to the Google or
   Microsoft account that owns the sender address. Per Resend, Gmail and
   Outlook only use it in their mobile apps and inside opened emails.
3. **Apple Branded Mail** (Apple Mail on iOS 18.2+): create an Apple Business
   Connect account, verify `medil.io`, and upload `medil-avatar-1024.png`.

For a logo in every supporting inbox, use **BIMI**. It requires an enforced
DMARC policy, the hosted SVG, and (for Gmail and Apple Mail) a paid Common Mark
or Verified Mark Certificate:

- DMARC: `_dmarc.medil.io TXT` →
  `v=DMARC1; p=quarantine; pct=100; rua=mailto:dmarc@medil.io`
  Start with `p=none` while checking reports, then tighten to `quarantine`
  once all legitimate mail passes. Create `dmarc@medil.io` (or point `rua` at
  a mailbox you actually read) so reports are deliverable.
- BIMI: `default._bimi.medil.io TXT` →
  `v=BIMI1; l=https://medil.io/brand/medil-bimi.svg;`
  After a certificate is issued, append `a=https://medil.io/brand/<name>.pem`.
  Yahoo and Fastmail display the logo without a certificate; Gmail and Apple
  Mail require a CMC/VMC. Resend's **Domains → BIMI** section checks the
  record.

## 4. Seed the editorial content

The seed reads `data/medil-editorial.js` and upserts courses, exercises, concours papers,
the daily challenge and the five original forum threads with their replies.

```bash
npm run seed
# Verify without writing anything:
npm run seed -- --dry-run
```

The script uses the service-role key, so it bypasses RLS. Run it only locally or
in a trusted CI job. It is safe to re-run: rows are upserted on their stable IDs.

Forum replies use IDs of the form `<thread-id>--<reply-id>` because the original
`r1`, `r2`, … IDs are only unique inside a thread.

### Importer les annales officielles

`npm run import:annales` découvre les sujets écrits publiés par CCINP,
Mines-Ponts, Centrale-Supélec, X/ENS et e3a pour les filières MP, MPI, PC et
PSI. Il conserve Maths, Physique (chimie et modélisation incluses) et
Informatique, télécharge chaque PDF, le miroir dans le bucket public Supabase
`papers` sous une clé SHA-256, puis crée ou complète la ligne `papers`
correspondante.

```bash
npm run import:annales -- --dry-run
npm run import:annales -- --school=ccinp --year=2025
npm run import:annales -- --track=MP --subject=Maths
npm run import:annales
```

Options : `--school=ccinp,mines,centrale,xens,e3a`, `--track=MP,MPI,PC,PSI`,
`--subject=Maths,Physique,Informatique`, `--year=2024` ou `--year=2022-2026`,
`--limit=N`, `--concurrency=N`, `--refresh` et `--report=chemin.json`.

Le script utilise la clé service-role et écrit donc directement dans Supabase.
Il est idempotent : les lignes sont dédupliquées par
`(école, année, filière, matière, titre normalisé)`, les fiches éditoriales
existantes ne reçoivent que `pdf_url` et `content.source`, et les fiches
étoilées (`MP*`, `MPI*`, `PC*`, `PSI*`) ne sont jamais modifiées. Les pages
HTML, archives ZIP et PDF sont mis en cache dans `.cache/annales/`. La source,
la licence et l’attribution sont conservées dans `papers.content.source` et
affichées sur la page du sujet.

**Licences.** Les sujets restent la propriété de leurs concours. Mines-Ponts
publie ses annales sous licence Creative Commons BY-NC-ND 4.0 ; CCINP,
Centrale-Supélec, X/ENS et e3a réservent expressément leurs droits de
reproduction. Le miroir Supabase est prévu pour un usage pédagogique ; avant
une ouverture publique, vérifie les conditions de chaque concours et obtiens
les autorisations nécessaires. L’attribution et le lien vers les mentions
légales sont enregistrés dans `papers.content.source` et affichés avec le PDF.

## 5. Create the admin account

1. Sign up normally through the app (or create the user in
   **Authentication → Users**).
2. Confirm the email if confirmation is enabled.
3. Promote the profile in the SQL Editor:

```sql
update public.profiles
set is_admin = true
where id = (
  select id from auth.users where email = 'you@example.com'
);
```

The old client-side admin password is intentionally gone. Admin access is now
enforced by `profiles.is_admin` and RLS, with server-side guards in the app.

## 6. Run locally

```bash
npm run dev
```

Useful checks:

```bash
npm run typecheck
npm run lint
npm run build
npm test
npm run test:e2e
```

## Deploy to Cloudflare Workers

The app uses OpenNext. `wrangler.jsonc` already enables `nodejs_compat` and the
Workers assets binding.

### Local Workers preview

Create `.dev.vars` from `.dev.vars.example` and fill in the Better Auth / OAuth / Resend values.
`NEXT_PUBLIC_*` variables are inlined by Next.js at build time, so they must also
be present in the shell (or in `.env.local`) when building:

```bash
npm run preview
```

### Production

```bash
npx wrangler login

# Build-time public variable:
export NEXT_PUBLIC_SITE_URL="https://medil.io"

# Runtime secrets (never in wrangler.jsonc):
npx wrangler secret put BETTER_AUTH_SECRET
npx wrangler secret put GOOGLE_CLIENT_ID
npx wrangler secret put GOOGLE_CLIENT_SECRET
npx wrangler secret put GITHUB_CLIENT_ID
npx wrangler secret put GITHUB_CLIENT_SECRET
npx wrangler secret put RESEND_API_KEY

npm run deploy
```

`wrangler.jsonc` already attaches `medil.io` and `www.medil.io` as custom
domains (`routes` with `custom_domain: true`), so `npm run deploy` provisions
them as long as the zone lives on the same Cloudflare account. `www.medil.io`
308-redirects to `https://medil.io` via `next.config.ts`. If you use another
hostname, add it to `routes` and to Better Auth's `trustedOrigins`.

### Optional R2 incremental cache

`open-next.config.ts` has the R2 cache commented out. To enable it:

```bash
npx wrangler r2 bucket create medil-next-cache
```

Then uncomment `incrementalCache: r2IncrementalCache` and add the binding to
`wrangler.jsonc` as documented by OpenNext.

### Rollback

Deployments are versioned: `npx wrangler rollback` (or
`npx wrangler deployments list` to pick a version) restores the previous
Worker version. The domain stays attached to the Worker throughout.

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Next.js development server |
| `npm run build` | Production build |
| `npm run start` | Start the production Node server |
| `npm run seed` | Upsert editorial content into D1 (`--dry-run`, `--local` supported) |
| `npm run import:annales` | Discover and mirror official concours papers |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | ESLint |
| `npm test` | Vitest |
| `npm run test:e2e` | Playwright |
| `npm run preview` | Build and preview the Worker locally |
| `npm run deploy` | Build and deploy to Cloudflare Workers |
| `npm run upload` | Build and upload a Worker version |
| `npm run cf:build` | OpenNext build only |
| `npm run cf:typegen` | Generate Cloudflare env types |

## Project layout

```
app/                 Next.js App Router (pages, layouts, actions)
  globals.css        Original MEDIL design system
components/          UI components (added phase by phase)
lib/
  db/                Drizzle schema (D1 tables, mirrors the old Supabase schema)
  auth.ts            Better Auth configuration (D1 adapter, OAuth, Resend email)
content/             Legacy per-item JSON exports (reference)
data/                Editorial seed source (medil-editorial.js)
public/assets/       Fonts, KaTeX and images
scripts/seed.mjs     Editorial content importer
scripts/import-annales.mjs  Official concours papers importer
scripts/annales/     Per-school source adapters and normalization
supabase/
  migrations/        Legacy Supabase schema (archive; superseded by db/ + drizzle/)
  templates/         Legacy branded auth email templates (ported to lib/auth/)
drizzle/             D1 migrations (schema, FTS5 search, triggers)
wrangler.jsonc       Cloudflare Workers configuration
```

## Security notes

- D1 has no RLS: every query is server-side and scoped (`user_id`, `is_admin`, published-only).
- Public users can read published content only.
- Forum writes require an authenticated user; seeded threads have
  `author_id = null` and keep their original display names.
- Newsletter writes go through a server action; the table is not writable from the browser.
- Personal tables (`user_saves`, `user_completed`, `user_likes`,
  `challenge_completions`) are restricted to their owner.
- Never commit `.env.local`, `.dev.vars`, or the service-role key.
