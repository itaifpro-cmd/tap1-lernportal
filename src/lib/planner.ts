/**
 * Lernplan-Algorithmus
 * ====================
 * Verteilt alle Lerneinheiten (Lektion → Lernkarten → Quiz je Unterthema) auf die Tage bis zur Prüfung.
 *
 * Grundideen (siehe docs/DIDAKTIK.md):
 * - Tagesbudget hängt vom Tagestyp ab: Betriebstag (8 h Arbeit) < Schultag (5 h Schule) < freier Tag < Lerntag.
 * - 15 % jedes Lerntags bleiben für Wiederholungen (Lernkarten, Fehlerheft) frei – mindestens 5 Minuten.
 * - Wöchentlicher Puffertag (der kürzeste Lerntag der Woche): kein neuer Stoff, nur Nachholen und Wiederholen.
 * - Endspurt vor der Prüfung: Probeklausuren, Schwächen, Wiederholung – kein neuer Stoff.
 * - Interleaving: Themen der drei Teile wechseln sich ab (Thema für Thema), innerhalb eines Unterthemas bleibt
 *   die Reihenfolge Lektion → Karten → Quiz. Das Quiz liegt frühestens am Tag nach der Lektion (Abrufen mit Abstand).
 * - Vorhandene Inhalte werden vor noch fehlenden Inhalten („folgt“) eingeplant.
 */
import { addDaysISO, diffDaysISO, eachDayISO, isoWeekKey, isoWeekday, type ISODate } from './dates';
import type { UnitKind } from '@/content/types';

export type DayType = 'arbeit' | 'schule' | 'frei' | 'lerntag' | 'aus';
export type LearnDayType = Exclude<DayType, 'aus'>;
export type Tempo = 'entspannt' | 'ausgewogen' | 'intensiv';

export const DAY_TYPE_LABEL: Record<DayType, string> = {
  arbeit: 'Betrieb',
  schule: 'Schule',
  frei: 'Frei',
  lerntag: 'Lerntag',
  aus: 'Kein Lernen',
};

export const DAY_TYPE_HINT: Record<DayType, string> = {
  arbeit: 'Arbeitstag im Betrieb (ca. 8 Std.) – kurze Einheit am Abend',
  schule: 'Berufsschultag (ca. 5 Std. Unterricht) – mittlere Einheit',
  frei: 'Freier Tag, z. B. Wochenende – längere Einheit mit Pausen',
  lerntag: 'Freistellung zum Lernen – viel Zeit, in Blöcken lernen',
  aus: 'Urlaub, Krankheit oder bewusst frei – keine Einheiten',
};

/** Minuten pro Tagestyp je Tempo. Forschungsbasis: verteiltes Lernen in Blöcken von 25–45 Minuten. */
export const TEMPO_MINUTES: Record<Tempo, Record<LearnDayType, number>> = {
  entspannt: { arbeit: 20, schule: 40, frei: 45, lerntag: 150 },
  ausgewogen: { arbeit: 30, schule: 60, frei: 75, lerntag: 240 },
  intensiv: { arbeit: 45, schule: 90, frei: 120, lerntag: 300 },
};

export const TEMPO_LABEL: Record<Tempo, string> = {
  entspannt: 'Entspannt',
  ausgewogen: 'Ausgewogen',
  intensiv: 'Intensiv',
};

export type PeriodType = 'schule' | 'lerntag' | 'aus';

export interface Period {
  id: string;
  type: PeriodType;
  from: ISODate;
  to: ISODate;
  label?: string;
}

export interface PlanConfig {
  version: 1;
  /** Ab wann geplant wird (Einheiten, die vorher erledigt wurden, sind nicht mehr Teil des Plans) */
  start: ISODate;
  /** Tagestyp je Wochentag (Mo … So), z. B. Mo–Fr Betrieb, Sa/So frei */
  weekPattern: DayType[];
  /** An welchen Wochentagen gelernt wird (Mo … So) */
  learnDays: boolean[];
  periods: Period[];
  tempo: Tempo;
  /** Eigene Minuten statt Tempo-Vorgabe */
  customMinutes?: Partial<Record<LearnDayType, number>>;
  weeklyBuffer: boolean;
  /** Tage vor der Prüfung ohne neuen Stoff (Endspurt) */
  endspurtDays: number;
  /** Einzelne Tage, die abweichen */
  overrides: Record<ISODate, DayType>;
}

