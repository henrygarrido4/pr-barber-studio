# Nano Banana Pro prompts for atmosphere slots

Prepared November 29, 2026 by Avery for the board to run in **Higgsfield AI → Nano Banana Pro**. The Higgsfield MCP connector can run these from an agent session too. Slot rules are in [image-plan.md](image-plan.md) §5.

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

### Run sheet for Prompt 6C (barber portrait with tools)

Settings below match what the Higgsfield catalog (`models_list` / `models_get`) reports for `nano_banana_pro`: the only parameter is **resolution** (1k / 2k / 4k, default 2k), aspect ratios include **4:5**, and it accepts up to 14 image references. There is no batch, seed or negative-prompt field.

| Setting | Value |
|---|---|
| Model | **Nano Banana Pro** (`nano_banana_pro`). Not Nano Banana 2, not Soul. |
| Image references | **1 only:** `docs/images/526482284_18086742973780773_4884467160485636291_n.jpg`, the untouched original. No tool photos, no shop photos, no other faces (the model blends every reference in). |
| Aspect ratio | **4:5** |
| Resolution | **2k** (4k if credits allow; we need ≥1600 px tall) |
| Prompt | **Prompt 6C** exactly as written, including its final "Avoid:" line. Nano Banana Pro has no negative-prompt box, so the avoid list lives inside the prompt. |
| Runs | **4** (one image per run). If none passes, run **6C-b** 4 times before changing anything else. |

1. Upload the reference, set 4:5 and 2k, paste Prompt 6C, generate 4 times.
2. Check every result against the **portrait checklist** below, including the **6C lines**. Discard any that fail even one line; don't patch a failure with a second edit on top.
3. Download the best one as **PNG** to **`docs/design/generated/ai-founder-portrait-barber.png`** and post it on the board task next to any 6A/6B pick, so the owner chooses between them.
4. *If Nano Banana Pro keeps changing his face* (eye shape, brow notch, beard line, nose), run the same prompt in **Seedream 5.5**, which Higgsfield's catalog lists for edits that "must keep everything untargeted unchanged, including face edits on real photos". Same 4:5, 2k, same single reference. Save under the same file name and note the model on the board.
5. **Nothing ships until the owner approves this exact file in writing**, and `gates.johnnyPortrait` stays `false` in production until then (§7).

### Prompt 6C: barber portrait with tools (4:5) · `ai-founder-portrait-barber.png`

**Accessory choice, and why:** a plain black barber smock with **steel shears and a black comb sitting in its chest pocket**, arms relaxed at his sides and cropped out below the elbow. No hands in frame, so there is nothing for the model to warp (hands holding clippers are the most common Nano Banana failure), and shears + comb in a smock pocket still read instantly as "barber". Cordless clippers are left out of 6C on purpose: they are the tool the model most likes to print a brand name on (WAHL, Andis, BaBylissPRO). If the pocket tools come out too small to read, use **6C-b**.

```
Edit the reference photo of this man into a polished, low-key editorial studio portrait of him as a professional barber. Keep his identity exactly: the same face, eye shape, eyebrows (keep any gap or notch in the brows exactly as in the reference), nose, lips, skin tone, beard and goatee shape and density, the line of his faded hairline at the temples, the small stud earring in the visible ear, the silver tennis-style chain, and the sleeve tattoos on his forearm, unchanged in design and placement. Same calm, slightly squinting expression, head turned slightly as in the reference.
Framing: chest-up, vertical 4:5, eye level, the camera at a normal portrait distance (not a selfie angle, no arm reaching toward the camera), his shoulders square to the frame, a little headroom above the cap. His arms hang relaxed at his sides and leave the frame below the elbows: no hands and no fingers anywhere in the image. If part of a forearm shows, its tattoos match the reference exactly.
Wardrobe: a plain matte black barber smock, collarless with short sleeves, buttoned at the side, worn over a plain white crew-neck t-shirt whose neckline shows at the collar. The smock is completely plain: no print, no embroidery, no name, no logo, no patches, no stitched lettering. The silver chain sits over the white tee at the neckline. Keep the red ball cap but make it completely plain: no logo, no letters, no embroidery, no patches on the front or sides.
Barber tools: on the left side of his chest the smock has one open patch pocket. A pair of polished steel hair-cutting shears stands upright in it, finger rings and the top of the blades showing above the pocket edge, and beside them a slim black fine-tooth barber comb, its top third showing. The tools are plain metal and plain black plastic with no engraving, no brand names, no letters and no logos. These are the only tools in the image.
Background: a plain, seamless dark espresso-brown studio backdrop (#17110C to #241A13), softly graded, completely empty. No room, no barbershop, no barber chair, no mirrors, no mirror wall, no shelves, no tools or products in the background, no car interior, no seatbelt, no windows.
Light: warm tungsten key light from one side at about 45 degrees, soft falloff into shadow on the other side of the face, a faint warm rim light on the shoulder separating the black smock from the dark background, gentle brass-colored highlights on the steel shears and the chain. Natural skin texture with pores visible, no smoothing, no makeup look.
Photographic style: 85mm portrait lens look, shallow depth of field, fine film grain, true-to-life color, editorial magazine quality.
No text, no letters, no numbers, no logos, no watermarks, no brand marks anywhere in the image, including the cap, the smock and the tools.
Avoid: hands, fingers, a barbershop interior, a barber chair, mirrors, a second person, brand names on tools (WAHL, Andis, BaBylissPRO, Oster), printed or embroidered text on the smock, a changed face, a slimmed face, smoothed skin, new or mirrored tattoos.
```

