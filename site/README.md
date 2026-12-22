# PR Barber Studio website (Astro)

The bilingual (EN + ES) marketing site for PR Barber Studio, Houston, TX.

## Stack decision

- **Astro 5, static output** (`dist/` is plain HTML/CSS/~1 KB JS). There is no server, database or CMS, so any free static host works.
  Recommended: **Cloudflare Pages** (free, global CDN, free SSL, simple custom-domain DNS). Netlify or GitHub Pages work the same way.
- **Images** — `astro:assets` serves responsive images in AVIF and WebP. Each page gives its opening image `loading="eager"` and `fetchpriority="high"`. Photos farther down the page load lazily.
- **Fonts:** Inter variable, self-hosted from `@fontsource-variable/inter`, latin subset only, which covers Spanish (1 preloaded WOFF2 file).
- **One third-party embed:** the Home and Visit map is a lazy-loaded, keyless Google Maps iframe of the street address (`MapEmbed.astro`, board 2026-11-30). `npm run check` fails any other iframe. No SQUIRE widget. Booking, call and directions are plain `<a href>` links.

## Commands (run in `site/`)

| Command | What it does |
|---|---|
| `npm install` | Install dependencies (Node 20+). |
| `npm run dev` | Customer view at http://localhost:4321 and http://localhost:4321/es/ (also works from the repo root) |
| `PREVIEW_MODE=true npm run dev` | Local owner review with draft facts and notes |
| `npm run build` | Static build to `dist/` (preview mode by default; see below) |
| `npm run preview` | Serve the built `dist/` |
| `npm run check` | Checks all 24 pages for unique titles and descriptions, consistent search and social metadata, correct indexing rules, one H1, `lang`, self-canonical, reciprocal hreflang + x-default, language switch target, internal links/anchors, JSON-LD parses with no Review/AggregateRating, sized `og:image` with alt, own JS ≤60 KB, ≤2 font files, no iframes except the Maps embed, no tag `<script src>` in markup, no analytics config unless production with `gates.analyticsNotice` open, and in production no client photo (`adultPhotoConsent`) or minor's photo (`minorPhotoConsent`) while its gate is closed, nor any photo marked `consentPending`. Netlify runs it after every build, so a failure stops the deploy |
| `npm run typecheck` | `astro check`: TypeScript and Astro diagnostics |
| `npm test` | Unit tests for the analytics module (`tests/`, Node 22.18+) |
| `npm run tracking-check` | Built site in Chrome with every request answered locally. Tags: none without config or off the production host; GTM *or* gtag.js plus Clarity once each; one event per CTA activation with only the allowed parameters. Outbound clicks (`scripts/outbound-check.mjs`, real navigation): a fast Book tap waits for a late tag to process the event before leaving, leaves at once when the tag is blocked and after 1 s when it hangs, and Cmd/Ctrl- or middle-click still open a new tab |
| `node scripts/fold-check.mjs` | Every page at 360×640: hero Book button above the fold; no horizontal scroll at 360 or 320 px |
| `node scripts/header-check.mjs` | Desktop header fits on one line in EN and ES at 1024/1280/1440 |
| `node scripts/behavior-check.mjs` | Either build mode: menu focus trap/Esc/focus return, visible focus, sticky-bar reveal (no Book on `/book/`), Book/Directions events, Call links present only where the phone may show, fades strip keyboard scrolling |
| `npm run screenshots [-- /path/ …]` | Full-page PNGs at 390 and 1440 px into `.screenshots/` (uses the system Chrome; set `CHROME_PATH` if it is not at `/Applications/Google Chrome.app`) |

## Customer preview, owner preview and production

Local development and Netlify use the customer preview. It hides drafts, applies every production content and photo gate, and keeps indexing and analytics off. To reproduce the Netlify build in `site/`, run `PREVIEW_MODE=customer npm run build && PREVIEW_MODE=customer npm run check`.

The shop name, address, phone, hours, Instagram, SQUIRE links and publication gates live in **`src/config/site.ts`**. SQUIRE and in-shop prices are in `src/data/services.ts`. The canonical origin is in `src/config/origin.mjs`, visit details are in `src/data/visit.ts`, and photos and consent are in `src/data/photos.ts`. A fact marked `verified: false` is a **★ placeholder**.

