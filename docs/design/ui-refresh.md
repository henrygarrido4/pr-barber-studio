# UI/UX refresh: audit and redesign spec ("Espresso & Cream v2")

> **Superseded (November 30, 2026).** The board replaced this "Espresso & Cream v2" direction with the Hairline-based system in [design-system.md](design-system.md) (v3). The audit findings, no-empty-shells rule (§3.0) and a11y targets still apply. The tokens, component styling and home hero described here do not.

Prepared November 29, 2026 by Avery (Brand & Web Design). Reviewer: Morgan. Build owner: Isa (Astro, `site/`).
Task: board-task:d53fd418 (parent: "Improve the UI UX for everything in our page").

**Companion files**

| File | What it is |
|---|---|
| `docs/design/screenshots/ui-refresh/before/*.jpg` | Current site, **preview build** (★ markers on), every page at 1440 and 390. `<page>-<w>.jpg` = full page after a lazy-load scroll; `<page>-<w>-fold.jpg` = first viewport only |
| `docs/design/screenshots/ui-refresh/before/production/*.jpg` | Same pages, **production build** (`PREVIEW_MODE=false`, gates closed). This is what a client would see today |
| `docs/design/screenshots/ui-refresh/before/state-*.jpg` | Mobile menu open, sticky bar, FAQ open, desktop keyboard focus |
| `docs/design/screenshots/ui-refresh/before/audit.json` (+ `production/audit.json`) | Per page/width: horizontal overflow, interactive elements under 44 px, text under 15 px |
| `docs/design/tools/ui-refresh-shots.mjs`, `ui-refresh-states.mjs` | Re-run after the build to make the "after" set: `node docs/design/tools/ui-refresh-shots.mjs docs/design/screenshots/ui-refresh/after` |
| `docs/design/mockup-home-v2.html` | Static mock of the new home (mobile first; open in a browser, resize to 390). Uses the real photos in `site/src/assets/work/` |
| `docs/design/screenshots/ui-refresh/mockup/home-v2-*.jpg` | The mock at 390 and 1440: fold, full page, scrolled (sticky bar), lightbox open, menu open. Re-shoot with `node docs/design/tools/mockup-v2-shots.mjs` (also prints overflow and small-target checks: 0 px overflow at 390 and 1440, no target under 44 px at 390) |

**What does not change (hard rules).** URLs and slugs, the page list, every H1 and `<title>`, copy meaning, section order (page-layouts.md §1–12), the ★ preview markers and `<Pending>` notes, every gate in `site/src/config/site.ts` (`adultPhotoConsent`, `minorPhotoConsent`, `johnnyPortrait`, `reviews`, `policies`, `johnnyBio`, `dadAndSonFlowTested`, unverified `show()` facts), the `npm run check` minors-in-dist guard, "Book on SQUIRE" as the only booking path, GA4 `data-event` attributes, and the no-claims list (no "Hablamos español", no next-day, no "only hot towels"). Real owner photos stay the main imagery; AI images stay atmosphere-only. No frameworks: CSS plus small vanilla TS in `src/scripts/site.ts`. No new images were generated for this task.

---

## 0. Summary for the board

The site is structurally sound. It has no horizontal scroll at 390 on any page, a working focus trap, AA colors and a sticky book bar. Three things hold it back from looking modern and from converting:

1. **The production build is mostly empty shells.** With today's gates closed, the home "See the finish" section shows a heading and a lone link, the gallery shows filter chips over **zero photos**, the footer prints an "Hours" heading over nothing, and service cards jam the Book button against the title because the price is hidden (production/home-1440, production/gallery-1440, production/haircuts-390). The ★ preview hides this from the board. **Fix: a single "no empty shells" rule (§3.0) plus designed empty states.**
2. **The real work isn't the first thing a phone sees.** On a 390 phone the hero photo starts below the fold (home-390-fold). Finished-cut photos are the #1 ad angle (A1). **Fix: photo-first mobile hero (§3.3).**
3. **Too much red, too little hierarchy.** The home page has 12 solid red Book buttons (services 14, book 14). Long labels wrap to two lines at 390 ("Book Haircut + Beard Line Up on SQUIRE"). When everything is red, nothing is the next step. **Fix: one solid red per viewport. In-list book actions become a compact outline "Book" button with the service name kept for screen readers (§3.1).**

The visual direction keeps the board's Espresso & Cream palette and the two references, and pushes them further: bigger, tighter display type; larger photography with D2's full-bleed and straddle moments; softer 6–10 px radii; layered shadows; a menu-board price list; a real lightbox gallery; quiet scroll reveals that switch off under reduced motion.

---

## 1. Ranked UI/UX problems

Severity: **P1** costs bookings or shows broken in production · **P2** clear UX/visual weakness · **P3** polish.
Screenshot refs are relative to `docs/design/screenshots/ui-refresh/before/` (`prod/` = `before/production/`).

### 1.1 Site-wide (every page)