export const DEFAULT_WEEK: DayType[] = ['arbeit', 'arbeit', 'arbeit', 'arbeit', 'arbeit', 'frei', 'frei'];

export function defaultConfig(today: ISODate): PlanConfig {
  return {
    version: 1,
    start: today,
    weekPattern: [...DEFAULT_WEEK],
    learnDays: [true, true, true, true, true, true, false],
    periods: [],
    tempo: 'ausgewogen',
    weeklyBuffer: true,
    // 10 Tage = zwei Wochenenden, damit beide Probeklausuren auf lange Tage fallen können
    endspurtDays: 10,
    overrides: {},
  };
}

/* ---------- Einheiten ---------- */

export interface PlannerUnit {
  /** `${subtopicId}:${kind}` */
  id: string;
  subtopicId: string;
  topicId: string;
  partNumber: number;
  kind: UnitKind;
  minutes: number;
  /** false = Inhalt folgt noch (geschätzte Dauer) */
  available: boolean;
  /** Erledigt am (lokales Datum) */
  doneOn?: ISODate;
}

/**
 * Reihenfolge: Themen der Teile im Reißverschluss (Teil 1 Thema 1, Teil 2 Thema 1, Teil 3 Thema 1, Teil 1 Thema 2 …),
 * vorhandene Inhalte zuerst.
 */
export function interleave(units: PlannerUnit[]): PlannerUnit[] {
  const byPart = new Map<number, Map<string, PlannerUnit[]>>();
  for (const u of units) {
    const topics = byPart.get(u.partNumber) ?? new Map<string, PlannerUnit[]>();
    topics.set(u.topicId, [...(topics.get(u.topicId) ?? []), u]);
    byPart.set(u.partNumber, topics);
  }
  const parts = [...byPart.keys()].sort((a, b) => a - b).map((p) => [...byPart.get(p)!.values()]);
  const out: PlannerUnit[] = [];
  const maxTopics = Math.max(0, ...parts.map((t) => t.length));
  for (let i = 0; i < maxTopics; i++) for (const topics of parts) if (topics[i]) out.push(...topics[i]);
  return out;
}

/* ---------- Plan ---------- */

export type DayRole = 'lernen' | 'puffer' | 'endspurt' | 'vortag' | 'pruefung' | 'frei' | 'vorbei';

export type PlanItem =
  | { kind: 'unit'; unit: PlannerUnit; overflow?: boolean }
  | { kind: 'review'; minutes: number }
  | { kind: 'catchup'; minutes: number }
  | { kind: 'mock'; index: number; minutes: number }
  | { kind: 'weak'; minutes: number };

export interface PlanDay {
  date: ISODate;
  type: DayType;
  role: DayRole;
  capacity: number;
  items: PlanItem[];
  /** Geplante Minuten für neuen Stoff */
  unitMinutes: number;
}

export interface Plan {
  days: PlanDay[];
  /** Einheiten ohne Platz (Plan zu knapp) */
  unscheduled: PlannerUnit[];
  totalUnitMinutes: number;
  capacityNew: number;
  /** Letzter Tag mit neuem Stoff */
  contentEnd?: ISODate;
  examDate: ISODate;
  endspurtStart?: ISODate;
  /** Tage mit Überlauf in Puffer/Endspurt */
  overflowMinutes: number;
}

export const MOCK_MINUTES = 120; // 90 Min. Prüfung + 30 Min. Selbstbewertung
const REVIEW_SHARE = 0.15;
const MIN_REVIEW = 5;
const OVERSHOOT = 5;

export function minutesFor(cfg: PlanConfig, type: DayType): number {
  if (type === 'aus') return 0;
  return cfg.customMinutes?.[type] ?? TEMPO_MINUTES[cfg.tempo][type];
}

