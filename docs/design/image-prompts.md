# Decorative image prompts

Prepared November 29, 2026 by Avery for the board to run in **Higgsfield AI → Nano Banana Pro**. The Higgsfield MCP connector can run these from an agent session too. Slot rules are in [image-plan.md](image-plan.md) §5.

**How to run:** one generation per row, at the aspect ratio shown, highest resolution offered. Export PNG, then save the pick to `docs/design/generated/<file name>` (Isa converts to WebP/AVIF). Generate 2–4 variants and keep the one that best passes the checklist at the bottom.

**Shared style block** (already included in every prompt below): *Low-key editorial still-life photograph, warm tungsten light from one side, deep espresso-brown shadows, brass and cream highlights, shallow depth of field, fine film grain, color palette of dark walnut, espresso brown #17110C, aged brass #C9A57E and cream #F6F1EA. No people, no hands, no faces, no text, no letters, no logos, no flags, no signage, no storefront.*

## 1. `A-hero-bg`: home hero background

**Current image** `ai-hero-chair.webp` was generated with OpenAI’s built-in ImageGen tool on December 23, 2026. The same photograph supplies all screen sizes.

```
Photorealistic editorial still life photograph, landscape wide 16:9 high resolution. A dramatic close-up of a single empty, gorgeous, vintage American barber chair with rich dark emerald forest green leather upholstery, quilted diamond button tufting, padded leather headrest and glints of beautifully polished chrome and brass hardware. Three quarter front view at seat height, looking at the front of the chair angled toward the left. Show the headrest and backrest, both characteristic curved shiny metal armrests and part of the seat cushion, with the hydraulic base and the footrest cropped out below. One neatly folded ivory barber towel with two narrow dark green stripes draped over the near armrest. Visceral, crisp, tactile details. This is a dramatic tight product photograph for an upscale artisanal barber brand. Chair fills the RIGHT HALF of the wide frame, center of the chair is at 73% of image width, headrest is fully visible slightly below the top edge. LEFT 44% stays very dark low-detail empty negative space, a soft out-of-focus almost black deep forest-green background with a trace of atmospheric haze. Shallow focus background on the right with scattered small pools of glowing amber tungsten light bokeh, impressions of dark walnut and brass. No discernible room or shop, no mirrors, no walls in focus. Warm cinematic side and rim light streaking from the upper right catches the leather grain, tufting and chrome, lush green shadows, expressive deep chiaroscuro, subtle analog grain, photographed on 50mm film. Luxurious, authentic, sharp detail, warmth and soul. No people, no hands, no faces, no lettering, no logos, no watermark, no signage. Edge to edge photograph only.
```

### Previous tools still life

Shipped 2026-12-09 (board decision: the home hero is a still life, not a photo of Johnny). Frames: from 1024 px the image fills the right 62% of the hero at full height, which is about square, and the "Find the shop" card covers its lower right, so keep the mug and brush in the upper middle. Below 1024 px the image is full-bleed behind the copy, which starts about 40% down, so the tools go in the top ~40% and the rest stays dark. Each prompt below was run twice; the pick is noted in PROVENANCE.

**Desktop: `ai-hero-tools-desktop.png` · 1:1**
```
Low-key editorial still-life photograph of classic barber tools on a dark walnut barber counter, shot at a low three-quarter angle: polished steel shears lying open, a closed straight razor with a dark horn handle, a black cordless clipper, a wide-tooth comb and a badger-hair shaving brush standing in a cream ceramic mug with a faint wisp of steam rising. The tools are grouped in the center and upper-middle of the frame; the bottom third and the left edge fall off into deep, soft, almost black espresso-brown shadow. Warm tungsten side light from the right, brass and cream highlights glinting on the steel, soft warm out-of-focus bokeh of distant bulbs in the dark background. Shallow depth of field, fine film grain, premium and moody. Color palette: dark walnut, espresso brown #17110C, aged brass #C9A57E, cream #F6F1EA. No people, no hands, no faces, no reflections of people, no text, no letters, no numbers, no brand names, no logos, no flags, no signage, no storefront, no recognizable room.
```

**Mobile: `ai-hero-tools-mobile.png` · 9:16**
```
Vertical low-key editorial still-life photograph of classic barber tools on a dark walnut barber counter, seen from a low three-quarter angle: polished steel shears lying open, a closed straight razor with a dark horn handle, a wide-tooth comb and a badger-hair shaving brush standing in a cream ceramic mug with a faint wisp of steam rising. The tools sit in the upper-middle part of the frame, roughly between 15% and 45% of the height; everything below fades into deep, smooth, almost black espresso-brown shadow with no objects, leaving calm dark space for text. Warm tungsten side light from the right, brass and cream highlights glinting on the steel, soft warm out-of-focus bokeh of distant bulbs in the dark background above. Shallow depth of field, fine film grain, premium and moody. Color palette: dark walnut, espresso brown #17110C, aged brass #C9A57E, cream #F6F1EA. No people, no hands, no faces, no reflections of people, no text, no letters, no numbers, no brand names, no logos, no flags, no signage, no storefront, no recognizable room.
```