| # | Sev | Problem | Evidence | Fix (spec §) |
|---|---|---|---|---|
| G1 | P1 | **Empty shells in production.** Sections render their heading/intro when every item inside is gated: home "See the finish" (no photos, one link), gallery grid (chips, no tiles), footer "Hours" heading with no table, "What is included and what it costs" with no cost, "See prices" CTA leading to cards with no prices, "Photo coming soon" boxes on home Kids, Haircuts §3 and About | prod/home-1440, prod/home-390, prod/gallery-1440, prod/haircuts-390 | §3.0 |
| G2 | P1 | **Red overload.** 12–14 solid red buttons per page (home, services, book). Card/row buttons wrap to 2 lines at 390 | home-390, services-390, book-390 | §3.1, §3.8, §3.9 |
| G3 | P1 | **Card layout breaks when the price is hidden.** The Book button touches the H3 (0 px gap) | prod/home-390 (Prices at a glance), prod/haircuts-390 (Compare) | §3.8 |
| G4 | P2 | **Left-heavy desktop sections.** Short sections use half the 1160 container and leave the right half empty ("Is this for you?", reviews sections, gallery and FAQ heroes) | haircuts-1440, reviews-1440, faq-1440, gallery-1440 | §3.5 split heading; §5 |
| G5 | P2 | **Two left edges.** Narrow (760) blocks are centered while the hero and other sections are left-aligned on the 1160 container (FAQ list, "Before you come", "Johnny's story") | faq-1440, haircuts-1440, about-1440 | §4.1 reading column |
| G6 | P2 | **Text below the 15 px floor** (design-system §2): eyebrows 12.1–13 px, sticky labels 13 px, `.chip-tag` 13 px, `.chip-inline` 12 px, split-image captions 14 px, QR note 13 px | audit.json `tinyText` | §2.2 (label tier 13 px uppercase only; everything else ≥15) |
| G7 | P2 | **Tap targets under 44 px**: breadcrumbs 27 px tall, skip link 40 px, standalone "See fades →"-style text links under work tiles are 44 px tall but only as wide as the text; FAQ inline links 24 px (inline in prose, so exempt, but several are the only action in their answer) | audit.json `smallTargets` | §6 checklist; §3.13 |
| G8 | P2 | **Sameness.** Every section is eyebrow + H2 + paragraph on a flat band. Few large images. The references' signature moments (full-bleed photo band, straddle tiles, offset frame) appear once each | home-1440, about-1440 | §2 direction, §3.6, §3.12 |
| G9 | P2 | **Footer is long on mobile** (~1,000 px) and repeats the hours already on Visit/Home | home-390, visit-390 | §3.16 |
| G10 | P3 | Desktop header phone number is plain text (not a `tel:` link) and sits in `--smoke` with a ★; it reads as disabled | home-1440-fold | §3.2 |
| G11 | P3 | Preview-only `<Pending>` boxes are 2 px dashed yellow and dominate the review build, so the board judges the design through them | home-1440-fold, haircuts-390 | §3.19 |
| G12 | P3 | Horizontal strips (home services tiles, work strip) give no swipe cue except a cut-off tile; no snap padding at the end | home-390 | §3.6 |
| G13 | P3 | Hover is the only interaction feedback on cards/tiles; there is no pressed state for touch | — | §3.17 |

### 1.2 Per page

**Home `/` (home-1440, home-390, home-390-fold, prod/home-*)**
1. P1. Mobile: the hero photo starts at y≈640, below the fold. The fold holds the H1, lead, 2 buttons and a pending box, with no proof of work (home-390-fold).
2. P1. Production: "See the finish" is an empty section; "Plan your visit" shows a bare "Hours"-less column; review band hidden (correct) but the evening band and closing band then sit back-to-back with the same CTA (prod/home-1440).
3. P1. "See prices" ghost button → prices are hidden in production, so the jump lands on cards with no prices (prod/home-390).
4. P2. 8-tile work strip at 390 is 2 columns × 4 rows of small photos plus 8 "See …" links: long and repetitive (home-390).
5. P2. The hero photo frame's brass offset sits flush with the right edge at 390 (no gutter) (home-390).
6. P2. Meet Johnny: portrait and white offset card are equal weight; the CTA is buried after the pending note (home-1440).
7. P3. The home strip includes `curly-mohawk-burst-fade.jpg`, already flagged in image-plan §6.4 as a possible minor. It stays behind `adultPhotoConsent`, and the owner must also clear it for age before launch.

**Services hub `/services/` (services-1440, services-390)**
1. P1. 14 red buttons; every row's button wraps to 2 lines at 390 ("Book Haircut + Beard Line Up on SQUIRE").
2. P2. Price rows on mobile stack name → meta → full-width button with 24 px row padding, so 3 rows fill a whole screen. Price scanning (the A2 pain point) is slow.
3. P2. Line-up vs shape-up compare uses two tall 4:5 photo boxes stacked on mobile (~900 px).
4. P3. The "Not offered" line floats centered between sections with no container rhythm.

**Haircuts / Fades / Haircut + beard / Kids (haircuts-*, fades-390, haircut-beard-390, kids-haircuts-390)**
1. P1. Production: "What is included and what it costs" shows a 4:5 "Photo coming soon" box (~300 px empty on mobile) and no cost (prod/haircuts-390).
2. P2. On mobile the inner hero has no photo (`.hero-side` hidden < 1024), so the page opens on text only even though a real photo exists.
3. P2. Desktop "Is this for you?" is two lines in a 300 px tall band (haircuts-1440).
4. P2. Compare cards (3 × red buttons) repeat the menu; "You're here" chip is 13 px.
5. P3. Breadcrumb links are 27 px tall.

**Gallery `/gallery/` (gallery-1440, gallery-390, prod/gallery-1440)**
1. P1. Production shows filter chips and an empty grid (all adult photos gated, kids gated). Chips must hide when nothing can be filtered, and the empty state must explain itself.
2. P1. No way to see a cut large: no lightbox, no zoom. For a portfolio page this is the main job.
3. P2. Each tile carries a caption **and** a "See fades →" link, so the grid reads as a link list (gallery-390).
4. P2. Desktop hero is a dark band with nothing on the right half.

**Reviews `/reviews/` (reviews-1440, reviews-390)**
1. P2. With no approved quotes, the page is three tall bands of headings + pending notes. Production keeps the page out of the sitemap, but it still renders. Use the designed empty state (§3.0) so it reads intentional.
2. P3. QR box is a 160 px white square with 13 px text.

**About `/about/` (about-1440, about-390)**
1. P2. "Johnny's story" is a short paragraph in a 760 column centered on a page whose other sections are left-aligned (about-1440).
2. P2. "How Johnny works" feature: the 4th mini-card holds a red button squeezed into a 200 px card that wraps to 2 lines.
3. P3. Hero portrait pending box hangs under the image and pushes the band height.

**Visit `/visit/` (visit-1440, visit-390)**
1. P2. Mobile hero: the address H2-size text wraps with a ★ on its own line; Directions/Call/Book are three full-width stacked buttons (~190 px).
2. P2. Hours are printed twice (section + footer), 7 identical "Owner to confirm" rows in preview.
3. P2. Map was a text placeholder card. Superseded: the board replaced it with a live Google Maps embed (§3.14).

**Book `/book/` (book-1440, book-390)**
1. P1. 7 consecutive full-width red buttons in "Pick your service" (book-390).
2. P2. "How booking works" step numbers (40 px) are bigger than the step text needs; no visual of SQUIRE.
3. P3. "Trouble booking?" band uses ghost buttons only. Correct (no Book in the sticky bar here), but the band looks like the closing band without its primary.

**FAQ `/faq/` (faq-1440, faq-390, state-faq-open-390)**
1. P2. List column is centered (760) while the hero is left-aligned (two left edges).
2. P2. 13 accordion rows with identical weight; group labels are 12 px eyebrows that are easy to miss.
3. P3. Open state only rotates the plus; no surface change, so the open answer is hard to tell from the next question.

**404 (404-1440, 404-390)**
1. P2. Hero and footer are both espresso with no separation, so the page reads as one long footer.
2. P2. Only two text links (home EN/ES); no route to Services, Gallery or Visit.

