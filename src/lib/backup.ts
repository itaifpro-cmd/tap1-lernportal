/**
 * Sicherung des Lernstands als JSON-Datei (Export/Import).
 *
 * Alles bleibt lokal: Die Datei wird im Browser erzeugt und heruntergeladen.
 * Beim Einspielen wird sie streng geprüft – unbekannte Felder werden verworfen,
 * kaputte Einträge übersprungen, damit eine fremde oder beschädigte Datei die App
 * nicht lahmlegen kann.
 */
import type { ISODate } from '@/lib/dates';
import type { DayType, LearnDayType, Period, PeriodType, PlanConfig, Tempo } from '@/lib/planner';
import type { CardState } from '@/lib/srs';
import type {
  ActivityDay,
  ArchiveAttempt,
  DeckProgress,
  ExamAttempt,
  LastVisited,
  LessonProgress,
  Mistake,
  ProgressData,
  QuizProgress,
  TrainerStat,
} from '@/stores/progress';
import type { LearnMode, MotionPref, ThemePref } from '@/stores/settings';

export const BACKUP_APP = 'ap1-lernportal';
export const BACKUP_VERSION = 1;

export interface BackupSettings {
  theme: ThemePref;
  learnMode: LearnMode;
  motion: MotionPref;
  showPlaceholderHints: boolean;
  examDate: ISODate;
}

export interface Backup {
  app: typeof BACKUP_APP;
  version: typeof BACKUP_VERSION;
  /** ISO-Zeitstempel oder '' wenn unbekannt */
  exportedAt: string;
  progress: ProgressData;
  settings: Partial<BackupSettings>;
  plan: PlanConfig | null;
}

export type ParseResult = { ok: true; backup: Backup } | { ok: false; reason: 'json' | 'format' | 'neuer' };

/* ---------- Bausteine ---------- */

type Obj = Record<string, unknown>;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

const isObj = (x: unknown): x is Obj => !!x && typeof x === 'object' && !Array.isArray(x);
const isNum = (x: unknown): x is number => typeof x === 'number' && Number.isFinite(x);
const isStr = (x: unknown): x is string => typeof x === 'string';
const isIsoDate = (x: unknown): x is ISODate => isStr(x) && ISO_DATE.test(x);
const optStr = (x: unknown) => x === undefined || isStr(x);

function oneOf<T extends string>(x: unknown, list: readonly T[]): T | undefined {
  return isStr(x) && (list as readonly string[]).includes(x) ? (x as T) : undefined;
}

/** Behält nur Einträge, deren Wert die Prüfung besteht. */
function recordOf<T>(x: unknown, valid: (v: Obj) => boolean, validKey: (k: string) => boolean = () => true): Record<string, T> {
  if (!isObj(x)) return {};
  const out: Record<string, T> = {};
  for (const [k, v] of Object.entries(x)) {
    if (validKey(k) && isObj(v) && valid(v)) out[k] = v as T;
  }
  return out;
}

/** Behält nur Einträge mit einem Text als Wert (z. B. Zeitstempel). */
function stampsOf(x: unknown, validKey: (k: string) => boolean = () => true): Record<string, string> {
  if (!isObj(x)) return {};
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(x)) {
    if (validKey(k) && isStr(v)) out[k] = v;
  }
  return out;
}

function listOf<T>(x: unknown, valid: (v: Obj) => boolean): T[] {
  return Array.isArray(x) ? (x.filter((v) => isObj(v) && valid(v)) as T[]) : [];
}

const numArray = (x: unknown) => Array.isArray(x) && x.every(isNum);

/* ---------- Prüfungen je Datentyp ---------- */

const validLesson = (v: Obj) => isNum(v.seen) && isNum(v.total) && optStr(v.completedAt);
const validDeck = (v: Obj) => isNum(v.sessions) && optStr(v.completedAt);
const validCard = (v: Obj) => isNum(v.box) && isIsoDate(v.due) && isNum(v.reviews) && isNum(v.lapses);
const validQuiz = (v: Obj) => isNum(v.best) && isNum(v.last) && isNum(v.attempts) && isStr(v.lastAt) && optStr(v.passedAt);
const validMistake = (v: Obj) => isNum(v.count) && isStr(v.lastAt) && isNum(v.streak);
const validActivity = (v: Obj) => isNum(v.minutes) && isNum(v.units) && isNum(v.cards) && isNum(v.questions);
const validExam = (v: Obj) =>
  isStr(v.id) && isStr(v.examId) && isStr(v.date) && isNum(v.points) && isNum(v.max) && numArray(v.perTask) && isNum(v.durationSec);
const validArchive = (v: Obj) => isStr(v.id) && isStr(v.label) && isStr(v.date) && isNum(v.points) && isNum(v.max) && numArray(v.perTask);
const validTrainer = (v: Obj) => isNum(v.best) && isNum(v.sessions) && isStr(v.lastAt);

export function sanitizeProgress(x: unknown): ProgressData {
  const p = isObj(x) ? x : {};
  const last =
    isObj(p.last) && isStr(p.last.href) && p.last.href.startsWith('/') && isStr(p.last.title) && isStr(p.last.at)
      ? (p.last as unknown as LastVisited)
      : undefined;
  return {
    lessons: recordOf<LessonProgress>(p.lessons, validLesson),
    decks: recordOf<DeckProgress>(p.decks, validDeck),
    cards: recordOf<CardState>(p.cards, validCard),
    quizzes: recordOf<QuizProgress>(p.quizzes, validQuiz),
    mistakes: recordOf<Mistake>(p.mistakes, validMistake),
    activity: recordOf<ActivityDay>(p.activity, validActivity, (k) => ISO_DATE.test(k)),
    exams: listOf<ExamAttempt>(p.exams, validExam),
    archive: listOf<ArchiveAttempt>(p.archive, validArchive),
    trainers: recordOf<TrainerStat>(p.trainers, validTrainer),
    kann: stampsOf(p.kann, (k) => k.length <= 200 && /^(liste|ziel|fehlt):/.test(k)),
    last,
  };
}

