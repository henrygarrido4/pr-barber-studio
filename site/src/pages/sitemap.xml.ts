// Sitemap of published canonical URLs only, with reciprocal xhtml:link hreflang alternates.
import type { APIRoute } from 'astro';
import { routes, isPublished, type RouteKey } from '../data/routes';
import { PREVIEW_MODE } from '../config/site';
import { abs, alternates } from '../data/schema';

export const GET: APIRoute = () => {
  // Build time is not a content change date. Omit lastmod until we have real per-page dates.
  const urls = PREVIEW_MODE ? [] : (Object.keys(routes) as RouteKey[]).filter(isPublished).flatMap((k) => {
    const alt = alternates(k).map(({ hreflang, href }) =>
      `<xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}"/>`).join('');
    return (['en', 'es'] as const).map((l) => `<url><loc>${abs(routes[k][l])}</loc>${alt}</url>`);
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