**ES home `/es/` (es-home-1440, es-home-390)**
Same findings as EN home. ES labels are longer; the header already compensates (1024–1279 tightening). Keep testing ES at 1024 after the type-scale change (§6).

---

## 2. Visual direction: "Espresso & Cream v2"

**One direction, kept and sharpened.** The board already picked Espresso & Cream from the two references (design-system.md). This refresh does not reopen color. It updates how the system is used. The alternative I considered and rejected was a light, all-cream "clean salon" look. It photographs cut work worse (dark capes and line-ups lose edge on cream), and it moves us toward the template look the competitor research flagged.

**Why it books:** the first screen on a phone shows a real finished cut plus the Book button. Every scroll after that has one clear red action. Price scanning becomes a single menu board. The gallery opens photos full screen with a "Book this style" path. Production never shows a broken or empty section.

| Reference pattern | Where we use it (v2) | Ref file |
|---|---|---|
| D1 dark photo hero with **curved bottom edge** | Home hero (kept; curve deepened to 48/80 px). Mobile hero becomes photo-first (§3.3) | `12.52.00 PM.tiff` |
| D1 white service cards with line icons on cream | Price cards ("Prices at a glance", Compare) restyled with an icon chip and a price line (§3.8) | `12.52.00 PM.tiff` |
| D1 offset color frame behind a card | Johnny card (kept), hero photo frame (kept, with gutter fix) | `12.52.28 PM.tiff` |
| D2 caps headline + small-caps eyebrow | Hero, every section heading (eyebrow gets a 24 px brass rule before it) | screencapture |
| D2 alternating cream ↔ near-black bands | Kept. New rule: never two dark bands in a row without a photo or rule between them (fixes 404/footer merge) | screencapture |
| D2 3-up image tiles with label overlay, **straddling** a dark/cream edge | Home services tiles (kept); Johnny's-work strip on About; barber cards | screencapture "Barber Services", "Hair Stylists" |
| D2 **dotted-leader price list**, two columns | The menu board (§3.9) on Services, Book, Home "Prices" when prices are verified | screencapture "Barber Pricing" |
| D2 testimonial band on a dark photo | Reviews band (kept; AI atmosphere only, or `.atmo-fallback`) | screencapture |
| D2 footer with dotted-leader hours | Footer hours (kept on desktop; collapsible on mobile) | screencapture |

**What's new and "modern" in v2:**
- **Display type with more contrast:** larger desktop H1/H2, tighter line-height, `text-wrap: balance`, and the H2 measure capped at about 18ch so headings stack in strong blocks.
- **Softer geometry:** buttons 6 px, cards 10 px, media 8 px radius (was 2/4 px). Still crisp, no longer looks like 2015.
- **Layered depth on light surfaces:** two-step shadows and a 1 px hairline ring on cards. Raised dark surfaces use `--espresso-3` instead of borders only.
- **Photography first:** photo-first mobile hero, full-bleed lightbox, 3:4 tiles with caption overlays, an image on each service page's mobile hero.
- **Calm motion:** 12 px fade-up reveals through CSS `animation-timeline: view()` (no JS, no library), header blur on scroll, a lightbox crossfade. All of it is off under `prefers-reduced-motion`.
- **Red discipline:** one solid red per viewport. Red still only ever means Book.

---

## 3. Component spec

Class names map to `site/src/styles/global.css` and components in `site/src/components/`. "Keep" means no change from design-system.md v1.

### 3.0 Rule: no empty shells (production)

A section, card, column or footer block renders **only when its primary content renders**. Isa adds a helper in each view: compute the visible items first (photos after `adultPhotoConsent`/`minorPhotoConsent`, services with `show()`, hours with `hoursVerified`) and wrap the section in `{items.length > 0 && …}`. **In preview mode the section always renders** (with ★/Pending), so the board still sees every slot. Section order is unchanged; an empty section is simply skipped. Specific cases:

| Where | Production behaviour |
|---|---|
| Home §2 work strip, Haircuts/Fades/Beard "Real examples", About "Johnny's work" | Skip the section when 0 photos are visible |
| Gallery grid | Hide the chip bar when < 2 filters have photos. With 0 photos show the **empty state** card: icon + existing hero sub copy + "See services →" + Book. Use existing strings; no new claims |
| Footer "Hours" column, Home "Plan your visit" hours, Visit §3 | Skip the heading with the table (`Hours.astro` returns nothing; the parent must check `hoursVerified \|\| PREVIEW_MODE` before printing `<h2>`) |
| Service cards / price rows with hidden price | Keep the card; the price line collapses and `.card .btn` keeps a 20 px top gap (§3.8) |
| "See prices" hero button | Render only when at least one adult price is shown; otherwise the hero has a single CTA |
| "Photo coming soon" (`PhotoSoon.astro`) | Preview only. In production the split/feature becomes **text-only, single column** (`.split.no-media`); never a stand-in photo |
| "What is included and what it costs" (Haircuts §3) | The 2×2 step cards stay, the photo column collapses (above) |
| Reviews quote area, Reviews page | Reviews band already gated on Home. On `/reviews/` show the empty-state card with the "Share your experience" link when the review link is verified |

### 3.1 Buttons

| Variant | Use | Spec |
|---|---|---|
| `.btn-book` (primary, solid red) | **One per viewport**: hero, closing CTA band, sticky bar, header (desktop), menu sheet, single-service card on Fades | `--cta` fill, white label, `--r-btn` 6 px, min-height 52 (mobile) / 56 (desktop), padding 0 24, Outfit 600 16 px, letter-spacing .02em. Optional trailing arrow icon that nudges 3 px on hover |
| `.btn-book-sm` (**new**, compact outline) | Every per-row / per-card book action (price list rows, service cards, compare cards, Book-page rows, About mini-card) | min-height 44, padding 0 16, `--r-btn`, 2 px border `--cta`, label in `--ink` on light / `--bone` on dark, trailing arrow. Hover/pressed: fills `--cta`, label white. Keep `BookBtn` + `data-event`/`data-service-id` exactly; add `variant="sm"` prop |
| `.btn-ghost` (secondary) | See prices, Call, Directions, See services | 2 px `currentColor` border; hover fills `color-mix(in srgb, currentColor 10%, transparent)` |
| `.link-arrow` | Tertiary nav ("See the gallery →") | Keep; min-height 44 and **padding-inline 4px** so the hit area is never only text-wide; underline on hover/focus |

