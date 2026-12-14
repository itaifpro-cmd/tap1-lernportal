import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { todayISO, type ISODate } from '@/lib/dates';
import { rateCard, type CardState, type Rating } from '@/lib/srs';
import { useSettings } from './settings';

export interface LessonProgress {
  /** Anzahl gesehener Folien (höchster erreichter Index + 1) */
  seen: number;
  total: number;
  completedAt?: string;
}

export interface DeckProgress {
  sessions: number;
  completedAt?: string;
}

export interface QuizProgress {
  best: number;
  last: number;
  attempts: number;
  lastAt: string;
  passedAt?: string;
}

/** Falsch beantwortete Frage im Fehlerheft. Gilt als gelöst nach 2 richtigen Antworten in Folge. */
export interface Mistake {
  count: number;
  lastAt: string;
  streak: number;
}

export interface ActivityDay {
  minutes: number;
  units: number;
  cards: number;
  questions: number;
}

export interface ExamAttempt {
  id: string;
  examId: string;
  date: string;
  points: number;
  max: number;
  perTask: number[];
  durationSec: number;
}

export interface ArchiveAttempt {
  id: string;
  label: string;
  date: string;
  points: number;
  max: number;
  perTask: number[];
}

export interface TrainerStat {
  best: number;
  sessions: number;
  lastAt: string;
}

export interface LastVisited {
  href: string;
  title: string;
  subtitle?: string;
  at: string;
}

export interface ProgressData {
  lessons: Record<string, LessonProgress>;
  decks: Record<string, DeckProgress>;
  cards: Record<string, CardState>;
  quizzes: Record<string, QuizProgress>;
  mistakes: Record<string, Mistake>;
  activity: Record<ISODate, ActivityDay>;
  exams: ExamAttempt[];
  archive: ArchiveAttempt[];
  trainers: Record<string, TrainerStat>;
  /** Kann-Listen: abgehakte Punkte („kann ich“), Schlüssel siehe src/lib/kann.ts, Wert = Zeitstempel */
  kann: Record<string, string>;
  last?: LastVisited;
}

interface ProgressActions {
  markSlide: (subtopicId: string, index: number, total: number) => void;
  completeLesson: (subtopicId: string, total: number, minutes: number) => void;
  rate: (cardKey: string, rating: Rating) => void;
  completeDeck: (subtopicId: string, minutes: number) => void;
  recordQuiz: (
    subtopicId: string,
    percent: number,
    passPercent: number,
    results: { key: string; correct: boolean }[],
    minutes: number,
  ) => void;
  recordPractice: (results: { key: string; correct: boolean }[], minutes: number) => void;
  addExamAttempt: (a: Omit<ExamAttempt, 'id' | 'date'>) => void;
  addArchiveAttempt: (a: Omit<ArchiveAttempt, 'id' | 'date'>) => void;
  recordTrainer: (trainerId: string, percent: number, minutes: number) => void;
  setLast: (l: Omit<LastVisited, 'at'>) => void;
  toggleKann: (key: string) => void;
  importData: (data: Partial<ProgressData>) => void;
  reset: () => void;
}

export type ProgressState = ProgressData & ProgressActions;

const EMPTY: ProgressData = {
  lessons: {},
  decks: {},
  cards: {},
  quizzes: {},
  mistakes: {},
  activity: {},
  exams: [],
  archive: [],
  trainers: {},
  kann: {},
  last: undefined,
};

function bumpActivity(
  activity: Record<ISODate, ActivityDay>,
  delta: Partial<ActivityDay>,
): Record<ISODate, ActivityDay> {
  const day = todayISO();
  const cur = activity[day] ?? { minutes: 0, units: 0, cards: 0, questions: 0 };
  return {
    ...activity,
    [day]: {
      minutes: cur.minutes + (delta.minutes ?? 0),
      units: cur.units + (delta.units ?? 0),
      cards: cur.cards + (delta.cards ?? 0),
      questions: cur.questions + (delta.questions ?? 0),
    },
  };
}

function applyMistakes(
  mistakes: Record<string, Mistake>,
  results: { key: string; correct: boolean }[],
): Record<string, Mistake> {
  const next = { ...mistakes };
  const now = new Date().toISOString();
  for (const r of results) {
    const m = next[r.key];
    if (!r.correct) {
      next[r.key] = { count: (m?.count ?? 0) + 1, lastAt: now, streak: 0 };
    } else if (m) {
      const streak = m.streak + 1;
      if (streak >= 2) delete next[r.key];
      else next[r.key] = { ...m, streak };
    }
  }
  return next;
}

