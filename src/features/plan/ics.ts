/**
 * Kalender-Austausch (iCalendar, RFC 5545) – läuft komplett im Browser.
 * - Export: Lernplan als .ics für Google Kalender, Outlook, Apple Kalender
 * - Import: Schulblöcke, Urlaub und Lerntage aus einer exportierten Kalenderdatei erkennen
 */
import { addDaysISO, eachDayISO, isoWeekday, type ISODate } from '@/lib/dates';
import { mergeDaysToPeriods, type Period, type PeriodType, type Plan } from '@/lib/planner';

const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
const compact = (d: ISODate) => d.replace(/-/g, '');

/** Zeilen > 75 Zeichen falten (RFC 5545) */
function fold(line: string) {
  const out: string[] = [];
  let rest = line;
  while (rest.length > 74) {
    out.push(rest.slice(0, 74));
    rest = ' ' + rest.slice(74);
  }
  out.push(rest);
  return out.join('\r\n');
}

export function planToIcs(
  plan: Plan,
  describe: (dayIndex: number) => { summary: string; description: string } | null,
): string {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//AP1 Lernportal//Lernplan//DE', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:AP1 Lernplan'];
  plan.days.forEach((d, idx) => {
    const info = describe(idx);
    if (!info) return;
    lines.push(
      'BEGIN:VEVENT',
      `UID:${d.date}@ap1-lernplan`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${compact(d.date)}`,
      `DTEND;VALUE=DATE:${compact(addDaysISO(d.date, 1))}`,
      fold(`SUMMARY:${esc(info.summary)}`),
      fold(`DESCRIPTION:${esc(info.description)}`),
      'TRANSP:TRANSPARENT',
      'END:VEVENT',
    );
  });
  lines.push(
    'BEGIN:VEVENT',
    `UID:${plan.examDate}-pruefung@ap1-lernplan`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${compact(plan.examDate)}`,
    `DTEND;VALUE=DATE:${compact(addDaysISO(plan.examDate, 1))}`,
    'SUMMARY:AP1 – Prüfungstag',
    'END:VEVENT',
    'END:VCALENDAR',
  );
  return lines.join('\r\n') + '\r\n';
}

/* ---------- Import ---------- */

export interface IcsEvent {
  summary: string;
  start: ISODate;
  /** inklusiv */
  end: ISODate;
  rrule?: string;
}

function parseDate(value: string): ISODate | null {
  const m = /^(\d{4})(\d{2})(\d{2})/.exec(value);
  return m ? `${m[1]}-${m[2]}-${m[3]}` : null;
}

export function parseIcs(text: string): IcsEvent[] {
  const raw = text.replace(/\r\n/g, '\n').replace(/\n[ \t]/g, '');
  const events: IcsEvent[] = [];
  let cur: Record<string, string> | null = null;
  for (const line of raw.split('\n')) {
    if (line === 'BEGIN:VEVENT') cur = {};
    else if (line === 'END:VEVENT' && cur) {
      const start = cur.DTSTART ? parseDate(cur.DTSTART) : null;
      if (start) {
        let end = cur.DTEND ? parseDate(cur.DTEND) : start;
        // Ganztägig: DTEND ist exklusiv
        if (end && cur.DTEND_ALLDAY === '1' && end > start) end = addDaysISO(end, -1);
        events.push({
          summary: (cur.SUMMARY ?? '').replace(/\\,/g, ',').replace(/\;/g, ';').replace(/\\n/gi, ' ').trim(),
          start,
          end: end && end >= start ? end : start,
          rrule: cur.RRULE,
        });
      }
      cur = null;
    } else if (cur) {
      const idx = line.indexOf(':');
      if (idx < 0) continue;
      const head = line.slice(0, idx);
      const value = line.slice(idx + 1);
      const name = head.split(';')[0].toUpperCase();
      if (name === 'DTEND' && /VALUE=DATE(?!-)/i.test(head)) cur.DTEND_ALLDAY = '1';
      if (name === 'DTEND' && /^\d{8}$/.test(value)) cur.DTEND_ALLDAY = '1';
      if (['SUMMARY', 'DTSTART', 'DTEND', 'RRULE'].includes(name)) cur[name] = value;
    }
  }
  return events;
}

const DAY_CODES = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'];

/** Tage eines Termins innerhalb [from, to] – inkl. einfacher Wiederholungen (täglich/wöchentlich) */
export function eventDays(e: IcsEvent, from: ISODate, to: ISODate): ISODate[] {
  const span = (s: ISODate, en: ISODate) => (en < from || s > to ? [] : eachDayISO(s < from ? from : s, en > to ? to : en));
  if (!e.rrule) return span(e.start, e.end);
  const r = Object.fromEntries(e.rrule.split(';').map((kv) => kv.split('=') as [string, string]));
  const until = r.UNTIL ? parseDate(r.UNTIL) : null;
  const count = r.COUNT ? Number(r.COUNT) : Infinity;
  const interval = Math.max(1, Number(r.INTERVAL ?? 1));
  const length = eachDayISO(e.start, e.end).length;
  const out: ISODate[] = [];
  let n = 0;
  if (r.FREQ === 'DAILY') {
    for (let d = e.start; n < count && n < 500 && (!until || d <= until) && d <= to; d = addDaysISO(d, interval), n++)
      out.push(...span(d, addDaysISO(d, length - 1)));
  } else if (r.FREQ === 'WEEKLY') {
    const by = (r.BYDAY ? r.BYDAY.split(',') : [DAY_CODES[isoWeekday(e.start)]]).map((c: string) => DAY_CODES.indexOf(c.slice(-2)));
    const weekStart = addDaysISO(e.start, -isoWeekday(e.start));
    for (let w = 0; n < count && w < 120; w += interval) {
      const ws = addDaysISO(weekStart, w * 7);
      if (ws > to || (until && ws > until)) break;
      for (const wd of by.sort((a: number, b: number) => a - b)) {
        const d = addDaysISO(ws, wd);
        if (d < e.start || (until && d > until) || n >= count) continue;
        n++;
        out.push(...span(d, addDaysISO(d, length - 1)));
      }
    }
  } else return span(e.start, e.end);
  return out;
}

/** Erkennt aus dem Titel, wofür ein Termin steht */
export function classifyEvent(summary: string): PeriodType | null {
  const s = summary.toLowerCase();
  if (/freistellung|lerntag|lernen|prüfungsvorbereitung|pruefungsvorbereitung/.test(s)) return 'lerntag';
  if (/berufsschule|blockunterricht|\bschule\b|\bbs\b|unterricht/.test(s)) return 'schule';
  if (/urlaub|ferien|krank|reise|\bfrei\b/.test(s)) return 'aus';
  return null;
}

export interface DetectedPeriod extends Period {
  source: string;
}

export function detectPeriods(events: IcsEvent[], from: ISODate, to: ISODate): DetectedPeriod[] {
  const groups = new Map<string, { type: PeriodType; label: string; days: ISODate[] }>();
  for (const e of events) {
    const type = classifyEvent(e.summary);
    if (!type) continue;
    const days = eventDays(e, from, to);
    if (days.length === 0) continue;
    const key = `${type}|${e.summary}`;
    const g = groups.get(key) ?? { type, label: e.summary, days: [] };
    g.days.push(...days);
    groups.set(key, g);
  }
  const out: DetectedPeriod[] = [];
  for (const g of groups.values())
    for (const p of mergeDaysToPeriods(g.days, g.type, g.label)) out.push({ ...p, id: `${p.id}-${out.length}`, source: g.label });
  return out.sort((a, b) => (a.from < b.from ? -1 : 1));
}

export function downloadText(filename: string, text: string, mime = 'text/calendar') {
  const blob = new Blob([text], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
