# Report PDFs

Designed, print-ready PDFs of the research and plans in `docs/`. The markdown files are the
canonical copy and are **never modified** by the build. The PDFs are generated outputs.

## Build

```sh
cd docs/pdf && npm install && node build.mjs competitor-analysis   # one report (run from docs/pdf)
node docs/pdf/build.mjs --all                                      # every reports/*.mjs (from repo root, after install)
```

Requirements: Node 20+ and Google Chrome at `/Applications/Google Chrome.app` (override with
`CHROME_PATH=...`). The Google Fonts load over the network at build time. If you're offline, the
build warns and falls back to system fonts. `node_modules/` and `.build/` are git-ignored.

Visual QA (renders each page to PNG plus a contact sheet in `.build/preview/<name>/`):

```sh
node docs/pdf/tools/preview.mjs docs/pdf/competitor-analysis.pdf
```

## How it works

```
docs/<area>/<doc>.md ──marked──▶ _template/report.html ──headless Chrome (puppeteer-core)──▶
  _template/transform.js (ids, callouts, visuals, badges, TOC) ──pass 1 PDF: measure section pages──▶
  TOC page numbers filled ──pass 2──▶ docs/pdf/<doc>.pdf
```

* Paper is **US Letter**. The running header, the footer and the `page / total` numbers come from CSS
  `@page` margin boxes in `report.css`. The cover suppresses them through a named `cover` page.
* Text stays real text (selectable/searchable). The PDF is tagged and has a bookmark outline.
* Table rows never split across pages (`tr { break-inside: avoid }`), and header rows repeat.
* The build exits with an error if the config names a heading that doesn't exist. Use `--force` to override.

## Files

| Path | What it is |
|---|---|
| `_template/report.html` | Shared skeleton: cover, contents, content slot. Don't edit per report. |
| `_template/report.css` | All tokens (colour, type, spacing) and components. Change the look here. |
| `_template/transform.js` | In-browser transforms driven by the report config. Generic. |
| `_template/viz.mjs` | SVG helpers for data visuals: `figure()`, `text()`, `svgBadge()`, hatch `defs()`, `svgRoot()`, colour roles `C`. |
| `reports/<doc>.mjs` | One config per report: metadata, callouts, inserted visuals (with their data). |
| `reports/_starter.mjs` | Copy this to start a new report. |
| `build.mjs` | Build script. `tools/preview.mjs` is the PNG/contact-sheet QA helper. |

## Look

Neutral report palette: charcoal `#1f1c1a`, cream `#f6f1e7` and **one** copper accent `#a64b22`.
Type is Playfair Display (headings), Inter (body) and IBM Plex Mono (slugs, section numbers). This is an
internal report look, **not the client brand**, and there is no logo. The cover's barber-pole stripe is
decoration only.

## Components (what the config and markdown can produce)

| Component | How you get it |
|---|---|
| Cover | Automatic. Fill `title`, `kicker`, `subtitle`, `date`, `preparedByHtml`, `sourceLineHtml`, `coverNoteHtml`. |
| Contents | Automatic from `h2` (and `h3` with `tocDepth: 3`), with real page numbers. |
| Section numbers | Automatic `01, 02…` on each `h2`. Turn off with `numberSections: false`. |
| New page per section | `pageBreakBefore: ['<h2 text>', …]` |
| Callout box | `callouts: [{ heading, kind, label, skip, take, allowBreak }]` wraps the blocks under a heading. `kind` is `decision` (copper fill), `limits` (dashed copper, for evidence limits) or `note` (cream). |
| Auto callout | `autoCallouts: [{ match: '^Priority:', kind, label }]` boxes any paragraph that opens with that **bold** lead-in. |
| Blockquote | Markdown `>` becomes a `note` callout automatically. |
| Keep with next | `keepWithNext: ['^Q\\d+ / S\\d+']` wraps a paragraph whose **bold** lead-in matches, plus its next block (e.g. quote ID + blockquote), so the pair never splits across pages. |
| Evidence badges | Automatic. A standalone `U` becomes a dashed-copper **U** badge, `G-S` becomes an S badge, link text `P: …`/`S: …` becomes a P/S badge, bold `P — …` legend items get badges, and `P0–P3` become priority chips. Code, links, headings and figures are skipped. Turn off with `badgeTokens: false`, or wrap HTML in `.no-badges`. `priorityTokens: false` keeps `P1`… as plain text when P-codes are not priorities (e.g. pain codes). |
| Tables | Styled automatically. Per table (by document order): `tables: { 2: { className: 'compact', widths: [...] } }`. |
| Data visual | `inserts: [{ heading, where, html }]`. `where` is `start`, `end`, `after-table` or `before-heading`. Build `html` with `figure()` + inline SVG from `viz.mjs`. |
| Source fix-up | `preprocess: (md) => md` rewrites the markdown **in memory only** before rendering (e.g. escaping `|` inside code spans in table cells, which GFM would otherwise split). The source file is never written. Optional; omit it and nothing changes. |
| Stat tiles | Insert HTML `<div class="glance"><div class="tile [accent]"><b>7</b><span>label</span></div>…</div>`. |

