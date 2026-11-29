# P.R. Barber Studio design system (v1, "Espresso & Cream")

Prepared November 29, 2026 by Avery (Brand & Web Design). Reviewer: Morgan. Build owner: Isa (Astro). Companion docs: [page-layouts.md](page-layouts.md), [image-plan.md](image-plan.md), [image-prompts.md](image-prompts.md), [mockup-home.html](mockup-home.html).

**What this replaces.** The board overrode the Direction A tokens in [website-structure.md §4.1](../plans/website-structure.md). Colors, type and layout now come from the two board references:

| Reference | File(s) | What we take | What we leave out |
|---|---|---|---|
| **Design 1 "BarberLabs"** | `docs/websites/Pasted 2026-11-29 at 12.52.00 PM.tiff` … `12.53.09 PM.tiff` | Cream page (`#F7F4F0` sampled), dark hero with image overlay and **curved bottom edge**, solid orange-red CTA (`#F73F03` sampled), geometric sans (Jost), white service cards with line icons, split image + 2×2 feature grid, offset color frame behind the "about" card | Stats band ("256K happy customers"): we have no verified numbers. Products shop, blog, on-site appointment form (SQUIRE is the only booking path) |
| **Design 2 "Perukar"** | `docs/websites/screencapture-2026-11-29T18_53_13.014Z.png` | Alternating cream (`#F5EFE8` sampled) and near-black brown (`#0C0704` sampled) bands, brass/tan accents (`#92775A`, `#C4B3A2` sampled), full-bleed photo hero with small caps eyebrow + caps headline, eyebrow-over-heading section titles, 3-up image tiles with label overlay, **dotted-leader price list**, testimonial band on a dark photo, image tiles that straddle a dark/cream band edge, footer with dotted-leader hours | Promo video, newsletter, partner-logo band, blog carousel, on-site appointment form, stock barbers presented as staff |

**Kept from the structure plan, unchanged:** every slug, the section orders in §2, the sticky bar (§3.2), "Book on SQUIRE" labels (§3.1), the 🇵🇷 rules (§4.2), the hot-towel framing (§4.3, never "only"), the bilingual voice (§4.4), real-photo rules (§4.5) and the performance budget (§7).

**Why this direction books.** Dark espresso bands make the owner's real cut photos (dark capes, sharp line-ups) pop, and that portfolio is our strongest asset against Dream Chasers. Cream bands keep prices, the menu and the FAQ easy to read in daylight. The CTA is the only saturated warm-red on the page, so the eye always finds **Book on SQUIRE**. The palette is a warm wood-and-leather barbershop look rather than a generic template.

Design 2's tan button fill (`#92775A`) fails AA with white text (4.19:1), and Design 1's orange (`#F73F03`) also fails (3.71:1). Both were adjusted below. I considered one alternative, a Design-1-only light site with dark hero only. I rejected it because cut photos lose punch on all-cream pages and it reads closer to the template look the research flagged.

---

## 1. Color tokens

All ratios use the WCAG 2.x relative-luminance formula, computed by script (Nov 29, 2026). AA = 4.5:1 for normal text, 3:1 for large text (≥24 px, or ≥19 px bold) and for UI boundaries.

### 1.1 Core palette

| Token | Hex | Role |
|---|---|---|
| `--cream` | `#F6F1EA` | Default light page background (D1/D2 cream) |
| `--sand` | `#EFE6DA` | Alternate light band; feature panel behind the 2×2 grid (D1) |
| `--paper` | `#FFFFFF` | Cards on cream/sand, FAQ panels |
| `--espresso` | `#17110C` | Dark bands, header (solid state), footer, sticky bar |
| `--espresso-2` | `#241A13` | Raised surfaces on dark (cards, the CTA band) |
| `--ink` | `#1C1510` | Body and heading text on light surfaces |
| `--stone` | `#655A51` | Secondary text on light surfaces |
| `--bone` | `#F6F1EA` | Body and heading text on dark surfaces (same value as cream) |
| `--smoke` | `#B5A797` | Secondary text on dark surfaces. **Never on light** (2.09:1 on cream ✗) |
| `--brass` | `#C9A57E` | Accent on dark: eyebrows, prices, star glyphs, leaders, icons. **Never text on light** |
| `--brass-deep` | `#7A5C3D` | Accent on light: eyebrows, prices, icons, secondary-button text/border |
| `--cta` | `#C8331B` | **Book on SQUIRE fill only**, white label. The flag-red echo, warmed toward D1's orange-red |
| `--cta-hover-light` | `#A82A15` | CTA hover/active on light surfaces |
| `--cta-hover-dark` | `#D63C22` | CTA hover/active on dark surfaces (lightens so the edge stays visible) |
| `--focus-light` | `#0B4FA8` | Focus ring on light surfaces (PR flag blue) |
| `--focus-dark` | `#8CB4F7` | Focus ring on dark surfaces |
| `--line-light` | `#DDD2C4` | Hairlines and dotted leaders on light surfaces (decorative) |
| `--line-dark` | `#3A2E24` | Hairlines on dark (decorative) |
| `--flag-red` | `#C8102E` | 🇵🇷 stripe and flag mark only |
| `--flag-blue` | `#0B4FA8` | 🇵🇷 stripe and flag mark only |

