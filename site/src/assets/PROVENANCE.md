# Image provenance (image-plan.md rule 3)

Every image shipped by the site. Originals stay in `docs/images/` (copied, not moved).

| File (src/assets/work/) | Source | Client consent | Barber | Shipped? |
|---|---|---|---|---|
| buzz-cut-skin-fade-lineup.jpg | Owner photo (docs/images/, 2026-11-28) | Confirmed by the board 2026-11-30 | ★ not named | Yes (consent confirmed 2026-11-30) |
| coily-top-taper-lineup.jpg | Owner photo | Confirmed by the board 2026-11-30 | ★ not named | Yes (consent confirmed 2026-11-30) |
| curly-fringe-low-fade-lineup.jpg | Owner photo | Confirmed by the board 2026-11-30 | ★ not named | Yes (consent confirmed 2026-11-30) |
| curly-mohawk-burst-fade.jpg | Owner photo | Confirmed by the board 2026-11-30 | ★ not named | Yes (consent confirmed 2026-11-30) |
| curly-top-high-skin-fade.jpg | Owner photo | Confirmed by the board 2026-11-30 | ★ not named | Yes (consent confirmed 2026-11-30) |
| curly-top-low-taper-fade.jpg | Owner photo | Confirmed by the board 2026-11-30 | ★ not named | Yes (consent confirmed 2026-11-30) |
| curly-top-temple-taper.jpg | Owner photo | Confirmed by the board 2026-11-30 | ★ not named | Yes (consent confirmed 2026-11-30) |
| drop-fade-cross-design.jpg | Owner photo | Confirmed by the board 2026-11-30 | ★ not named | Yes (consent confirmed 2026-11-30) |
| full-curly-top-tapered-neckline.jpg | Owner photo | Confirmed by the board 2026-11-30 | ★ not named | Yes (consent confirmed 2026-11-30) |
| kids-fade-zigzag-design.jpg | Owner photo (minor) | Guardian consent confirmed by the board 2026-11-30 | ★ not named | Alternate; ships since `gates.minorPhotoConsent` opened 2026-11-30 |
| lightning-bolt-design-low-fade.jpg | Owner photo (treated as minor); 44 px white side bars baked into the original cropped off (centered 1112 px square, no retouching) | Guardian consent confirmed by the board 2026-11-30 | ★ not named | Alternate; ships since `gates.minorPhotoConsent` opened 2026-11-30 |
| long-curly-top-burst-fade.jpg | Owner photo | Confirmed by the board 2026-11-30 | ★ not named | Yes (consent confirmed 2026-11-30) |
| low-taper-fade-full-beard.jpg | Owner photo | Confirmed by the board 2026-11-30 | ★ not named | Yes (consent confirmed 2026-11-30) |
| mid-skin-fade-beard-lineup.jpg | Board-supplied 2026-12-01, saved from Facebook (fbcdn.net) as `netlify.toml.jpg`. Original unchanged in `docs/images/` (1170×1800); it has a phone editor's "Agrega texto..." placeholder baked in at the bottom. Site copy: full-width 1170² square from y = 230, which leaves that text out. No retouching | Confirmed by the board 2026-12-02 | ★ not named | Yes (consent confirmed 2026-12-02) |
| mid-skin-fade-short-crop.jpg | Owner photo | Confirmed by the board 2026-11-30 | ★ not named | Yes (consent confirmed 2026-11-30) |
| short-crop-low-taper-lineup.jpg | Board-supplied 2026-12-01, saved from Facebook (fbcdn.net) as `941020432_1137446512488814_3102001257288543695_n.jpg`. Original unchanged in `docs/images/` (1170×2532). Site copy: full-width 1170² square from y = 480. No retouching | Confirmed by the board 2026-12-02 | ★ not named | Yes (consent confirmed 2026-12-02) |
| skin-fade-full-beard.jpg | Owner photo (first home gallery tile) | Confirmed by the board 2026-11-30 | ★ not named | Yes (consent confirmed 2026-11-30) |
| textured-crop-taper-neckline.jpg | Owner photo | Confirmed by the board 2026-11-30 | ★ not named | Yes (consent confirmed 2026-11-30) |
| textured-top-mid-skin-fade.jpg | Owner photo | Confirmed by the board 2026-11-30 | ★ not named | Yes (consent confirmed 2026-11-30) |
| tied-top-low-fade-hard-part.jpg | Owner photo | Confirmed by the board 2026-11-30 | ★ not named | Yes (consent confirmed 2026-11-30) |
| undercut-high-fade-tied-top.jpg | Owner photo (face tattoos: confirm consent specifically) | Confirmed by the board 2026-11-30 | ★ not named | Yes (consent confirmed 2026-11-30) |

