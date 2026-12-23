import { hours, hoursVerified, type DayHours } from '../config/site';
import type { Lang } from '../data/routes';
import { t } from './ui';

export function formatTime(hm: string, lang: Lang): string {
  const [h, m] = hm.split(':').map(Number);
  const time = String(h % 12 || 12) + (m ? ':' + String(m).padStart(2, '0') : '');
  if (lang === 'es') return `${time} ${h < 12 ? 'a. m.' : 'p. m.'}`;
  return `${time} ${h < 12 ? 'AM' : 'PM'}`;
}

/** Shared by the weekly schedule and the shop-local hours shown on Home. */
export function formatDayHours(day: DayHours | 'open', lang: Lang): string | null {
  if (day === null) return null;
  if (day === 'closed') return t(lang).closed;
  if (day === 'open') return lang === 'es' ? 'Abierto · Llama antes' : 'Open · Call for hours';
  return `${formatTime(day.opens, lang)} – ${formatTime(day.closes, lang)}`;
}

/** Group days with the same hours, even when a shorter day splits the week. */
export function regularHoursSummary(lang: Lang): string | null {
  if (!hoursVerified) return null;
  const groups = new Map<string, string[]>();
  const labels = t(lang).days;
  const time = (hm: string) => `<span class="nowrap">${formatTime(hm, lang)}</span>`;
  for (const day of Object.keys(hours) as (keyof typeof hours)[]) {
    const schedule = hours[day];
    if (schedule === null) return null;
    let phrase = lang === 'es' ? 'cerramos.' : 'we’re closed.';
    if (schedule !== 'closed') {
      const start = time(schedule.opens);
      const end = time(schedule.closes);
      phrase = lang === 'es' ? `abrimos de ${start} a ${end}` : `we’re open from ${start} to ${end}.`;
    }
    const label = lang === 'es' ? labels[day].toLowerCase().replace(/o$/, 'os') : labels[day];
    if (!groups.has(phrase)) groups.set(phrase, []);
    groups.get(phrase)!.push(label);
  }
  const list = new Intl.ListFormat(lang);
  return Array.from(groups, ([phrase, days]) => lang === 'es'
    ? `Los ${list.format(days)} ${phrase}`
    : `On ${list.format(days)}, ${phrase}`).join(' ');
}