### 1.2 Contrast pairs (checked)

| Foreground / background | Ratio | Result | Use |
|---|---|---|---|
| `--ink` on `--cream` | 16.05:1 | ✓ AAA | Body text on light |
| `--ink` on `--sand` | 14.60:1 | ✓ AAA | Body text on sand bands |
| `--ink` on `--paper` | 18.04:1 | ✓ AAA | Card text |
| `--stone` on `--cream` | 5.96:1 | ✓ AA | Secondary text, captions |
| `--stone` on `--sand` | 5.42:1 | ✓ AA | Secondary text on sand |
| `--stone` on `--paper` | 6.70:1 | ✓ AA | Card descriptions |
| `--brass-deep` on `--cream` | 5.46:1 | ✓ AA | Eyebrows, prices on light |
| `--brass-deep` on `--sand` | 4.96:1 | ✓ AA | Eyebrows on sand |
| `--brass-deep` on `--paper` | 6.13:1 | ✓ AA | Prices, icons in cards |
| `--bone` on `--espresso` | 16.66:1 | ✓ AAA | Text on dark |
| `--bone` on `--espresso-2` | 15.17:1 | ✓ AAA | Text on raised dark |
| `--smoke` on `--espresso` | 7.97:1 | ✓ AAA | Secondary text on dark |
| `--smoke` on `--espresso-2` | 7.25:1 | ✓ AAA | Secondary on raised dark |
| `--brass` on `--espresso` | 8.17:1 | ✓ AAA | Eyebrows, prices, stars on dark |
| `--brass` on `--espresso-2` | 7.44:1 | ✓ AAA | Same, raised |
| white on `--cta` | 5.32:1 | ✓ AA | **Book button label** |
| white on `--cta-hover-light` | 6.98:1 | ✓ AA | Hover label (light surfaces) |
| white on `--cta-hover-dark` | 4.64:1 | ✓ AA | Hover label (dark surfaces) |
| `--cta` edge vs `--cream` | 4.74:1 | ✓ ≥3:1 | Button boundary on light |
| `--cta` edge vs `--sand` | 4.31:1 | ✓ ≥3:1 | Button boundary on sand |
| `--cta` edge vs `--espresso` | 3.52:1 | ✓ ≥3:1 | Button boundary on dark |
| `--cta` edge vs `--espresso-2` | 3.20:1 | ✓ ≥3:1 | Button boundary on raised dark |
| `--cta-hover-dark` edge vs `--espresso` | 4.04:1 | ✓ ≥3:1 | Hover boundary on dark |
| `--focus-light` on `--cream` / `--sand` / `--paper` | 6.93 / 6.30 / 7.78:1 | ✓ ≥3:1 | Focus ring |
| `--focus-dark` on `--espresso` / `--espresso-2` | 8.90 / 8.10:1 | ✓ ≥3:1 | Focus ring |

**Failing pairs, banned:**

| Pair | Ratio | Rule |
|---|---|---|
| `--smoke` on `--cream` | 2.09:1 ✗ | Never use dark-surface muted text on light |
| `--brass-deep` on `--espresso` | 3.05:1 ✗ (text) | Brass-deep is for light surfaces only |
| `--cta` text on `--espresso` | 3.52:1 ✗ (text) | **No red text on dark.** Red is a fill |
| `--cta-hover-light` edge vs `--espresso` | 2.68:1 ✗ | Use `--cta-hover-dark` on dark surfaces |
| white on `#92775A` (D2 tan button) | 4.19:1 ✗ | Not used. Secondary buttons are outline style |
| white on `#F73F03` (D1 orange) | 3.71:1 ✗ | Replaced by `--cta` |

Red text on cream technically passes (4.74:1), but it stays reserved for actions so red always means "book".

**Text over photos.** Any text on an image sits on an overlay that guarantees espresso-level contrast: `linear-gradient(180deg, rgb(23 17 12 / .55) 0%, rgb(23 17 12 / .80) 100%)` minimum, plus a solid `--espresso` fallback `background-color` so text stays readable before the image loads. Image-tile labels sit in the bottom 40% on `linear-gradient(0deg, rgb(23 17 12 / .88) 0%, transparent 100%)`.

### 1.3 🇵🇷 identity (website-structure §4.2, unchanged)

- **Flag mark:** a 20×13 px inline SVG flag after the wordmark (not the emoji: Windows renders 🇵🇷 as the letters "PR"). `aria-hidden="true"`; the business name itself carries the meaning.
- **Stripe:** a 4 px stripe (`--flag-red` · white · `--flag-blue` · white · `--flag-red`, equal fifths) used **once per page**, along the top edge of the closing Book band (component 3.9). Nowhere else.
- **Star bullet:** the flag's five-point star at 10 px in `--brass` / `--brass-deep` as the list bullet in "what's included" lists.
- **Not:** flag wallpaper, palm or beach imagery, slang caricature, "only Puerto Rican barber" claims.

---

## 2. Typography

Two Google Fonts families. Both are on Google Fonts and cover Spanish (á é í ó ú ü ñ ¿ ¡ are in the `latin` subset).