### Prompt 6C-b (fallback): clippers held at chest height (4:5) · `ai-founder-portrait-barber.png`

Use only if 6C's pocket tools don't read as barber tools. It brings one hand into frame, so the grip is spelled out and the hand line of the checklist is strict. Same run sheet, same file name (keep whichever single result passes best).

```
Edit the reference photo of this man into a polished, low-key editorial studio portrait of him as a professional barber. Keep his identity exactly: the same face, eye shape, eyebrows (keep any gap or notch in the brows exactly as in the reference), nose, lips, skin tone, beard and goatee shape and density, the line of his faded hairline at the temples, the small stud earring in the visible ear, the silver tennis-style chain, and the sleeve tattoos on his forearm, unchanged in design and placement. Same calm, slightly squinting expression, head turned slightly as in the reference.
Framing: chest-up, vertical 4:5, eye level, normal portrait distance (not a selfie angle, no arm reaching toward the camera), shoulders square to the frame, a little headroom above the cap.
Wardrobe: a plain matte black barber smock, collarless with short sleeves, buttoned at the side, over a plain white crew-neck t-shirt showing at the neckline. The smock has no print, no embroidery, no name, no logo and no patches. The silver chain sits over the white tee. Keep the red ball cap but make it completely plain: no logo, no letters, no embroidery, no patches.
Barber tool: he holds one plain matte black cordless hair clipper in his tattooed hand, relaxed at chest height in front of the smock, blade pointing up and slightly toward his opposite shoulder. Grip: the clipper body rests across his palm, his four fingers wrap around the back of the body side by side, his thumb lies flat along the front near the blade. One hand only, five fingers, natural knuckles, relaxed wrist; the forearm tattoos match the reference exactly. His other arm hangs at his side out of frame. The clipper is plain black with a steel blade: no brand name, no letters, no logo, no buttons with symbols, no lights, no cord.
Background: a plain, seamless dark espresso-brown studio backdrop (#17110C to #241A13), softly graded, completely empty. No room, no barbershop, no barber chair, no mirrors, no mirror wall, no shelves, no tools or products in the background, no car interior, no seatbelt, no windows.
Light: warm tungsten key light from one side at about 45 degrees, soft falloff, a faint warm rim light separating the black smock from the background, gentle brass-colored highlights on the clipper blade and the chain. Natural skin texture with pores visible, no smoothing.
Photographic style: 85mm portrait lens look, shallow depth of field, fine film grain, true-to-life color, editorial magazine quality.
No text, no letters, no numbers, no logos, no watermarks, no brand marks anywhere in the image, including the cap, the smock and the clipper.
Avoid: a second hand, extra or merged fingers, a barbershop interior, a barber chair, mirrors, a second person, brand names on the clipper (WAHL, Andis, BaBylissPRO, Oster), printed text on the smock, a changed face, smoothed skin, new or mirrored tattoos.
```

> **No wide (16:9 / 3:2) variant.** The site has no wide portrait slot: `Portrait.astro` renders only `tall` (4:5) and `square`. A waist-up 6C-alt with tools on a tray would also put tools in the background, which the checklist forbids. Add one only if Marketing briefs a wide social or GBP size.

### Portrait checklist (every line must pass)

