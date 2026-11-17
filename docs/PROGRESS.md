# Progress

| Phase | What | Status | Tag |
|---|---|---|---|
| 1 | Setup: Next.js 16 + Payload (website template) + PostgreSQL, en/bn localization, Header + Footer from the design | Done | `phase-1` |
| 2 | Property Categories + Property Types (templates) with section blocks | Done | `phase-2` |
| 3 | Properties collection + Property Section (plot grid) builder | Not started | |
| 3b | Front end: single property page sections before "Master plan" | Not started | |
| 4 | Section overrides, resolver, demo seed, admin guide | Not started | |

## Phase 1 — Setup

**Versions:** Next.js 16.4.6, Payload 3.94.0, React 19.2.9, `@payloadcms/db-postgres` 3.94.0. Node 24.22.3.

**Built**
- Payload **website** template scaffolded into the project root (Pages, Posts, Media, Categories, Users, Header/Footer globals, SEO / search / redirects / form-builder / nested-docs plugins, live preview, template seed button). Nothing removed.
- Localization in `src/payload.config.ts`: `en` (default), `bn`, fallback on. Link labels (`src/fields/link.ts`) are now localized.
- **Header** global (Admin → Globals → Header) split into tabs: Top bar (offer + contact), Navigation (menu items; one item can open the Projects dropdown), Projects dropdown (heading + project cards), Button. Defaults match the design.
- **Footer** global (Admin → Globals → Footer): Newsletter band, About & links (text, social links, link columns), Head office, Bottom bar (copyright, big word, bottom links).
- Front-end Header and Footer rebuilt from the design (`src/Header/*`, `src/Footer/Component.tsx`, `src/components/GoldeneyeLogo`), with a mobile full-screen menu.
- Design tokens + brand fonts (`src/app/(frontend)/globals.css`, `src/app/(frontend)/layout.tsx`).
- ESLint config fixed for `eslint-config-next` 16 (the template's version crashed). Two new React Compiler rules set to "warn" because some template files break them.

**Assumptions / notes**
- The template uses `DATABASE_URL` (not `DATABASE_URI`), so we keep that name.
- The language switch in the top bar shows EN / বাংলা, but বাংলা is disabled until the Bangla front end is built.
- Newsletter form and the wishlist (heart icon in the design) are not built yet.
- The template's search icon was removed from the header (the `/search` page still exists). The template's light/dark theme switch moved to the footer bottom bar.
- Template collections (Pages, Posts, Media alt text) are left as the template made them (not localized), except link labels.

## Phase 2 — Property Categories and Property Types

**Built**
- Admin sidebar group **Properties** with **Property Types** and **Property Categories** (Properties comes in Phase 3).
- **Property Categories** (`src/collections/PropertyCategories.ts`): base type (land / flat / hotel), title, chip label, status (Available / Reserved / Sold as coloured buttons), size (sq ft), facing, price (৳). Road (ft) and Corner premium only show for Land, and are cleared on save for other base types. List columns: title, base type, size, price, status.
- **Property Types** = page templates (`src/collections/PropertyTypes.ts`): title, base type, slug (sidebar, auto from title), and **Page sections** (blocks). A new template starts with all 11 sections in the design order. Drag to reorder, untick "Show this section" to hide one (the row then shows a "Hidden" tag). Duplicate is on; the copy gets a new unique slug.
- **11 section blocks** in `src/blocks/property/` (reusable for a future Pages collection): Master plan, Plot layouts, Gallery, Construction progress, Location and neighbourhood, Paperwork and legal, Payment plans, Why buy, Hold a plot form, FAQ, Related projects. All text is localized. Defaults from the Green Valley design (headings; paperwork list, payment plans, reasons, trust numbers, FAQ).
- Shared lists in `src/lib/property/constants.ts` (base types, plot statuses) for the builder and front end.
- Admin components: `ButtonGroupField` (button-style radio), `SectionRowLabel` (block row title).
- `src/utilities/slugify.ts`: clean slugs ("Land – Premium" → `land-premium`).

**Checked** (with a temporary script against the database, then deleted): Land keeps road + corner, Flat clears them; status defaults to Available; en / bn titles with fallback; template gets 11 enabled sections with FAQ defaults; reorder + hide saves; duplicate makes a new slug and keeps the order.
Not checked by Claude: the admin screens themselves (no admin user existed yet).

**Assumptions / notes**
- Category size is in sq ft; price in Taka (plain numbers).
- A few extra helpful fields beyond the brief: hotspot marker letter, brochure button text, gallery video title/text/cover, location "Get directions" link, paperwork document file + eyebrow, payment-plan label/highlight + note, why-buy trust numbers, hold-plot button text.
- Construction progress and Related projects use short database table names (`progress`, `related`) because of Postgres' 63-character name limit.