const uid = () => Math.random().toString(36).slice(2, 10);

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => ({
      ...EMPTY,

      markSlide: (subtopicId, index, total) => {
        const cur = get().lessons[subtopicId];
        const seen = Math.max(cur?.seen ?? 0, index + 1);
        if (cur && cur.seen === seen && cur.total === total) return;
        set({ lessons: { ...get().lessons, [subtopicId]: { ...cur, seen, total } } });
      },

      completeLesson: (subtopicId, total, minutes) => {
        const cur = get().lessons[subtopicId];
        set({
          lessons: {
            ...get().lessons,
            [subtopicId]: { seen: total, total, completedAt: cur?.completedAt ?? new Date().toISOString() },
          },
          activity: bumpActivity(get().activity, { minutes, units: cur?.completedAt ? 0 : 1 }),
        });
      },

      rate: (cardKey, rating) => {
        const today = todayISO();
        const examDate = useSettings.getState().examDate;
        const next = rateCard(get().cards[cardKey], rating, today, examDate);
        set({
          cards: { ...get().cards, [cardKey]: next },
          activity: bumpActivity(get().activity, { cards: 1, minutes: 0.4 }),
        });
      },

      completeDeck: (subtopicId, minutes) => {
        const cur = get().decks[subtopicId];
        set({
          decks: {
            ...get().decks,
            [subtopicId]: {
              sessions: (cur?.sessions ?? 0) + 1,
              completedAt: cur?.completedAt ?? new Date().toISOString(),
            },
          },
          activity: bumpActivity(get().activity, { units: cur?.completedAt ? 0 : 1, minutes: minutes * 0.3 }),
        });
      },

      recordQuiz: (subtopicId, percent, passPercent, results, minutes) => {
        const cur = get().quizzes[subtopicId];
        const passed = percent >= passPercent;
        const now = new Date().toISOString();
        set({
          quizzes: {
            ...get().quizzes,
            [subtopicId]: {
              best: Math.max(cur?.best ?? 0, percent),
              last: percent,
              attempts: (cur?.attempts ?? 0) + 1,
              lastAt: now,
              passedAt: cur?.passedAt ?? (passed ? now : undefined),
            },
          },
          mistakes: applyMistakes(get().mistakes, results),
          activity: bumpActivity(get().activity, {
            questions: results.length,
            minutes,
            units: passed && !cur?.passedAt ? 1 : 0,
          }),
        });
      },

      recordPractice: (results, minutes) => {
        set({
          mistakes: applyMistakes(get().mistakes, results),
          activity: bumpActivity(get().activity, { questions: results.length, minutes }),
        });
      },

      addExamAttempt: (a) => {
        set({
          exams: [...get().exams, { ...a, id: uid(), date: new Date().toISOString() }],
          activity: bumpActivity(get().activity, { minutes: a.durationSec / 60, units: 1 }),
        });
      },

      addArchiveAttempt: (a) => {
        set({
          archive: [...get().archive, { ...a, id: uid(), date: new Date().toISOString() }],
          activity: bumpActivity(get().activity, { minutes: 90, units: 1 }),
        });
      },

      recordTrainer: (trainerId, percent, minutes) => {
        const cur = get().trainers[trainerId];
        set({
          trainers: {
            ...get().trainers,
            [trainerId]: {
              best: Math.max(cur?.best ?? 0, percent),
              sessions: (cur?.sessions ?? 0) + 1,
              lastAt: new Date().toISOString(),
            },
          },
          activity: bumpActivity(get().activity, { minutes }),
        });
      },

      setLast: (l) => set({ last: { ...l, at: new Date().toISOString() } }),

      toggleKann: (key) => {
        const next = { ...get().kann };
        if (next[key]) delete next[key];
        else next[key] = new Date().toISOString();
        set({ kann: next });
      },

      importData: (data) => set({ ...EMPTY, ...data }),

      reset: () => set({ ...EMPTY }),
    }),
    {
      name: 'ap1:progress',
      version: 2,
      // v1 → v2: Haken der Kann-Listen (`kann`) kommen leer dazu, alles andere bleibt.
      migrate: (persisted) => {
        const s: ProgressData = { ...EMPTY, ...(persisted as Partial<ProgressData>) };
        return { ...s, last: s.last };
      },
      partialize: (s) => {
        const { lessons, decks, cards, quizzes, mistakes, activity, exams, archive, trainers, kann, last } = s;
        return { lessons, decks, cards, quizzes, mistakes, activity, exams, archive, trainers, kann, last };
      },
    },
  ),
);
