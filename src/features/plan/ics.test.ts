import { describe, expect, it } from 'vitest';
import { classifyEvent, detectPeriods, parseIcs } from './ics';

const ICS = [
  'BEGIN:VCALENDAR',
  'BEGIN:VEVENT',
  'DTSTART;VALUE=DATE:20261214',
  'DTEND;VALUE=DATE:20261219',
  'SUMMARY:Berufsschule Block',
  'END:VEVENT',
  'BEGIN:VEVENT',
  'DTSTART;VALUE=DATE:20261221',
  'DTEND;VALUE=DATE:20270104',
  'SUMMARY:Urlaub',
  'END:VEVENT',
  'BEGIN:VEVENT',
  'DTSTART;TZID=Europe/Berlin:20270208T080000',
  'DTEND;TZID=Europe/Berlin:20270208T160000',
  'RRULE:FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR;UNTIL=20270219T230000Z',
  'SUMMARY:Freistellung zum Lernen',
  'END:VEVENT',
  'BEGIN:VEVENT',
  'DTSTART:20270110T180000Z',
  'DTEND:20270110T200000Z',
  'SUMMARY:Geburtstag Oma',
  'END:VEVENT',
  'END:VCALENDAR',
].join('\r\n');

describe('ICS-Import', () => {
  it('liest Termine inkl. exklusivem Ganztags-Ende', () => {
    const ev = parseIcs(ICS);
    expect(ev).toHaveLength(4);
    expect(ev[0]).toMatchObject({ start: '2026-12-14', end: '2026-12-18' });
  });
  it('ordnet Termine über den Titel zu', () => {
    expect(classifyEvent('Berufsschule Block')).toBe('schule');
    expect(classifyEvent('Urlaub')).toBe('aus');
    expect(classifyEvent('Freistellung zum Lernen')).toBe('lerntag');
    expect(classifyEvent('Geburtstag Oma')).toBeNull();
  });
  it('erkennt Zeiträume inkl. wöchentlicher Wiederholung', () => {
    const p = detectPeriods(parseIcs(ICS), '2026-12-12', '2027-02-23');
    expect(p.map((x) => [x.type, x.from, x.to])).toEqual([
      ['schule', '2026-12-14', '2026-12-18'],
      ['aus', '2026-12-21', '2027-01-03'],
      ['lerntag', '2027-02-08', '2027-02-19'],
    ]);
  });
});
