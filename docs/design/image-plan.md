# P.R. Barber Studio image plan (v1)

Prepared November 29, 2026 by Avery. Reviewer: Morgan. Build owner: Isa. Slot IDs are used in [page-layouts.md](page-layouts.md); components are in [design-system.md](design-system.md).

## 1. Rules

1. **Real work first.** The owner's cut photos in `docs/images/*.jpg` fill every hero frame, work tile, service tile and gallery slot. They are the only images that show haircuts, people or the shop.
2. **Three kinds of slot, never mixed:**
   - `W-` / `S-` = real owner cut photos (on file now).
   - `P-` = real owner photos **not on file yet** (exterior, interior, ritual steps, SQUIRE screenshot, before/after pairs). Until they arrive, the slot shows the "Photo coming soon" box (design-system §4.13) or the section shows text only. Never a stock or AI stand-in.
   - `A-` = AI atmosphere (tools, textures, an empty chair detail, a hot towel). **Decorative backgrounds only:** `alt=""`, under a heavy espresso overlay (except `A-corner`, a tools cutout with no background, which sits behind the home service cards with no overlay; board 2026-11-30), never captioned, never in the gallery grid or any "our shop" photo slot. On Gallery, About and Visit they appear only as the inner-hero background, as tabletop still lifes with no room in them (board 2026-12-07). They must not show people, hands, faces, a storefront, signage, logos or anything that could pass as P.R. Barber Studio, its barbers or its clients. No fake Johnny, ever.
