# PR Barber Studio page layouts

Prepared November 29, 2026 by Avery. Reviewer: Morgan. Build owner: Isa. Uses the components in [design-system.md](design-system.md) (§ numbers below are that doc's §4 components unless marked **WS**, which means [website-structure.md](../plans/website-structure.md)). Image slot IDs (`W-…`, `S-…`, `A-…`) are defined in [image-plan.md](image-plan.md).

The current [design system](design-system.md) supersedes the original visual specifications in these wireframes. For approved prices, hours and other facts, use the [service menu](../../site/src/data/services.ts) and [shop details](../../site/src/config/site.ts).

**How to read each table.** `#` is the on-page order. **WS row** is the wireframe row or step in website-structure §2 that the section implements, so content, copy direction and persona come from there. **Surface** is the section class: `L` = `.surface-light` (cream), `S` = `.surface-sand`, `D` = `.surface-dark` (deep green).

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

The sticky green header sits above the home hero (§4.3A) or the inner hero (§4.3B). [Image plan §5](image-plan.md) lists each decorative background. Visit and About also show the real shop interior in the body of the page.

---

## 1. Home: `/` · `/es/`

| # | Section | WS row | Component(s) | Surface | Images | Notes |
|---|---|---|---|---|---|---|
| 1 | Hero | 2.1 #1 | Hero A (§4.3A) and shop details | D | Decorative empty chair, with the real shop interior as fallback | Location headline, Book on SQUIRE, See prices when available, and ratings by source. A shortcut links to the work photos when space allows. The light panel below gives the address, today’s hours, Call and Directions. |
| 2 | Meet Johnny | 2.1 #5 | About block (§4.16) | L | Green portrait and haircut inset | Languages, appointments, About and Instagram |
| 3 | Services | 2.1 #3 (entry) | Four linked cards (§4.5) | D | Real, consent-gated haircut examples | Haircuts · Fades · Haircut + beard · Kids & family. A link below opens the full menu. |
| 4 | Kids & family | 2.1 #4 | Family visits (§4.16) | L | Round haircut photo with guardian consent | Service prices, family visit link, booking and phone actions |
| 5 | Prices | 2.1 #3 | Price menu (§4.7) | D | none | See prices jumps to `#prices`. Each service has a Book link. The menu stays hidden until prices are available. |
| 6 | Real work | 2.1 #2 | Work tiles (§4.6) | L | `W-strip-1…8` (starts with `skin-fade-full-beard`) | Swipe or use the arrows. Four photos fit from 1024 px. “See all photos” opens the gallery. |
| 7 | Reviews | 2.1 #8 | Testimonial band (§4.8): Google then SQUIRE reviews in one carousel | S | none | Preview only until `gates.reviews`. No stars schema |
| 8 | FAQ (short) | 2.1 #9 | FAQ split (§4.10), first answer open | D | none | Booking, prices, family visits and appointments. "See all questions" → `/faq/` |
| 9 | Plan your visit | 2.1 #7 | Heading + NAP + hours board / Google Maps embed | L | none | Call + Directions secondary buttons, "Visit details →" |
| 10 | Closing Book band | 1.3 / 3.1 | CTA band (§4.9) with 🇵🇷 stripe | D | none | Then footer |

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
| 9 | Closing Book band | 3.1 | CTA band | D (`--ink-2`) | none |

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
| 4 | Real examples (3–6) | 2.3 | Image tile grid | D | `W-beard-1`, `W-beard-2` (show what exists until the owner sends more, never pad with AI) |
| 5 | Before you come | 2.3 | Text | L | none |
| 6 | Questions | 2.3 | FAQ items | L | none |
| 7 | Book with Johnny card | 2.3 | Barber card | D | `P-johnny` |
| 8 | Closing Book band | 3.1 | CTA band | D | none |

## 6. Kids haircuts: `/services/kids-haircuts/` · `/es/servicios/cortes-para-ninos/`

| # | Section | WS ref | Component(s) | Surface | Images |
|---|---|---|---|---|---|
| 1 | Hero: breadcrumb, H1 `Kids haircuts in Humble`, chip "Ages 5–15 · 30 min · $33", Book Kids Cutz (`kids_cutz`) | 2.4 #1 | Inner hero + right photo | D | `S-kids` (guardian consent gate) |
| 2 | Book for you and your son `id="dad-and-son"` | 2.4 #2, 3.4 | Numbered 3-step list (step numbers in gold circles), **Book Dad's cut** + **Book Kids Cutz** primaries side by side (stack <600), step 3 Call ghost; info line "Dad's cut + Kids Cutz = $76" (plain text, not a deal) | L | none |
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
| 6 | Trouble booking? | 2.5 #6 | Replaces the CTA band: Call · Text (if approved) · Directions ghost buttons | D (`--ink-2`, with 🇵🇷 stripe) | none |
| 7 | Policies | 2.5 #7 | 2×2 mini-cards (same approved set as the menu) | L | none |

Sticky bar here: Call · Directions only (§4.11).

## 8. Visit: `/visit/` · `/es/visitanos/`

| # | Section | WS ref | Component(s) | Surface | Images |
|---|---|---|---|---|---|
| 1 | Hero with address, outlined Directions and Call buttons and gold Book on SQUIRE | 2.6 | Inner hero | D | `A-welcome` |
| 2 | Map | 2.6 | Lazy Google Maps embed of the address, 4:3 phone / 16:10 tablet / 21:9 desktop, radius `--r-media`; address + Get directions (`directions_click`) below | L | none |
| 3 | Hours | 2.6 | Leader rows (footer hours pattern), today highlighted | L (continues) | none |
| 4 | Finding us: exterior, entrance, parking notes | 2.6 | Feature split (§4.16) | S | `P-exterior`, `P-entrance` (owner photos; section shows text only until they exist) |
| 5 | Coming from nearby | 2.6 | 4 mini-cards: Atascocita · Kingwood · Spring · IAH, each a short owner-approved drive note | D | none |
| 6 | Closing Book band | 2.6 | CTA band | D (`--ink-2`) | none |

## 9. About: `/about/` · `/es/nosotros/`

| # | Section | WS ref | Component(s) | Surface | Images |
|---|---|---|---|---|---|
| 1 | Hero with Johnny’s name, Book on SQUIRE and Instagram | 2.7 | Portrait beside the text on desktop and below it on mobile | D | `P-johnny` |
| 2 | Johnny's story (PR roots, how he started, how he cuts) | 2.7 | Narrow text block with a pull quote (`--t-h2`) | L | none |
| 3 | How Johnny works (3 principles: on time, consistent, not rushed) | 2.7 | Feature split (§4.16), 3 cards (the 4th grid cell becomes a Book this card) | S | `W-about-1` |
| 4 | Johnny's work | 2.7 | Work-strip variant, 6 tiles, "See the gallery →" | D | `W-strip-*` subset |
| 5 | The shop (interior, music, culture 🇵🇷) | 2.7 | Feature split mirrored | L | `P-interior` (owner; text only until supplied) |
| 6 | Other barbers (only if confirmed) | 2.7 | Barber cards (D2 "Hair Stylists" straddle layout: name card overlapping photo bottom) | D → L split | `P-barber-*` |
| 7 | Closing Book band | 2.7 | CTA band | D | none |

## 10. Gallery: `/gallery/` · `/es/galeria/`

| # | Section | WS ref | Component(s) | Surface | Images |
|---|---|---|---|---|---|
| 1 | Hero: H1 `Haircuts and beard work from our shop`, Book on SQUIRE | 2.8 | Inner hero | D | none |
| 2 | All, Fades, Beard and Kids filters when photos are available | 2.8 | Sticky filters (§4.17) retain the selection in the link and language switch | L | none |
| 3 | Photo grid | 2.8 | Square tiles, 2 cols mobile / 3 tablet / 4 desktop, caption below each: "Skin fade · [barber] · Book a Hair Cut →" | L | every work photo the build may show, in `galleryOrder` (image-plan §3) |
| 4 | Closing Book band | 3.1 | CTA band | D | none |

No JS needed for filtering: chips are links to `?f=fades` server-rendered variants **or** progressive enhancement that hides non-matching tiles; the full grid renders without JS. **No AI or stock image ever appears in the gallery.**

## 11. Reviews: `/reviews/` · `/es/opiniones/`

| # | Section | WS ref | Component(s) | Surface | Images |
|---|---|---|---|---|---|
| 1 | Hero: H1 `Customer reviews`, Book on SQUIRE | 2.9 | Inner hero | D | none |
| 2 | Google reviews + "Read on Google" | 2.9 | Section heading (eyebrow "Google") + review carousel (design-system §4.8) | L | none |
| 3 | SQUIRE reviews + link | 2.9 | Same, eyebrow "SQUIRE" | S | none |
| 4 | Been in? Share your experience on Google (link + QR) | 2.9 | CTA band variant without stripe; QR 160 px on `--paper` | D | QR generated from the verified review link |
| 5 | Closing Book band | 2.9 | CTA band | D (`--ink-2`) | none |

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
