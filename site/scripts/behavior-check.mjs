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
// - Menu: widening to desktop while it is open unlocks scrolling, and a quick close + reopen stays open.
// - Rotating a phone keeps the sticky bar on screen and usable; an on-screen keyboard hides it from Tab too.
// - Gallery at 360x640: tabbing either way keeps each focused link clear of the filter chips and sticky bar.
// - Gallery filters persist in both language links. The lightbox's booking label follows the current photo.
// - The home hours shortcut matches the highlighted shop-local day or holiday.
// - The homepage photo controls scroll one photo at a time and announce the range in view.
// - The mobile menu prepares internal destinations. Following a link and pressing Back restores an unlocked page.
// Only the history check allows navigation. Outbound links are covered by scripts/outbound-check.mjs.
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
const launch = () =>
  puppeteer.launch({
    executablePath:
      process.env.CHROME_PATH ||
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    headless: true,
    args: process.env.CI ? ["--no-sandbox"] : [],
  });
const b = await launch();
const open = async (
  p,
  vp = { width: 390, height: 844, isMobile: true, hasTouch: true },
  { browser = b, reducedMotion = false } = {},
) => {
  const pg = await browser.newPage();
  await pg.setViewport(vp);
  if (reducedMotion)
    await pg.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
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

for (const [route, width, first, second] of [
  ["/", 1440, "1–4", "2–5"],
  ["/es/", 390, "1", "2"],
]) {
  const { pg, errors } = await open(route, { width, height: 844 }, { reducedMotion: true });
  const count = "[data-strip-count]";
  const items = await pg.$$eval("[data-strip] .work", (photos) => photos.length);
  if (items > (width === 1440 ? 4 : 1)) {
    const range = () => pg.$eval(count, (el) => el.textContent);
    expect(await range() === first, `${route}: wrong initial photo range`);
    await pg.focus("[data-strip-next]");
    await pg.keyboard.press("Enter");
    await wait(220);
    expect(await range() === second, `${route}: next photo range did not update`);
    await pg.click("[data-strip-prev]");
    await wait(220);
    expect(await range() === first, `${route}: previous photo did not return to the start`);
  } else {
    expect(!await pg.$("[data-strip-controls]:not([hidden])"), `${route}: controls without overflow`);
  }
  expect(!errors.length, `${route}: page errors ${errors.join(" | ")}`);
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
    if (P === "/" || P === "/es/") {
      const hoursMatch = await pg.evaluate(() => {
        const shortcut = document.querySelector("[data-today-hours]");
        if (!shortcut) return true;
        const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Chicago" }).format();
        const weekday = new Date(today).toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" }).toLowerCase();
        const table = document.querySelector("#visit .hours");
        const row = table?.querySelector(`[data-day="${today}"]`) ?? table?.querySelector(`[data-day="${weekday}"]`);
        return row?.getAttribute("aria-current") === "date" &&
          row.querySelector("[data-hours-value]").textContent === shortcut.textContent;
      });
      expect(hoursMatch, `${P}: today's hours don't match the highlighted schedule`);
    }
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
      const labelMatches = a.getAttribute("aria-label") === document.querySelectorAll("[data-lightbox]")[n].dataset.bookLabel;
      const out = { id: a.dataset.serviceId, href: a.href, label: a.textContent, labelMatches, ev };
      document.querySelector("[data-lightbox-dialog]").close();
      return out;
    }, i);
    expect(
      r.labelMatches && r.id === want &&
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
  if (await pg.$('[data-filter="beard"]')) {
    const persists = await pg.evaluate(() => {
      const alternate = document.querySelector("[data-lang-switch]");
      document.querySelector('[data-filter="beard"]').click();
      const filtered = location.hash === "#beard" && alternate.hash === "#beard" &&
        !document.querySelector('[data-gallery] li:not([hidden]) [data-tags]:not([data-tags~="beard"])');
      document.querySelector('[data-filter="all"]').click();
      return filtered && !location.hash && !alternate.hash && !document.querySelector("[data-gallery] li[hidden]");
    });
    expect(persists, `${P}: gallery selection disagrees with the page or language switch URL`);
  }
  expect(!errors.length, `${P}: page errors ${errors.join(" | ")}`);
  await pg.close();
}

