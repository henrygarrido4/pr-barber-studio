# P.R. Barber Studio privacy notice: draft for owner review

**Status: DRAFT, not approved.** Prepared December 1, 2026 for Johnny Cuevas and the board. Nothing here is published, and the site loads no analytics until the approval record below is complete ([`gates.analyticsNotice`](../../site/src/config/site.ts) stays `false`). This draft is not legal advice. The owner may want a lawyer to review it, especially before any advertising pixel is added.

★ marks a fact or decision only the owner can supply. Square brackets mark a block that's printed only if that tool is actually used. Delete the block if it isn't. The notice must name exactly the tools the site loads: no more, no fewer.

## Owner approval is not visitor consent

These are separate, and the site handles them separately.

- **Owner approval** means Johnny has read the final notice, confirmed it matches the tools that are actually set up, and agreed to publish it. It's recorded below. It is what opens `gates.analyticsNotice`, which lets the production site load the configured tags.
- **Visitor consent** would mean each visitor chooses whether analytics may run, for example through a cookie banner or by honoring the browser's Global Privacy Control signal. **The site has no consent control today.** Once the gate opens, the tags load for every visitor on the production domain, and this notice tells them so. Whether to add an opt-in or opt-out control is a separate owner (and possibly legal) decision ★. If one is added, this notice has to describe it.

Opening the gate never means a visitor agreed to anything.

## Approval record

Fill this in with the owner's own answer, then open the gate in the same change that publishes the notice page.

| Item | Answer |
|---|---|
| Approved by (owner) | ★ |
| Date of approval | ★ |
| How the approval was given (in person, message, signed copy) and where it's kept | ★ |
| Tools the approved text covers (must match the production env vars and the GTM container) | ★ GA4 · GTM · Clarity · Meta pixel |
| Version of this file approved (commit) | ★ |
| Legal review (yes, with who, or declined by owner) | ★ |
| Published at (EN / ES URLs) | ★ proposed `/privacy/` and `/es/privacidad/` |

## Facts used, and what's missing

