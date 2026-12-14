import { describe, expect, it } from 'vitest';
import { ALL_SUBTOPICS, MOCK_EXAMS, PARTS } from './index';
import type { Block, Question } from './types';
import { hasAnyContent } from './units';
import { isIllustration, lernfeldIllustration, partIllustration, topicIllustration } from '@/illustrations/registry';
import { LERNFELDER, LERNFELD_ZUORDNUNG } from './lernfelder';

const DIAGRAMS = ['pestle', 'osi', 'bit-schalter', 'subnetz', 'cia', 'pdca', 'backup-arten'];

function checkQuestion(q: Question, where: string) {
  expect(q.id, `${where}: Frage ohne id`).toBeTruthy();
  expect(q.prompt.trim().length, `${where}/${q.id}: leere Frage`).toBeGreaterThan(5);
  switch (q.type) {
    case 'single':
      expect(q.options.length, `${where}/${q.id}: zu wenige Optionen`).toBeGreaterThanOrEqual(2);
      expect(q.answer, `${where}/${q.id}: answer außerhalb`).toBeLessThan(q.options.length);
      break;
    case 'multi':
      expect(q.answer.length, `${where}/${q.id}: keine richtige Antwort`).toBeGreaterThan(0);
      q.answer.forEach((a) => expect(a, `${where}/${q.id}: answer außerhalb`).toBeLessThan(q.options.length));
      break;
    case 'reihenfolge':
      expect(q.items.length, `${where}/${q.id}: zu wenige Elemente`).toBeGreaterThanOrEqual(3);
      break;
    case 'zuordnung': {
      expect(q.pairs.length, `${where}/${q.id}: zu wenige Paare`).toBeGreaterThanOrEqual(2);
      const rights = new Set(q.pairs.map((p) => p.right));
      expect(rights.size, `${where}/${q.id}: rechte Seiten müssen eindeutig sein`).toBe(q.pairs.length);
      break;
    }
    case 'zahl':
      expect(Number.isFinite(q.answer), `${where}/${q.id}: keine Zahl`).toBe(true);
      break;
    case 'freitext':
      expect(q.modelAnswer.length, `${where}/${q.id}: Musterlösung fehlt`).toBeGreaterThan(5);
      break;
    case 'wahr-falsch':
      break;
  }
}

function checkBlock(b: Block, where: string) {
  if (b.type === 'diagramm') expect(DIAGRAMS, `${where}: unbekanntes Diagramm ${b.id}`).toContain(b.id);
  if (b.type === 'check') checkQuestion(b.question, where);
  if (b.type === 'tabelle') b.rows.forEach((r) => expect(r.length, `${where}: Tabellenzeile passt nicht zum Kopf`).toBe(b.head.length));
  if (b.type === 'eselsbruecke') expect(b.parts.length).toBeGreaterThan(1);
}

