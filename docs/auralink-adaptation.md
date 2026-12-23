# Engineering patterns adapted from Auralink Studio

Updated December 22, 2026. This is a supplement for the developer and board. It records which engineering patterns from the Auralink Studio site (`~/Developer/auralink-agency`, read only) were adopted here, how the shop measures booking interest, and how to check that setup. It changes no business fact, page, copy or design decision. Those stay in the [SEO plan](plans/seo-plan.md), the [website structure plan](plans/website-structure.md), the [site copy](content/site-copy.md) and [docs/design/](design/). Where this document and those disagree, they win, except for the corrections listed [below](#corrections-to-the-planning-docs).

Auralink's business identity, account IDs (GTM, GA4, Meta, Clarity, Calendly, Netlify Forms), privacy text and agency schema were not copied. Both sites run Astro (Auralink 7, this site 5.18), so nothing was migrated.

## Pattern comparison

| Pattern | Auralink source | Shop site before | Adaptation, or reason to skip | Status |
|---|---|---|---|---|
| One typed fact record | `src/data/site.ts` | `site/src/config/site.ts` with ★ facts and gates (more complete) | Kept. Analytics IDs and the `analyticsNotice` gate were added to it | Done |
| Shared layout and metadata | `src/layouts/BaseLayout.astro` | `site/src/layouts/Base.astro`: title, description, robots, canonical, hreflang, OG | Kept. Every page now sends `og:image` with width, height and alt, plus `twitter:image`. The default is the shop interior, which has no people in it, so no consent is needed. Home keeps its hero photo | Done |
| Generated link-preview card | `scripts/og-image/` | none | Skipped. It's a design decision, and real shop photos already work | Skipped |
| Structured data | `src/components/seo/*` (Organization, WebSite) | `site/src/data/schema.ts`: HairSalon, Service, Offer, Person, FAQPage, Breadcrumb | Kept as is. Auralink's agency and service-area schema doesn't fit a storefront barbershop | No change |
| Sitemap, robots and canonical host | `@astrojs/sitemap`, `public/robots.txt`, redirects in `netlify.toml` | Custom `sitemap.xml.ts` with hreflang alternates, and a `robots.txt.ts` that follows the build mode | Netlify redirects the old site and www to [prbarberstudio.com](https://prbarberstudio.com/). Search Console verifies the HTTPS URL prefix through the English homepage | Configured |
| Cache headers | `netlify.toml` `/_astro/*` immutable | none | `site/public/_headers`, which both Netlify and Cloudflare Pages read | Done |
| Security headers | none | none | New and minimal in `_headers`: `nosniff`, referrer policy, `X-Frame-Options`, a Permissions-Policy that leaves geolocation alone for the Maps embed. No CSP: inline scripts and styles would need hashes. HSTS is left to the host | Done (partial) |
| Analytics loader | Inline head script in `BaseLayout.astro` with GTM and Clarity | Direct GA4 script on every host | Production loads the shop’s GTM container after a visitor opts in. GA4 and Meta use separate permissions. Clarity is disabled | Implemented |
| Conversion signal | `src/lib/lead-tracking.ts` for forms and Calendly | Click events in `site.ts` | The shop counts clicks to SQUIRE as booking interest. SQUIRE handles confirmations separately | Implemented |
| Booking embed with confirmation | `src/lib/booking-embed.ts` (Calendly, origin-checked `postMessage`) | Plain SQUIRE links | Skipped. The shop books through SQUIRE links ([structure §7](plans/website-structure.md): no SQUIRE iframe), and SQUIRE posts no confirmation to this site | Not possible |
| Inquiry form | `src/lib/inquiry-form.ts`, `forms-netlify.mdc` | none | Skipped. The page plan has no form | N/A |
| Privacy policy and footer notice | `src/data/privacy.ts`, `PrivacyPolicy.astro` | none | A [shop-specific notice](content/privacy-notice.md) in both languages and a footer control for changing cookie choices | Implemented |
| Cursor rules | `.cursor/rules/*.mdc` | none (guidance in `CLAUDE.md`) | `.cursor/rules/project.mdc` points to `CLAUDE.md`, and `tracking.mdc` scopes the tracking rules. Auralink's Tailwind, Vue, Playwright, forms and content rules don't apply | Done |
| CI | `.github/workflows/quality.yml` | none | `.github/workflows/site-checks.yml` covers types, unit tests, three build modes, browser behavior and tracking checks using local stand-ins | Configured |
| Deploy gate | Netlify runs only the build | Netlify ran only `npm run build`, so the photo-consent checks never blocked a deploy | `netlify.toml` build command is now `npm run build && npm run check` | Done |
| Type check | `astro check` | none | `npm run typecheck` (`@astrojs/check` and `typescript` as dev dependencies). Seven JSDoc gaps in `astro.config.mjs` fixed | Done |
| Lint and format | ESLint, Prettier | none | Skipped. It would reformat the whole repo | Skipped |
| Browser tests and a11y | Playwright, axe suites | Puppeteer scripts (`fold`, `header`, `behavior`) | Kept Puppeteer. `behavior-check.mjs` now asserts in both build modes. Added `tracking-check.mjs` and `outbound-check.mjs`. Ran axe by hand ([results](#verification)) | Done |
| Performance budgets | Lighthouse + `lighthouse.budgets.json` | JS, font and image budgets in `check-build.mjs`, and [structure §7](plans/website-structure.md) | Skipped. Lighthouse is a heavy dependency. Field data after launch is the plan ([SEO plan §5](plans/seo-plan.md)) | Skipped |
| Fonts, images, reduced motion, skip link | Astro Font API, `astro:assets`, motion rules | Self-hosted Inter with 1 preload, AVIF/WebP `<Picture>`, `prefers-reduced-motion`, skip link | Kept. The shop's version already meets the requirement | No change |

## Tracking

### How it works

The [production settings](../netlify.toml) supply `PUBLIC_GTM_ID` for the shop’s web container. GA4 and the Meta Pixel run through GTM. Leave `PUBLIC_GA4_ID` empty to avoid loading GA4 twice. The build rejects both IDs together. Clarity is disabled.

The [privacy notice](content/privacy-notice.md) is available from every footer. The production site asks visitors to opt in to analytics and marketing separately. Cookie settings let them change their choices in either language. The site saves those choices in browser storage under `pr-consent-v1`. Global Privacy Control blocks marketing even after an earlier opt-in.

The [consent code](../site/src/scripts/consent.ts) starts the tracking listener only after a visitor allows at least one category. Earlier clicks stay unrecorded. The [loader](../site/src/scripts/analytics.ts) sets two data layer variables before GTM starts. Each GTM trigger checks the production hostname and its own permission, including the initialization triggers.

| Visitor choice | GA4 requires `pr_analytics` | Meta requires `pr_marketing` |
|---|---|---|
| No choice or both declined | Off | Off |
| Analytics only | `granted` | Off |
| Marketing only | Off | `granted` |
| Both allowed | `granted` | `granted` |

The hostname must match `^(www\.)?prbarberstudio\.com$`. The site omits tracking configuration from previews and 404 pages. Localhost provides a diagnostic data layer without external tags. The Google Maps embed loads independently of these tracking choices.

### Events

| Visitor action | GA4 | Meta |
|---|---|---|
| Opens a page | `page_view` | `PageView` |
| Opens SQUIRE | `squire_booking_click` | `SquireBookingClick` (custom) |
| Opens the phone dialer | `click_to_call` | — |
| Opens directions | `directions_click` | — |

**Report booking interest separately from confirmed appointments.** The primary GA4 key event is `squire_booking_click`, counted once per session with no assigned monetary value. Repeated clicks still contribute to the raw event count. Calls and directions are standard events. A dialer tap cannot establish a connected call.

The site has no inquiry form. SQUIRE sends this website no appointment confirmation. Use SQUIRE’s reports for completed bookings. No click triggers GA4 `generate_lead`, Meta `Lead` or Meta `Schedule`. The Meta setup uses only the browser pixel, with automatic advanced matching and Conversions API off.

For the three GA4 click events, `page_path` excludes the query string and fragment. Use these four event-scoped custom dimensions in reports.

| Dimension | Values |
|---|---|
| `cta_location` | `header`, `hero`, `service`, `footer`, `booking_page`, `sticky` or `map`. Invalid values become `unknown`. |
| `site_language` | Page language, `en` or `es`. GTM reads the site's `language` data layer variable and sends it under this name so GA4 retains the browser language. |
| `service_id` | Booking links only. A service identifier or `general` |
| `destination_host` | Booking links only. The booking URL’s hostname |

Keep campaign parameters on the incoming link, such as `utm_source=google&utm_medium=organic&utm_campaign=gbp` for the Google Business Profile. Use clean URLs for canonicals, the sitemap and outgoing SQUIRE links.

### Outbound clicks and delivery limits

After opt-in, the loader starts on interaction or a short timer. On a same-tab Book or Directions click with tracking enabled for that action, it starts immediately. Navigation waits for tag processing for at most one second and continues immediately on script failure. A second tap during that wait does not send a duplicate. Modified clicks, middle-clicks and phone links retain normal browser behavior.

The callback confirms local tag processing. An extension, a slow connection or closing a tab may prevent delivery. The [outbound check](../site/scripts/outbound-check.mjs) exercises these paths with test scripts and local navigation.

### Search Console

Search Console uses the verified [PR Barber Studio](https://prbarberstudio.com/) URL-prefix property (`https://prbarberstudio.com/`). Keep the `google-site-verification` meta tag on the production English homepage in [Base.astro](../site/src/layouts/Base.astro). Verification works independently of visitor cookie choices. Use the [production sitemap](https://prbarberstudio.com/sitemap.xml) in the Sitemaps report and URL Inspection to check indexing.

### Checking production

1. In an undecided or declined browser session, verify that no tracking tags load. Check a Netlify preview and a 404 page as well.
2. With analytics only, use Tag Assistant and GA4 DebugView to check one page view, each type of click, the page language and the relevant dimensions. Test directions from the map section. Stop at SQUIRE without booking an appointment.
3. With marketing only, use Meta Test Events to check a page view and a booking click. Verify that GA4 stays off. Repeat with Global Privacy Control and check that Meta stays off.
4. With both choices enabled, confirm both sets of events. Withdraw consent in the footer and confirm the next page load sends no tracking events.

Local tests use stand-ins for external tags. Verify delivery in the respective accounts after a container change.

## Corrections to the planning docs

- The site adds `sticky` and `map` to the [SEO plan’s](plans/seo-plan.md#instrumentation-contract) original `cta_location` values.
- The [website structure plan](plans/website-structure.md) predates the current visitor choices and the decision to leave Clarity off.
- Netlify uses Node 22 as specified in [netlify.toml](../netlify.toml).

## Verification

These historical results cover the December 1, 2026 build, before the new consent flow and privacy pages. See [the site README](../site/README.md) for current checks.

- `npm run typecheck`: 0 errors.
- `npm test`: 8 passing.
- Preview and production `npm run build && npm run check`: all pass.
- `npm run tracking-check` on the repo build passes.
- `npm run tracking-check` on a scratch copy built with the gate open and test IDs (GTM + Clarity, test hostname) also passes. That copy was outside the repo, and every tag request was answered locally.
- Production builds behave as designed in two edge cases. With IDs set but the gate closed, no ID reaches `dist/`. With both GTM and GA4 set, the build stops.
- Production pages compared with the pre-change build: the page bodies are identical, and titles, canonicals, hreflang and robots are unchanged. The only head changes are the new image tags. `og:image` and `twitter:image` appear on the 24 pages that had none, and width, height and alt appear on all 25.
- `fold-check` and `header-check` pass. `behavior-check` passes on the preview build, with menu focus and Esc, the sticky bar, and one event per CTA. It can't run on production, because the unverified phone hides the Call link that the script clicks. That's a limit of the script, not something this change introduced.
- axe-core (WCAG 2.0–2.2 A/AA) was run at 390 and 1440 px with reduced motion, on 11 pages in both builds. Without reduced motion, sections that were still fading in produced false contrast failures. Three findings remain, all pre-existing:
  - **Production.** The horizontally scrolling style strip on the fades pages (`.fades-styles`) can't receive keyboard focus (`scrollable-region-focusable`). It was found on `/es/servicios/degradados/`; the EN page renders the same view.
  - **Preview only.** Owner-input notes fail contrast.
  - **Preview only.** The review carousel track fails the `list` rule. It's gated out of production.

These are local, lab results. They don't show that any external account receives data.
