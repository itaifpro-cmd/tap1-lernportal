import { ALL_SUBTOPICS, PARTS, cardKey, type SubtopicEntry } from '@/content';
import type { Part, Subtopic, Topic, UnitKind } from '@/content/types';
import { unitsOf } from '@/content/units';
import type { ProgressData } from '@/stores/progress';
import { addDaysISO, todayISO, type ISODate } from './dates';
import { isDue, isLearned } from './srs';

/** Fortschritt einer Einheit von 0 bis 1 */
export function unitFraction(p: ProgressData, s: Subtopic, kind: UnitKind): number {
  switch (kind) {
    case 'lektion': {
      const l = p.lessons[s.id];
      if (!l) return 0;
      if (l.completedAt) return 1;
      return l.total > 0 ? Math.min(0.9, (l.seen / l.total) * 0.9) : 0;
    }
    case 'karten': {
      if (p.decks[s.id]?.completedAt) return 1;
      const cards = s.cards ?? [];
      if (cards.length === 0) return 0;
      const learned = cards.filter((c) => isLearned(p.cards[cardKey(s.id, c.id)])).length;
      return Math.min(0.9, (learned / cards.length) * 0.9);
    }
    case 'quiz':
      return p.quizzes[s.id]?.passedAt ? 1 : 0;
  }
}

export function unitDone(p: ProgressData, s: Subtopic, kind: UnitKind): boolean {
  return unitFraction(p, s, kind) >= 1;
}

export interface Aggregate {
  /** 0 … 1 */
  fraction: number;
  doneUnits: number;
  totalUnits: number;
  doneSubtopics: number;
  totalSubtopics: number;
  /** Unterthemen mit verfügbarem Inhalt */
  availableSubtopics: number;
}

function aggregate(subtopics: Subtopic[], p: ProgressData): Aggregate {
  let sum = 0;
  let total = 0;
  let doneUnits = 0;
  let doneSubtopics = 0;
  let availableSubtopics = 0;
  for (const s of subtopics) {
    const units = unitsOf(s);
    let subDone = units.length > 0;
    if (units.some((u) => u.available)) availableSubtopics++;
    for (const u of units) {
      const f = u.available ? unitFraction(p, s, u.kind) : 0;
      sum += f;
      total += 1;
      if (f >= 1) doneUnits++;
      else subDone = false;
    }
    if (subDone) doneSubtopics++;
  }
  return {
    fraction: total > 0 ? sum / total : 0,
    doneUnits,
    totalUnits: total,
    doneSubtopics,
    totalSubtopics: subtopics.length,
    availableSubtopics,
  };
}

export const subtopicProgress = (p: ProgressData, s: Subtopic) => aggregate([s], p);
export const topicProgress = (p: ProgressData, t: Topic) => aggregate(t.subtopics, p);
export const partProgress = (p: ProgressData, part: Part) =>
  aggregate(
    part.topics.flatMap((t) => t.subtopics),
    p,
  );
export const overallProgress = (p: ProgressData) =>
  aggregate(
    PARTS.flatMap((part) => part.topics.flatMap((t) => t.subtopics)),
    p,
  );

export type SubtopicState = 'folgt' | 'neu' | 'begonnen' | 'fertig';

export function subtopicState(p: ProgressData, s: Subtopic): SubtopicState {
  const units = unitsOf(s);
  if (!units.some((u) => u.available)) return 'folgt';
  const agg = aggregate([s], p);
  if (agg.doneUnits === agg.totalUnits) return 'fertig';
  if (agg.fraction > 0) return 'begonnen';
  return 'neu';
}

export function isTopicComplete(p: ProgressData, t: Topic): boolean {
  const agg = topicProgress(p, t);
  return agg.totalUnits > 0 && agg.doneUnits === agg.totalUnits;
}

/** Nächste sinnvolle Einheit (für "Weiterlernen"), in Inhaltsreihenfolge. */
export function nextUnit(p: ProgressData): { entry: SubtopicEntry; kind: UnitKind } | undefined {
  for (const entry of ALL_SUBTOPICS) {
    for (const u of unitsOf(entry.subtopic)) {
      if (u.available && !unitDone(p, entry.subtopic, u.kind)) return { entry, kind: u.kind };
    }
  }
  return undefined;
}

/* ---------- Wiederholung ---------- */

export function dueCardKeys(p: ProgressData, today: ISODate = todayISO()): string[] {
  return Object.entries(p.cards)
    .filter(([, st]) => isDue(st, today))
    .map(([k]) => k);
}

export function openMistakeKeys(p: ProgressData): string[] {
  return Object.keys(p.mistakes);
}

/* ---------- Aktivität ---------- */

/** Aufeinanderfolgende Lerntage bis heute (heute zählt, falls schon gelernt; sonst ab gestern). */
export function streak(p: ProgressData, today: ISODate = todayISO()): number {
  const active = (d: ISODate) => {
    const a = p.activity[d];
    return !!a && (a.units > 0 || a.cards > 0 || a.questions > 0);
  };
  let day = active(today) ? today : addDaysISO(today, -1);
  let n = 0;
  while (active(day) && n < 1000) {
    n++;
    day = addDaysISO(day, -1);
  }
  return n;
}

/** Fortschritt über eine beliebige Liste von Unterthemen (z. B. ein Lernfeld) */
export const subtopicsProgress = (p: ProgressData, subtopics: Subtopic[]) => aggregate(subtopics, p);