## 2. `A-texture`: testimonial band background · `ai-texture-leather-walnut.png` · 3:2
```
Abstract close-up texture photograph: worn dark-brown leather of a vintage barber chair seat meeting a polished walnut armrest, tight macro crop so no chair shape is recognizable, soft creases and fine grain, a thin line of brass trim catching warm light. Very dark overall exposure, gentle warm highlights, mostly even tone so text can sit on top. Fine film grain. Color palette: espresso brown, dark walnut, aged brass. No people, no hands, no faces, no text, no letters, no logos, no flags, no signage.
```

## 3. `A-tools`: inner-page hero background · `ai-tools-flatlay.png` · 16:9
```
Overhead flat-lay photograph on a dark espresso-brown leather surface: a black clipper with its guards fanned out, a fine-tooth comb, steel shears, a neck-duster brush and a folded cream cotton towel, arranged across the right half of the frame and spaced evenly, with generous dark negative space on the left half. Warm, low, directional light from the top right, deep soft shadows, subtle brass and steel reflections. Shallow depth of field at the edges, fine film grain, editorial still life. Color palette: espresso brown, aged brass, cream, steel grey. No people, no hands, no faces, no text, no letters, no numbers, no brand names, no logos, no flags, no signage.
```

## 4. `A-chair`: inner-page hero background · `ai-chair-detail.png` · 16:9
```
Close-up detail photograph of a vintage barber chair: the chrome reclining lever, part of a cracked dark-brown leather armrest and the curve of a porcelain-white base, placed in the right half of the frame and cropped tightly so the room is not visible. The left half falls off into soft dark espresso-brown blur with warm bokeh from distant tungsten bulbs. Low-key warm light, brass and chrome highlights, shallow depth of field, fine film grain. Color palette: espresso brown, aged brass, cream, chrome. No people, no hands, no faces, no mirrors with reflections, no text, no letters, no numbers, no logos, no flags, no signage, no storefront or recognizable shop interior.
```

**Composition (§3, §4, §4b, §4c):** inner-hero text sits on the left, so these files keep their subject in the right half. The hero darkens the left side and anchors narrow crops at 72% (`InnerHero.astro`).

## 4b. `A-kids`: Kids & family hero background · `ai-kids-still-life.png` · 16:9

A kid-friendly still life instead of a child: the page's real kids photos are consent-gated, and an AI child would be a fake client.
```
Low-key editorial still-life photograph on a dark walnut counter, a gentle family-friendly barbershop mood: a clear glass apothecary jar with a brass lid filled with colorful swirl lollipops, a small soft-bristle neck-duster brush, a small wide-tooth comb and a little vintage wooden toy car, grouped in the right half of the frame, with soft dark empty space on the left half for text. Warm tungsten light from the right, deep espresso-brown shadows, brass and cream highlights, the lollipops adding small muted pops of red, orange and teal. Shallow depth of field, soft warm bokeh in the dark background, fine film grain. Color palette: dark walnut, espresso brown #17110C, aged brass #C9A57E, cream #F6F1EA. No people, no children, no hands, no faces, no text, no letters, no numbers, no brand names, no logos, no flags, no signage, no storefront, no recognizable room.
```

## 4c. Gallery, About and Visit hero backgrounds (board request 2026-12-07)

Same composition rule as §3–§4b. These three pages sit closest to "this is our shop", so each prompt is a tabletop still life with no room, chair, window or wall that could pass as the real interior. The real shop photo stays in the page body (About "The shop", Visit entrance split).

**`A-mirror`: Gallery hero · `ai-mirror-detail.png` · 16:9**
```
Low-key editorial still-life photograph on a dark walnut barber counter, the finishing moment after a haircut: a vintage oval hand mirror with an aged brass rim lying face-down so no reflection shows, a fine-tooth black cutting comb, a soft neck-duster brush and a few short freshly cut dark hair clippings scattered on the wood, grouped in the right half of the frame, with soft dark empty space on the left half for text. Warm tungsten light from the right, deep espresso-brown shadows, brass and cream highlights, soft warm bokeh in the dark background. Shallow depth of field, fine film grain. Color palette: dark walnut, espresso brown #17110C, aged brass #C9A57E, cream #F6F1EA. No people, no hands, no faces, no reflections, no text, no letters, no numbers, no brand names, no logos, no flags, no signage, no storefront, no recognizable room.
```

