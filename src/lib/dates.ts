import { format, differenceInCalendarDays } from 'date-fns';
import { de } from 'date-fns/locale';

/** Datumswerte werden als lokale ISO-Tage ("YYYY-MM-DD") gespeichert. */
export type ISODate = string;

export function toISO(d: Date): ISODate {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function fromISO(iso: ISODate): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1);
}

export function todayISO(now: Date = new Date()): ISODate {
  return toISO(now);
}

export function addDaysISO(iso: ISODate, days: number): ISODate {
  const d = fromISO(iso);
  d.setDate(d.getDate() + days);
  return toISO(d);
}

/** Anzahl Kalendertage von a nach b (b - a). */
export function diffDaysISO(a: ISODate, b: ISODate): number {
  return differenceInCalendarDays(fromISO(b), fromISO(a));
}

/** Wochentag nach ISO: 0 = Montag … 6 = Sonntag */
export function isoWeekday(iso: ISODate): number {
  return (fromISO(iso).getDay() + 6) % 7;
}

/** ISO-Kalenderwoche als Schlüssel "YYYY-Www" */
export function isoWeekKey(iso: ISODate): string {
  const d = fromISO(iso);
  const target = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const dayNr = (target.getDay() + 6) % 7;
  target.setDate(target.getDate() - dayNr + 3);
  const firstThursday = new Date(target.getFullYear(), 0, 4);
  const week =
    1 +
    Math.round(
      ((target.getTime() - firstThursday.getTime()) / 86400000 - 3 + ((firstThursday.getDay() + 6) % 7)) / 7,
    );
  return `${target.getFullYear()}-W${String(week).padStart(2, '0')}`;
}

export function eachDayISO(from: ISODate, to: ISODate): ISODate[] {
  const out: ISODate[] = [];
  let cur = from;
  let guard = 0;
  while (cur <= to && guard < 3660) {
    out.push(cur);
    cur = addDaysISO(cur, 1);
    guard++;
  }
  return out;
}

export function fmt(iso: ISODate, pattern = 'EEEEEE, d. MMM'): string {
  return format(fromISO(iso), pattern, { locale: de });
}

export const WEEKDAYS_SHORT = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'] as const;
export const WEEKDAYS_LONG = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'] as const;

/** „1 Std. 15 Min.“ – Zahl und Einheit mit geschütztem Leerzeichen, damit sie nie getrennt umbrechen */
export function minutesLabel(min: number): string {
  const total = Math.round(min);
  if (total < 60) return `${total}\u00a0Min.`;
  const h = Math.floor(total / 60);
  const m = total % 60;
  return m === 0 ? `${h}\u00a0Std.` : `${h}\u00a0Std. ${m}\u00a0Min.`;
}