// 6. Menu: resize to desktop while open, and close + reopen inside the closing animation
const sheetState = (pg) =>
  pg.evaluate(() => {
    const s = document.getElementById("menu-sheet");
    const btn = document.querySelector("[data-menu-open]");
    return {
      open: s.classList.contains("open"),
      hidden: s.hidden,
      backdropHidden: document.querySelector("[data-menu-backdrop]").hidden,
      expanded: btn.getAttribute("aria-expanded"),
      locked: document.body.style.overflow === "hidden",
      focusIn: !!document.activeElement?.closest("#menu-sheet"),
      focusLost: document.activeElement === document.body,
    };
  });
const isOpen = (s) =>
  s.open && !s.hidden && !s.backdropHidden && s.expanded === "true" && s.locked && s.focusIn;
const isClosed = (s) =>
  !s.open && s.hidden && s.backdropHidden && s.expanded === "false" && !s.locked && !s.focusLost;
const menuResize = async (browser) => {
  for (const P of ["/", "/es/"]) {
    const phone = { width: 390, height: 844, isMobile: true, hasTouch: true };
    const { pg, errors } = await open(P, phone, { browser });
    const expectState = async (test, msg) => {
      const s = await sheetState(pg);
      expect(test(s), `${P}: ${msg} ${JSON.stringify(s)}`);
    };
    await pg.click("[data-menu-open]");
    await wait(350);
    await expectState(isOpen, "menu not fully open");
    await pg.setViewport({ ...phone, width: 1100 });
    await wait(400);
    await expectState(isClosed, "menu still open or page still locked after widening to 1100 px");
    await pg.setViewport(phone);
    await wait(200);
    await expectState(isClosed, "menu came back after narrowing again");
    // Fresh page: a failure above must not hide one below
    await pg.reload({ waitUntil: "networkidle0" });
    await pg.click("[data-menu-open]");
    await wait(350);
    // Timed inside the page, so a slow machine can't miss the 280 ms closing animation
    await pg.evaluate(async () => {
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      await new Promise((r) => setTimeout(r, 60));
      document.querySelector("[data-menu-open]").click();
    });
    await wait(500);
    await expectState(isOpen, "menu reopened during the closing animation did not stay open");
    await pg.keyboard.press("Escape");
    await wait(400);
    await expectState(isClosed, "menu not closed after the reopen");
    // Open and close in one task: the queued open frames must not bring the sheet back
    await pg.evaluate(() => {
      document.querySelector("[data-menu-open]").click();
      document.querySelector("[data-menu-close]").click();
    });
    await wait(400);
    await expectState(isClosed, "closing before the first frame left the menu half open");
    expect(!errors.length, `${P}: page errors ${errors.join(" | ")}`);
    await pg.close();
  }
};