| Role | Family | Weights | Why |
|---|---|---|---|
| Display (H1–H3, eyebrows, prices, buttons, nav) | **Outfit** (variable) | 600, 700, 800 | Matches D2's heavy rounded-geometric headings ("Perukar Barber Shop", "Barber Pricing"); strong in caps for the hero |
| Body (paragraphs, table text, captions, FAQ answers) | **Jost** (variable) | 400, 500 | D1's typeface; geometric and quiet, so it pairs with Outfit without fighting it. Readable at 17 px |

**Loading (performance budget §7: ≤2 WOFF2 files).** Self-host the variable fonts with `@fontsource-variable/outfit` and `@fontsource-variable/jost`, importing only the `latin` subset (one WOFF2 file each). `font-display: swap`; preload Outfit. Fallback stacks with metric overrides to reduce CLS:

```css
--font-display: "Outfit Variable", "Outfit", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Arial, sans-serif;
--font-body: "Jost Variable", "Jost", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Arial, sans-serif;
```

For a static prototype only (like the mockup), the Google Fonts CSS URL is fine:
`https://fonts.googleapis.com/css2?family=Jost:wght@400;500&family=Outfit:wght@600;700;800&display=swap`

### 2.1 Type scale (mobile first; fluid between 360 and 1280 px)

| Token | Family / weight | Mobile | Desktop (≥1280) | CSS | Line height | Tracking | Use |
|---|---|---|---|---|---|---|---|
| `--t-hero` | Outfit 800 | 36 px | 64 px | `clamp(2.25rem, 1.15rem + 3.05vw, 4rem)` | 1.05 | 0.005em | Home hero H1 only, `text-transform: uppercase` (source text stays sentence case) |
| `--t-h1` | Outfit 800 | 34 px | 52 px | `clamp(2.125rem, 1.68rem + 1.96vw, 3.25rem)` | 1.1 | 0 | Inner-page H1 (sentence case) |
| `--t-h2` | Outfit 700 | 28 px | 42 px | `clamp(1.75rem, 1.41rem + 1.52vw, 2.625rem)` | 1.15 | -0.005em | Section headings |
| `--t-h3` | Outfit 600 | 20 px | 22 px | `clamp(1.25rem, 1.2rem + .22vw, 1.375rem)` | 1.25 | 0 | Card titles, FAQ questions |
| `--t-eyebrow` | Outfit 600 | 12 px | 13 px | `clamp(.75rem, .73rem + .11vw, .8125rem)` | 1.3 | 0.16em, uppercase | Over every H2 (D2 pattern) |
| `--t-price` | Outfit 700 | 20 px | 22 px | same as h3, `font-variant-numeric: tabular-nums` | 1.2 | 0 | Prices in cards and leaders |
| `--t-lead` | Jost 400 | 19 px | 21 px | `clamp(1.1875rem, 1.14rem + .22vw, 1.3125rem)` | 1.55 | 0 | Hero sub, section intros |
| `--t-body` | Jost 400 | 17 px | 17 px | `1.0625rem` | 1.6 | 0 | Body (17 px minimum, §4.1) |
| `--t-small` | Jost 500 | 15 px | 15 px | `.9375rem` | 1.5 | 0.01em | Captions, chip text, footer small print. **Floor: nothing smaller** |
| `--t-button` | Outfit 600 | 16 px | 16 px | `1rem` | 1 | 0.04em | Buttons and nav links (not uppercase except hero eyebrow-sized ghost links) |

Rules: one H1 per page; max line length 68ch for body; headings `text-wrap: balance`; no font sizes below 15 px; no italics in Outfit; numerals tabular in price lists and hours.

---

## 3. Spacing, layout, radii, elevation, motion

### 3.1 Spacing scale (4 px base)

`--s-1: 4px · --s-2: 8px · --s-3: 12px · --s-4: 16px · --s-5: 24px · --s-6: 32px · --s-7: 48px · --s-8: 64px · --s-9: 96px · --s-10: 128px`

| Context | Mobile (<600) | Tablet (600–1023) | Desktop (≥1024) |
|---|---|---|---|
| Page gutter | 20 px | 32 px | 40 px |
| Section padding (block) | `--s-8` 64 px | 80 px | `--s-9` 96 px (hero and testimonial band 112 px) |
| Eyebrow → H2 | 8 px | 8 px | 8 px |
| H2 → section intro | 12 px | 16 px | 16 px |
| Heading block → content | `--s-6` 32 px | 40 px | `--s-7` 48 px |
| Card padding | 24 px | 24 px | 32 px |
| Grid gap | 16 px | 20 px | 24 px |

### 3.2 Layout grid and breakpoints

- Breakpoints (structure plan §7): **600 / 1024 / 1280**. Build at 360 first; test at 320 (no horizontal scroll).
- Container: `max-width: 1160px; margin-inline: auto; padding-inline: var(--gutter)`. Narrow container for reading pages (FAQ, policies): 760 px.
- Columns: 4 (mobile) · 8 (tablet) · 12 (desktop), with the grid gaps above.
- Section surfaces alternate cream ↔ espresso as in D2. Two light bands may sit together only if the second is `--sand`.

### 3.3 Radii

D1 and D2 are nearly square-cornered; the radii stay tight so the look reads "barbershop", not "app".

| Token | Value | Use |
|---|---|---|
| `--r-0` | 0 | Full-bleed bands, image tiles, gallery images |
| `--r-1` | 2 px | Buttons, inputs, chips (rectangular chips) |
| `--r-2` | 4 px | Cards, price-tier cards, FAQ panels, photo frames |
| `--r-pill` | 999 px | Filter chips (gallery), the trust-strip pill, icon circles |

