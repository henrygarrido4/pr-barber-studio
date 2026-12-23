# PR Barber Studio website (Astro)

The bilingual (EN + ES) marketing site for PR Barber Studio in Humble, TX, serving the Houston area.

## Stack decision

- **Astro 5, static output** (`dist/` is plain HTML, CSS and JavaScript). There is no server, database or CMS, so any free static host works.
  Recommended: **Cloudflare Pages** (free, global CDN, free SSL, simple custom-domain DNS). Netlify or GitHub Pages work the same way.
- **Images** — `astro:assets` serves responsive WebP images, with JPEG fallbacks for client photos. Each page gives its opening image `loading="eager"` and `fetchpriority="high"`. Photos farther down the page load lazily.
- **Fonts** — Inter variable for headings, body copy and controls, with italic Fraunces for emphasis. Both self-hosted WOFF2 files include Spanish. Pages preload the fonts used in their opening section.
- **Navigation** — A brief hover, keyboard focus or press can prefetch internal page HTML. Opening the mobile menu prepares its five main destinations. These requests skip external links, full-size photos, and connections reporting Save-Data or 3G or slower. Scripts run only on navigation.
- Home and Visit use a lazy-loaded, keyless Google Maps iframe for the shop’s existing pin. Directions use the matching Google Place ID and the full postal address. `npm run check` fails any other iframe. Booking, call and directions are plain `<a href>` links.

## Commands (run in `site/`)

| Command | What it does |
|---|---|
| `npm install` | Install dependencies (Node 20+). |
| `npm run dev` | Customer view at http://localhost:4321 and http://localhost:4321/es/ (also works from the repo root) |
| `PREVIEW_MODE=true npm run dev` | Local owner review with draft facts and notes |
| `npm run build` | Static build to `dist/` (preview mode by default; see below) |
| `npm run preview` | Serve the built `dist/` |
| `npm run check` | Checks all 26 pages for unique titles and descriptions, consistent search and social metadata, correct indexing rules, one H1, `lang`, self-canonical, reciprocal hreflang + x-default, language switch target, internal links/anchors, JSON-LD parses with no Review/AggregateRating, sized `og:image` with alt, own JS ≤60 KB, ≤2 font files, no iframes except the Maps embed, no tag `<script src>` in markup, no analytics config unless production with `gates.analyticsNotice` open, and in production no client photo (`adultPhotoConsent`) or minor's photo (`minorPhotoConsent`) while its gate is closed, nor any photo marked `consentPending`. Netlify runs it after every build, so a failure stops the deploy |
| `npm run typecheck` | `astro check`: TypeScript and Astro diagnostics |
| `npm test` | Unit tests for the analytics module (`tests/`, Node 22.18+) |
| `npm run tracking-check` | Chrome tests with local stand-ins for vendor scripts. Checks consent choices, withdrawal, hostname restrictions, allowed click parameters and same-tab navigation with slow, blocked or unresponsive tags. |
| `node scripts/fold-check.mjs` | Every page at 360×640: hero Book button above the fold; no horizontal scroll at 360 or 320 px |
| `node scripts/header-check.mjs` | Desktop header fits on one line in EN and ES at 1024/1280/1440 |
| `node scripts/behavior-check.mjs` | Checks menu focus, mobile page transitions, Back and language switching, visible focus, sticky-bar reveal (no Book on `/book/`), Book/Directions events, Call link visibility and keyboard scrolling in the fades strip in either build mode |
| `npm run screenshots [-- /path/ …]` | Full-page PNGs at 390 and 1440 px into `.screenshots/` (uses the system Chrome; set `CHROME_PATH` if it is not at `/Applications/Google Chrome.app`) |

## Customer preview, owner preview and production

Local development and Netlify deploy previews use the customer preview. It hides drafts, applies every production content and photo gate, and keeps indexing and analytics off. To reproduce a deploy preview in `site/`, run `PREVIEW_MODE=customer npm run build && PREVIEW_MODE=customer npm run check`.

The shop name, address, phone, hours, Instagram, SQUIRE links and publication gates live in **`src/config/site.ts`**. SQUIRE and in-shop prices are in `src/data/services.ts`. The canonical origin is in `src/config/origin.mjs`, visit details are in `src/data/visit.ts`, and photos and consent are in `src/data/photos.ts`. A fact marked `verified: false` is a **★ placeholder**.

- `npm run build` is a **preview** build (default, `PREVIEW_MODE` unset). Every page is `noindex`, `robots.txt` disallows all, the sitemap has no entries, ★ facts show a yellow ★ marker, and owner-pending slots show dashed "★ Owner input needed" notes. Use it for board/owner review.
- `PREVIEW_MODE=false SITE_URL=https://prbarberstudio.com npm run build` is a **production** build. It suppresses every unverified fact, owner note, unconsented photo and gated module (reviews band and `/reviews/` sitemap entry, pending appointment policies, dad + son steps, unverified phone and Call links). It also drops unverified prices from the page. Only published pages become indexable. Use the same environment variables for `npm run check` as for the build.

