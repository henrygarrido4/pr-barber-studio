/**
 * JSON-LD builders (SEO plan §5, website-structure §7). One HairSalon `#business` entity shared by EN/ES.
 * No Review / AggregateRating anywhere. Unverified (★) fields are only emitted in PREVIEW_MODE
 * builds, which are `noindex`; production drops them until the owner confirms.
 */
import { SITE_URL, business, hours, hoursVerified, squire, show, PREVIEW_MODE, addressLines } from '../config/site';
import { routes, crumbLabel, breadcrumbTrail, type Lang, type RouteKey } from './routes';
import { services, type Service } from './services';
import { photos } from './photos';

export const abs = (path: string) => new URL(path, SITE_URL).href;
export const BUSINESS_ID = () => abs('/#business');
const ref = (id: string) => ({ '@id': id });

const dayMap: Record<string, string> = { mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday', sat: 'Saturday', sun: 'Sunday' };

/** `imageUrl`: absolute URL of a photo of the shop itself (shopSchemaImage). */
export function businessNode(imageUrl?: string) {
  const a = business.address;
  const node: Record<string, unknown> = {
    '@type': 'HairSalon',
    '@id': BUSINESS_ID(),
    name: business.name,
    url: abs('/'),
  };
  if (imageUrl) node.image = imageUrl;
  node.founder = { '@type': 'Person', '@id': abs('/#johnny'), name: business.owner };
  if (show(business.phone.e164)) node.telephone = business.phone.e164.value;
  if (show(a.street)) {
    node.address = {
      '@type': 'PostalAddress',
      streetAddress: addressLines()[0],
      addressLocality: a.city,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.country,
    };
  }
  const hasAllHours = Object.values(hours).every((h) => h !== null);
  if (hasAllHours && (hoursVerified || PREVIEW_MODE)) {
    node.openingHoursSpecification = Object.entries(hours)
      .filter(([, h]) => h && h !== 'closed')
      .map(([d, h]) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: dayMap[d], opens: (h as any).opens, closes: (h as any).closes }));
  }
  if (business.geo.value && show(business.geo)) node.geo = { '@type': 'GeoCoordinates', latitude: business.geo.value.lat, longitude: business.geo.value.lng };
  if (show(business.mapsCid)) node.hasMap = `https://www.google.com/maps?cid=${business.mapsCid.value}`;
  if (business.sameAs.length) node.sameAs = business.sameAs;
  if (show(squire.shop)) node.potentialAction = { '@type': 'ReserveAction', target: squire.shop.value };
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
    isPartOf: { '@type': 'WebSite', '@id': abs('/#website'), name: business.name, url: abs('/') },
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
    serviceType: s.group === 'kids' ? 'Children’s haircut' : s.group === 'quick' ? 'Grooming service' : 'Haircut',
    provider: ref(BUSINESS_ID()),
    url: abs(routes[page][lang]) + (s.anchor ? `#${s.anchor[lang]}` : ''),
  };
  if (show(s)) {
    node.offers = {
      '@type': 'Offer',
      price: s.price.toFixed(2),
      priceCurrency: 'USD',
      url: squire.services[s.id] || squire.shop.value,
      seller: ref(BUSINESS_ID()),
    };
  }
  return node;
}

export const serviceNodes = (ids: string[], lang: Lang) =>
  services.filter((s) => ids.includes(s.id)).map((s) => serviceNode(s, lang));

/** `imageUrl`: absolute URL of the founder portrait, passed only where the portrait may be shown. */
export function personJohnny(imageUrl?: string) {
  return {
    '@type': 'Person',
    '@id': abs('/#johnny'),
    name: business.owner,
    // Matches the owner-approved portrait alt (portraitAlt in images.ts). Language-neutral entity, so EN on both.
    jobTitle: 'Barber and owner',
    ...(imageUrl ? { image: imageUrl } : {}),
    worksFor: ref(BUSINESS_ID()),
  };
}

export function faqPage(key: RouteKey, lang: Lang, items: { q: string; a: string; star?: string }[]) {
  const approved = items.filter((i) => !i.star);
  if (!approved.length) return null;
  const url = abs(routes[key][lang]);
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: approved.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a.replace(/<[^>]+>/g, '') },
    })),
  };
}

export const graph = (...nodes: (object | null | undefined)[]) => ({
  '@context': 'https://schema.org',
  '@graph': nodes.filter(Boolean),
});

export { photos };
