# Nano Banana Pro prompts for atmosphere slots

Prepared November 29, 2026 by Avery for the board to run in **Higgsfield AI → Nano Banana Pro**. Our Higgsfield MCP connector is read-only (list models, balance and past generations; no generation), so these could not be generated from the agent session. Slot rules are in [image-plan.md](image-plan.md) §5.

**How to run:** one generation per row, at the aspect ratio shown, highest resolution offered. Export PNG, then save the pick to `docs/design/generated/<file name>` (Isa converts to WebP/AVIF). Generate 2–4 variants and keep the one that best passes the checklist at the bottom.

**Shared style block** (already included in every prompt below): *Low-key editorial still-life photograph, warm tungsten light from one side, deep espresso-brown shadows, brass and cream highlights, shallow depth of field, fine film grain, color palette of dark walnut, espresso brown #17110C, aged brass #C9A57E and cream #F6F1EA. No people, no hands, no faces, no text, no letters, no logos, no flags, no signage, no storefront.*

## 1. `A-hero-bg`: home hero background

**Desktop: `ai-hero-tools-desktop.png` · 16:9**
```
Wide low-key still-life photograph of classic barber tools resting on a dark walnut counter: a pair of steel shears, a straight razor with a closed horn handle, a black cordless clipper, a wide-tooth comb and a shaving brush, arranged loosely along the right two-thirds of the frame with empty dark space on the left third for text. Warm tungsten side light from the right, deep espresso-brown shadows, soft brass reflections on the steel, a faint wisp of steam drifting through the light. Shallow depth of field, fine film grain, editorial mood. Color palette: dark walnut, espresso brown, aged brass, cream highlights. No people, no hands, no faces, no text, no letters, no logos, no flags, no signage, no storefront.
```

**Mobile: `ai-hero-tools-mobile.png` · 9:16**
```
Vertical low-key still-life photograph of classic barber tools on a dark walnut counter seen from slightly above: steel shears, a straight razor with a closed horn handle and a shaving brush clustered in the lower third of the frame, the upper two-thirds mostly dark, softly lit empty space for text. Warm tungsten light from one side, deep espresso-brown shadows, brass reflections on steel, a faint wisp of steam. Shallow depth of field, fine film grain, editorial mood. Color palette: dark walnut, espresso brown, aged brass, cream highlights. No people, no hands, no faces, no text, no letters, no logos, no flags, no signage, no storefront.
```

## 2. `A-texture`: testimonial band background · `ai-texture-leather-walnut.png` · 3:2
```
Abstract close-up texture photograph: worn dark-brown leather of a vintage barber chair seat meeting a polished walnut armrest, tight macro crop so no chair shape is recognizable, soft creases and fine grain, a thin line of brass trim catching warm light. Very dark overall exposure, gentle warm highlights, mostly even tone so text can sit on top. Fine film grain. Color palette: espresso brown, dark walnut, aged brass. No people, no hands, no faces, no text, no letters, no logos, no flags, no signage.
```

## 3. `A-tools`: inner-page hero background · `ai-tools-flatlay.png` · 16:9
```
Overhead flat-lay photograph on a dark espresso-brown leather surface: a black clipper with its guards fanned out, a fine-tooth comb, steel shears, a neck-duster brush and a folded cream cotton towel, spaced evenly with generous dark negative space around them. Warm, low, directional light from the top left, deep soft shadows, subtle brass and steel reflections. Shallow depth of field at the edges, fine film grain, editorial still life. Color palette: espresso brown, aged brass, cream, steel grey. No people, no hands, no faces, no text, no letters, no brand names, no logos, no flags, no signage.
```

## 4. `A-chair`: inner-page hero background · `ai-chair-detail.png` · 16:9
```
Close-up detail photograph of a vintage barber chair: the chrome reclining lever, part of a cracked dark-brown leather armrest and the curve of a porcelain-white base, cropped tightly so the room is not visible. Background falls off into soft dark espresso-brown blur with warm bokeh from distant tungsten bulbs. Low-key warm light, brass and chrome highlights, shallow depth of field, fine film grain. Color palette: espresso brown, aged brass, cream, chrome. No people, no hands, no faces, no mirrors with reflections, no text, no letters, no logos, no flags, no signage, no storefront or recognizable shop interior.
```

## 5. `A-towel`: hot-towel decorative panel · `ai-hot-towel.png` · 4:5
```
Still-life photograph of three rolled cream cotton towels stacked in a small brass-rimmed towel warmer on a dark walnut shelf, gentle steam rising and catching warm side light, a straight razor lying closed beside them. Low-key editorial lighting, deep espresso-brown background, soft brass highlights, shallow depth of field, fine film grain. Color palette: cream, espresso brown, dark walnut, aged brass. No people, no hands, no faces, no text, no letters, no brand names, no logos, no flags, no signage.
```

## Checklist before saving a result

- [ ] No person, hand, face, silhouette or reflection of a person.
- [ ] No text, letters, brand marks, flags (including 🇵🇷) or signage. AI text artifacts on tools count as text: reject.
- [ ] Not a recognizable room or storefront (it must never pass as P.R. Barber Studio).
- [ ] Dark enough that `--bone` text on top, after the slot's overlay, reads easily (the overlay guarantees contrast; the image just must not fight it).
- [ ] Saved as `docs/design/generated/<file name>`, and the model + date added to `src/assets/PROVENANCE.md` when Isa imports it.
