// @ts-check
import { defineConfig } from 'astro/config';

// ★ SITE_URL: the canonical domain is not decided. Override at build time: SITE_URL=https://www.<domain> npm run build
export default defineConfig({
  site: process.env.SITE_URL || 'https://pr-barber-studio.example',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  image: { responsiveStyles: false },
  compressHTML: true,
});