Production builds include privacy notices in English and Spanish. Keep pending appointment policies and reviews behind their gates until confirmed.

## SEO / analytics implementation

- `lang="en-US"` / `es-US`, self-canonical, reciprocal `hreflang` en-US / es-US / x-default (EN) on every pair, and a language switch that goes to the equivalent page (`src/data/routes.ts`).
- `/sitemap.xml` lists published canonical URLs only, with `xhtml:link` alternates. `/robots.txt` declares the sitemap in production.
- JSON-LD (`src/data/schema.ts`): HairSalon `#business` (home, visit), WebPage + BreadcrumbList, Service per menu item, an Offer only for approved prices with a verified booking page, and Person `#johnny` on About. Only the dedicated FAQ pages use FAQPage, with approved answers that match visible text. Both modes exclude unconfirmed facts from JSON-LD. **No Review / AggregateRating.**
- The shop interior is the default social preview, including on Home. The HTML supplies the image dimensions and matching alternative text for Open Graph and Twitter.
- Search Console verifies the URL prefix `https://prbarberstudio.com/` through the HTML tag in `Base.astro` on the production English homepage. Preserve that tag when editing the head.
- [Analytics and event definitions](../docs/auralink-adaptation.md#tracking)
  - [Netlify production](../netlify.toml) supplies `PUBLIC_GTM_ID`. The container manages both GA4 and Meta. Leave `PUBLIC_GA4_ID` empty. The build rejects simultaneous GTM and direct GA4 IDs. Clarity is disabled.
  - The [privacy notice](../docs/content/privacy-notice.md) appears in both languages. Production requires `gates.analyticsNotice`, a matching hostname and visitor opt-in. No tracking configuration ships on previews or 404 pages. Localhost exposes click events for diagnostics without loading tags.
  - Visitors can change analytics and marketing separately in the footer. Global Privacy Control blocks marketing. Each GTM trigger checks the hostname and requires `granted` for its category, `pr_analytics` for GA4 or `pr_marketing` for Meta.
  - GA4 counts `squire_booking_click` as the primary key event once per session with no monetary value. `click_to_call` and `directions_click` are standard events. The event-scoped dimensions are `cta_location` (including `map`), `site_language` (from the `language` data layer variable), `service_id` and `destination_host`. The last two apply only to booking clicks. The custom `page_path` parameter strips the query string and fragment.
  - Meta Pixel is configured for only `PageView` and `SquireBookingClick`. Automatic advanced matching and Conversions API are off. SQUIRE handles appointment confirmations separately. Booking clicks measure intent.
  - [Outbound click handling](../docs/auralink-adaptation.md#outbound-clicks-and-delivery-limits) waits up to one second for a permitted tag to process same-tab Book and Directions clicks. Modified clicks, middle-clicks and `tel:` links proceed immediately.
- Netlify and Cloudflare Pages read the built `_headers` file. The build adds a 30-second cache window for HTML so a link can reuse its prefetched page. Fingerprinted `/_astro/*` assets stay immutable for one year. `public/_headers` also sets `nosniff`, referrer policy, `X-Frame-Options` and a minimal Permissions-Policy. No CSP yet.

## Deploy on Netlify

The GitHub production branch `main` deploys to [prbarberstudio.com](https://prbarberstudio.com/). Netlify builds in `site/`, runs `npm run build && npm run check` and publishes `dist/`. Only the production context uses `PREVIEW_MODE=false` and the approved domain. The build checks the response headers, robots directives, sitemap and publication gates.

Namecheap BasicDNS manages the domain. The root ALIAS points to `apex-loadbalancer.netlify.com` and the `www` CNAME points to `prbarberstudios.netlify.app`. Netlify manages HTTPS and sends `www` traffic to the root domain. No email records are needed for hosting.

Use `npm run dev` to see the same content locally. Preview builds add an `X-Robots-Tag` header to every response, including photos. Keep the owner review build with draft notes local.

## Where things are

```
src/config/site.ts      ★ shared fact record (NAP, phone, hours, SQUIRE, domain, gates)
src/data/               routes (EN↔ES slugs), services/prices, photos/consent, schema builders
src/i18n/ui.ts          shared EN/ES strings
src/components/         Header (+menu sheet), Footer, StickyBar, BookBtn, PriceList, ServiceCard, Faq, …
src/views/              one view per page type, rendered with lang="en" | "es"
src/pages/              26 thin route files (EN slugs + /es/ mirrors), sitemap.xml, robots.txt, 404
src/styles/global.css   design tokens + components (docs/design/design-system.md)
src/assets/work/        owner photos (copies of docs/images/), see PROVENANCE.md
```
