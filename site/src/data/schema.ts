/**
 * JSON-LD builders (SEO plan §5, website-structure §7). One HairSalon `#business` entity shared by EN/ES.
 * No reviews or ratings. Preview markers belong in visible HTML only. The machine-readable
 * facts use the same approval rules in both builds.
 */
import { SITE_URL, business, hours, hoursVerified, holidayHours, squire, squireUrl, addressLines } from '../config/site';
import { paymentMethods } from './visit';
import { routes, crumbLabel, breadcrumbTrail, type Lang, type RouteKey } from './routes';
import { services, type Service } from './services';
import { menuItem } from '../i18n/ui';
import { photos } from './photos';
import { studioLogo } from './brand';

export const abs = (path: string) => new URL(path, SITE_URL).href;
// One set of canonical alternates for the HTML head and XML sitemap.
export function alternates(key: RouteKey) {
  const { en, es } = routes[key];
  return [
    { hreflang: 'en-US', href: abs(en) },
    { hreflang: 'es-US', href: abs(es) },
    { hreflang: 'x-default', href: abs(en) },
  ];
}

export const BUSINESS_ID = () => abs('/#business');
const ref = (id: string) => ({ '@id': id });

const reserveAction = () => squire.shop.verified && squire.shop.value
  ? { '@type': 'ReserveAction', target: squire.shop.value }
  : undefined;

const dayMap: Record<string, string> = { mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday', sat: 'Saturday', sun: 'Sunday' };

/** `imageUrl`: absolute URL of a photo of the shop itself (shopSchemaImage). */
export function businessNode(imageUrl?: string) {
  const a = business.address;
  const node: Record<string, unknown> = {
    '@type': 'HairSalon',
    '@id': BUSINESS_ID(),
    name: business.name,
    url: abs('/'),
    logo: abs(studioLogo.src),
    paymentAccepted: paymentMethods,
    areaServed: [`${a.city}, ${a.region}`, `${business.serviceArea} area, ${a.region}`],
  };
  if (imageUrl) node.image = imageUrl;
  if (business.phone.e164.verified && business.phone.display.verified) node.telephone = business.phone.e164.value;
  if (a.street.verified) {
    node.address = {
      '@type': 'PostalAddress',
      streetAddress: a.suite.verified ? addressLines()[0] : a.street.value,
      addressLocality: a.city,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.country,
    };
  }
  const hasAllHours = Object.values(hours).every((h) => h !== null);
  if (hasAllHours && hoursVerified) {
    node.openingHoursSpecification = Object.entries(hours).flatMap(([d, h]) =>
      h && h !== 'closed' ? [{ '@type': 'OpeningHoursSpecification', dayOfWeek: dayMap[d], opens: h.opens, closes: h.closes }] : []);
    node.specialOpeningHoursSpecification = holidayHours.flatMap(({ date, hours: h }) =>
      h === 'open' ? [] : [{
        '@type': 'OpeningHoursSpecification', validFrom: date, validThrough: date,
        opens: h === 'closed' ? '00:00' : h.opens, closes: h === 'closed' ? '00:00' : h.closes,
      }]);
  }
  if (business.geo.value && business.geo.verified) node.geo = { '@type': 'GeoCoordinates', latitude: business.geo.value.lat, longitude: business.geo.value.lng };
  if (business.mapsCid.verified && business.mapsCid.value) node.hasMap = `https://www.google.com/maps?cid=${business.mapsCid.value}`;
  node.potentialAction = reserveAction();
  return node;
}

export function webPage(key: RouteKey, lang: Lang, title: string, description: string, about?: string[]) {
  const url = abs(routes[key][lang]);
  return {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: lang === 'en' ? 'en-US' : 'es-US',
    isPartOf: { '@type': 'WebSite', '@id': abs('/#website'), name: business.name, url: abs('/'), publisher: ref(BUSINESS_ID()) },
    ...(key === 'book' ? { potentialAction: reserveAction() } : {}),
    about: (about ?? [BUSINESS_ID()]).map(ref),
    ...(key !== 'home' ? { breadcrumb: ref(`${url}#breadcrumb`) } : {}),
  };
}

export function breadcrumbList(key: RouteKey, lang: Lang) {
  const url = abs(routes[key][lang]);
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: breadcrumbTrail(key).map((k, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumbLabel[k][lang],
      item: abs(routes[k][lang]),
    })),
  };
}