// 7. Sticky bar: rotation is not a keyboard; a keyboard hides the bar and takes it out of the tab order
const stickyRotate = async (browser) => {
  for (const P of ["/", "/es/", "/services/fades/", "/es/servicios/degradados/"]) {
    const portrait = { width: 390, height: 844, isMobile: true, hasTouch: true };
    const landscape = { width: 844, height: 390, isMobile: true, hasTouch: true };
    const { pg, errors } = await open(P, portrait, { browser });
    const barState = () =>
      pg.$eval("[data-sticky]", (e) => {
        const r = e.getBoundingClientRect();
        const link = e.querySelector("a");
        link.focus({ preventScroll: true });
        const focusable = document.activeElement === link;
        if (focusable) link.blur();
        return { onScreen: r.top < innerHeight - 1 && r.bottom <= innerHeight + 1, inert: e.inert, focusable };
      });
    const usable = (s) => s.onScreen && !s.inert && s.focusable;
    const away = (s) => !s.onScreen && s.inert && !s.focusable;
    const expectBar = async (test, msg) => {
      const s = await barState();
      expect(test(s), `${P}: ${msg} ${JSON.stringify(s)}`);
    };
    await pg.evaluate(() => scrollTo({ top: 2000, behavior: "instant" }));
    await wait(400);
    await expectBar(usable, "sticky bar not usable past the hero");
    await pg.setViewport(landscape);
    await wait(500);
    await expectBar(usable, "sticky bar lost after rotating to landscape");
    await pg.setViewport(portrait);
    await wait(500);
    await expectBar(usable, "sticky bar lost after rotating back");
    // On-screen keyboard: a field has focus and the same-width viewport gets much shorter
    await pg.evaluate(() => {
      const f = document.createElement("input");
      f.id = "kb-probe";
      f.style.cssText = "position:fixed;top:0;left:0";
      document.body.append(f);
      f.focus({ preventScroll: true });
    });
    await pg.setViewport({ ...portrait, height: 500 });
    await wait(500);
    const kb = await pg.$eval("[data-sticky]", (e) => ({
      onScreen: e.getBoundingClientRect().top < innerHeight - 1,
      inert: e.inert,
    }));
    expect(!kb.onScreen && kb.inert, `${P}: sticky bar in the way of the keyboard ${JSON.stringify(kb)}`);
    await pg.setViewport(portrait);
    await pg.evaluate(() => document.getElementById("kb-probe").remove());
    await wait(500);
    await expectBar(usable, "sticky bar not back after the keyboard closed");
    await pg.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    await wait(500);
    await expectBar(away, "sticky bar still there over the hero Book button");
    // A jump can cross the whole button in a single frame on a short screen.
    await pg.setViewport(landscape);
    await wait(400);
    await pg.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: "instant" }));
    await wait(400);
    await expectBar(usable, "sticky bar missed a jump to the bottom in landscape");
    await pg.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    await wait(400);
    await expectBar(away, "sticky bar stayed over the top of the page in landscape");
    expect(!errors.length, `${P}: page errors ${errors.join(" | ")}`);
    await pg.close();
  }
};

// 8. Gallery keyboard order on a small phone: nothing covers the focused photo or caption link (+ its 3 px ring)
// (reduced motion only makes each scroll instant: it ends in the same place)
const galleryTabs = (P) => async (browser) => {
  const { pg, errors } = await open(
    P,
    { width: 360, height: 640, isMobile: true, hasTouch: true },
    { browser, reducedMotion: true },
  );
  const total = await pg.$$eval("[data-gallery] a", (as) => as.length);
  expect(total > 0, `${P}: no gallery links to tab through`);
  for (const width of [320, 360]) {
    await pg.setViewport({ width, height: 640, isMobile: true, hasTouch: true });
    expect(
      await pg.$eval("[data-filter-bar] .container", (el) => el.scrollWidth <= el.clientWidth + 1),
      `${P}: the last filter is clipped at ${width}px`,
    );
  }
  const settle = () =>
    pg.evaluate(
      () =>
        new Promise((done) => {
          let last = -1;
          let same = 0;
          const tick = () => {
            same = scrollY === last ? same + 1 : 0;
            last = scrollY;
            if (same >= 3) done();
            else requestAnimationFrame(tick);
          };
          tick();
        }),
    );
  const covered = () =>
    pg.evaluate(() => {
      const el = document.activeElement;
      const i = [...document.querySelectorAll("[data-gallery] a")].indexOf(el);
      if (i < 0) return { i };
      const r = el.getBoundingClientRect();
      const ring = el.matches("[data-lightbox]") ? 0 : 6; // photo rings are drawn inside the photo
      const top = document.querySelector("[data-filter-bar]").getBoundingClientRect().bottom;
      const bar = document.querySelector("[data-sticky]");
      const bottom = bar.classList.contains("show") ? innerHeight - bar.offsetHeight : innerHeight;
      return { i, above: Math.round(top - (r.top - ring)), below: Math.round(r.bottom + ring - bottom) };
    });
  for (const back of [false, true]) {
    // Start just outside the grid, then walk through every link
    await pg.evaluate((b) => {
      const as = [...document.querySelectorAll("[data-gallery] a")];
      (b ? as[as.length - 1] : [...document.querySelectorAll("[data-filter]")].pop()).focus();
    }, back);
    await settle();
    const seen = new Set();
    for (let n = 0; n < total; n++) {
      if (back) await pg.keyboard.down("Shift");
      await pg.keyboard.press("Tab");
      if (back) await pg.keyboard.up("Shift");
      await settle();
      const c = await covered();
      if (c.i < 0) break;
      seen.add(c.i);
      expect(
        c.above <= 0 && c.below <= 0,
        `${P} @360x640: ${back ? "Shift+Tab" : "Tab"} link ${c.i} is covered (px over top/bottom bar: ${c.above}/${c.below})`,
      );
    }
    expect(
      seen.size >= total - 1,
      `${P}: ${back ? "Shift+Tab" : "Tab"} reached ${seen.size} of ${total} gallery links`,
    );
  }
  expect(!errors.length, `${P}: page errors ${errors.join(" | ")}`);
  await pg.close();
};

