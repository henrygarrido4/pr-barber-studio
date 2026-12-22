# P.R. Barber Studio design system (v3, "Hairline")

Updated November 30, 2026 on board direction: "follow the design used at demo.awaikenthemes.com/hairline, match it as closely as possible, and give the desktop home hero a better image." It replaces v1 "Espresso & Cream" and the v2 refresh in [ui-refresh.md](ui-refresh.md). Slugs, section content, gates, ★ rules and the booking flow are unchanged: this is a visual system, not a new site structure. The code lives in `site/src/styles/global.css`. Companion docs: [page-layouts.md](page-layouts.md), [image-plan.md](image-plan.md).

## What we take from the reference, and what we leave out

| We take | We leave out (and why) |
|---|---|
| Cream page (`#F5EEE7`) alternating with near-black bands (`#181818`); one warm gold accent (`#E7B961`); white cards on cream, translucent cards on black | The promo top bar and "Buy Now" float (theme marketing) |
| Inter throughout: 600 weight, tight tracking (−0.03em) on headings, 16 px body | Newsletter, social icons (no confirmed handles), blog, team grid (no confirmed staff) |
| Pill buttons: gold fill, a white circle with a ↗ arrow on the left. On hover a round dark fill grows from the pointer and the circle slides to the right edge | "Trusted by 58,900+ users", star ratings and testimonials with stock portraits. We have no verified numbers or permissioned reviews, and `Review` schema stays banned |
| Section labels as outlined pills with a gold dot, above a large heading | Stock photos of barbers and clients. Every person shown is a real owner photo, under the existing gates. No photo of Johnny (board 2026-12-09) |
| Full-bleed photo hero: copy bottom-left, a glass "opening hours" card bottom-right | "Our history" timeline (no confirmed dates) and the video popup |
| About block: two stacked photos, a rotating circular text badge, two feature rows, a button and a signature | |
| Four dark service cards: title, large gold line icon, text, rule, "View details ↗" | |
| Two-column price menu with dashed leaders on black | |
| FAQ split: heading and button left, accordion cards right, first answer open | |
| Footer: centered logo between two rules, four columns, centered copyright bar | |

**Kept from our own system:** the one 🇵🇷 stripe on the closing band and the flag in the wordmark; the sticky mobile Call · Directions · Book bar; ★ markers and owner notes in preview builds; the no-empty-shells rule in production.

## 1. Color

| Token | Value | Use |
|---|---|---|
| `--cream` | `#F5EEE7` | Page background, light bands |
| `--sand` | `#EEE5DB` | Alternate light band (reviews, service-page extras) |
| `--paper` | `#FFFFFF` | Cards and the price board on light bands |
| `--ink` | `#181818` | Headings on light, dark bands, header on scroll, footer |
| `--ink-2` / `--ink-3` | `#222222` / `#2C2C2C` | Raised dark surfaces |
| `--card-dark` | white at 7% | Cards on dark bands (the reference uses white at 10%) |
| `--stone` | `#585552` | Body text on light |
| `--smoke` | `#C2C2C2` | Body text on dark |
| `--gold` | `#E7B961` | Primary buttons, icons and dots, links and active states on dark |
| `--gold-deep` | `#7C5817` | Gold text and icons on light. Plain `--gold` text fails contrast on cream |
| `--line-light` / `--line-dark` | ink at 10% / white at 10% | Rules, outlines, label pills |

Every text pair passes WCAG AA:

| Pair | Ratio |
|---|---|
| Ink on cream | 15.4 |
| Stone on cream | 5.0 |
| Stone on sand | 4.6 |
| Gold-deep on cream | 5.6 |
| Ink on gold (button label) | 9.7 |
| Smoke on ink | 10.0 |
| Gold on ink | 9.7 |

Focus rings are 3 px: ink on light, gold on dark.

## 2. Type

One self-hosted variable WOFF2 file: Inter, latin subset (covers Spanish), preloaded. The font budget in `npm run check` is ≤2 files.

| Role | Size (fluid, 360 → 1440 px) | Weight / tracking |
|---|---|---|
| Home H1 | 38 → 80 px | 600 / −0.035em, line-height 1.08 |
| Inner H1 | 36 → 66 px | 600 / −0.035em |
| H2 | 30 → 50 px | 600 / −0.03em |
| H3 / card title | 20 → 24 px | 600 / −0.02em |
| Body | 16 px / 1.6 | 400 |
| Label pill, chips | 14 px | 600 |
| Button | 16 px | 700 |

## 3. Shape, spacing, motion

