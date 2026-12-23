# P.R. Barber Studio — launch and P1b site copy

Prepared November 29, 2026 by Sam · Review: Riley · Implementation: Isa.

The November draft below is a reference. For the current English and Spanish copy, use [the page views](../../site/src/views/) and [shared labels](../../site/src/i18n/ui.ts). Use the [shop’s postal address](../../site/src/config/site.ts) with Suite 110 and Humble, TX 77338, as confirmed by [USPS](https://tools.usps.com/zip-code-lookup.htm?byaddress). Use Houston for the broader area the shop serves. Johnny confirmed the suite, hours, [current menu and pricing](../../site/src/data/services.ts) and [visit details](../../site/src/data/visit.ts) on December 22. Use the shop’s SQUIRE link for bookings and Johnny’s Instagram for examples of his work.

## Editorial and implementation contract

Sources: [SEO plan §§1, 3–4, 6](../plans/seo-plan.md), [wireframes §§2–3 and voice §4.4](../plans/website-structure.md), [customer evidence](../research/customer-pain-points.md), and all seven pages of the [owner ICP](../PR_Barber_Studio_ICP.pdf). Skills applied: Codingphase SEO Skill and humanizer, read from the board library. This is copy for review, not evidence of publication or owner approval.

**★ means owner fact or asset verification is required.** A star applies to the whole marked sentence, table cell or asset instruction. Never strip a star and publish the assertion without confirmation. Replace a ★ field with the owner's actual answer, or suppress that component. The source menu is published evidence, not a current owner-approved price sheet: every price, duration, age boundary and inclusion below remains starred. No price appears in metadata. There are no pending writing tasks; remaining slots are owner facts, permissions and evidence only.

Use the exact SEO slugs below. EN and ES have matching section order. Language switch: `Español` / `English`, always to the equivalent URL. Spanish is es-US with tú; preserve the English SQUIRE service name beside its Spanish explanation. A translated site does not claim Spanish-speaking staff. GBP primary category stays **Barber shop**; technical schema remains the SEO plan's **HairSalon #business**. This document requests no additional routes, schema deployment or account changes.

**Booking destinations:** the live shop URL is https://getsquire.com/discover/barbershop/pr-barber-studio-humble, the page the shop's Google listing books through (owner-confirmed 2026-12-02). ★ Confirm Johnny's profile and each service deep link. Never invent a SQUIRE path. If a service deep link is unavailable, use the verified shop link and the exact service label. Call links use the owner-confirmed phone; directions require ★ approved pin. Do not show dead CTA controls.

**Photo rule:** alt strings below are asset-bound drafts, not claims that the file has been inspected. ★ Match each to an actual owner image, verify style/barber/consent, and revise the description to what is visible. Never add a towel, technique, name or location to alt text if it is not shown/verified. Decorative graphics, dividers and redundant portraits beside an identical name use `alt=""`. Gallery and service proof must be real work; guardian consent for children. Do not use AI atmosphere as evidence of the shop, staff or results.

**Review rule:** research Q-IDs describe other businesses or broader customer experiences; none is a verified P.R. testimonial. No quotation is authorized by that corpus. ★ Featured reviews are real, public 5-star reviews of P.R. Barber Studio, copied word for word from Google or SQUIRE with the platform, reviewer display name, source locator, the date as the platform showed it and the day they were copied (cards print no date: both platforms only show relative dates such as "1 year ago", which go stale) ([`src/data/reviews.ts`](../../site/src/data/reviews.ts)). They publish only after Johnny approves featuring them (`gates.reviews`). Keep verbatim source language, including on ES pages; do not translate a quote and call it verbatim. Because only 5-star reviews are featured, copy says "a few of the reviews" and links to every review on the platform; never imply the selection is all of them. Suppress unfilled quote/rating/count modules. No aggregate rating or merged Google/SQUIRE total.

**Measurement:** Q = GSC clicks/impressions/CTR by page and mapped query cluster, EN/ES separately; B = organic eligible sessions with an actual outbound SQUIRE click / eligible organic sessions; T = observed trust-page assists before booking clicks; L = separately recorded GBP/directions actions and controlled local search samples. Establish a baseline in the first complete live 28 days, compare equal periods monthly, and report unavailable account data explicitly. Clicks are booking intentions, never completed appointments. Call and direction clicks are separate actions. AI checks follow SEO plan §6 with exact prompt/platform/date/location and cited URLs; no visibility guarantee.

## Shared copy — applies to every page in its own language

| Element | EN | ES |
|---|---|---|
| Navigation | Services · Kids & Family · Gallery · About · Visit | Servicios · Niños y familia · Galería · Nosotros · Visítanos |
| Primary CTA (all hero and closing bands) | Book on SQUIRE | Reserva en SQUIRE |
| Johnny CTA | Book with Johnny on SQUIRE | Reserva con Johnny en SQUIRE |
| Persistent actions | Call · Directions · Book on SQUIRE | Llamar · Cómo llegar · Reserva en SQUIRE |
| Booking handoff note | Booking opens on SQUIRE. Check available appointments there. | La reserva continúa en SQUIRE. Consulta ahí los horarios disponibles. |
| Closing band heading | Ready to choose your appointment? | ¿Ya tienes un corte en mente? |
| Closing band body | Choose your service and check available times on SQUIRE. | Elige tu servicio y consulta los horarios disponibles en SQUIRE. |
| Footer links | Services · Kids · Gallery · About · Visit · Reviews · FAQ · Book | Servicios · Niños · Galería · Nosotros · Visítanos · Opiniones · Preguntas frecuentes · Reservar |
| Footer booking note | Booking is handled by SQUIRE. | Las reservas se realizan en SQUIRE. |
| Footer copyright | © 2026 P.R. Barber Studio | © 2026 P.R. Barber Studio |

**Shared NAP block:** P.R. Barber Studio · 20713 Aldine Westfield Rd, Humble, TX 77338 (owner-confirmed 2026-11-30); ★ suite if applicable; phone (owner-confirmed 2026-12-02); ★ approved weekly and holiday hours. Verify exact public name spelling against the owner fact sheet. ES hours labels: Lunes, Martes, Miércoles, Jueves, Viernes, Sábado, Domingo; `Cerrado` only for confirmed closed days. EN: Monday–Sunday; `Closed` only when confirmed. Social labels `Instagram`, `Facebook`, `TikTok` appear only with ★ owner-confirmed accounts. Footer NAP and all repeated menu facts must use one shared fact record.

All pages inherit the matching shared header, persistent actions, closing band and footer. `/book/` and `/es/reservar/` use only Call/Directions in the sticky bar, as specified in the wireframe. Body sections below are ordered and are literal customer copy except explicit ★ asset/fact fields and implementation notes.


## `/`

- **Equivalent:** `/es/`
- **Target query / intent:** barber Humble TX · local shop selection
- **Measure:** Q, B, L
- **Title tag (41 chars):** Barber in Humble, TX | P.R. Barber Studio
- **Meta description (122 chars):** Explore haircuts, beard services and kids cuts in Humble. See the menu, browse real work and check appointments on SQUIRE.
- **H1:** Haircuts and beard grooming in Humble
- **Breadcrumb labels:** Home (current; no visible trail needed)

### 1. Hero
Find your next cut in Humble. Compare the services, see the work and choose your appointment on SQUIRE.

CTAs: **Book on SQUIRE**; **See prices** → `/services/`.
Trust strip: 5.0 on SQUIRE · 175+ reviews | 4.9 on Google (ES: 5.0 en SQUIRE · más de 175 opiniones | 4.9 en Google). The numbers live in `ratings` in `site/src/config/site.ts`: SQUIRE read on the shop page 2026-11-30 (179 reviews, shown as a 175+ floor so it stays true) on the page the owner confirmed is his (K-01, 2026-12-02); Google confirmed by the owner. Visible text only, never Review or AggregateRating schema. Refresh the numbers if either rating drops.

### 2. See the finish
Browse haircut and beard photos before choosing a service.
★ Photo captions, only when matched to real assets: Low taper · Johnny; Skin fade · Johnny; Haircut and beard shaping · Johnny. Link each to its service.
CTA: **See the gallery** → `/gallery/`.

### 3. Prices at a glance
Choose a haircut on its own or add the beard service that fits what you need.

- ★ **Hair Cut — $43 · 45 minutes.** Hot towels included. CTA: **Book Hair Cut on SQUIRE**.
- ★ **Haircut + Beard Line Up — $53 · 45 minutes.** Hot towel and razor detail; confirm exact beard scope. CTA: **Book Haircut + Beard Line Up on SQUIRE**.
- ★ **Haircut + Beard Shape Up — $63 · 60 minutes.** Full-service tier; exact inclusions require owner confirmation. CTA: **Book Haircut + Beard Shape Up on SQUIRE**.

CTA: **Compare the full menu** → `/services/`.

### 4. A cut for your child, too
★ Kids Cutz is listed for ages 5–15 at $33 for 30 minutes. Planning a visit for yourself and your child? Review the booking guidance before choosing appointments.
CTA: **Plan a parent-and-child visit** → `/services/kids-haircuts/#dad-and-son`.

### 5. Meet Johnny
See Johnny Cuevas's work and get to know the barber behind the chair.
★ Owner-approved story slot: Johnny's role, Puerto Rico connection and one specific detail about his approach. No invented years, training or specialties.
CTAs: **Meet Johnny** → `/about/`; **Book with Johnny on SQUIRE**.

### 6. Planning your next cut tonight?
Check the appointments shown on SQUIRE and choose a time that works for you.
CTA: **Book on SQUIRE**. No next-day or booking-speed promise.

### 7. Plan your visit
Find us at 20713 Aldine Westfield Rd, Humble, TX 77338. ★ Suite, phone and weekly hours: use the approved shared NAP block.
CTAs: **Directions**; **Call**; **Visit details** → `/visit/`.

### 8. Read customer experiences
A few words from clients on Google and SQUIRE.
★ Carousel of the featured reviews under the review rule, Google first, then SQUIRE; each card names its platform.
CTA: **Read more reviews** → `/reviews/`.

### 9. Before you book
**How do I book?** Choose a service and continue to SQUIRE to check available appointments. See [booking guidance](/book/).

**Do you accept walk-ins?** ★ Owner answer required: whether walk-ins are accepted and under what conditions. Suppress this question until confirmed; do not imply acceptance or appointment-only service.

**What is included in a haircut?** ★ The source Hair Cut menu lists hot towels. Confirm the current inclusions in [the full menu](/services/) and SQUIRE before choosing your service.

**What ages is Kids Cutz for?** ★ Kids Cutz is listed for ages 5–15. See [kids haircut details](/services/kids-haircuts/) before booking.

**Image alt text:**

- ★ Hero: “Finished haircut at P.R. Barber Studio.”
- ★ Work strip: “Low taper haircut, side view.” / “Skin fade, back view.” / “Haircut and shaped beard, profile view.”
- ★ Kids: “Child’s finished haircut, side view.”
- ★ Portrait: “Johnny Cuevas at P.R. Barber Studio.”
- ★ Entrance: “Entrance to P.R. Barber Studio on Aldine Westfield Road.”
- Map link accessible label: “Get directions to P.R. Barber Studio.”


## `/es/`

- **Equivalent:** `/`
- **Target query / intent:** barbería en Humble · elegir barbería
- **Measure:** Q, B, L
- **Title tag (43 chars):** Barbería en Humble, TX | P.R. Barber Studio
- **Meta description (134 chars):** Conoce los cortes, servicios de barba y cortes para niños en Humble. Compara el menú, mira trabajos reales y consulta citas en SQUIRE.
- **H1:** Cortes de cabello y arreglo de barba en Humble
- **Breadcrumb labels:** Inicio (página actual; no hace falta mostrar la ruta)

### 1. Tu próximo corte empieza aquí
Explora los servicios, mira los cortes y elige tu cita en Humble desde SQUIRE.
CTAs: **Reserva en SQUIRE**; **Ver precios** → `/es/servicios/`.
★ Franja opcional: [calificación actual de SQUIRE] en SQUIRE · [número actual de opiniones de la barbería] opiniones. No usar cifras del ICP.

### 2. Mira cómo queda
Revisa fotos de cortes y arreglos de barba antes de elegir tu servicio.
★ Pies de foto, según las imágenes verificadas: Taper bajo · Johnny; Degradado a piel · Johnny; Corte y arreglo de barba · Johnny. Cada uno enlaza a su servicio.
CTA: **Ver la galería** → `/es/galeria/`.

### 3. Precios de un vistazo
Elige solo el corte o acompáñalo con el servicio de barba que necesitas.

- ★ **Hair Cut — corte de cabello: $43 · 45 minutos.** Incluye toallas calientes. CTA: **Reservar Hair Cut en SQUIRE**.
- ★ **Haircut + Beard Line Up — corte y perfilado de barba: $53 · 45 minutos.** Toalla caliente y detalle con navaja; confirmar el alcance del perfilado. CTA: **Reservar corte y perfilado en SQUIRE**.
- ★ **Haircut + Beard Shape Up — corte y arreglo completo de barba: $63 · 60 minutos.** Servicio completo; inclusiones exactas por confirmar. CTA: **Reservar corte y arreglo de barba en SQUIRE**.

CTA: **Comparar todo el menú** → `/es/servicios/`.

### 4. También hay un corte para tu hijo
★ Kids Cutz aparece para edades de 5 a 15 años, por $33 y con una duración de 30 minutos. Si planeas cortarte el cabello junto con tu hijo, revisa cómo organizar las citas.
CTA: **Planear la visita de papá e hijo** → `/es/servicios/cortes-para-ninos/#dad-and-son`.

### 5. Conoce a Johnny
Mira el trabajo de Johnny Cuevas y conoce al barbero detrás de la silla.
★ Historia aprobada por el dueño: función de Johnny, vínculo con Puerto Rico y un detalle concreto de su manera de trabajar. Sin años, formación ni especialidades inventadas.
CTAs: **Conoce a Johnny** → `/es/nosotros/`; **Reserva con Johnny en SQUIRE**.

### 6. ¿Estás pensando en tu próximo corte esta noche?
Consulta las citas que aparecen en SQUIRE y elige el horario que te convenga.
CTA: **Reserva en SQUIRE**. Sin promesas de cita para mañana ni de rapidez de reserva.

### 7. Planea tu visita
Estamos en 20713 Aldine Westfield Rd, Humble, TX 77338. ★ Local, teléfono y horario semanal: usar los datos compartidos aprobados.
CTAs: **Cómo llegar**; **Llamar**; **Detalles de la visita** → `/es/visitanos/`.

### 8. Lee otras experiencias
Lo que dicen nuestros clientes en Google y SQUIRE.
★ Carrusel de las opiniones destacadas según la regla de opiniones, primero Google y luego SQUIRE; cada tarjeta indica su plataforma. Las opiniones se muestran en su idioma original.
CTA: **Ver más opiniones** → `/es/opiniones/`.

### 9. Antes de reservar
**¿Cómo reservo?** Elige tu servicio y continúa en SQUIRE para consultar las citas disponibles. Consulta [cómo reservar](/es/reservar/).

**¿Aceptan clientes sin cita?** ★ Confirmar con el dueño si se aceptan y bajo qué condiciones. No publicar esta pregunta sin su respuesta.

**¿Qué incluye el corte?** ★ El menú de referencia de Hair Cut incluye toallas calientes. Revisa las inclusiones actuales en [el menú completo](/es/servicios/) y en SQUIRE antes de elegir.

**¿Para qué edades es Kids Cutz?** ★ Kids Cutz aparece para niños de 5 a 15 años. Consulta [los detalles del servicio](/es/servicios/cortes-para-ninos/) antes de reservar.

**Image alt text:**

- ★ Principal: “Corte terminado en P.R. Barber Studio.”
- ★ Trabajos: “Corte taper bajo, vista lateral.” / “Degradado a piel, vista posterior.” / “Corte y barba con forma definida, de perfil.”
- ★ Niños: “Corte de niño terminado, vista lateral.”
- ★ Retrato: “Johnny Cuevas en P.R. Barber Studio.”
- ★ Entrada: “Entrada de P.R. Barber Studio en Aldine Westfield Road.”
- Etiqueta del enlace del mapa: “Cómo llegar a P.R. Barber Studio.”


## `/services/`

- **Equivalent:** `/es/servicios/`
- **Target query / intent:** haircut prices Humble · menu comparison
- **Measure:** Q, B
- **Title tag (53 chars):** Haircut & Beard Prices in Humble | P.R. Barber Studio
- **Meta description (119 chars):** Compare haircuts, beard services and kids cuts in Humble. Review service details and choose your appointment on SQUIRE.
- **H1:** Services, prices and what is included
- **Breadcrumb labels:** Home → Services

### 1. Choose what you need
Compare the options before booking. ★ The source menu includes hot towels with every adult haircut.
CTA: **Book on SQUIRE**.

### 2. Adult haircuts
All prices, times and inclusions in this table need owner confirmation. Service names follow the source menu so you can find them on SQUIRE.

| Service | Time | Price | Included | CTA |
|---|---|---|---|---|
| Hair Cut | ★ 45 min | ★ $43 | ★ Hot towels; remaining process to confirm | Book Hair Cut on SQUIRE |
| Haircut + Beard Line Up | ★ 45 min | ★ $53 | ★ Hot towel and razor detail; exact beard scope to confirm | Book Haircut + Beard Line Up on SQUIRE |
| Haircut + Beard Shape Up | ★ 60 min | ★ $63 | ★ Full service; exact inclusion list to confirm | Book Haircut + Beard Shape Up on SQUIRE |

Links: [Haircuts](/services/haircuts/) · [Fades](/services/fades/) · [Haircut and beard](/services/haircut-beard/).

### 3. Beard line-up or shape-up?
★ **Beard Line Up:** defines the outline and edges of the beard. **Beard Shape Up:** adjusts its overall length and shape. Johnny must confirm these definitions and the scope of each option.
CTA: **Compare haircut and beard options** → `/services/haircut-beard/`.

### 4. Kids haircuts
★ **Kids Cutz — $33 · 30 minutes · ages 5–15.** Exact inclusions require confirmation.
CTAs: **Book Kids Cutz on SQUIRE**; **Plan a family visit** → `/services/kids-haircuts/`.

### 5. Line-ups, beard services and eyebrows
| Service | Time | Price | Scope | CTA |
|---|---|---|---|---|
| Line Up Only | ★ 15 min | ★ $23 | ★ Confirm description; source wording conflicts | Book Line Up Only on SQUIRE |
| Beard Line Up Only | ★ 30 min | ★ $25 | ★ Confirm scope and inclusions | Book Beard Line Up Only on SQUIRE |
| Beard Shape Up Only | ★ 30 min | ★ $35 | ★ Confirm scope and inclusions | Book Beard Shape Up Only on SQUIRE |
| Eyebrows (`#eyebrows`) | ★ 15 min | ★ $10 | ★ Confirm technique and standalone/add-on booking | Book Eyebrows on SQUIRE |

### 6. Before you confirm
Review the selected service and the terms shown on SQUIRE before confirming your appointment.
★ Owner policy fields: cancellations, late arrivals, no-shows, deposits, payment methods and walk-ins. Publish only approved terms; no invented deadlines or charges.

### 7. Our focus
★ We focus on men's and kids' haircuts and beard work. Confirm the menu scope with the owner.

### 8. Choose your appointment
Check available times for the service you need.
CTA: **Book on SQUIRE**. Continue with the shared footer.

**Image alt text:**

- ★ Comparison: “Beard outline after a line-up.” / “Beard after length and shape adjustment.”
- ★ Kids: “Child’s finished haircut, side view.”
- No decorative price imagery needed.


## `/es/servicios/`

- **Equivalent:** `/services/`
- **Target query / intent:** precios de cortes en Humble · comparar servicios
- **Measure:** Q, B
- **Title tag (46 chars):** Precios de cortes y barba | P.R. Barber Studio
- **Meta description (118 chars):** Compara cortes, servicios de barba y opciones para niños en Humble. Revisa los detalles y elige tu servicio en SQUIRE.
- **H1:** Servicios, precios y lo que incluye cada uno
- **Breadcrumb labels:** Inicio → Servicios

### 1. Elige lo que necesitas
Compara las opciones antes de reservar. ★ El menú de referencia incluye toallas calientes con cada corte de adulto.
CTA: **Reserva en SQUIRE**.

### 2. Cortes de adulto
Todos los datos de precio, duración e inclusiones de esta tabla requieren confirmación del dueño. Los nombres en inglés te ayudan a encontrar el servicio en SQUIRE.

| Servicio | Duración | Precio | Incluye | CTA |
|---|---|---|---|---|
| Hair Cut — corte de cabello | ★ 45 min | ★ $43 | ★ Toallas calientes; resto del proceso por confirmar | Reservar Hair Cut en SQUIRE |
| Haircut + Beard Line Up — corte y perfilado de barba | ★ 45 min | ★ $53 | ★ Toalla caliente y detalle con navaja; alcance exacto por confirmar | Reservar corte y perfilado en SQUIRE |
| Haircut + Beard Shape Up — corte y arreglo completo de barba | ★ 60 min | ★ $63 | ★ Servicio completo; lista de inclusiones por confirmar | Reservar corte y arreglo de barba en SQUIRE |

Enlaces: [Cortes](/es/servicios/cortes/) · [Degradados](/es/servicios/degradados/) · [Corte y barba](/es/servicios/corte-y-barba/).

### 3. ¿Perfilar o dar forma a la barba?
★ **Beard Line Up:** define el contorno y los bordes de la barba. **Beard Shape Up:** ajusta el largo y la forma general. Johnny debe confirmar estas definiciones y el alcance de cada opción.
CTA: **Comparar corte y barba** → `/es/servicios/corte-y-barba/`.

### 4. Cortes para niños
★ **Kids Cutz — $33 · 30 minutos · edades de 5 a 15 años.** Inclusiones exactas por confirmar.
CTAs: **Reservar Kids Cutz en SQUIRE**; **Planear una visita en familia** → `/es/servicios/cortes-para-ninos/`.

### 5. Perfilados, barba y cejas
| Servicio | Duración | Precio | Alcance | CTA |
|---|---|---|---|---|
| Line Up Only — delineado de cabello | ★ 15 min | ★ $23 | ★ Confirmar descripción; las fuentes no coinciden | Reservar Line Up Only en SQUIRE |
| Beard Line Up Only — perfilado de barba | ★ 30 min | ★ $25 | ★ Confirmar alcance e inclusiones | Reservar perfilado de barba en SQUIRE |
| Beard Shape Up Only — arreglo de barba | ★ 30 min | ★ $35 | ★ Confirmar alcance e inclusiones | Reservar arreglo de barba en SQUIRE |
| Eyebrows — arreglo de cejas (`#cejas`) | ★ 15 min | ★ $10 | ★ Confirmar técnica y si se reserva por separado | Reservar Eyebrows en SQUIRE |

### 6. Antes de confirmar tu cita
Revisa el servicio seleccionado y las condiciones que aparecen en SQUIRE antes de confirmar.
★ Condiciones del dueño: cancelaciones, retrasos, ausencias, depósitos, formas de pago y atención sin cita. Publicar solo las condiciones aprobadas, sin inventar plazos ni cargos.

### 7. Nuestro enfoque
★ Nos enfocamos en cortes para hombres y niños, y en el arreglo de barba. Confirmar el alcance del menú con el dueño.

### 8. Elige tu cita
Consulta los horarios disponibles para el servicio que necesitas.
CTA: **Reserva en SQUIRE**. Continúa con el pie compartido.

**Image alt text:**

- ★ Comparación: “Contorno de barba después de un perfilado.” / “Barba después de ajustar el largo y la forma.”
- ★ Niños: “Corte de niño terminado, vista lateral.”
- No imagen decorativa necesaria para representar precios.


## `/services/haircuts/`

- **Equivalent:** `/es/servicios/cortes/`
- **Target query / intent:** men's haircut Humble · adult service suitability
- **Measure:** Q, B
- **Title tag (45 chars):** Men's Haircuts in Humble | P.R. Barber Studio
- **Meta description (124 chars):** Explore the Hair Cut service in Humble. Review inclusions, compare beard options and see real work before booking on SQUIRE.
- **H1:** Men’s haircuts in Humble
- **Breadcrumb labels:** Home → Services → Haircuts

### 1. Choose your haircut
A haircut on its own, with beard options available if you need them.
★ Hair Cut · $43 · 45 minutes.
CTA: **Book Hair Cut on SQUIRE**.

### 2. Is this the service for you?
Start here if you want a haircut without a beard service. Looking for a fade? [Explore fade styles](/services/fades/). Want beard work at the same visit? [Compare the combined services](/services/haircut-beard/).

### 3. What is included and what it costs
★ The source Hair Cut service is $43 for 45 minutes and includes hot towels. Confirm the current total, any fees and all inclusions before publication.
★ Process captions, pending Johnny's confirmation of the actual sequence: **Hot towel** — a warm towel step; **Haircut** — the selected cut; **Razor detail** — finishing detail where included; **Finish** — the completed look. Do not imply razor detail is included in this tier until approved.
CTA: **Book Hair Cut on SQUIRE**.

### 4. See the finished work
Look through real haircut examples and save a reference for the look you want to discuss.
★ Three matched process photos and three finished cuts with verified style/barber captions. CTA: **See more haircuts** → `/gallery/`.

### 5. Compare your options
Choose Hair Cut for the haircut alone. If you also want beard work, compare Haircut + Beard Line Up with Haircut + Beard Shape Up.
CTA: **Compare haircut and beard services** → `/services/haircut-beard/`; **See the full menu** → `/services/`.

### 6. Before you come
Bring a reference photo if it helps explain the look you have in mind. Think about how much length you want to keep and how you normally style your hair.
★ Owner preparation/arrival instructions, if any: confirm washing, products and arrival time before adding requirements. [Find the shop](/visit/).

### 7. Haircut questions
**Does Hair Cut include beard work?** ★ The source menu lists haircut-and-beard appointments separately. Choose the combined option that matches the beard work you need; owner to confirm exact scope.

**Are hot towels included?** ★ Hot towels are listed with the source Hair Cut service. Check the current service description in SQUIRE before booking.

**Can I bring a photo?** A reference photo can help explain the length and shape you have in mind. Results depend on your hair and the service selected; the photo is a reference, not a promised match.

### 8. Book with Johnny
Review the service and available appointments on Johnny's SQUIRE profile.
★ Confirm Johnny offers this service and verify his profile link.
CTA: **Book with Johnny on SQUIRE**. Then shared closing band and footer.

**Image alt text:**

- ★ Process: “Hot towel step during a haircut.” / “Haircut in progress.” / “Razor detail along the hairline.” Only use after each pictured step/inclusion is verified.
- ★ Finished work: “Short haircut, side view.” / “Haircut neckline, back view.” / “Finished haircut, front view.”
- ★ Booking card: “Johnny Cuevas.”


## `/es/servicios/cortes/`

- **Equivalent:** `/services/haircuts/`
- **Target query / intent:** corte de cabello para hombre en Humble · elegir servicio
- **Measure:** Q, B
- **Title tag (49 chars):** Cortes para hombre en Humble | P.R. Barber Studio
- **Meta description (138 chars):** Conoce el servicio Hair Cut en Humble. Revisa lo que incluye, compara opciones con barba y mira cortes reales antes de reservar en SQUIRE.
- **H1:** Cortes de cabello para hombre en Humble
- **Breadcrumb labels:** Inicio → Servicios → Cortes

### 1. Elige tu corte
Reserva solo el corte o compara las opciones con barba si necesitas ambos servicios.
★ Hair Cut — corte de cabello · $43 · 45 minutos.
CTA: **Reservar Hair Cut en SQUIRE**.

### 2. ¿Es el servicio que buscas?
Empieza aquí si quieres un corte sin servicio de barba. ¿Buscas un fade? [Mira las opciones de degradado](/es/servicios/degradados/). ¿También quieres arreglarte la barba? [Compara los servicios de corte y barba](/es/servicios/corte-y-barba/).

### 3. Qué incluye y cuánto cuesta
★ Hair Cut aparece en el menú de referencia por $43, con una duración de 45 minutos e incluye toallas calientes. Confirmar el total actual, posibles cargos y todas las inclusiones antes de publicar.
★ Pies de foto del proceso, sujetos a la aprobación de Johnny y al orden real: **Toalla caliente** — el paso con toalla; **Corte** — el estilo elegido; **Detalle con navaja** — acabado donde esté incluido; **Resultado** — el corte terminado. No afirmar que esta tarifa incluye navaja hasta confirmarlo.
CTA: **Reservar Hair Cut en SQUIRE**.

### 4. Mira el resultado
Explora ejemplos reales y guarda una referencia del corte que quieres comentar.
★ Tres fotos del proceso y tres cortes terminados, con estilo y barbero verificados. CTA: **Ver más cortes** → `/es/galeria/`.

### 5. Compara tus opciones
Elige Hair Cut si solo necesitas el corte. Si también buscas un servicio de barba, compara Haircut + Beard Line Up con Haircut + Beard Shape Up.
CTAs: **Comparar corte y barba** → `/es/servicios/corte-y-barba/`; **Ver todo el menú** → `/es/servicios/`.

### 6. Antes de venir
Trae una foto de referencia si te ayuda a explicar el estilo que buscas. Piensa cuánto largo quieres conservar y cómo sueles peinarte.
★ Confirmar cualquier indicación de preparación: lavado, productos y hora de llegada. [Consulta cómo llegar](/es/visitanos/).

### 7. Preguntas sobre el corte
**¿Hair Cut incluye barba?** ★ El menú de referencia ofrece las citas de corte y barba por separado del corte solo. Elige la opción combinada que corresponda al arreglo que necesitas; confirmar el alcance con el dueño.

**¿Incluye toallas calientes?** ★ El servicio Hair Cut del menú de referencia incluye toallas calientes. Revisa la descripción actual en SQUIRE antes de reservar.

**¿Puedo llevar una foto?** Una foto puede ayudarte a explicar el largo y la forma que buscas. El resultado depende de tu cabello y del servicio elegido; la foto sirve de referencia, sin prometer una copia exacta.

### 8. Reserva con Johnny
Revisa el servicio y los horarios disponibles en el perfil de Johnny en SQUIRE.
★ Confirmar que Johnny ofrece el servicio y verificar el enlace de su perfil.
CTA: **Reserva con Johnny en SQUIRE**. Continúa con el cierre y pie compartidos.

**Image alt text:**

- ★ Proceso: “Toalla caliente durante un corte.” / “Corte de cabello en proceso.” / “Detalle con navaja en la línea del cabello.” Usar solo si la foto y la inclusión están verificadas.
- ★ Resultados: “Corte corto, vista lateral.” / “Acabado de la nuca, vista posterior.” / “Corte terminado, vista frontal.”
- ★ Tarjeta de reserva: “Johnny Cuevas.”


## `/services/fades/`

- **Equivalent:** `/es/servicios/degradados/`
- **Target query / intent:** skin fade Humble · choose a fade and correct booking service
- **Measure:** Q, B
- **Title tag (40 chars):** Fades in Humble, TX | P.R. Barber Studio
- **Meta description (122 chars):** Compare fade and taper styles, browse real haircut examples and find the right SQUIRE service for your next cut in Humble.
- **H1:** Fades in Humble
- **Breadcrumb labels:** Home → Services → Fades

### 1. Find your fade
Use real examples to explain the blend and length you want.
★ Book under Hair Cut · source price $43 · 45 minutes; Johnny must confirm fade styles, booking category and any applicable price differences. Do not invent a separate fade fee or promise no surcharge.
CTA: **Book Hair Cut on SQUIRE**.

### 2. Is a fade right for the look you want?
A fade blends shorter hair into longer hair. The starting length and how high the blend sits change the look.
★ Johnny must approve this definition and confirm low fades, skin fades and tapers are offered before these labels go live.

### 3. What to book and what is included
★ Choose Hair Cut in SQUIRE for a fade only after Johnny confirms that booking route. The source service is $43 for 45 minutes with hot towels. Confirm all inclusions and current charges.
CTA: **Book Hair Cut on SQUIRE**.

### 4. Compare real fade examples
★ **Low fade:** the blend sits lower on the head. **Skin fade:** the shortest section goes down to the skin. **Taper:** the shorter transition is concentrated around the sideburns and neckline. Johnny to approve terminology and match each description to his work.
★ Show three to six actual examples, with style and barber verified. Captions: Low fade · Johnny; Skin fade · Johnny; Taper · Johnny.
CTA: **Explore the gallery** → `/gallery/`.

### 5. Want beard work, too?
A fade describes the haircut style. Choose a haircut-and-beard appointment if you also need beard work.
CTAs: **Compare beard options** → `/services/haircut-beard/`; **See the full menu** → `/services/`.

### 6. Before you come
Bring a side and back reference if you have one. Think about how short you want the sides and how much length you want to keep on top. [Plan your visit](/visit/).

### 7. Fade questions
**Is a skin fade the same as a taper?** ★ No: a skin fade reaches skin at its shortest point, while a taper concentrates the transition around the sideburns and neckline. Johnny must approve this explanation and the pictured examples.

**Which service do I select in SQUIRE?** ★ Select Hair Cut for a fade once the owner confirms the booking category. Add beard work by choosing the appropriate combined service.

**How often should I refresh my fade?** The right interval depends on your hair, the style and how close you want to keep the finish. ★ Johnny's specific maintenance advice requires his approval; no fixed interval is claimed here.

### 8. Choose an appointment with Johnny
View the available appointments on SQUIRE.
★ Verify Johnny's service offering and individual link.
CTA: **Book with Johnny on SQUIRE**. Then shared closing band and footer.

**Image alt text:**

- ★ “Low fade haircut, side view.”
- ★ “Skin fade showing the transition from skin to longer hair.”
- ★ “Taper around the sideburn and neckline.”
- ★ Additional rear views: describe the pictured blend and angle, not an unverified technique or specialty.
- ★ Portrait: “Johnny Cuevas.”


## `/es/servicios/degradados/`

- **Equivalent:** `/services/fades/`
- **Target query / intent:** degradado en Humble · elegir estilo y servicio
- **Measure:** Q, B
- **Title tag (45 chars):** Degradados en Humble, TX | P.R. Barber Studio
- **Meta description (125 chars):** Compara fades y tapers, mira ejemplos reales y encuentra el servicio de SQUIRE que corresponde al corte que buscas en Humble.
- **H1:** Degradados en Humble
- **Breadcrumb labels:** Inicio → Servicios → Degradados

### 1. Encuentra tu degradado
Usa ejemplos reales para explicar qué tan corto quieres el cabello y cómo te gusta la transición.
★ Reserva bajo Hair Cut · precio de referencia $43 · 45 minutos. Johnny debe confirmar los estilos, la categoría de reserva y cualquier diferencia de precio. No inventar un cargo ni prometer que no hay recargo.
CTA: **Reservar Hair Cut en SQUIRE**.

### 2. ¿Es el estilo que tienes en mente?
Un degradado combina cabello más corto con cabello más largo de forma gradual. El largo inicial y la altura de la transición cambian el resultado.
★ Johnny debe aprobar esta definición y confirmar que ofrece degradados bajos, a piel y tapers antes de publicar esas opciones.

### 3. Qué reservar y qué incluye
★ Elige Hair Cut en SQUIRE para un degradado solo después de confirmar esa categoría con Johnny. El servicio de referencia cuesta $43, dura 45 minutos e incluye toallas calientes. Confirmar todas las inclusiones y cargos actuales.
CTA: **Reservar Hair Cut en SQUIRE**.

### 4. Compara ejemplos reales
★ **Degradado bajo:** la transición queda más abajo en la cabeza. **Degradado a piel:** la parte más corta llega hasta la piel. **Taper:** la transición se concentra en las patillas y la nuca. Johnny debe aprobar los términos y relacionarlos con sus fotos.
★ Mostrar de tres a seis ejemplos reales con estilo y barbero verificados. Pies: Degradado bajo · Johnny; Degradado a piel · Johnny; Taper · Johnny.
CTA: **Explorar la galería** → `/es/galeria/`.

### 5. ¿También quieres arreglarte la barba?
El degradado describe el estilo del corte. Si también necesitas un servicio de barba, elige la cita combinada que corresponda.
CTAs: **Comparar opciones de barba** → `/es/servicios/corte-y-barba/`; **Ver todo el menú** → `/es/servicios/`.

### 6. Antes de venir
Si tienes fotos de referencia de lado y de atrás, tráelas. Piensa qué tan cortos quieres los lados y cuánto largo te gustaría conservar arriba. [Planea tu visita](/es/visitanos/).

### 7. Preguntas sobre degradados
**¿Un degradado a piel es lo mismo que un taper?** ★ No: el degradado a piel llega hasta la piel en su punto más corto; el taper concentra la transición en las patillas y la nuca. Johnny debe aprobar esta explicación y los ejemplos.

**¿Qué servicio elijo en SQUIRE?** ★ Selecciona Hair Cut para un degradado cuando el dueño confirme esa categoría. Si necesitas barba, elige el servicio combinado adecuado.

**¿Cada cuánto debo retocarlo?** Depende de tu cabello, del estilo y de qué tan definido quieras mantenerlo. ★ Cualquier recomendación específica de mantenimiento necesita la aprobación de Johnny; aquí no se promete un intervalo fijo.

### 8. Elige una cita con Johnny
Consulta los horarios disponibles en SQUIRE.
★ Verificar que Johnny ofrece el servicio y confirmar su enlace individual.
CTA: **Reserva con Johnny en SQUIRE**. Continúa con el cierre y pie compartidos.

**Image alt text:**

- ★ “Degradado bajo, vista lateral.”
- ★ “Degradado a piel con transición hacia cabello más largo.”
- ★ “Taper en las patillas y la nuca.”
- ★ Vistas posteriores adicionales: describir lo visible, sin atribuir técnicas o especialidades no verificadas.
- ★ Retrato: “Johnny Cuevas.”


## `/services/haircut-beard/`

- **Equivalent:** `/es/servicios/corte-y-barba/`
- **Target query / intent:** haircut and beard Humble · compare beard tiers
- **Measure:** Q, B
- **Title tag (46 chars):** Haircut & Beard in Humble | P.R. Barber Studio
- **Meta description (131 chars):** Compare haircut with beard line-up and full beard shaping in Humble. Review the differences, see real work and book through SQUIRE.
- **H1:** Haircut and beard services in Humble
- **Breadcrumb labels:** Home → Services → Haircut & Beard

### 1. Match the appointment to your beard
Choose the beard work you need alongside your haircut.
★ Haircut + Beard Line Up · $53 · 45 minutes. Haircut + Beard Shape Up · $63 · 60 minutes.
CTAs: **Book Haircut + Beard Line Up on SQUIRE**; **Book Haircut + Beard Shape Up on SQUIRE**.

### 2. Which option fits?
★ Keeping the shape and cleaning up the outline? Consider **Beard Line Up**. Changing the length or overall shape? Consider **Beard Shape Up**. Johnny must approve this decision guide; it does not guarantee a particular result.

### 3. Inclusions and price
| Option | Source price/time | What to confirm |
|---|---|---|
| Haircut + Beard Line Up | ★ $53 · 45 minutes | ★ Haircut, hot towel and razor detail; exact beard outline scope |
| Haircut + Beard Shape Up | ★ $63 · 60 minutes | ★ Full-service haircut-and-beard tier; length, shaping, tools and hot-towel inclusions |

★ Confirm fees and exact scope with the owner. Do not interpret “full service” as an unlisted facial, wash or product treatment.
Repeat both service booking CTAs.

### 4. See the difference
Compare real examples of outline work and a fuller beard reshape.
★ Three to six consented photos, including matched before/after pairs with exact service and barber confirmed. Label pairs **Before / After**; do not retouch the result.
CTA: **See more beard work** → `/gallery/`.

### 5. Need only one service?
For a haircut without beard work, see [Hair Cut](/services/haircuts/). For beard-only options, compare the standalone services in [the full menu](/services/).

### 6. Before you come
Think about the beard length you want to keep and the outline you prefer. Bring a reference if you have one. [Find visit details](/visit/).
★ Confirm any owner-specific preparation instructions before adding them.

### 7. Beard service questions
**What is line-up versus shape-up?** ★ A line-up focuses on the outline; a shape-up adjusts overall length and form. Johnny must confirm the exact difference for these services.

**Do both options include a haircut?** ★ Yes, the source menu lists both as haircut-and-beard services. Confirm the current inclusions in SQUIRE.

**Can I book beard work without a haircut?** ★ The source menu lists Beard Line Up Only at $25 for 30 minutes and Beard Shape Up Only at $35 for 30 minutes. Reconcile the current menu before publication; see [services](/services/).

### 8. Book with Johnny
Choose the confirmed service that fits the beard work you want.
★ Verify Johnny's service options and profile link.
CTA: **Book with Johnny on SQUIRE**. Then shared closing band and footer.

**Image alt text:**

- ★ “Beard outline before a line-up.” / “Beard outline after a line-up.”
- ★ “Beard before length and shape adjustment.” / “Beard after length and shape adjustment.”
- ★ “Finished haircut and beard, side view.”
- ★ Portrait: “Johnny Cuevas.”


## `/es/servicios/corte-y-barba/`

- **Equivalent:** `/services/haircut-beard/`
- **Target query / intent:** corte y barba en Humble · comparar perfilado y arreglo
- **Measure:** Q, B
- **Title tag (44 chars):** Corte y barba en Humble | P.R. Barber Studio
- **Meta description (132 chars):** Compara corte con perfilado o arreglo completo de barba en Humble. Revisa las diferencias, mira trabajos reales y reserva en SQUIRE.
- **H1:** Corte y barba en Humble
- **Breadcrumb labels:** Inicio → Servicios → Corte y barba

### 1. Elige el arreglo que necesita tu barba
Acompaña tu corte con el servicio de barba adecuado.
★ Haircut + Beard Line Up — corte y perfilado · $53 · 45 minutos. Haircut + Beard Shape Up — corte y arreglo completo · $63 · 60 minutos.
CTAs: **Reservar corte y perfilado en SQUIRE**; **Reservar corte y arreglo de barba en SQUIRE**.

### 2. ¿Cuál te conviene?
★ ¿Quieres conservar la forma y limpiar el contorno? Considera **Beard Line Up**. ¿Buscas cambiar el largo o la forma general? Considera **Beard Shape Up**. Johnny debe aprobar esta guía; no garantiza un resultado específico.

### 3. Inclusiones y precio
| Opción | Precio y duración de referencia | Qué falta confirmar |
|---|---|---|
| Haircut + Beard Line Up — corte y perfilado | ★ $53 · 45 minutos | ★ Corte, toalla caliente y detalle con navaja; alcance exacto del perfilado |
| Haircut + Beard Shape Up — corte y arreglo completo | ★ $63 · 60 minutos | ★ Servicio completo de corte y barba; largo, forma, herramientas y toallas calientes incluidas |

★ Confirmar cargos y alcance con el dueño. “Servicio completo” no implica un facial, lavado ni tratamiento no listado.
Repetir ambos CTA de reserva.

### 4. Mira la diferencia
Compara ejemplos reales de perfilado y de un arreglo que cambia la forma de la barba.
★ De tres a seis fotos con permiso, incluyendo pares de antes y después con servicio y barbero confirmados. Etiquetas: **Antes / Después**. Sin retoques que cambien el resultado.
CTA: **Ver más trabajos de barba** → `/es/galeria/`.

### 5. ¿Solo necesitas un servicio?
Si buscas corte sin barba, consulta [Hair Cut](/es/servicios/cortes/). Para barba sin corte, compara las opciones individuales en [el menú completo](/es/servicios/).

### 6. Antes de venir
Piensa qué largo quieres conservar y qué contorno te gusta. Trae una referencia si tienes alguna. [Consulta los detalles de la visita](/es/visitanos/).
★ Confirmar cualquier indicación de preparación del dueño antes de agregarla.

### 7. Preguntas sobre corte y barba
**¿Qué diferencia hay entre perfilar y dar forma?** ★ El perfilado se concentra en el contorno; el arreglo completo ajusta el largo y la forma general. Johnny debe confirmar la diferencia exacta entre estos servicios.

**¿Las dos opciones incluyen corte de cabello?** ★ Sí, ambas aparecen como servicios de corte y barba en el menú de referencia. Confirma las inclusiones actuales en SQUIRE.

**¿Puedo reservar solo barba?** ★ El menú de referencia lista Beard Line Up Only por $25 y 30 minutos, y Beard Shape Up Only por $35 y 30 minutos. Confirmar el menú actual antes de publicar; consulta [servicios](/es/servicios/).

### 8. Reserva con Johnny
Elige el servicio confirmado que corresponda al arreglo que buscas.
★ Verificar las opciones de Johnny y el enlace de su perfil.
CTA: **Reserva con Johnny en SQUIRE**. Continúa con el cierre y pie compartidos.

**Image alt text:**

- ★ “Contorno de barba antes del perfilado.” / “Contorno de barba después del perfilado.”
- ★ “Barba antes del ajuste de largo y forma.” / “Barba después del ajuste de largo y forma.”
- ★ “Corte y barba terminados, vista lateral.”
- ★ Retrato: “Johnny Cuevas.”


## `/services/kids-haircuts/`

- **Equivalent:** `/es/servicios/cortes-para-ninos/`
- **Target query / intent:** kids haircut Humble · age suitability and family scheduling
- **Measure:** Q, B
- **Title tag (44 chars):** Kids Haircuts in Humble | P.R. Barber Studio
- **Meta description (129 chars):** Explore Kids Cutz in Humble, review age and appointment details, and plan a parent-and-child visit before booking through SQUIRE.
- **H1:** Kids haircuts in Humble
- **Breadcrumb labels:** Home → Services → Kids Haircuts

### 1. Plan your child’s haircut
★ Kids Cutz · ages 5–15 · $33 · 30 minutes. Owner to confirm boundaries, inclusions and duration.
CTA: **Book Kids Cutz on SQUIRE**.

### 2. Booking for you and your child? {#dad-and-son}
Check the options for both haircuts before confirming your visit. This is scheduling guidance, not a bundle or discount.
★ Conditional three-step copy, publish only after the owner tests this exact SQUIRE flow:
1. Choose your adult haircut and check available times.
2. Look for a Kids Cutz appointment that works with your first appointment. Book each service separately if the verified flow requires it.
3. Check both confirmations before making the trip. Consecutive appointments are not guaranteed; if the times do not work together, contact the shop before booking.

CTAs: **Book Dad’s cut on SQUIRE** (Hair Cut); **Book Kids Cutz on SQUIRE**.
★ If the flow is not verified, replace the steps with: “Check both service options in SQUIRE. Contact the shop for help planning a visit for two.” Contact CTA requires approved phone.

### 3. What to expect
Bring a reference photo and talk with your child about the haircut you have planned.
★ The source appointment is 30 minutes. Confirm actual preparation and parent/guardian attendance requirements; do not promise a patient-barber specialty, sensory accommodations or a tear-free visit.
★ Parent policy: owner answer required. One or two eligible kids photos require guardian consent.

### 4. Planning a school or weekend haircut?
Check the calendar ahead of the day you have in mind.
CTA: **Check Kids Cutz appointments on SQUIRE**.
No “Saturdays fill first” claim: demand patterns and Saturday opening remain ★ owner facts. Seasonal heading may show only when relevant; no availability promise.

### 5. Kids haircut questions
**What ages is Kids Cutz for?** ★ The source menu lists ages 5–15. Confirm the current age range before publication.

**Can I book for a child under five?** ★ The source service starts at age five; do not use Kids Cutz for a younger child unless the owner confirms a suitable service. Owner must approve the under-five policy before this answer goes live.

**What should we bring?** A reference photo can help explain the cut. ★ Any required items or preparation must come from the owner.

**Do I need to stay with my child?** ★ Owner to confirm parent/guardian attendance requirements. Do not publish a guessed answer.

CTAs: **Book Kids Cutz on SQUIRE**; **Plan your visit** → `/visit/`. Then shared closing band and footer.

**Image alt text:**

- ★ “Child’s finished haircut, side view.”
- ★ “Child’s haircut neckline, back view.”
- No photo is authorized without guardian consent; never describe an unverified age or a child’s emotional state in alt text.


## `/es/servicios/cortes-para-ninos/`

- **Equivalent:** `/services/kids-haircuts/`
- **Target query / intent:** corte de pelo para niños en Humble · edades y citas en familia
- **Measure:** Q, B
- **Title tag (48 chars):** Cortes para niños en Humble | P.R. Barber Studio
- **Meta description (136 chars):** Conoce Kids Cutz en Humble, revisa las edades y los detalles de la cita, y planea una visita de papá e hijo antes de reservar en SQUIRE.
- **H1:** Cortes para niños en Humble
- **Breadcrumb labels:** Inicio → Servicios → Cortes para niños

### 1. Planea el corte de tu hijo
★ Kids Cutz — corte para niños · edades de 5 a 15 años · $33 · 30 minutos. Confirmar edades, inclusiones y duración con el dueño.
CTA: **Reservar Kids Cutz en SQUIRE**.

### 2. ¿Se van a cortar el cabello los dos? {#dad-and-son}
Consulta las opciones para ambos cortes antes de confirmar la visita. Esta guía sirve para organizar las citas; no es un paquete ni un descuento.
★ Pasos condicionales: publicar solo cuando el dueño pruebe este proceso exacto en SQUIRE:
1. Elige tu corte de adulto y consulta los horarios disponibles.
2. Busca una cita de Kids Cutz que te convenga junto con la primera. Reserva cada servicio por separado si así lo requiere el proceso verificado.
3. Revisa las dos confirmaciones antes de venir. No se garantizan citas seguidas; si los horarios no coinciden con tu plan, comunícate con la barbería antes de reservar.

CTAs: **Reservar el corte de papá en SQUIRE** (Hair Cut); **Reservar Kids Cutz en SQUIRE**.
★ Si no se verifica el proceso, sustituir los pasos por: “Consulta las dos opciones de servicio en SQUIRE. Comunícate con la barbería si necesitas ayuda para planear una visita para dos.” El CTA de contacto necesita teléfono aprobado.

### 3. Qué esperar
Trae una foto de referencia y platica con tu hijo sobre el corte que tienen planeado.
★ La cita de referencia dura 30 minutos. Confirmar la preparación y si debe permanecer un padre o tutor; no prometer especialización infantil, adaptaciones sensoriales ni una visita sin llanto.
★ Política de acompañamiento: respuesta del dueño requerida. Una o dos fotos de niños con edades elegibles necesitan permiso del tutor.

### 4. ¿Buscas un corte antes de clases o para el fin de semana?
Consulta el calendario antes del día que tienes en mente.
CTA: **Consultar citas de Kids Cutz en SQUIRE**.
No afirmar que los sábados se llenan primero: la demanda y la apertura del sábado son ★ datos por confirmar. Mostrar el encabezado de temporada solo cuando corresponda.

### 5. Preguntas sobre cortes para niños
**¿Para qué edades es Kids Cutz?** ★ El menú de referencia indica de 5 a 15 años. Confirmar el rango actual antes de publicar.

**¿Puedo reservar para un niño menor de cinco años?** ★ El servicio de referencia empieza a los cinco años. No uses Kids Cutz para un niño menor sin que el dueño confirme un servicio adecuado. Aprobar la política antes de publicar esta respuesta.

**¿Qué debemos llevar?** Una foto de referencia puede ayudar a explicar el corte. ★ Cualquier requisito de preparación debe confirmarlo el dueño.

**¿Tengo que quedarme con mi hijo?** ★ Confirmar con el dueño si debe permanecer un padre o tutor. No publicar una respuesta supuesta.

CTAs: **Reservar Kids Cutz en SQUIRE**; **Planear tu visita** → `/es/visitanos/`. Continúa con el cierre y pie compartidos.

**Image alt text:**

- ★ “Corte de niño terminado, vista lateral.”
- ★ “Acabado de la nuca de un corte infantil, vista posterior.”
- No usar fotos sin permiso del tutor ni atribuir una edad o estado emocional no verificados.


## `/book/`

- **Equivalent:** `/es/reservar/`
- **Target query / intent:** book P.R. Barber Studio · transaction and booking help
- **Measure:** B; handoff errors and owner-reported selection questions
- **Title tag (42 chars):** Book Your Appointment | P.R. Barber Studio
- **Meta description (134 chars):** Choose a haircut, beard service or kids cut at P.R. Barber Studio. Continue to SQUIRE to check appointments and complete your booking.
- **H1:** Book your appointment on SQUIRE
- **Breadcrumb labels:** Home → Book

### 1. Choose your next appointment
Continue to SQUIRE to check the services and times available.
CTA: **Book on SQUIRE**. Booking opens on SQUIRE; you will leave this site.

### 2. Pick your service
★ Source-menu service names and scope below require owner approval before use on SQUIRE links:
- **Hair Cut:** haircut without a beard service. **Book Hair Cut on SQUIRE**.
- **Haircut + Beard Line Up:** haircut with beard outline work. **Book Haircut + Beard Line Up on SQUIRE**.
- **Haircut + Beard Shape Up:** haircut with fuller beard shaping. **Book Haircut + Beard Shape Up on SQUIRE**.
- **Kids Cutz:** children's haircut. **Book Kids Cutz on SQUIRE**.
- **Line Up Only:** hairline service. **Book Line Up Only on SQUIRE**.
- **Beard Line Up Only:** standalone beard outline service. **Book Beard Line Up Only on SQUIRE**.
- **Beard Shape Up Only:** standalone beard shaping. **Book Beard Shape Up Only on SQUIRE**.
- **Eyebrows:** eyebrow service. **Book Eyebrows on SQUIRE**.

★ Owner must approve exact names, scope and each booking destination; source wording for the $23 line-up conflicts. See [the menu](/services/) for the owner-confirmed details when available.

### 3. Book with your barber
Looking for Johnny? Open his SQUIRE profile to check his services and appointments.
★ Confirm Johnny's current profile and service list. Add other barber cards only with owner-confirmed names and links.
CTA: **Book with Johnny on SQUIRE**.

### 4. Booking for two?
Planning your own cut and a child's haircut? Review the family scheduling guidance before confirming either appointment.
CTA: **Plan a parent-and-child visit** → `/services/kids-haircuts/#dad-and-son`.

### 5. How booking works
1. Choose your service and check the available appointments on SQUIRE.
2. Review your selection and follow SQUIRE's prompts to complete the reservation.

★ Test the current order of service/barber/time selection and the confirmation requirements. Do not claim phone-only confirmation, instant booking or a fixed completion time. Screenshot only the verified flow, with personal data hidden.

### 6. Trouble booking?
Check [the menu](/services/) if you are unsure which service fits. Need help from the shop? Give us a call.
CTAs: **Call** (owner-confirmed phone); **Directions** (★ pin). Text appears only if ★ the owner approves texting and supplies the number.

### 7. Booking policies
Review the terms displayed on SQUIRE before you confirm.
★ Owner-approved cancellation, late, no-show, deposit/payment and walk-in policies: use the identical text on the services page. Do not infer policies from the platform.
CTA: **Book on SQUIRE**. Then shared closing band and footer.

**Image alt text:**

- ★ Johnny card: “Johnny Cuevas.”
- ★ Booking screenshot: “SQUIRE appointment selection for P.R. Barber Studio.” Use only if the screenshot visibly identifies the correct merchant.
- Put the two steps in readable text; the screenshot cannot be the only instruction.


## `/es/reservar/`

- **Equivalent:** `/book/`
- **Target query / intent:** reservar en P.R. Barber Studio · reserva y ayuda
- **Measure:** B; errores de enlace y dudas de selección reportadas por el dueño
- **Title tag (36 chars):** Reserva tu cita | P.R. Barber Studio
- **Meta description (139 chars):** Elige corte, servicio de barba o corte para niños en P.R. Barber Studio. Continúa en SQUIRE para consultar horarios y completar tu reserva.
- **H1:** Reserva tu cita en SQUIRE
- **Breadcrumb labels:** Inicio → Reservar

### 1. Elige tu próxima cita
Continúa en SQUIRE para consultar los servicios y horarios disponibles.
CTA: **Reserva en SQUIRE**. La reserva se abre en SQUIRE; saldrás de este sitio.

### 2. Elige tu servicio
★ Confirmar con el dueño los nombres y el alcance de estos servicios antes de usarlos en enlaces de SQUIRE:
- **Hair Cut — corte de cabello:** corte sin servicio de barba. **Reservar Hair Cut en SQUIRE**.
- **Haircut + Beard Line Up — corte y perfilado de barba:** trabajo en el contorno. **Reservar corte y perfilado en SQUIRE**.
- **Haircut + Beard Shape Up — corte y arreglo completo de barba:** trabajo en la forma de la barba. **Reservar corte y arreglo de barba en SQUIRE**.
- **Kids Cutz — corte para niños.** **Reservar Kids Cutz en SQUIRE**.
- **Line Up Only — delineado de cabello.** **Reservar Line Up Only en SQUIRE**.
- **Beard Line Up Only — perfilado de barba sin corte.** **Reservar perfilado de barba en SQUIRE**.
- **Beard Shape Up Only — arreglo de barba sin corte.** **Reservar arreglo de barba en SQUIRE**.
- **Eyebrows — arreglo de cejas.** **Reservar Eyebrows en SQUIRE**.

★ El dueño debe aprobar nombres, alcance y enlaces de reserva. Las fuentes no coinciden en la descripción del delineado de $23. Consulta [el menú](/es/servicios/) para ver los detalles cuando estén confirmados.

### 3. Reserva con tu barbero
¿Buscas una cita con Johnny? Abre su perfil de SQUIRE para consultar sus servicios y horarios.
★ Confirmar el perfil actual y los servicios de Johnny. Agregar otros barberos solo con nombres y enlaces confirmados por el dueño.
CTA: **Reserva con Johnny en SQUIRE**.

### 4. ¿Vienen dos?
Si vas a reservar tu corte y el de tu hijo, revisa la guía para organizar las citas antes de confirmar cualquiera de las dos.
CTA: **Planear la visita de papá e hijo** → `/es/servicios/cortes-para-ninos/#dad-and-son`.

### 5. Cómo reservar
1. Elige tu servicio y consulta las citas disponibles en SQUIRE.
2. Revisa tu selección y sigue las indicaciones de SQUIRE para completar la reserva.

★ Probar el orden real de selección de servicio, barbero y horario, y los requisitos de confirmación. No prometer confirmación solo por teléfono, reserva instantánea ni un tiempo fijo. La captura debe mostrar el proceso verificado sin datos personales.

### 6. ¿Necesitas ayuda para reservar?
Consulta [el menú](/es/servicios/) si no sabes qué servicio elegir. Si necesitas ayuda de la barbería, llámanos.
CTAs: **Llamar** (★ teléfono); **Cómo llegar** (★ ubicación). Mostrar **Enviar mensaje** solo si ★ el dueño aprueba mensajes de texto y confirma el número.

### 7. Condiciones de reserva
Revisa las condiciones que aparecen en SQUIRE antes de confirmar.
★ Usar el mismo texto aprobado de cancelaciones, retrasos, ausencias, depósitos, pagos y atención sin cita de la página de servicios. No deducir las condiciones por usar SQUIRE.
CTA: **Reserva en SQUIRE**. Continúa con el cierre y pie compartidos.

**Image alt text:**

- ★ Tarjeta de Johnny: “Johnny Cuevas.”
- ★ Captura: “Selección de cita en SQUIRE para P.R. Barber Studio.” Solo si se identifica la barbería correcta.
- Los dos pasos deben aparecer como texto; la captura no puede ser la única explicación.


## `/visit/`

- **Equivalent:** `/es/visitanos/`
- **Target query / intent:** P.R. Barber Studio address · navigation to physical shop
- **Measure:** L, B; directions and call clicks separately
- **Title tag (48 chars):** Visit Our Humble Barbershop | P.R. Barber Studio
- **Meta description (130 chars):** Plan your visit to P.R. Barber Studio in Humble. Find location and contact details, review hours and check appointments on SQUIRE.
- **H1:** Visit P.R. Barber Studio in Humble
- **Breadcrumb labels:** Home → Visit

### 1. Find the shop
**20713 Aldine Westfield Rd, Humble, TX 77338.** ★ Suite: owner to confirm; do not print “110” from a directory as verified.
CTAs: **Directions**; **Call**; **Book on SQUIRE**.
★ Verify phone and destination pin before activating links.

### 2. Map and directions
Find the shop on the map, then open directions to plan your route to Humble.
Map: Google Maps embed of the street address. No travel-time estimate.
CTA: **Get directions**.

### 3. Shop hours
★ Weekly hours: Monday [owner hours]; Tuesday [owner hours]; Wednesday [owner hours]; Thursday [owner hours]; Friday [owner hours]; Saturday [owner hours]; Sunday [owner hours]. Each is an owner fact slot, not a suggested opening day.
★ Holiday hours and shop time zone: confirm before rendering “today's hours.” Online booking availability is separate from opening hours.

### 4. Entrance, parking and access
Use the entrance photo to recognize the shop when you arrive.
★ Entrance/landmark description, parking permissions and accessibility details: owner-approved specifics required. Do not claim free parking, step-free access or accessible facilities without verification.

### 5. Coming from nearby?
Coming from Atascocita, Kingwood, Spring or the IAH area? Plan your route to our Humble address before setting out.
★ Any local road, landmark or parking guidance must be approved by the owner. No branch in these areas is implied, and no fixed drive time is promised.
Links: [Compare services](/services/) · [See our work](/gallery/).

### 6. Choose your appointment before the trip
Check the available times on SQUIRE for the service you want.
CTA: **Book on SQUIRE**. Then shared closing band and footer.

**Image alt text:**

- ★ Exterior: “P.R. Barber Studio storefront on Aldine Westfield Road.”
- ★ Entrance: “Entrance to P.R. Barber Studio.”
- ★ Parking image, only when approved: describe visible spaces and their relationship to the entrance, without asserting permission.
- Linked map: alt “Map showing P.R. Barber Studio in Humble.” Link label “Get directions to P.R. Barber Studio.”


## `/es/visitanos/`

- **Equivalent:** `/visit/`
- **Target query / intent:** dirección de P.R. Barber Studio · cómo llegar
- **Measure:** L, B; clics en cómo llegar y llamadas por separado
- **Title tag (49 chars):** Visita la barbería en Humble | P.R. Barber Studio
- **Meta description (131 chars):** Planea tu visita a P.R. Barber Studio en Humble. Consulta ubicación, contacto y horarios, y revisa las citas disponibles en SQUIRE.
- **H1:** Visita P.R. Barber Studio en Humble
- **Breadcrumb labels:** Inicio → Visítanos

### 1. Encuentra la barbería
**20713 Aldine Westfield Rd, Humble, TX 77338.** ★ Número de local: confirmar con el dueño; no publicar “110” de un directorio como dato verificado.
CTAs: **Cómo llegar**; **Llamar**; **Reserva en SQUIRE**.
★ Verificar teléfono y ubicación antes de activar los enlaces.

### 2. Mapa e indicaciones
Abre las indicaciones para planear tu ruta a la barbería en Humble.
★ El mapa estático debe mostrar la ubicación aprobada y enlazar al destino correcto de Google Maps. Sin tiempo estimado de viaje.
CTA: **Ver cómo llegar**.

### 3. Horario de la barbería
★ Horario semanal: Lunes [horario del dueño]; Martes [horario del dueño]; Miércoles [horario del dueño]; Jueves [horario del dueño]; Viernes [horario del dueño]; Sábado [horario del dueño]; Domingo [horario del dueño]. Son campos por confirmar, no días de apertura sugeridos.
★ Confirmar horario de días festivos y zona horaria antes de mostrar “horario de hoy”. Las citas disponibles en línea son distintas del horario de atención.

### 4. Entrada, estacionamiento y acceso
La foto de la entrada te ayuda a reconocer la barbería al llegar.
★ El dueño debe aprobar las indicaciones de entrada, referencias, permisos de estacionamiento y datos de accesibilidad. No afirmar que el estacionamiento es gratuito ni que hay acceso sin escalones o instalaciones accesibles sin verificarlo.

### 5. ¿Vienes de una zona cercana?
¿Vienes de Atascocita, Kingwood, Spring o la zona de IAH? Planea la ruta a nuestra dirección en Humble antes de salir.
★ Cualquier indicación de calles, referencias o estacionamiento necesita aprobación del dueño. No se anuncian sucursales en esas zonas ni un tiempo fijo de viaje.
Enlaces: [Comparar servicios](/es/servicios/) · [Ver nuestro trabajo](/es/galeria/).

### 6. Elige tu cita antes de venir
Consulta los horarios de SQUIRE para el servicio que necesitas.
CTA: **Reserva en SQUIRE**. Continúa con el cierre y pie compartidos.

**Image alt text:**

- ★ Exterior: “Fachada de P.R. Barber Studio en Aldine Westfield Road.”
- ★ Entrada: “Entrada de P.R. Barber Studio.”
- ★ Estacionamiento, solo si se aprueba: describir los espacios visibles y su relación con la entrada, sin afirmar permiso de uso.
- Mapa: “Mapa de la ubicación de P.R. Barber Studio en Humble.” Etiqueta del enlace: “Cómo llegar a P.R. Barber Studio.”


## `/about/`

- **Equivalent:** `/es/nosotros/`
- **Target query / intent:** Johnny Cuevas barber · barber identity and trust
- **Measure:** Q, T
- **Title tag (39 chars):** Meet Johnny Cuevas | P.R. Barber Studio
- **Meta description (124 chars):** Meet Johnny Cuevas at P.R. Barber Studio in Humble. Explore his work, learn about the shop and check appointments on SQUIRE.
- **H1:** Meet Johnny Cuevas
- **Breadcrumb labels:** Home → About

### 1. Meet the barber behind the cut
Explore Johnny's work before choosing your next appointment.
★ Confirm Johnny Cuevas's association and current booking profile with the owner.
CTA: **Book with Johnny on SQUIRE**.

### 2. Johnny’s story
P.R. Barber Studio brings haircut and beard services together in Humble. Get a feel for the work and the shop before your first visit.
★ Owner biography field: Johnny's own approved account of his Puerto Rico roots, how he started cutting and what shapes his work today. No biography or credentials have been supplied; omit personal-history claims until approved.

### 3. How Johnny works
Here are three useful things to discuss when choosing a service:
- **The look:** the length, shape and reference you have in mind.
- **The service:** whether you need a haircut, beard work or both.
- **The appointment:** the listed service time and the slot you select on SQUIRE.

★ Replace these discussion prompts with three factual principles only after Johnny approves his actual consultation, scheduling and finishing process. Do not claim “always on time,” consistent results or “never rushed” without evidence.

### 4. See Johnny’s work
Look at the details from more than one angle.
★ Original grid with Johnny attribution verified for every image; caption format: [verified style] · Johnny · [actual service].
CTA: **Explore the gallery** → `/gallery/`.

### 5. Get a feel for the shop
See the space before you visit, then find the details for getting here.
★ Use an actual interior photo. Owner-approved culture/heritage/music description may be added here; no soundtrack, Puerto Rican biography or staff language is assumed.
CTA: **Plan your visit** → `/visit/`.

### 6. Other barbers
★ Owner-confirmed team only: actual display name, role, portrait and individual SQUIRE link. Suppress this section when no other barber is confirmed. Do not infer staffing from review totals.
CTA for a confirmed barber: **Book with [confirmed name] on SQUIRE**.

### 7. Choose your appointment
Compare the services or go straight to Johnny's available appointments.
CTAs: **See services** → `/services/`; **Book with Johnny on SQUIRE**. Then shared closing band and footer.

**Image alt text:**

- ★ Portrait: “Johnny Cuevas at P.R. Barber Studio.”
- ★ Work grid: describe each visible haircut/beard style and angle; add “by Johnny Cuevas” only after attribution is verified.
- ★ Interior: “Interior of P.R. Barber Studio.”
- ★ Additional barber portrait: actual confirmed display name; empty alt if adjacent text already identifies the person.


## `/es/nosotros/`

- **Equivalent:** `/about/`
- **Target query / intent:** Johnny Cuevas barbero · conocer al barbero
- **Measure:** Q, T
- **Title tag (43 chars):** Conoce a Johnny Cuevas | P.R. Barber Studio
- **Meta description (123 chars):** Conoce a Johnny Cuevas en P.R. Barber Studio, Humble. Mira su trabajo, descubre la barbería y consulta sus citas en SQUIRE.
- **H1:** Conoce a Johnny Cuevas
- **Breadcrumb labels:** Inicio → Nosotros

### 1. Conoce al barbero detrás del corte
Mira el trabajo de Johnny antes de elegir tu próxima cita.
★ Confirmar con el dueño la relación de Johnny Cuevas con la barbería y su perfil actual de reserva.
CTA: **Reserva con Johnny en SQUIRE**.

### 2. La historia de Johnny
P.R. Barber Studio reúne servicios de corte y barba en Humble. Conoce el trabajo y el espacio antes de tu primera visita.
★ Biografía del dueño: relato aprobado de Johnny sobre sus raíces en Puerto Rico, sus inicios y lo que influye en su trabajo. No se ha recibido su biografía ni información de credenciales; omitir la historia personal hasta aprobarla.

### 3. Cómo trabaja Johnny
Estas tres cosas te ayudan a elegir un servicio:
- **El estilo:** largo, forma y referencia que tienes en mente.
- **El servicio:** si necesitas corte, barba o ambos.
- **La cita:** la duración indicada y el horario que eliges en SQUIRE.

★ Sustituir estas ideas para conversar por tres principios reales solo cuando Johnny apruebe su proceso de consulta, citas y acabado. No prometer puntualidad absoluta, resultados constantes ni cortes sin prisas sin evidencia.

### 4. Mira el trabajo de Johnny
Observa los detalles desde distintos ángulos.
★ Galería original con autoría de Johnny verificada en cada foto. Formato del pie: [estilo verificado] · Johnny · [servicio real].
CTA: **Explorar la galería** → `/es/galeria/`.

### 5. Conoce el espacio
Mira la barbería antes de venir y consulta los detalles para llegar.
★ Usar una foto real del interior. Cualquier descripción de cultura, raíces o música requiere aprobación del dueño; no suponer música, biografía puertorriqueña ni idiomas del equipo.
CTA: **Planear tu visita** → `/es/visitanos/`.

### 6. Otros barberos
★ Solo equipo confirmado por el dueño: nombre, función, retrato y enlace individual de SQUIRE. Ocultar la sección si no hay otros barberos confirmados. No deducir el equipo por el número de opiniones.
CTA para cada barbero confirmado: **Reserva con [nombre confirmado] en SQUIRE**.

### 7. Elige tu cita
Compara los servicios o consulta directamente los horarios de Johnny.
CTAs: **Ver servicios** → `/es/servicios/`; **Reserva con Johnny en SQUIRE**. Continúa con el cierre y pie compartidos.

**Image alt text:**

- ★ Retrato: “Johnny Cuevas en P.R. Barber Studio.”
- ★ Trabajos: describir el corte o la barba visible y el ángulo; agregar “por Johnny Cuevas” solo con autoría verificada.
- ★ Interior: “Interior de P.R. Barber Studio.”
- ★ Otro barbero: nombre confirmado; alt vacío si el texto contiguo ya lo identifica.


## `/gallery/`

- **Equivalent:** `/es/galeria/`
- **Target query / intent:** P.R. Barber Studio haircut photos · evaluate real work
- **Measure:** T, B; gallery-to-service clicks
- **Title tag (36 chars):** Haircut Gallery | P.R. Barber Studio
- **Meta description (128 chars):** Browse haircut and beard photos from P.R. Barber Studio in Humble. Find a style to discuss, compare services and book on SQUIRE.
- **H1:** Haircuts and beard work from our shop
- **Breadcrumb labels:** Home → Gallery

### 1. Find a look to discuss
Look at the length, blend and beard shape in real examples before choosing your service.
CTA: **Book on SQUIRE**.
★ Publish only with actual consented P.R. work, verified attribution and matching service labels. No AI or stock results.

### 2. Browse the work
Filter labels: **All · Fades · Beard · Kids**. Show Kids only when guardian-approved images are available. Filter controls do not create indexable pages.

★ Asset-bound caption and link set; use only for matching verified photos:
- **Low fade · Johnny · Hair Cut.** CTA: **Explore fades** → `/services/fades/`.
- **Skin fade · Johnny · Hair Cut.** CTA: **Book Hair Cut on SQUIRE**.
- **Taper · Johnny · Hair Cut.** CTA: **See haircut details** → `/services/haircuts/`.
- **Beard outline · Johnny · Haircut + Beard Line Up.** CTA: **Compare beard options** → `/services/haircut-beard/`.
- **Beard shaping · Johnny · Haircut + Beard Shape Up.** CTA: **Book Haircut + Beard Shape Up on SQUIRE**.
- **Kids haircut · [owner-confirmed barber] · Kids Cutz.** CTA: **See kids haircut details** → `/services/kids-haircuts/`.

Each image's caption and booking link must describe the actual booked service, not a guessed technique. If a different barber performed it, use that confirmed name. Empty filter message: **No photos in this category yet. Explore the full gallery.** Button: **Show all photos**.

### 3. Choose the service for your look
Save a reference, then compare what each service includes. A reference helps explain the look; it does not guarantee an identical result.
CTAs: **See services** → `/services/`; **Book on SQUIRE**. Then shared closing band and footer.

**Image alt text:**

- ★ Low fade: “Low fade haircut, side view.”
- ★ Skin fade: “Skin fade, back view.”
- ★ Taper: “Taper haircut around the sideburn.”
- ★ Beard outline: “Defined beard outline, side view.”
- ★ Beard shaping: “Shaped beard with a finished haircut, profile view.”
- ★ Kids: “Child’s finished haircut, side view.”
- For additional angles, name the actual view and visible detail; do not repeat marketing keywords.


## `/es/galeria/`

- **Equivalent:** `/gallery/`
- **Target query / intent:** fotos de cortes de P.R. Barber Studio · evaluar trabajos reales
- **Measure:** T, B; clics de galería a servicio
- **Title tag (38 chars):** Galería de cortes | P.R. Barber Studio
- **Meta description (126 chars):** Mira fotos de cortes y barba de P.R. Barber Studio en Humble. Encuentra una referencia, compara servicios y reserva en SQUIRE.
- **H1:** Cortes y arreglos de barba de nuestra barbería
- **Breadcrumb labels:** Inicio → Galería

### 1. Encuentra una referencia para tu corte
Mira el largo, las transiciones y la forma de la barba en ejemplos reales antes de elegir un servicio.
CTA: **Reserva en SQUIRE**.
★ Publicar solo trabajos reales de P.R. con permiso, autoría verificada y servicio correcto. Sin resultados de IA ni fotos de archivo.

### 2. Explora los trabajos
Filtros: **Todos · Degradados · Barba · Niños**. Mostrar Niños solo con fotos autorizadas por el tutor. Los filtros no crean páginas indexables.

★ Pies y enlaces sujetos a las fotos verificadas correspondientes:
- **Degradado bajo · Johnny · Hair Cut.** CTA: **Explorar degradados** → `/es/servicios/degradados/`.
- **Degradado a piel · Johnny · Hair Cut.** CTA: **Reservar Hair Cut en SQUIRE**.
- **Taper · Johnny · Hair Cut.** CTA: **Ver detalles del corte** → `/es/servicios/cortes/`.
- **Perfilado de barba · Johnny · Haircut + Beard Line Up.** CTA: **Comparar opciones de barba** → `/es/servicios/corte-y-barba/`.
- **Arreglo de barba · Johnny · Haircut + Beard Shape Up.** CTA: **Reservar corte y arreglo de barba en SQUIRE**.
- **Corte para niño · [barbero confirmado por el dueño] · Kids Cutz.** CTA: **Ver cortes para niños** → `/es/servicios/cortes-para-ninos/`.

Cada pie y enlace debe corresponder al servicio real, sin adivinar la técnica. Si el trabajo es de otro barbero, usar su nombre confirmado. Mensaje sin resultados: **Todavía no hay fotos en esta categoría. Explora la galería completa.** Botón: **Mostrar todas las fotos**.

### 3. Elige el servicio para tu estilo
Guarda una referencia y compara lo que incluye cada servicio. La foto ayuda a explicar el estilo; no garantiza un resultado idéntico.
CTAs: **Ver servicios** → `/es/servicios/`; **Reserva en SQUIRE**. Continúa con el cierre y pie compartidos.

**Image alt text:**

- ★ Degradado bajo: “Degradado bajo, vista lateral.”
- ★ A piel: “Degradado a piel, vista posterior.”
- ★ Taper: “Corte taper en la zona de la patilla.”
- ★ Perfilado: “Contorno de barba definido, vista lateral.”
- ★ Arreglo: “Barba con forma definida y corte terminado, de perfil.”
- ★ Niños: “Corte de niño terminado, vista lateral.”
- Para otras fotos, describir el ángulo y detalle reales sin repetir palabras clave.


## `/reviews/`

- **Equivalent:** `/es/opiniones/`
- **Target query / intent:** P.R. Barber Studio reviews · branded customer evidence
- **Measure:** T, B; outbound review-source clicks
- **Title tag (37 chars):** Customer Reviews | P.R. Barber Studio
- **Meta description (134 chars):** Explore customer feedback for P.R. Barber Studio on Google and SQUIRE. Compare the sources and check appointments for your next visit.
- **H1:** Customer reviews
- **Breadcrumb labels:** Home → Reviews

### 1. Read customer experiences
Explore feedback on each platform before choosing your appointment.
CTA: **Book on SQUIRE**.
★ Publication gate: Johnny approves featuring the reviews (`gates.reviews`). Until then production hides the review cards and keeps the route out of the sitemap.

### 2. Google reviews
A few of the reviews clients have left on Google.
★ Carousel of at least six featured 5-star Google reviews (review rule). No Google rating/count until directly verified.
CTA: **Read all reviews on Google** (★ Maps link built from the Google Place ID).

### 3. SQUIRE reviews
A few of the reviews clients have left on SQUIRE. These are separate from Google reviews.
★ Three or four featured 5-star SQUIRE reviews with written comments (review rule), each labeled with the barber it was left for. No stale ICP counts.
CTA: **Read all reviews on SQUIRE** (owner-confirmed SQUIRE shop link).

### 4. Been in? Share your experience
Thanks for visiting P.R. Barber Studio. If you'd like, share your experience on Google.
CTA: **Share your experience on Google**, plus a QR code of the same link (★ Google's write-a-review link built from the Place ID). Caption: "Scan with your phone camera"
Ask all eligible visitors neutrally; no requested star score, incentive or satisfaction screening. No on-site star markup.

### 5. Plan your next visit
Choose your service and view the appointments shown on SQUIRE.
CTA: **Book on SQUIRE**. Then shared closing band and footer.

**Image alt text:**

- No customer portrait, decorative star graphic or invented review screenshot is required.
- Verified Google-review QR: alt “Scan to share your experience with P.R. Barber Studio on Google.” Provide the same destination as a text link.
- ★ If an authentic review screenshot is used, transcribe the exact text and attribution accessibly; never replace source evidence with a generated image.


## `/es/opiniones/`

- **Equivalent:** `/reviews/`
- **Target query / intent:** opiniones de P.R. Barber Studio · comprobar experiencias
- **Measure:** T, B; clics a las fuentes de opiniones
- **Title tag (42 chars):** Opiniones de clientes | P.R. Barber Studio
- **Meta description (133 chars):** Consulta opiniones de P.R. Barber Studio en Google y SQUIRE. Revisa cada fuente por separado y busca una cita para tu próxima visita.
- **H1:** Opiniones de clientes
- **Breadcrumb labels:** Inicio → Opiniones

### 1. Conoce otras experiencias
Consulta las opiniones en cada plataforma antes de elegir tu cita.
CTA: **Reserva en SQUIRE**.
★ Requisito de publicación: Johnny aprueba mostrar las opiniones (`gates.reviews`). Hasta entonces producción oculta las opiniones y deja la ruta fuera del sitemap.

### 2. Opiniones en Google
Algunas de las opiniones que nuestros clientes han dejado en Google.
★ Carrusel de al menos seis opiniones destacadas de 5 estrellas de Google (regla de opiniones), en su idioma original. Sin calificación ni número de opiniones hasta verificarlos directamente.
CTA: **Leer todas las opiniones en Google** (★ enlace de Maps creado con el Place ID de Google).

### 3. Opiniones en SQUIRE
Algunas de las opiniones que nuestros clientes han dejado en SQUIRE. Son distintas de las de Google.
★ Tres o cuatro opiniones destacadas de 5 estrellas de SQUIRE con comentario (regla de opiniones), cada una con el barbero para quien se dejó. No usar cifras antiguas del ICP.
CTA: **Leer todas las opiniones en SQUIRE** (★ enlace de la barbería en SQUIRE).

### 4. ¿Ya nos visitaste? Comparte tu experiencia
Gracias por visitar P.R. Barber Studio. Si deseas, comparte tu experiencia en Google.
CTA: **Compartir tu experiencia en Google**, más un código QR del mismo enlace (★ enlace de Google para escribir una opinión, creado con el Place ID). Pie: "Escanéalo con la cámara de tu teléfono"
Invitación neutral para todos los visitantes elegibles, sin pedir estrellas, ofrecer incentivos ni filtrar por satisfacción. Sin marcado de estrellas.

### 5. Planea tu próxima visita
Elige tu servicio y consulta las citas que aparecen en SQUIRE.
CTA: **Reserva en SQUIRE**. Continúa con el cierre y pie compartidos.

**Image alt text:**

- No se necesita retrato de cliente, estrellas decorativas ni captura inventada.
- QR verificado: “Escanea para compartir tu experiencia con P.R. Barber Studio en Google.” Ofrecer el mismo destino como enlace de texto.
- ★ Si se usa una captura auténtica, transcribir de forma accesible el texto exacto y la atribución; nunca generar la evidencia como imagen.


## `/faq/`

- **Equivalent:** `/es/preguntas-frecuentes/`
- **Target query / intent:** P.R. Barber Studio FAQ · answer booking and visit questions
- **Measure:** Q, B; owner-reported recurring questions
- **Title tag (35 chars):** Barbershop FAQ | P.R. Barber Studio
- **Meta description (139 chars):** Find answers about booking, haircut and beard options, kids services and visiting P.R. Barber Studio in Humble. Continue to SQUIRE to book.
- **H1:** Questions before your visit
- **Breadcrumb labels:** Home → FAQ

### 1. Get ready for your visit
Find the page with the details you need, then choose your appointment on SQUIRE.
CTA: **Book on SQUIRE**.

### 2. Appointments
**How do I book?** Choose your service and continue to SQUIRE to check available appointments. Follow its prompts to complete the reservation. See [booking guidance](/book/).

**Can I choose Johnny?** ★ Use Johnny's verified SQUIRE profile to view his available services and appointments. Confirm the individual link before publication; see [Johnny's page](/about/).

**Can I book while the shop is closed?** You can check the appointments displayed on SQUIRE when planning your visit. Online appointment listings do not mean the shop is open at that time. ★ Confirm any specific round-the-clock booking claim before publishing it. [Book on SQUIRE](/book/).

**What if I need to change or cancel?** ★ Owner-approved change/cancellation method, deadline, charges and contact required. Suppress this answer until confirmed; mirror the approved policy on [the booking page](/book/).

★ Walk-in and staff-language questions are withheld from public copy until the owner supplies exact answers. Do not infer either from SQUIRE, the Spanish site or Puerto Rican identity.

### 3. Choosing a service
**Where can I find prices and inclusions?** Compare the haircut, beard, kids and smaller-service options in [the full menu](/services/). Check the current SQUIRE listing before confirming.

**What is beard line-up versus shape-up?** ★ A line-up focuses on the outline; a shape-up adjusts length and overall form. Johnny must confirm these definitions. Compare [haircut and beard options](/services/haircut-beard/).

**Which service do I book for a fade?** ★ Hair Cut is the proposed booking category for a fade; Johnny must confirm the styles and booking route. See [fade details](/services/fades/).

**Can I see examples before booking?** Browse [the gallery](/gallery/) to see our work. Save a reference to discuss; individual results vary.

### 4. Family visits
**What ages is Kids Cutz for?** ★ The source menu lists ages 5–15. Confirm the current range and service details; see [kids haircuts](/services/kids-haircuts/).

**How do I plan haircuts for myself and my child?** Review [parent-and-child scheduling guidance](/services/kids-haircuts/#dad-and-son) before confirming appointments. ★ The owner must test separate/consecutive booking requirements; no bundle or adjacent slots are promised.

**Does a parent or guardian need to stay?** ★ Owner attendance policy required. Withhold until approved and keep consistent with the kids page.

### 5. Location
**Where is P.R. Barber Studio?** The address is 20713 Aldine Westfield Rd, Humble, TX 77338. ★ Add the suite once confirmed. See [visit details](/visit/).

**Where can I check hours and directions?** Use [the visit page](/visit/) to check hours and directions. ★ Publish weekly and holiday hours only after confirmation.

**What about parking or accessibility?** ★ Owner-approved entrance, parking and accessibility details required. Publish the exact answer on [the visit page](/visit/) first; no general accessibility assurance is inferred.

CTA: **Book on SQUIRE**. Then shared closing band and footer. Operational ★ answers remain review fields, not public FAQ content until resolved. Do not mark up hidden/unapproved answers as FAQ schema.

**Image alt text:**

- No editorial image is necessary; keep the answers as readable text.
- Decorative question icon: `alt=""`.
- If reusing an approved location thumbnail: ★ “Entrance to P.R. Barber Studio.”


## `/es/preguntas-frecuentes/`

- **Equivalent:** `/faq/`
- **Target query / intent:** preguntas frecuentes de P.R. Barber Studio · resolver dudas
- **Measure:** Q, B; preguntas recurrentes reportadas por el dueño
- **Title tag (41 chars):** Preguntas frecuentes | P.R. Barber Studio
- **Meta description (126 chars):** Resuelve dudas sobre citas, cortes, barba, servicios para niños y tu visita a P.R. Barber Studio en Humble. Reserva en SQUIRE.
- **H1:** Preguntas antes de tu visita
- **Breadcrumb labels:** Inicio → Preguntas frecuentes

### 1. Prepara tu visita
Encuentra los detalles que necesitas y elige tu cita en SQUIRE.
CTA: **Reserva en SQUIRE**.

### 2. Citas
**¿Cómo reservo?** Elige tu servicio y continúa en SQUIRE para consultar las citas disponibles. Sigue sus indicaciones para completar la reserva. Consulta [cómo reservar](/es/reservar/).

**¿Puedo elegir a Johnny?** ★ Usa el perfil verificado de Johnny en SQUIRE para consultar sus servicios y horarios. Confirmar el enlace individual antes de publicar; visita [su página](/es/nosotros/).

**¿Puedo consultar citas cuando la barbería está cerrada?** Puedes revisar las citas que aparecen en SQUIRE al planear tu visita. Los horarios de citas en línea no indican que la barbería esté abierta en ese momento. ★ Confirmar cualquier afirmación específica de reservas las 24 horas antes de publicarla. [Reserva en SQUIRE](/es/reservar/).

**¿Qué hago si necesito cambiar o cancelar?** ★ Confirmar con el dueño el método, plazo, cargos y contacto para cambios o cancelaciones. No publicar sin aprobación; usar la misma política en [la página de reserva](/es/reservar/).

★ Las preguntas sobre atención sin cita e idiomas del equipo no se publican hasta recibir respuestas del dueño. No deducirlas de SQUIRE, del sitio en español ni de la identidad puertorriqueña.

### 3. Cómo elegir un servicio
**¿Dónde veo precios y lo que incluye cada servicio?** Compara cortes, barba, niños y servicios pequeños en [el menú completo](/es/servicios/). Revisa el servicio actual en SQUIRE antes de confirmar.

**¿Qué diferencia hay entre perfilar y dar forma a la barba?** ★ El perfilado trabaja el contorno; el arreglo completo ajusta el largo y la forma general. Johnny debe confirmar estas definiciones. Compara [las opciones de corte y barba](/es/servicios/corte-y-barba/).

**¿Qué servicio reservo para un degradado?** ★ Hair Cut es la categoría propuesta para reservar un degradado; Johnny debe confirmar los estilos y la categoría. Consulta [los detalles de degradados](/es/servicios/degradados/).

**¿Puedo ver ejemplos antes de reservar?** Explora [la galería](/es/galeria/) para ver nuestro trabajo. Guarda una referencia para comentarla; los resultados varían según cada persona.

### 4. Visitas en familia
**¿Para qué edades es Kids Cutz?** ★ El menú de referencia indica de 5 a 15 años. Confirmar el rango y los detalles actuales; consulta [cortes para niños](/es/servicios/cortes-para-ninos/).

**¿Cómo organizo mi corte y el de mi hijo?** Revisa [la guía de citas de papá e hijo](/es/servicios/cortes-para-ninos/#dad-and-son) antes de confirmar. ★ El dueño debe probar si se requieren reservas separadas y cómo coordinar horarios; no se promete paquete ni citas seguidas.

**¿Debe quedarse un padre o tutor?** ★ El dueño debe confirmar la política de acompañamiento. No publicar hasta aprobarla; mantener la misma respuesta en la página infantil.

### 5. Ubicación
**¿Dónde está P.R. Barber Studio?** La dirección es 20713 Aldine Westfield Rd, Humble, TX 77338. ★ Añadir el número de local cuando se confirme. Consulta [los detalles de la visita](/es/visitanos/).

**¿Dónde consulto horarios e indicaciones?** Visita [cómo llegar](/es/visitanos/) para consultar el horario y la ubicación. ★ Publicar horarios semanales y festivos solo después de confirmarlos.

**¿Hay estacionamiento y acceso adecuado para mis necesidades?** ★ Se necesitan detalles aprobados de entrada, estacionamiento y accesibilidad. Publicar primero la respuesta exacta en [la página de visita](/es/visitanos/); no suponer condiciones de acceso.

CTA: **Reserva en SQUIRE**. Continúa con el cierre y pie compartidos. Las respuestas operativas con ★ son campos de revisión, no contenido público hasta resolverlas. No incluir respuestas ocultas o no aprobadas en marcado FAQ.

**Image alt text:**

- No hace falta imagen editorial; las respuestas deben ser texto legible.
- Icono decorativo de pregunta: `alt=""`.
- Si se reutiliza una foto aprobada: ★ “Entrada de P.R. Barber Studio.”


## Handoff and publication checks

- Riley: voice and fluent es-US review; verify natural tú usage, SQUIRE labels and EN/ES meaning. Owner: resolve ★ facts and evidence without adding unsupported promises. Isa: use approved text in the specified order; stars and editorial instructions never become public UI.
- Shared data: resolve source-menu reconfirmation once, then update all language variants together. Standalone small services remain menu sections; eyebrows anchors are `#eyebrows` and `#cejas`. Parent/child anchor stays `#dad-and-son` in both languages for exact cross-page links.
- Only link to a P1b route after its evidence gate passes. If gallery/about/reviews/service detail is held, suppress its navigation/card links or use an already published relevant menu section; never ship broken links. Do not publish empty review or team modules.
- Metadata uses plain text; counts below include spaces and punctuation, not Markdown formatting. Breadcrumb current items are text, ancestors are links to the matching-language home/services page. Home may omit visible breadcrumbs.
- Technical handoff follows the existing plan: reciprocal language equivalents, visible copy matching any future markup, HairSalon entity, no self-serving rating markup, no fake locations. No production or account changes made in this copy task.

### Metadata validation inventory

| URL | Title chars (max 60) | Meta chars (max 155) |
|---|---:|---:|
| `/` | 41 | 122 |
| `/es/` | 43 | 134 |
| `/services/` | 53 | 119 |
| `/es/servicios/` | 46 | 118 |
| `/services/haircuts/` | 45 | 124 |
| `/es/servicios/cortes/` | 49 | 138 |
| `/services/fades/` | 40 | 122 |
| `/es/servicios/degradados/` | 45 | 125 |
| `/services/haircut-beard/` | 46 | 131 |
| `/es/servicios/corte-y-barba/` | 44 | 132 |
| `/services/kids-haircuts/` | 44 | 129 |
| `/es/servicios/cortes-para-ninos/` | 48 | 136 |
| `/book/` | 42 | 134 |
| `/es/reservar/` | 36 | 139 |
| `/visit/` | 48 | 130 |
| `/es/visitanos/` | 49 | 131 |
| `/about/` | 39 | 124 |
| `/es/nosotros/` | 43 | 123 |
| `/gallery/` | 36 | 128 |
| `/es/galeria/` | 38 | 126 |
| `/reviews/` | 37 | 134 |
| `/es/opiniones/` | 42 | 133 |
| `/faq/` | 35 | 139 |
| `/es/preguntas-frecuentes/` | 41 | 126 |