// 9. Real document changes, including a possible back/forward-cache restore.
const menuHistory = async (browser) => {
  const pg = await browser.newPage();
  const origin = `http://localhost:${PORT}`;
  await pg.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await pg.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }]);
  await pg.evaluateOnNewDocument(() => {
    Object.defineProperty(navigator, "connection", { value: { effectiveType: "4g", saveData: false } });
  });
  const prepared = [];
  await pg.setRequestInterception(true);
  pg.on("request", (r) => {
    if (r.url().endsWith("/") && !r.isNavigationRequest()) prepared.push(r.url());
    return r.url().startsWith(origin + "/") || r.url().startsWith("data:") ? r.continue() : r.abort();
  });
  await pg.goto(origin + "/services/");
  const supported = await pg.evaluate(() => "CSSViewTransitionRule" in window && "navigation" in window);
  const arrived = async (path, direction) => {
    const state = await pg.evaluate(async () => {
      await new Promise(requestAnimationFrame);
      await document.activeViewTransition?.finished;
      return { path: location.pathname, direction: document.documentElement.dataset.navigation };
    });
    expect(state.path === path, `Expected ${path}, got ${state.path}`);
    if (supported) expect(state.direction === direction, `${path}: expected ${direction}, got ${state.direction}`);
  };
  await pg.tap("[data-menu-open]");
  await pg.evaluate(() => Promise.all(document.querySelector("#menu-sheet").getAnimations().map(a => a.finished)));
  const destinations = await pg.$$eval(".sheet-nav a", links => links.map(link => link.href).filter(url => url !== location.href));
  expect(prepared.includes(origin + "/gallery/"), "The menu did not prepare the gallery before the tap");
  expect(prepared.every(url => destinations.includes(url)) && new Set(prepared).size === prepared.length,
    `Unexpected or duplicate menu fetch: ${prepared.join(", ")}`);
  await Promise.all([
    pg.waitForNavigation({ waitUntil: "domcontentloaded" }),
    pg.tap('.sheet-nav a[href="/gallery/"]'),
  ]);
  await arrived("/gallery/", "forward");
  await pg.goBack({ waitUntil: "domcontentloaded" });
  await arrived("/services/", "back");
  const s = await sheetState(pg);
  expect(s.hidden && s.backdropHidden && !s.locked && s.expanded === "false", "Back left the menu open or scrolling locked");
  await Promise.all([
    pg.waitForNavigation({ waitUntil: "domcontentloaded" }),
    pg.tap("[data-lang-switch]"),
  ]);
  await arrived("/es/servicios/", "language");
  await pg.close();
};

// 6–9 are independent: run them side by side, each in its own browser so it keeps its own focus and frames
await Promise.all(
  [menuResize, stickyRotate, galleryTabs("/gallery/"), galleryTabs("/es/galeria/"), menuHistory].map(async (run) => {
    const browser = await launch();
    await run(browser);
    await browser.close();
  }),
);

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
process.exit(0); // a closed Chrome can leave its pipes open and keep Node waiting
