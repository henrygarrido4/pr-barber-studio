import type { Lang } from './routes';

export const paymentMethods = ['Zelle', 'Cash App', 'Apple Pay'] as const;
const methods = (lang: Lang) => new Intl.ListFormat(lang, { type: 'disjunction' }).format(paymentMethods);

export const visitInfo = {
  en: {
    appointments: 'Johnny works mostly by appointment. Call him to check availability.',
    family: 'Book two separate appointments, one for the adult and one for the child.',
    payments: `You can pay at the shop with ${methods('en')}.`,
    languages: 'Johnny speaks English and Spanish.',
    parking: 'You can park right in front of the shop.',
  },
  es: {
    appointments: 'Johnny atiende principalmente con cita. Llámalo para consultar su disponibilidad.',
    family: 'Reserva dos citas por separado, una para el adulto y otra para el niño.',
    payments: `Puedes pagar en la barbería con ${methods('es')}.`,
    languages: 'Johnny habla inglés y español.',
    parking: 'Puedes estacionarte justo frente a la barbería.',
  },
} as const;