- `npm run build` is a **preview** build (default, `PREVIEW_MODE` unset). Every page is `noindex`, `robots.txt` disallows all, the sitemap has no entries, ★ facts show a yellow ★ marker, and owner-pending slots show dashed "★ Owner input needed" notes. Use it for board/owner review.
- `PREVIEW_MODE=false SITE_URL=https://www.<domain> npm run build` is a **production** build. It suppresses every unverified fact, owner note, unconsented photo and gated module (reviews band and `/reviews/` sitemap entry, policies, dad + son steps, unverified phone and Call links). It also drops unverified prices from the page. Only published pages become indexable. Use the same environment variables for `npm run check` as for the build.

**Never deploy production until** the owner has confirmed the facts in `site.ts`, the prices in `services.ts`, photo consent, and the domain.

## SEO / analytics implementation

- `lang="en-US"` / `es-US`, self-canonical, reciprocal `hreflang` en-US / es-US / x-default (EN) on every pair, and a language switch that goes to the equivalent page (`src/data/routes.ts`).
- `/sitemap.xml` lists published canonical URLs only, with `xhtml:link` alternates. `/robots.txt` declares the sitemap in production.
- JSON-LD (`src/data/schema.ts`): HairSalon `#business` (home, visit), WebPage + BreadcrumbList, Service per menu item, an Offer only for approved prices with a verified booking page, and Person `#johnny` on About. Only the dedicated FAQ pages use FAQPage, with approved answers that match visible text. Both modes exclude unconfirmed facts from JSON-LD. **No Review / AggregateRating.**
- The shop interior is the default social preview, including on Home. The HTML supplies the image dimensions and matching alternative text for Open Graph and Twitter.
- Analytics (`src/scripts/analytics.ts`; event table and account setup in [docs/auralink-adaptation.md](../docs/auralink-adaptation.md#tracking)):
  - CTA links carry `data-event` (`squire_booking_click`, `click_to_call`, `directions_click`), `data-cta-location` (header | hero | service | footer | booking_page | sticky) and, for booking, `data-service-id`. One event per click, keyboard Enter or middle-click. Params: `page_path` (no query string), `language`, `cta_location`, `service_id`, `destination_host`. No PII. A booking click is not a completed booking: SQUIRE sends this site no confirmation.
  - IDs come from `PUBLIC_GTM_ID` **or** `PUBLIC_GA4_ID` (the build fails if both are set), plus optional `PUBLIC_CLARITY_ID` ([.env.example](.env.example)). All are public values; the site has no server secrets.
  - Tags load only when the build is production, `gates.analyticsNotice` is open (owner approval of the [privacy notice](../docs/content/privacy-notice.md), published; not visitor consent), and the page is on `SITE_URL`'s hostname with or without www. They load at the first interaction or 1.5 s after `load`. Otherwise nothing loads and events go to `window.dataLayer` only.
  - A plain click or Enter on a Book or Directions link (same tab, another site) waits for GTM/gtag to confirm the event, at most 1 s (`NAV_WAIT_MS`), and leaves at once if the tag script fails. Modified clicks, middle-clicks and `tel:` are never held. Delivery limits: [adaptation doc §Tracking](../docs/auralink-adaptation.md#outbound-clicks-and-delivery-limits).
- Response headers (`public/_headers`, read by Netlify and Cloudflare Pages): `nosniff`, referrer policy, `X-Frame-Options`, a minimal Permissions-Policy, and a one-year immutable cache for `/_astro/*`. No CSP yet.

## Deploy (Cloudflare Pages)

1. Connect the repo and set **root directory** `site`, **build command** `npm run build && npm run check`, **output** `dist`.
2. Env vars: `PREVIEW_MODE=false`, `SITE_URL=https://www.<domain>`, `NODE_VERSION=22`, and the shop's own analytics IDs when they exist (`PUBLIC_GTM_ID` or `PUBLIC_GA4_ID`, `PUBLIC_CLARITY_ID`). Tags stay off until `gates.analyticsNotice` is opened.
3. Add the custom domain in Pages → DNS (CNAME to the Pages project). SSL is automatic. Pick one hostname (www or apex) and 301 the other to it.
4. After the first deploy: submit `/sitemap.xml` in Search Console and spot-check the canonical/hreflang tags.

Keep a separate preview deployment (the default `PREVIEW_MODE`) for owner review. It is noindex.

**Netlify** reads `netlify.toml` at the repo root (base `site`, build `npm run build && npm run check`, publish `dist`). It sets `PREVIEW_MODE=customer` and sends `X-Robots-Tag: noindex, nofollow, noimageindex` on every file, including photos. At launch, change the mode in that file to `false`, set the approved domain and remove the `[[headers]]` block in the same change.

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
