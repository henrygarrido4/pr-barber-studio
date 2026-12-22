/** Shared EN/ES copy for the shop and its booking links. */
import { business } from '../config/site';
import type { Service } from '../data/services';
import type { Lang } from '../data/routes';

export const ui = {
  en: {
    nav: { services: 'Services', kids: 'Kids & Family', gallery: 'Gallery', about: 'About', aboutMenu: 'About Johnny', visit: 'Visit' },
    book: 'Book on SQUIRE',
    bookJohnny: 'Book with Johnny on SQUIRE',
    call: 'Call',
    directions: 'Directions',
    getDirections: 'Get directions',
    handoff: 'Choose your service and time on the shop’s SQUIRE page.',
    closingH: 'Ready to book?',
    closingP: 'Check available times on the shop’s SQUIRE page.',
    footerLinks: { services: 'Services', kids: 'Kids', gallery: 'Gallery', about: 'About', visit: 'Visit', reviews: 'Reviews', faq: 'FAQ', book: 'Book' },
    footerNote: 'Online booking through SQUIRE.',
    footerBookLine: 'Find a time for your next cut.',
    copyright: `© 2026 ${business.name}`,
    switchLabel: 'Español',
    switchShort: 'ES',
    switchAria: 'Ver esta página en español',
    menu: 'Menu',
    close: 'Close menu',
    mainNav: 'Main',
    quick: 'Quick actions',
    visitH: 'Visit',
    hoursH: 'Hours',
    exploreH: 'Explore',
    hoursCaption: 'Opening hours',
    days: { mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday', sat: 'Saturday', sun: 'Sunday' },
    closed: 'Closed',
    ownerHours: 'Owner to confirm',
    breadcrumb: 'Breadcrumb',
    skip: 'Skip to content',
    pending: 'Owner input needed',
    star: 'Unconfirmed: owner to verify',
    photoSoon: 'Photo needed',
    photoConsent: 'Photos marked ★ need the client’s consent before they go live.',
    mapTitle: `Map of ${business.name} in ${business.address.city}, ${business.address.region}`,
    min: 'min',
    table: { service: 'Service', time: 'Time', price: 'Price', included: 'Included', scope: 'Scope', book: 'Book' },
    bookThis: 'Book this',
    youAreHere: "You're here",
    hotTowels: 'Hot towels',
    reviews: {
      carousel: 'carousel', slide: 'review',
      of: (i: number, n: number) => `${i} of ${n}`,
      stars: 'Rated 5 out of 5',
      prev: 'Previous review', next: 'Next review',
      forBarber: (b: string) => `for ${b}`,
    },
  },
  es: {
    nav: { services: 'Servicios', kids: 'Niños y familia', gallery: 'Galería', about: 'Nosotros', aboutMenu: 'Conoce a Johnny', visit: 'Visítanos' },
    book: 'Reserva en SQUIRE',
    bookJohnny: 'Reserva con Johnny en SQUIRE',
    call: 'Llamar',
    directions: 'Cómo llegar',
    getDirections: 'Ver cómo llegar',
    handoff: 'Elige el servicio y la hora en la página de la barbería en SQUIRE.',
    closingH: '¿Quieres reservar?',
    closingP: 'Consulta las citas disponibles en la página de la barbería en SQUIRE.',
    footerLinks: { services: 'Servicios', kids: 'Niños', gallery: 'Galería', about: 'Nosotros', visit: 'Visítanos', reviews: 'Opiniones', faq: 'Preguntas frecuentes', book: 'Reservar' },
    footerNote: 'Reservas en línea con SQUIRE.',
    footerBookLine: 'Busca una hora para tu próximo corte.',
    copyright: `© 2026 ${business.name}`,
    switchLabel: 'English',
    switchShort: 'EN',
    switchAria: 'View this page in English',
    menu: 'Menú',
    close: 'Cerrar menú',
    mainNav: 'Principal',
    quick: 'Acciones rápidas',
    visitH: 'Visítanos',
    hoursH: 'Horario',
    exploreH: 'Explora',
    hoursCaption: 'Horario de atención',
    days: { mon: 'Lunes', tue: 'Martes', wed: 'Miércoles', thu: 'Jueves', fri: 'Viernes', sat: 'Sábado', sun: 'Domingo' },
    closed: 'Cerrado',
    ownerHours: 'Por confirmar',
    breadcrumb: 'Ruta de navegación',
    skip: 'Saltar al contenido',
    pending: 'Falta información del dueño',
    star: 'Sin confirmar: el dueño debe verificarlo',
    photoSoon: 'Falta la foto',
    photoConsent: 'Las fotos con ★ necesitan el permiso del cliente antes de publicarse.',
    mapTitle: `Mapa de ${business.name} en ${business.address.city}, ${business.address.region}`,
    min: 'min',
    table: { service: 'Servicio', time: 'Duración', price: 'Precio', included: 'Incluye', scope: 'Alcance', book: 'Reservar' },
    bookThis: 'Reservar',
    youAreHere: 'Estás aquí',
    hotTowels: 'Toallas calientes',
    reviews: {
      carousel: 'carrusel', slide: 'opinión',
      of: (i: number, n: number) => `${i} de ${n}`,
      stars: 'Calificación: 5 de 5',
      prev: 'Opinión anterior', next: 'Opinión siguiente',
      forBarber: (b: string) => `para ${b}`,
    },
  },
} as const;

export const t = (lang: Lang) => ui[lang];

// The menu names identify the options. Booking opens the shop, and the scope
// of each beard service still needs confirmation, including in Spanish.
export function menuItem(service: Service): Service {
  let gloss = service.gloss;
  if (!service.verified && service.id.includes('beard')) {
    gloss = { ...gloss, es: service.group === 'adult' ? 'corte y barba' : 'solo barba' };
  }
  return { ...service, gloss, book: { en: ui.en.book, es: 'Reservar en SQUIRE' } };
}