- [ ] **Likeness intact.** Compare side by side with the reference at the same size: eyes, brows (incl. any notch), nose, mouth, beard and goatee outline, skin tone. If someone who knows him would hesitate, reject.
- [ ] **Earring and chain** present and matching the reference (one small stud in the visible ear; one chain). Selfies can be mirrored, so judge by the reference, not by left/right.
- [ ] **Tattoos** unchanged where visible: same design, no new or mirrored ink, no tattoos added to the face, neck or other arm. If the arm is cropped out, that's fine; if it is in frame, it must match.
- [ ] **Hands and fingers.** Best result has no hands in frame. If one appears: five fingers, natural joints, no warped or merged fingers. Otherwise reject.
- [ ] **No text, letters or logos anywhere**, including the cap (the reference's "C" logo and side patch are a sports-team trademark and must be gone), the tee, the chain and the background. Garbled AI letters count: reject.
- [ ] **Background is a plain studio backdrop.** No barbershop interior, chairs, mirrors, tools, signage or car parts. It must never pass as the real shop.
- [ ] **No beautifying.** No slimmed face, whitened teeth, smoothed skin, changed eye color or added muscle.
- [ ] **6C only: tools on him, never behind him.** Shears, comb or clipper appear only in the smock pocket (6C) or his hand (6C-b). Any tool, product, chair or mirror in the background: reject.
- [ ] **6C only: no logo or garbled text on the tools.** Zoom to 100% on the shears, comb and clipper body: no brand name (WAHL, Andis, BaBylissPRO, Oster), no engraved letters, no squiggles that read as text. Reject on any.
- [ ] **6C only: smock has no print.** Plain black, no name, logo, embroidery, patch or stitched lettering. The neckline of the white tee may show; no print on it either.
- [ ] **6C-b only: believable grip.** One hand, five fingers, four wrapped around the clipper body and the thumb along the front; natural knuckles; the clipper looks held, not floating or fused into the palm. Tattoos on that forearm match the reference.
- [ ] **6C only: reads as a barber at phone size.** Shrink to about 360 px wide: the tools must still read as barber tools. If they don't, try 6C-b rather than enlarging them in a re-edit.
- [ ] **Owner approved** this exact file in writing before it ships. The founder can veto it for any reason.
- [ ] Saved as `docs/design/generated/ai-founder-portrait.png` (6C: `ai-founder-portrait-barber.png`) (≥1600 px tall); listed in `site/src/assets/PROVENANCE.md` as an AI edit of an owner-supplied photo, with model and date.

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
| §6 founder | `ai-founder-portrait.png` (+ optional `-black-tee`, `-barber`) | Replaces the interim crop in H-3, AB-1, HC-3, FD-2, HB-4, BK-2 after owner approval |

**Founder portrait: which file the site uses.** The site reads exactly one portrait file, `site/src/assets/team/ai-founder-portrait.{png,jpg,webp,avif}` (`founderPortrait()` in `site/src/data/images.ts` globs `ai-founder-portrait*`). Whichever of 6A, 6B or 6C the board and owner pick gets **copied to that name**, then a rebuild picks it up with no code change:

| Board pick | Saved in docs as | Copied into the site as |
|---|---|---|
| 6A studio portrait | `docs/design/generated/ai-founder-portrait.png` | `site/src/assets/team/ai-founder-portrait.webp` |
| 6B black tee | `docs/design/generated/ai-founder-portrait-black-tee.png` | `site/src/assets/team/ai-founder-portrait.webp` |
| 6C / 6C-b barber with tools (**owner-approved 2026-11-30, shipped**) | `docs/design/generated/ai-founder-portrait-barber.png` | `site/src/assets/team/ai-founder-portrait.webp` + `-square.webp` |

- Copy only the one picked file into `site/src/assets/team/`. Don't copy the others under their own names: `-barber` or `-black-tee` files sitting there are unused but still match the glob.
- Square slots (the 200 px card) crop the tall file at `50% 35%`, which shows his head and may cut the pocket tools. That's fine. For a tighter square, export a 1:1 crop of the same approved file as `ai-founder-portrait-square.png`; no new generation.
- **Alt text** is `portraitAlt` in `site/src/data/images.ts`.
- **Gate:** the portrait renders in production only when `gates.johnnyPortrait` is `true` in `site/src/config/site.ts`. It stays `false` until the owner approves the exact file in writing (board comment from Morgan quoting the owner). Isa adds the PROVENANCE row (model, date, "AI edit of owner-supplied photo, owner-approved") in the same change that flips the gate.