| Fact | Status | Source |
|---|---|---|
| Business name P.R. Barber Studio, owner Johnny Cuevas | Printed on the site | [`site.ts`](../../site/src/config/site.ts) `business` |
| 20713 Aldine Westfield Rd, Humble, TX 77338 | Owner-confirmed 2026-11-30 | `site.ts` `address.street` |
| Suite number | ★ unconfirmed, not printed | `site.ts` `address.suite` |
| Legal entity name, if different (for example an LLC) | ★ missing | |
| Contact for privacy questions (email, or a confirmed phone) | ★ missing. The phone is still unverified, and no email is known | `site.ts` `phone` |
| Website domain | ★ not decided | `site.ts` `SITE_URL` |
| Effective date | ★ set on publication | |
| Which analytics tools are used, under accounts the shop owns | ★ owner decision ([questionnaire A-03](owner-questionnaire.md) asks about Google Analytics; no answer yet) | [adaptation doc §Tracking](../auralink-adaptation.md#tracking) |
| GA4 data-retention setting (2 or 14 months) and Google signals on or off | ★ set in the GA4 property | |
| Clarity masking level (Strict or Balanced) | ★ set in the Clarity project | |
| Website host (Netlify serves the preview today; production host not chosen) | ★ | `netlify.toml`, `site/README.md` |
| SQUIRE privacy policy link | ★ confirm the current URL on SQUIRE's site | |
| Whether personal data is "sold" or "shared" for targeted advertising (relevant only with an ad pixel) | ★ owner or legal answer. The draft makes no promise either way | |
| Visitor consent control or Global Privacy Control | ★ owner decision (none built) | |

What's true of the site today, from the code: it has no forms, accounts, newsletter or chat, so it never asks for a name, email or phone number. It doesn't use cookies or browser storage of its own. Fonts and images are served from the site itself. The only third-party content is a Google Maps map on Home and Visit. Booking, directions, Google reviews and calls go through links to other services.

---

## English

# Privacy notice

**Effective [★ date].** This notice explains what information is collected when you visit [★ domain], the website of P.R. Barber Studio, 20713 Aldine Westfield Rd, Humble, TX 77338 [★ suite, if confirmed].

### What this website collects itself

Nothing that identifies you. The website has no forms, accounts or sign-ups, so it never asks for your name, email or phone number.

### Booking, calls and directions

- **Booking.** "Book" buttons take you to SQUIRE, the booking service the shop uses. What you enter there is handled by SQUIRE under its own privacy policy ([★ SQUIRE privacy policy link]). This website doesn't receive your booking details.
- **Calls.** "Call" links open your phone's dialer. The call goes through your phone carrier. The website doesn't see your number.
- **Directions and reviews.** These links open Google Maps or Google Search. Google's [privacy policy](https://policies.google.com/privacy) applies there.

### The map on this website

The Home and Visit pages show a Google Maps map of the shop. It loads from Google when you scroll to it. Google then receives your IP address and browser information and may set cookies, as described in [Google's privacy policy](https://policies.google.com/privacy).

### Website hosting

The site is hosted by [★ host]. Like any web host, it records technical information to deliver pages and keep them secure: IP address, browser, the page requested, and the time. [★ host's retention, if known]

[If Google Analytics or Google Tag Manager is used:]
### Google Analytics

We use Google Analytics to learn how people use the website, for example which pages they visit and which buttons they use. That helps us improve the site. [If GTM: We load it through Google Tag Manager, a Google tool that manages these tags.] Google Analytics uses cookies (named `_ga` and `_ga_…`) to tell visits apart. It collects:

- the pages you view
- approximate location, such as your city
- device and browser type
- how you found the site, such as a search, a link or an ad campaign
- whether you tapped Book, Call or Directions, and where on the page

We don't send it your name, email, phone number or anything you type. We keep this data for [★ 2 or 14 months]. You can block it with your browser's cookie settings or with Google's [Analytics opt-out add-on](https://tools.google.com/dlpage/gaoptout). Learn more about [how Google uses data from sites that use its services](https://policies.google.com/technologies/partner-sites).

[If Microsoft Clarity is used:]
### Microsoft Clarity

We use Microsoft Clarity to see how visitors use the pages, so we can fix what's confusing. Clarity records clicks, taps, scrolling and mouse movement, and builds heatmaps and replays of visits from them. It hides text on the page from recordings [★ "all text" if Strict masking, or "sensitive text" if Balanced]. It uses cookies, including `_clck` and `_clsk`, and Microsoft may set its own. Microsoft processes this data under the [Microsoft Privacy Statement](https://privacy.microsoft.com/privacystatement). [★ retention period as Clarity currently states it]

[If a Meta pixel is used:]
### Meta (Facebook and Instagram) ads

We use the Meta pixel to measure our Facebook and Instagram ads and to show ads to people who have visited this site. The pixel sets a cookie (`_fbp`) and tells Meta which pages you viewed and whether you tapped Book. We don't send Meta your name, email or phone number. You can change how Meta uses this information in your Facebook or Instagram ad settings. Meta's [privacy policy](https://www.facebook.com/privacy/policy) applies. [★ owner or legal wording on "sharing" for targeted advertising and how to opt out]

### Your choices

You can block or delete cookies in your browser settings. The site works without them. [★ If a consent control or Global Privacy Control support is added, describe it here. Until then, don't claim the site responds to these signals.]

### Children

The kids haircut pages are written for parents. The website has no forms or accounts, so it doesn't ask anyone, including children, for personal information.

### Changes and questions

If this notice changes, we'll update the date at the top. Questions: [★ email or confirmed phone].

---

## Español

# Aviso de privacidad

**Vigente desde [★ fecha].** Este aviso explica qué información se recopila cuando visitas [★ dominio], el sitio web de P.R. Barber Studio, 20713 Aldine Westfield Rd, Humble, TX 77338 [★ suite, si se confirma].

### Lo que recopila este sitio

Nada que te identifique. El sitio no tiene formularios, cuentas ni registros, así que nunca te pide tu nombre, correo ni teléfono.

### Reservas, llamadas y cómo llegar

- **Reservas.** Los botones "Reservar" te llevan a SQUIRE, el servicio de reservas que usa la barbería. Lo que escribas allí lo maneja SQUIRE según su propia política de privacidad ([★ enlace a la política de privacidad de SQUIRE]). Este sitio no recibe los datos de tu reserva.
- **Llamadas.** Los enlaces "Llamar" abren el marcador de tu teléfono. La llamada pasa por tu compañía telefónica. El sitio no ve tu número.
- **Cómo llegar y opiniones.** Estos enlaces abren Google Maps o la Búsqueda de Google. Allí aplica la [política de privacidad de Google](https://policies.google.com/privacy?hl=es).

### El mapa de este sitio

Las páginas de inicio y Visítanos muestran un mapa de Google Maps con la barbería. El mapa se carga desde Google cuando llegas a él. Entonces Google recibe tu dirección IP y los datos de tu navegador, y puede guardar cookies, según la [política de privacidad de Google](https://policies.google.com/privacy?hl=es).

### Alojamiento del sitio

El sitio está alojado en [★ proveedor]. Como cualquier servicio de alojamiento, registra datos técnicos para entregar las páginas y mantenerlas seguras: dirección IP, navegador, la página solicitada y la hora. [★ plazo de conservación del proveedor, si se conoce]

[Si se usa Google Analytics o Google Tag Manager:]
### Google Analytics

Usamos Google Analytics para saber cómo se usa el sitio; por ejemplo, qué páginas se visitan y qué botones se tocan. Eso nos ayuda a mejorarlo. [Si se usa GTM: Lo cargamos con Google Tag Manager, una herramienta de Google que administra estas etiquetas.] Google Analytics usa cookies (llamadas `_ga` y `_ga_…`) para distinguir las visitas. Recopila:

- las páginas que ves
- tu ubicación aproximada, como la ciudad
- el tipo de dispositivo y navegador
- cómo llegaste al sitio, por ejemplo una búsqueda, un enlace o una campaña
- si tocaste Reservar, Llamar o Cómo llegar, y en qué parte de la página

No le enviamos tu nombre, correo, teléfono ni nada que escribas. Guardamos estos datos durante [★ 2 o 14 meses]. Puedes bloquearlo con la configuración de cookies de tu navegador o con el [complemento de inhabilitación de Google Analytics](https://tools.google.com/dlpage/gaoptout?hl=es). Más información sobre [cómo usa Google los datos de los sitios que usan sus servicios](https://policies.google.com/technologies/partner-sites?hl=es).

[Si se usa Microsoft Clarity:]
### Microsoft Clarity

Usamos Microsoft Clarity para ver cómo se usan las páginas y corregir lo que confunda. Clarity registra clics, toques, desplazamientos y movimientos del mouse, y con ellos crea mapas de calor y repeticiones de las visitas. Oculta en las grabaciones el texto de la página [★ "todo el texto" con el enmascaramiento estricto, o "el texto sensible" con el equilibrado]. Usa cookies, como `_clck` y `_clsk`, y Microsoft puede guardar las suyas. Microsoft trata estos datos según la [Declaración de privacidad de Microsoft](https://privacy.microsoft.com/es-es/privacystatement). [★ plazo de conservación según lo indique Clarity actualmente]

[Si se usa el píxel de Meta:]
### Anuncios de Meta (Facebook e Instagram)

Usamos el píxel de Meta para medir nuestros anuncios en Facebook e Instagram y para mostrar anuncios a personas que visitaron este sitio. El píxel guarda una cookie (`_fbp`) y le indica a Meta qué páginas viste y si tocaste Reservar. No le enviamos a Meta tu nombre, correo ni teléfono. Puedes cambiar cómo Meta usa esta información en la configuración de anuncios de Facebook o Instagram. Aplica la [política de privacidad de Meta](https://www.facebook.com/privacy/policy). [★ redacción del dueño o de un abogado sobre "compartir" datos para publicidad dirigida y cómo excluirse]

### Tus opciones

Puedes bloquear o borrar las cookies en la configuración de tu navegador. El sitio funciona sin ellas. [★ Si se agrega un control de consentimiento o compatibilidad con Global Privacy Control, descríbelo aquí. Mientras tanto, no digas que el sitio responde a estas señales.]

### Niños

Las páginas de cortes para niños están escritas para los padres. El sitio no tiene formularios ni cuentas, así que no le pide datos personales a nadie, tampoco a los niños.

### Cambios y preguntas

Si este aviso cambia, actualizaremos la fecha de arriba. Preguntas: [★ correo o teléfono confirmado].

---

## When it's approved

1. Complete the approval record and every ★ above with the owner's answers. Delete the blocks for tools that aren't used.
2. Build the page pair from this text: add a route pair in `site/src/data/routes.ts`, a view in `site/src/views/`, a footer link in both languages, and a sitemap entry. The slugs `/privacy/` and `/es/privacidad/` are a proposal.
3. In the same change, set `gates.analyticsNotice: true`. `npm run check` fails a build that ships analytics config without both pages, or with a page that doesn't link to its language's notice (`PRIVACY_PAGES` in `site/scripts/check-build.mjs`; update it if the slugs change).
4. Whenever a tool is added or removed in the env vars or the GTM container, update this notice first.
