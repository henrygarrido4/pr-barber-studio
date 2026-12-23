// Post-build checks over dist/ (no dependencies). Run: npm run build && npm run check
// Fails (exit 1) on: missing pages, ≠1 <h1>, wrong <html lang>, canonical not self, non-reciprocal
// hreflang, broken internal links/anchors, invalid JSON-LD, Review/AggregateRating schema,
// own JS > 60 KB gzip, more than 2 font files, any iframe except the lazy Google Maps embed (MapEmbed.astro),
// a page without a sized og:image + alt, tag scripts in markup, and analytics config in a build that may not load tags.
import { checkSearchMetadata } from './check-seo.mjs';
import { defaultOrigin, pageCacheSeconds } from '../src/config/origin.mjs';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
const SITE = (process.env.SITE_URL || defaultOrigin).replace(/\/$/, '');
const expected = {
  '/': '/es/', '/services/': '/es/servicios/', '/services/haircuts/': '/es/servicios/cortes/',
  '/services/fades/': '/es/servicios/degradados/', '/services/haircut-beard/': '/es/servicios/corte-y-barba/',
  '/services/kids-haircuts/': '/es/servicios/cortes-para-ninos/', '/book/': '/es/reservar/', '/visit/': '/es/visitanos/',
  '/about/': '/es/nosotros/', '/gallery/': '/es/galeria/', '/reviews/': '/es/opiniones/', '/faq/': '/es/preguntas-frecuentes/',
  '/privacy/': '/es/privacidad/',
};
const errors = [];
const warn = [];
const fileFor = (p) => path.join(dist, p, 'index.html');
const read = (p) => fs.readFileSync(fileFor(p), 'utf8');
const attr = (html, re) => [...html.matchAll(re)].map((m) => m[1]);