### 3.4 Elevation

- `--shadow-card`: `0 1px 2px rgb(23 17 12 / .06), 0 10px 28px rgb(23 17 12 / .07)`; cards on cream/sand only.
- `--shadow-raise` (hover on desktop): `0 2px 4px rgb(23 17 12 / .08), 0 16px 36px rgb(23 17 12 / .12)` + `translateY(-2px)`.
- No shadows on dark surfaces; use `--espresso-2` and a `--line-dark` 1 px border instead.

### 3.5 Motion

- Durations 150 ms (color), 200 ms (raise), 250 ms (header/sticky bar). Easing `cubic-bezier(.2,.7,.2,1)`.
- `@media (prefers-reduced-motion: reduce)`: no transforms or transitions; sticky bar appears without sliding.
- No parallax, no autoplay carousels, no scroll-jacking. The work strip is native horizontal scroll with `scroll-snap-type: x mandatory`.

### 3.6 CSS token block (paste into `src/styles/tokens.css`)

```css
:root {
  --cream:#F6F1EA; --sand:#EFE6DA; --paper:#FFFFFF;
  --espresso:#17110C; --espresso-2:#241A13;
  --ink:#1C1510; --stone:#655A51; --bone:#F6F1EA; --smoke:#B5A797;
  --brass:#C9A57E; --brass-deep:#7A5C3D;
  --cta:#C8331B; --cta-hover-light:#A82A15; --cta-hover-dark:#D63C22;
  --focus-light:#0B4FA8; --focus-dark:#8CB4F7;
  --line-light:#DDD2C4; --line-dark:#3A2E24;
  --flag-red:#C8102E; --flag-blue:#0B4FA8;

  --font-display:"Outfit Variable","Outfit",ui-sans-serif,system-ui,-apple-system,"Segoe UI",Arial,sans-serif;
  --font-body:"Jost Variable","Jost",ui-sans-serif,system-ui,-apple-system,"Segoe UI",Arial,sans-serif;
  --t-hero:clamp(2.25rem,1.15rem + 3.05vw,4rem);
  --t-h1:clamp(2.125rem,1.68rem + 1.96vw,3.25rem);
  --t-h2:clamp(1.75rem,1.41rem + 1.52vw,2.625rem);
  --t-h3:clamp(1.25rem,1.2rem + .22vw,1.375rem);
  --t-eyebrow:clamp(.75rem,.73rem + .11vw,.8125rem);
  --t-lead:clamp(1.1875rem,1.14rem + .22vw,1.3125rem);
  --t-body:1.0625rem; --t-small:.9375rem; --t-button:1rem;

  --s-1:4px; --s-2:8px; --s-3:12px; --s-4:16px; --s-5:24px; --s-6:32px;
  --s-7:48px; --s-8:64px; --s-9:96px; --s-10:128px;
  --gutter:20px; --container:1160px; --container-narrow:760px;
  --r-0:0; --r-1:2px; --r-2:4px; --r-pill:999px;
  --shadow-card:0 1px 2px rgb(23 17 12/.06),0 10px 28px rgb(23 17 12/.07);
  --shadow-raise:0 2px 4px rgb(23 17 12/.08),0 16px 36px rgb(23 17 12/.12);
  --header-h:56px; --sticky-h:64px;
}
@media (min-width:600px){ :root{ --gutter:32px; } }
@media (min-width:1024px){ :root{ --gutter:40px; --header-h:80px; } }

/* Surface helpers: every section sets exactly one */
.surface-light { background:var(--cream); color:var(--ink); --muted:var(--stone); --accent:var(--brass-deep); --focus:var(--focus-light); --line:var(--line-light); --cta-hover:var(--cta-hover-light); }
.surface-sand  { background:var(--sand);  color:var(--ink); --muted:var(--stone); --accent:var(--brass-deep); --focus:var(--focus-light); --line:var(--line-light); --cta-hover:var(--cta-hover-light); }
.surface-dark  { background:var(--espresso); color:var(--bone); --muted:var(--smoke); --accent:var(--brass); --focus:var(--focus-dark); --line:var(--line-dark); --cta-hover:var(--cta-hover-dark); }
:focus-visible { outline:3px solid var(--focus); outline-offset:3px; }
```

Every component below uses `--muted`, `--accent`, `--focus`, `--line` and `--cta-hover` so it works on either surface without per-component color logic.

---

## 4. Components

States for every interactive element: **default · hover (pointer devices only, `@media (hover:hover)`) · focus-visible (3 px `--focus` outline, 3 px offset) · active (pressed: `translateY(1px)`) · disabled (not used for booking links; a Book link is never disabled).** Every tap target is ≥48×48 px. Every CTA is a real `<a href>`.

### 4.1 Buttons