3. **Provenance.** Isa keeps `src/assets/PROVENANCE.md` listing every shipped image: source (owner / AI model + date / map provider), consent status, and barber (for owner photos). AI files are prefixed `ai-`.
4. **Originals stay put.** Copy (don't move) `docs/images/*.jpg` into `src/assets/work/` for the Astro image pipeline.

## 2. Launch gates on the owner photos (★ = blocks publishing that photo)

- ★ **Client consent.** Every photo shows an identifiable client (face or profile, several with tattoos). The owner confirms each client agreed to web/social use (WS §6 photo-consent template). Photos without confirmation are removed from the build, not blurred.
- ★ **Guardian consent for minors.** `kids-fade-zigzag-design.jpg` is a child. `lightning-bolt-design-low-fade.jpg` may be a minor (age unconfirmed); treat it as one. Both need written guardian consent. The kids page and home Kids section fall back to the "Photo coming soon" box until then.
- **Barber attribution.** Captions follow the "Style · Barber" pattern (WS §2.1 #2), but no photo says who cut it. The owner names the barber per photo; until then captions show the style only (no "· Johnny" guess).
- **Inclusion claims.** No photo shows a hot towel. The "hot towel visible" hero shot (WS §6) and the ritual steps are still needed from the owner.

## 3. Owner photo inventory and slot map

All files in `site/src/assets/work/` are 1:1 JPEGs (1200×1200 unless the row gives a size). Focal point = `object-position` for 4:5 or 16:9 crops.

| # | File | Style tags (gallery filter) | Slots | Focal point | Notes |
|---|---|---|---|---|---|
| 1 | `buzz-cut-skin-fade-lineup.jpg` (1040) | Fades | `S-fades` (home tile), `W-fade-skin` | 45% 50% | Clean skin fade; strong for the comparison |
| 2 | `coily-top-taper-lineup.jpg` | Fades | `W-haircuts-2` | 55% 45% | |
| 3 | `curly-fringe-low-fade-lineup.jpg` | Fades | `W-about` (home about block, small photo), `W-fade-low` | 50% 45% | Sharpest line-up in the set |
| 4 | `curly-mohawk-burst-fade.jpg` | Fades | `W-strip-6`, `W-fades-3` | 50% 40% | Real shop interior visible in the background |
| 5 | `curly-top-high-skin-fade.jpg` | Fades | `W-fades-1` | 60% 45% | Real shop interior visible |
| 6 | `curly-top-low-taper-fade.jpg` | Fades | `W-strip-3`, `W-fade-taper` | 40% 45% | |
| 7 | `curly-top-temple-taper.jpg` (1040) | Fades | `W-strip-8`, `W-about-1` | 45% 40% | |
| 8 | `drop-fade-cross-design.jpg` | Fades, Designs | `W-strip-5`, `W-fades-5` | 50% 50% | Design work; cross motif, keep caption neutral |
| 9 | `full-curly-top-tapered-neckline.jpg` | Fades | `W-haircuts-hero` | 40% 45% | |
| 10 | `kids-fade-zigzag-design.jpg` | Kids, Designs | `S-kids` | 55% 45% | ★ Guardian consent |
| 11 | `lightning-bolt-design-low-fade.jpg` | Kids?, Designs | `W-kids-2` | 50% 45% | ★ Treat as minor until age confirmed |
| 12 | `long-curly-top-burst-fade.jpg` | Fades | `W-haircuts-4`, `W-fades-4` | 45% 40% | |
| 13 | `low-taper-fade-full-beard.jpg` | Fades, Beard | `S-haircut-beard` (home tile), `W-beard-1` | 50% 50% | |
| 14 | `mid-skin-fade-short-crop.jpg` | Fades | `W-strip-2`, `W-fades-hero` | 45% 50% | |
| 15 | `skin-fade-full-beard.jpg` | Fades, Beard | `W-strip-1` (first home work tile), `W-beard-hero` | 58% 50% | Cut + beard matches the home H1. It no longer fills the home hero (design-system §5) |
| 16 | `textured-crop-taper-neckline.jpg` | Fades | `S-haircuts` (home tile), `W-haircuts-1` | 55% 45% | |
| 17 | `textured-top-mid-skin-fade.jpg` | Fades | `W-strip-7`, `W-fades-2` | 55% 45% | |
| 18 | `tied-top-low-fade-hard-part.jpg` | Fades | `W-strip-4`, `W-fades-6` | 50% 45% | |
| 19 | `undercut-high-fade-tied-top.jpg` | Fades | `W-haircuts-3` | 50% 45% | Face tattoos; confirm consent specifically |
| 20 | `short-crop-low-taper-lineup.jpg` (1170) | Fades | Gallery only | 42% 50% | Square crop of a tall phone photo. Consent confirmed by the board 2026-12-02 |
| 21 | `mid-skin-fade-beard-lineup.jpg` (1170) | Fades, Beard | `W-beard-2` | 50% 45% | Square crop that leaves out a phone editor's text placeholder. Consent confirmed by the board 2026-12-02 |

`docs/images/p.r. barber studio - Google Search.html` is a saved search page, not an image; ignore it.

**Gallery (`/gallery/`):** every photo the build may show, in the order of `galleryOrder` in `site/src/data/photos.ts`: the strongest work first so the first screen sells, kids photos last (Kids filter, consent-gated). Filters per the WS: Fades · Beard · Kids. "Designs" is an optional fourth chip if Morgan agrees (3 photos qualify).

**Home duplicates check:** the hero is the `A-hero-bg` tools still life (the shop interior if its files are missing, in which case the about block drops the interior). The about block uses the interior + 3, the service cards use icons only, and the 8 strip tiles are 15, 14, 6, 18, 8, 4, 17 and 7. Nothing repeats on the home page.

**Rendering spec** — Astro `<Picture>` serves AVIF and WebP at widths suited to the layout. The gallery offers a 320 px thumbnail for smaller screens and keeps a separate image for the full-size viewer. Each page gives its hero background `loading="eager"` and `fetchpriority="high"` so it can appear with the headline. Other photos load lazily. Decorative `A-` backgrounds use `<img alt="">`, stay within 80 KB per rendered file and never use preload links.

## 4. Owner photos still needed (`P-` slots)

| Slot | What | Used on | Fallback until supplied |
|---|---|---|---|
| `P-johnny` | Retired (board 2026-12-09): no photo of Johnny ships, real or AI | Home §6, About hero, Book, service "Book with Johnny" cards | Always the monogram card: "PR" in gold on near-black with a gold rule; text "Johnny Cuevas" |
| `P-barber-*` | Other barbers' portraits (if confirmed) | About §6, Book §3 | Section hidden |
| `P-ritual-1…3` | Hot towel → cut → razor detail | Haircuts §3 | "Photo coming soon" frames over `A-towel` decorative panel |
| `S-lineup-pair` | Beard Line Up vs Shape Up before/after pairs | Services §3, Haircut + beard §3 | "Photo coming soon" boxes |
| `P-exterior`, `P-entrance` | Storefront and entrance for wayfinding | Home §8, Visit §4 | Text only |
| `P-interior` | Chair/interior, music, decor as it really is | About §5 | Text only |
| `P-squire-flow` | Screenshot of the owner's real SQUIRE booking flow on a phone | Book §5 | Numbered text steps |

## 5. AI atmosphere slots (`A-`)

The Higgsfield MCP connector can generate images (the `A-corner` file and the hero and inner-hero still lifes came from it). Prompts are in [image-prompts.md](image-prompts.md), and generated originals are kept in `docs/design/generated/`. Every `A-` slot without an approved file uses `.atmo-fallback` (design-system §4.13).

| Slot | File name(s) | Aspect | Used on | Overlay |
|---|---|---|---|---|
| `A-hero-bg` | `ai-hero-tools-desktop.webp`, `ai-hero-tools-mobile.webp` | 1:1, 9:16 | Home hero (board 2026-12-09). The square file fills the right 62% from 1024 px; the tall one is full-bleed below, tools in its top ~40% | 1024 px and up: ink fade from the left and bottom. Phones: `.2 → .85 → ink` top to bottom, dark behind the copy |
| `A-texture` | `ai-texture-leather-walnut.webp` | 3:2 | Not used since v3: the testimonial band is a white card on sand | n/a |
| `A-tools` | `ai-tools-flatlay.webp` | 16:9 | Inner heroes: Services, Haircuts, Fades, Haircut + beard, Book | Phones `.74 → .90` top to bottom; 1024 px and up `.92` behind the text fading to `.25` on the right, where the subject sits |
| `A-chair` | `ai-chair-detail.webp` | 16:9 | Inner heroes: FAQ, Reviews | Same as `A-tools` |
| `A-kids` | `ai-kids-still-life.webp` | 16:9 | Inner hero: Kids & family | Same as `A-tools` |
| `A-mirror` | `ai-mirror-detail.webp` | 16:9 | Inner hero: Gallery | Same as `A-tools` |
| `A-strop` | `ai-strop-still-life.webp` | 16:9 | Inner hero: About (the PR monogram sits on top on the right) | Same as `A-tools` |
| `A-welcome` | `ai-welcome-counter.webp` | 16:9 | Inner hero: Visit | Same as `A-tools` |
| `A-towel` | `ai-hot-towel.webp` | 4:5 | Haircuts §3 decorative panel; optional home price-section accent | `.70` flat |
| `A-corner` | `ai-tools-corner.webp` (transparent cutout) | 1:1 | Home Services section, fanned out of the bottom-left corner behind the cards, 1024 px and up only | None: no background to darken, and the cards cover it |

Acceptance check before any `A-` file ships (Avery): no people, hands, faces, text, logos, flags, signage or shopfront; nothing that looks like a specific real shop; overlay applied (`A-corner` excepted); `alt=""`; listed in PROVENANCE.md.

## 6. Fill status, Dec 2026

Audit by Avery, November 29, 2026, for Isa to build from. Method: `grep -rnE 'PhotoSoon|monogram|atmo' site/src` plus every `<InnerHero … atmo>`. Each EN view is shared by its ES twin (`/es/…`), so every row covers both languages. Reviewer: Morgan.

**Decision key:** (a) fill now with an existing owner photo · (b) founder portrait (retired 2026-12-09: these slots show the monogram) · (c) Nano Banana prompt (atmosphere only, §5 rules) · (d) must stay owner-supplied, fallback kept.

### 6.1 Founder portrait (retired)

**Superseded 2026-12-09.** Johnny has no good photo to share, so the board decided the site shows no photo of him, real or AI-edited. The graded crop and the AI edit were deleted from `site/src/assets/team/`, `gates.johnnyPortrait` was removed, and the About `Person` JSON-LD has no `image`. Every `P-johnny` slot shows the PR monogram. The owner's original stays in `docs/images/`. Don't add a portrait or AI likeness back unless the board reverses this.

### 6.2 Slot table

| ID | Page (EN · ES) | Slot (file:line) | Current fallback | Decision | What goes there exactly |
|---|---|---|---|---|---|
| H-1 | Home `/` · `/es/` | Full-bleed hero image (`.hero-media`) | Shop interior (g02) | **Filled** `A-hero-bg` (board 2026-12-09, replacing the founder portrait) | `ai/ai-hero-tools-desktop.webp` (1:1, 1024 px and up) + `ai/ai-hero-tools-mobile.webp` (9:16), one art-directed `<picture>`, `alt=""`, eager LCP image. Ships in production: tools only. `og:image` is the shop interior. Prompts: image-prompts §1 |
| H-2 | Home | Kids split (`Home.astro:203`) | `PhotoSoon` + gate note | **Filled** (GBP g15, board 2026-11-29) | `work/kids-low-taper-slick-back.jpg` (4:5). Minor: renders in PREVIEW builds only; production shows `PhotoSoon` until `gates.minorPhotoConsent` (check fails if the file reaches a production dist). `kids-fade-zigzag-design.jpg` is the alternate |
| H-3 | Home | Meet Johnny signature avatar (`.signature .av`) | "PR" circle | **Monogram** (board 2026-12-09) | "PR" circle, no photo. The about block's photos are the shop interior (AB-3 file) + `W-about` |
| H-4 | Home | Map panel (`MapEmbed.astro`) | none | **Filled** by a live Google Maps embed (board 2026-11-30) | No image needed. Never AI |
| H-5 | Home | Testimonial band (`.testi`) | none | **None** since v3 (white card on sand, design-system §4.8) | `A-texture` is no longer used on Home. The section only renders when real reviews exist |
| H-6 | Home | Services section corner (`.svc-corner`) | none | **Filled** `A-corner` (board 2026-11-30, modeled on the Hairline theme's services section) | `ai/ai-tools-corner.webp`, `alt=""`, lazy, 1024 px and up. Ships in production: it shows tools only |
| AB-1 | About `/about/` · `/es/nosotros/` | Hero side (`About.astro:72` `.monogram`) | Monogram | **Monogram** (board 2026-12-09) | PR monogram card, no photo |
| AB-2 | About | "How Johnny works" feature (`About.astro:87`) | `PhotoSoon` only if consent gate off | Filled already | `curly-top-temple-taper.jpg` (`W-about-1`), no change. |
| AB-3 | About | "The shop" split (`About.astro:108`) | `PhotoSoon` | **Filled** (GBP g02, board 2026-11-29) | `shop/shop-interior-hex-lights.jpg` (4:5): interior, hex ceiling lights, red-caped chair, barber pole. No people, so it ships in production. ★ Owner to confirm it is the current shop. Still never `curly-top-high-skin-fade.jpg`/`curly-mohawk-burst-fade.jpg` |
| SV-1 | Services `/services/` · `/es/servicios/` | Inner hero background (`Services.astro:71` `atmo`) | Shop interior | **Filled** `A-tools` (2026-11-30) | `ai-tools-flatlay.webp`, overlay per §5. Prompt: image-prompts §3 |
| SV-2 | Services | Beard compare, "Line up" figure (`Services.astro:90`) | `PhotoSoon` | **Filled** (GBP g10, board 2026-11-29) | `work/beard-line-up-full-beard.jpg` (4:3). "Line up" label is board-directed, not owner-confirmed (PROVENANCE.md); adult consent gate as other work photos |
| SV-3 | Services | Beard compare, "Shape up" figure (`Services.astro:94`) | `PhotoSoon` | **Filled** (GBP g09, board 2026-11-29) | `work/beard-shape-up-short-beard.jpg` (4:3). "Shape up" label is board-directed, not owner-confirmed |
| HC-1 | Haircuts `/services/haircuts/` · `/es/servicios/cortes/` | Inner hero background (`Haircuts.astro:85` `atmo`) | Shop interior | **Filled** `A-tools` (2026-11-30) | `ai-tools-flatlay.webp`, overlay per §5. Side photo stays `full-curly-top-tapered-neckline.jpg` |
| HC-2 | Haircuts | Inclusions panel (`Haircuts.astro:102` `.feature-img.atmo-fallback`) | `PhotoSoon` on `.atmo-fallback` | **(c)** background + **(d)** photos | Background: `ai-hot-towel.webp`, `.70` overlay, `alt=""`, **only after Johnny confirms a hot-towel step is part of this service** (it's ★ in the copy; an AI towel next to an unconfirmed "Hot towel" step reads as a claim). The `PhotoSoon` box stays on top until the owner's `P-ritual-1…3` photos arrive. No cut photo here: the panel promises the process, not a result. Prompt: §5 |
| HC-3 | Haircuts | Book-with-Johnny card (`JohnnyCard.astro:11`) | Small monogram | **Monogram** (board 2026-12-09) | Small PR monogram, no photo |
| FD-1 | Fades `/services/fades/` · `/es/servicios/degradados/` | Inner hero background (`Fades.astro:85` `atmo`) | Shop interior | **Filled** `A-tools` (2026-11-30) | Same as SV-1. Side photo stays `mid-skin-fade-short-crop.jpg` |
| FD-2 | Fades | JohnnyCard | Small monogram | **Monogram** (board 2026-12-09) | Small PR monogram, no photo |
| HB-1 | Haircut + beard `/services/haircut-beard/` · `/es/servicios/corte-y-barba/` | Inner hero background (`HaircutBeard.astro:90` `atmo`) | Shop interior | **Filled** `A-tools` (2026-11-30) | Same as SV-1. Side photo stays `skin-fade-full-beard.jpg` |
| HB-2 | Haircut + beard | "Before" figure (`HaircutBeard.astro:122`) | `PhotoSoon` "Before" | **(d)** before/after | Owner's real before photo of the same client as HB-3. Never a random cut photo, never AI |
| HB-3 | Haircut + beard | "After" figure (`HaircutBeard.astro:123`) | `PhotoSoon` "After" | **(d)** before/after | Matching after photo |
| HB-4 | Haircut + beard | JohnnyCard | Small monogram | **Monogram** (board 2026-12-09) | Small PR monogram, no photo |
| KD-1 | Kids `/services/kids-haircuts/` · `/es/servicios/cortes-para-ninos/` | Inner hero background (`Kids.astro:86` `atmo`) | Shop interior | **Filled** `A-kids` (2026-11-30) | `ai-kids-still-life.webp`: lollipop jar, brush, comb, toy car. No child: the real kids photos stay consent-gated. Prompt: image-prompts §4b |
| KD-2 | Kids | Hero side | — | **Removed** (board 2026-11-30) | The hero shows only the KD-1 background, as production already did while kids photos are gated. No side photo |
| KD-3 | Kids | Split image (`Kids.astro:111`) | `PhotoSoon` | **Filled** (GBP g15, board 2026-11-30) | `work/kids-low-taper-slick-back.jpg` (4:5), same gate as H-2. It is already on Home and in the gallery, so the Kids page adds no child to the consent list. g14 (the same photo as `kids-fade-zigzag-design.jpg`) and g03 are not used. Alternates: `kids-fade-zigzag-design.jpg`, `lightning-bolt-design-low-fade.jpg` |
| BK-1 | Book `/book/` · `/es/reservar/` | Inner hero background (`Book.astro:65` `atmo`) | Shop interior | **Filled** `A-tools` (2026-11-30) | Same as SV-1 |
| BK-2 | Book | Your-barber card (`Book.astro:79` JohnnyCard) | Small monogram | **Monogram** (board 2026-12-09) | Small PR monogram, no photo |
| BK-3 | Book | SQUIRE flow (§5, numbered text) | Text steps | **(d)** `P-squire-flow` | Owner's real phone screenshot of the SQUIRE booking flow. Never a mock-up |
| FQ-1 | FAQ `/faq/` · `/es/preguntas-frecuentes/` | Inner hero background (`FaqPage.astro:82` `atmo`) | Shop interior | **Filled** `A-chair` (2026-11-30) | `ai-chair-detail.webp`, overlay per §5. Prompt: image-prompts §4 |
| RV-1 | Reviews `/reviews/` · `/es/opiniones/` | Inner hero background (`Reviews.astro:54` `atmo`) | Shop interior | **Filled** `A-chair` (2026-11-30) | Same as FQ-1 |
| VS-1 | Visit `/visit/` · `/es/visitanos/` | Map panel (`MapEmbed.astro`) | none | **Filled** by a live Google Maps embed (board 2026-11-30) | Same as H-4 |
| VS-2 | Visit | Entrance split (`Visit.astro:93`) | `PhotoSoon` | **Filled** (GBP g02, board 2026-11-29) | `shop/shop-interior-hex-lights.jpg` with figcaption "Inside the shop" / "Dentro de la barbería": it is **not** the entrance. A real storefront/entrance photo (`P-entrance`/`P-exterior`) is still wanted here |

Gallery (`/gallery/`) has no empty slot: every tile is an owner photo, and its inner hero is `A-mirror` (2026-12-07). The About and Visit inner heroes are `A-strop` and `A-welcome`; the real shop interior stays in their page bodies (AB-3, VS-2).

### 6.3 Totals and why there's no (a)

- **(a) fill now with an owner photo: 0.** Every empty slot promises a subject none of the 19 cut photos shows: a child (kids, consent-gated), a specific beard service, a before/after pair, the hot-towel process, the interior, the entrance, the map or the SQUIRE screen. Dropping a random fade photo into those would mislabel the work, which is exactly what the board brief rules out. The cut photos already fill every slot that just needs "real work" (hero frames, tiles, strips, gallery).
- **(b) founder portrait: 0.** The six slots (H-3, AB-1, HC-3, FD-2, HB-4, BK-2) show the PR monogram since the board retired the portrait on 2026-12-09.
- **(c) Nano Banana atmosphere: 11** (H-1, H-5, SV-1, HC-1, HC-2, FD-1, HB-1, KD-1, BK-1, FQ-1, RV-1), all covered (image-prompts §7). Filled 2026-11-30: every inner hero (SV-1, HC-1, FD-1, HB-1, KD-1, BK-1, FQ-1, RV-1). H-1 filled 2026-12-09 (`A-hero-bg`). Still open: HC-2 (`A-towel`, gated). H-5 is retired.
- **(d) owner-supplied, fallback kept: 12** (H-2, H-4, AB-3, SV-2, SV-3, HB-2, HB-3, KD-2, KD-3, BK-3, VS-1, VS-2, plus the `P-ritual` photos inside HC-2).
- Plus AB-2 and H-6 (`A-corner`), already filled.

### 6.4 Owner asks raised by this audit

1. Confirm Johnny's role (founder/owner/barber). No portrait is needed: the site shows none (board 2026-12-09).
2. `curly-top-high-skin-fade.jpg`: the client's cape is printed **"ESCOBARBER SHOP"**. Was this cut done at P.R. Barber Studio? If not, it must come out of the gallery and `W-fades-1`.
3. `curly-mohawk-burst-fade.jpg`: is the client an adult? If not, treat it like the two kids photos (guardian consent).
4. Still needed, as before (§4): interior, entrance/exterior, ritual steps (hot towel → cut → razor), beard line-up and shape-up examples, one before/after pair, SQUIRE screenshot.