describe('Inhalte', () => {
  it('hat genau drei Teile', () => {
    expect(PARTS).toHaveLength(3);
  });

  it('verwendet eindeutige IDs', () => {
    const ids = new Set<string>();
    for (const p of PARTS) {
      for (const t of p.topics) {
        expect(ids.has(t.id), `Doppelte Themen-ID ${t.id}`).toBe(false);
        ids.add(t.id);
        for (const s of t.subtopics) {
          expect(ids.has(s.id), `Doppelte Unterthemen-ID ${s.id}`).toBe(false);
          ids.add(s.id);
          const cardIds = new Set<string>();
          s.cards?.forEach((c) => {
            expect(cardIds.has(c.id), `${s.id}: doppelte Karten-ID ${c.id}`).toBe(false);
            cardIds.add(c.id);
          });
          const qIds = new Set<string>();
          s.quiz?.questions.forEach((q) => {
            expect(qIds.has(q.id), `${s.id}: doppelte Frage-ID ${q.id}`).toBe(false);
            qIds.add(q.id);
          });
        }
      }
    }
  });

  it('hat je Unterthema eindeutige Lernziele (daran hängen die Haken der Kann-Listen)', () => {
    for (const e of ALL_SUBTOPICS) {
      const goals = (e.subtopic.goals ?? []).map((g) => g.trim().replace(/\s+/g, ' ').toLowerCase());
      expect(new Set(goals).size, `${e.subtopic.id}: Lernziel doppelt`).toBe(goals.length);
    }
  });

  it('hat gültige Folien, Karten und Fragen', () => {
    for (const { subtopic: s } of ALL_SUBTOPICS) {
      s.lesson?.slides.forEach((slide, i) => {
        expect(slide.blocks.length, `${s.id}: Folie ${i + 1} ist leer`).toBeGreaterThan(0);
        slide.blocks.forEach((b) => checkBlock(b, `${s.id} Folie ${i + 1}`));
      });
      s.cards?.forEach((c) => {
        expect(c.front.length, `${s.id}/${c.id}`).toBeGreaterThan(3);
        expect(c.back.length, `${s.id}/${c.id}`).toBeGreaterThan(1);
      });
      s.quiz?.questions.forEach((q) => checkQuestion(q, s.id));
    }
  });

  it('hat gültige Probeklausuren', () => {
    for (const exam of MOCK_EXAMS) {
      if (exam.tasks.length === 0) continue;
      const total = exam.tasks.flatMap((t) => t.subtasks).reduce((sum, st) => sum + st.points, 0);
      expect(total, `${exam.id}: Punktsumme`).toBe(100);
      exam.tasks.forEach((t) =>
        t.subtasks.forEach((st) => {
          expect(st.solution.length, `${exam.id}/${t.id}${st.id}: Lösung fehlt`).toBeGreaterThan(3);
          if (st.kind === 'zahl') expect(typeof st.answer, `${exam.id}/${t.id}${st.id}: Zahl fehlt`).toBe('number');
        }),
      );
    }
  });

  it('verweist nur auf vorhandene Illustrationen', () => {
    for (const p of PARTS) {
      if (p.illustration) expect(isIllustration(p.illustration), `${p.id}: unbekannte Illustration ${p.illustration}`).toBe(true);
      expect(partIllustration(p), `${p.id}: Teil ohne eigene Illustration`).not.toBe('thema');
      for (const t of p.topics) {
        if (t.illustration) expect(isIllustration(t.illustration), `${t.id}: unbekannte Illustration ${t.illustration}`).toBe(true);
      }
    }
    // Neue Themen ohne eigene Illustration zeigen ein Buch. Das ist erlaubt, wird aber gemeldet.
    const ohne = PARTS.flatMap((p) => p.topics).filter((t) => topicIllustration(t) === 'thema');
    if (ohne.length) console.log(`Themen ohne eigene Illustration (zeigen ein Buch): ${ohne.map((t) => t.id).join(', ')}`);
  });

  it('Inhaltsstatus (Übersicht)', () => {
    const rows = ALL_SUBTOPICS.map(({ part, subtopic: s }) => ({
      teil: part.number,
      id: s.id,
      status: s.status,
      inhalt: hasAnyContent(s) ? 'ja' : 'folgt',
      folien: s.lesson?.slides.length ?? 0,
      karten: s.cards?.length ?? 0,
      fragen: s.quiz?.questions.length ?? 0,
    }));
    const placeholder = rows.filter((r) => r.status === 'platzhalter').length;
    console.table(rows);
    console.log(`${placeholder} von ${rows.length} Unterthemen sind Platzhalter und werden ersetzt.`);
    expect(rows.length).toBeGreaterThan(0);
  });
});

describe('Lernfelder', () => {
  it('zeigt für jedes Lernfeld eine vorhandene Illustration', () => {
    for (const lf of LERNFELDER) {
      expect(isIllustration(lf.illustration), `${lf.id}: unbekannte Illustration ${lf.illustration}`).toBe(true);
      expect(lernfeldIllustration(lf), `${lf.id}: Lernfeld ohne Illustration`).not.toBe('thema');
    }
  });

  it('ordnet jedem Unterthema mindestens ein Lernfeld zu', () => {
    for (const e of ALL_SUBTOPICS) {
      expect(LERNFELD_ZUORDNUNG[e.subtopic.id]?.length ?? 0, `Unterthema ${e.subtopic.id} ohne Lernfeld`).toBeGreaterThan(0);
    }
  });

  it('kennt nur bestehende Unterthemen und Lernfelder', () => {
    const ids = new Set(ALL_SUBTOPICS.map((e) => e.subtopic.id));
    const nummern = new Set(LERNFELDER.map((lf) => lf.nummer));
    for (const [id, lfs] of Object.entries(LERNFELD_ZUORDNUNG)) {
      expect(ids.has(id), `Zuordnung für unbekanntes Unterthema ${id}`).toBe(true);
      lfs.forEach((n) => expect(nummern.has(n), `${id}: unbekanntes Lernfeld ${n}`).toBe(true));
      expect(new Set(lfs).size, `${id}: Lernfeld doppelt`).toBe(lfs.length);
    }
  });
});