## Rules for visuals (board requirement)

1. Every number, name and claim in a visual must be **copied from the source markdown**. Keep the data
   arrays at the top of the config with a comment naming the source section.
2. Keep **U** (unverified) visible: use the hatched `url(#hatch)` fill plus a `U` label. Never turn U into
   a fact, and never estimate a missing value. Omit it and say so in the caption.
3. Each figure gets a caption naming its source section and its limits.
4. Encode identity with position, labels or shape first. Colour only highlights (copper = target/P.R.).
5. Check the result: run the build, then `tools/preview.mjs`, and look at every figure page.

## Reports

| Report | Source | Visuals |
|---|---|---|
| `competitor-analysis.pdf` | `docs/research/competitor-analysis.md` | Stat tiles; Fig 1 board-verified ranking (map pack vs organic, Dream Chasers target #1); Fig 2 feature matrix of the 7 board-ranked sites; Fig 3 published price positioning; Fig 4 opportunity map (priority × effort) |
| `customer-pain-points.pdf` | `docs/research/customer-pain-points.md` | Stat tiles; Fig 1 P1–P13 observed corpus frequency (n=40, not prevalence); Fig 2 persona × pain matrix (hypotheses) with angle IDs; Fig 3 A1–A8 ad-angle board, top 3 + proof gates; Fig 4 compliance & launch gates ($0 until approved cap) |
| `seo-plan.pdf` | `docs/plans/seo-plan.md` | Stat tiles + Rules callout; Fig 1 keyword → URL sitemap (EN/ES slugs, P1/P2, gated areas); Fig 2 phased roadmap (launch order, 30/60/90, head-term targets, recurring cadence); Fig 3 board-verified competitor rankings → P.R. response pages (Dream Chasers target #1); Fig 4 KPI panel (U baselines, owner-access gates) |
| `website-structure.pdf` | `docs/plans/website-structure.md` | Stat tiles; Fig 1 sitemap tree (exact SEO slugs, EN ↔ ES, L / P1b / C status, menu order); Fig 2 phase 1 vs later scope (+ ★ launch blockers counted from § 6); Figs 3–4 block-level phone wireframes (home, services, service detail, kids / book, visit, about) with sticky bar; Fig 5 user journey and booking flow (cta_location, dad + son path). `badgeTokens: false` because “U” is a persona there |

## Client-facing fill-in forms (`kind: 'form'`)

A config with `kind: 'form'` (e.g. `reports/owner-questionnaire.mjs`) builds a **brand-look** form instead of
the internal report look: `_template/form.mjs` (parse questionnaire markdown → HTML), `form.html` +
`form.css` (P.R. Barber Studio "Espresso & Cream" tokens, Outfit + Jost), `form.js` (in-browser pagination
into fixed US-Letter sheets; a question block is never split from its answer space). After Chrome prints,
**pdf-lib** adds real AcroForm text fields and checkboxes at the measured box positions (1 css px = 0.75 pt).

* Markdown it reads: `## N. Section`, `### ID · Title · MUST|SHOULD|NICE`, `- **Answer type:**`,
  `- **What we have now:**`, `- Options: ☐ a ☐ b · Label: ☐ Yes ☐ No`, tables (empty cell → field, `☐` → checkbox,
  an "OK, or correct it" column → ✓ + "correct to"). Everything from `stopAt` (default `## Appendix`) is skipped.
* Config adds layout only: `answers[ID]` rows (`yn`, `checks`, `line`, `text` + `lines`, `send`, `see`),
  `hints`, `tables[ID].widths`, `cover`, and an optional numbered `photoSheet`. `fillable: false` → print-only.
* QA: `node tools/preview.mjs owner-questionnaire.pdf` (pages) and `node tools/form-check.mjs owner-questionnaire.pdf 4`
  (lists fields, fills page 4, renders it with form appearances into `.build/form-check/`).
* The questionnaire's internal appendix is a separate report: `owner-questionnaire-team-map.pdf` (never sent to the owner).
