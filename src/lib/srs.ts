import { addDaysISO, type ISODate } from './dates';

/**
 * Spaced Repetition nach dem Leitner-Prinzip.
 * Box 0 = neu/noch nicht gelernt, Box 1–5 = gelernt mit wachsendem Abstand.
 */
export interface CardState {
  box: number;
  due: ISODate;
  reviews: number;
  lapses: number;
  last?: ISODate;
}

export type Rating = 'nochmal' | 'schwer' | 'gut';

/** Abstand in Tagen je Box */
export const INTERVALS = [0, 1, 3, 7, 14, 30] as const;
export const MAX_BOX = 5;

export function rateCard(
  prev: CardState | undefined,
  rating: Rating,
  today: ISODate,
  examDate?: ISODate,
): CardState {
  const prevBox = prev?.box ?? 0;
  let box: number;
  let days: number;
  let lapses = prev?.lapses ?? 0;

  if (rating === 'nochmal') {
    box = prevBox === 0 ? 0 : 1;
    days = 0;
    if (prevBox > 0) lapses += 1;
  } else if (rating === 'schwer') {
    box = Math.max(1, prevBox);
    days = Math.max(1, Math.floor(INTERVALS[box] / 2));
  } else {
    box = Math.min(MAX_BOX, prevBox + 1);
    days = INTERVALS[box];
  }

  let due = addDaysISO(today, days);
  // Vor der Prüfung soll jede Karte mindestens einmal wiederholt werden.
  if (examDate && days > 0) {
    const dayBefore = addDaysISO(examDate, -1);
    if (due > dayBefore && today < dayBefore) due = dayBefore;
  }

  return { box, due, reviews: (prev?.reviews ?? 0) + 1, lapses, last: today };
}

export function isLearned(state: CardState | undefined): boolean {
  return !!state && state.box >= 1;
}

export function isDue(state: CardState | undefined, today: ISODate): boolean {
  return !!state && state.box >= 1 && state.due <= today;
}

export const BOX_LABEL = ['Neu', 'Frisch', 'Gefestigt', 'Sicher', 'Stark', 'Gemeistert'] as const;