**Labels.** Visible text in compact buttons is "Book" (ES "Reservar") + arrow. The full existing label (e.g. "Book Haircut + Beard Line Up on SQUIRE") moves into a visually-hidden span so screen readers, analytics and copy meaning are unchanged:
`<BookBtn variant="sm" service="haircut_beard_line_up">Book<span class="sr-only"> Haircut + Beard Line Up on SQUIRE</span></BookBtn>`.
The row/card heading already names the service, so nothing is lost visually, and no button wraps at 390.

States (all buttons): default · hover (`@media (hover:hover)`) · pressed (`:active` translateY(1px) + darker fill) · focus-visible (§3.18) · disabled (not used: no disabled booking buttons).

### 3.2 Header / nav + mobile menu

- **Mobile (<1024):** 60 px tall (was 56), espresso. Wordmark (Outfit 800 19 px) + flag · ES link (48×48) · menu button (48×48). No Book in the mobile header; the sticky bar owns it.
- **Desktop (≥1024):** 72 px; home starts transparent and becomes `rgb(23 17 12 / .86)` with `backdrop-filter: blur(12px) saturate(140%)` after 24 px (fallback solid espresso). Nav links Outfit 600 15 px, 44 px hit area, current page = brass text + 2 px brass underline offset 6 px; hover = brass.
- **Phone:** becomes `<a href="tel:…">` (via `CallLink`, `data-event="click_to_call"`, location `header`) in `--bone` with a phone icon. Shown ≥1360 as now, and only when `show(business.phone.display)`.
- **Menu sheet:** full-height right sheet → **full-screen on <600** (`width:100%`), slides 280 ms (none under reduced motion). Order: close button · nav links (Outfit 600 26 px, 60 px rows, current = brass + 4 px brass bar on the left) · Book on SQUIRE (solid) · Call + Directions (ghost, 2-up) · address lines from `addressLines()` in `--smoke` 15 px (with ★ in preview) · language link. Body scroll locked (as now). Focus trap/Esc/focus return: keep the current `site.ts` logic.

### 3.3 Home hero (`.hero`)

- **Mobile, photo-first (new):** the real hero photo (`photos.skinBeard`) sits full-bleed at the top, `aspect-ratio: 4/3.4`, `object-position: 50% 30%`, with a bottom gradient `linear-gradient(180deg, transparent 45%, var(--espresso) 100%)`. The text block overlaps the photo bottom by 72 px: eyebrow, H1 (`--t-hero`), lead, then CTAs. The caption ("Skin fade + full beard") moves to a small pill on the photo's top-left (`--t-small`, espresso 70% bg). Target: the photo, H1 and the Book button all above the fold at 390×844 (verified in mockup-home-v2).
- **Desktop:** keep 7/5 grid; photo frame grows to max 480 px; the brass offset frame keeps 16 px offset and gets `--r-media`. Curve height 48 (mobile) / 80 (desktop).
- CTAs: Book (solid, arrow, `id="hero-book"` stays for the sticky-bar observer) + See prices (ghost, §3.0 rule). Mobile: both full width, Book first. The trust pill stays gated.
- Background: AI atmosphere if present, else `.atmo-fallback` (keep).

### 3.4 InnerHero (`InnerHero.astro`)

- Espresso band, 40/48 px block padding mobile, 80/96 desktop. Breadcrumbs: `--t-small`, links **min-height 44 via padding-block 12px** (fixes 27 px).
- **Mobile photo (new):** when the page has a hero photo (`with-photo`), show it on mobile too as a 16:10 rounded media strip **below** the CTA (max-height 42vh, `object-position` per photo). The fold still shows H1 + chip + Book. Desktop keeps the right-hand 4:5 photo (7/4 grid).
- **No photo (Gallery, FAQ, Reviews, Book):** desktop uses a centered-left layout plus a faint brass hairline grid motif on the right (`.atmo-fallback` variant). This fills the empty half without inventing imagery.
- Chips: `.chip` 15 px (keep), espresso-3 background on dark.

### 3.5 Section headings (`SectionHeading.astro`, `.sh`)

- Eyebrow: Outfit 600, **13 px**, uppercase, .18em tracking, preceded by a 24×2 px brass rule (`::before`, inline-flex, gap 10). Left-aligned headings get the rule; centered headings keep the 32 px rule under the H2 instead.
- H2: `--t-h2`, max-width 18ch (left) / 22ch (center), `text-wrap: balance`.
- Intro: `--t-lead` at 18–19 px in `--muted`, max 56ch.
- **Split heading (new, ≥1024, left-aligned sections only):** `.sh.split` = 2 columns `5fr 6fr`, H2 left, intro + optional link right, aligned to the H2 baseline. Use on "Is this for you?", "Compare your options", "Before you come", Reviews platform sections, Visit "Coming from nearby". Fixes G4 without new content.

### 3.6 Image tiles, work strip, straddle

- Tiles: `aspect-ratio: 3/4` on services tiles (was 4/5), `--r-media` 8 px, overlay label kept. Hover: image scale 1.04 + rule grows (keep). Pressed: scale .99.
- Work strip (home/about): mobile = horizontal snap strip, **tile width 78%**, gap 12, `scroll-padding-inline: var(--gutter)` and an end spacer so the last tile snaps fully. Below the strip, a "1 / 8" counter is **not** needed; use a thin 2 px progress track (CSS `scroll-timeline` where supported, hidden otherwise). Desktop: 4-up grid (keep).
- Work captions: caption text stays **below** the photo (`.style`, 15 px Outfit 600). The per-tile "See fades →" link is replaced by making the **whole tile** a link to the gallery lightbox entry (home/service pages) or opening the lightbox (gallery). The service link moves into the lightbox (§3.10). Copy is unchanged: the same link label renders inside the lightbox caption.

### 3.7 Kids / feature splits

- `.split` gains `.split.no-media` (single column, text max 60ch) for production when no consented photo exists (§3.0).
- Media in splits: `--r-media`, `box-shadow: var(--shadow-2)` on light surfaces.

### 3.8 Service cards (`ServiceCard.astro`, `.card`)

