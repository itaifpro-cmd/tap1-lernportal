import { describe, expect, it } from 'vitest';
import { getLernfeld, LERNFELDER, subtopicsOfLernfeld } from '@/content/lernfelder';
import { KANN_LISTEN, type KannListe } from '@/content/kannlisten';
import { getSubtopic } from '@/content';
import { fehltKey, kannOfLernfeld, kannStand, punktKey, textHash, zielKey } from './kann';

describe('Kann-Listen', () => {
  it('bildet stabile Schlüssel, unabhängig von Leerraum und Groß-/Kleinschreibung', () => {
    expect(textHash('Du kannst  Subnetze berechnen.')).toBe(textHash(' du kannst subnetze berechnen. '));
    expect(textHash('Du kannst Subnetze berechnen.')).not.toBe(textHash('Du kannst Subnetze planen.'));
    expect(zielKey('ipv4-subnetting', 'Ziel')).toMatch(/^ziel:ipv4-subnetting:[0-9a-z]+$/);
    expect(punktKey('lf5-lj1', 'p03')).toBe('liste:lf5-lj1:p03');
    expect(fehltKey('lf3', 'Ethernet')).toMatch(/^fehlt:lf3:/);
  });

  it('sammelt je Lernfeld die Lernziele der Unterthemen und die fehlenden Themen', () => {
    const lf = getLernfeld('lf3')!;
    const k = kannOfLernfeld(lf, []);
    const mitZielen = subtopicsOfLernfeld(lf).filter((e) => e.subtopic.goals?.length);
    expect(k.ziele.map((z) => z.entry.subtopic.id)).toEqual(mitZielen.map((e) => e.subtopic.id));
    expect(k.fehlt.map((e) => e.text)).toEqual(lf.fehlt ?? []);
    expect(k.listen).toEqual([]);
    expect(new Set(k.keys).size).toBe(k.keys.length);
  });

  it('zeigt Kann-Listen der Schule nach Lehrjahr und verlinkt nur bestehende Unterthemen', () => {
    const lf = getLernfeld('lf5')!;
    const listen: KannListe[] = [
      { id: 'b', lernfeld: 5, lehrjahr: 2, titel: 'Zweites', abschnitte: [{ punkte: [{ id: 'p1', text: 'B' }] }] },
      {
        id: 'a',
        lernfeld: 5,
        lehrjahr: 1,
        titel: 'Erstes',
        abschnitte: [{ titel: 'LS 5', punkte: [{ id: 'p1', text: 'A', subtopics: ['datenbanken', 'gibt-es-nicht'] }] }],
      },
      { id: 'c', lernfeld: 3, titel: 'Anderes Lernfeld', abschnitte: [{ punkte: [{ id: 'p1', text: 'C' }] }] },
    ];
    const k = kannOfLernfeld(lf, listen);
    expect(k.listen.map((l) => l.liste.id)).toEqual(['a', 'b']);
    expect(k.listen[0].gruppen[0].eintraege[0].links.map((e) => e.subtopic.id)).toEqual(['datenbanken']);
    expect(k.keys.slice(0, 2)).toEqual(['liste:a:p1', 'liste:b:p1']);
  });

  it('zählt nur Haken, die zur Liste gehören', () => {
    expect(kannStand({ a: 'x', z: 'y' }, ['a', 'b'])).toEqual({ done: 1, total: 2, fraction: 0.5 });
    expect(kannStand({}, [])).toEqual({ done: 0, total: 0, fraction: 0 });
  });

  it('hat gültige Kann-Listen der Schule', () => {
    const ids = new Set<string>();
    for (const l of KANN_LISTEN) {
      expect(ids.has(l.id), `Liste ${l.id} doppelt`).toBe(false);
      ids.add(l.id);
      expect(
        LERNFELDER.some((lf) => lf.nummer === l.lernfeld),
        `${l.id}: unbekanntes Lernfeld`,
      ).toBe(true);
      const punkte = l.abschnitte.flatMap((a) => a.punkte);
      expect(punkte.length, `${l.id}: leer`).toBeGreaterThan(0);
      expect(new Set(punkte.map((p) => p.id)).size, `${l.id}: Punkt-ids doppelt`).toBe(punkte.length);
      for (const p of punkte)
        for (const s of p.subtopics ?? []) expect(getSubtopic(s), `${l.id}/${p.id}: unbekanntes Unterthema ${s}`).toBeTruthy();
    }
  });
});
