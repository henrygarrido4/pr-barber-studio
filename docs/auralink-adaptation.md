# Engineering patterns adapted from Auralink Studio

December 1, 2026. This is a supplement for the developer and board. It records which engineering patterns from the Auralink Studio site (`~/Developer/auralink-agency`, read only) were adopted here, how the shop's analytics works, and what the shop still has to set up. It changes no business fact, page, copy or design decision. Those stay in the [SEO plan](plans/seo-plan.md), the [website structure plan](plans/website-structure.md), the [site copy](content/site-copy.md) and [docs/design/](design/). Where this document and those disagree, they win, except for the corrections listed [below](#corrections-to-the-planning-docs).

Auralink's business identity, account IDs (GTM, GA4, Meta, Clarity, Calendly, Netlify Forms), privacy text and agency schema were not copied. Both sites run Astro (Auralink 7, this site 5.18), so nothing was migrated.

## Pattern comparison

| Pattern | Auralink source | Shop site before | Adaptation, or reason to skip | Status |
|---|---|---|---|---|
| One typed fact record | `src/data/site.ts` | `site/src/config/site.ts` with ★ facts and gates (more complete) | Kept. Analytics IDs and the `analyticsNotice` gate were added to it | Done |
| Shared layout and metadata | `src/layouts/BaseLayout.astro` | `site/src/layouts/Base.astro`: title, description, robots, canonical, hreflang, OG | Kept. Every page now sends `og:image` with width, height and alt, plus `twitter:image`. The default is the shop interior, which has no people in it, so no consent is needed. Home keeps its hero photo | Done |
| Generated link-preview card | `scripts/og-image/` | none | Skipped. It's a design decision, and real shop photos already work | Skipped |
| Structured data | `src/components/seo/*` (Organization, WebSite) | `site/src/data/schema.ts`: HairSalon, Service, Offer, Person, FAQPage, Breadcrumb | Kept as is. Auralink's agency and service-area schema doesn't fit a storefront barbershop | No change |
| Sitemap, robots and canonical host | `@astrojs/sitemap`, `public/robots.txt`, redirects in `netlify.toml` | Custom `sitemap.xml.ts` with hreflang alternates, and a `robots.txt.ts` that follows the build mode | Kept. The `netlify.app` → domain and www/apex 301s wait for the owner to choose a domain | Deferred: domain |
| Cache headers | `netlify.toml` `/_astro/*` immutable | none | `site/public/_headers`, which both Netlify and Cloudflare Pages read | Done |
| Security headers | none | none | New and minimal in `_headers`: `nosniff`, referrer policy, `X-Frame-Options`, a Permissions-Policy that leaves geolocation alone for the Maps embed. No CSP: inline scripts and styles would need hashes. HSTS is left to the host | Done (partial) |
| Analytics loader | Inline head script in `BaseLayout.astro`: GTM after interaction or 3 s, Clarity only on the production host | Inline gtag.js 1.5 s after load, in **every build and on every host** | `site/src/scripts/analytics.ts`. GTM **or** gtag.js, plus Clarity, load at the first interaction or 1.5 s after load. They need a production build, the notice gate and the production hostname. IDs come from env vars | Done locally |
| Conversion signal | `src/lib/lead-tracking.ts` (`generate_lead` from the form and Calendly) | Click events in `site.ts` | The same idea applied to the shop's CTAs: allowlisted events and parameters, a once-per-page listener, GTM key resets, and a Clarity event for booking clicks. No lead event, because there's no form and no booking confirmation | Done locally |
| Booking embed with confirmation | `src/lib/booking-embed.ts` (Calendly, origin-checked `postMessage`) | Plain SQUIRE links | Skipped. The shop books through SQUIRE links ([structure §7](plans/website-structure.md): no SQUIRE iframe), and SQUIRE posts no confirmation to this site | Not possible |
| Inquiry form | `src/lib/inquiry-form.ts`, `forms-netlify.mdc` | none | Skipped. The page plan has no form | N/A |
| Privacy policy and footer notice | `src/data/privacy.ts`, `PrivacyPolicy.astro` | none | Not copied, because it describes Auralink's legal identity and retention. A shop-specific EN/ES draft built from confirmed facts is in [content/privacy-notice.md](content/privacy-notice.md). `gates.analyticsNotice` keeps every tag off until the owner approves it and the pages are published | Draft, owner review |
| Cursor rules | `.cursor/rules/*.mdc` | none (guidance in `CLAUDE.md`) | `.cursor/rules/project.mdc` points to `CLAUDE.md`, and `tracking.mdc` scopes the tracking rules. Auralink's Tailwind, Vue, Playwright, forms and content rules don't apply | Done |
| CI | `.github/workflows/quality.yml` | none | `.github/workflows/site-checks.yml`: type check, unit tests, both build modes with checks and behavior checks, and the tracking and outbound-click checks. It hasn't run on GitHub yet | Added, not yet run |
| Deploy gate | Netlify runs only the build | Netlify ran only `npm run build`, so the photo-consent checks never blocked a deploy | `netlify.toml` build command is now `npm run build && npm run check` | Done |
| Type check | `astro check` | none | `npm run typecheck` (`@astrojs/check` and `typescript` as dev dependencies). Seven JSDoc gaps in `astro.config.mjs` fixed | Done |
| Lint and format | ESLint, Prettier | none | Skipped. It would reformat the whole repo | Skipped |
| Browser tests and a11y | Playwright, axe suites | Puppeteer scripts (`fold`, `header`, `behavior`) | Kept Puppeteer. `behavior-check.mjs` now asserts in both build modes. Added `tracking-check.mjs` and `outbound-check.mjs`. Ran axe by hand ([results](#verification)) | Done |
| Performance budgets | Lighthouse + `lighthouse.budgets.json` | JS, font and image budgets in `check-build.mjs`, and [structure §7](plans/website-structure.md) | Skipped. Lighthouse is a heavy dependency. Field data after launch is the plan ([SEO plan §5](plans/seo-plan.md)) | Skipped |
| Fonts, images, reduced motion, skip link | Astro Font API, `astro:assets`, motion rules | Self-hosted Inter with 1 preload, AVIF/WebP `<Picture>`, `prefers-reduced-motion`, skip link | Kept. The shop's version already meets the requirement | No change |

## Tracking

### How it works

The event contract is [SEO plan §9](plans/seo-plan.md#instrumentation-contract). CTA links are plain `<a href>` elements with `data-event`, rendered by `BookBtn`, `CallLink` and `DirLink`. `initAnalytics()` listens once per page and sends one event for each click, keyboard Enter, or middle-click that opens a new tab.

Tags load only when all of these are true:

1. It's a production build (`PREVIEW_MODE=false`).
2. `gates.analyticsNotice` is open.
3. At least one ID is set.
4. The page is served from `SITE_URL`'s hostname, with or without `www`.

Deploy previews, the preview build and local runs send nothing. Events still land in `window.dataLayer`, so they can be inspected.

There are two ways to manage the tags. The build fails if both IDs are set.

- **GTM (`PUBLIC_GTM_ID`)**: the container holds GA4 and, if the owner approves the paid test, the Meta pixel. Use this if Meta ads are likely.
- **Direct GA4 (`PUBLIC_GA4_ID`)**: gtag.js only. It's simpler, but it has no Meta path.

Clarity (`PUBLIC_CLARITY_ID`) loads directly in either mode. Don't also add it as a GTM tag.

### Events

| Event | Trigger | Parameters | Intended use |
|---|---|---|---|
| `squire_booking_click` | A Book link to SQUIRE is activated: header, hero, service, footer, booking page, sticky bar or lightbox | `page_path`, `language`, `cta_location`, `service_id`, `destination_host` | **Primary GA4 key event**: booking *intention*. Also a Clarity custom event, so recordings can be filtered |
| `click_to_call` | A `tel:` link is activated. It only renders once the phone is owner-verified | `page_path`, `language`, `cta_location` | Secondary key event. A call attempt, not a qualified call |
| `directions_click` | A Google Maps directions link is activated | `page_path`, `language`, `cta_location` | Secondary key event |

`page_path` drops the query string. `cta_location` and `service_id` are checked against fixed values, so a markup mistake becomes `unknown` or `general` rather than free text. No names, phone numbers, emails or typed text are ever sent.

**Not tracked, on purpose:**
- **Completed appointments.** SQUIRE is a link and sends this site no confirmation. Get completed bookings from SQUIRE's own reports or an export, and never estimate them from clicks.
- **Booking starts as a separate event.** Leaving for SQUIRE *is* the start.
- **Form leads.** There is no form.
- **A Meta `Schedule` or `Lead` event for a click.** If a pixel is added, send the click as a custom event, for example `trackCustom('SquireBookingClick')`.

**Attribution.** GA4 reads UTMs from the landing URL, for example the GBP link `utm_source=google&utm_medium=organic&utm_campaign=gbp` (SEO plan §9), and a Meta pixel reads `fbclid` itself. Canonicals and the sitemap never carry UTMs. Outbound SQUIRE links aren't modified, because cross-domain measurement would need SQUIRE's support.

### Outbound clicks and delivery limits

Tags load at the first interaction or 1.5 s after `load`, to keep them out of the hero's LCP. Without help, a Book tap in that window would leave for SQUIRE before the tag had loaded, and the event would be lost. So when GTM or GA4 is configured, a plain click or Enter on a tracked link that replaces the page with another site (Book, Directions) is held:

1. The tag starts loading at once.
2. The page leaves as soon as the tag reports that it processed the event (GTM `eventCallback`, gtag `event_callback`).
3. If the tag script fails to load (blocked), the page leaves at once.
4. In every other case, the page leaves after at most 1 s (`NAV_WAIT_MS` in `src/scripts/analytics.ts`).

A second tap while the first is waiting is absorbed. Cmd/Ctrl/Shift/Alt-clicks, middle-clicks, `target`/`download` links and `tel:` links are never held, so new tabs and the dialer behave as usual. Without tags (preview, or production before the gate opens), links aren't touched at all.

`scripts/outbound-check.mjs` tests this in Chrome with real navigation and a stand-in tag that only sends its beacon when it processes the event. A tag arriving 400 ms after a fast tap: the beacon goes out before the page leaves, about 450 ms after the tap. Tag already loaded: about 60 ms. Blocked: about 70 ms. Hung: about 1.05 s, and the event is lost. Cmd/Ctrl-click and middle-click: the page stays, a tab opens, one event.

What this does **not** guarantee:

- **"Processed" isn't "received by Google".** GTM's callback means the container ran its tags for the event. GA4 may still be holding the hit and sends it with `sendBeacon` as the page unloads. Browsers almost always deliver those, but a dropped connection or a phone killing the tab can still lose one.
- **Slow first loads.** If GTM (and the GA4 library it then loads) takes longer than 1 s, as on a slow phone connection, the page leaves anyway and the event is usually lost. A longer cap would trade more counted clicks for a slower handoff to SQUIRE.
- **Blockers.** Visitors whose browser or extension blocks Google or Microsoft scripts are never counted. That's by design.
- **Clarity and Meta.** Neither is waited for. Clarity uploads in batches and may miss the last event of a quick exit. A Meta tag in GTM fires before the callback, but delivery of its request isn't confirmed.
- **Gestures with no click event.** Long-press or right-click "Open in new tab" fires no click, so it isn't counted.
- **Bookings.** None of this measures bookings. A held click still only means the visitor left for SQUIRE.

### Shop account setup (not done, no access)

Use accounts owned by the shop. Nothing from Auralink's accounts should be reused.

1. **Privacy notice (blocks all tags).** Review the draft in [content/privacy-notice.md](content/privacy-notice.md) with the owner. Fill in its ★ items and approval record. Publish it as an EN and ES page linked from the footer (a board task), and set `gates.analyticsNotice: true` in the same change. `npm run check` fails if analytics config ships without both pages and the links.
2. **GA4.** Create a property and web stream for the production domain. Register the event-scoped custom dimensions `cta_location`, `service_id`, `destination_host` and `language`. Mark `squire_booking_click` as a key event, and `click_to_call` and `directions_click` if wanted. Define internal-traffic filters for the owner and staff. Enhanced measurement's automatic `click` (outbound) events will also appear; don't mark those as key events.
3. **If GTM:**
   - Add a Google tag with the GA4 ID, on an Initialization trigger limited to Page Hostname `^(www\.)?<domain>$`.
   - Add Data Layer Variables (version 2) for the five parameters.
   - Add three Custom Event triggers with the exact event names, and three GA4 Event tags that pass the parameters.
   - Publish the container. Set `PUBLIC_GTM_ID`.
4. **If direct GA4:** set `PUBLIC_GA4_ID` instead (not both).
5. **Clarity.** Create a project for the domain, with masking set to Strict or Balanced. Set `PUBLIC_CLARITY_ID`.
6. **Meta (only after the owner approves the paid test, [pain points §Small test proposal](research/customer-pain-points.md#small-test-proposal-and-approval-handoff)).** Create a pixel or dataset in the shop's Business account, using the manual install, not the GTM partner option. Turn automatic advanced matching off. Add a Custom HTML base-code tag in GTM on the same hostname trigger. Add a custom-event tag on the `squire_booking_click` trigger.
7. **Host env vars** (production site only): `PREVIEW_MODE=false`, `SITE_URL`, and the IDs above ([.env.example](../site/.env.example)). These are public values. The site has no server secrets.
8. **Search Console.** Add a domain property and submit `/sitemap.xml` (README deploy step 4).

### Verifying in the real accounts (after deploy)

- Tag Assistant / GA4 DebugView on the production domain should show one `page_view` per load. Each of the three CTAs, tested on a phone, on desktop and by keyboard, should send one event with the right `cta_location` and `service_id`. A Netlify deploy preview should send nothing.
- Clarity should show sessions from the production domain only, and the `squire_booking_click` filter should match test clicks.
- A landing with the GBP UTMs should appear as google / organic in GA4.
- Don't create real SQUIRE appointments to test. Clicking through to SQUIRE and stopping there is enough.

Until these steps are done, **data collection is unverified**. Only the local behavior has been verified.

## Corrections to the planning docs

None of the originals were edited. These notes record where they're out of date.

- **SEO plan §9 `cta_location` enum.** It lists header, hero, service, footer and booking_page. The site also uses `sticky`, as [website-structure §8](plans/website-structure.md#8-flags-for-the-board-not-changed-in-this-doc) flag 2 proposed. Add `sticky` to the GA4 setup above.
- **Website-structure §7, "GA4 + Clarity loaded after consent/idle".** The idle part is implemented. There's no visitor consent control, and none has been decided. Owner approval of the privacy notice (the gate) isn't visitor consent; see [privacy-notice.md](content/privacy-notice.md#owner-approval-is-not-visitor-consent). Whether to add a consent control (or honor Global Privacy Control) is an owner and legal decision.
- **README deploy env.** It said `NODE_VERSION=20`, but Netlify builds with 22 (`netlify.toml`). It now says 22.

## Verification

Run on December 1, 2026, from `site/`:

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
