// @ts-check
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import { defaultOrigin, pageCacheSeconds } from './src/config/origin.mjs';

/**
 * Astro copies every imported original image into dist/_astro even when only resized
 * AVIF/WebP variants are linked. That ships unlinked full-size originals: the consent-gated
 * minors' photos (preview-only until gates.minorPhotoConsent; check-build.mjs fails if one reaches a production dist) and multi-MB AI PNGs.
 * After the build, delete any image in dist/_astro that no HTML/CSS/JS/XML file references.
 * @returns {import('astro').AstroIntegration}
 */
function pruneUnreferencedImages() {
  return {
    name: 'prune-unreferenced-images',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        /** @type {(d: string) => string[]} */
        const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
        const files = walk(root);
        const text = files.filter((f) => /\.(html|css|js|mjs|xml|txt|json|webmanifest)$/i.test(f)).map((f) => fs.readFileSync(f, 'utf8')).join('\n');
        const assets = path.join(root, '_astro');
        if (!fs.existsSync(assets)) return;
        let n = 0, bytes = 0;
        for (const f of fs.readdirSync(assets)) {
          if (!/\.(jpe?g|png|webp|avif|gif)$/i.test(f) || text.includes(f)) continue;
          bytes += fs.statSync(path.join(assets, f)).size;
          fs.rmSync(path.join(assets, f));
          n++;
        }
        logger.info(`removed ${n} unreferenced image(s) from _astro (${Math.round(bytes / 1024)} KB)`);
      },
    },
  };
}

/** @returns {import('astro').AstroIntegration} */
function pageHeaders() {
  return {
    name: 'page-headers',
    hooks: {
      'astro:build:done': ({ dir, pages }) => {
        // Give prefetch a brief reuse window. Exact paths leave hashed assets and the 404 alone.
        const headers = pages.flatMap(({ pathname }) => {
          const route = path.posix.join('/', pathname);
          return fs.existsSync(new URL(`.${route}index.html`, dir))
            ? [`${route}\n  Cache-Control: public, max-age=${pageCacheSeconds}, must-revalidate\n`] : [];
        });
        // HTML robots tags alone cannot keep individual photos out of search.
        if (process.env.PREVIEW_MODE !== 'false') headers.push('/*\n  X-Robots-Tag: noindex, nofollow, noimageindex\n');
        fs.appendFileSync(new URL('_headers', dir), '\n' + headers.join('\n'));
      },
    },
  };
}

export default defineConfig({
  site: process.env.SITE_URL || defaultOrigin,
  output: 'static',
  devToolbar: { enabled: false },
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  // Inline the small price-list stylesheet so visits from the gallery need no extra CSS round trip.
  vite: { build: { assetsInlineLimit: 5 * 1024 } },
  image: { responsiveStyles: false },
  compressHTML: true,
  integrations: [pruneUnreferencedImages(), pageHeaders()],
});
