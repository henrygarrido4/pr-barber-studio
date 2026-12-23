/** EN ↔ ES slug map (SEO plan §3 / website-structure §1.1). The language switch, hreflang and sitemap all read this. */
import { gates, PREVIEW_MODE } from '../config/site';

export type Lang = 'en' | 'es';
export type RouteKey =
  | 'home' | 'services' | 'haircuts' | 'fades' | 'haircutBeard' | 'kids'
  | 'book' | 'visit' | 'about' | 'gallery' | 'reviews' | 'faq' | 'privacy';

export const routes: Record<RouteKey, { en: string; es: string; parent?: RouteKey }> = {
  home: { en: '/', es: '/es/' },
  services: { en: '/services/', es: '/es/servicios/', parent: 'home' },
  haircuts: { en: '/services/haircuts/', es: '/es/servicios/cortes/', parent: 'services' },
  fades: { en: '/services/fades/', es: '/es/servicios/degradados/', parent: 'services' },
  haircutBeard: { en: '/services/haircut-beard/', es: '/es/servicios/corte-y-barba/', parent: 'services' },
  kids: { en: '/services/kids-haircuts/', es: '/es/servicios/cortes-para-ninos/', parent: 'services' },
  book: { en: '/book/', es: '/es/reservar/', parent: 'home' },
  visit: { en: '/visit/', es: '/es/visitanos/', parent: 'home' },
  about: { en: '/about/', es: '/es/nosotros/', parent: 'home' },
  gallery: { en: '/gallery/', es: '/es/galeria/', parent: 'home' },
  reviews: { en: '/reviews/', es: '/es/opiniones/', parent: 'home' },
  faq: { en: '/faq/', es: '/es/preguntas-frecuentes/', parent: 'home' },
  privacy: { en: '/privacy/', es: '/es/privacidad/', parent: 'home' },
};

/** Breadcrumb labels from site-copy. */
export const crumbLabel: Record<RouteKey, { en: string; es: string }> = {
  home: { en: 'Home', es: 'Inicio' },
  services: { en: 'Services', es: 'Servicios' },
  haircuts: { en: 'Haircuts', es: 'Cortes' },
  fades: { en: 'Fades', es: 'Degradados' },
  haircutBeard: { en: 'Haircut & Beard', es: 'Corte y barba' },
  kids: { en: 'Kids Haircuts', es: 'Cortes para niños' },
  book: { en: 'Book', es: 'Reservar' },
  visit: { en: 'Visit', es: 'Visítanos' },
  about: { en: 'About', es: 'Nosotros' },
  gallery: { en: 'Gallery', es: 'Galería' },
  reviews: { en: 'Reviews', es: 'Opiniones' },
  faq: { en: 'FAQ', es: 'Preguntas frecuentes' },
  privacy: { en: 'Privacy', es: 'Privacidad' },
};

/** Is the route publishable (sitemap/hreflang)? /reviews/ is held until real reviews exist (site-copy gate). */
export function isPublished(key: RouteKey): boolean {
  if (PREVIEW_MODE) return true;
  if (key === 'reviews') return gates.reviews;
  return true;
}

export const href = (key: RouteKey, lang: Lang) => routes[key][lang];

export function routeKeyForPath(path: string): RouteKey | undefined {
  const p = path.endsWith('/') ? path : path + '/';
  return (Object.keys(routes) as RouteKey[]).find((k) => routes[k].en === p || routes[k].es === p);
}

export function breadcrumbTrail(key: RouteKey): RouteKey[] {
  const trail: RouteKey[] = [];
  let k: RouteKey | undefined = key;
  while (k) {
    trail.unshift(k);
    k = routes[k].parent;
  }
  return trail;
}
