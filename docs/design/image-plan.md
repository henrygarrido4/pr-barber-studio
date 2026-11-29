# P.R. Barber Studio image plan (v1)

Prepared November 29, 2026 by Avery. Reviewer: Morgan. Build owner: Isa. Slot IDs are used in [page-layouts.md](page-layouts.md); components are in [design-system.md](design-system.md).

## 1. Rules

1. **Real work first.** The owner's 19 cut photos in `docs/images/*.jpg` fill every hero frame, work tile, service tile and gallery slot. They are the only images that show haircuts, people or the shop.
2. **Three kinds of slot, never mixed:**
   - `W-` / `S-` = real owner cut photos (on file now).
   - `P-` = real owner photos **not on file yet** (Johnny portrait, exterior, interior, ritual steps, SQUIRE screenshot, before/after pairs). Until they arrive, the slot shows the "Photo coming soon" box (design-system §4.13) or the section shows text only. Never a stock or AI stand-in.
   - `A-` = AI atmosphere (tools, textures, an empty chair detail, a hot towel). **Decorative backgrounds only:** `alt=""`, under a heavy espresso overlay, never captioned, never in the gallery, About, Visit or any "our shop" context. They must not show people, hands, faces, a storefront, signage, logos or anything that could pass as P.R. Barber Studio, its barbers or its clients. No fake Johnny, ever.