## Studio branding

| File | Source | Use |
|---|---|---|
| `src/assets/pr-barber-studio.png` | Original green badge from `PR-Barber-Studio-Green-09.png`, selected for the studio website and SQUIRE | Header, footer, PNG favicon, home screen icon and business metadata |
| `public/favicon.svg` | Simplified barber pole and two stars from the green badge | Small browser tabs |

## Google Business Profile photos (src/assets/work/, src/assets/shop/)

Source for every row: **the owner's Google Business Profile** (photo strip on the shop's Google listing), downloaded at full size (`=s2000`) on **2026-11-29 on board instruction** (task "Generate images"). Originals unchanged in `docs/images/google-business-profile/gNN.jpg`; URLs from its `source-urls.txt`. Crops: `site/scripts/crop-gbp.mjs` (full width, slot aspect ratio, no retouching); EXIF/GPS stripped (sharp writes no metadata).

| File | gNN | Source URL | Slot(s) | Consent | Shipped? |
|---|---|---|---|---|---|
| work/kids-low-taper-slick-back.jpg (1126×1408, 4:5) | g15 | https://lh3.googleusercontent.com/gps-cs-s/ANWiy9TLhgA9d60DicmrldqRO4K6ZUxDgLP2ub0iKxNgMd-ARmGa7oz6VAB-V068UH8QEfe2aepKJ-8ppjm6fkyMA2WhhmE9CVWdzMk0KiRhcC4_RE2YGxn7WU9czRBtuMwstpWa2vTK-A | H-2, KD-3 | Minor: guardian consent confirmed by the board 2026-11-30 | Ships since `gates.minorPhotoConsent` opened 2026-11-30. g03 (same boy, other angle) not used |
| work/beard-line-up-full-beard.jpg (720×540, 4:3) | g10 | https://lh3.googleusercontent.com/gps-cs-s/ANWiy9Sj24m9flusahPqkigGFGaVgU_pz8ppvKIQm59rzCYgeNSBbTIZ0DFXswv4QD0rNJLql3SNgjpyPxx00VS3Um8cNoNzcdAD_rLcsrBhqepxmmVj47cMKOCNx9R3ASKPurvEbgKf8w | SV-2 "Line up" | Confirmed by the board 2026-11-30 (adult) | Ships since `gates.adultPhotoConsent` opened 2026-11-30. **Label is board-directed** (2026-11-29), not owner-confirmed |
| work/beard-shape-up-short-beard.jpg (888×666, 4:3) | g09 | https://lh3.googleusercontent.com/gps-cs-s/ANWiy9SVD4aB_RtEidgg-SkyAYdxvD2sM_Efn8yK47fvfYJm9cLmyAxaOTiBRsfnkB-yp3lXWvwAKe4sN7Z9BLSq_eWL1IwqwF9HxHuQqagao0dPGOvHotwWEQIusja9zkO4imCw7bmC | SV-3 "Shape up" | Confirmed by the board 2026-11-30 (adult) | Ships since `gates.adultPhotoConsent` opened 2026-11-30. **Label is board-directed** (2026-11-29), not owner-confirmed |
| shop/shop-interior-hex-lights.jpg (1080×1350, 4:5) | g02 | https://lh3.googleusercontent.com/gps-cs-s/ANWiy9QV24ypeUgxAW2pwqmduNQx1jQambrvKxf5pa9r0WWb2IJKngw5RqZJAMZh1ADtOw0S3Ce9NYi6ySSoD3LOePoW9X578gZVGXN9r4l9ndaKY3fK3UVBjZuDlz-G1I2BBNO_hIV-wkIPdT51 | AB-3, VS-2 | n/a (no people in frame) | Yes (preview and production). VS-2 captions it "Inside the shop" / "Dentro de la barbería": it is not the entrance. ★ Owner to confirm it shows the current shop |

