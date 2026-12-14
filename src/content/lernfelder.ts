/**
 * Lernfelder der IT-Berufe (Rahmenlehrplan 2020) und ihre Zuordnung zu den Unterthemen
 * ===================================================================================
 * Die drei Prüfungsteile bleiben die Hauptgliederung. Zusätzlich trägt jedes Unterthema
 * ein oder mehrere Lernfeld-Tags, damit man auch „nach Lernfeld“ lernen kann.
 *
 * Die Zuordnung folgt den Unterrichtsunterlagen (Kann-Listen, Vorträge, siehe quellen/teams/INDEX.md),
 * sonst dem Rahmenlehrplan. Ein neues Unterthema braucht hier einen Eintrag – der Inhaltstest prüft das.
 */
import { ALL_SUBTOPICS, type SubtopicEntry } from './index';

export type LernfeldNummer = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export interface Lernfeld {
  nummer: LernfeldNummer;
  /** URL-Kürzel, z. B. "lf7" */
  id: string;
  titel: string;
  /** Name einer Illustration (src/illustrations/registry.ts), sonst ein Buch */
  illustration?: string;
  /** Themen aus dem Unterricht, für die es im Portal noch kein Unterthema gibt */
  fehlt?: string[];
}

export const LERNFELDER: Lernfeld[] = [
  {
    nummer: 1,
    id: 'lf1',
    illustration: 'unternehmen-markt',
    titel: 'Das Unternehmen und die eigene Rolle im Betrieb beschreiben',
    fehlt: ['Duales System & Schutzgesetze', 'Betriebsrat & JAV', 'Rechtsformen', 'Tarifvertrag & Sozialversicherung'],
  },
  {
    nummer: 2,
    id: 'lf2',
    illustration: 'hardware',
    titel: 'Arbeitsplätze nach Kundenwunsch ausstatten',
    fehlt: ['Mengen- & Zeitplanung (Bestellmenge, Meldebestand)'],
  },
  {
    nummer: 3,
    id: 'lf3',
    illustration: 'netzwerke',
    titel: 'Clients in Netzwerke einbinden',
    fehlt: ['Topologien & Verkabelung', 'Ethernet & Medienzugriff'],
  },
  { nummer: 4, id: 'lf4', illustration: 'it-sicherheit', titel: 'Schutzbedarfsanalyse im eigenen Arbeitsbereich durchführen' },
  { nummer: 5, id: 'lf5', illustration: 'programmierung', titel: 'Software zur Verwaltung von Daten anpassen' },
  {
    nummer: 6,
    id: 'lf6',
    illustration: 'kundenberatung',
    titel: 'Serviceanfragen bearbeiten',
    fehlt: ['Service-Management', 'Stakeholder, Business Case & RACI-Matrix'],
  },
  {
    nummer: 7,
    id: 'lf7',
    illustration: 'cps',
    titel: 'Cyber-physische Systeme ergänzen',
  },
  {
    nummer: 8,
    id: 'lf8',
    illustration: 'datensicherung',
    titel: 'Daten systemübergreifend bereitstellen',
    fehlt: ['Datenqualität & Daten zusammenführen'],
  },
  { nummer: 9, id: 'lf9', illustration: 'software-betrieb', titel: 'Netzwerke und Dienste bereitstellen' },
];

/** Unterthema-ID → Lernfelder. Reihenfolge: das wichtigste Lernfeld zuerst. */
export const LERNFELD_ZUORDNUNG: Record<string, LernfeldNummer[]> = {
  // Teil 1
  umfeldanalyse: [1],
  unternehmensziele: [1],
  organisation: [1],
  kommunikation: [2, 6],
  fragetechniken: [2, 6],
  'lastenheft-pflichtenheft': [2, 6],
  'projekt-grundlagen': [6, 8],
  vorgehensmodelle: [8, 5],
  'netzplan-gantt': [8, 2],
  nutzwertanalyse: [2],
  bezugskalkulation: [2],
  'kauf-miete-leasing': [2],
  vertragsarten: [2, 1],
  // Teil 2
  'pc-komponenten': [2],
  'schnittstellen-monitore': [2],
  'ergonomie-energie': [2],
  zahlensysteme: [5, 3],
  speichereinheiten: [5, 2],
  berechnungen: [3, 5],
  'osi-modell': [3, 7],
  'cps-grundlagen': [7],
  'cps-aufbau': [7],
  'iot-funk': [7],
  'mqtt-opcua': [7],
  'cps-analyse': [7],
  'cps-projekt': [7],
  'devops-git': [7, 8],
  'cps-optimieren': [7],
  'ipv4-subnetting': [3],
  ipv6: [3],
  netzwerkdienste: [3, 9],
  betriebssysteme: [2],
  'virtualisierung-cloud': [4, 2],
  lizenzen: [2],
  algorithmen: [5],
  'oop-uml': [8],
  datenbanken: [5],
  // Teil 3
  schutzziele: [4],
  firewall: [4],
  bedrohungen: [4],
  verschluesselung: [4],
  schutzbedarf: [4],
  dsgvo: [4],
  tom: [4],
  backup: [4],
  raid: [2],
  'usv-verfuegbarkeit': [4],
  'qm-pdca': [6],
  testverfahren: [5],
  uebergabe: [6],
};

const byId = new Map(LERNFELDER.map((lf) => [lf.id, lf]));
const byNummer = new Map(LERNFELDER.map((lf) => [lf.nummer, lf]));

export const getLernfeld = (id: string | undefined) => (id ? byId.get(id) : undefined);

export function lernfeldHref(lf: Lernfeld) {
  return `/lernen/lernfeld/${lf.id}`;
}

export function kannListeHref(lf: Lernfeld) {
  return `${lernfeldHref(lf)}/kann-liste`;
}

/** Lernfelder eines Unterthemas, wichtigstes zuerst */
export function lernfelderOf(subtopicId: string): Lernfeld[] {
  return (LERNFELD_ZUORDNUNG[subtopicId] ?? []).map((n) => byNummer.get(n)!).filter(Boolean);
}

/** Alle Unterthemen eines Lernfelds, in der Reihenfolge der Prüfungsteile */
export function subtopicsOfLernfeld(lf: Lernfeld): SubtopicEntry[] {
  return ALL_SUBTOPICS.filter((e) => (LERNFELD_ZUORDNUNG[e.subtopic.id] ?? []).includes(lf.nummer));
}