- `--paper`, `--r-card` 10 px, `box-shadow: var(--shadow-1)` + `outline: 1px solid var(--line-light); outline-offset: -1px`. Padding 24 / 32.
- Top row: 44 px **icon chip** (sand circle, brass-deep line icon 24 px) left, optional tag right (`.chip-tag` now **13 px uppercase label tier**, `--r-pill`).
- H3 `--t-h3`; price line (`$43 · 45 min`) in `--brass-deep` 22 px Outfit 700 + `--muted` meta; included list with star bullets.
- Book action: `.btn-book-sm` full width at <600, auto width ≥600; **`margin-top: max(20px, auto)`**. Implement as `.card .btn{margin-top:auto}` + `.card > :last-child{}` plus a 20 px spacer element (`.card-foot{padding-top:20px;margin-top:auto}`), so a hidden price never glues the button to the title (G3).
- "Full service" / "You're here": the recommended/current card gets a 2 px `--brass-deep` ring instead of a heavier shadow.
- Hover (desktop): lift −3 px + `--shadow-2`. Pressed: `--shadow-1`, translateY(0).

### 3.9 Price list → "menu board" (`PriceList.astro`, `.plist`)

Keep the `<table>` semantics and roles exactly. Visual changes:
- The list sits in a **board**: `--paper` on light surfaces / `--espresso-2` on dark, `--r-card`, padding 8 px 24 px (mobile) / 16 px 40 px (desktop), hairline row dividers.
- **Row (mobile):** grid `1fr auto`. Line 1: name (Outfit 700 18) · dotted leader · price (Outfit 700 20, accent, tabular). Line 2: meta (`--t-small`, muted) left, **`.btn-book-sm` right** (auto width, "Book →"). Row padding 16 px. Result: 3 rows ≈ 300 px instead of ≈ 560 px.
- When the price is hidden (production), line 1 is the name only (no leader) and the meta line shows nothing. The Book action stays.
- `.chip-inline` ("Full service", "Ages 5–15") → 13 px uppercase label tier, `--r-pill`.
- Desktop two-column (`plist-2col`, quick services): keep; column gap 64.

### 3.10 Gallery grid + lightbox (`Gallery.astro`, `WorkFigure.astro`, `site.ts`)

**Grid.** 2 cols (gap 8) <600 · 3 cols (gap 12) 600–1023 · 4 cols (gap 16) ≥1024. Tiles 1:1 (keep) with `--r-media`. The caption (`.style`) sits below in 15 px. The per-tile service link moves into the lightbox (§3.6). Filter chips: sticky under the header (keep), 44 px pills, active = espresso fill. Chips appear only when ≥2 filters have photos (§3.0). Kids chip only with `minorPhotoConsent` (keep).

**Markup (progressive enhancement).** Each tile becomes
`<a class="work-link" href="{large.src}" data-lightbox data-caption="{caption}" data-service-href="{routes[service][lang]}" data-service-label="{existing See … label}"><Photo …/></a>`
where `large` = `getImage({ src, width: 1600, format: 'webp' })`. Without JS the link opens the image file. Gated photos are never emitted (the existing filter keeps them out of dist; the `npm run check` guard stays).

**Lightbox behaviour (vanilla, ~2.5 KB, in `site.ts`):**
- One `<dialog class="lightbox" aria-label="Photo viewer">` appended once. `showModal()` gives the focus trap, Esc to close, and inert background for free. Body scroll is locked while open.
- Content: the image (`object-fit: contain`, max 92vw × 78vh), caption (`.style`), the existing service link label as a `.link-arrow` to the service page, and a `.btn-book-sm` "Book" to `squireUrl(service)` with `data-event="squire_booking_click"` and `data-cta-location="service"`.
- Controls: close (48×48, top-right), previous/next (48×48, vertically centered on ≥600, bottom bar on <600), counter "3 / 19" (`aria-live="polite"`). Keyboard: ←/→, Esc. Touch: horizontal swipe ≥40 px (pointer events), vertical swipe down ≥80 px closes.
- Navigation runs over the **currently filtered** visible tiles only.
- Focus: on open, focus the close button; on close, return focus to the tile that opened it.
- Motion: 180 ms fade/scale .98→1; reduced motion = instant.
- Backdrop `rgb(12 8 5 / .92)`. Image `alt` = the tile's alt (kept).
- Also used on Home strip / service "Real examples": those tiles link to the gallery page filtered by service (`/gallery/#fades` sets the chip on load). The lightbox lives only on the gallery to keep pages light.

### 3.11 Review cards / testimonial band

- Card (`--paper` on light, `--espresso-2` + `--line-dark` ring on dark): quote in Jost 400 19 px/1.6, large brass opening quote mark (Outfit 800 56 px) top-left, then name (Outfit 600 16), platform + date (`--t-small` muted), and a "Read on Google/SQUIRE" link-arrow. Stars glyphs only if the quote's source shows them; **no aggregate rating, no schema** (keep).
- Band: dark photo/texture (AI atmosphere or fallback, `rgb(23 17 12/.86)` overlay), 1 card (mobile) → 3 (desktop), horizontal snap on mobile when >1.
- Gated by `gates.reviews` (keep). Empty state per §3.0.

### 3.12 Johnny card / portrait (`JohnnyCard.astro`, `Portrait.astro`)