const pages = Object.entries(expected).flatMap(([en, es]) => [[en, 'en-US', en, es], [es, 'es-US', en, es]]);
const siteTs = fs.readFileSync(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../src/config/site.ts'), 'utf8');
const reviewsOpen = /reviews:\s*true/.test(siteTs);
const home = read('/');
const isPreview = home.includes('data-placeholder="pending"');
const noindex = home.includes('name="robots" content="noindex');
const mode = process.env.PREVIEW_MODE;
if (mode !== undefined && (isPreview !== (mode !== 'false' && mode !== 'customer') || noindex !== (mode !== 'false'))) {
  errors.push('build mode does not match PREVIEW_MODE');
}
if (isPreview && !noindex) errors.push('owner preview must not be indexed');
const headers = fs.readFileSync(path.join(dist, '_headers'), 'utf8');
const previewHeader = /^\/\*\s*\n\s*X-Robots-Tag: noindex, nofollow, noimageindex$/mi.test(headers);
if (noindex ? !previewHeader : /^\s*X-Robots-Tag:.*noindex/im.test(headers)) {
  errors.push('response headers disagree with the indexing mode');
}
if (process.env.CONTEXT === 'production' && (noindex || SITE !== defaultOrigin)) {
  errors.push('Netlify production needs the approved origin and an indexable home page');
}
const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
const verification = home.match(/<meta name="google-site-verification" content="[^"]+"[^>]*>/g) ?? [];
if (verification.length !== (noindex ? 0 : 1)) errors.push('Check Search Console verification on the production homepage');
const entries = attr(sitemap, /<url>([\s\S]*?)<\/url>/g);
const locs = attr(sitemap, /<loc>([^<]+)<\/loc>/g);
const indexable = new Set();
const ids = new Map();
const titles = new Set();
const descriptions = new Set();

function checkAlternates(markup, en, es, label, published) {
  const links = [...markup.matchAll(/<(?:xhtml:)?link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)];
  const alts = Object.fromEntries(links.map((m) => [m[1], m[2]]));
  const validPair = links.length === 3 && alts['en-US'] === SITE + en && alts['es-US'] === SITE + es && alts['x-default'] === SITE + en;
  if (published ? !validPair : links.length > 0) {
    errors.push(`${label}: hreflang set wrong ${JSON.stringify(alts)}`);
  }
}

for (const [p] of pages) {
  if (!fs.existsSync(fileFor(p))) { errors.push(`missing page ${p}`); continue; }
  ids.set(p, new Set(attr(read(p), /\sid="([^"]+)"/g)));
}

for (const [p, lang, en, es] of pages) {
  if (!headers.includes(`\n${p}\n  Cache-Control: public, max-age=${pageCacheSeconds}, must-revalidate\n`)) {
    errors.push(`${p}: missing the short HTML cache window used for navigation prefetch`);
  }
  if (!fs.existsSync(fileFor(p))) continue;
  const html = read(p);
  const images = html.match(/<img\b[^>]*>/g) ?? [];
  const priority = (tag) => tag.includes('fetchpriority="high"');
  if (!images[0]?.includes('loading="eager"') || !priority(images[0]) || images.slice(1).some(priority)) {
    errors.push(`${p}: only the opening image should load eagerly with high priority`);
  }
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) errors.push(`${p}: ${h1} <h1>`);
  if (!html.includes(`<html lang="${lang}"`)) errors.push(`${p}: html lang is not ${lang}`);
  const canonical = SITE + p;
  const canonicals = attr(html, /<link rel="canonical" href="([^"]+)"/g);
  if (canonicals.length !== 1 || canonicals[0] !== canonical) errors.push(`${p}: expected one self-canonical`);
  const published = isPreview || en !== '/reviews/' || reviewsOpen;
  if (!isPreview && /data-placeholder=|class="preview-banner/.test(html)) errors.push(`${p}: owner notes in customer content`);
  const shouldIndex = published && !noindex;
  const robots = attr(html, /<meta name="robots" content="([^"]+)"/g);
  if (robots.length !== 1 || robots[0] !== (shouldIndex ? 'index, follow' : 'noindex, nofollow, noimageindex')) errors.push(`${p}: wrong robots directive`);
  checkAlternates(html, en, es, p, published);
  if (shouldIndex) {
    indexable.add(canonical);
    const entry = entries.find((e) => e.includes(`<loc>${canonical}</loc>`));
    if (!entry) errors.push(`${p}: absent from sitemap`);
    else checkAlternates(entry, en, es, `sitemap ${p}`, true);
  }
  const sw = attr(html, /<a class="lang" href="([^"]+)"/g)[0];
  if (sw !== (p === en ? es : en)) errors.push(`${p}: language switch → ${sw}`);
  const footer = html.match(/<footer\b[^>]*>(.*?)<\/footer>/s)?.[1] ?? '';
  const privacyPath = p === en ? '/privacy/' : expected['/privacy/'];
  if (!footer.includes(`href="${privacyPath}"`) || !footer.includes('data-cookie-settings')) {
    errors.push(`${p}: footer missing privacy notice or cookie settings`);
  }
  for (const tag of html.match(/<iframe[^>]*>/gi) || []) {
    if (!/src="https:\/\/www\.google\.com\/maps\?[^"]*output=embed"/.test(tag) || !/loading="lazy"/.test(tag)) errors.push(`${p}: iframe other than the lazy Maps embed`);
  }
  if (!/id="hero-book"/.test(html)) errors.push(`${p}: no #hero-book above-the-fold Book button`);
  checkSearchMetadata({ html, p, lang, en, published, site: SITE, dist, ids, titles, descriptions, errors });
  // Internal links + anchors
  for (const href of attr(html, /<a [^>]*href="([^"]+)"/g)) {
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    const [pathPart, hash] = href.split('#');
    const target = pathPart || p;
    if (!fs.existsSync(fileFor(target)) && !fs.existsSync(path.join(dist, target))) { errors.push(`${p}: broken link ${href}`); continue; }
    if (hash && ids.has(target) && !ids.get(target).has(hash)) errors.push(`${p}: missing anchor ${href}`);
  }
  // Analytics hooks
  const sticky = html.match(/<nav class="sticky[\s\S]*?<\/nav>/)?.[0] || '';
  // The phone only renders once it is owner-verified; require the call event whenever a tel: link exists on the page.
  const phoneShown = /href="tel:/.test(html);
  if ((phoneShown && !/data-event="click_to_call"/.test(sticky)) || !/data-event="directions_click"/.test(sticky)) errors.push(`${p}: sticky bar missing call/directions events`);
  if (!['/book/', '/es/reservar/'].includes(p) && !/data-cta-location="sticky"/.test(sticky)) errors.push(`${p}: sticky Book missing cta_location=sticky`);
  const books = (html.match(/data-event="squire_booking_click"/g) || []).length;
  if (!books) errors.push(`${p}: no squire_booking_click links`);
  // Third-party tags load only through the analytics loader (src/scripts/analytics.ts), never as markup.
  if (/<script[^>]+src="https:\/\/(www\.googletagmanager\.com|www\.clarity\.ms|connect\.facebook\.net)/.test(html)) errors.push(`${p}: tag script in markup (use the analytics loader)`);
}

// Analytics: the config that turns tags on ships only in production with gates.analyticsNotice open.
{
  const siteTsText = fs.readFileSync(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../src/config/site.ts'), 'utf8');
  const noticeOpen = /analyticsNotice:\s*true/.test(siteTsText);
  const previewBuild = noindex;
  const withConfig = pages.filter(([p]) => fs.existsSync(fileFor(p)) && read(p).includes('id="analytics-config"')).map(([p]) => p);
  if (withConfig.length && (previewBuild || !noticeOpen)) errors.push(`analytics config shipped in a ${previewBuild ? 'preview' : 'production'} build with the notice gate ${noticeOpen ? 'open' : 'closed'}: ${withConfig.slice(0, 3).join(', ')}…`);
  const ids = ['PUBLIC_GTM_ID', 'PUBLIC_GA4_ID', 'PUBLIC_CLARITY_ID'].filter((k) => process.env[k]);
  if (!previewBuild && ids.length && !noticeOpen) warn.push(`${ids.join(', ')} set, but gates.analyticsNotice is false: no tags ship`);
  if (!previewBuild && noticeOpen && (process.env.PUBLIC_GTM_ID || process.env.PUBLIC_GA4_ID) && withConfig.length !== pages.length) {
    errors.push('Analytics ID supplied but tracking configuration is missing on one or more pages');
  }
  for (const p of withConfig) {
    if (!read(p).includes('id="cookie-banner"') || !read(p).includes('id="cookie-dialog"')) errors.push(p + ': missing cookie choices');
  }
  if (withConfig.length) {
    const cfg = JSON.parse(read('/').match(/id="analytics-config">([^<]*)</)?.[1] || 'null');
    if (!cfg?.hosts?.length || cfg.hosts.some((h) => h.endsWith('.example'))) errors.push('analytics config has no real production hostname (set SITE_URL)');
  }
  console.log(`Analytics tags: ${withConfig.length ? `configured on ${withConfig.length} pages` : 'off in this build'}`);
}

// Budgets
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const files = walk(dist);
const js = files.filter((f) => f.endsWith('.js'));
// External bundles + the largest inline module script on any page (Astro inlines small scripts)
const inlineMax = Math.max(0, ...pages.filter(([p]) => fs.existsSync(fileFor(p))).flatMap(([p]) => attr(read(p), /<script type="module">([\s\S]*?)<\/script>/g).map((b) => zlib.gzipSync(b).length)));
const jsGzip = js.reduce((n, f) => n + zlib.gzipSync(fs.readFileSync(f)).length, 0) + inlineMax;
const fonts = files.filter((f) => /\.(woff2?|ttf|otf)$/.test(f));
if (jsGzip > 60 * 1024) errors.push(`own JS ${jsGzip} B gzip > 60 KB`);
if (fonts.length > 2) errors.push(`${fonts.length} font files (budget 2)`);

// Preview and held pages must never be advertised as indexable URLs.
if (locs.length !== indexable.size || entries.length !== locs.length || locs.some((loc) => !indexable.has(loc))) errors.push('sitemap: unexpected or duplicate URLs');
const robotsTxt = fs.readFileSync(path.join(dist, 'robots.txt'), 'utf8').replace(/^#.*$/gm, '').trim().replace(/\s*\n\s*/g, '\n');
const directives = noindex ? 'User-agent: *\nDisallow: /' : `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml`;
if (robotsTxt !== directives) errors.push('robots.txt does not match the build mode or sitemap');
if (!noindex && SITE.endsWith('.example')) warn.push('Local production test uses a reserved domain. Set SITE_URL before launch.');
const notFound = fs.readFileSync(path.join(dist, '404.html'), 'utf8');
if (notFound.includes('id="analytics-config"')) errors.push('404 pages must not track arbitrary visitor URLs');
if (!notFound.includes('name="robots" content="noindex') || /rel="(?:canonical|alternate)"|property="og:url"/.test(notFound)) errors.push('404: must be noindex without a canonical, hreflang or og:url');

console.log(`Pages checked: ${pages.length} · sitemap URLs: ${locs.length} · own JS: ${(jsGzip / 1024).toFixed(1)} KB gzip (${js.length} file) · fonts: ${fonts.length} (${fonts.map((f) => path.basename(f)).join(', ')})`);
// AI atmosphere outputs (image-plan §3/§5): decorative, ≤80 KB each, never preloaded.
const astroDir = path.join(dist, '_astro');
const aiOut = fs.existsSync(astroDir) ? fs.readdirSync(astroDir).filter((f) => /^ai-(?!founder)/.test(f)) : [];
for (const f of aiOut) { const kb = fs.statSync(path.join(astroDir, f)).size / 1024; if (kb > 80) errors.push(`${f}: ${kb.toFixed(0)} KB > 80 KB atmosphere budget`); }
for (const [p] of pages) { if (/<link[^>]+preload[^>]+_astro\/ai-/.test(read(p))) errors.push(`${p}: preloads an AI atmosphere image`); }
// Minors' photos (gates.minorPhotoConsent): preview builds show them for board review; a production build
// (PREVIEW_MODE=false) must not ship any of their files while the gate is closed. Add every new kids file here.
const MINOR_FILES = ['kids-low-taper-slick-back', 'kids-fade-zigzag-design', 'lightning-bolt-design-low-fade'];
const minorRe = new RegExp(`^(${MINOR_FILES.join('|')})\\.`);
const minorFiles = fs.existsSync(astroDir) ? fs.readdirSync(astroDir).filter((f) => minorRe.test(f)) : [];
const minorConsent = /minorPhotoConsent:\s*true/.test(siteTs);
if (!isPreview && !minorConsent && minorFiles.length) errors.push(`production dist contains minors' photo files (gates.minorPhotoConsent is false): ${minorFiles.join(', ')}`);
if (!isPreview && !minorConsent) for (const [p] of pages) { if (MINOR_FILES.some((n) => read(p).includes(`/_astro/${n}.`))) errors.push(`${p}: references a minor's photo in production`); }
// Adult client photos (gates.adultPhotoConsent): every non-minor file in src/assets/work/ is a client photo,
// so a production build must not ship or reference any of them while the gate is closed.
const workDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../src/assets/work');
const ADULT_FILES = fs.readdirSync(workDir).map((f) => f.replace(/\.[^.]+$/, '')).filter((n) => !MINOR_FILES.includes(n));
const adultRe = new RegExp(`^(${ADULT_FILES.join('|')})\\.`);
const adultFiles = fs.existsSync(astroDir) ? fs.readdirSync(astroDir).filter((f) => adultRe.test(f)) : [];
const adultConsent = /adultPhotoConsent:\s*true/.test(siteTs);
if (!isPreview && !adultConsent && adultFiles.length) errors.push(`production dist contains client photo files (gates.adultPhotoConsent is false): ${adultFiles.join(', ')}`);
if (!isPreview && !adultConsent) for (const [p] of pages) { if (ADULT_FILES.some((n) => read(p).includes(`/_astro/${n}.`))) errors.push(`${p}: references an unconsented client photo in production`); }
// Client photos whose own consent is still ★ (`consentPending` in src/data/photos.ts): preview only, whatever the gates
// say. Add every new client photo here until its consent is recorded; remove it in the change that drops the flag.
const PENDING_FILES = [];
const pendingRe = new RegExp(`^(${PENDING_FILES.join('|')})\\.`);
const pendingFiles = PENDING_FILES.length && fs.existsSync(astroDir) ? fs.readdirSync(astroDir).filter((f) => pendingRe.test(f)) : [];
if (!isPreview && pendingFiles.length) errors.push(`production dist contains photo files still waiting for client consent: ${pendingFiles.join(', ')}`);
if (!isPreview) for (const [p] of pages) { if (PENDING_FILES.some((n) => read(p).includes(`/_astro/${n}.`))) errors.push(`${p}: references a photo still waiting for client consent in production`); }
if (isPreview && !minorFiles.some((f) => f.startsWith(MINOR_FILES[0] + '.'))) errors.push('preview build is missing the Google Business Profile kids photo (H-2/KD-3)');
console.log(`AI atmosphere outputs: ${aiOut.length} (max ${aiOut.length ? Math.max(...aiOut.map((f) => fs.statSync(path.join(astroDir, f)).size / 1024)).toFixed(0) : 0} KB) · minors' photo files in dist: ${minorFiles.length} · client photo files: ${adultFiles.length} · consent-pending photo files: ${pendingFiles.length} (${isPreview ? 'preview build' : 'production build'})`);
warn.forEach((w) => console.log('warn:', w));
if (errors.length) { console.error(`\n${errors.length} problem(s):\n- ` + errors.join('\n- ')); process.exit(1); }
console.log('All checks passed.');
