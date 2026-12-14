/**
 * Inhaltsmodell des Lernportals
 * =============================
 * Teil (3×) → Thema → Unterthema → Einheiten (Lektion · Lernkarten · Quiz)
 *
 * WICHTIG – Platzhalter-Regel:
 * Alles mit `status: 'platzhalter'` sind recherchierte Testdaten. Sie werden durch die
 * Materialien des Projektinhabers ersetzt, sobald diese vorliegen – ohne Rückfrage.
 * Siehe docs/INHALTE.md und CLAUDE.md.
 */

/** platzhalter = Testdaten (werden ersetzt) · entwurf = echte Inhalte, ungeprüft · final = geprüft */
export type ContentStatus = 'platzhalter' | 'entwurf' | 'final';

export type PartColor = 'p1' | 'p2' | 'p3';

export type UnitKind = 'lektion' | 'karten' | 'quiz';

/** Prüfungsrelevanz – steuert Hervorhebung und Reihenfolge-Empfehlungen */
export type Relevance = 'hoch' | 'mittel' | 'niedrig';

export interface Part {
  id: string;
  number: 1 | 2 | 3;
  /** z. B. "Kunde, Projekt & Wirtschaft" */
  title: string;
  /** Handlungsorientierter Untertitel, z. B. "Planen & beraten" */
  motto: string;
  summary: string;
  color: PartColor;
  /** Name einer Illustration (src/illustrations/registry.ts). Standard: die id des Teils */
  illustration?: string;
  status: ContentStatus;
  topics: Topic[];
}

export interface Topic {
  id: string;
  title: string;
  summary: string;
  /** Name einer Illustration (src/illustrations/registry.ts). Standard: die id des Themas, sonst ein Buch */
  illustration?: string;
  subtopics: Subtopic[];
}

export interface Subtopic {
  id: string;
  title: string;
  summary: string;
  status: ContentStatus;
  /** Lernziele als "Du kannst …"-Sätze */
  goals?: string[];
  relevance?: Relevance;
  lesson?: Lesson;
  cards?: Flashcard[];
  quiz?: Quiz;
  /** Optionale Vertiefung (Videos, Links, Podcast) – bewusst sparsam einsetzen */
  media?: Media[];
  /** Woher der Inhalt stammt (für spätere Prüfung/Ersetzung) */
  sources?: string[];
  /** Geschätzte Minuten je Einheit, wenn noch kein Inhalt existiert (für den Lernplan) */
  estimate?: Partial<Record<UnitKind, number>>;
}

export interface Lesson {
  slides: Slide[];
}

export interface Slide {
  title?: string;
  /** Kleine Überschrift über dem Titel, z. B. "Beispiel" */
  kicker?: string;
  blocks: Block[];
}

export type Block =
  | { type: 'text'; text: string }
  | { type: 'liste'; items: string[]; style?: 'punkte' | 'nummern' | 'haken' }
  | { type: 'merke'; text: string; title?: string }
  | { type: 'definition'; term: string; text: string }
  | { type: 'beispiel'; text: string; title?: string }
  | { type: 'hinweis'; tone: 'info' | 'tipp' | 'pruefung' | 'achtung'; text: string; title?: string }
  | { type: 'eselsbruecke'; phrase: string; parts: MnemonicPart[]; note?: string }
  | { type: 'diagramm'; id: DiagramId; caption?: string; props?: Record<string, unknown> }
  | { type: 'tabelle'; head: string[]; rows: string[][]; caption?: string }
  | { type: 'vergleich'; left: CompareSide; right: CompareSide }
  | { type: 'schritte'; title?: string; steps: WorkedStep[] }
  | { type: 'aufdecken'; prompt: string; answer: string }
  | { type: 'check'; question: Question }
  | { type: 'video'; youtubeId: string; title: string; channel?: string; start?: number }
  | { type: 'audio'; title: string; src?: string; note?: string }
  | { type: 'bild'; src: string; alt: string; caption?: string };

export interface MnemonicPart {
  /** Buchstabe bzw. Silbe, die im Merksatz hervorgehoben wird */
  key: string;
  /** Wort im Merksatz */
  word: string;
  /** Was der Buchstabe bedeutet */
  meaning: string;
}

export interface CompareSide {
  title: string;
  subtitle?: string;
  points: string[];
}

export interface WorkedStep {
  title: string;
  text: string;
  /** Zwischenergebnis, wird hervorgehoben */
  result?: string;
}

/** Registrierte interaktive Diagramme (src/diagrams/registry.ts) */
export type DiagramId =
  | 'pestle'
  | 'osi'
  | 'bit-schalter'
  | 'subnetz'
  | 'cia'
  | 'pdca'
  | 'backup-arten';

export interface Flashcard {
  /** Eindeutig innerhalb des Unterthemas, z. B. "k1" */
  id: string;
  front: string;
  back: string;
  hint?: string;
}

export interface Quiz {
  /** Bestehensgrenze in Prozent (Standard 80) */
  passPercent?: number;
  questions: Question[];
}

interface QuestionBase {
  /** Eindeutig innerhalb des Unterthemas, z. B. "q1" */
  id: string;
  prompt: string;
  /** Erklärung, die nach dem Beantworten angezeigt wird – immer kurz und verständlich */
  explanation?: string;
  hint?: string;
}

export type Question =
  | (QuestionBase & { type: 'single'; options: string[]; answer: number })
  | (QuestionBase & { type: 'multi'; options: string[]; answer: number[] })
  | (QuestionBase & { type: 'wahr-falsch'; answer: boolean })
  | (QuestionBase & { type: 'zahl'; answer: number; tolerance?: number; unit?: string })
  | (QuestionBase & { type: 'reihenfolge'; items: string[] })
  | (QuestionBase & { type: 'zuordnung'; pairs: { left: string; right: string }[] })
  | (QuestionBase & { type: 'freitext'; modelAnswer: string; keywords?: string[] });

export type QuestionType = Question['type'];

export type Media =
  | { type: 'youtube'; youtubeId: string; title: string; channel?: string; minutes?: number }
  | { type: 'link'; url: string; title: string; source?: string }
  | { type: 'podcast'; title: string; src?: string; minutes?: number };

/* ---------- Probeklausuren ---------- */

export interface MockExam {
  id: string;
  title: string;
  status: ContentStatus;
  durationMin: number;
  /** Ausgangssituation (Szenario), gilt für alle Aufgaben */
  scenario: string;
  tasks: ExamTask[];
}

export interface ExamTask {
  id: string;
  title: string;
  /** Zusätzliche Situation nur für diese Aufgabe */
  intro?: string;
  subtasks: ExamSubtask[];
}

export interface ExamSubtask {
  /** "a", "b", "c" … */
  id: string;
  prompt: string;
  points: number;
  /** text = Selbstbewertung mit Musterlösung · zahl = automatisch geprüft */
  kind: 'text' | 'zahl';
  answer?: number;
  tolerance?: number;
  unit?: string;
  /** Musterlösung */
  solution: string;
  /** Bewertungshinweise, z. B. "je richtige Nennung 2 Punkte" */
  grading?: string;
}