- Home: the portrait (or PR monogram) and the offset white card **overlap** on desktop: portrait 5 cols, card 7 cols pulled −64 px over the portrait's right edge with a brass offset frame (D1). Mobile: portrait 4:5 max 340 px, card overlaps its bottom by 48 px.
- Card order: eyebrow · H2 · text · **Book with Johnny (solid red; this is the section's one red)** · "Meet Johnny →" link. Pending notes go below the CTA in preview.
- Barber card (service pages, Book page): portrait 160 px square (`-square` source) with `--r-media`, name, text, `.btn-book` (solid, it's the section's only action).
- Gates: `Portrait.astro` logic untouched (renders portrait in PREVIEW_MODE or when `gates.johnnyPortrait`; otherwise monogram). Alt/caption say "barber" until the role is confirmed (keep).

### 3.13 Hours (`Hours.astro`)

- Keep the dotted-leader table, tabular numerals, `today` highlight (when enabled).
- Row height 40 px, day in Outfit 600 15, value Jost 15.
- On light surfaces the table sits in a `--paper` board (same as §3.9) on Visit and Home; the footer keeps the bare version.
- Parent headings are skipped when the table isn't visible (§3.0).

### 3.14 Map tile (Visit/Home)

- `.map` is a lazy Google Maps embed of the street address (board 2026-11-30; it replaced the CSS street-grid tile and the planned static image). Visit adds the address and "Get directions →" (`directions_click`) under it. 4:3 phone, 16:10 tablet, 21:9 desktop (Visit), `--r-media`.

### 3.15 CTA band (`CtaBand.astro`)

- Closing band: espresso-2, 🇵🇷 stripe once on top (keep), 64/96 px padding. Mobile: centered H2, text, **one** solid Book + a ghost Call (when phone is shown). Desktop: text left, buttons right (keep).
- Evening band variant (sand, no stripe): becomes a **slim inline band** (padding 32/40): one line of text + a `.btn-book-sm`. It no longer competes with the closing band (prod/home-1440).
- Rule: never place two CTA bands back to back. If gating removes the section between them (e.g. reviews), the evening band is skipped in production.

### 3.16 Sticky mobile book bar (`StickyBar.astro`)

- Keep behaviour (appears after `#hero-book` leaves the viewport; hides with keyboard; Book omitted on `/book/`).
- 64 px + safe area. `rgb(23 17 12/.94)` with `backdrop-filter: blur(10px)`, top hairline `--line-dark`.
- Call / Directions: icon 22 px over a **14 px** label (was 13), 48 px min; Book: solid red, 48 px, `--r-btn`, label 16 px.
- When the phone is hidden (production today), the bar is Directions (30%) + Book (70%) (keep the `:has()` rule).
- Reduced motion: no slide, just show/hide.

### 3.17 FAQ accordion (`Faq.astro`)

- Keep native `<details>/<summary>` (works without JS; FAQ schema unchanged).
- Rows: summary min-height 64, Outfit 600 18–20, 20 px vertical padding, plus icon in a 32 px circle (`--sand` on light) that turns into a minus. Open state: row background `--paper`, 16 px side padding, `--r-card`, answer in Jost 17/1.65 max 64ch with 24 px bottom padding.
- Group labels (FAQ page): use the section eyebrow with rule (§3.5) at 13 px **plus** an H2-sized-down label (Outfit 700 22) so groups are scannable. They are existing strings; the eyebrow text is the label.
- Smooth open: `interpolate-size: allow-keywords; details::details-content{transition: height .25s, content-visibility .25s allow-discrete}` where supported; off under reduced motion.
- Inline links in answers: `.inline-link` with `padding-block: 10px; margin-block: -10px` so they get a 44 px hit area without changing line height.

### 3.18 Links and focus states

- Body links: `--accent` (brass-deep on light, brass on dark), underline 1 px offset 3, thickness 2 px on hover.
- **Focus (all interactive):** `outline: 3px solid var(--focus); outline-offset: 3px; border-radius: inherit`. On photos/tiles the outline sits **inside** (`outline-offset: -4px`) and adds `box-shadow: 0 0 0 7px var(--focus-halo)`, so it is visible over any image. `--focus-light` #0B4FA8 (6.9:1 on cream) / `--focus-dark` #8CB4F7 (8.9:1 on espresso, 7.6:1 on espresso-3). Never remove outlines; `:focus:not(:focus-visible){outline:none}` only.
- Skip link: 48 px tall, visible on focus at top-left above the header.

### 3.19 Preview-only Pending notes and ★

- Keep the component, the text and the ★ markers. Restyle only so the board can judge the design underneath: 4 px left border `#C89B2A`, background `rgb(244 211 94/.12)`, no dashed box, `--t-small`, max 64ch, 12 px top margin. On dark surfaces the label stays `#F4D35E`.
- Production renders none of them (unchanged).

### 3.20 Footer (`Footer.astro`)

- Desktop: keep 4 columns (brand + Book · Visit · Hours · Explore).
- Mobile: brand + Book + Call/Directions; then **Visit and Hours as two `<details>` disclosures** (closed by default; summary 56 px rows) to cut ~450 px; Explore as a 2-col link grid (44 px rows, keep). Bottom row unchanged (language, "Booking is handled by SQUIRE", ©).
- 404 and any page whose last section is dark: insert a 1 px `--line-dark` + 48 px spacer or end the page on the closing CTA band (espresso-2) so hero/footer never merge.

---

## 4. Tokens (paste into `site/src/styles/global.css`, replacing the `:root` block)

All new colors were checked with the WCAG 2.x formula (Nov 29, 2026): `--bone` on `--espresso-3` 14.12:1, `--smoke` on `--espresso-3` 6.75:1, `--brass` on `--espresso-3` 6.93:1, `--focus-dark` on `--espresso-3` 7.55:1, `--ink` on `--sand-2` 13.69:1, `--stone` on `--sand-2` 5.09:1, `--brass-deep` on `--sand-2` 4.65:1. **Banned:** `--focus-light` on any dark surface (2.04:1 on espresso-3); every v1 ban still applies (smoke on light, brass-deep on dark, red text on dark).

```css
:root {
  /* ---- Color (v1 values kept; 3 additions marked NEW) ---- */
  --cream:#F6F1EA; --sand:#EFE6DA; --sand-2:#E9DFD1; /* NEW: icon chips, FAQ plus circle, board rows hover */
  --paper:#FFFFFF;
  --espresso:#17110C; --espresso-2:#241A13; --espresso-3:#2B2019; /* NEW: raised/hover on dark, chips in hero */
  --ink:#1C1510; --stone:#655A51; --bone:#F6F1EA; --smoke:#B5A797;
  --brass:#C9A57E; --brass-deep:#7A5C3D;
  --cta:#C8331B; --cta-hover-light:#A82A15; --cta-hover-dark:#D63C22;
  --focus-light:#0B4FA8; --focus-dark:#8CB4F7;
  --focus-halo:rgb(140 180 247 / .35); /* NEW: outer halo for focus on photos */
  --line-light:#DDD2C4; --line-dark:#3A2E24;
  --flag-red:#C8102E; --flag-blue:#0B4FA8;
  --scrim:rgb(23 17 12 / .86); --lightbox-bg:rgb(12 8 5 / .92);

  /* ---- Type ---- */
  --font-display:"Outfit Variable","Outfit","Outfit Fallback",ui-sans-serif,system-ui,-apple-system,"Segoe UI",Arial,sans-serif;
  --font-body:"Jost Variable","Jost","Jost Fallback",ui-sans-serif,system-ui,-apple-system,"Segoe UI",Arial,sans-serif;
  /*          token                min(mobile) → fluid → max(desktop ≥1280) */
  --t-hero:   clamp(2.25rem, 1.05rem + 3.8vw, 4.5rem);   /* 36 → 72 · Outfit 800 caps · lh 1.02 · ls .005em */
  --t-h1:     clamp(2.125rem, 1.55rem + 2.5vw, 3.5rem);  /* 34 → 56 · Outfit 800 · lh 1.06 · ls -.01em */
  --t-h2:     clamp(1.75rem, 1.3rem + 1.95vw, 2.875rem); /* 28 → 46 · Outfit 700 · lh 1.1 · ls -.01em */
  --t-h3:     clamp(1.25rem, 1.17rem + .35vw, 1.5rem);   /* 20 → 24 · Outfit 600 · lh 1.25 */
  --t-lead:   clamp(1.125rem, 1.07rem + .25vw, 1.3125rem);/* 18 → 21 · Jost 400 · lh 1.55 */
  --t-body:   1.0625rem;  /* 17 · Jost 400 · lh 1.65 */
  --t-small:  .9375rem;   /* 15 · Jost 500 · lh 1.5 — floor for all mixed-case text */
  --t-label:  .8125rem;   /* 13 · Outfit 600 · UPPERCASE ONLY · ls .14–.18em — eyebrows, chip-tags, chip-inline */
  --t-button: 1rem;       /* 16 · Outfit 600 · ls .02em */
  --lh-tight:1.06; --lh-head:1.1; --lh-body:1.65;

  /* ---- Spacing (4 px base; unchanged) + section rhythm ---- */
  --s-1:4px; --s-2:8px; --s-3:12px; --s-4:16px; --s-5:24px; --s-6:32px;
  --s-7:48px; --s-8:64px; --s-9:96px; --s-10:128px;
  --gutter:20px; --container:1200px; --container-read:720px;
  --section-y:clamp(64px, 48px + 4.5vw, 120px);
  --stack-head:clamp(32px, 24px + 2vw, 56px); /* heading block → content */
  --grid-gap:clamp(12px, 8px + 1.2vw, 24px);

  /* ---- Radius ---- */
  --r-0:0; --r-btn:6px; --r-chip:6px; --r-media:8px; --r-card:10px; --r-pill:999px;

  /* ---- Elevation (light surfaces only; dark uses --espresso-3 + --line-dark) ---- */
  --shadow-1:0 1px 2px rgb(23 17 12/.06), 0 4px 12px rgb(23 17 12/.05);
  --shadow-2:0 2px 6px rgb(23 17 12/.08), 0 18px 40px rgb(23 17 12/.12);
  --shadow-3:0 6px 16px rgb(23 17 12/.12), 0 32px 64px rgb(23 17 12/.18); /* lightbox, menu sheet */
  --ring-card:inset 0 0 0 1px var(--line-light);

  /* ---- Motion ---- */
  --dur-1:120ms; /* color, opacity */
  --dur-2:200ms; /* raise, press */
  --dur-3:280ms; /* sheet, sticky bar, lightbox */
  --dur-reveal:600ms;
  --ease-out:cubic-bezier(.2,.7,.2,1);
  --ease-in-out:cubic-bezier(.6,0,.2,1);

  --header-h:60px; --sticky-h:64px;
}
@media (min-width:600px){ :root{ --gutter:32px; } }
@media (min-width:1024px){ :root{ --gutter:40px; --header-h:72px; } }

/* Reveal on scroll: CSS only, progressive (no JS, no library) */
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .reveal{animation:reveal linear both;animation-timeline:view();animation-range:entry 0% entry 40%}
    @keyframes reveal{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
  }
}

/* Reduced motion: everything instant, nothing moves */
@media (prefers-reduced-motion: reduce) {
  :root{--dur-1:0ms;--dur-2:0ms;--dur-3:0ms;--dur-reveal:0ms}
  html{scroll-behavior:auto}
  *,*::before,*::after{transition-duration:0ms!important;animation:none!important}
  .tile:hover img,.card:hover,.btn:active{transform:none!important}
}
```

Migration notes for Isa: `--r-1` → `--r-btn`/`--r-chip`, `--r-2` → `--r-card` (cards, boards) or `--r-media` (images); `--shadow-card` → `--shadow-1`, `--shadow-raise` → `--shadow-2`; `--container-narrow` → `--container-read` (left-aligned, see §4.1 below); `.section` padding → `padding-block: var(--section-y)`; `.sh` margin → `var(--stack-head)`; `.eyebrow`, `.chip-tag`, `.chip-inline` → `var(--t-label)`. Apply `.reveal` to section heading blocks, cards, tiles and splits (not to hero content, not to the sticky bar).

### 4.1 Reading column (layout rule)

Reading-width blocks (FAQ list, "Before you come", "Johnny's story", Book policies) are **left-aligned inside the main container** with `max-width: var(--container-read)`. They are no longer centered, so every section shares the hero's left edge (fixes G5). Centered layouts remain only for: home section headings that sit over a centered grid (work strip, services tiles, prices), CTA bands on mobile, and the reviews band.

---

## 5. Per-page layout notes (section order unchanged)

Section numbers follow page-layouts.md. Only changes are listed; anything not mentioned keeps v1.

**Home** (see `mockup-home-v2.html`)
1. Hero: photo-first mobile (§3.3); desktop frame 480 px. "See prices" only when prices show.
2. Real work: centered heading; mobile snap strip of 78% tiles plus a progress track; tiles link into the gallery; §3.0 skip.
3. Services tiles: straddle kept; tiles 3:4; mobile snap with 78% tiles.
4. Prices at a glance: 3 cards with icon chips; compact outline Book buttons; "Full service" ring. Desktop: 3-up; mobile: stacked cards with price + Book on one line.
5. Kids: split with a consented photo, or `.split.no-media` in production; chip "Ages 5–15 · 30 min · $33" kept and gated.
6. Meet Johnny: overlap layout (§3.12); Book with Johnny is the section's one solid red.
7. Evening band → slim inline band (§3.15); skipped in production when it would touch the closing band.
8. Plan your visit: split heading; NAP + hours board left, map tile right; Directions/Call ghost buttons.
9. Reviews band: unchanged, gated.
10. FAQ short: reading column, new accordion style.
11. Closing band + footer.

**Services hub.** Hero (InnerHero, no photo → motif). §2 Adult menu = menu board (§3.9). §3 Line-up vs shape-up: compare frames become 2-up even on mobile (each 4:3, captions below) to halve height; "Photo coming soon" only in preview. §4 Kids = one-row board. §5 Quick services = dark board, 2 columns ≥1024. §6 Policies mini-cards (gated). §7 "Not offered" line inside the reading column, left-aligned. §8 closing band.

**Haircuts / Fades / Haircut + beard (ServiceDetail).** Hero shows the photo on mobile (§3.4). "Is this for you?" uses the split heading. "What's included" = 2×2 step cards; photo column only when a photo exists. Real examples = 2-col (mobile) / 3-col grid linking to the gallery. Compare = 3 cards, current card ringed, compact Book. Before you come + Questions in the reading column. Barber card. Closing band. Fades §3: the 3 style tiles stay 3-up from 600 px; on mobile a snap strip. Haircut + beard §2 decision row: the two cards side by side from 600 px, stacked below, each with a compact Book.

**Kids haircuts.** Hero photo only with `minorPhotoConsent` (keep gate); otherwise the no-photo motif. Dad-and-son steps: numbers drop to 32 px; the two primary Book buttons in step 2 stay **solid** (that step is the action), side by side from 600 px. The seasonal band uses the slim inline band.

**Gallery.** InnerHero (no photo → motif). Chips + grid + lightbox (§3.10). Empty state in production (§3.0). "Choose the service for your look": split heading + See services (ghost) + Book (solid).

**Reviews.** InnerHero. Google and SQUIRE sections use split headings and review cards (§3.11). Empty state when no approved quotes. "Been in?" band: QR on a `--paper` card with `--r-card`; QR note 15 px.

**About.** Hero portrait right on desktop, above the H1 on mobile (max 60vh). Story in the reading column with a pull quote when the bio is approved. "How Johnny works": 3 mini-cards + 4th cell is a dark card with a **solid** Book with Johnny (the section's one red). Johnny's work = straddle strip. The shop = split mirrored (interior photo is real, from GBP). Other barbers: gated. Closing band.

**Visit.** Hero: address in `--t-h2` with the ★ inline (no orphan line; wrap street and city in `<span style="white-space:nowrap">` chunks). CTAs: Directions (ghost) + Call (ghost) **side by side** at 390 (2-up grid), Book (solid) full width below. Map tile, hours board. Finding us: split, text-only until photos. Coming from nearby: 2×2 mini-cards on dark with split heading. Closing band.

**Book.** Hero: one solid Book (`booking_page`). Pick your service = menu board with compact Book per row (this page's whole job is per-service booking, so the compact style keeps 7 rows scannable). Book with your barber = barber card. Booking for two = slim inline band. How it works: 2 steps with 32 px numbers + phone-frame slot for `P-squire-flow` (preview placeholder only). Trouble booking = dark band with Call + Directions ghost (no Book; the sticky bar here has no Book either; keep). Policies gated.

**FAQ.** Hero with motif. Groups in the reading column, left-aligned; group label = eyebrow + 22 px label (§3.17); new open state. Book (solid) after the last group stays.

**404.** Hero band (espresso) + **quick links row** using existing nav labels and routes (Services · Gallery · Visit · Book) as 48 px ghost chips, then closing band, then footer. This removes the hero/footer merge. No new claims; labels come from `u.nav`.

**ES pages.** Identical layouts. Test the longest strings: "Reservar en SQUIRE" and the ES H1s at 390. The ES home H1 is longer than EN in caps; if it pushes Book below the fold with the photo-first hero, drop the `--t-hero` minimum to 2.125rem for `:lang(es)` only.

---

## 6. Mobile-first checklist (Isa runs this; Avery re-checks before ship)

Run on the **preview and the production build** (`PREVIEW_MODE=false npm run build`), EN and ES, at 320, 390, 768, 1024, 1440:

- [ ] `node docs/design/tools/ui-refresh-shots.mjs docs/design/screenshots/ui-refresh/after` → every page `overflowX = 0` at 390 (and at 320 via a quick manual pass).
- [ ] `audit.json` `smallTargets`: no `a/button/summary` under 44 px tall except inline links inside running prose (WCAG 2.5.8 inline exception) and the skip link at ≥44. Breadcrumbs, footer links, chips, lightbox controls, sticky bar items, FAQ summaries all ≥44 (48 preferred).
- [ ] `audit.json` `tinyText`: nothing under 15 px except the 13 px **uppercase** label tier (`.eyebrow`, `.chip-tag`, `.chip-inline`) and preview-only `.star-mark`.
- [ ] Contrast: only the pairs in design-system §1.2 + §4 above. Spot-check with DevTools: white on `--cta` 5.32:1; `--stone` on `--sand-2` 5.09:1; `--brass-deep` on `--sand-2` 4.65:1; outline Book label `--ink` on paper 18:1; `--focus-dark` on `--espresso-3` 7.55:1.
- [ ] Above the fold at 390×844 on Home: hero photo, H1, Book button. On every inner page: H1 + primary CTA.
- [ ] One solid red per viewport (scroll each page at 390 and count). In-list book actions use `.btn-book-sm`; none wraps to 2 lines at 320.
- [ ] Sticky bar: hidden until `#hero-book` scrolls away; no Book on `/book/`; hides with the keyboard; doesn't cover the last CTA (body padding-bottom kept).
- [ ] Menu sheet: focus moves in, Tab is trapped, Esc closes, focus returns to the menu button; body doesn't scroll behind.
- [ ] Lightbox: opens from tile (click/Enter), ←/→/swipe, Esc/swipe-down closes, focus returns, counter announced, works only over filtered tiles; without JS the tile opens the image.
- [ ] FAQ: works with JS off; schema unchanged; open state visible.
- [ ] Production: no empty sections, headings or chip bars (§3.0). Gallery with 0 photos shows the empty state. Footer has no "Hours" heading without hours.
- [ ] Gates: `npm run check` passes (minors' photos absent from dist); portrait shows the monogram in production unless `gates.johnnyPortrait`; ★ and Pending appear only in preview.
- [ ] Reduced motion (DevTools → Rendering → prefers-reduced-motion): no reveals, no sheet/sticky slide, no hover lifts, lightbox instant.
- [ ] Copy diff: `git diff` on `src/views` and `src/i18n` shows **no text changes** except moving full Book labels into `.sr-only` spans and the 404 quick links built from existing `u.nav` labels. H1s and `<title>`s identical (grep the built HTML before/after).
- [ ] Performance budget (structure plan §7): own JS ≤ 60 KB (lightbox adds ~2.5 KB); still 2 WOFF2 files; LCP image is the hero photo with `fetchpriority="high"` and no lazy loading.

---

## 7. Open items for the board / owner (no design blocker)

- The home strip uses `curly-mohawk-burst-fade.jpg` (possible minor, image-plan §6.4). It needs the owner's age/consent answer before `adultPhotoConsent` goes true.
- Production today hides nearly all work photos (`adultPhotoConsent: false`). Until the owner confirms, the production site is a text-led site by design. The §3.0 rule makes that look intentional, but the photos are what will move bookings. The owner questionnaire (P- questions) is the unblocker.
- 404 quick links (§5) add four links using existing nav labels. I treat this as navigation, not copy; Morgan, please confirm.