| Variant | Spec | Use |
|---|---|---|
| **Primary (`.btn-book`)** | Fill `--cta`, label white, Outfit 600 16 px, tracking .04em, height 52 px (mobile) / 56 px (desktop), padding-inline 24 px, radius `--r-1`, no border. Optional trailing arrow icon 18 px. Hover/active fill `var(--cta-hover)`. Full width on mobile in hero and cards; auto width ≥600 px | Every "Book on SQUIRE" / "Book this cut" / "Reserva en SQUIRE" |
| **Secondary (`.btn-ghost`)** | Transparent, 2 px border `currentColor`, label `--ink` on light / `--bone` on dark, same sizing. Hover: background `rgb(…/.06)` tint of current color | "See prices", "Call", "Directions" |
| **Text link (`.link-arrow`)** | Outfit 600 16 px, color `--accent`, underline offset 4 px on hover, trailing `→` (D1 "Read More ⟶" pattern, without the black square) | "See the gallery →", "Read more reviews →" |

Analytics attributes on every Book link: `data-cta-location="header|hero|service|footer|booking_page|sticky"` and `data-service-id="…|general"` (structure plan §3.1; `sticky` is the flagged new value).

### 4.2 Header (desktop + mobile)

**Mobile (<1024 px)**: height 56 px, `position: sticky; top: 0`, `--espresso` solid, bottom border 1 px `--line-dark`. Left: wordmark. Right: language switch (`ES`/`EN`, 48×48 target, Outfit 600 15 px `--bone`, underline on the current-language alternative only) and menu button (48×48, 24 px hamburger icon in `--bone`, `aria-expanded`, `aria-controls="menu-sheet"`). **No Book button in the mobile header** (the sticky bar owns it).

**Wordmark**: "P.R. Barber Studio" in Outfit 800, 18 px mobile / 22 px desktop, `--bone`, tracking .01em, followed by the 20×13 flag SVG with 8 px gap. Replace with the owner's logo file when supplied (logo usage: on dark only, min height 28 px, clear space = cap height on all sides).

**Menu sheet**: full-height panel sliding from the right (no slide under reduced motion), `--espresso` background, 24 px padding. Items in order (structure plan §1.2): Services · Kids & Family · Gallery · About Johnny · Visit, each Outfit 600 22 px, 56 px row height, `--line-dark` separators. Then full-width **Book on SQUIRE** (primary), then **Call** and **Directions** side by side (ghost on dark). Close button top-right 48×48. Focus is trapped while open; `Esc` closes; focus returns to the menu button.

**Desktop (≥1024 px)**: 80 px tall. Over the home hero it starts **transparent** (D2) with `--bone` text; after 24 px of scroll it becomes `--espresso` and 64 px tall (250 ms). Inner pages: always solid espresso. Layout: wordmark left; nav center-right: Services · Kids & Family · Gallery · About · Visit (Outfit 600 15 px, `--bone`; hover `--brass`; current page `--brass` + 2 px `--brass` underline at 8 px offset, `aria-current="page"`); then `ES`; then phone number as plain text link (`--smoke`, `tel:` allowed on desktop only if the owner wants it; default plain text per §3.5); then **Book on SQUIRE** primary at 44 px height (meets 44 px desktop minimum; 48 px on touch devices via `@media (pointer:coarse)`).

### 4.3 Hero

Two variants.

**A. Home hero (D1 + D2 blend)**
- Surface: `--espresso` with background image slot `atmo-hero-bg` (AI atmosphere, see image plan) at `object-fit: cover`, under the overlay from §1.2. Until the image exists: the CSS fallback `.atmo-fallback` (§4.13).
- **Curved bottom edge (D1):** the hero's bottom is a convex curve into the cream section below. Implement as an inline SVG at the bottom of the hero (`<svg viewBox="0 0 1440 64" preserveAspectRatio="none">` with path `M0,64 L0,0 Q720,64 1440,0 L1440,64 Z` filled `--cream`), height 32 px mobile / 64 px desktop. Decorative, `aria-hidden`.
- Content (mobile, single column, left-aligned, padding-top 32 px): eyebrow (`--brass`) "Humble, TX · Aldine Westfield Rd" → H1 (`--t-hero`, uppercase, `--bone`) → lead (`--t-lead`, `--smoke`) → buttons: **Book on SQUIRE** (full width) then **See prices** ghost (full width) with 12 px gap → trust strip: pill (`--espresso-2`, 1 px `--line-dark`, `--r-pill`, 36 px tall, Outfit 600 15 px `--bone`) "★ 5.0 on SQUIRE · [N] reviews", star glyph in `--brass`; the count renders only once the owner confirms it.
- **Real cut photo:** on mobile a 4:5 frame below the trust strip (it may sit below the fold); on desktop (≥1024) the hero becomes 2 columns (7/5) with the photo on the right in a 4:5 frame, radius `--r-2`, with a D1-style offset frame: a 12 px `--brass` block offset 16 px down-right behind the photo. Caption under the frame in `--t-small` `--smoke`: "Skin fade + full beard · [barber]".
- Above the fold at 360×640: header 56 + 32 + eyebrow 16 + H1 (4 lines × 38) 152 + 16 + lead (2 lines) 60 + 24 + Book 52 = 408 px, so Book sits well above 640 even with the ES H1 at 5 lines.
- Minimum height: none on mobile (content-driven); desktop `min-height: 640px`.
- `id="hero-book"` on the hero Book button; the sticky bar observes it (§4.11).

