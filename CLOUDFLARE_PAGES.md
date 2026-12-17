# Deploying this site to Cloudflare Pages

This project is configured as a Next.js static export for Cloudflare Pages. Public pages and the curated multilingual blog are generated at build time. Form submissions, the admin dashboard, and posts created in the admin panel run as Cloudflare Pages Functions backed by D1.

The old PostgreSQL connection has been replaced with D1. The curated blog remains in the site; if you already have saved inquiries, appointments, or posts in a separate PostgreSQL database, those records need to be exported and imported separately.

## 1. Create and initialize the D1 database

From the repository root, install dependencies and sign in to Wrangler:

```sh
npm ci
npx wrangler login
npx wrangler d1 create abir-waer-db
```

Wrangler prints a `database_id`. Replace the all-zero placeholder `database_id` in `wrangler.toml` with that value, then apply all migrations (`0001_initial.sql`, `0002_multilingual_articles.sql`, and `0003_analytics.sql`):

```sh
npm run db:migrate:remote
```

The Wrangler config declares the D1 binding as `DB`; keep that binding name unchanged.

## 2. Create the Pages project

In Cloudflare Dashboard, open **Workers & Pages → Create application → Pages → Connect to Git** and select this repository. Name the Pages project `abir-waer-pages` (or change `name` in `wrangler.toml` to match). Use these build settings:

- **Production branch:** the branch you want to publish
- **Root directory:** `/`
- **Build command:** `npm run build`
- **Build output directory:** `out`
- **Build environment variables:** `NODE_VERSION=22` and `NEXT_PUBLIC_SITE_URL=https://your-domain.example`

Replace the example site URL with the final Pages or custom-domain URL. Enter a plain absolute URL (for example, `https://your-project.pages.dev`) — do not paste a Markdown link such as `[site](https://site.example)`. It is used for canonical metadata and the sitemap. If you do not yet have a custom domain, use the `*.pages.dev` URL Cloudflare assigned to this Pages project.

The `functions/` directory is deployed by Pages alongside the generated static site. The `DB` binding is declared in `wrangler.toml`; if you manage bindings in the dashboard instead, create a D1 binding named exactly `DB` and select `abir-waer-db`.

## 3. Configure admin secrets

In the Pages project, open **Settings → Variables and Secrets** and add these for **Production** (and **Preview** if you use preview deployments):

- `ADMIN_PASSWORD` — a unique password of at least 12 characters; use a long random value.
- `ADMIN_SESSION_SECRET` — a separate long random secret for signing admin sessions.

Do not prefix either secret with `NEXT_PUBLIC_`. The admin panel is at `/admin`.

## 4. Deploy and verify

Save the project settings and trigger a deployment. After it finishes, check:

- `/api/health` returns `{"ok":true}`
- `/booking` and `/contact` can submit their forms
- `/admin` accepts the configured password and opens the workspace overview
- `/admin/reservations`, `/admin/messages`, `/admin/articles`, and `/admin/analytics` manage appointments, inquiries, multilingual blog posts, and D1 visitor/article statistics
- `/blog` shows the curated articles; new admin-created posts appear there after publishing
- Visiting public pages and articles increments D1 counters visible in `/admin/analytics`

## Local Pages preview

The local Wrangler config uses the D1 binding in `wrangler.toml`. Apply the schema locally, create a local secrets file, then build and start Pages:

```sh
npm run db:migrate:local
cp .dev.vars.example .dev.vars
# Replace both sample values in .dev.vars before using the admin panel.
npm run pages:dev
```

`.dev.vars` is ignored by Git. The `npm run dev` script is the standard Next.js visual-development server; it does not execute Pages Functions. Use `wrangler pages dev` (via `npm run pages:dev`) to test forms, admin, and D1 locally.
