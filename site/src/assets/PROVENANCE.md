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

**AI atmosphere (`ai-*` files):** none yet. The Higgsfield connector cannot generate images; prompts are in
`docs/design/image-prompts.md`. Every `A-` slot (home hero background, testimonial band, inner-hero backgrounds)
uses the CSS `.atmo-fallback` from design-system §4.13 until approved files land.

**Static map (`P-map`):** none yet; needs the approved pin. The map slot is a CSS panel linking to Google Maps directions.
