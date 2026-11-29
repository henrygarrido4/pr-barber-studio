import type { APIRoute } from 'astro';
import { PREVIEW_MODE } from '../config/site';
import { abs } from '../data/schema';

// Preview builds block crawling entirely; production allows everything and declares the sitemap.
export const GET: APIRoute = () =>
  new Response(
    PREVIEW_MODE
      ? `# Preview build: not for indexing\nUser-agent: *\nDisallow: /\n`
      : `User-agent: *\nAllow: /\n\nSitemap: ${abs('/sitemap.xml')}\n`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