Not used: g08 (Instagram reel screenshot), g06 (Getsqr sticker), g14 (the same photo as `work/kids-fade-zigzag-design.jpg`), g11/g12 as "the shop" (different room, possibly a previous shop).

## Team portraits

| File | Source | Selected use |
|---|---|---|
| `team/ai-founder-johnny-green.webp` | Green portrait generated with Nano Banana 3 in Higgsfield on 2026-12-22 from two supplied photos cropped to Johnny alone. No client appears. | Selected by the site manager for the homepage introduction and About page in English and Spanish. |

## AI atmosphere (src/assets/ai/)

Prompts are in `docs/design/image-prompts.md`. The home and inner page headers fall back to the shop interior when the decorative image is unavailable.

| Exact file name (any of .webp .jpg .png .avif) | Slot | Pages | Overlay |
|---|---|---|---|
| `ai-hero-chair` (1672×941) | `A-hero-bg` | Home in both languages | Dark green fade from the left on desktop and from the bottom on mobile |
| `ai-texture-leather-walnut` (3:2) | `A-texture` | Home testimonial band | `.86` |
| `ai-tools-flatlay` (16:9) | `A-tools` | Inner heroes: Services, Haircuts, Fades, Haircut + beard, Book | Left-weighted (image-plan §5) |
| `ai-chair-detail` (16:9) | `A-chair` | Inner heroes: FAQ, Reviews | Left-weighted |
| `ai-kids-still-life` (16:9) | `A-kids` | Inner hero: Kids & family | Left-weighted |
| `ai-mirror-detail` (16:9) | `A-mirror` | Inner hero: Gallery | Left-weighted |
| `ai-strop-still-life` (16:9) | `A-strop` | Inner hero: About | Left-weighted |
| `ai-welcome-counter` (16:9) | `A-welcome` | Inner hero: Visit | Left-weighted |
| `ai-hot-towel` (4:5) | `A-towel` | Haircuts §3 inclusions panel (production also needs `gates.hotTowelStep`) | `.70`, "Photo coming soon" frame stays on top |

The home page uses responsive WebP files for the chair. All decorative images have empty alternative text. Each opening image loads eagerly and only that image receives high fetch priority. The build checks enforce an 80 KB limit per decorative file and disallow preloading these images.