- **Radii:** 100 px for buttons, label pills and chips. 20 px for cards, photos, the map and accordion items. 10 px for small controls such as the mobile menu button.
- **Container:** 1360 px wide with 40 px gutters, so content is 1280 px (the reference's width). Gutters are 20 px below 600 px and 32 px from 600 px.
- **Section padding:** 64 px on phones, up to 120 px on desktop.
- **Elevation:** flat. Cards have no shadow. Only floating UI (menu sheet, lightbox, skip link) is lifted.
- **Motion** — The scissors close once on the home page as a gold line sweeps beneath the header. The opening photo settles into its frame while the headline rises. The booking button stays still. As visitors scroll, the line tracks their progress, the service cards rise in sequence, the badge turns and photos ease into focus. Hover keeps the 400 ms button fill and arrow slide, 4 px card lift and 1.06× photo zoom. Visitors who prefer reduced motion see the finished layout immediately.

## 4. Components

Numbers match the references in [page-layouts.md](page-layouts.md) and [image-plan.md](image-plan.md).

### 4.1 Buttons
- **Primary** (`.btn-book`, `.btn-primary`): a gold pill with a white 40 px circle and a ↗ arrow on the left. On hover a round dark fill (white on dark bands) grows from the point where the pointer entered, and the circle slides to the right edge, turns gold and rotates the arrow to point right. The label moves left to make room. Every Book on SQUIRE button uses it. Non-booking primaries such as "Meet Johnny" and "See the gallery" use the same look without the booking event.
- **Secondary** (`.btn-ghost`): an outlined pill that fills gold on hover, with the same round fill from the pointer. Used for See prices, Call and Directions.
- **Row Book** (`.btn-book-sm`): bold "Book" plus a small gold arrow circle, the reference's "View Details ↗". The full label stays in `.sr-only`.
- **Inline Book** (`BookBtn variant="link"`): an underlined link at the end of a section's bottom line.

### 4.2 Header
Transparent over every page's dark hero on desktop, then solid `--ink` and 80 px tall after 24 px of scroll. On mobile it is solid and sticky, with an outlined menu button. The wordmark has a gold scissors mark, which drops below 380 px and between 1024 and 1279 px so the bar never wraps in Spanish. The phone number shows from 1480 px.

### 4.3 Hero
- **A, Home:** a full-bleed photo with the label, H1, lead, Book and See prices at the bottom left, when the menu shows prices, and a glass "Find the shop" card at the bottom right (address, Directions, Call, and hours once they are verified). The image choice is in §5.
- **B, inner pages ("page header"):** a photo under an ink overlay, then label, H1, breadcrumbs (current page in gold), lead and Book. Services, the service pages, Book, FAQ and Reviews use an `A-` atmosphere file (image-plan §5). About, Gallery and Visit use decorative still lifes. The real interior photo appears in the shop information sections.

### 4.4 Section heading
Label pill, then the H2, then an optional intro. Centered on service, price, work and review bands. Left-aligned in splits.

### 4.5 Cards
White on cream and translucent on black, 20 px radius, no shadow, lifting on hover.
- **Service card** (Home §3): the reference's service box. Title, a 64 px gold line icon, text, an optional ★ price line, a rule, and "View details ↗". The whole card is the link.
- **Price card** (service pages): an icon chip, the price row and a row Book.

### 4.6 Work tile
4:5 photos with a 20 px radius and a zoom on hover, with the caption (style and service link) below. A scroll-snap strip on phones, four columns from 1024 px.

On the gallery page the tiles are square and open a photo viewer modeled on the Hairline gallery. Every photo fills the same square frame, cropped at its focal point, so photos shot at 4:3 or 4:5 open at the same size as the rest. Below the frame sit the style name, the "See …" service link and Book. The viewer zooms in and fades on open and close, and slides between photos. Arrows, swipe, ←/→ and Esc all work, and a click or tap on the dark area around the photo closes it.

### 4.7 Price menu
A name, a dashed leader and the price on one line, with duration and inclusions below. Two columns from 1024 px. It sits straight on black on Home and on a white board on Services.

### 4.8 Testimonial band
A swipeable row of white review cards on sand (one card plus a peek on phones, two at 600 px, three at 1024 px), with previous/next buttons and a "1–3 / 9" count. Each card has five `--gold-deep` stars, the verbatim quote, the reviewer name and platform (SQUIRE cards add the barber). No autoplay. Hidden in production until `gates.reviews`. The same carousel lists each platform's reviews on `/reviews/`.

### 4.9 CTA band
Near-black with a soft gold glow, the 🇵🇷 stripe on top, and Book plus Call.

### 4.10 FAQ
Accordion cards (white on light, translucent on black), a chevron that flips, and a rule under an open question. Home opens the first answer.

### 4.11 Sticky mobile bar
Unchanged in behavior: Call, Directions and a gold Book pill.

### 4.12 Footer
The wordmark between two hairlines, then Visit · Explore · Hours · Book, then a centered bar with the language switch, the SQUIRE note and copyright. Hours stays a disclosure on mobile.

### 4.13 Atmosphere fallback
`.atmo-fallback` is ink with a faint gold glow, for any dark slot without a photo.

### 4.14 Icons
The inline sprite (`Icons.astro`): line glyphs at 1.5 stroke, larger and thinner (1.1–1.3) when used as feature icons, plus `arrow-ne` for buttons and a four-point sparkle for checklists.

### 4.15 Photo frame
20 px radius. "Photo coming soon" boxes use a dashed outline.

### 4.16 About and "why" blocks
- **About:** two stacked photos with a 6 px cream border, a rotating text badge, two feature rows split by a hairline, and a button with the owner's signature.
- **"Why":** a checklist, then a Book and call box over a rule, with a round photo on a gold disc.

Without photos (production before consent), both blocks render as text aligned to the container edge.

### 4.17 Chips and ★
Chips are pills. ★ markers, owner notes and the preview banner are unchanged and never reach production.

## 5. Home hero image (board ask: "a better image")

The reference hero is a large photo of a barber at work. We can't use stock or AI people, and Johnny has no good photo to share, so the board chose an AI still life of barber tools on a walnut counter (`A-hero-bg`, board 2026-12-09; image-plan §5). It is decorative (`alt=""`) and shows tools only, so it ships in production.

On desktop a square file fills the right 62% from just below the header line and fades into the black left side. Phones get a 9:16 file full-bleed behind the copy, with the tools in the top ~40% and dark space under the text; on short phones (≤700 px tall) the image moves up so the mug stays clear of the H1. If the files are missing, the hero falls back to the real shop interior (g02) and the about block drops it, so it never repeats on the page. The `og:image` is the shop interior, never the AI image.

## 6. Home layout

The order mirrors the reference: hero, about (Meet Johnny), services, a "why choose us" block (Kids & family), prices, real work, reviews (preview only until real reviews exist), FAQ, Plan your visit, closing band. The section table, with gates, is in [page-layouts.md](page-layouts.md) §1.