**`A-strop`: About hero · `ai-strop-still-life.png` · 16:9**
```
Low-key editorial still-life photograph of traditional barber craft on a dark walnut counter: a worn brown leather razor strop loosely coiled, a closed straight razor with a dark horn handle, a cream ceramic shaving mug holding a badger-hair shaving brush, and a small brass bowl, grouped in the right half of the frame, with soft dark empty space on the left half for text. Warm tungsten light from the right, a faint wisp of steam rising from the mug, deep espresso-brown shadows, brass and cream highlights, soft warm bokeh in the dark background. Shallow depth of field, fine film grain. Color palette: dark walnut, espresso brown #17110C, aged brass #C9A57E, cream #F6F1EA. No people, no hands, no faces, no text, no letters, no numbers, no brand names, no logos, no flags, no signage, no storefront, no recognizable room.
```

**`A-welcome`: Visit hero · `ai-welcome-counter.png` · 16:9**
```
Low-key editorial still-life photograph of a warm welcome on a dark walnut counter: a small brass service bell, a cup of black coffee on a cream ceramic saucer with a thin curl of steam, and a neatly folded cream barber cape, grouped in the right half of the frame, with soft dark empty space on the left half for text. Warm tungsten light from the right, deep espresso-brown shadows, brass and cream highlights, soft warm out-of-focus bokeh from distant bulbs in the dark background. Shallow depth of field, fine film grain. Color palette: dark walnut, espresso brown #17110C, aged brass #C9A57E, cream #F6F1EA. No people, no hands, no faces, no text, no letters, no numbers, no brand names, no logos, no flags, no signage, no door, no window, no storefront, no recognizable room.
```

## 5. `A-towel`: hot-towel decorative panel · `ai-hot-towel.png` · 4:5
```
Still-life photograph of three rolled cream cotton towels stacked in a small brass-rimmed towel warmer on a dark walnut shelf, gentle steam rising and catching warm side light, a straight razor lying closed beside them. Low-key editorial lighting, deep espresso-brown background, soft brass highlights, shallow depth of field, fine film grain. Color palette: cream, espresso brown, dark walnut, aged brass. No people, no hands, no faces, no text, no letters, no brand names, no logos, no flags, no signage.
```

## 5b. `A-corner`: home Services corner accent · `ai-tools-corner.png` · 1:1, transparent

Run with GPT Image 2.6 (`background: transparent`), not Nano Banana: the slot needs a clean cutout, and the shared style block doesn't apply (there's no scene).
```
Photorealistic studio product cutout of professional barber tools, isolated on a fully transparent background with no surface and no cast shadow. The tools are fanned out like a hand of playing cards, all radiating from the bottom-left corner of the frame and pointing up and to the right at slightly different angles, filling roughly the lower-left two thirds of the square: a pair of polished chrome barber shears with open finger rings, a black-handled straight razor with the blade partly open, a pair of gold-tone thinning shears, a long fine-tooth white cutting comb, and a second pair of satin steel shears. Crisp edges, realistic metal reflections, soft natural lighting, high detail. No hands, no people, no text, no logos, no brand marks, no background, nothing in the top-right third of the frame.
```

## Checklist before saving a result

- [ ] No person, hand, face, silhouette or reflection of a person.
- [ ] No text, letters, brand marks, flags (including 🇵🇷) or signage. AI text artifacts on tools count as text: reject.
- [ ] Not a recognizable room or storefront (it must never pass as P.R. Barber Studio).
- [ ] Dark enough that `--bone` text on top, after the slot's overlay, reads easily (the overlay guarantees contrast; the image just must not fight it).
- [ ] Saved as `docs/design/generated/<file name>`, and the model + date added to `src/assets/PROVENANCE.md` when Isa imports it.

## 6. Founder portrait (retired)

**Superseded 2026-12-09.** The board decided the site shows no photo of Johnny, real or AI-edited, so the image-to-image portrait prompts (6A, 6B, 6C) were removed. Don't generate a likeness of him. The decision is recorded in [image-plan.md](image-plan.md) §6.1.

## 7. Slot coverage (Dec 2026 audit)

Every slot marked (c) in [image-plan.md](image-plan.md) §6 has a prompt in this file. No new atmosphere prompt is needed: the audit found no `A-` slot without one.

| Prompt | File | Slots it fills (image-plan §6 IDs) |
|---|---|---|
| §1 `A-hero-bg` | `ai-hero-tools-desktop.png`, `ai-hero-tools-mobile.png` | H-1 |
| §2 `A-texture` | `ai-texture-leather-walnut.png` | H-5 |
| §3 `A-tools` | `ai-tools-flatlay.png` | SV-1, HC-1, FD-1, HB-1, BK-1 |
| §4 `A-chair` | `ai-chair-detail.png` | FQ-1, RV-1 |
| §4b `A-kids` | `ai-kids-still-life.png` | KD-1 |
| §5 `A-towel` | `ai-hot-towel.png` | HC-2 (background only, gated, see §6) |


