import { describe, expect, it } from 'vitest';
import { parseExamFileName } from './archive';

describe('parseExamFileName', () => {
  it('erkennt Prüfung, Saison, Jahr und Art', () => {
    const p = parseExamFileName('AP1_Fruehjahr_2025_Aufgaben.pdf');
    expect(p).toMatchObject({ exam: 'AP1', season: 'Frühjahr', year: 2025, kind: 'aufgaben' });
    expect(p.title).toBe('AP1 Frühjahr 2025');
  });

  it('erkennt Lösungen und ordnet sie derselben Gruppe zu', () => {
    const a = parseExamFileName('AP1 Herbst 2024 Aufgabensatz.pdf');
    const l = parseExamFileName('ap1-herbst-2024-loesung.pdf');
    expect(l.kind).toBe('loesung');
    expect(a.groupKey).toBe(l.groupKey);
  });

  it('versteht Kurzformen wie FJ24', () => {
    const p = parseExamFileName('Zwischenpruefung FJ24 Lösungshinweise.pdf');
    expect(p).toMatchObject({ exam: 'AP1', season: 'Frühjahr', year: 2024, kind: 'loesung' });
  });

  it('versteht „tap_1“ (Teil-1-Prüfung) und ordnet Lösung und Aufgaben zu', () => {
    const a = parseExamFileName('bsfi_ihk_prüfung_tap_1_herbst_2024.pdf');
    const l = parseExamFileName('loesung_bsfi_ihk_prüfung_tap_1_herbst_2024.pdf');
    expect(a).toMatchObject({ exam: 'AP1', season: 'Herbst', year: 2024, kind: 'aufgaben', title: 'AP1 Herbst 2024' });
    expect(l.kind).toBe('loesung');
    expect(a.groupKey).toBe(l.groupKey);
  });

  it('unterscheidet AP2 / GA-Prüfungen', () => {
    expect(parseExamFileName('GA1_Sommer_2023.pdf').exam).toBe('AP2');
    expect(parseExamFileName('Abschlussprüfung Teil 2 Winter 2022.pdf').exam).toBe('AP2');
  });

  it('fällt bei unbekannten Namen auf einen lesbaren Titel zurück', () => {
    const p = parseExamFileName('scan_0042.pdf');
    expect(p.exam).toBe('unbekannt');
    expect(p.title).toBe('scan 0042');
    expect(p.groupKey).toBeUndefined();
  });
});
