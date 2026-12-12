import { describe, expect, it } from 'vitest';
import { isDue, rateCard } from './srs';

describe('Leitner-Wiederholung', () => {
  it('befördert bei "gut" und verlängert den Abstand', () => {
    const a = rateCard(undefined, 'gut', '2027-01-10');
    expect(a.box).toBe(1);
    expect(a.due).toBe('2027-01-11');
    const b = rateCard(a, 'gut', '2027-01-11');
    expect(b.box).toBe(2);
    expect(b.due).toBe('2027-01-14');
  });

  it('setzt bei "nochmal" zurück und zählt Fehler', () => {
    const a = rateCard({ box: 4, due: '2027-01-10', reviews: 5, lapses: 0 }, 'nochmal', '2027-01-10');
    expect(a.box).toBe(1);
    expect(a.lapses).toBe(1);
    expect(isDue(a, '2027-01-10')).toBe(true);
  });

  it('lässt neue Karten bei "nochmal" in Box 0', () => {
    expect(rateCard(undefined, 'nochmal', '2027-01-10').box).toBe(0);
  });

  it('plant vor der Prüfung mindestens eine Wiederholung ein', () => {
    const s = rateCard({ box: 4, due: '2027-02-10', reviews: 4, lapses: 0 }, 'gut', '2027-02-10', '2027-02-24');
    expect(s.due).toBe('2027-02-23');
  });
});
