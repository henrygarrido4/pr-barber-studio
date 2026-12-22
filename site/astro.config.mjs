// @ts-check
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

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

// ★ SITE_URL: the canonical domain is not decided. Override at build time: SITE_URL=https://www.<domain> npm run build
export default defineConfig({
  site: process.env.SITE_URL || 'https://pr-barber-studio.example',
  output: 'static',
  devToolbar: { enabled: false },
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  image: { responsiveStyles: false },
  compressHTML: true,
  integrations: [pruneUnreferencedImages()],
});
