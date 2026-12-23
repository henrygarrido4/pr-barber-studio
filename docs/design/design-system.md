# PR Barber Studio design system

The green and ivory studio badge sets the palette for the site. This direction supersedes the Hairline styling and [earlier refresh](ui-refresh.md). The [page layouts](page-layouts.md) keep the same routes and section order in English and Spanish. The [image plan](image-plan.md) covers photo permissions and decorative artwork.

## 1. Color

Dark green bands alternate with cream. Warm gold marks booking buttons and important details on dark backgrounds. On cream, use the deeper gold for labels and icons. See the [shared colors and spacing](../../site/src/styles/global.css) for exact values. The 3 px keyboard focus ring uses deep green on light backgrounds and gold on dark backgrounds.

## 2. Type

Inter sets the studio name, headlines, service names and everyday text. Italic Fraunces highlights the location and selected words. Both fonts are self-hosted and support Spanish accents.

## 3. Shape, spacing, motion

Pill-shaped buttons pair with 20 px corners on cards and photos. The layout leaves extra room for text on narrow phones. The headline appears in two beats as the photo settles and the scissors close. The booking button stays in place. Photos and price rows ease into view once. There is no scroll progress bar. Visitors who prefer reduced motion see the finished layout immediately.

Between pages, the header stays in place while a curved edge reveals the next photo. The outgoing headline fades before the new one rises into place. Back and the studio logo reverse the sweep. Switching languages uses a short dissolve. Choosing a page in the mobile menu slides the sheet away to the right. Browsers without cross-document view transitions use a short entrance on internal visits.

## 4. Components

Numbers match the references in [page-layouts.md](page-layouts.md) and [image-plan.md](image-plan.md).

### 4.1 Buttons
- **Book on SQUIRE** uses gold with a trailing arrow in a dark circle. A compact Book link sits beside each menu item.
- **See prices** and **Call** use outlined buttons. The shop details panel highlights **Get directions** in dark green.
- **About and gallery links** use dark green buttons on cream.

### 4.2 Header
The header sits over the opening photo and turns deep green as visitors scroll. The badge, name and language switch stay in reach. The flag hides below 360 px. At 1024 px the mobile menu gives way to the full navigation and booking button. The phone number appears from 1480 px. On phones visitors can swipe right to dismiss the menu, tap Close or press Escape.

### 4.3 Hero
- **A, Home** pairs the location headline with Book on SQUIRE and a link to prices when available. Ratings appear by source. On larger screens, three small prints link to Johnny’s cuts when space permits. A light panel overlaps the lower edge of the image and brings together the address, today’s hours, Call and Directions. The hours link opens the full schedule, including holiday exceptions. See §5 for the image.
- **B, inner pages** show the page title, breadcrumbs, introduction and booking action against a darkened image. The current page appears in gold. See [image plan §5](image-plan.md) for the artwork.

### 4.4 Section heading
A small uppercase label with a fine rule sits above the heading and optional introduction. Service, price and review sections use centered headings. The work section places its introduction beside the heading on desktop.

### 4.5 Cards
- **Service cards** pair real haircut photos with a service name, description and any available price or finishing detail. Each card links to its service page. Photos sit beside the text on phones and above it on larger screens. Cards remain usable without a photo if consent is missing.
- **Price cards** on service pages show an icon, the service name, prices and a compact Book link.

### 4.6 Work tile
The homepage shows one row of portrait photos with a style name and service link below each. Visitors can swipe through cuts or use the arrows. A counter shows which photos are in view. At 1024 px the row fits four photos.

On the gallery page the tiles are square and open a photo viewer. The selected filter stays in the page link when visitors share it or change languages. Every photo fills the same square frame, cropped at its focal point, so photos shot at 4:3 or 4:5 open at the same size as the rest. Below the frame sit the style name, the "See …" service link and Book. The viewer opens from the selected photo. It uses the thumbnail while the larger image loads and slides between cuts. Arrows, swipe, ←/→ and Esc all work, and a click or tap on the dark area around the photo closes it.

### 4.7 Price menu
Each service has a Book link. Wide menus on Services and Book line up SQUIRE and in-shop prices under separate headings. A dash marks an unavailable price. Phones keep the labels beside the prices. The home menu expands from one column to two as space allows.

### 4.8 Testimonial band
A swipeable row of white review cards on sand (one card plus a peek on phones, two at 600 px, three at 1024 px), with previous/next buttons and a "1–3 / 9" count. Each card has five `--gold-deep` stars, the verbatim quote, the reviewer name and platform (SQUIRE cards add the barber). No autoplay. Hidden in production until `gates.reviews`. The same carousel lists each platform's reviews on `/reviews/`.

### 4.9 CTA band
Dark green with a soft gold glow, the 🇵🇷 stripe on top, and Book plus Call.

### 4.10 FAQ
Each question shows a plus when closed and a minus when open. The homepage separates questions with fine rules and opens the first answer.

### 4.11 Sticky mobile bar
Call, Directions and a gold Book button appear once the opening Book button scrolls out of view. The booking page keeps just Call and Directions.

### 4.12 Footer
The green badge sits between two tapered gold rules above Visit · Explore · Hours · Book. A centered bar holds the language switch, SQUIRE note and copyright. Hours stays a disclosure on mobile.

### 4.13 Atmosphere fallback
`.atmo-fallback` is ink with a faint gold glow, for any dark slot without a photo.

### 4.14 Icons
The inline sprite (`Icons.astro`): line glyphs at 1.5 stroke, larger and thinner (1.1–1.3) when used as feature icons, plus `arrow-ne` for buttons and a four-point sparkle for checklists.

### 4.15 Photo frame
20 px radius. "Photo coming soon" boxes use a dashed outline.

### 4.16 About and family visits
- **About** pairs the green portrait with a real haircut inset and circular badge. Two short rows explain language and appointment options. Links lead to About and Instagram.
- **Kids & family** includes a price checklist, a family visit link, booking and phone actions and a round haircut photo when guardian consent permits.

### 4.17 Chips and ★
Chips are pills. ★ markers, owner notes and the preview banner are unchanged and never reach production.

## 5. Home hero image

The [empty chair still life](image-plan.md) is decorative. On desktop the chair sits to the right of the headline. Phones crop the same image above the text, leaving the booking button visible at 360 × 640. The real shop interior remains the fallback and social preview.

## 6. Home layout

See [page layouts §1](page-layouts.md) for the section order and publication gates.
