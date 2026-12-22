// Behavior check on the built site, preview or production (run after `npm run build`). Exit 1 on any failure.
// - Mobile menu: opens, focus moves in and stays trapped, Esc closes, focus returns to the button.
// - Keyboard focus is visible (skip link, links).
// - Sticky bar: shown only while the hero Book button is scrolled away (hidden and out of the tab order again
//   on the way back); on /book/ it offers no Book button.
// - CTA events: Book (sticky + hero), Directions, and Call only where the phone may show. The Call link is
//   gated: preview shows the ★ phone, production only once business.phone is verified in src/config/site.ts.
// - The fades style strip scrolls with the keyboard on phones and is no tab stop on desktop.
// - Menu facts in price lists and service cards: each has a ★ in preview, and production shows none that are unverified.
// - Booking links open the shop's SQUIRE page, and no label promises Johnny while his profile link is unconfirmed.
// - Gallery lightbox: beard and design photos book without naming a service, and the event says the same.
// Navigation is blocked during the test (outbound links are covered by scripts/outbound-check.mjs).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";
import { serve } from "./serve.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const preview = fs
  .readFileSync(path.join(here, "../dist/index.html"), "utf8")
  .includes('data-placeholder="pending"');
const siteTs = fs.readFileSync(
  path.join(here, "../src/config/site.ts"),
  "utf8",
);
const phoneVerified = /e164:\s*\{[^}]*verified:\s*true/.test(siteTs);
const callExpected = preview || phoneVerified;

const failures = [];
const expect = (ok, msg) => {
  if (!ok) failures.push(msg);
};
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const PORT = Number(process.env.PORT || 4796);
const server = await serve(PORT);
const b = await puppeteer.launch({
  executablePath:
    process.env.CHROME_PATH ||
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
  args: process.env.CI ? ["--no-sandbox"] : [],
});
const open = async (
  p,
  vp = { width: 390, height: 844, isMobile: true, hasTouch: true },
) => {
  const pg = await b.newPage();
  await pg.setViewport(vp);
  const errors = [];
  pg.on("pageerror", (e) => errors.push(e.message));
  await pg.evaluateOnNewDocument(() =>
    addEventListener("click", (e) => e.preventDefault(), true),
  ); // stay on the page
  await pg.goto(`http://localhost:${PORT}${p}`, { waitUntil: "networkidle0" });
  return { pg, errors };
};
const focusVisible = (pg) =>
  pg.evaluate(() => {
    const el = document.activeElement;
    if (!el || el === document.body) return false;
    const cs = getComputedStyle(el);
    return (
      (cs.outlineStyle !== "none" && parseFloat(cs.outlineWidth) > 0) ||
      cs.boxShadow !== "none"
    );
  });

