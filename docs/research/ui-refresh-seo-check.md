# UI refresh: SEO / AEO regression check

Audit date: 2026-11-29 (America/Chicago). Reviewer: Sam. Baseline: `f602af2`; redesigned input: `f80e571`, plus the WorkFigure fix in this report.

**Result: metadata, single H1 text, schema, FAQ content, original image alt text, sitemap and robots parity PASS on every page in both modes. Strict outline/link parity FAIL remains for the approved production empty-section suppression and 404 additions detailed below. Morgan should reconcile those explicit design exceptions with the preservation requirement before sign-off.**

## Intent and measurement

Target intent: preserve the established Humble barber, service-selection, booking, visit, portfolio, business-information and customer-question journeys in English and Spanish. Measure this release by zero unexpected losses versus the baseline across all 24 localized pages plus the shared EN 404, in preview and production (50 HTML comparisons). This is a build regression audit, not evidence of rankings, AI citations or completed appointments. Query-to-URL strategy remains in `docs/plans/seo-plan.md`.

## Method and scope

- Used the Codingphase SEO Skill checklist: verified brief, URL/intent preservation, technical discoverability, readable answers, entity consistency and valid structured data. No new business claims were introduced.
- Built the baseline in detached temporary worktree `/tmp/pr-barber-seo-baseline-f602af2`; built this branch with `npm run build` and `PREVIEW_MODE=false npm run build` from `site/`. Both redesigned modes also pass `npm run check`. Baseline `npm ci` encountered a pre-existing package/lock mismatch; installed its declared dependencies with `npm install --package-lock=false` without modifying baseline tracked sources.
- Parsed all built HTML with BeautifulSoup, normalized text whitespace, compared titles, descriptions, canonicals, hreflang, robots, H1 count/text, ordered H2/H3, internal href/text multisets and header/footer/breadcrumb link sequences, JSON-decoded schema, alt values, and server-rendered FAQ text. Original image alt values are preserved; gallery adds an empty lightbox image populated from the selected photo at runtime.
- Sitemap and robots files are byte-identical to baseline in each corresponding mode. Page inventories match. Existing checks validate reciprocal EN/ES alternates, self canonicals, internal URLs/fragment targets and JSON syntax. Production review gates correctly remain noindex without alternates; production sitemap has 22 URLs. Preview is noindex. Canonical domain remains the pre-existing `.example` review configuration; this audit is not launch approval.
- No live HTTP status/redirect, Search Console, GBP, field performance, rich-result eligibility or search-rank testing was performed. JSON validity here means syntax, preserved graph and checked entity references, not a promise of Google features.

## Per-page result

`P` = exact baseline parity/pass. `F*` = strict parity failure due to documented design changes below. Metadata includes title, description, canonical, hreflang and robots. H1 is exactly one with baseline text. Link results include preserved nav/footer/breadcrumbs; added image links are expected.

