/**
 * Eckdaten der Prüfung. Quelle: FIAusbV § 8/9, IHK-Informationen (Stand Dez. 2026).
 * Termin bitte bei der eigenen IHK prüfen – er ist im Lernplan änderbar.
 */
export const EXAM = {
  short: 'AP1',
  name: 'Abschlussprüfung Teil 1',
  area: 'Einrichten eines IT-gestützten Arbeitsplatzes',
  /** Bundesweiter Frühjahrstermin 2027 (u. a. IHK Berlin, Hagen) */
  defaultDate: '2027-02-24',
  durationMin: 90,
  weightPercent: 20,
  aids: 'nicht programmierbarer Taschenrechner',
  /**
   * Die Anzahl der Aufgaben wird nicht offiziell festgeschrieben.
   * Für Probeklausuren nutzen wir 4 Aufgaben à 25 Punkte (= 100 Punkte).
   */
  mockTaskCount: 4,
  mockTaskPoints: 25,
} as const;

export interface GradeStep {
  min: number;
  grade: 1 | 2 | 3 | 4 | 5 | 6;
  label: string;
}

/** IHK-Notenschlüssel (100-Punkte-Skala) */
export const GRADE_SCALE: GradeStep[] = [
  { min: 92, grade: 1, label: 'sehr gut' },
  { min: 81, grade: 2, label: 'gut' },
  { min: 67, grade: 3, label: 'befriedigend' },
  { min: 50, grade: 4, label: 'ausreichend' },
  { min: 30, grade: 5, label: 'mangelhaft' },
  { min: 0, grade: 6, label: 'ungenügend' },
];

export function gradeFor(points: number, maxPoints = 100): GradeStep & { percent: number } {
  const percent = maxPoints > 0 ? Math.round((points / maxPoints) * 100) : 0;
  const step = GRADE_SCALE.find((s) => percent >= s.min) ?? GRADE_SCALE[GRADE_SCALE.length - 1];
  return { ...step, percent };
}

/** Bestehensgrenze für Quizze in Prozent (pro Unterthema überschreibbar) */
export const DEFAULT_PASS_PERCENT = 80;