/** Tagestyp unter Berücksichtigung von Ausnahmen, Zeiträumen und Wochenmuster */
export function dayTypeFor(cfg: PlanConfig, date: ISODate): DayType {
  const override = cfg.overrides[date];
  if (override) return override;
  const wd = isoWeekday(date);
  const weekend = wd >= 5;
  // Spätere Zeiträume gewinnen; "aus" gilt jeden Tag, Schule/Lerntag nur Mo–Fr
  for (let i = cfg.periods.length - 1; i >= 0; i--) {
    const p = cfg.periods[i];
    if (date < p.from || date > p.to) continue;
    if (p.type === 'aus') return 'aus';
    if (!weekend) return p.type;
  }
  if (!cfg.learnDays[wd]) return 'aus';
  return cfg.weekPattern[wd] ?? 'aus';
}

export function buildPlan(cfg: PlanConfig, examDate: ISODate, allUnits: PlannerUnit[], today: ISODate): Plan {
  const start = cfg.start < examDate ? cfg.start : today;
  const lastDay = addDaysISO(examDate, -1);
  const dates = start <= lastDay ? eachDayISO(start, lastDay) : [];

  // Einheiten, die vor Planstart erledigt wurden, gehören nicht mehr zum Plan
  const units = interleave(allUnits.filter((u) => !u.doneOn || u.doneOn >= start));
  const queue = [...units.filter((u) => u.available), ...units.filter((u) => !u.available)];

  // Tage typisieren
  const days: PlanDay[] = dates.map((date) => {
    const type = dayTypeFor(cfg, date);
    return { date, type, role: type === 'aus' ? 'frei' : 'lernen', capacity: minutesFor(cfg, type), items: [], unitMinutes: 0 };
  });

  // Endspurt + Vortag
  const learnIdx = days.map((d, i) => (d.capacity > 0 ? i : -1)).filter((i) => i >= 0);
  let endspurtStart: ISODate | undefined;
  if (days.length > 0) {
    const vortag = days[days.length - 1];
    if (vortag.capacity > 0) vortag.role = 'vortag';
    const endN = Math.max(0, Math.min(cfg.endspurtDays, Math.floor(days.length / 3)));
    const firstEnd = Math.max(0, days.length - 1 - endN);
    for (let i = firstEnd; i < days.length - 1; i++) if (days[i].capacity > 0) days[i].role = 'endspurt';
    endspurtStart = days.find((d) => d.role === 'endspurt')?.date;
  }

  // Wöchentlicher Puffertag (bei mind. 4 Lerntagen in der Woche): der kürzeste Lerntag, bei Gleichstand der letzte.
  // So bleibt z. B. der lange Samstag für neuen Stoff, und der Freitagabend nach der Arbeitswoche wird zum Nachholen genutzt.
  if (cfg.weeklyBuffer) {
    const weeks = new Map<string, number[]>();
    for (const i of learnIdx) {
      if (days[i].role !== 'lernen') continue;
      const k = isoWeekKey(days[i].date);
      weeks.set(k, [...(weeks.get(k) ?? []), i]);
    }
    for (const idx of weeks.values()) {
      if (idx.length < 4) continue;
      const pick = idx.reduce((best, i) => (days[i].capacity <= days[best].capacity ? i : best), idx[0]);
      days[pick].role = 'puffer';
    }
  }

  // Neuen Stoff verteilen
  const scheduledOn = new Map<string, ISODate>(); // unit.id → Datum
  const lessonDate = (u: PlannerUnit) => {
    const lid = `${u.subtopicId}:lektion`;
    const done = allUnits.find((x) => x.id === lid)?.doneOn;
    return scheduledOn.get(lid) ?? (done && done < start ? done : undefined);
  };
  const eligible = (u: PlannerUnit, date: ISODate) => {
    if (u.kind !== 'quiz') return true;
    const hasLesson = allUnits.some((x) => x.id === `${u.subtopicId}:lektion`);
    if (!hasLesson) return true;
    const ld = lessonDate(u);
    return !!ld && ld < date;
  };

  const place = (day: PlanDay, budget: number, overflow: boolean) => {
    let left = budget;
    let placedAny = false;
    while (queue.length > 0) {
      const idx = queue.slice(0, 8).findIndex((u) => eligible(u, day.date));
      if (idx < 0) break;
      const u = queue[idx];
      if (u.minutes > left + OVERSHOOT && placedAny) break;
      if (u.minutes > left + OVERSHOOT && !placedAny && u.minutes > budget * 1.6 + OVERSHOOT) break;
      queue.splice(idx, 1);
      day.items.push({ kind: 'unit', unit: u, overflow: overflow || undefined });
      day.unitMinutes += u.minutes;
      scheduledOn.set(u.id, day.date);
      left -= u.minutes;
      placedAny = true;
      if (left <= 0) break;
    }
  };

  let capacityNew = 0;
  for (const d of days) {
    if (d.role !== 'lernen') continue;
    const review = Math.max(MIN_REVIEW, Math.round(d.capacity * REVIEW_SHARE));
    const budget = Math.max(0, d.capacity - review);
    capacityNew += budget;
    place(d, budget, false);
  }
  const contentEndRegular = [...days].reverse().find((d) => d.items.some((i) => i.kind === 'unit'))?.date;

  // Überlauf: erst Puffertage, dann Endspurt
  let overflowMinutes = 0;
  for (const role of ['puffer', 'endspurt'] as const) {
    for (const d of days) {
      if (queue.length === 0) break;
      if (d.role !== role) continue;
      const before = d.unitMinutes;
      place(d, Math.round(d.capacity * 0.7), true);
      overflowMinutes += d.unitMinutes - before;
    }
  }

  // Probeklausuren im Endspurt: auf die Tage mit der meisten Zeit, möglichst mit Abstand
  const endDays = days.filter((d) => d.role === 'endspurt');
  if (endDays.length > 0) {
    // 1. Probeklausur früh im Endspurt (Schwächen finden), 2. spät (Fortschritt prüfen) – jeweils am längsten Tag
    const half = Math.ceil(endDays.length / 2);
    const pick = (list: PlanDay[], latest: boolean) =>
      [...list].sort((a, b) => b.capacity - a.capacity || (a.date < b.date ? (latest ? 1 : -1) : latest ? -1 : 1))[0];
    const first = pick(endDays.slice(0, half), false);
    const second = endDays.length > 1 ? pick(endDays.slice(half), true) : undefined;
    if (first) first.items.unshift({ kind: 'mock', index: 1, minutes: MOCK_MINUTES });
    if (second && second !== first) second.items.unshift({ kind: 'mock', index: 2, minutes: MOCK_MINUTES });
  }

  // Wiederholung / Nachholen / Schwächen auffüllen
  for (const d of days) {
    if (d.capacity <= 0) continue;
    const used = d.items.reduce((s, i) => s + ('minutes' in i ? i.minutes : i.unit.minutes), 0);
    const rest = Math.max(0, d.capacity - used);
    if (d.role === 'lernen') d.items.push({ kind: 'review', minutes: Math.max(MIN_REVIEW, rest) });
    else if (d.role === 'puffer') {
      const r = Math.min(rest, Math.max(MIN_REVIEW, Math.round(d.capacity * 0.35)));
      if (rest - r > 0) d.items.push({ kind: 'catchup', minutes: rest - r });
      d.items.push({ kind: 'review', minutes: r });
    } else if (d.role === 'endspurt') {
      if (rest >= 20) d.items.push({ kind: 'weak', minutes: Math.round(rest * 0.6) });
      d.items.push({ kind: 'review', minutes: Math.max(MIN_REVIEW, rest - (rest >= 20 ? Math.round(rest * 0.6) : 0)) });
    } else if (d.role === 'vortag') {
      d.items.push({ kind: 'review', minutes: Math.min(30, d.capacity) });
    }
  }

  const totalUnitMinutes = units.reduce((s, u) => s + u.minutes, 0);
  const contentEnd = [...days].reverse().find((d) => d.items.some((i) => i.kind === 'unit'))?.date ?? contentEndRegular;

  return {
    days,
    unscheduled: queue,
    totalUnitMinutes,
    capacityNew,
    contentEnd,
    examDate,
    endspurtStart,
    overflowMinutes,
  };
}

