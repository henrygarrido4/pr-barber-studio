# PR Barber Studio

Bilingual (EN + ES) static marketing site for PR Barber Studio, a Houston-area barbershop with a Humble, TX postal address, plus the research, plans and design docs behind it. The site is Astro 5 in `site/`. Everything else lives in `docs/`.

Stack, commands, preview vs production builds, SEO and deploy are covered in [site/README.md](site/README.md). Read it before you change the site. This file only covers what the code and README can't tell you.

## A small glossary

- **owner** means Johnny Cuevas, who runs the shop. Only he can confirm a fact, price, photo consent or review.
- **board** means the people directing this work (the "board" tasks and `board/*` branches). Board direction is not owner confirmation.
- **★** marks an unconfirmed fact, asset or permission. In code it is a `verified: false` fact or a `null` owner slot.
- **gate** means a switch in `site/src/config/site.ts` (`gates.*`) that keeps a module or photo out of production until the owner approves it.
- **preview** means the default build (noindex, ★ markers visible). **production** means `PREVIEW_MODE=false`.

## The ways to hurt the shop

1. **Publishing a ★.** Never mark a fact `verified: true`, fill an owner slot, or flip a gate unless the owner's answer is in front of you. A guess that looks right is worse than a visible ★. When in doubt, suppress the component.
2. **Faking proof.** No invented reviews, ratings, review counts, SQUIRE URLs, social handles or staff. No `Review` or `AggregateRating` schema. AI images are decorative atmosphere only. They never stand in for the shop, Johnny, a barber, a client or a cut. The rules are in [image-plan.md §1](docs/design/image-plan.md).
3. **Leaking a minor's photo.** Kids' photos ship in preview only until `gates.minorPhotoConsent`. `npm run check` fails a production build that contains one, and does the same for adult client photos while `gates.adultPhotoConsent` is false. A new client photo also needs its own consent: keep it behind a `consentPending` flag, listed in the check's `PENDING_FILES`, until then. Render client photos through `photoAllowed()` (or `pick()`), never `photos.*` directly. Don't weaken that check.
4. **Moving originals.** `docs/images/` holds the owner's originals. Copy them into `site/src/assets/` and never move or edit them. Every shipped image gets a row in [PROVENANCE.md](site/src/assets/PROVENANCE.md).

## Hit every surface

A change that works on the page you looked at usually needs the same change somewhere else. Before you call site work done, say which of these applied:

- **Both languages.** Every page has an EN route and an `/es/` mirror rendered from one view in `src/views/`. Slugs pair in `src/data/routes.ts`, and strings live in `src/i18n/ui.ts`. Spanish is es-US with tú.
- **Both build modes.** Check preview and production. Production has to look finished with every ★ removed (no empty shells, [ui-refresh §3.0](docs/design/ui-refresh.md)).
- **One fact record.** Any printed business fact comes from `site.ts` or `src/data/`, never a literal in a view. The footer, Visit page, price list and JSON-LD must agree.
- **Structured data and sitemap.** If a visible fact, service or page changes, `src/data/schema.ts` and `sitemap.xml.ts` usually change with it.
- **Phone first.** Check 360, 390 and 1440 px. The hero Book button stays above the fold at 360×640.
- **Docs.** Check whether the change makes a doc in `docs/` wrong. Apply the [documentation rules](#documentation) before you add anything.

## Verifying

Run these from `site/`: `npm run typecheck`, then `npm run build && npm run check` for each build mode you touched. If you changed layout, header or menu behavior, also run the matching `scripts/*-check.mjs`. If you touched CTAs, analytics or `Base.astro`'s head, also run `npm test` and `npm run tracking-check`. CI (`.github/workflows/site-checks.yml`) runs all of these. For visible changes, capture screenshots and look at them. The README's command table lists what each check covers.

## Documentation

Most code changes don't need a doc change. Agents can read the code.

- `docs/research/`, `docs/plans/`, `docs/content/` and `docs/design/` are deliverables for the board and owner, not code notes. Write them for those readers.
- Before you add a paragraph, ask what someone would get wrong without it. If the code or an existing doc already answers it, leave it out. Don't enumerate components, narrate control flow, keep file catalogs, or append change summaries. Git history keeps the implementation record.
- When a decision or rule changes, rewrite or remove the old text. Don't append a second account of the new behavior. Superseded specs, such as a design direction the board overrode, say so at the top and link to what replaced them.
- Link to the source instead of copying it. One fact has one home: business facts live in `site.ts`, image rules in `image-plan.md`, and copy in `site-copy.md`.
- If a local reason isn't obvious from the code, put it in a short comment next to the code. Use a doc when the reasoning crosses files or needs context the code can't carry.
- The markdown in `docs/` is canonical. PDFs in `docs/pdf/` are generated from it. After editing a doc that has a `docs/pdf/reports/*.mjs` config, rebuild its PDF ([docs/pdf/README.md](docs/pdf/README.md)). Never hand-edit a PDF.
- Keep this file and `site/README.md` accurate when commands, gates or structure change.

## Plans and work artifacts

- Don't commit agent scratch, temporary plans or one-off notes. Keep working material outside the repo.
- Only commit screenshots that a doc or review references as evidence. Put them under `docs/design/screenshots/<task>/` (or `site/.screenshots/` for the screenshot tool's output).
- A merged `board/*` branch is the record of the work. Don't keep a second checklist in the repo.