const DAY_TYPES: readonly DayType[] = ['arbeit', 'schule', 'frei', 'lerntag', 'aus'];
const LEARN_DAY_TYPES: readonly LearnDayType[] = ['arbeit', 'schule', 'frei', 'lerntag'];
const PERIOD_TYPES: readonly PeriodType[] = ['schule', 'lerntag', 'aus'];
const TEMPOS: readonly Tempo[] = ['entspannt', 'ausgewogen', 'intensiv'];

export function sanitizePlan(x: unknown): PlanConfig | null {
  if (!isObj(x) || x.version !== 1) return null;
  const { start, weekPattern, learnDays } = x;
  const tempo = oneOf(x.tempo, TEMPOS);
  if (!isIsoDate(start) || !tempo) return null;
  if (!Array.isArray(weekPattern) || weekPattern.length !== 7 || !weekPattern.every((d) => oneOf(d, DAY_TYPES))) return null;
  if (!Array.isArray(learnDays) || learnDays.length !== 7 || !learnDays.every((b) => typeof b === 'boolean')) return null;

  const periods = listOf<Period>(
    x.periods,
    (p) => isStr(p.id) && !!oneOf(p.type, PERIOD_TYPES) && isIsoDate(p.from) && isIsoDate(p.to) && p.from <= p.to && optStr(p.label),
  );

  let customMinutes: PlanConfig['customMinutes'];
  if (isObj(x.customMinutes)) {
    customMinutes = {};
    for (const [k, v] of Object.entries(x.customMinutes)) {
      const type = oneOf(k, LEARN_DAY_TYPES);
      if (type && isNum(v) && v >= 0 && v <= 720) customMinutes[type] = Math.round(v);
    }
  }

  const overrides: Record<ISODate, DayType> = {};
  if (isObj(x.overrides)) {
    for (const [k, v] of Object.entries(x.overrides)) {
      const type = oneOf(v, DAY_TYPES);
      if (ISO_DATE.test(k) && type) overrides[k] = type;
    }
  }

  const endspurt = x.endspurtDays;
  return {
    version: 1,
    start,
    weekPattern: weekPattern as DayType[],
    learnDays: learnDays as boolean[],
    periods,
    tempo,
    ...(customMinutes ? { customMinutes } : {}),
    weeklyBuffer: x.weeklyBuffer !== false,
    endspurtDays: isNum(endspurt) && Number.isInteger(endspurt) && endspurt >= 0 && endspurt <= 30 ? endspurt : 10,
    overrides,
  };
}

export function sanitizeSettings(x: unknown): Partial<BackupSettings> {
  if (!isObj(x)) return {};
  const out: Partial<BackupSettings> = {};
  const theme = oneOf(x.theme, ['system', 'light', 'dark'] as const);
  const learnMode = oneOf(x.learnMode, ['interaktiv', 'fokus'] as const);
  const motion = oneOf(x.motion, ['auto', 'reduziert'] as const);
  if (theme) out.theme = theme;
  if (learnMode) out.learnMode = learnMode;
  if (motion) out.motion = motion;
  if (typeof x.showPlaceholderHints === 'boolean') out.showPlaceholderHints = x.showPlaceholderHints;
  if (isIsoDate(x.examDate)) out.examDate = x.examDate;
  return out;
}

/* ---------- Öffentliche API ---------- */

export function buildBackup(
  progress: ProgressData,
  settings: BackupSettings,
  plan: PlanConfig | null,
  now: Date = new Date(),
): Backup {
  return { app: BACKUP_APP, version: BACKUP_VERSION, exportedAt: now.toISOString(), progress, settings, plan };
}

export function parseBackup(text: string): ParseResult {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return { ok: false, reason: 'json' };
  }
  if (!isObj(raw) || raw.app !== BACKUP_APP || !isNum(raw.version) || !isObj(raw.progress)) return { ok: false, reason: 'format' };
  if (raw.version > BACKUP_VERSION) return { ok: false, reason: 'neuer' };
  if (raw.version !== BACKUP_VERSION) return { ok: false, reason: 'format' };
  const exportedAt = isStr(raw.exportedAt) && !Number.isNaN(Date.parse(raw.exportedAt)) ? raw.exportedAt : '';
  return {
    ok: true,
    backup: {
      app: BACKUP_APP,
      version: BACKUP_VERSION,
      exportedAt,
      progress: sanitizeProgress(raw.progress),
      settings: sanitizeSettings(raw.settings),
      plan: sanitizePlan(raw.plan),
    },
  };
}

export interface BackupSummary {
  lessons: number;
  decks: number;
  quizzes: number;
  cards: number;
  exams: number;
  days: number;
  kann: number;
  hasPlan: boolean;
}

/** Kurzüberblick, damit man vor dem Einspielen sieht, was drin ist. */
export function summarizeBackup(b: Pick<Backup, 'progress' | 'plan'>): BackupSummary {
  const p = b.progress;
  return {
    lessons: Object.values(p.lessons).filter((l) => l.completedAt).length,
    decks: Object.values(p.decks).filter((d) => d.completedAt).length,
    quizzes: Object.values(p.quizzes).filter((q) => q.passedAt).length,
    cards: Object.keys(p.cards).length,
    exams: p.exams.length + p.archive.length,
    days: Object.keys(p.activity).length,
    kann: Object.keys(p.kann).length,
    hasPlan: !!b.plan,
  };
}
