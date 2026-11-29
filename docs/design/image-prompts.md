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

## 6. Founder portrait (`P-johnny` AI edit): image-to-image from the real photo

**Why an edit and not a new person:** the interim portrait on the site is a crop of the founder's real selfie (`site/src/assets/team/johnny-portrait.jpg`, see [image-plan.md](image-plan.md) §6.1). This step only cleans the *setting* (car seat, seatbelt, cap logo) while keeping him recognizably himself. It is **not** an "atmosphere" image, so the `A-` rules don't apply. The rules below do. The identity is assumed to be Johnny Cuevas (the board called him "the founder"); the owner confirms the name before any caption uses it.

**Reference photo:** `docs/images/526482284_18086742973780773_4884467160485636291_n.jpg` (1080×1080 car selfie; red ball cap, white tee, chain, tattooed forearm, stud earring, seatbelt). Upload the original, **not** the graded crop: the model needs the untouched skin tones and the full tattoo.

### Step by step in Higgsfield (web app)

1. Open **Higgsfield → Image → Nano Banana Pro** (model id `nano_banana_pro`, provider Google). Not "Nano Banana 2" or "Soul": Soul makes a *new* person from text and won't keep his face.
2. **Upload the reference** in the image-reference slot (one image only; don't add other faces or barbershop photos as references, the model blends them in).
3. Set **aspect ratio 4:5** and **resolution 2K** (4K if credits allow; we only need ≥1600 px tall).
4. Paste **Prompt 6A** exactly. Generate **4 times** (the model returns one image per run, so we compare 4).
5. Optional: run **Prompt 6B** 2–4 times as well.
6. Check each result against the **portrait checklist** below. Discard any that fail even one line; don't fix failures with more edits on top.
7. Download the best one as **PNG** and save it to **`docs/design/generated/ai-founder-portrait.png`** (6B pick: `ai-founder-portrait-black-tee.png`). Post both picks on the board task for the owner.
8. **Nothing ships until the owner approves it in writing** (board comment from Morgan quoting the owner is enough). Isa then adds the PROVENANCE row (model, date, "AI edit of owner-supplied photo, owner-approved").

*If Nano Banana Pro keeps changing his face* (eye shape, beard line, nose), try the same prompt in **Seedream 5.5** (Higgsfield's catalog says it is the model for edits that "must keep everything untargeted unchanged, including face edits on real photos"). Same aspect ratio, 2K. Save under the same file name and note the model on the board.

### Prompt 6A: clean studio portrait (4:5) · `ai-founder-portrait.png`
```
Edit the reference photo of this man into a clean, low-key editorial studio portrait. Keep his identity exactly: the same face, eye shape, eyebrows (keep any gap or notch in the brows exactly as in the reference), nose, lips, skin tone, beard and goatee shape and density, the line of his faded hairline at the temples, the small stud earring in the visible ear, the silver tennis-style chain, and the sleeve tattoos on his forearm, unchanged in design and placement. Same calm, slightly squinting expression, head turned slightly as in the reference.
Framing: head-and-shoulders, vertical 4:5, eye level, the camera at a normal portrait distance (not a selfie angle, no arm reaching toward the camera), his shoulders square to the frame, the top of his head near the top of the frame with a little headroom.
Wardrobe: the same plain white crew-neck t-shirt with no print and no graphics. Keep the red ball cap but make it completely plain: no logo, no letters, no embroidery, no patches on the front or sides.
Background: a plain, seamless dark espresso-brown studio backdrop (#17110C to #241A13), softly graded, completely empty. No room, no barbershop, no chairs, no mirrors, no shelves, no car interior, no seatbelt, no windows.
Light: warm tungsten key light from one side at about 45 degrees, soft falloff into shadow on the other side of the face, a faint warm rim light on the shoulder, gentle brass-colored highlights. Natural skin texture with pores visible, no smoothing, no makeup look.
Photographic style: 85mm portrait lens look, shallow depth of field, fine film grain, true-to-life color, editorial magazine quality.
No text, no letters, no logos, no watermarks, no brand marks anywhere in the image.
```

### Prompt 6B (optional): black tee, no cap (4:5) · `ai-founder-portrait-black-tee.png`
```
Edit the reference photo of this man into a clean, low-key editorial studio portrait. Keep his identity exactly: the same face, eye shape, eyebrows (keep any gap or notch in the brows exactly as in the reference), nose, lips, skin tone, beard and goatee shape and density, the small stud earring in the visible ear, the silver tennis-style chain, and the sleeve tattoos on his forearm, unchanged in design and placement. Same calm, confident expression.
Remove the cap. Show his own hair as a short, clean barber cut that matches what is visible under the cap in the reference: a tight skin fade on the sides and back blending into short dark hair on top, with a sharp natural hairline at the temples. Do not invent a long or styled top; keep it short and believable.
Wardrobe: a plain black crew-neck t-shirt with no print, no graphics and no logos.
Framing: head-and-shoulders, vertical 4:5, eye level, normal portrait distance (not a selfie angle, no arm reaching toward the camera), shoulders square to the frame, a little headroom.
Background: a plain, seamless dark espresso-brown studio backdrop (#17110C to #241A13), softly graded, completely empty. No room, no barbershop, no chairs, no mirrors, no shelves, no car interior, no seatbelt, no windows.
Light: warm tungsten key light from one side at about 45 degrees, soft falloff, a faint warm rim light separating the black tee from the dark background, gentle brass-colored highlights. Natural skin texture, no smoothing.
Photographic style: 85mm portrait lens look, shallow depth of field, fine film grain, true-to-life color, editorial magazine quality.
No text, no letters, no logos, no watermarks, no brand marks anywhere in the image.
```

> 6B invents something we can't see in the reference (the hair under the cap). It is optional, and the owner has to say the hair looks like his real cut, not just "looks good".

### Portrait checklist (every line must pass)

- [ ] **Likeness intact.** Compare side by side with the reference at the same size: eyes, brows (incl. any notch), nose, mouth, beard and goatee outline, skin tone. If someone who knows him would hesitate, reject.
- [ ] **Earring and chain** present and matching the reference (one small stud in the visible ear; one chain). Selfies can be mirrored, so judge by the reference, not by left/right.
- [ ] **Tattoos** unchanged where visible: same design, no new or mirrored ink, no tattoos added to the face, neck or other arm. If the arm is cropped out, that's fine; if it is in frame, it must match.
- [ ] **Hands and fingers.** Best result has no hands in frame. If one appears: five fingers, natural joints, no warped or merged fingers. Otherwise reject.
- [ ] **No text, letters or logos anywhere**, including the cap (the reference's "C" logo and side patch are a sports-team trademark and must be gone), the tee, the chain and the background. Garbled AI letters count: reject.
- [ ] **Background is a plain studio backdrop.** No barbershop interior, chairs, mirrors, tools, signage or car parts. It must never pass as the real shop.
- [ ] **No beautifying.** No slimmed face, whitened teeth, smoothed skin, changed eye color or added muscle.
- [ ] **Owner approved** this exact file in writing before it ships. The founder can veto it for any reason.
- [ ] Saved as `docs/design/generated/ai-founder-portrait.png` (≥1600 px tall); listed in `site/src/assets/PROVENANCE.md` as an AI edit of an owner-supplied photo, with model and date.

## 7. Slot coverage (Dec 2026 audit)

Every slot marked (c) in [image-plan.md](image-plan.md) §6 has a prompt in this file. No new atmosphere prompt is needed: the audit found no `A-` slot without one.

| Prompt | File | Slots it fills (image-plan §6 IDs) |
|---|---|---|
| §1 `A-hero-bg` | `ai-hero-tools-desktop.png`, `ai-hero-tools-mobile.png` | H-1 |
| §2 `A-texture` | `ai-texture-leather-walnut.png` | H-5 |
| §3 `A-tools` | `ai-tools-flatlay.png` | SV-1, HC-1, FD-1, HB-1, KD-1, BK-1 |
| §4 `A-chair` | `ai-chair-detail.png` | FQ-1, RV-1 |
| §5 `A-towel` | `ai-hot-towel.png` | HC-2 (background only, gated, see §6) |
| §6 founder | `ai-founder-portrait.png` (+ optional `-black-tee`) | Replaces the interim crop in H-3, AB-1, HC-3, FD-2, HB-4, BK-2 after owner approval |
