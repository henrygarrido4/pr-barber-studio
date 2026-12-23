/**
 * Johnny's menu. The booking price and in-shop price are distinct where supplied.
 * A price confirmation does not confirm the duration or any other service details.
 * SQUIRE service names stay in English (site-copy contract); ES adds a Spanish gloss.
 */
import type { Lang } from './routes';

export interface Service {
  id: string; // GA4 service_id + SQUIRE key
  name: string; // exact SQUIRE name
  gloss: { en: string; es: string }; // ES explanation ("— corte de cabello"); EN usually empty
  price: number; // SQUIRE price
  inShopPrice?: number;
  minutes: number;
  durationVerified: boolean;
  verified: boolean;
  group: 'adult' | 'kids' | 'quick';
  /** Short book label per site-copy ("Book Hair Cut on SQUIRE"). */
  book: { en: string; es: string };
  /** Confirmed service details, safe to show even while the price is pending. */
  description?: Record<Lang, string>;
  anchor?: { en: string; es: string };
  schemaId: string;
}

export const services: Service[] = [
  {
    id: 'hair_cut', name: 'Hair Cut', gloss: { en: '', es: 'corte de cabello' }, price: 43, inShopPrice: 40, minutes: 45, durationVerified: false, verified: true, group: 'adult',
    book: { en: 'Book Hair Cut on SQUIRE', es: 'Reservar Hair Cut en SQUIRE' },
    schemaId: 'haircut',
  },
  {
    id: 'haircut_beard_lineup', name: 'Haircut + Beard Line Up', gloss: { en: '', es: 'corte y perfilado de barba' }, price: 53, inShopPrice: 50, minutes: 45, durationVerified: false, verified: true, group: 'adult',
    book: { en: 'Book Haircut + Beard Line Up on SQUIRE', es: 'Reservar corte y perfilado en SQUIRE' },
    description: {
      en: 'Johnny cuts your hair and defines the edges of your beard. The service includes a hot towel and a razor finish.',
      es: 'Johnny te corta el cabello y perfila el contorno de tu barba. Incluye toalla caliente y acabado con navaja.',
    },
    schemaId: 'haircut-beard-lineup',
  },
  {
    id: 'haircut_beard_shapeup', name: 'Haircut + Beard Shape Up', gloss: { en: '', es: 'corte y arreglo de barba' }, price: 63, inShopPrice: 60, minutes: 60, durationVerified: false, verified: true, group: 'adult',
    book: { en: 'Book Haircut + Beard Shape Up on SQUIRE', es: 'Reservar corte y arreglo de barba en SQUIRE' },
    description: {
      en: 'Johnny cuts your hair and shapes your beard. The service includes a hot towel and a razor finish.',
      es: 'Johnny te corta el cabello y le da forma a tu barba. Incluye toalla caliente y acabado con navaja.',
    },
    schemaId: 'haircut-beard-shapeup',
  },
  {
    id: 'kids_cutz', name: 'Kids Cutz', gloss: { en: '', es: 'corte para niños' }, price: 33, inShopPrice: 30, minutes: 30, durationVerified: false, verified: true, group: 'kids',
    book: { en: 'Book Kids Cutz on SQUIRE', es: 'Reservar Kids Cutz en SQUIRE' },
    schemaId: 'kids-cutz',
  },
  {
    id: 'line_up_only', name: 'Line Up Only', gloss: { en: '', es: 'cerquillo' }, price: 23, inShopPrice: 20, minutes: 15, durationVerified: false, verified: true, group: 'quick',
    book: { en: 'Book Line Up Only on SQUIRE', es: 'Reservar Line Up Only en SQUIRE' },
    description: {
      en: 'Johnny cleans up your front hairline, sideburns and neckline. Book beard work separately.',
      es: 'Johnny te marca la línea de la frente, las patillas y la nuca. La barba se reserva aparte.',
    },
    anchor: { en: 'line-up-only', es: 'cerquillo' },
    schemaId: 'line-up-only',
  },
  {
    id: 'beard_lineup_only', name: 'Beard Line Up Only', gloss: { en: '', es: 'perfilado de barba' }, price: 25, inShopPrice: 22, minutes: 30, durationVerified: false, verified: true, group: 'quick',
    book: { en: 'Book Beard Line Up Only on SQUIRE', es: 'Reservar perfilado de barba en SQUIRE' },
    description: {
      en: 'Johnny uses a hot towel and cleans up the outline of your beard.',
      es: 'Johnny aplica una toalla caliente y perfila el contorno de tu barba.',
    },
    anchor: { en: 'beard-line-up-only', es: 'perfilado-de-barba' },
    schemaId: 'beard-lineup-only',
  },
  {
    id: 'beard_shapeup_only', name: 'Beard Shape Up Only', gloss: { en: '', es: 'arreglo de barba' }, price: 35, inShopPrice: 32, minutes: 30, durationVerified: false, verified: true, group: 'quick',
    book: { en: 'Book Beard Shape Up Only on SQUIRE', es: 'Reservar arreglo de barba en SQUIRE' },
    anchor: { en: 'beard-shape-up-only', es: 'arreglo-de-barba' },
    schemaId: 'beard-shapeup-only',
  },
  {
    id: 'eyebrows', name: 'Eyebrows', gloss: { en: '', es: 'arreglo de cejas' }, price: 10, minutes: 15, durationVerified: true, verified: true, group: 'quick',
    book: { en: 'Book Eyebrows on SQUIRE', es: 'Reservar Eyebrows en SQUIRE' },
    anchor: { en: 'eyebrows', es: 'cejas' },
    schemaId: 'eyebrows',
  },
  {
    id: 'hair_cut_with_design', name: 'Hair cut with Design', gloss: { en: '', es: 'corte con diseño' }, price: 65, minutes: 60, durationVerified: true, verified: true, group: 'adult',
    book: { en: 'Book Hair cut with Design on SQUIRE', es: 'Reservar corte con diseño en SQUIRE' },
    schemaId: 'hair-cut-with-design',
  },
  {
    id: 'facial_treatment', name: 'Facial treatment', gloss: { en: '', es: 'tratamiento facial' }, price: 15, minutes: 15, durationVerified: true, verified: true, group: 'quick',
    book: { en: 'Book Facial treatment on SQUIRE', es: 'Reservar tratamiento facial en SQUIRE' },
    anchor: { en: 'facial-treatment', es: 'tratamiento-facial' },
    schemaId: 'facial-treatment',
  },
];

export const inShopLabel = (lang: Lang) => lang === 'es' ? 'en el local' : 'in shop';

export function priceParts(s: Service, lang: Lang): string[] {
  return s.inShopPrice == null
    ? [`$${s.price}`]
    : [`$${s.price} SQUIRE`, `$${s.inShopPrice} ${inShopLabel(lang)}`];
}

export const priceLabel = (s: Service, lang: Lang) => priceParts(s, lang).join(' · ');

export function priceInDescription(s: Service, lang: Lang): string {
  if (!s.verified || s.inShopPrice == null) return '';
  return lang === 'es'
    ? ` ($${s.price} en SQUIRE, $${s.inShopPrice} en el local)`
    : ` ($${s.price} on SQUIRE, $${s.inShopPrice} in shop)`;
}

export const svc = (id: string) => services.find((s) => s.id === id)!;

/** "Hair Cut" (EN) / "Hair Cut — corte de cabello" (ES). */
export function displayName(s: Service, lang: Lang): string {
  return lang === 'es' && s.gloss.es ? `${s.name} — ${s.gloss.es}` : s.name;
}

export const minutesLabel = (m: number, lang: Lang, long = false) =>
  long ? (lang === 'es' ? `${m} minutos` : `${m} minutes`) : `${m} min`;