| File | Model + date | Approved by (Avery checklist, image-prompts.md) |
|---|---|---|
| ai-hero-chair.webp (1672×941) | OpenAI built-in ImageGen, 2026-12-23. [Exact prompt](../../../docs/design/image-prompts.md#1-a-hero-bg-home-hero-background). Original PNG converted to WebP at quality 93. | Decorative still life of an empty chair. No people, text, logos, or identifiable room. Excluded from the gallery, business schema and social preview. |
| ai-tools-flatlay.webp (2400×1340, from a 2752×1536 PNG) | Nano Banana Pro requested (`nano_banana_pro`; job reported `nano_banana_2`), 2k, 16:9, one run, via the Higgsfield MCP connector, 2026-11-30. Job `be62cc59-ebd3-4b46-9e3c-af942f5215c5`. Original: `docs/design/generated/ai-tools-flatlay.png`. **Retouched:** the four clipper guards carried tiny embossed glyphs ("L", "I"), blurred out locally (soft 60 px patches, no other change) → `ai-tools-flatlay-retouched.png`, which is the shipped source. Prompt: image-prompts.md §3 | Board request 2026-11-30; checklist passed after the retouch |
| ai-chair-detail.webp (2400×1340, from a 2752×1536 PNG) | Same model and settings, 2026-11-30. Job `2019e3b9-6bdc-4c0a-b41f-e8678569b6d0`. Original: `docs/design/generated/ai-chair-detail.png`. Prompt: §4 | Board request 2026-11-30; checklist passed (no text, no room) |
| ai-kids-still-life.webp (2400×1340, from a 2752×1536 PNG) | Same model and settings, 2026-11-30. Job `569d00bd-cc3f-4a32-8f83-5712311b41f8`. Original: `docs/design/generated/ai-kids-still-life.png`. Prompt: §4b | Board request 2026-11-30; checklist passed (no child, no text, no labels) |
| ai-tools-corner.webp (1200×1200, from a 2048² PNG) | GPT Image 2.6 (`gpt_image_2_6`) via the Higgsfield MCP connector, transparent background, high quality, 2k, one run, 2026-11-30. Job `f443b75e-9011-41ec-8a7c-501eb2a1dd30`. Original: `docs/design/generated/ai-tools-corner.png`. Prompt: image-prompts.md §5b | Board request 2026-11-30; checklist passed (tools only, no text or logos) |
| ai-mirror-detail.webp (2400×1340, from a 2752×1536 PNG) | Nano Banana Pro requested (`nano_banana_pro`; job reported `nano_banana_2`), 2k, 16:9, one run, 2 credits, via the Higgsfield MCP connector, 2026-12-07. Job `ce27956e-8abe-4bdd-9dd6-3c758ae640a8`. Original: `docs/design/generated/ai-mirror-detail.png`. Prompt: image-prompts.md §4c | Board request 2026-12-07; checklist passed (mirror face-down, no reflection, no text) |
| ai-strop-still-life.webp (2400×1340, from a 2752×1536 PNG) | Same model and settings, 2026-12-07. Job `5bbe698a-98c9-4a6d-8e12-9f7e0f9cf4a9`. Original: `docs/design/generated/ai-strop-still-life.png`. **Retouched:** the razor's tang carried a small etched pseudo-text mark, blurred out locally (one soft 160×55 px patch, no other change) → `ai-strop-still-life-retouched.png`, which is the shipped source. Prompt: §4c | Board request 2026-12-07; checklist passed after the retouch |
| ai-welcome-counter.webp (2400×1340, from a 2752×1536 PNG) | Same model and settings, 2026-12-07. Job `18858e36-e8cb-43aa-a71d-0e59a3b1c4d5`. Original: `docs/design/generated/ai-welcome-counter.png`. Prompt: §4c | Board request 2026-12-07; checklist passed (no room, door, window or text) |
| ai-hero-tools-desktop.webp (1600×1600, from a 2048² PNG) | Nano Banana Pro requested (`nano_banana_pro`; job reported `nano_banana_2`), 2k, 1:1, 2 credits, via the Higgsfield MCP connector, 2026-12-09. Job `2a1c111f-627e-4713-932b-e209304e8f79` (picked over `588ba3e1-8c45-47b5-a3ff-1d1060c77007`, whose background shows a framed emblem and whose clipper carries lettering). Original: `docs/design/generated/ai-hero-tools-desktop.png`. A 24 px dark film border trimmed from each edge, no retouching. Prompt: image-prompts.md §1 | Board request 2026-12-09; checklist passed (tools only, no text, background an unreadable dark blur) |
| ai-hero-tools-mobile.webp (1080×1935, from a 1536×2752 PNG) | Same model and settings, 9:16, 2026-12-09. Job `ef4c352e-7543-495c-9f93-bf42887a7266` (picked over `f4375aba-5487-492d-b754-b0850fae6ae4`, whose tools sit lower on a lit table). Original: `docs/design/generated/ai-hero-tools-mobile.png`. **Retouched:** the razor's tang carried a small etched pseudo-text mark, blurred out locally (one soft ~105×32 px patch, no other change) → `ai-hero-tools-mobile-retouched.png`, which is the shipped source. Prompt: §1 | Board request 2026-12-09; checklist passed after the retouch |

### How to add Higgsfield images

1. **Export.** In Higgsfield (Nano Banana Pro), download the approved pick as PNG. It must pass the checklist at the end of `docs/design/image-prompts.md` (no people, hands, text, logos or storefront). Keep the PNG in `docs/design/generated/`.
2. **Convert.** Make a WebP of 2400 px wide or less, so the repo stays small. Astro re-encodes it at build time anyway:
   `cwebp -q 82 -resize 2400 0 docs/design/generated/ai-tools-flatlay.png -o site/src/assets/ai/ai-tools-flatlay.webp`
   (No cwebp? `sips -s format jpeg -Z 2400 in.png --out site/src/assets/ai/ai-tools-flatlay.jpg` works too.)
3. **Name it exactly.** Put it in `site/src/assets/ai/` using the exact base name from the table above. Only the extension may differ. A wrong name is ignored silently and the slot keeps its fallback. 
4. **Rebuild.** `cd site && npm run build && npm run check`. The page picks the file up with no code change (`import.meta.glob` in `src/data/images.ts`). Then add the model, date and approver to the table above.

**Map:** no image. Home and Visit embed Google Maps live (`MapEmbed.astro`).
