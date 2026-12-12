import type { Subtopic, UnitKind } from './types';

export interface UnitInfo {
  kind: UnitKind;
  /** false = Inhalt folgt noch (nur geschätzte Dauer) */
  available: boolean;
  minutes: number;
  /** Anzahl Folien / Karten / Fragen */
  count: number;
}

export const UNIT_ORDER: UnitKind[] = ['lektion', 'karten', 'quiz'];

export const UNIT_LABEL: Record<UnitKind, string> = {
  lektion: 'Lektion',
  karten: 'Lernkarten',
  quiz: 'Quiz',
};

export const UNIT_VERB: Record<UnitKind, string> = {
  lektion: 'Verstehen',
  karten: 'Einprägen',
  quiz: 'Prüfen',
};

const DEFAULT_ESTIMATE: Record<UnitKind, number> = { lektion: 15, karten: 8, quiz: 8 };

export function hasAnyContent(s: Subtopic): boolean {
  return Boolean(s.lesson?.slides.length || s.cards?.length || s.quiz?.questions.length);
}

/**
 * Einheiten eines Unterthemas.
 * - Ohne jeglichen Inhalt: alle drei Einheiten als "folgt" mit geschätzter Dauer (für den Lernplan).
 * - Mit Inhalt: nur die tatsächlich vorhandenen Einheiten.
 */
export function unitsOf(s: Subtopic): UnitInfo[] {
  if (!hasAnyContent(s)) {
    return UNIT_ORDER.map((kind) => ({
      kind,
      available: false,
      minutes: s.estimate?.[kind] ?? DEFAULT_ESTIMATE[kind],
      count: 0,
    }));
  }
  const units: UnitInfo[] = [];
  const slides = s.lesson?.slides.length ?? 0;
  if (slides > 0) {
    units.push({ kind: 'lektion', available: true, minutes: Math.max(5, Math.ceil(slides * 1.4)), count: slides });
  }
  const cards = s.cards?.length ?? 0;
  if (cards > 0) {
    units.push({ kind: 'karten', available: true, minutes: Math.max(4, Math.ceil(cards * 0.6) + 2), count: cards });
  }
  const questions = s.quiz?.questions.length ?? 0;
  if (questions > 0) {
    units.push({ kind: 'quiz', available: true, minutes: Math.max(4, Math.ceil(questions * 1.3) + 1), count: questions });
  }
  return units;
}

export function subtopicMinutes(s: Subtopic): number {
  return unitsOf(s).reduce((sum, u) => sum + u.minutes, 0);
}