// 1. Service page on a phone (ES): menu, focus, sticky bar, CTA events, fades strip
{
  const P = "/es/servicios/degradados/";
  const { pg, errors } = await open(P);
  await pg.keyboard.press("Tab");
  expect(
    await pg.evaluate(() => document.activeElement?.classList.contains("skip")),
    `${P}: first Tab does not reach the skip link`,
  );
  expect(await focusVisible(pg), `${P}: skip link focus is not visible`);

  expect(
    !(await pg.$eval("[data-sticky]", (e) => e.classList.contains("show"))),
    `${P}: sticky bar visible before scrolling`,
  );
  await pg.evaluate(() => scrollTo(0, 1500));
  await wait(400);
  expect(
    await pg.$eval("[data-sticky]", (e) => e.classList.contains("show")),
    `${P}: sticky bar not shown after scrolling past the hero`,
  );
  expect(
    !(await pg.$eval("[data-sticky]", (e) => e.inert)),
    `${P}: sticky bar shown but not usable (inert)`,
  );
  await pg.evaluate(() => scrollTo(0, 0));
  await wait(200);
  expect(
    await pg.$eval(
      "[data-sticky]",
      (e) => !e.classList.contains("show") && e.inert,
    ),
    `${P}: sticky bar still shown or focusable back over the hero Book button`,
  );

  await pg.click("[data-menu-open]");
  await wait(350);
  expect(
    (await pg.$eval("[data-menu-open]", (e) =>
      e.getAttribute("aria-expanded"),
    )) === "true",
    `${P}: menu button not expanded`,
  );
  expect(
    await pg.evaluate(() => !!document.activeElement?.closest("#menu-sheet")),
    `${P}: focus did not move into the menu`,
  );
  await pg.keyboard.down("Shift");
  await pg.keyboard.press("Tab");
  await pg.keyboard.up("Shift"); // from the first item, wraps to the last
  expect(
    await pg.evaluate(() => !!document.activeElement?.closest("#menu-sheet")),
    `${P}: Shift+Tab escaped the menu (no focus trap)`,
  );
  expect(await focusVisible(pg), `${P}: focus inside the menu is not visible`);
  await pg.keyboard.press("Escape");
  await wait(350);
  expect(
    (await pg.$eval("[data-menu-open]", (e) =>
      e.getAttribute("aria-expanded"),
    )) === "false",
    `${P}: Esc did not close the menu`,
  );
  expect(
    await pg.evaluate(() =>
      document.activeElement?.hasAttribute("data-menu-open"),
    ),
    `${P}: focus did not return to the menu button`,
  );

  await pg.evaluate(() => scrollTo(0, 1500));
  await wait(400);
  expect(
    await pg.$eval("[data-sticky]", (e) => e.classList.contains("show")),
    `${P}: sticky bar not shown again on the second scroll down`,
  );

  const tel = await pg.$$eval('a[href^="tel:"]', (as) => as.length);
  expect(
    callExpected ? tel > 0 : tel === 0,
    `${P}: ${tel} Call link(s); expected ${callExpected ? "some" : "none (phone not verified)"}`,
  );
  const sel = [
    "[data-sticky] .btn-book",
    '[data-sticky] [data-event="directions_click"]',
    ...(callExpected ? ['[data-sticky] [data-event="click_to_call"]'] : []),
    "#hero-book",
  ];
  for (const s of sel) {
    if (!(await pg.$(s))) {
      failures.push(`${P}: missing ${s}`);
      continue;
    }
    await pg.$eval(s, (e) => e.click());
  }
  const dl = await pg.evaluate(() =>
    (window.dataLayer || []).filter((e) => e && e.event),
  );
  const want = [
    ["squire_booking_click", "sticky"],
    ["directions_click", "sticky"],
    ...(callExpected ? [["click_to_call", "sticky"]] : []),
    ["squire_booking_click", "hero"],
  ];
  expect(
    dl.length === want.length &&
      want.every(
        ([n, loc], i) =>
          dl[i].event === n &&
          dl[i].cta_location === loc &&
          dl[i].language === "es" &&
          dl[i].page_path === P,
      ),
    `${P}: events ${JSON.stringify(dl.map((e) => [e.event, e.cta_location]))}, expected ${JSON.stringify(want)}`,
  );
  expect(
    dl
      .filter((e) => e.event === "squire_booking_click")
      .every((e) => e.destination_host === "getsquire.com" && e.service_id),
    `${P}: booking params`,
  );
  expect(
    !dl.some((e) => e.event === "click_to_call") || callExpected,
    `${P}: call event without a visible phone`,
  );

  // Fades style strip: a focusable region that arrow keys scroll
  const strip = ".fades-styles";
  if (await pg.$(strip)) {
    expect(
      await pg.$eval(
        strip,
        (e) =>
          e.getAttribute("tabindex") === "0" &&
          e.getAttribute("role") === "region" &&
          !!e.getAttribute("aria-label"),
      ),
      `${P}: fades strip is not a labelled, focusable region`,
    );
    await pg.focus(strip);
    expect(await focusVisible(pg), `${P}: fades strip focus is not visible`);
    const x0 = await pg.$eval(strip, (e) => e.scrollLeft);
    await pg.keyboard.press("ArrowRight");
    await wait(400);
    expect(
      (await pg.$eval(strip, (e) => e.scrollLeft)) > x0,
      `${P}: ArrowRight does not scroll the fades strip`,
    );
  } else failures.push(`${P}: fades strip not rendered`);
  expect(
    (await pg.$eval("a.lang", (e) => e.getAttribute("href"))) ===
      "/services/fades/",
    `${P}: language switch target`,
  );
  expect(!errors.length, `${P}: page errors ${errors.join(" | ")}`);
  await pg.close();
}

// 2. Same strip on desktop (3-up grid, nothing to scroll): no empty tab stop
{
  const { pg } = await open("/services/fades/", { width: 1440, height: 900 });
  expect(
    await pg.$eval(".fades-styles", (e) => !e.hasAttribute("tabindex")),
    "/services/fades/ @1440: fades strip is a tab stop with nothing to scroll",
  );
  await pg.close();
}

// 3. Booking page: the sticky bar is Call (when allowed) + Directions, never a second Book button
{
  const P = "/book/";
  const { pg, errors } = await open(P);
  await pg.evaluate(() => scrollTo(0, 1500));
  await wait(400);
  expect(
    !(await pg.$("[data-sticky] .btn-book")),
    `${P}: sticky bar has a Book button`,
  );
  expect(
    !!(await pg.$('[data-sticky] [data-event="directions_click"]')),
    `${P}: sticky bar has no Directions`,
  );
  expect(
    !!(await pg.$('[data-sticky] [data-event="click_to_call"]')) ===
      callExpected,
    `${P}: sticky Call link ${callExpected ? "missing" : "present while the phone is unverified"}`,
  );
  expect(!errors.length, `${P}: page errors ${errors.join(" | ")}`);
  await pg.close();
}