/* ---------- Soll / Ist ---------- */

export type PlanStatusKind = 'voraus' | 'im-plan' | 'hinterher' | 'nicht-gestartet';

export interface PlanStatus {
  kind: PlanStatusKind;
  /** Soll bis gestern (Minuten neuer Stoff, nur vorhandene Inhalte) */
  expectedMinutes: number;
  doneMinutes: number;
  /** Überfällige Einheiten (geplant vor heute, nicht erledigt) */
  overdue: PlannerUnit[];
  /** Erledigte Einheiten, die erst später geplant waren */
  aheadUnits: number;
  /** 0 … 1 Anteil erledigter Einheiten am ganzen Plan */
  fraction: number;
  /** Tage Vorsprung (+) oder Rückstand (−), grob in Tagesbudgets */
  daysDelta: number;
}

export function planStatus(plan: Plan, today: ISODate): PlanStatus {
  let expected = 0;
  let done = 0;
  let total = 0;
  let doneAll = 0;
  let aheadUnits = 0;
  const overdue: PlannerUnit[] = [];
  const capacities: number[] = [];
  for (const d of plan.days) {
    if (d.role === 'lernen') capacities.push(d.capacity);
    for (const it of d.items) {
      if (it.kind !== 'unit') continue;
      const u = it.unit;
      total += u.minutes;
      if (u.doneOn) doneAll += u.minutes;
      if (!u.available) continue;
      if (d.date < today) {
        expected += u.minutes;
        if (!u.doneOn) overdue.push(u);
      } else if (u.doneOn) aheadUnits++;
      if (u.doneOn) done += u.minutes;
    }
  }
  const avgDay = capacities.length ? capacities.reduce((a, b) => a + b, 0) / capacities.length : 30;
  const diff = done - expected;
  const daysDelta = Math.round((diff / Math.max(15, avgDay * (1 - REVIEW_SHARE))) * 10) / 10;
  const started = plan.days.length > 0 && plan.days[0].date < today;
  let kind: PlanStatusKind = 'im-plan';
  if (!started && done === 0) kind = 'nicht-gestartet';
  else if (daysDelta >= 1) kind = 'voraus';
  else if (daysDelta <= -1) kind = 'hinterher';
  return {
    kind,
    expectedMinutes: expected,
    doneMinutes: done,
    overdue,
    aheadUnits,
    fraction: total > 0 ? doneAll / total : 0,
    daysDelta,
  };
}

