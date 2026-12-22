# GCL Property — website

Brand: **GCL Property** (rebranded from "Goldeneye Developers Limited" in Phase 10; `scripts/rebrand-gcl.ts`). "Goldeneye" stays only as the internal code name (`ge-` classes, `// Goldeneye:` markers, folder). Logo: "Goldeneye Consortium LTD." (red + gold, Dec 2026) in `src/components/GoldeneyeLogo` (`GclMark`); texts still say "GCL Property".

Next.js 16 + Payload CMS 3 + PostgreSQL (Neon). Real estate, Dhaka. Built from the Payload **website** template.

## Rules
- Work in phases (see `docs/PROGRESS.md`). After each phase: stop, commit, tag `phase-N`, wait for "go on".
- Report in short, easy English: what was built, where to click in the admin, what was assumed. The owner is a WordPress developer.
- **Keep everything from the default template** (Pages, Posts, Media, Categories, Users, Header/Footer, plugins, folder layout). Only ADD. Mark Goldeneye changes inside template files with a `// Goldeneye:` comment.
- **No extra packages** without asking. Allowed: `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities` (Phase 3 builder), `@payloadcms/storage-vercel-blob` (Vercel deploy; Media in Blob when `BLOB_READ_WRITE_TOKEN` is set, `npm run media:to-blob`). Hosted on Vercel; see docs/PROGRESS.md "Deploy".
- Single website. No multi-site, no `SITE_ID`.
- Localization: `en` (default) and `bn`, fallback to `en`. All human-readable text fields `localized: true`. Numbers, images, status and codes are not localized.
- TypeScript. After changing collections/fields/admin components run `npm run generate:types` and `npm run generate:importmap`; `npm run build` must pass, `npm run lint` must have no errors.
- Windows, npm. Node `^22.23.5 || ^24.22.3` (Payload requirement).
- `project-sources/` = design files and prompts. Git-ignored. Read only for ideas, never commit.
- Git: commit + tag each phase on `main`. **Never push unless the owner asks.** Never commit `.env`.
- Env var names come from the template: `DATABASE_URL`, `PAYLOAD_SECRET`, `NEXT_PUBLIC_SERVER_URL`, `CRON_SECRET`, `PREVIEW_SECRET`.

## Scope decisions (owner)
- Front end built so far: Header + Footer (Phase 1), the complete single property page `/projects/<slug>` (Phases 3b + 5) with the enquiry / hold / brochure forms (Form Builder → Form Submissions), and the All properties page `/projects` (Phase 7, texts in global `properties-page`, data in `src/lib/property/listingData.ts`). Phase 8: reusable page blocks (slugs `ge…`, config `src/blocks/page`, front `src/components/pageBlocks`, rendered full width by `RenderBlocks`) and demo pages /about + /contact. Phase 9: Home page (Page slug `home`) from home blocks in `src/blocks/page/home.ts` + `src/components/pageBlocks/home`; forms rendered by `src/components/pageBlocks/LeadForm.tsx`. Home search: Location, Project, Budget only (no size, no category tabs). Phase 11: pages /book-a-visit, /emi-calculator, /buyers-guide, /after-sales, /homeowner-stories, /privacy-policy, /terms (seed `scripts/seed-more.ts`; `geText` rich-text block). Seed creates pages only once. Phase 13: property section **Virtual tour** (`virtualTour`, front `VirtualTourSection`, demo Matterport links in `scripts/seed-data.ts`), sticky enquiry card, `npm run user:password`. Scripts that save with `disableRevalidate` leave the site's cached Header/Footer stale until the cache is cleared or the global is saved in the admin. Bangla front end not built yet.
- Interactive property sections are client components: pass `baseType`, never the labels object (it contains functions).
- Admin look: light theme in `src/app/(payload)/goldeneye-admin.scss`; custom sidebar `src/components/admin/Nav` (menu groups are defined there — add new collections to it); custom dashboard view `src/components/admin/Dashboard`.
- Schema changes in dev: never drop and add a column/table in the same push (drizzle asks an interactive question and the dev server hangs). Add new fields; hide old ones (e.g. Gallery `category`).
- Demo data: `npm run seed` (marked "Demo content"; `-- --properties=N` generated properties via `scripts/seed-extra.ts`, default 9); remove with `npm run seed:remove` (`-- --all`, `-- --dry-run`). Never touch the owner's own documents; prefix temporary test data with TEST and delete it.
- Page sections: `resolveSections()` in `src/lib/resolveSections.ts`; plot grid logic in `src/lib/property/section.ts`.
- Block `dbName` must include the parent table (e.g. ``dbName: ({ tableName }) => `${tableName}_blocks_progress` ``) because blocks are shared between collections.
- "Status" = plot status on Property Categories / builder boxes (Available / Reserved / Sold). Properties also have **Project status** (Ready / Under construction / Upcoming) for **Flats only**, besides Draft / Published. Hidden `baseType` + `handoverYear` on Properties are set by `syncDerivedFields`.
- Listing page: no sort, map, save search, wishlist, compare, quick view, slider, RAJUK / facing / project / area / amenities filters (owner removed them). Bedrooms + Status filters only for Flat.
- Property "Plot Sizes" is a localized text field. Builder override title is stored as `{ en, bn }`.

## Design
- Tokens live in `src/app/(frontend)/globals.css` (`--color-ge-*`, classes `ge-disp`, `ge-btn`, `ge-wrap`, …).
- Colours: red + gold + dark brown on white / blush. `--color-ge-red` = main buttons. Token names are old (`--color-ge-ink` / `--color-ge-navy` = dark brown, `--color-ge-gold-ink` = deep red text).
- Two home designs, chosen per page (Pages → sidebar "Home page design"): `/` = Logo window, `/home-2` = Red skyline. Code `src/components/pageBlocks/homeDesigns`, styles `src/app/(frontend)/home-designs.css`, content script `npm run home:designs`. Same blocks as other pages; footer / top bar change by CSS `body:has(.hd-b)`.
- Fonts: Poppins (display), Archivo wide (Red skyline only), Instrument Sans (body), Hind Siliguri (Bangla) via `next/font/google`.