| URL | Primary intent | Metadata / H1 (both) | Outline preview / prod | Links preview / prod | JSON-LD / alt / FAQ (both) |
|---|---|---|---|---|---|
| `/404.html` | Navigation recovery | P | F* / F* | P / P | P |
| `/about/` | Barber information | P | P / F* | P / F* | P |
| `/book/` | Booking | P | P / F* | P / P | P |
| `/es/galeria/` | Work examples (ES) | P | P / F* | P / P | P |
| `/es/` | Local barber discovery (ES) | P | P / F* | P / F* | P |
| `/es/nosotros/` | Barber information (ES) | P | P / F* | P / F* | P |
| `/es/opiniones/` | Customer experiences (gated) (ES) | P | P / F* | P / P | P |
| `/es/preguntas-frecuentes/` | Customer questions (ES) | P | P / F* | P / P | P |
| `/es/reservar/` | Booking (ES) | P | P / F* | P / P | P |
| `/es/servicios/corte-y-barba/` | Haircut + beard selection (ES) | P | P / F* | P / F* | P |
| `/es/servicios/cortes/` | Haircut selection (ES) | P | P / F* | P / F* | P |
| `/es/servicios/cortes-para-ninos/` | Kids haircut selection (ES) | P | P / F* | P / P | P |
| `/es/servicios/degradados/` | Fade selection (ES) | P | P / F* | P / F* | P |
| `/es/servicios/` | Service and price comparison (ES) | P | P / F* | P / P | P |
| `/es/visitanos/` | Physical visit (ES) | P | P / F* | P / P | P |
| `/faq/` | Customer questions | P | P / F* | P / P | P |
| `/gallery/` | Work examples | P | P / F* | P / P | P |
| `/` | Local barber discovery | P | P / F* | P / F* | P |
| `/reviews/` | Customer experiences (gated) | P | P / F* | P / P | P |
| `/services/fades/` | Fade selection | P | P / F* | P / F* | P |
| `/services/haircut-beard/` | Haircut + beard selection | P | P / F* | P / F* | P |
| `/services/haircuts/` | Haircut selection | P | P / F* | P / F* | P |
| `/services/` | Service and price comparison | P | P / F* | P / P | P |
| `/services/kids-haircuts/` | Kids haircut selection | P | P / F* | P / P | P |
| `/visit/` | Physical visit | P | P / F* | P / P | P |

## Fixed regression

- `site/src/components/WorkFigure.astro`: restored the original static service anchor and exact EN/ES label below each photo caption. The redesign moved gallery service links into JS-populated lightbox attributes and replaced other tile service links with gallery image links. The fix retains image navigation/lightbox behavior while restoring every removed photo-to-service link in the HTML. Affects preview home, about, gallery, haircuts, fades and haircut+beard in both languages; production currently has no permitted tiles under its unchanged photo gates. Rebuilt both modes: no original tile service link is missing.

## Remaining exact differences for Isa / Morgan

These are already-approved design behaviors, not silently treated as parity passes. Do not re-enable unverified facts or photos to restore empty headings. Impact is reduced contextual navigation/changed outlines; effort is small to moderate depending on the selected design resolution. Isa should preserve useful contextual links elsewhere if Morgan requires exact parity.

### H2/H3 outline changes

| Mode / built file | Removed heading(s), in baseline order | Added heading(s) |
|---|---|---|
| preview `site/dist/404.html` | None | h2: Ready to choose your appointment? |
| production `site/dist/404.html` | h2: Hours | h2: Ready to choose your appointment? |
| production `site/dist/about/index.html` | h2: See Johnny’s work; h2: Hours | None |
| production `site/dist/book/index.html` | h2: Hours | None |
| production `site/dist/es/galeria/index.html` | h2: Horario | None |
| production `site/dist/es/index.html` | h2: Mira cómo queda; h2: Horario | None |
| production `site/dist/es/nosotros/index.html` | h2: Mira el trabajo de Johnny; h2: Horario | None |
| production `site/dist/es/opiniones/index.html` | h2: Horario | None |
| production `site/dist/es/preguntas-frecuentes/index.html` | h2: Horario | None |
| production `site/dist/es/reservar/index.html` | h2: Horario | None |
| production `site/dist/es/servicios/corte-y-barba/index.html` | h2: Mira la diferencia; h2: Horario | None |
| production `site/dist/es/servicios/cortes/index.html` | h2: Mira el resultado; h2: Horario | None |
| production `site/dist/es/servicios/cortes-para-ninos/index.html` | h2: Horario | None |
| production `site/dist/es/servicios/degradados/index.html` | h2: Compara ejemplos reales; h2: Más degradados; h2: Horario | None |
| production `site/dist/es/servicios/index.html` | h2: Horario | None |
| production `site/dist/es/visitanos/index.html` | h2: Horario de la barbería; h2: Horario | None |
| production `site/dist/faq/index.html` | h2: Hours | None |
| production `site/dist/gallery/index.html` | h2: Hours | None |
| production `site/dist/index.html` | h2: See the finish; h2: Hours | None |
| production `site/dist/reviews/index.html` | h2: Hours | None |
| production `site/dist/services/fades/index.html` | h2: Compare real fade examples; h2: More fades; h2: Hours | None |
| production `site/dist/services/haircut-beard/index.html` | h2: See the difference; h2: Hours | None |
| production `site/dist/services/haircuts/index.html` | h2: See the finished work; h2: Hours | None |
| production `site/dist/services/index.html` | h2: Hours | None |
| production `site/dist/services/kids-haircuts/index.html` | h2: Hours | None |
| production `site/dist/visit/index.html` | h2: Shop hours; h2: Hours | None |