/* ---------- Hilfen ---------- */

export function itemMinutes(i: PlanItem): number {
  return i.kind === 'unit' ? i.unit.minutes : i.minutes;
}

/** Wochen-Kennzahlen für die Vorschau im Assistenten */
export function planSummary(plan: Plan) {
  const learnDays = plan.days.filter((d) => d.capacity > 0).length;
  const capacityAll = plan.days.reduce((s, d) => s + d.capacity, 0);
  const bufferDays = plan.days.filter((d) => d.role === 'puffer').length;
  const endspurt = plan.days.filter((d) => d.role === 'endspurt').length;
  const reserveDays =
    plan.contentEnd && plan.endspurtStart
      ? Math.max(0, diffDaysISO(plan.contentEnd, plan.endspurtStart) - 1)
      : 0;
  return {
    learnDays,
    capacityAll,
    bufferDays,
    endspurt,
    reserveDays,
    fits: plan.unscheduled.length === 0 && plan.overflowMinutes === 0,
    tight: plan.unscheduled.length === 0 && plan.overflowMinutes > 0,
    missingMinutes: plan.unscheduled.reduce((s, u) => s + u.minutes, 0),
  };
}

export function mergeDaysToPeriods(dates: ISODate[], type: PeriodType, label?: string): Period[] {
  const sorted = [...new Set(dates)].sort();
  const out: Period[] = [];
  for (const d of sorted) {
    const last = out[out.length - 1];
    // Zusammenhängende Tage (auch über ein Wochenende hinweg) zusammenfassen
    if (last && diffDaysISO(last.to, d) <= (isoWeekday(d) === 0 ? 3 : 1)) last.to = d;
    else out.push({ id: `${type}-${d}`, type, from: d, to: d, label });
  }
  return out;
}
