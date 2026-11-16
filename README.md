# NextStep Cambodia

**Your Future Starts After Bac II.** A bilingual (Khmer / English) university discovery and guidance platform for Cambodian Grade 12 students, Bac II graduates and parents.

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Supabase (Postgres + Auth + Storage) · Leaflet / OpenStreetMap · Recharts · Claude API (optional)

> **Data notice.** The bundled directory lists 60 institutions researched on 2026-11-13 (Preah Sihamoniraja Buddhist University added 2026-11-16). Names, type, province, website, founding year and broad fields of study were taken from official websites where possible, and every record links its source. See `research_notes/` and `reports/`. Records are still **unverified** until a NextStep editor confirms them. Campus coordinates come only from citable points such as OpenStreetMap and are **approximate**. Campuses without one are listed but not mapped. Official tuition is included for the 22 institutions that publish it (77 fee rows, `src/lib/data/seed/tuition.ts`). Admission rules and 2026–27 application periods are included for the competitive institutions (`admissions.ts`), plus 7 sourced scholarships and one loan scheme (`scholarships.ts`). Every figure is stored exactly as printed, with its source link and academic year (or a note that none is printed), and stays **unverified**. The 37 institutions with no published fee show "Not available"; news-only and aggregator figures are deliberately excluded. Rankings: two third-party publishers, kept separate and copied as printed (`src/lib/data/seed/rankings.ts`): uniRank's 2026 Cambodian University Ranking (web visibility only, not a quality measure; 37 directory institutions) and UNIRANKS' 2027 Cambodia ranking (11 areas, partly self-reported data; 30 directory institutions). 39 institutions are ranked by at least one; the other 21 show as "Not ranked in this list". NextStep never combines them into one score; cards show the newest edition with its publisher's name. No Cambodian university is ranked by THE (2025) or QS. Facilities are not included. Scholarships and news marked **Demo** are sample content. See [Data quality](#data-quality).

---

## 1. Project structure

```
src/
  app/                       Routes (App Router)
    page.tsx                 Homepage
    universities/(list)/     Directory (search, filters, pagination) + loading skeleton
    universities/[slug]/     University profile (overview, programs, tuition, admission,
                             scholarships, campus map, facilities, rankings, reviews)
    map/                     Cambodia university map
    rankings/                Rankings (sourced only) + methodology + platform comparison
    majors/, majors/[slug]   Major & career explorer + recommendation quiz
    admissions/              8-step admission guide + per-university links
    scholarships/            Scholarship search, filters, save
    compare/                 Compare up to 3 universities (?ids=…)
    news/, news/[slug]       News & guides
    bac-ii/                  Bac II Student Hub (FAQ, parents, resources)
    assistant/, api/assistant  AI assistant UI + grounded API
    login/, register/, auth/callback   Supabase Auth
    dashboard/               Student dashboard
    admin/                   Protected admin (stats, CRUD for every table, moderation, roles)
  components/                Reusable UI (ui/, layout/, university/, map/, admin/, …)
  lib/
    data/                    Types, seed data, dataset builders, filters, repository
    i18n/                    km/en dictionaries (typed), server + client helpers
    student/store.tsx        Saved items / applications (Supabase or localStorage)
    admin/                   Resource definitions, validation, server actions
    assistant/retrieval.ts   Grounded retrieval used by the assistant
    supabase/                Server, browser and config helpers
    content/                 Bilingual guides and quiz
  proxy.ts                   Session refresh + ?lang= links (Next 16 "proxy" = middleware)
supabase/
  migrations/                Schema, RLS, functions, storage bucket
  seed.sql                   Generated from src/lib/data/seed (npm run db:seed-sql)
tests/                       Vitest unit tests + PGlite database/RLS tests
docs/ERD.md                  Entity-relationship diagram and security model
```

## 2. Implemented features