3. **Provenance.** Isa keeps `src/assets/PROVENANCE.md` listing every shipped image: source (owner / AI model + date / map provider), consent status, and barber (for owner photos). AI files are prefixed `ai-`.
4. **Originals stay put.** Copy (don't move) `docs/images/*.jpg` into `src/assets/work/` for the Astro image pipeline.

## 2. Launch gates on the owner photos (★ = blocks publishing that photo)

- ★ **Client consent.** Every photo shows an identifiable client (face or profile, several with tattoos). The owner confirms each client agreed to web/social use (WS §6 photo-consent template). Photos without confirmation are removed from the build, not blurred.
- ★ **Guardian consent for minors.** `kids-fade-zigzag-design.jpg` is a child. `lightning-bolt-design-low-fade.jpg` may be a minor (age unconfirmed); treat it as one. Both need written guardian consent. The kids page and home Kids section fall back to the "Photo coming soon" box until then.
- **Barber attribution.** Captions follow the "Style · Barber" pattern (WS §2.1 #2), but no photo says who cut it. The owner names the barber per photo; until then captions show the style only (no "· Johnny" guess).
- **Inclusion claims.** No photo shows a hot towel. The "hot towel visible" hero shot (WS §6) and the ritual steps are still needed from the owner.

## 3. Owner photo inventory and slot map

All files are 1:1 JPEGs (1200×1200, except two at 1040×1040). Focal point = `object-position` for 4:5 or 16:9 crops.

| # | File | Style tags (gallery filter) | Slots | Focal point | Notes |
|---|---|---|---|---|---|
| 1 | `buzz-cut-skin-fade-lineup.jpg` (1040) | Fades | `S-fades` (home tile), `W-fade-skin` | 45% 50% | Clean skin fade; strong for the comparison |
| 2 | `coily-top-taper-lineup.jpg` | Fades | `W-haircuts-2` | 55% 45% | |
| 3 | `curly-fringe-low-fade-lineup.jpg` | Fades | `W-strip-1`, `W-fade-low` | 50% 45% | Sharpest line-up in the set; hero alternate |
| 4 | `curly-mohawk-burst-fade.jpg` | Fades | `W-strip-6`, `W-fades-3` | 50% 40% | Real shop interior visible in the background |
| 5 | `curly-top-high-skin-fade.jpg` | Fades | `W-fades-1` | 60% 45% | Real shop interior visible |
| 6 | `curly-top-low-taper-fade.jpg` | Fades | `W-strip-3`, `W-fade-taper` | 40% 45% | |
| 7 | `curly-top-temple-taper.jpg` (1040) | Fades | `W-strip-8`, `W-about-1` | 45% 40% | |
| 8 | `drop-fade-cross-design.jpg` | Fades, Designs | `W-strip-5`, `W-fades-5` | 50% 50% | Design work; cross motif, keep caption neutral |
| 9 | `full-curly-top-tapered-neckline.jpg` | Fades | `W-haircuts-hero` | 40% 45% | |
| 10 | `kids-fade-zigzag-design.jpg` | Kids, Designs | `S-kids` | 55% 45% | ★ Guardian consent |
| 11 | `lightning-bolt-design-low-fade.jpg` | Kids?, Designs | `W-kids-2` | 50% 45% | ★ Treat as minor until age confirmed |
| 12 | `long-curly-top-burst-fade.jpg` | Fades | `W-haircuts-4`, `W-fades-4` | 45% 40% | |
| 13 | `low-taper-fade-full-beard.jpg` | Fades, Beard | `S-haircut-beard` (home tile), `W-beard-1` | 50% 50% | One of only 2 beard photos |
| 14 | `mid-skin-fade-short-crop.jpg` | Fades | `W-strip-2`, `W-fades-hero` | 45% 50% | |
| 15 | `skin-fade-full-beard.jpg` | Fades, Beard | **`W-hero`** (home hero frame), `W-beard-hero` | 58% 50% | Cut + beard = the home H1 ("haircuts and beard grooming") |
| 16 | `textured-crop-taper-neckline.jpg` | Fades | `S-haircuts` (home tile), `W-haircuts-1` | 55% 45% | |
| 17 | `textured-top-mid-skin-fade.jpg` | Fades | `W-strip-7`, `W-fades-2` | 55% 45% | |
| 18 | `tied-top-low-fade-hard-part.jpg` | Fades | `W-strip-4`, `W-fades-6` | 50% 45% | |
| 19 | `undercut-high-fade-tied-top.jpg` | Fades | `W-haircuts-3` | 50% 45% | Face tattoos; confirm consent specifically |

`docs/images/p.r. barber studio - Google Search.html` is a saved search page, not an image; ignore it.

**Gallery (`/gallery/`):** all 19, in this order so the first screen is the strongest work: 3, 15, 14, 13, 1, 6, 18, 8, 4, 17, 16, 7, 9, 2, 12, 19, 5, then 10 and 11 last (Kids filter, consent-gated). Filters per the WS: Fades · Beard · Kids. "Designs" is an optional fourth chip if Morgan agrees (3 photos qualify).

**Home duplicates check:** the hero (15), the 3 service tiles (16, 1, 13) and the 8 strip tiles (3, 14, 6, 18, 8, 4, 17, 7) are 12 different photos, so nothing repeats on the home page.

**Rendering spec:** Astro `<Picture>` with `formats={['avif','webp']}`, widths 360/600/900/1200 and `sizes` per component. The home hero frame (`W-hero`) is `loading="eager"` + `fetchpriority="high"`, ≤120 KB (WS §7). Every other owner photo is lazy. `A-` atmosphere images are CSS/`<img alt="">` backgrounds of ≤80 KB, never preloaded, so they can't become the LCP bottleneck.

## 4. Owner photos still needed (`P-` slots)

| Slot | What | Used on | Fallback until supplied |
|---|---|---|---|
| `P-johnny` | Johnny portrait, vertical 4:5, in the shop | Home §6, About hero, Book, service "Book with Johnny" cards | Monogram card: "PR" in Outfit 800 on `--espresso-2` with brass rule; text "Johnny Cuevas" |
| `P-barber-*` | Other barbers' portraits (if confirmed) | About §6, Book §3 | Section hidden |
| `P-ritual-1…3` | Hot towel → cut → razor detail | Haircuts §3 | "Photo coming soon" frames over `A-towel` decorative panel |
| `S-lineup-pair` | Beard Line Up vs Shape Up before/after pairs | Services §3, Haircut + beard §3 | "Photo coming soon" boxes |
| `P-exterior`, `P-entrance` | Storefront and entrance for wayfinding | Home §8, Visit §4 | Text only |
| `P-interior` | Chair/interior, music, decor as it really is | About §5 | Text only |
| `P-map` | Static map image of the verified pin (Google Static Maps or a Mapbox static image, generated by Isa from the approved coordinates) | Home §8, Visit §2 | Address text + Directions button |
| `P-squire-flow` | Screenshot of the owner's real SQUIRE booking flow on a phone | Book §5 | Numbered text steps |

## 5. AI atmosphere slots (`A-`)

The board asked for Higgsfield AI with Nano Banana Pro. Our Higgsfield connector can list models, balance and past generations but **cannot generate** (its own server notes say so), and this session has no other image-generation tool. So nothing is in `docs/design/generated/` yet. The prompts are in [image-prompts.md](image-prompts.md) for the board to run; the build uses `.atmo-fallback` (design-system §4.13) in every `A-` slot until approved files land.

| Slot | File name(s) | Aspect | Used on | Overlay |
|---|---|---|---|---|
| `A-hero-bg` | `ai-hero-tools-desktop.webp`, `ai-hero-tools-mobile.webp` | 16:9, 9:16 | Home hero background | `.55 → .80` gradient |
| `A-texture` | `ai-texture-leather-walnut.webp` | 3:2 | Testimonial band (home §9) | `.86` flat |
| `A-tools` | `ai-tools-flatlay.webp` | 16:9 | Inner heroes: Services, service pages, Book | `.85` flat |
| `A-chair` | `ai-chair-detail.webp` | 16:9 | Inner heroes: FAQ, Reviews | `.85` flat |
| `A-towel` | `ai-hot-towel.webp` | 4:5 | Haircuts §3 decorative panel; optional home price-section accent | `.70` flat |

Acceptance check before any `A-` file ships (Avery): no people, hands, faces, text, logos, flags, signage or shopfront; nothing that looks like a specific real shop; overlay applied; `alt=""`; listed in PROVENANCE.md.