Sources: `site/src/components/Footer.astro` removes unverified Hours/Horario headings on all production pages. `site/src/views/Visit.astro` also removes the empty hours section. `Home.astro`, `About.astro`, `Haircuts.astro`, `HaircutBeard.astro` and `Fades.astro` suppress empty work/comparison sections. `site/src/pages/404.astro` adds CtaBand, its H2 and four quick links (Services, Gallery, Visit, Book). Retained headings keep their baseline relative order; no H3 text/level changes.

### Removed contextual links

| Mode / built file | Missing baseline href and exact anchor text (multiplicity) |
|---|---|
| production `site/dist/about/index.html` | ('/gallery/', 'Explore the gallery →') ×1 |
| production `site/dist/es/index.html` | ('/es/servicios/', 'Ver precios') ×1; ('/es/galeria/', 'Ver la galería →') ×2 |
| production `site/dist/es/nosotros/index.html` | ('/es/galeria/', 'Explorar la galería →') ×1 |
| production `site/dist/es/servicios/corte-y-barba/index.html` | ('/es/galeria/', 'Ver más trabajos de barba →') ×1 |
| production `site/dist/es/servicios/cortes/index.html` | ('/es/galeria/', 'Ver más cortes →') ×1 |
| production `site/dist/es/servicios/degradados/index.html` | ('/es/galeria/', 'Explorar la galería →') ×1 |
| production `site/dist/index.html` | ('/services/', 'See prices') ×1; ('/gallery/', 'See the gallery →') ×2 |
| production `site/dist/services/fades/index.html` | ('/gallery/', 'Explore the gallery →') ×1 |
| production `site/dist/services/haircut-beard/index.html` | ('/gallery/', 'See more beard work →') ×1 |
| production `site/dist/services/haircuts/index.html` | ('/gallery/', 'See more haircuts →') ×1 |

Sources: `site/src/views/Home.astro` adds `showPrices` and work-strip conditions; the other work-section sources above remove their enclosed gallery links. No original header, footer, language-switch or breadcrumb link/anchor text was dropped. Production gallery adds one service link in its empty state; 404 adds four quick links. Image tile anchors are new links and preserve all original alt values.

## Structured data and readable answers

JSON-LD is deeply equal after JSON parsing on all 50 comparisons, including HairSalon `#business`, BreadcrumbList, FAQPage and Service wherever baseline emits them. Every structured FAQ answer is also present in readable static HTML; all baseline FAQ detail text survives. Existing entity and consent gates and `site/src/config/site.ts` are unchanged.

| Node type | Preview instances | Production instances |
|---|---|
| HairSalon | 4 | 4 |
| BreadcrumbList | 22 | 22 |
| FAQPage | 10 | 10 |
| Service | 26 | 26 |
| Question | 20 | 20 |

## Review decision requested

Morgan: accept the explicitly approved empty-section/404 differences as exceptions, or ask Isa to preserve the listed outline/contextual links in a design-compatible way. No remaining metadata, H1, schema, alternate-language, original alt or FAQ regression was found. After any resolution, rebuild both modes and repeat this comparison before marking strict parity complete.
