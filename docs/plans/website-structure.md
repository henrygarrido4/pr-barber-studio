# P.R. Barber Studio website structure plan

Prepared November 28, 2026 by Avery (Brand & Web Design). Reviewer: Morgan. Build owner: Isa (Engineering). This is a planning document. It contains no code, and nothing in it is approved public copy.

**Inputs:** [ICP](../PR_Barber_Studio_ICP.pdf) (Nov 28, 2026), [competitor research](../research/competitor-analysis.md) including the board's **Verified local rankings (Nov 2026)**, and the [SEO / AEO / GEO plan](seo-plan.md). The plan uses every URL slug and keyword→page assignment from SEO plan §3 unchanged. Where this design reads the inputs differently, the point is marked **⚑ Flag** in §8 and raised on the board instead of being changed here.

**Design goal in one line:** a phone visitor who lands from Maps or Google at 10 PM should know the price, what's included, who cuts, and where the shop is, then reach SQUIRE in **one tap from any screen**.

**Benchmarks (board-verified "barber Humble TX" rankings):** Dream Chasers is #1 organic and #4 in the map pack, so it is the primary benchmark. Jeremy's is #2 organic and the strongest service-content site. §5 explains, page by page, how our pages beat both.

---

## 1. Sitemap and navigation

### 1.1 Sitemap tree

Legend: **L** = launch (phase 1), **P1b** = phase 1 once its content gate is met, **C** = conditional (SEO plan gates; not published or listed in the sitemap until the gate passes). Each EN page has an ES equivalent at the slug the SEO plan assigns.

```
/                                   L    ↔ /es/                                  L
├── /services/                      L    ↔ /es/servicios/                        L
│   ├── #eyebrows (menu section)         ↔ #cejas (menu section)
│   ├── /services/haircuts/         P1b  ↔ /es/servicios/cortes/                 P1b
│   ├── /services/fades/            P1b  ↔ /es/servicios/degradados/             P1b
│   ├── /services/haircut-beard/    P1b  ↔ /es/servicios/corte-y-barba/         P1b
│   ├── /services/kids-haircuts/    P1b  ↔ /es/servicios/cortes-para-ninos/     P1b
│   ├── /services/beard-grooming/   C    ↔ /es/servicios/barba/                  C
│   └── /services/line-up/          C    ↔ /es/servicios/delineado/              C
├── /book/                          L    ↔ /es/reservar/                          L
├── /visit/                         L    ↔ /es/visitanos/                         L
├── /about/                         P1b  ↔ /es/nosotros/                          P1b
├── /gallery/                       P1b  ↔ /es/galeria/                           P1b
├── /reviews/                       P1b  ↔ /es/opiniones/                         P1b
├── /faq/                           P1b  ↔ /es/preguntas-frecuentes/              P1b
└── /areas/  (C, none at launch)
    ├── /areas/atascocita/          C    ↔ /es/zonas/atascocita/                  C
    ├── /areas/spring/              C    ↔ /es/zonas/spring/                      C
    ├── /areas/kingwood/            C    ↔ /es/zonas/kingwood/                    C
    └── /areas/north-houston-iah/   C    ↔ /es/zonas/norte-houston-iah/           C
```

- **Launch minimum (ICP §7 and task):** home, services, book and visit in both languages. Visit is included because "where is it?" is a top mobile question and it owns directions. **Kids** ships with launch if the owner confirms the dad + son steps (§4.4). It is the Family Dad's only dedicated page.
- `/areas/` has no index page. Until an area passes its gate, nearby-area copy lives in a `/visit/` section ("Coming from Atascocita, Kingwood, Spring or IAH?").
- No `/locations/humble/`, `/team/`, `/blog/` or `/pricing/` URLs. They would compete with `/`, `/about/`, `/services/` (SEO plan §3).

### 1.2 Primary navigation (mobile first)

**Mobile header (sticky, 56 px):** logo (links home) · language switch `ES`/`EN` · menu button (☰).
The header has no Book button on mobile because the sticky bottom bar (§3.2) owns that action. One persistent CTA is enough and keeps the header uncluttered.

**Menu sheet (☰), in order:** Services · Kids & Family · Gallery · About Johnny · Visit · Book on SQUIRE (full-width red button) · Call · Directions. The SEO plan's header set (home, services, gallery, about, visit, booking) is preserved. "Kids & Family" is added as a shortcut to `/services/kids-haircuts/`, a child of Services, so no new URL is created.

