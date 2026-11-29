# Image provenance (image-plan.md rule 3)

Every image shipped by the site. Originals stay in `docs/images/` (copied, not moved).

| File (src/assets/work/) | Source | Client consent | Barber | Shipped? |
|---|---|---|---|---|
| buzz-cut-skin-fade-lineup.jpg | Owner photo (docs/images/, 2026-11-28) | ★ unconfirmed | ★ not named | Preview only until consent |
| coily-top-taper-lineup.jpg | Owner photo | ★ unconfirmed | ★ not named | Preview only until consent |
| curly-fringe-low-fade-lineup.jpg | Owner photo | ★ unconfirmed | ★ not named | Preview only until consent |
| curly-mohawk-burst-fade.jpg | Owner photo | ★ unconfirmed | ★ not named | Preview only until consent |
| curly-top-high-skin-fade.jpg | Owner photo | ★ unconfirmed | ★ not named | Preview only until consent |
| curly-top-low-taper-fade.jpg | Owner photo | ★ unconfirmed | ★ not named | Preview only until consent |
| curly-top-temple-taper.jpg | Owner photo | ★ unconfirmed | ★ not named | Preview only until consent |
| drop-fade-cross-design.jpg | Owner photo | ★ unconfirmed | ★ not named | Preview only until consent |
| full-curly-top-tapered-neckline.jpg | Owner photo | ★ unconfirmed | ★ not named | Preview only until consent |
| kids-fade-zigzag-design.jpg | Owner photo (minor) | ★ guardian consent required | ★ not named | **Never rendered** until `gates.minorPhotoConsent` |
| lightning-bolt-design-low-fade.jpg | Owner photo (treated as minor) | ★ guardian consent required | ★ not named | **Never rendered** until `gates.minorPhotoConsent` |
| long-curly-top-burst-fade.jpg | Owner photo | ★ unconfirmed | ★ not named | Preview only until consent |
| low-taper-fade-full-beard.jpg | Owner photo | ★ unconfirmed | ★ not named | Preview only until consent |
| mid-skin-fade-short-crop.jpg | Owner photo | ★ unconfirmed | ★ not named | Preview only until consent |
| skin-fade-full-beard.jpg | Owner photo (home hero / LCP) | ★ unconfirmed | ★ not named | Preview only until consent |
| textured-crop-taper-neckline.jpg | Owner photo | ★ unconfirmed | ★ not named | Preview only until consent |
| textured-top-mid-skin-fade.jpg | Owner photo | ★ unconfirmed | ★ not named | Preview only until consent |
| tied-top-low-fade-hard-part.jpg | Owner photo | ★ unconfirmed | ★ not named | Preview only until consent |
| undercut-high-fade-tied-top.jpg | Owner photo (face tattoos: confirm consent specifically) | ★ unconfirmed | ★ not named | Preview only until consent |

## Team portraits (src/assets/team/)

| File | Source | Consent | Used in | Shipped? |
|---|---|---|---|---|
| johnny-portrait.jpg (880×1100, 4:5) | Board-supplied photo of the founder, 2026-11-29 (`docs/images/526482284_18086742973780773_4884467160485636291_n.jpg`, original unchanged). Crop + one global tone grade only, no AI, no retouching: `docs/design/tools/founder-portrait-grade.mjs` (image-plan §6.1) | ★ Owner to confirm it is Johnny Cuevas and approve web use | Home §6 "Meet Johnny", About hero | Preview only until `gates.johnnyPortrait` |
| johnny-portrait-square.jpg (800×800) | Same source and process | ★ Same | `JohnnyCard` (Haircuts, Fades, Haircut + beard, Book) | Preview only until `gates.johnnyPortrait` |
| ai-founder-portrait.* | **Not on file yet.** Nano Banana Pro edit of the same photo (image-prompts §6). When added, record: model, date, "AI edit of owner-supplied photo; owner-approved in writing" | ★ Owner's written approval of this exact file | Replaces the real crop everywhere automatically (`src/data/images.ts`) | Only after approval |

Production (`PREVIEW_MODE=false`) renders the "PR" monogram in every portrait slot until `gates.johnnyPortrait = true` in `src/config/site.ts`.

## AI atmosphere (src/assets/ai/)

None yet. The Higgsfield connector can't generate images; the prompts are in `docs/design/image-prompts.md`. Until a file lands, every `A-` slot uses the CSS `.atmo-fallback` (design-system §4.13).

| Exact file name (any of .webp .jpg .png .avif) | Slot | Pages | Overlay |
|---|---|---|---|
| `ai-hero-tools-desktop` (16:9) + `ai-hero-tools-mobile` (9:16, used below 1024 px) | `A-hero-bg` | Home hero | `.55 → .80` gradient |
| `ai-texture-leather-walnut` (3:2) | `A-texture` | Home testimonial band | `.86` |
| `ai-tools-flatlay` (16:9) | `A-tools` | Inner heroes: Services, Haircuts, Fades, Haircut + beard, Kids, Book | `.85` |
| `ai-chair-detail` (16:9) | `A-chair` | Inner heroes: FAQ, Reviews | `.85` |
| `ai-hot-towel` (4:5) | `A-towel` | Haircuts §3 inclusions panel (production also needs `gates.hotTowelStep`) | `.70`, "Photo coming soon" frame stays on top |

Each rendered file is a lazy, `alt=""` WebP (≤1600 px wide, quality 45; the hero mobile file ≤800 px, the towel ≤900 px). `npm run check` fails if any `ai-*` output is over 80 KB or preloaded. Add a row below for every file you ship:

| File | Model + date | Approved by (Avery checklist, image-prompts.md) |
|---|---|---|
| — | — | — |

### How to add Higgsfield images

1. **Export.** In Higgsfield (Nano Banana Pro), download the approved pick as PNG. It must pass the checklist at the end of `docs/design/image-prompts.md` (no people, hands, text, logos or storefront). Keep the PNG in `docs/design/generated/`.
2. **Convert.** Make a WebP of 2400 px wide or less, so the repo stays small. Astro re-encodes it at build time anyway:
   `cwebp -q 82 -resize 2400 0 docs/design/generated/ai-tools-flatlay.png -o site/src/assets/ai/ai-tools-flatlay.webp`
   (No cwebp? `sips -s format jpeg -Z 2400 in.png --out site/src/assets/ai/ai-tools-flatlay.jpg` works too.)
3. **Name it exactly.** Put it in `site/src/assets/ai/` using the exact base name from the table above. Only the extension may differ. A wrong name is ignored silently and the slot keeps its fallback. For the founder edit, the file goes in `site/src/assets/team/ai-founder-portrait.jpg` (4:5, 880×1100). An optional `ai-founder-portrait-square.jpg` (800²) is used for the small card; otherwise the 4:5 file is cropped there.
4. **Rebuild.** `cd site && npm run build && npm run check`. The page picks the file up with no code change (`import.meta.glob` in `src/data/images.ts`). Then add the model, date and approver to the table above.

**Static map (`P-map`):** none yet; needs the approved pin. The map slot is a CSS panel linking to Google Maps directions.
