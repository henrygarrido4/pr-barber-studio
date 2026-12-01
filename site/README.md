# P.R. Barber Studio website (Astro)

The bilingual (EN + ES) marketing site for P.R. Barber Studio, Humble TX.

## Stack decision

- **Astro 5, static output** (`dist/` is plain HTML/CSS/~1 KB JS). There is no server, database or CMS, so any free static host works.
  Recommended: **Cloudflare Pages** (free, global CDN, free SSL, simple custom-domain DNS). Netlify or GitHub Pages work the same way.
- **Images:** `astro:assets` `<Picture>` → AVIF + WebP at 360/600/900/1200 w with `sizes`. The home hero is eager and `fetchpriority="high"`, and every other image is lazy.
- **Fonts:** Inter variable, self-hosted from `@fontsource-variable/inter`, latin subset only, which covers Spanish (1 preloaded WOFF2 file).
- **One third-party embed:** the Home and Visit map is a lazy-loaded, keyless Google Maps iframe of the street address (`MapEmbed.astro`, board 2026-11-30). `npm run check` fails any other iframe. No SQUIRE widget. Booking, call and directions are plain `<a href>` links.

## Commands (run in `site/`)

| Command | What it does |
|---|---|
| `npm install` | Install dependencies (Node 20+). |
| `npm run dev` | Dev server at http://localhost:4321 |
| `npm run build` | Static build to `dist/` (preview mode by default; see below) |
| `npm run preview` | Serve the built `dist/` |
| `npm run check` | Post-build checks: 24 pages, one H1, `lang`, self-canonical, reciprocal hreflang + x-default, language switch target, internal links/anchors, JSON-LD parses with no Review/AggregateRating, own JS ≤60 KB, ≤2 font files, no iframes except the Maps embed, and in production no client photo (`adultPhotoConsent`) or minor's photo (`minorPhotoConsent`) while its gate is closed |
| `node scripts/fold-check.mjs` | Every page at 360×640: hero Book button above the fold; no horizontal scroll at 360 or 320 px |
| `node scripts/header-check.mjs` | Desktop header fits on one line in EN and ES at 1024/1280/1440 |
| `node scripts/behavior-check.mjs` | Menu focus/Esc, sticky-bar reveal, GA4 dataLayer events |
| `npm run screenshots [-- /path/ …]` | Full-page PNGs at 390 and 1440 px into `.screenshots/` (uses the system Chrome; set `CHROME_PATH` if it is not at `/Applications/Google Chrome.app`) |

## Preview vs production builds

All business facts live in **`src/config/site.ts`**: NAP, phone, hours, SQUIRE links, domain and publication gates. Prices are in `src/data/services.ts`, and photos and consent are in `src/data/photos.ts`. A fact marked `verified: false` is a **★ placeholder**.

- `npm run build` is a **preview** build (default, `PREVIEW_MODE` unset). Every page is `noindex`, `robots.txt` disallows all, ★ facts show a yellow ★ marker, and owner-pending slots show dashed "★ Owner input needed" notes. Use it for board/owner review.
- `PREVIEW_MODE=false SITE_URL=https://www.<domain> npm run build` is a **production** build. It suppresses every unverified fact, owner note, unconsented photo and gated module (reviews band and `/reviews/` sitemap entry, policies, dad + son steps, unverified phone and Call links). It also drops unverified prices from the page and the JSON-LD. Pages become indexable.

**Never deploy production until** the owner has confirmed the facts in `site.ts`, the prices in `services.ts`, photo consent, and the domain.

## SEO / analytics implementation

- `lang="en-US"` / `es-US`, self-canonical, reciprocal `hreflang` en-US / es-US / x-default (EN) on every pair, and a language switch that goes to the equivalent page (`src/data/routes.ts`).
- `/sitemap.xml` lists published canonical URLs only, with `xhtml:link` alternates. `/robots.txt` declares the sitemap in production.
- JSON-LD (`src/data/schema.ts`): HairSalon `#business` (home, visit), WebPage + BreadcrumbList, Service + Offer per menu item (services and service pages; fades reference the Hair Cut service), Person `#johnny` (about), and FAQPage built only from approved (non-★) visible answers. **No Review / AggregateRating.**
- GA4 hooks via data attributes, handled in `src/scripts/site.ts`:
  - `data-event="squire_booking_click"` with `data-cta-location` (header | hero | service | footer | booking_page | sticky) and `data-service-id`
  - `data-event="click_to_call"` and `data-event="directions_click"` with `data-cta-location`
  - Params sent: `page_path`, `language`, `cta_location`, `service_id`, `destination_host`. No PII.
  - Events go to `gtag()` if `PUBLIC_GA4_ID` is set at build time (gtag.js loads after page load). Otherwise they are pushed to `window.dataLayer`.

## Deploy (Cloudflare Pages)

1. Connect the repo and set **root directory** `site`, **build command** `npm run build`, **output** `dist`.
2. Env vars: `PREVIEW_MODE=false`, `SITE_URL=https://www.<domain>`, `PUBLIC_GA4_ID=G-…` (when Marketing supplies it), `NODE_VERSION=20`.
3. Add the custom domain in Pages → DNS (CNAME to the Pages project). SSL is automatic. Pick one hostname (www or apex) and 301 the other to it.
4. After the first deploy: submit `/sitemap.xml` in Search Console and spot-check the canonical/hreflang tags.

Keep a separate preview deployment (the default `PREVIEW_MODE`) for owner review. It is noindex.

**Netlify** reads `netlify.toml` at the repo root (base `site`, publish `dist`), which deploys that preview build. It also sends `X-Robots-Tag: noindex, nofollow, noimageindex` on every file, because the preview's photos aren't covered by the pages' noindex meta. For production, set the same env vars above in Site configuration → Environment variables and remove that `[[headers]]` block in the same change.

## Where things are

```
src/config/site.ts      ★ shared fact record (NAP, phone, hours, SQUIRE, domain, gates)
src/data/               routes (EN↔ES slugs), services/prices, photos/consent, schema builders
src/i18n/ui.ts          shared EN/ES strings
src/components/         Header (+menu sheet), Footer, StickyBar, BookBtn, PriceList, ServiceCard, Faq, …
src/views/              one view per page type, rendered with lang="en" | "es"
src/pages/              24 thin route files (EN slugs + /es/ mirrors), sitemap.xml, robots.txt, 404
src/styles/global.css   design tokens + components (docs/design/design-system.md, v3 "Hairline")
src/assets/work/        owner photos (copies of docs/images/), see PROVENANCE.md
```