**Desktop header (≥1024 px):** logo · Services · Kids & Family · Gallery · About · Visit · `ES` · phone number (text link) · **Book on SQUIRE** (red button, always visible).

ES labels: Servicios · Niños y familia · Galería · Conoce a Johnny · Visítanos · Reservar en SQUIRE · Llamar · Cómo llegar.

**Language switch:** links to the *equivalent* page (`/services/fades/` ↔ `/es/servicios/degradados/`), never to the other home page. The page is never redirected based on browser language (SEO plan §4).

### 1.3 Footer (all pages)

1. **Book block:** "Book anytime on SQUIRE: day or night." plus the Book button, Call and Directions.
2. **NAP:** P.R. Barber Studio · 20713 Aldine Westfield Rd [Ste — owner to confirm], Humble, TX 77338 · phone · hours table. These must match the owner fact sheet character for character (SEO plan §5).
3. **Links:** Services · Kids · Gallery · About · Visit · Reviews · FAQ · Book · published area pages only.
4. **Social:** owner-confirmed handles only (unknown today; research baseline).
5. **Small print:** language switch · "Booking is handled by SQUIRE." · © year.

---

## 2. Page-by-page wireframe outlines

Persona key: **R** The Regular · **D** Family Dad · **B** Boricua / Caribbean Loyalist · **U** Atascocita / Kingwood Upgrader. "Book" means the red **Book on SQUIRE** button. Each ES page mirrors its EN section order exactly. Copy in quotes is direction for Sam and Riley to write against; it is not final.

### 2.1 Home: `/` and `/es/` (owns "barber Humble TX" / "barbería en Humble")