**B. Inner-page hero (compact)**
- `--espresso` band, padding 40 px top / 48 px bottom mobile (72/80 desktop), straight bottom edge (the curve is a home-only signature).
- Breadcrumb (service and kids pages): `--t-small`, `--smoke`, separator `/`, current page not linked, `nav aria-label="Breadcrumb"`.
- Eyebrow (`--brass`) → H1 (`--t-h1`, sentence case, `--bone`) → optional chip row (price/time chip, §4.5) → lead (`--smoke`, max 2 lines) → primary Book (deep-linked to the page's SQUIRE service).
- Optional right-side photo on desktop for service pages (4:5, from the image plan).

### 4.4 Section heading with eyebrow (D2 pattern)

```
EYEBROW TEXT            ← --t-eyebrow, Outfit 600, uppercase, .16em, color --accent
Section heading         ← h2, --t-h2, color inherits (ink/bone)
Optional intro line.    ← --t-body/--t-lead, color --muted, max-width 56ch
```
- Alignment: **centered** for showcase sections (work strip, services tiles, testimonials, price list); **left** for content sections (Meet Johnny, Visit, FAQ) and always left on inner-page content.
- The eyebrow is a `<p>` before the `<h2>` (not inside it), so the heading text stays clean for SEO. Example pairs: "Real work · Trabajo real", "What it costs · Precios", "Plan your visit · Visítanos".
- Optional ornament (D2): a 32×2 px `--accent` rule below the H2, 12 px gap, centered sections only.

### 4.5 Service card (price tier card; D1 white card with line icon)

- Container: `--paper`, radius `--r-2`, `--shadow-card`, padding 24/32 px, text-align left on mobile (center was D1; left scans faster for prices).
- Top: line icon 40 px, 1.5 px stroke, `--brass-deep` (icon set in §4.14).
- Title H3 (e.g. "Hair Cut"), then price row: price `--t-price` `--brass-deep` + "· 45 min" in `--t-small` `--stone`.
- Inclusions list (3–4 items), star bullets (§1.3), `--t-body` `--ink`; "Hot towels included" item shown as a brass chip at the top of the list: chip = `--sand` bg, `--brass-deep` text, Outfit 600 13 px uppercase .08em, height 28 px, radius `--r-1`.
- Optional tag on the $63 card: "Full service" chip in `--espresso` bg / `--bone` text, top-right.
- Bottom: **Book this** primary, full width, deep link with `data-service-id`.
- Layout: 1 column mobile, 3 columns ≥1024 (2 + 1 centered at 600–1023). Equal heights via grid; button pinned to bottom.
- Hover (desktop): `--shadow-raise`. The whole card is **not** a link (the button is), to avoid nested interactive elements.

### 4.6 Image tile (D2 3-up tile with overlay label)

- `<a>` wrapping a `<figure>`: image aspect 4:5, `object-fit: cover`, radius `--r-0`.
- Bottom overlay gradient (§1.2), label inside at 20 px from bottom: optional 28 px white line icon, then title Outfit 700 22 px `--bone`, then a 32×2 px `--brass` rule (D2 detail), then on service tiles a `--t-small` `--smoke` line "From $43 · 45 min".
- Hover (desktop): image `scale(1.04)` over 400 ms inside `overflow:hidden`; rule widens to 56 px. Focus: outline on the `<a>`.
- **Straddle layout (D2 "Our Features"):** when tiles sit at a dark→cream boundary, the section uses a background `linear-gradient(var(--espresso) 0 55%, var(--cream) 55% 100%)` and the tiles overlap both. Use on the home services tiles only.
- Grid: mobile = horizontal scroll-snap row, tile width 78vw (shows the next tile's edge as a swipe cue), 16 px gap; ≥600 = 3 columns; ≥1024 3 or 4 columns.
- Work-strip variant (home §2): square 1:1 tiles, caption **below** the image (not overlaid) so it stays real text: "Low taper · [barber]" in Outfit 600 15 px + "Book a Hair Cut →" link. Strip ends with a "See the gallery →" tile (`--espresso-2`, centered link).

### 4.7 Price list (D2 dotted-leader list)

Used for the full menu on `/services/` and the quick-services block.

- **Semantics:** a real `<table>` with `<caption>` (visually hidden or as the H3), `<th scope="col">` Service · Time · Price · Included · Book. On <600 px rows restyle to blocks, so add `role="table"`, `role="row"`, `role="cell"`/`"columnheader"` explicitly (display changes drop native table semantics in some browsers).
- **Visual row (all widths):**
  ```
  Haircut + Beard Shape Up ·························· $63
  60 min · Hot towels · Razor detail · Full shape      [Book this]
  ```
  Line 1: service name Outfit 700 18 px (`--ink`/`--bone`), a flexible leader (`flex:1; border-bottom: 2px dotted var(--line); margin: 0 12px; transform: translateY(-5px)`), price `--t-price` in `--accent`. Line 2: `--t-small` `--muted` (time · inclusions), and the Book link: on mobile a full-width primary button below line 2; ≥1024 a compact primary button (44 px) right-aligned.
- Row spacing: 24 px; separators 1 px `--line` between rows.
- Two columns ≥1024 only for the quick-services list (D2 layout); the adult menu stays one column so the inclusions read.
- Works on both surfaces: menu on cream; home teaser may sit on espresso.
- Tags (e.g. "Full service", "Ages 5–15") as chips after the name.

### 4.8 Testimonial band (D2)

- Full-bleed band, `--espresso` + background slot `atmo-texture` (AI texture) under a heavy overlay (`rgb(23 17 12 / .86)`), or the CSS fallback. Padding 64/112 px.
- Centered, max-width 720 px. Per quote: rating glyphs (only the stars that review actually gave; `aria-label="5 out of 5 stars"`) in `--brass` 18 px → quote in Jost 400 `--t-lead` `--bone`, with Outfit 800 64 px `--brass` opening quote mark above → attribution: name/initials as approved, Outfit 600 15 px uppercase .1em `--bone` → source line `--t-small` `--smoke`: "Google · March 2026" with "Read on Google" link (`--focus-dark`-colored underline on focus).
- Multiple quotes: on mobile a native scroll-snap row (no autoplay), with dot indicators as `<a href="#quote-2">` (48 px targets). Desktop: 3 short quotes in columns, or one large quote.
- **No avatar photos** unless the reviewer gave photo permission (D2's avatar is dropped by default). **No aggregate star count or Review schema.** Platform label on every quote; never merge counts.

### 4.9 CTA band (closing Book band)

- `--espresso-2` band, padding 48/72 px, with the **🇵🇷 stripe** (§1.3) on its top edge: the one stripe use per page.
- Content centered on mobile, split on desktop (text left / buttons right): H2 "Book anytime on SQUIRE" (`--bone`) → line "SQUIRE takes bookings 24/7." / "Reserva a cualquier hora. SQUIRE está abierto 24/7." in `--smoke` → **Book on SQUIRE** primary + **Call** ghost.
- Home "evening booking band" (home §6) is the same component with the copy "Thinking about tomorrow? Book tonight, in under a minute, on your phone." **Guardrail:** never "Book tonight for tomorrow" or any next-day promise (SEO plan §1).
- On `/book/` the band is replaced by "Trouble booking?" (Call · Directions).

### 4.10 FAQ item

- `<details>`/`<summary>` (works without JS; server-rendered). Optional `name` attribute for exclusive accordion is fine but not required.
- Summary: Outfit 600 `--t-h3`, `--ink`, min height 64 px, padding 20px 56px 20px 0, plus/minus icon 24 px in `--accent` at right (rotate 45° when open; no rotation under reduced motion). Separator 1 px `--line-light` top and bottom.
- Answer: Jost `--t-body` `--ink`, padding-bottom 24 px, max 68ch. First sentence is the direct answer (AEO). Then a `link-arrow` to the page that owns the answer, and where relevant a Book link.
- Group headings (FAQ page): eyebrow-style labels (Appointments · Choosing a service · Family · Location).
- FAQPage schema only for questions visible on that page, text matching exactly.

### 4.11 Sticky mobile bar (structure plan §3.2)

```
┌─────────────────────────────────────────────────┐
│ [☎ Call]  [⌖ Directions]  [ BOOK ON SQUIRE   ]  │ 64 px + env(safe-area-inset-bottom)
└─────────────────────────────────────────────────┘
     22%          22%                 56%
```
- `<1024 px` only. `position: fixed; inset-inline: 0; bottom: 0`, `--espresso` bg, 1 px `--line-dark` top border, padding 8 px 12px calc(8px + env(safe-area-inset-bottom)).
- Call / Directions: stacked icon (20 px) over label (Outfit 600 13 px — the one place 13 px is allowed because the icon carries meaning and the label is a duplicate of a visible pattern; raise to 15 px if it fits in ES: "Llamar", "Cómo llegar" ✓ fits at 360 px), `--bone`, 48 px tall, `--r-1`, hover/active background `--espresso-2`.
- Book: primary button 48 px tall, label "Book on SQUIRE" / "Reserva en SQUIRE", `data-cta-location="sticky"`.
- Visibility: hidden until `#hero-book` (or the inner hero's Book button) leaves the viewport (IntersectionObserver); then stays. Implement with `transform: translateY(100%)` → `0` (no layout shift); reduced motion = instant. Without JS: the bar is always visible (acceptable fallback).
- `body { padding-bottom: calc(var(--sticky-h) + env(safe-area-inset-bottom)); }` below 1024 px so content, focus rings and footer are never covered.
- Hidden while the on-screen keyboard is open (`visualViewport` height shrink > 150 px) — the site has no forms at launch, so this is a safety rule.
- On `/book/` and `/es/reservar/`: Call · Directions only, each 50%.

### 4.12 Footer (D2 dark footer)

- Above the footer on every page: the CTA band (§4.9).
- Footer surface `--espresso`, padding 64 px top / 32 px bottom (+ sticky-bar padding on mobile).
- Columns: mobile 1 column (order below); ≥600 2 columns; ≥1024 4 columns.
  1. **Book**: wordmark + flag, line "Book anytime on SQUIRE: day or night.", Book primary, Call and Directions links.
  2. **Visit / NAP**: H3 "Visit" → "P.R. Barber Studio" / "20713 Aldine Westfield Rd [Ste — owner to confirm]" / "Humble, TX 77338" / phone (Outfit 700 22 px `--brass`, D2 style; `tel:` on mobile). Must match the owner fact sheet character for character.
  3. **Hours** (D2 dotted-leader hours): H3 "Hours" → rows `Monday ······ 10:00 AM – 7:00 PM` (values from the owner; placeholder until then) using the leader from §4.7, today's row in `--brass` with `aria-current="date"`. Closed days say "Closed".
  4. **Links**: Services · Kids · Gallery · About · Visit · Reviews · FAQ · Book; social icons (owner-confirmed handles only), 48 px targets, `--smoke` → `--brass` on hover.
- Bottom bar: 1 px `--line-dark` top border, `--t-small` `--smoke`: language switch · "Booking is handled by SQUIRE." · © 2026 P.R. Barber Studio.

### 4.13 Atmosphere fallback (`.atmo-fallback`)

Used wherever an AI atmosphere slot has no approved image yet, so the build never blocks:

```css
.atmo-fallback {
  background-color: var(--espresso);
  background-image:
    radial-gradient(120% 80% at 80% 10%, rgb(201 165 126 / .16) 0%, transparent 55%),
    radial-gradient(90% 70% at 10% 100%, rgb(200 51 27 / .10) 0%, transparent 60%),
    repeating-linear-gradient(115deg, rgb(255 255 255 / .018) 0 2px, transparent 2px 9px),
    linear-gradient(180deg, #1E1610 0%, var(--espresso) 100%);
}
```
The warm brass glow + faint diagonal grain reads like a dim shop at night without pretending to be a photo. Real photo slots with no owner photo yet use a `--sand` box (aspect-ratio locked) with a centered line icon and the text "Photo coming soon" in `--stone`; never a stock substitute.

### 4.14 Icons

Line icons, 1.5 px stroke at 24 px grid, round caps/joins, `currentColor`, no fills (D1/D2 style). Needed set: scissors, clipper, straight razor, hot towel (folded towel + steam), kid (small head + cowlick), beard, clock, map pin, phone, calendar, star (filled, for ratings only), arrow-right, plus, menu, close, globe (language). Source: [Lucide](https://lucide.dev) for generic glyphs (`scissors`, `clock`, `map-pin`, `phone`, `calendar`, `star`, `arrow-right`, `plus`, `menu`, `x`, `globe`); the barber-specific glyphs (clipper, razor, towel, beard, kid) are custom SVGs drawn in [mockup-home.html](mockup-home.html) (search `<symbol id="i-`). Decorative icons get `aria-hidden="true"`.

### 4.15 Photo frame and caption

- Real-work photos: radius `--r-2` in content, `--r-0` in tiles/gallery; `aspect-ratio` always set; `loading="lazy"` except the LCP image; Astro `<Picture>` with AVIF + WebP, widths 360/600/900/1200.
- Captions are real text in `<figcaption>`: "Style · Barber" in Outfit 600 15 px + optional service link. Never baked into images.
- Gallery filter chips: `--r-pill`, 40 px tall (48 px hit area via padding), Outfit 600 15 px; default `--paper` bg + `--line-light` border + `--ink`; selected `--espresso` bg + `--bone`, `aria-pressed="true"`.

### 4.16 Feature split (D1 split image + 2×2 grid)

- Desktop: image (5 cols, 4:5 real photo) + `--sand` panel (7 cols) holding a 2×2 grid of `--paper` mini-cards (padding 24, title Outfit 700 18 px in `--brass-deep`, text `--t-body` `--stone`). Mobile: image on top, cards stacked.
- Used for the "How Johnny works" principles (About) and "What's included" (Haircuts). Titles must be facts the owner approves ("45 minutes, not rushed", "Hot towels on every adult cut"), never D1's filler claims ("Luxury & discretion").

### 4.17 Price/time chip

Inline chip for inner heroes: `--espresso-2` bg on dark heroes (`--bone` text, 1 px `--line-dark`) or `--sand` on light; Outfit 600 15 px; height 36 px; radius `--r-1`; content e.g. "Ages 5–15 · 30 min · $33".

---

## 5. Voice cues for designers and copywriters

- English: short, confident, local. "Fresh fade, hot towel, out the door feeling right." Prices and minutes beat adjectives.
- Spanish: natural US Spanish with **tú** ("Tu corte, a tu hora."). SQUIRE service names stay in English with a Spanish gloss.
- Never: "only shop with hot towels", "Hablamos español" (until the owner confirms), next-day promises, bundles/discounts, merged Google + SQUIRE counts, invented stats (D1's "256K customers" pattern), competitor comparisons.

## 6. Handoff checklist for Isa

1. Paste §3.6 tokens; set each section's surface class.
2. Self-host Outfit + Jost variable (latin subset only); preload Outfit.
3. Build components §4.1–4.17 as Astro components (`Header`, `Hero`, `SectionHeading`, `ServiceCard`, `ImageTile`, `WorkStrip`, `PriceList`, `TestimonialBand`, `CtaBand`, `FaqItem`, `StickyBar`, `Footer`, `AtmoFallback`, `PhotoFrame`, `FeatureSplit`, `Chip`).
4. Page compositions: [page-layouts.md](page-layouts.md). Photo assignments and crops: [image-plan.md](image-plan.md).
5. Reference implementation of the home page: [mockup-home.html](mockup-home.html) (static prototype, not production code).
6. I review every built page against this spec at 360, 768 and 1280 px before launch: contrast, focus order, tap targets, above-the-fold Book, sticky-bar behavior, ES parity.
