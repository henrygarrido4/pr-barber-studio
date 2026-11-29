// Sitemap of published canonical URLs only, with reciprocal xhtml:link hreflang alternates.
import type { APIRoute } from 'astro';
import { routes, isPublished, type RouteKey } from '../data/routes';
import { abs } from '../data/schema';

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = (Object.keys(routes) as RouteKey[]).filter(isPublished).flatMap((k) => {
    const alt = `<xhtml:link rel="alternate" hreflang="en-US" href="${abs(routes[k].en)}"/><xhtml:link rel="alternate" hreflang="es-US" href="${abs(routes[k].es)}"/><xhtml:link rel="alternate" hreflang="x-default" href="${abs(routes[k].en)}"/>`;
    return (['en', 'es'] as const).map((l) => `<url><loc>${abs(routes[k][l])}</loc><lastmod>${lastmod}</lastmod>${alt}</url>`);
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