| # | Section | Content blocks | Job | Copy / photos needed | Persona |
|---|---|---|---|---|---|
| 1 | **Hero** (above the fold at 360×640) | H1 `Haircuts and beard grooming in Humble` (ES: `Cortes de cabello y arreglo de barba en Humble`); one-line sub "Precision fades, hot towels on every adult cut, on Aldine Westfield Rd."; **Book on SQUIRE** + secondary "See prices"; trust strip with the SQUIRE and Google ratings ([site-copy](../content/site-copy.md) Home §1) | Answer *what, where, how good* in about 3 seconds, then give the first booking tap | 1 real hero photo: a finished fade in the chair, hot towel visible, shot vertically for phones. Never stock. | R, B |
| 2 | **Real work strip** (moved high per SEO plan §1 change after Morgan's review) | Horizontal swipe of 6–8 cut photos, each captioned with style and barber ("Low taper · Johnny"), each linking to its service page. Ends with "See the gallery →" | Beat Dream Chasers' strongest asset (its per-barber portfolio) on the first screen-and-a-half | 6–8 consented fade/beard photos, square crop | R, B, U |
| 3 | **Prices at a glance** | 3 adult tier cards: $43 Hair Cut 45 min · $53 Haircut + Beard Line Up 45 min · $63 Haircut + Beard Shape Up 60 min. Each card lists inclusions ("Hot towels", "Razor detail") and has its own **Book this**. Link to the full menu | Justify the premium with inclusions before the visitor can compare on price (ICP §1) | Owner-confirmed inclusions per tier | R, U |
| 4 | **Kids & Family** | Kids Cutz $33 · 30 min · ages 5–15; "Booking for you and your son? Here's how →" (links the kids page anchor `#dad-and-son`) | Give Family Dad a clear entry on the home page | 1 consented kid-cut photo (guardian consent) | D |
| 5 | **Meet Johnny** | Portrait, 2–3 sentence approved story, 🇵🇷 heritage line, "Book with Johnny" (his SQUIRE link). If other barbers are confirmed: small cards with name, photo and own booking link | Make the barber the reason to choose the shop; mirror the Dream Chasers "book beside each barber" pattern | Johnny portrait (real), approved bio, barber list | B, R |
| 6 | **Evening booking band** | "Thinking about tomorrow? Book tonight, in under a minute, on your phone." plus Book | Capture the ~25% of bookings made 6 PM–midnight (ICP §3) without promising a slot | None. Copy only (wording guardrail in §3.3) | R, U |
| 7 | **Plan your visit** | Address in text, hours, embedded Google Map of the address, Directions, Call, "Coming from Atascocita, Kingwood, Spring or IAH? → Visit page" | Answer "where is the shop?" in text (SEO plan §4 home brief) | Exterior/entrance photo for wayfinding | All, U especially |
| 8 | **Reviews** | 2–3 attributed quotes, each labelled "Google" or "SQUIRE" with date and a link to the source. "Read more reviews →". No star schema | Social proof without merging platform counts | Permission for each quote | R, U |
| 9 | **FAQ (short)** | 4 questions: how to book, walk-ins, what's included, ages for kids. Each answers in 1–2 sentences and links to the page that owns the answer | AEO direct answers; remove booking friction | Owner-approved answers (walk-in policy pending) | All |
| 10 | Footer | §1.3 | | | |

### 2.2 Services menu: `/services/` and `/es/servicios/` (owns "haircut prices Humble")

| # | Section | Content | Job | Needs | Persona |
|---|---|---|---|---|---|
| 1 | Header + H1 `Services, prices and what is included` | Sub "Every adult cut includes hot towels." Book | Set the premium frame immediately | — | R, U |
| 2 | **Adult menu table** | Columns: Service · Time · Price · Included · [Book]. Rows: Hair Cut, Haircut + Beard Line Up, Haircut + Beard Shape Up. The $63 row carries a "Full service" tag | One accessible table with prices visible before SQUIRE (Dream Chasers hides standard prices) | Live SQUIRE names, prices, inclusions and per-service URLs | R, U |
| 3 | **Line Up vs Shape Up explainer** | 2-column comparison: "Line Up = clean outline and edges" vs "Shape Up = full reshaping of length and form" (Johnny's wording), with 2 side-by-side photos | Prevent wrong-service bookings; upsell to $63 honestly | Johnny's definitions plus a photo pair | U, R |
| 4 | **Kids** | Kids Cutz row ($33 / 30 min / ages 5–15) plus a link to the kids page | Route Family Dad | — | D |
| 5 | **Quick services** | Line Up Only $23 · Beard Line Up $25 · Beard Shape Up $35 · Eyebrows $10 (`#eyebrows` / `#cejas`), each with Book | Small tickets and add-ons; eyebrows as an easy add-on (ICP §8) | Reconcile the $23 line-up copy conflict (research baseline) | R |
| 6 | **Booking policies** | Late, cancel, payment, walk-ins (only the ones approved) | Remove friction and no-shows | Owner policies | All |
| 7 | **Not offered** (one line) | "We focus on men's and kids' cuts and beard work." No list of excluded services | Politely filter non-ICP visitors (ICP §6) without negative copy | — | — |
| 8 | Book band + footer | | | | |

### 2.3 Service detail template: haircuts, fades, haircut-beard (and beard-grooming / line-up if their gates pass)

Shared order (SEO plan §4 service H2 pattern): breadcrumb → **H1 `[Service] in Humble`** + price/time chip + Book (above the fold) → *Is this for you?* → *What's included & price* → *Real examples* (3–6 photos) → *Compare options* (adjacent tiers) → *Before you come* → *Questions* (2–4) → *Book with Johnny* card → footer.

- **`/services/fades/`** (vs Jeremy's fade page): skin / low / taper visual comparison using **our own photos labelled by barber**. It answers "Is a skin fade the same as a taper?" in one sentence, reviewed by Johnny. It states which SQUIRE service to book: Hair Cut, with no fade surcharge invented. Upkeep answer: Johnny's advice, not ICP estimates. Personas: R, B.
- **`/services/haircut-beard/`**: the $53 vs $63 decision is the whole page. It shows a decision row ("Keeping your shape? Line Up. Changing it or growing it out? Shape Up.") and before/after pairs. Personas: U, R.
- **`/services/haircuts/`**: the $43 cut: the hot-towel ritual step by step ("towel → cut → razor detail → finish"), shown with 3 process photos. This page is where the premium experience becomes tangible. Personas: R, U.

### 2.4 Kids: `/services/kids-haircuts/` and `/es/servicios/cortes-para-ninos/`

1. H1 `Kids haircuts in Humble` + chip "Ages 5–15 · 30 min · $33" + **Book Kids Cutz**. *Job:* answer eligibility instantly. *D.*
2. **Book for you and your son** `#dad-and-son`: the 3-step path in §3.4, with **Book Dad's cut** and **Book Kids Cutz** buttons side by side. *Job:* make booking for two easy (the ICP's main ask from this persona). *D.*
3. **What to expect**: patient barber, about 30 minutes, the parent stays (the parent policy must be confirmed). 1–2 consented kid photos. *D.*
4. **Back-to-school / Saturdays** band: "Saturdays and back-to-school weeks fill first. Book ahead." Shown seasonally (Jul–Aug, Dec). *D.*
5. Questions (ages, under-5s are not offered, what to bring) → footer.

### 2.5 Book: `/book/` and `/es/reservar/` (owns "book P.R. Barber Studio")

1. H1 `Book your appointment on SQUIRE` + the main **Book on SQUIRE** button. *Job:* the handoff. *All.*
2. **Pick your service** list: each service links directly to its SQUIRE service URL. *Job:* fewer taps and correct service selection.
3. **Book with your barber**: Johnny (plus confirmed barbers) with individual links. *R* (wants "his usual barber and slot").
4. **Booking for two?** Link to `#dad-and-son`. *D.*
5. **How SQUIRE works (2 steps)**, with a phone screenshot of the owner's real SQUIRE flow: "choose service and time → confirm with your phone number." Also note that the page *leaves our site*.
6. **Trouble booking?** Call · text (if approved) · Directions. *All.*
7. Policies (same approved set as the menu).

### 2.6 Visit: `/visit/` and `/es/visitanos/`

H1 `Visit P.R. Barber Studio in Humble` → address in large text with **Directions** and **Call** buttons → embedded Google Map of the address (lazy-loaded) with a Directions link → hours table, with today's hours highlighted → exterior and entrance photos plus parking notes (approved only) → **Coming from nearby** (short honest drive notes from Atascocita, Kingwood, Spring and IAH, approved by the owner; this is where area content lives until an area page passes its gate) → Book band. *Personas:* all; **U** is driven by the nearby section.

### 2.7 About: `/about/` and `/es/nosotros/` (owns "Johnny Cuevas barber")

H1 `Meet Johnny Cuevas` → portrait + **Book with Johnny** → approved story (Puerto Rico roots, how he got started, how he cuts) → *How Johnny works* (3 short principles that answer ICP pain points: on-time, consistent, not rushed) → Johnny's work grid (links to the gallery) → the shop (interior photo, music and culture, 🇵🇷) → other barbers, each with a booking link (if confirmed) → Book band. *Personas:* **B** first, then R.

### 2.8 Gallery: `/gallery/` and `/es/galeria/`

H1 `Haircuts and beard work from our shop` → filter chips (Fades · Beard · Kids*) → photo grid. Every caption names style, barber and service and links to that service ("Skin fade · Johnny · Book a Hair Cut →"). *Kids only with guardian consent. No AI or stock images, ever. *R, B, U.*

### 2.9 Reviews: `/reviews/` and `/es/opiniones/`

H1 `Customer reviews` → **Google** section (quotes plus a "Read on Google" link) → **SQUIRE** section (quotes plus a link to SQUIRE) → "Been in? Share your experience on Google" (verified link and QR) → Book. Counts are never merged across platforms, and no rating schema is used (SEO plan §5).

### 2.10 FAQ: `/faq/` and `/es/preguntas-frecuentes/`

H1 `Questions before your visit` → grouped: Appointments · Choosing a service · Family · Location. Each answer has a direct first sentence, then a link to the page that owns it, then Book. Spanish-language and walk-in answers appear only after the owner confirms them.

### 2.11 Area pages (conditional)

The SEO plan §4 area template is used only after the gate passes. The layout reuses the Visit template, with the H1 `Visiting our Humble barbershop from [Area]` and a "Visit our Humble shop" banner at the top. The page never implies a branch.

---

## 3. Conversion design

### 3.1 "Book on SQUIRE" everywhere

- **Above the fold on every page** at 360×640: the hero or H1 block always contains the red Book button. On service pages it deep-links to that service's SQUIRE URL. On About it links to Johnny's SQUIRE profile.
- **Repeated** after the price/inclusion content, in a closing Book band before the footer, and in the footer.
- **Label:** EN "Book on SQUIRE"; ES "Reserva en SQUIRE". Per-service variants: "Book this cut", "Reservar este corte". The label always says SQUIRE so the visitor knows they are leaving the site.
- **Event tagging:** every Book link carries `cta_location` (header / hero / service / footer / booking_page / sticky) and `service_id` for the GA4 `squire_booking_click` event (SEO plan §9). **⚑ Flag:** `sticky` is a new `cta_location` value; see §8.

### 3.2 Sticky mobile action bar (<1024 px)

```
┌─────────────────────────────────────────────┐
│ [📞 Call]  [📍 Directions]  [ BOOK ON SQUIRE ]│  64 px + safe-area inset
└─────────────────────────────────────────────┘
       ~22%          ~22%           ~56% (red)
```

- Fixed to the bottom, appears after the hero's own Book button scrolls out of view (so two identical buttons never show at once), and stays visible from then on. Icon + text labels; every target is ≥48×48 px.
- `body` gets matching bottom padding so the bar never covers content, focus rings or the footer. The bar is hidden while the on-screen keyboard is open. It does not animate in a way that causes layout shift.
- On `/book/` the bar shows **Call · Directions** only, because the page is already the booking handoff.
- Call = `tel:` link (`click_to_call` event). Directions = Google Maps directions URL built from the approved place or CID (`directions_click` event).

### 3.3 Evening booking messaging

- Home §6 band, plus a line under every Book band: **"Book anytime: SQUIRE takes bookings 24/7."** / **"Reserva a cualquier hora. SQUIRE está abierto 24/7."**
- **Time-aware variant (progressive, optional):** from 6 PM to midnight local time, the hero sub-line swaps to "Planning tomorrow? Grab your spot tonight." The default copy renders server-side; the swap is client-side and must not change layout.
- **Guardrail:** do not say "Book tonight for tomorrow" or imply next-day availability unless the owner confirms it (SEO plan §1 forbids unsupported availability offers). **⚑ Flag** in §8: the ICP's suggested line conflicts with that rule.

### 3.4 Dad + son booking path

SEO plan rule: this is a scheduling use case, not a bundle or discount. The design:

1. **Entry points:** the home Kids section, the menu kids row, the `/book/` "Booking for two?" block and the FAQ all link to `/services/kids-haircuts/#dad-and-son`.
2. **On-page steps** (the wording is final only after the owner tests SQUIRE):
   1. "Book your cut first": **[Book Dad's cut]** (Hair Cut service link).
   2. "Book Kids Cutz for the slot right after yours, same barber": **[Book Kids Cutz]**.
   3. "Running into trouble? Call us and we'll line them up": **[Call]**.
3. **If SQUIRE supports multi-guest or add-a-guest booking,** replace steps 1–2 with a single "Book for 2" link. The owner or Isa tests this (asset checklist §6).
4. Show the total as plain information ("Dad's cut + Kids Cutz = $76"), not as a deal.

### 3.5 Click-to-call and directions

- Phone appears in the header menu, the sticky bar, the Visit hero, the footer and the "Trouble booking?" block. On desktop it is a plain text number (no `tel:` dead end).
- Directions links to Google Maps for the verified pin. On iOS the link can offer Apple Maps (see §7). The map is a keyless Google Maps embed of the street address, lazy-loaded so it costs nothing until the visitor scrolls to it (board 2026-11-30; it replaced the planned static image).
- The phone number is shown and labelled as "Call", not "Book", so call actions and booking clicks stay separate (SEO plan §8, Gentleman's Quarters row).

---

## 4. Brand direction

### 4.1 Two directions; recommendation: **A**

| | **A: "Night Shift Boricua" (recommended)** | B: "Clean Studio" |
|---|---|---|
| Feel | Dark charcoal canvas, warm off-white type, PR flag red for action, flag blue as a link/accent. Feels like the shop at night: music, towels, culture | Light bone background, charcoal type, red CTA, minimal flag use |
| Why it books | Cut photos (dark capes, skin fades) pop on dark backgrounds, and the portfolio is our strongest asset. Dark UI is comfortable on a phone at 10 PM, when about a quarter of bookings happen. The red CTA is the single brightest thing on screen | Familiar, reads "clinic-clean", easier for long-form FAQ |
| Risk | Must hold contrast discipline (below) | Looks like every Wix/Squarespace template in the research set; 🇵🇷 identity becomes an afterthought |

**Direction A tokens** (contrast checked with WCAG 2.x formula):

| Token | Hex | Use | Contrast |
|---|---|---|---|
| `ink` (bg) | #121417 | Page background | — |
| `bone` (text) | #F5F2EA | Body/heading text on ink | 16.5:1 ✓ |
| `muted` | #B8B3A7 | Secondary text on ink | 8.8:1 ✓ |
| `pr-red` | #C8102E | **CTA fill only**, with white text | White on red 5.9:1 ✓ (AA). Red vs ink edge 3.1:1 ✓ (non-text 3:1). **Never red text on ink** (3.1:1 ✗) |
| `pr-blue-light` | #6FA3F5 | Links and focus ring on ink | 7.2:1 ✓ |
| `pr-blue` | #0B4FA8 | Badges/fills with white text; links on light sections | White on it 7.8:1 ✓; on bone 7.0:1 ✓ |
| `brass` | #E8C77A | Sparse premium accents (price chips, "hot towel" tag) | 11.3:1 on ink ✓ |

Light sections (price table, FAQ) may invert to `bone` bg / `ink` text (16.5:1) for long reading. Red text on bone passes (5.3:1) but is still reserved for actions.

**Type:** one condensed display face for headings (e.g. Oswald or Barlow Condensed, 600) with sentence-case H1s, and a humanist sans for body (e.g. Inter or Source Sans 3). Both support Spanish diacritics. Body is 17 px minimum on mobile. Scale: 17 / 20 / 24 / 32 / 40 px, line-height 1.5 for body and 1.15 for display. The final fonts and the full spec arrive with the hi-fi designs.

### 4.2 🇵🇷 identity

- **Shows up as:** the flag emoji/mark beside the wordmark (it is already part of the Google/SQUIRE name, per ICP §1); a thin red-white-blue stripe divider used **once per page** (header underline or Book band edge); the flag's lone star as a small bullet glyph in lists; Johnny's story on About; real shop photos (music, flags, decor as they actually exist).
- **Not:** flag wallpaper, palm-tree or beach stock, caricature slang, or claims like "the only Puerto Rican barber" (AmbitionCuts / El Patio already uses PR identity; research §8).
- **Voice cue:** proud and welcoming to everyone. Most clients are expected to be non-PR Latino, Black and white neighbors (ICP §8), so the identity is a flavor, not a filter.

### 4.3 Premium hot-towel positioning

- Every adult price card and table row shows "Hot towels included" as a `brass` chip. The haircut page shows the ritual in photos (towel → cut → razor → finish).
- The frame is **inclusions and time**, not "best": "45 minutes. Not rushed." This answers the ICP's stated pain points (rushed barbers, inconsistent cuts).
- Never "only shop with hot towels" (The Culture, Faded and Eminence also offer them; research §5, §10, §11). Never compare prices against named competitors.

### 4.4 Bilingual voice

- **English:** short, confident, local. "Fresh fade, hot towel, out the door feeling right."
- **Spanish:** natural US Spanish (`es-US`), not literal translation, reviewed by a fluent reviewer. It uses **tú**, warm and direct: "Tu corte, a tu hora." Official SQUIRE service names stay in English with a Spanish explanation beside them ("Hair Cut: corte con toallas calientes").
- **No "Hablamos español" badge until the owner confirms staff language** (ICP §8 marks it low confidence). Until then the Spanish site *is* the welcome.
- Visible switch on every page. ES pages are complete mirrors (nav, FAQ, booking steps), never half-translated.

### 4.5 Photo style

Real shop only. Natural plus key light, chair-height angle, tight crops on fade transitions and line-up detail, consistent warm grade. Portrait-first (4:5) for phones and Instagram reuse. Every image carries a provenance note in the CMS (barber, date, consent). If a placeholder is needed during design, it is labelled **"PLACEHOLDER: not P.R. Barber Studio"** and never ships.

---

## 5. How our pages beat the ranked competitors

All competitor observations come from the [research](../research/competitor-analysis.md) (Nov 28, 2026, source HTML; mobile visuals and speed were not measured).

### 5.1 Dream Chasers: #1 organic, #4 map pack (primary benchmark)

| What they have (research) | Where they fall short (research) | Our page and how it beats them |
|---|---|---|
| Per-barber portfolio with a booking link beside each barber (`/theteam`) | "Book Now" goes to the team page, an extra step before scheduling | Home §2 work strip on the first screen plus About/barber cards with direct SQUIRE links. Every caption links to the service, so the visitor reaches booking in one tap, not two |
| Address and hours on home | Brand-only title, empty meta description, multiple H1s including an empty one | Descriptive local title/H1 on every page (SEO plan §4), one H1 per page |
| Named services incl. kids | **Standard prices and durations not shown** on owned pages | Prices, times and inclusions visible on home §3 and in the menu table before SQUIRE |
| LocalBusiness schema | Address as a string, empty hours entries, suite missing | Validated HairSalon graph with structured PostalAddress and hours (SEO plan §5) |
| — | No Spanish path, FAQ or kids decision page found | Full `/es/` mirror, FAQ answers, kids page with a dad + son path |

### 5.2 Jeremy's: #2 organic (service-content benchmark)

| What they have | Where it falls short | Our page and how it beats them |
|---|---|---|
| Dedicated `/services/fades/` with explanations, prices, FAQ schema; services/FAQ/blog nav | English only; long H1; booking platform unclear | `/services/fades/` **plus** `/es/servicios/degradados/`; our own labelled photos by barber; a one-line "what to book" instruction that deep-links to the exact SQUIRE service |
| Early, repeated booking links and call/directions | $10 peak surcharge and fade pricing tiers add decision friction | One flat clear menu (fade = Hair Cut, $43, no invented surcharge); sticky bar keeps Book, Call and Directions under the thumb at all times |
| 314 directory-reported Google reviews | Not something a site design can beat | We don't try to match it on-page. Reviews page + Google review QR feed SEO plan §7's review program |
| Blog (cost, frequency, tipping, walk-ins) | We should not race a blog at launch | Answer the same questions *on the pages that convert* (menu, FAQ, service pages); blog stays P2 (SEO plan backlog J) |

### 5.3 The other five ranked sites (one line each)

- **HTX Barber School (pack 1):** a school with no consumer booking flow. We beat it with a clear consumer "book a cut" intent on every page.
- **Styles by Ericka (pack 2):** no home H1, template titles, and an empty native booking page. We have one H1, one tested SQUIRE path, and full EN/ES.
- **Gentleman's Quarters (pack 3):** first "Schedule" CTA is a phone call and prices are unreadable. Our Book is online-first with a readable price table; Call is a separate action.
- **Elohim (organic 3):** returned an almost empty JS shell to our crawler (audit incomplete). We serve all core content in HTML, crawlable without JS (§7).
- **Whisper Chair (organic 4):** barber booking is mixed with speakeasy reservations and membership. Our navigation is haircut-first with a single booking destination.

---

## 6. Owner content and asset checklist

The owner (Johnny) supplies these items. Marketing (Riley and Sam) collects them in one fact sheet. Items marked ★ block launch.

**Facts (confirm, then reuse everywhere)**
- [ ] ★ Exact public business name and how the 🇵🇷 appears; suite number (110?); canonical phone; Google Maps pin/CID
- [ ] ★ Regular hours plus holiday hours; is the shop open Saturday, and how late on weekdays?
- [ ] ★ Live SQUIRE shop URL, Johnny's URL, and **per-service booking URLs**; the "Exclusive Cutz" alias on SQUIRE (keep, rename or redirect?)
- [ ] ★ Current menu: names, prices, durations and **inclusions per tier** (what exactly is "hot towel, razor" vs "full service"?); fix the $23 line-up description conflict
- [ ] ★ Domain name (owned or to buy); any legacy website to redirect
- [ ] Policies: late, cancellation, no-show, deposit/payment methods, walk-ins (yes/no/when)
- [ ] Parking, entrance and accessibility details
- [ ] Social handles to link (Instagram, Facebook, TikTok)

**ICP §8 confirmations (each one changes copy)**
- [ ] Do Johnny and the other barbers cut in Spanish? (unlocks "Hablamos español" and the FAQ answer)
- [ ] ★ Barber list: names, photos, individual SQUIRE links, and specialties (ICP estimates 1–2 others)
- [ ] Kids: confirm ages 5–15, whether a parent must stay, and **test booking Dad + Kids back-to-back on SQUIRE** (does SQUIRE allow 2 guests in one booking?)
- [ ] Busiest and slowest days/times (for the evening-booking and Saturday messaging)
- [ ] Rough client mix and where they drive from (validates the "Coming from nearby" copy and area gates)
- [ ] Which service sells most, and whether a dad + son bundle or membership is real (we show none until confirmed)
- [ ] Is next-day booking usually available? (decides whether "Book tonight for tomorrow" can be used)

**Story and voice**
- [ ] ★ Johnny bio: PR roots, how long he has been cutting, why he opened the shop, 3 things he never compromises on. A 15-minute recorded call is fine; Sam can write it up
- [ ] Approval of heritage wording and any credentials (license, years) — publish nothing unverified

**Photos (real, with consent; phone photos are OK if sharp and well lit)**
- [ ] ★ Hero: one vertical shot of a finished fade in the chair, hot towel visible
- [ ] ★ 12–20 recent cuts: skin, low and taper fades, line-ups, beard line-up vs shape-up before/after pairs; note the barber for each
- [ ] ★ Johnny portrait (plus portraits of other barbers)
- [ ] ★ Exterior and entrance (for wayfinding), interior/chair, the hot-towel step
- [ ] 2–4 kid cuts **with written guardian consent**
- [ ] Signed photo-consent template from clients (Marketing to provide)

**Proof**
- [ ] 3–6 review quotes the owner is happy to feature, with source (Google or SQUIRE) and permission; verified Google review link/QR

---

## 7. Technical notes for Isa

**Mobile first**
- Design and build at 360 px first; breakpoints at 600 / 1024 / 1280. No horizontal scroll at 320 px. Tap targets ≥48 px; visible focus ring in `pr-blue-light`; respect `prefers-reduced-motion`.
- All core content (H1, prices, NAP, FAQ answers, links) must be present in the **server-rendered HTML** (static or SSR). Do not repeat Elohim's empty JS shell. Use real `<a href>` for every CTA.
- Sticky bar behavior as in §3.2 (bottom padding, hidden while the keyboard is open, no CLS). Book links open SQUIRE in the same tab. **⚑ Isa to test** whether SQUIRE breaks inside in-app browsers (Instagram/Facebook).

**Performance budget (mobile, per page, first load)**
| Item | Budget |
|---|---|
| LCP / INP / CLS (p75 field; lab on Moto G-class throttling) | ≤2.5 s / ≤200 ms / ≤0.1 (SEO plan §5) |
| Total transfer before user interaction | ≤500 KB (gallery: ≤500 KB above the fold, rest lazy-loaded) |
| Hero image (AVIF, WebP fallback, sized `srcset`) | ≤120 KB, preloaded, `fetchpriority="high"`, never lazy |
| JavaScript (compressed) | ≤60 KB own JS; site works fully without JS except the evening sub-line swap |
| Fonts | ≤2 WOFF2 files, Latin + Latin-Ext subset (Spanish), `font-display: swap`, preload display face |
| Third parties | GA4 + Clarity loaded after consent/idle; **no SQUIRE iframe/widget**; the only iframe is the lazy Google Maps embed of the address (Home §9, Visit §2) |
| Images | Explicit width/height or aspect-ratio on all images; captions are text, not baked into images |

**Schema placement (from SEO plan §5; `@id`s are shared across EN/ES)**
| Page(s) | JSON-LD |
|---|---|
| `/`, `/es/` | HairSalon `#business` (full NAP, hours, geo, approved sameAs) + WebPage |
| `/visit/`, `/es/visitanos/` | HairSalon `#business` (full or by reference) + WebPage + BreadcrumbList |
| `/services/`, `/es/servicios/` | Service + Offer per visible menu item, `provider` → `#business` + BreadcrumbList |
| Service and kids pages | Service + Offer for that service (fades reference the Hair Cut service; no fade SKU) + BreadcrumbList; optional FAQPage only matching visible Q&A |
| `/about/`, `/es/nosotros/` | Person `#johnny` (`worksFor` → `#business`) + WebPage + BreadcrumbList |
| `/gallery/` | WebPage + optional ImageObject; no ratings |
| `/reviews/` | WebPage only. **No Review/AggregateRating** |
| `/faq/` | WebPage + optional FAQPage matching visible text |
| `/book/` | WebPage + BreadcrumbList |
| Area pages (if gated in) | WebPage referencing the same `#business`; no new LocalBusiness |

**Other build requirements (summary, full detail in SEO plan §4–5):** `lang="en-US"` / `es-US`; self-canonical per language; reciprocal hreflang + x-default on published pairs only; a sitemap of published canonical URLs only; GA4 events `squire_booking_click`, `click_to_call`, `directions_click` with the parameters in SEO plan §9 and no PII.

**Design handoff next:** after review, I'll deliver mobile hi-fi designs for Home, Services, Kids, Book and Visit (EN + ES), with component specs (buttons, price card, menu table, sticky bar, photo caption, FAQ item) and states (default, hover, focus, active, disabled). I'll review the built pages against them before launch.

---

## 8. Flags for the board (not changed in this doc)

1. **"Book tonight for tomorrow" (ICP §7) vs no next-day promise (SEO plan §1).** I used "Book anytime, 24/7" until the owner confirms next-day availability is typical.
2. **New `cta_location` value `sticky`** for the mobile bar, beyond the SEO plan §9 enum (header, hero, service, footer, booking_page). It is needed to measure the sticky bar. Sam and Isa should add it to the instrumentation contract.
3. **"Kids & Family" nav item** added to the SEO plan §4 header set. It links the existing `/services/kids-haircuts/` URL; no new URL is created.
4. **`/visit/` treated as launch-critical with ES** (task minimum was home/services/booking). It holds directions and nearby-area content, and the SEO plan already marks it P1.
5. No slug or keyword→URL changes. All URLs match SEO plan §3.