| Area | What works |
|---|---|
| **Design system** | Tokens in `globals.css` (white / #111827 / #2563EB / #F3F4F6), Inter + Noto Sans Khmer, cards, badges, buttons, empty / loading / error states, skip link, focus rings, reduced-motion support |
| **Homepage** | Hero with search (name/major + province + major), featured universities, explore by major, interactive map preview with province chips, admission steps, scholarships with deadlines, compare & assistant CTAs, latest news |
| **Directory** | Text search (EN/KM, names, abbreviations, majors, provinces), filters for province / type / major / max tuition / scholarships / supervising ministry / applications open now / official fees published, quick-filter chips and removable active-filter chips, sort by A–Z, lowest published fee, nearest to me (browser location rounded to ~1 km), most majors, oldest or published ranking; cards show distance, "applying now" deadline and lowest published fee. URL-driven (shareable), pagination |
| **Find my school** | `/finder`: 5 skippable questions (major, province, budget, public/private, extras) with a live match count from the same filter code; opens the filtered directory |
| **University profile** | All spec sections; missing data shown as "Not available"; every record shows verification badge, source link, verified date, academic year |
| **Maps** | Cambodia map (search, province & type filters, list ↔ marker sync, popup preview → profile). Per-university campus map (multiple campuses, OSM + Google directions, verified layout/landmark/transport points only, approximate-location warning) |
| **Majors** | 12 majors with plain-language descriptions, skills, careers, industries, duration, universities offering; 4-question recommendation quiz |
| **Admissions / Bac II Hub** | 8-step guide, typical documents, per-university official links, FAQ, parent guidance, official resources; no invented dates |
| **Scholarships** | Search, deadline and university filters, save, "saved only", deadline countdown badges |
| **Rankings** | Shows only sourced rankings grouped by publisher/year; official vs third-party vs platform clearly separated; methodology; public-vs-private *record counts* chart (labelled as not a ranking) |
| **Compare** | Up to 3 universities; tuition, majors, location, ranking + source, scholarships, facilities, admission, duration, website; shareable link; save to dashboard; floating compare tray |
| **Accounts** | Supabase email/password auth, profile trigger, profile editing; guests get the same features stored on-device, merged into their account on login |
| **Dashboard** | Saved universities & scholarships, saved comparisons, application tracker (status, deadline, notes), important deadlines, notifications |
| **i18n** | Khmer default, English switch (cookie; `?lang=en` links), typed dictionaries with key-parity test, bilingual data fields with English fallback, deterministic Khmer dates |
| **AI assistant** | Retrieval over platform data → Claude (`claude-opus-5-5`, server-side refusal fallback) when `ANTHROPIC_API_KEY` is set; otherwise a deterministic grounded answer. Always returns source links; demo data is labelled; rate limited |
| **Admin** | Role-based (editor/admin). CRUD for universities, campuses & coordinates, campus points, faculties, departments, majors, programs, tuition, admission requirements & periods, scholarships, ranking sources, rankings, facilities, news. Review moderation, user roles, notification broadcast, statistics charts. Verifying a record requires a source URL and stamps date + editor. Read-only preview in local mode |
| **SEO** | Per-page metadata, sitemap, robots |

## 3. Database schema and migrations

* `supabase/migrations/20261113000001_schema.sql` — 23 tables (the 21 suggested plus `campus_points`, `saved_comparisons`; `users` is `auth.users` + `profiles`), enums, FKs with explicit `on delete` rules, unique constraints, check constraints (Cambodia coordinate bounds, verified ⇒ source URL, 1–3 universities per comparison, one main campus per university), indexes.
* `supabase/migrations/20261113000002_security.sql` — RLS on every table, `is_staff()` / `is_admin()`, new-user profile trigger, role-escalation guard, review moderation trigger, `public_reviews` view, `broadcast_notification()` and `admin_stats()` RPCs, `university-media` storage bucket + policies.
* `supabase/seed.sql` — generated from the TypeScript seed so local mode and Supabase share identical ids.
* ERD and RLS matrix: [`docs/ERD.md`](docs/ERD.md).

The migrations, seed and RLS rules are exercised by `tests/database.test.ts` on PGlite (real Postgres in WASM).

## 4. Environment variables

Copy `.env.example` to `.env.local`.

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | for accounts/admin | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | for accounts/admin | Supabase anon (public) key — RLS protects all data |
| `ANTHROPIC_API_KEY` | optional | Enables AI answers in the assistant |
| `ANTHROPIC_MODEL` | optional | Overrides the default `claude-opus-5-5` |
| `NEXT_PUBLIC_SITE_URL` | recommended | Canonical URL for sitemap and auth email redirects |

No service-role key is used by the app. Without Supabase variables the site runs in **local mode**: catalogue from bundled seed data, saved items and applications in the browser, admin read-only.

## 5. Setup and installation

Requirements: Node.js 20.9+ (tested on 24), npm.

```bash
npm install
cp .env.example .env.local          # fill in values (optional for a first look)
```

**Supabase (optional, needed for accounts/admin):**

1. Create a project at supabase.com.
2. SQL Editor → run both files in `supabase/migrations/` in order, then `supabase/seed.sql`.
   (Or with the Supabase CLI: `supabase link` → `supabase db push` → run the seed.)
3. Authentication → URL configuration: set Site URL and add `https://<your-domain>/auth/callback` to redirect URLs.
4. Register on the site, then promote yourself in the SQL Editor:
   ```sql
   update profiles set role = 'admin' where id = (select id from auth.users where email = 'you@example.com');
   ```

## 6. Run locally

```bash
npm run dev          # http://localhost:3000 (vinext on Vite, runs in workerd like production)
npm test             # unit + database/RLS tests (Vitest + PGlite)
npm run lint         # ESLint (flat config)
npm run typecheck    # tsc --noEmit
npm run build && npm start   # production build + local Worker preview
npm run deploy       # build and deploy to Cloudflare Workers (needs `npx cf auth login` once)
# The old Next.js toolchain still works: npm run dev:next / build:next / start:next
npm run db:seed-sql  # regenerate supabase/seed.sql after editing src/lib/data/seed
```

## 7. Remaining tasks

**Data (most important — needs people, not code):**
- Verify every university against its official website; replace approximate coordinates with surveyed ones; add campus photos (Supabase Storage).
- Logos: 51 of 60 come from official websites (`public/logos/`, sources in `src/lib/data/seed/logos.ts`). Still missing: CamEd, NUBB (their sites block automated access), Limkokwing (timed out), IIC (logo too small), University of Cambodia (no usable image), RPITS Battambang (broken image), ITI and Preah Kossomak (no website), PSBU (added 2026-11-16, logo not yet fetched). Add these by hand from the official site or Facebook page.
- Re-open the fragile tuition sources in a browser before marking them verified: CamEd (search extracts; site returned 403), IIC and HRU (read from poster images), AEU (Khmer and English pages disagree), UHS (2023–24 is the latest notice). See `reports/Cambodia university tuition fees.md`.
- Confirm whether ITC's proposed 2026–27 USD fees and 4-year engineering degree were adopted; add RUPP/IFL/IISPP/RULE fees if they publish them (often only on Facebook/Telegram).
- Re-check all fees and deadlines every September–October, when institutions publish new intakes.
- Enter facilities and faculties only from official sources.
- Resolve the gaps listed in `research_notes/Cambodia university directory additions/open_checks.md`. These include Khmer names for CamTech, VANDA, CamEd, Limkokwing and USEA, coordinates for about 20 campuses, and NUBB's majors (its site blocks automated access).
- Decide on held candidates: Khemarak, Angkor Khemara, SETEC, University of Kratie, Kampong Chheuteal, RPITS Kampot and BBU Stung Treng.
- Add rankings only from named, published sources (with year and URL). Re-check uniRank and UNIRANKS each year (new editions annually) and THE/QS each October–November.
- Replace demo scholarships/news with real, sourced entries.
- Have a native Khmer editor review all Khmer UI text and content.

**Product / engineering:**
- Admin UI is English-only; image upload is URL-based (add a direct upload widget).
- Locale is cookie-based; add `/km` `/en` URL prefixes + `hreflang` if search-engine indexing of both languages matters.
- Password reset / magic-link flows; email notifications for deadlines (Supabase cron or Edge Function).
- `/api/assistant` limits use Cloudflare's rate-limit bindings (`cloudflare.config.ts`), which are approximate (counted per Cloudflare location). For strict limits, put the site on a custom domain and add a WAF rate-limiting rule, or use a shared store.
- Catalogue loading reads all public tables per request (cached 60 s); move filtering into SQL if the catalogue grows to thousands of rows.
- Commit a Playwright e2e suite to CI (flows were verified in Chrome during development but the script is not in the repo), plus Lighthouse/axe audits.

## 8. Deployment (Cloudflare Workers)

The site runs on Cloudflare Workers through [vinext](https://github.com/cloudflare/vinext) (Next.js API on Vite). Live: **https://nextstep-kh.pages.dev**

How the address works: `cloudflare-pages/` is a tiny Cloudflare Pages project (`nextstep-kh`) whose `_worker.js` forwards every request to the app Worker `nextstep-cambodia` through a service binding. The Worker's own `*.workers.dev` address is turned off (`workersDev: false`). The Pages project rarely needs redeploying; if it does, run `npx wrangler pages deploy --branch main` from inside `cloudflare-pages/` (Wrangler refuses to run in the project root because of vinext's `.cloudflare/` output).

1. `npx cf auth login` once, then `npm run deploy` (redeploys the app Worker, which is what you need after any code or data change). Deploys are manual (pushing to GitHub does not deploy) unless you connect the repo under Workers & Pages → nextstep-cambodia → Settings → Builds.
2. Worker name, assets and bindings live in `cloudflare.config.ts`; Vite setup in `vite.config.ts`. No response or data cache is configured, and images are served as-is.
3. `NEXT_PUBLIC_SITE_URL` is a public build-time value in `.env.production` (committed). Change it there if you add a custom domain, and add `https://<domain>/auth/callback` to Supabase Auth redirect URLs.
4. Secrets (`ANTHROPIC_API_KEY`, and the Supabase keys if accounts are turned on) go in Cloudflare: Workers & Pages → nextstep-cambodia → Settings → Variables and Secrets. Never commit them. `NEXT_PUBLIC_*` values are baked in at build time, so put the Supabase URL and anon key in `.env.production` and redeploy.
5. After content changes made outside the admin UI, cached catalogue data refreshes within 60 seconds; admin edits revalidate immediately.

Map tiles come from the public OpenStreetMap tile server, which is fine for low traffic; for production traffic use a tile provider that permits it (OSM tile usage policy).

---

## Data quality

* Prefer official university websites and Cambodian education authorities (MoEYS, ACC).
* Missing information is displayed as **Not available**, never estimated.
* A record can be marked **verified** only with a source URL; the verification date and the responsible editor are recorded automatically.
* **Demo** content is labelled everywhere it appears, including in assistant answers.
* Rankings: never invented; official, third-party and platform figures are always labelled separately.
