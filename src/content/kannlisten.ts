/**
 * Kann-Listen der Schule
 * ======================
 * Die Schule gibt pro Lernfeld (teils pro Lehrjahr) „Ich kann …“-Listen heraus. Sie stehen hier
 * namensfrei: keine Lehrkräfte, keine Klassen, keine Dateinamen aus Teams. Quelle und Stand gehören in
 * `stand` und `quelle`, die Rohdateien bleiben lokal (quellen/teams/roh/, siehe docs/QUELLEN.md).
 *
 * Jede Liste und jeder Punkt hat eine feste id. Daran hängt der Haken der Lernenden (`ap1:progress` →
 * `kann`, Schlüssel `liste:<listen-id>:<punkt-id>`). Ids also nicht umbenennen, wenn sich nur der Text
 * ändert. Ein neuer Punkt bekommt eine neue id.
 *
 * Solange es für ein Lernfeld keine Liste gibt, zeigt die Kann-Liste-Seite die Lernziele der zugeordneten
 * Unterthemen (src/content/lernfelder.ts). Gibt es eine, stehen die Lernziele darunter.
 *
 * SOWI-Listen hängen an Lernfeld 1. Lernfeld 10–12 (nach der AP1, je Fachrichtung) gehören nicht hierher.
 */
import type { LernfeldNummer } from './lernfelder';

export interface KannPunkt {
  /** Feste id innerhalb der Liste, z. B. "p07" */
  id: string;
  /** Der Punkt in Du-Form oder wie auf der Liste („Ich kann …“) */
  text: string;
  /** Passende Unterthemen im Portal, für den Link „Dazu lernen“ */
  subtopics?: string[];
}

export interface KannAbschnitt {
  /** z. B. „Lernsituation 3: Projektphasen“; leer, wenn die Liste keine Abschnitte hat */
  titel?: string;
  punkte: KannPunkt[];
}

export interface KannListe {
  /** Feste id, z. B. "lf5-lj1" */
  id: string;
  lernfeld: LernfeldNummer;
  /** Lehrjahr, wenn die Schule die Liste je Lehrjahr führt */
  lehrjahr?: 1 | 2 | 3;
  /** z. B. „Kann-Liste Lernfeld 5“ oder „Handelskalkulation“ */
  titel: string;
  /** Stand der Quelle (ISO-Datum) */
  stand?: string;
  /** Kurze, namensfreie Quellenangabe, z. B. „Unterricht LF5, Kann-Liste“ */
  quelle?: string;
  abschnitte: KannAbschnitt[];
}

/** Alle Kann-Listen, sortiert nach Lernfeld und Lehrjahr. Werden aus den Unterlagen der Schule ergänzt. */
export const KANN_LISTEN: KannListe[] = [];