// 4. Menu facts and booking links, both languages
const servicesTs = fs.readFileSync(
  path.join(here, "../src/data/services.ts"),
  "utf8",
);
const unverified = [
  ...servicesTs.matchAll(/id: '([a-z_]+)'[^\n]*verified: false/g),
].map((m) => m[1]);
const shopUrl = siteTs.match(/shop:\s*\{\s*value:\s*'([^']+)'/)[1];
const johnnyVerified = /johnny:\s*\{[^}]*verified:\s*true/.test(siteTs);
await Promise.all(
  [
    "/",
    "/services/",
    "/services/haircuts/",
    "/services/fades/",
    "/services/haircut-beard/",
    "/book/",
    "/about/",
    "/es/",
    "/es/servicios/",
    "/es/servicios/cortes/",
    "/es/servicios/degradados/",
    "/es/servicios/corte-y-barba/",
    "/es/reservar/",
    "/es/nosotros/",
  ].map(async (P) => {
    const { pg, errors } = await open(P);
    const facts = await pg.evaluate(() =>
      [...document.querySelectorAll(".plist tbody tr, .card:has(.card-foot)")].flatMap(
        (row) => {
          const id = row.querySelector("[data-service-id]")?.dataset.serviceId;
          const sel =
            ".p-price, td.sr-only, .p-meta, .chip-inline, .price-row, .chip-towel, .chip-tag:not(.here), .stars-list li";
          return [...row.querySelectorAll(sel)]
            .filter((e) => e.textContent.trim())
            .map((e) => ({
              id,
              text: e.textContent.trim(),
              star: !!e.querySelector(".star-mark"),
            }));
        },
      ),
    );
    for (const f of facts.filter((f) => unverified.includes(f.id)))
      expect(
        preview && f.star,
        `${P}: unverified ${f.id} "${f.text}" ${preview ? "has no ★" : "shown in production"}`,
      );
    const books = await pg.$$eval('[data-event="squire_booking_click"]', (as) =>
      as.map((a) => [a.href, a.textContent.trim()]),
    );
    // Skipped once site.ts has per-service SQUIRE links
    if (!/^\s+(hair_cut|haircut_\w+|kids_cutz|\w+_only|eyebrows): '.+'/m.test(siteTs))
      for (const [href, text] of books)
        if (!johnnyVerified || !text.includes("Johnny"))
          expect(href === shopUrl, `${P}: "${text}" opens ${href}, not the shop page`);
    if (!johnnyVerified)
      expect(
        !books.some(([, text]) => text.includes("Johnny")),
        `${P}: a Book label promises Johnny without a confirmed profile link`,
      );
    expect(!errors.length, `${P}: page errors ${errors.join(" | ")}`);
    await pg.close();
  }),
);

// 5. Gallery lightbox: the Book button follows the open photo
for (const P of ["/gallery/", "/es/galeria/"]) {
  const { pg, errors } = await open(P);
  const tiles = await pg.$$eval("[data-lightbox]", (as) =>
    as.map((a) => a.closest("figure").dataset.tags.split(" ")),
  );
  // beard, then a plain haircut, then a design: each must replace the one before it
  const picks = [
    tiles.findIndex((t) => t.includes("beard")),
    tiles.findIndex((t) => t.length === 1 && t[0] === "fades"),
    tiles.findIndex((t) => t.includes("designs")),
  ].filter((i) => i >= 0);
  expect(!tiles.length || picks.length > 1, `${P}: no beard and haircut photos to test`);
  for (const i of picks) {
    const want = tiles[i].some((t) => t === "beard" || t === "designs")
      ? "general"
      : "hair_cut";
    const r = await pg.evaluate((n) => {
      document.querySelectorAll("[data-lightbox]")[n].click();
      const a = document.querySelector("[data-lb-book]");
      window.dataLayer.length = 0;
      a.click();
      const ev = window.dataLayer.filter((e) => e && e.event);
      const out = { id: a.dataset.serviceId, href: a.href, label: a.textContent, ev };
      document.querySelector("[data-lightbox-dialog]").close();
      return out;
    }, i);
    expect(
      r.id === want &&
        r.href === shopUrl &&
        r.ev.length === 1 &&
        r.ev[0].service_id === want,
      `${P}: lightbox photo ${i} (${tiles[i]}) books ${JSON.stringify(r)}, expected ${want}`,
    );
    expect(
      want !== "general" || !/line up|perfilado|hair cut|kids/i.test(r.label),
      `${P}: lightbox photo ${i} (${tiles[i]}) names a service: ${r.label}`,
    );
  }
  expect(!errors.length, `${P}: page errors ${errors.join(" | ")}`);
  await pg.close();
}

await b.close();
server.close();
console.log(
  `Behavior check (${preview ? "preview" : "production"} build; Call links ${callExpected ? "expected" : "gated off"})`,
);
if (failures.length) {
  console.error(`${failures.length} problem(s):\n- ${failures.join("\n- ")}`);
  process.exit(1);
}
console.log("Behavior checks passed.");