/** Service page that owns each service (for Service.url). */
const servicePage: Record<string, RouteKey> = {
  hair_cut: 'haircuts',
  hair_cut_with_design: 'haircuts',
  haircut_beard_lineup: 'haircutBeard',
  haircut_beard_shapeup: 'haircutBeard',
  kids_cutz: 'kids',
};

export function serviceNode(s: Service, lang: Lang) {
  const page = servicePage[s.id] ?? 'services';
  const node: Record<string, unknown> = {
    '@type': 'Service',
    '@id': abs(`/#${s.schemaId}`),
    name: s.name,
    // Keep the SQUIRE name in both languages and reuse the translated label displayed beside it.
    serviceType: menuItem(s).gloss[lang] || s.name,
    description: s.description?.[lang],
    provider: ref(BUSINESS_ID()),
    url: abs(routes[page][lang]) + (s.anchor ? `#${s.anchor[lang]}` : ''),
  };
  if (s.verified && squire.shop.verified && squire.shop.value) {
    const online = {
      '@type': 'Offer',
      name: 'SQUIRE',
      price: s.price.toFixed(2),
      priceCurrency: 'USD',
      url: squireUrl(s.id),
      itemOffered: ref(abs(`/#${s.schemaId}`)),
      seller: ref(BUSINESS_ID()),
    };
    node.offers = s.inShopPrice == null ? online : [online, {
      '@type': 'Offer',
      name: lang === 'es' ? 'En la barbería' : 'In shop',
      price: s.inShopPrice.toFixed(2),
      priceCurrency: 'USD',
      availableAtOrFrom: ref(BUSINESS_ID()),
      itemOffered: ref(abs(`/#${s.schemaId}`)),
      seller: ref(BUSINESS_ID()),
    }];
  }
  return node;
}

export const serviceNodes = (ids: string[], lang: Lang) =>
  services.filter((s) => ids.includes(s.id)).map((s) => serviceNode(s, lang));

/** Johnny as a Person. No `image`: no photo of him ships (board, 2026-12-09). */
export function personJohnny() {
  return {
    '@type': 'Person',
    '@id': abs('/#johnny'),
    name: business.owner,
    sameAs: [business.instagram],
    knowsLanguage: business.languages,
    jobTitle: 'Barber',
    worksFor: ref(BUSINESS_ID()),
  };
}

export function faqPage(key: RouteKey, lang: Lang, items: { q: string; a: string; star?: string }[]) {
  // Only the dedicated FAQ is a FAQPage. The other views include short excerpts
  // (including a repeated booking question) alongside their primary content.
  if (key !== 'faq') return null;
  const approved = items.filter((i) => !i.star);
  if (!approved.length) return null;
  const url = abs(routes[key][lang]);
  return {
    '@type': 'FAQPage',
    '@id': `${url}#webpage`,
    mainEntity: approved.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a.replace(/<[^>]+>/g, '') },
    })),
  };
}

type Node = { '@type'?: string; '@id'?: string };

/** Connect each page to the entities actually supplied by its view. */
export function graph(...nodes: (Node | null | undefined)[]) {
  const data = nodes.filter((node): node is Node => !!node);
  const faq = data.find((node) => node['@type'] === 'FAQPage');
  const subjects = data.flatMap((node) =>
    node['@id'] && ['HairSalon', 'Person', 'Service'].includes(node['@type'] ?? '') ? [ref(node['@id'])] : []);
  return {
    '@context': 'https://schema.org',
    '@graph': data.filter((node) => node !== faq).map((node) => {
      if (node['@type'] !== 'WebPage') return node;
      // FAQPage is itself a WebPage. Keep its canonical URL, language and breadcrumb.
      if (faq) return { ...node, ...faq };
      return subjects.length ? { ...node, mainEntity: subjects } : node;
    }),
  };
}

export { photos };
