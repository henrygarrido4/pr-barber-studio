# P.R. Barber Studio page layouts (v1)

Prepared November 29, 2026 by Avery. Reviewer: Morgan. Build owner: Isa. Uses the components in [design-system.md](design-system.md) (§ numbers below are that doc's §4 components unless marked **WS**, which means [website-structure.md](../plans/website-structure.md)). Image slot IDs (`W-…`, `S-…`, `A-…`) are defined in [image-plan.md](image-plan.md).

**How to read each table.** `#` is the on-page order. **WS row** is the wireframe row or step in website-structure §2 that the section implements, so content, copy direction and persona come from there. **Surface** is the section class: `L` = `.surface-light` (cream), `S` = `.surface-sand`, `D` = `.surface-dark` (espresso). Adjacent sections alternate L/S ↔ D, following Design 2's banding.

**Global frame on every page (not repeated below):** Header (§4.2) at the top · CTA band (§4.9, with the one 🇵🇷 stripe) · Footer (§4.12) · Sticky mobile bar (§4.11) below 1024 px. Every page has exactly one H1, and a Book button above the fold at 360×640 (WS §3.1).

## 0. Pages and ES mirrors

Every ES page mirrors its EN section order exactly, with the ES labels from WS §1.2 and §4.4. The language switch links to the equivalent page, never to the other home page. Slugs come from the SEO plan via WS §1.1, unchanged.

| Page | EN slug | ES slug | Status (WS §1.1) | Section list |
|---|---|---|---|---|
| Home | `/` | `/es/` | L | §1 |
| Services menu | `/services/` | `/es/servicios/` | L | §2 |
| Haircuts | `/services/haircuts/` | `/es/servicios/cortes/` | P1b | §3 |
| Fades | `/services/fades/` | `/es/servicios/degradados/` | P1b | §4 |
| Haircut + beard | `/services/haircut-beard/` | `/es/servicios/corte-y-barba/` | P1b | §5 |
| Kids haircuts | `/services/kids-haircuts/` | `/es/servicios/cortes-para-ninos/` | P1b (launch if owner confirms dad + son steps) | §6 |
| Book | `/book/` | `/es/reservar/` | L | §7 |
| Visit | `/visit/` | `/es/visitanos/` | L | §8 |
| About | `/about/` | `/es/nosotros/` | P1b | §9 |
| Gallery | `/gallery/` | `/es/galeria/` | P1b | §10 |
| Reviews | `/reviews/` | `/es/opiniones/` | P1b | §11 |
| FAQ | `/faq/` | `/es/preguntas-frecuentes/` | P1b | §12 |

Not built in this phase: `/services/beard-grooming/`, `/services/line-up/` and every `/areas/…` page (conditional gates, WS §1.1). No `/locations/`, `/team/`, `/blog/` or `/pricing/` URLs.

**Inner-hero backgrounds (decorative AI atmosphere, overlay `rgb(23 17 12 / .85)`, `alt=""`):** Services, service detail pages and Book use `A-tools`; FAQ and Reviews use `A-chair`; Visit, About and Gallery stay plain espresso, because those pages describe the real place and a generic image there could read as the shop. Until images are approved, every slot uses `.atmo-fallback`.

**Page templates in Astro:** `HomeLayout` (home only: transparent header + curved hero) and `PageLayout` (all others: solid header + compact hero §4.3B). Service pages share a `ServiceDetail` template (§3–5 below use it).

---

## 1. Home: `/` · `/es/`

| # | Section | WS row | Component(s) | Surface | Images | Notes |
|---|---|---|---|---|---|---|
| 1 | Hero | 2.1 #1 | Hero A (§4.3A), curved bottom edge, trust pill | D (photo bg) | `A-hero-bg` (AI atmosphere or `.atmo-fallback`) + `W-hero` (real) in 4:5 frame | H1 EN `Haircuts and beard grooming in Humble` / ES `Cortes de cabello y arreglo de barba en Humble`. Buttons: Book on SQUIRE (`hero`), See prices (→ `#prices`). Trust pill hidden until the owner confirms the SQUIRE count |
| 2 | Real work strip | 2.1 #2 | Section heading (§4.4, centered; eyebrow "Real work" / "Trabajo real") + work-strip variant of Image tile (§4.6) | L | `W-strip-1…8` | Horizontal scroll-snap on mobile, 4-up grid ≥1024 (8 tiles = 2 rows). Ends with "See the gallery →". Captions are text |
| 3 | Services tiles | 2.1 #3 (entry) | Image tile 3-up, **straddle layout** (§4.6) | D → L split | `S-haircuts`, `S-fades`, `S-haircut-beard` | Eyebrow "Services" / H2 "Cuts, fades and beard work". Each tile links to its service page with "From $43 · 45 min" line. (Design 2 "Barber Services" pattern; replaces nothing in WS, it routes to the P1b pages. Hide a tile whose page isn't published yet and link `/services/` instead) |
| 4 | Prices at a glance | 2.1 #3 | Section heading + 3 Service cards (§4.5) | L | none (icons) | `id="prices"`. $43 Hair Cut · $53 Haircut + Beard Line Up · $63 Haircut + Beard Shape Up ("Full service" chip). Each has Book this (`service`). Link "Full menu →" `/services/`. Prices/inclusions from the owner-confirmed menu |
| 5 | Kids & Family | 2.1 #4 | Feature split, simplified (§4.16): photo left, text right | S | `S-kids` (guardian consent gate; else "Photo coming soon" box) | Chip "Ages 5–15 · 30 min · $33"; link "Booking for you and your son? Here's how →" `/services/kids-haircuts/#dad-and-son`; Book Kids Cutz |
| 6 | Meet Johnny | 2.1 #5 | Split: portrait + D1 offset-frame card (white card on dark band, brass offset block) | D | `P-johnny` (owner portrait; until supplied, monogram card "PR" on `--espresso-2`) | 2–3 sentence approved story, 🇵🇷 heritage line, Book with Johnny (Johnny's SQUIRE link). Barber cards only if confirmed |
| 7 | Evening booking band | 2.1 #6 | CTA band variant (§4.9) **without** the stripe (the stripe is used once, on the closing band) | S | none | "Thinking about tomorrow? Book tonight, in under a minute, on your phone." No next-day promise |
| 8 | Plan your visit | 2.1 #7 | Section heading (left) + 2 columns: NAP text + hours (leader rows) / static map image link | L | `P-map` (static map image), `P-exterior` (owner photo; else omit) | Call + Directions ghost buttons; "Coming from Atascocita, Kingwood, Spring or IAH? → Visit page" |
| 9 | Reviews | 2.1 #8 | Testimonial band (§4.8) | D (texture) | `A-texture` (AI or fallback) | 2–3 attributed quotes with platform + date + source link. "Read more reviews →" `/reviews/`. No stars schema |
| 10 | FAQ (short) | 2.1 #9 | Section heading (left) + 4 FAQ items (§4.10), narrow container | L | none | How to book · Walk-ins (only once the owner confirms the policy; otherwise swap for "How long does a cut take?") · What's included · Ages for kids. Each answer links to its owner page |
| 11 | Closing Book band | 1.3 / 3.1 | CTA band (§4.9) with 🇵🇷 stripe | D (`--espresso-2`) | none | Then footer |

## 2. Services menu: `/services/` · `/es/servicios/`

| # | Section | WS row | Component(s) | Surface | Images | Notes |
|---|---|---|---|---|---|---|
| 1 | Hero | 2.2 #1 | Inner hero (§4.3B) | D | none | H1 `Services, prices and what is included`; sub "Every adult cut includes hot towels." (owner confirms inclusions); Book on SQUIRE (`hero`, `general`) |
| 2 | Adult menu | 2.2 #2 | Section heading + Price list (§4.7), one column, `<table>` | L | none | Rows: Hair Cut · Haircut + Beard Line Up · Haircut + Beard Shape Up ("Full service" chip). Each row has Book this (`service`) |
| 3 | Line Up vs Shape Up | 2.2 #3 | Two-column compare: 2 photo frames (§4.15) with definitions under each; stacks on mobile | S | `S-lineup-pair` (owner before/after pair; none on file yet → "Photo coming soon" boxes) | Johnny's wording for the two definitions |
| 4 | Kids | 2.2 #4 | Price list single row + link-arrow to kids page | L | none | Kids Cutz $33 · 30 min · ages 5–15 |
| 5 | Quick services | 2.2 #5 | Price list (§4.7), **two columns ≥1024** (D2 pattern) | D | none | Line Up Only $23 · Beard Line Up $25 · Beard Shape Up $35 · Eyebrows $10 (`id="eyebrows"` / `id="cejas"`). Fix the $23 description first (owner) |
| 6 | Booking policies | 2.2 #6 | 2×2 feature grid of mini-cards (§4.16 cards only, no image) | S | none | Only owner-approved policies; omit a card rather than invent one |
| 7 | Not offered | 2.2 #7 | One centered line, `--stone` | S (continues) | none | "We focus on men's and kids' cuts and beard work." |
| 8 | Closing Book band | 2.2 #8 | CTA band | D | none | |

## 3. Haircuts: `/services/haircuts/` · `/es/servicios/cortes/` (ServiceDetail template)

| # | Section | WS ref | Component(s) | Surface | Images |
|---|---|---|---|---|---|
| 1 | Hero: breadcrumb, H1 `Haircuts in Humble`, chip "$43 · 45 min · Hot towels", Book this (`service`, `hair_cut`) | 2.3 | Inner hero (§4.3B) with right photo ≥1024 | D | `W-haircuts-hero` |
| 2 | Is this for you? | 2.3 | Section heading + 3 short bullets (star bullets) | L | none |
| 3 | What's included & price: the hot-towel ritual "towel → cut → razor detail → finish" | 2.3 haircuts | Feature split (§4.16): process photo + 2×2 step cards | S | `P-ritual-1…3` (owner process photos; until then the split uses `A-towel` as a **decorative** background panel with "Photo coming soon" frames — never AI presented as the step) |
| 4 | Real examples (3–6) | 2.3 | Image tile grid, caption below (work-strip style, 2 cols mobile / 3 desktop) | L | `W-haircuts-1…4` |
| 5 | Compare options | 2.3 | 3 Service cards (§4.5): $43 / $53 / $63, the current one marked with a "You're here" chip; cards stay `--paper` for readability | S | none |
| 6 | Before you come | 2.3 | Narrow text block, 3 bullets | L | none |
| 7 | Questions (2–4) | 2.3 | FAQ items (§4.10) | L (continues) | none |
| 8 | Book with Johnny card | 2.3 | Barber card: portrait (or monogram) + name + Book with Johnny | D | `P-johnny` |
| 9 | Closing Book band | 3.1 | CTA band | D (`--espresso-2`) | none |

## 4. Fades: `/services/fades/` · `/es/servicios/degradados/` (ServiceDetail template)

| # | Section | WS ref | Component(s) | Surface | Images |
|---|---|---|---|---|---|
| 1 | Hero: breadcrumb, H1 `Fades in Humble`, chip "Booked as Hair Cut · $43 · 45 min", Book this (`hair_cut`) | 2.3 fades | Inner hero + right photo | D | `W-fades-hero` |
| 2 | Is this for you? | 2.3 | Text + bullets | L | none |
| 3 | Skin vs low vs taper (visual comparison) | 2.3 fades | 3 Image tiles, caption below, labelled by style + barber; one-line answer "Is a skin fade the same as a taper?" (Johnny-reviewed) above the tiles | L (continues) | `W-fade-skin`, `W-fade-low`, `W-fade-taper` |
| 4 | What's included & price + "what to book" line ("Book a Hair Cut. There's no fade surcharge.") | 2.3 fades | Single Service card centered + link to menu | S | none |
| 5 | Real examples (6) | 2.3 | Image tile grid (2/3 cols), caption below | D | `W-fades-1…6` |
| 6 | Compare options | 2.3 | 3 Service cards | S | none |
| 7 | Before you come (incl. upkeep: Johnny's advice) | 2.3 fades | Text block | L | none |
| 8 | Questions | 2.3 | FAQ items | L | none |
| 9 | Book with Johnny card | 2.3 | Barber card | D | `P-johnny` |
| 10 | Closing Book band | 3.1 | CTA band | D | none |

## 5. Haircut + beard: `/services/haircut-beard/` · `/es/servicios/corte-y-barba/` (ServiceDetail template)

| # | Section | WS ref | Component(s) | Surface | Images |
|---|---|---|---|---|---|
| 1 | Hero: H1 `Haircut and beard in Humble`, chip "$53 or $63 · 45–60 min", Book (goes to `/book/#services` until the visitor picks; or two buttons "Book Line Up $53" / "Book Shape Up $63") | 2.3 haircut-beard | Inner hero + right photo | D | `W-beard-hero` |
| 2 | **The decision row**: "Keeping your shape? Line Up. Changing it or growing it out? Shape Up." | 2.3 haircut-beard | Two Service cards side by side (stack on mobile), each with its own Book this | L | none |
| 3 | Before/after pairs | 2.3 haircut-beard | Compare frames (as services §3) | S | `S-lineup-pair` (owner pairs pending → "Photo coming soon") |
| 4 | Real examples (3–6) | 2.3 | Image tile grid | D | `W-beard-1` (only 2 real beard photos on file and the other is the hero; show what exists until the owner sends more, never pad with AI) |
| 5 | Before you come | 2.3 | Text | L | none |
| 6 | Questions | 2.3 | FAQ items | L | none |
| 7 | Book with Johnny card | 2.3 | Barber card | D | `P-johnny` |
| 8 | Closing Book band | 3.1 | CTA band | D | none |

## 6. Kids haircuts: `/services/kids-haircuts/` · `/es/servicios/cortes-para-ninos/`

| # | Section | WS ref | Component(s) | Surface | Images |
|---|---|---|---|---|---|
| 1 | Hero: breadcrumb, H1 `Kids haircuts in Humble`, chip "Ages 5–15 · 30 min · $33", Book Kids Cutz (`kids_cutz`) | 2.4 #1 | Inner hero + right photo | D | `S-kids` (guardian consent gate) |
| 2 | Book for you and your son `id="dad-and-son"` | 2.4 #2, 3.4 | Numbered 3-step list (Outfit 800 40 px step numbers in `--brass-deep`), **Book Dad's cut** + **Book Kids Cutz** primaries side by side (stack <600), step 3 Call ghost; info line "Dad's cut + Kids Cutz = $76" (plain text, not a deal) | L | none |
| 3 | What to expect | 2.4 #3 | Feature split (§4.16) | S | `S-kids`, `W-kids-2` (both consent-gated) |
| 4 | Back-to-school / Saturdays band (seasonal Jul–Aug, Dec) | 2.4 #4 | CTA band variant without stripe | D | none |
| 5 | Questions (ages, under-5s not offered, what to bring) | 2.4 #5 | FAQ items | L | none |
| 6 | Closing Book band | 3.1 | CTA band | D | none |

## 7. Book: `/book/` · `/es/reservar/`

| # | Section | WS ref | Component(s) | Surface | Images |
|---|---|---|---|---|---|
| 1 | Hero: H1 `Book your appointment on SQUIRE`, main Book on SQUIRE (`booking_page`), note "You'll leave our site to book on SQUIRE." | 2.5 #1 | Inner hero | D | none |
| 2 | Pick your service `id="services"` | 2.5 #2 | Price list (§4.7) with every service, each Book → its SQUIRE service URL | L | none |
| 3 | Book with your barber | 2.5 #3 | Barber cards (portrait/monogram + Book with Johnny) | S | `P-johnny` |
| 4 | Booking for two? | 2.5 #4 | Single row: text + link-arrow to `#dad-and-son` | S (continues) | none |
| 5 | How SQUIRE works (2 steps) | 2.5 #5 | Two numbered steps + phone-frame screenshot | L | `P-squire-flow` (owner's real SQUIRE screenshot) |
| 6 | Trouble booking? | 2.5 #6 | Replaces the CTA band: Call · Text (if approved) · Directions ghost buttons | D (`--espresso-2`, with 🇵🇷 stripe) | none |
| 7 | Policies | 2.5 #7 | 2×2 mini-cards (same approved set as the menu) | L | none |

Sticky bar here: Call · Directions only (§4.11).

## 8. Visit: `/visit/` · `/es/visitanos/`

| # | Section | WS ref | Component(s) | Surface | Images |
|---|---|---|---|---|---|
| 1 | Hero: H1 `Visit P.R. Barber Studio in Humble`; address in `--t-h2` text; Directions + Call as ghost buttons and Book on SQUIRE as the only red (primary) button | 2.6 | Inner hero | D | none |
| 2 | Map | 2.6 | Static map image (linked to Google Maps directions, `directions_click`), 16:9 mobile / 21:9 desktop, radius `--r-2` | L | `P-map` |
| 3 | Hours | 2.6 | Leader rows (footer hours pattern), today highlighted | L (continues) | none |
| 4 | Finding us: exterior, entrance, parking notes | 2.6 | Feature split (§4.16) | S | `P-exterior`, `P-entrance` (owner photos; section shows text only until they exist) |
| 5 | Coming from nearby | 2.6 | 4 mini-cards: Atascocita · Kingwood · Spring · IAH, each a short owner-approved drive note | D | none |
| 6 | Closing Book band | 2.6 | CTA band | D (`--espresso-2`) | none |

## 9. About: `/about/` · `/es/nosotros/`

| # | Section | WS ref | Component(s) | Surface | Images |
|---|---|---|---|---|---|
| 1 | Hero: H1 `Meet Johnny Cuevas`, Book with Johnny (Johnny's SQUIRE link) | 2.7 | Inner hero, portrait right ≥1024 (above the H1 on mobile at 4:5, max 60vh) | D | `P-johnny` (monogram card until supplied) |
| 2 | Johnny's story (PR roots, how he started, how he cuts) | 2.7 | Narrow text block with a pull quote (Outfit 700 `--t-h2` in `--brass-deep`) | L | none |
| 3 | How Johnny works (3 principles: on time, consistent, not rushed) | 2.7 | Feature split (§4.16), 3 cards (the 4th grid cell becomes a Book this card) | S | `W-about-1` |
| 4 | Johnny's work | 2.7 | Work-strip variant, 6 tiles, "See the gallery →" | D | `W-strip-*` subset |
| 5 | The shop (interior, music, culture 🇵🇷) | 2.7 | Feature split mirrored | L | `P-interior` (owner; text only until supplied) |
| 6 | Other barbers (only if confirmed) | 2.7 | Barber cards (D2 "Hair Stylists" straddle layout: name card overlapping photo bottom) | D → L split | `P-barber-*` |
| 7 | Closing Book band | 2.7 | CTA band | D | none |

## 10. Gallery: `/gallery/` · `/es/galeria/`

| # | Section | WS ref | Component(s) | Surface | Images |
|---|---|---|---|---|---|
| 1 | Hero: H1 `Haircuts and beard work from our shop`, Book on SQUIRE | 2.8 | Inner hero | D | none |
| 2 | Filter chips: All · Fades · Beard · Kids* (Kids only with guardian consent) | 2.8 | Gallery chips (§4.15), sticky under the header on scroll | L | none |
| 3 | Photo grid | 2.8 | Square tiles, 2 cols mobile / 3 tablet / 4 desktop, caption below each: "Skin fade · [barber] · Book a Hair Cut →" | L | all 19 `W-*` photos (image-plan §2) |
| 4 | Closing Book band | 3.1 | CTA band | D | none |

No JS needed for filtering: chips are links to `?f=fades` server-rendered variants **or** progressive enhancement that hides non-matching tiles; the full grid renders without JS. **No AI or stock image ever appears in the gallery.**

## 11. Reviews: `/reviews/` · `/es/opiniones/`

| # | Section | WS ref | Component(s) | Surface | Images |
|---|---|---|---|---|---|
| 1 | Hero: H1 `Customer reviews`, Book on SQUIRE | 2.9 | Inner hero | D | none |
| 2 | Google reviews + "Read on Google" | 2.9 | Section heading (eyebrow "Google") + quote cards (`--paper`, testimonial typography in `--ink`; stars `--brass-deep`) 1/2/3 cols | L | none |
| 3 | SQUIRE reviews + link | 2.9 | Same, eyebrow "SQUIRE" | S | none |
| 4 | Been in? Share your experience on Google (link + QR) | 2.9 | CTA band variant without stripe; QR 160 px on `--paper` | D | QR generated from the verified review link |
| 5 | Closing Book band | 2.9 | CTA band | D (`--espresso-2`) | none |

Counts are never merged; no Review/AggregateRating schema.

## 12. FAQ: `/faq/` · `/es/preguntas-frecuentes/`

| # | Section | WS ref | Component(s) | Surface | Images |
|---|---|---|---|---|---|
| 1 | Hero: H1 `Questions before your visit`, Book on SQUIRE | 2.10 | Inner hero | D | none |
| 2 | Appointments | 2.10 | Group label (eyebrow) + FAQ items, narrow container | L | none |
| 3 | Choosing a service | 2.10 | Same | L | none |
| 4 | Family | 2.10 | Same | L | none |
| 5 | Location | 2.10 | Same | L | none |
| 6 | Closing Book band | 2.10 | CTA band | D | none |

Spanish-language and walk-in answers appear only after the owner confirms them.

---

## 13. Per-page checks I'll run on the build

- One H1; H1 text matches WS §2 / SEO plan exactly (EN and ES).
- Book button visible at 360×640 without scrolling; deep link correct for the page's service.
- Surfaces alternate as listed; exactly one 🇵🇷 stripe per page.
- Every image slot is either a real owner photo with consent noted, an AI atmosphere image used **decoratively only** (alt="", never in gallery/about/visit content), or the documented fallback.
- ES page has the same section count and order as EN.
