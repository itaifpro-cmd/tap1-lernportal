/**
 * Alle Illustrationen mit Namen.
 * Teile und Themen werden über ihre id gefunden (z. B. `teil-2`, `netzwerke`). Ein Thema kann mit
 * `illustration: '<name>'` auf eine andere Illustration zeigen. Ohne Treffer erscheint `thema` (Buch).
 * Neue Illustration: Szene in scenes/*.tsx zeichnen und hier eintragen. Galerie: /illustrationen
 */
import type { ComponentType } from 'react';
import type { Part, Topic } from '@/content/types';
import { Teil1, Teil2, Teil3 } from './scenes/teile';
import { Beschaffung, Kundenberatung, Projektmanagement, UnternehmenMarkt } from './scenes/themen-1';
import { Cps, Hardware, Netzwerke, Programmierung, SoftwareBetrieb, ZahlenEinheiten } from './scenes/themen-2';
import { Datenschutz, Datensicherung, ItSicherheit, Qualitaet } from './scenes/themen-3';
import {
  Archiv,
  Baustelle,
  Fehlerheft,
  Geschafft,
  KannListe,
  Karten,
  Lektion,
  Lernen,
  Lernplan,
  NichtGefunden,
  Pause,
  Probeklausur,
  Pruefung,
  Quiz,
  StartAbend,
  StartMorgen,
  StartTag,
  Thema,
  Ueben,
  Wiederholen,
} from './scenes/app';

export type IllustrationGroup = 'teile' | 'themen' | 'einheiten' | 'bereiche' | 'zustaende';

interface Entry {
  scene: ComponentType;
  label: string;
  group: IllustrationGroup;
  /** Teilfarbe, in der die Illustration gedacht ist */
  part?: 1 | 2 | 3;
}

export const ILLUSTRATIONS = {
  'teil-1': { scene: Teil1, label: 'Teil 1 · Planen & beraten', group: 'teile', part: 1 },
  'teil-2': { scene: Teil2, label: 'Teil 2 · Einrichten & vernetzen', group: 'teile', part: 2 },
  'teil-3': { scene: Teil3, label: 'Teil 3 · Absichern & übergeben', group: 'teile', part: 3 },

  'unternehmen-markt': { scene: UnternehmenMarkt, label: 'Unternehmen & Markt', group: 'themen', part: 1 },
  kundenberatung: { scene: Kundenberatung, label: 'Kundengespräch & Anforderungen', group: 'themen', part: 1 },
  projektmanagement: { scene: Projektmanagement, label: 'Projektmanagement', group: 'themen', part: 1 },
  beschaffung: { scene: Beschaffung, label: 'Beschaffung & Wirtschaftlichkeit', group: 'themen', part: 1 },
  hardware: { scene: Hardware, label: 'Hardware & Arbeitsplatz', group: 'themen', part: 2 },
  'zahlen-einheiten': { scene: ZahlenEinheiten, label: 'Zahlensysteme & Einheiten', group: 'themen', part: 2 },
  netzwerke: { scene: Netzwerke, label: 'Netzwerke', group: 'themen', part: 2 },
  'software-betrieb': { scene: SoftwareBetrieb, label: 'Betriebssysteme, Software & Cloud', group: 'themen', part: 2 },
  programmierung: { scene: Programmierung, label: 'Programmierung & Daten', group: 'themen', part: 2 },
  cps: { scene: Cps, label: 'Cyber-physische Systeme & IoT', group: 'themen', part: 2 },
  'it-sicherheit': { scene: ItSicherheit, label: 'IT-Sicherheit', group: 'themen', part: 3 },
  datenschutz: { scene: Datenschutz, label: 'Datenschutz', group: 'themen', part: 3 },
  datensicherung: { scene: Datensicherung, label: 'Datensicherung & Verfügbarkeit', group: 'themen', part: 3 },
  qualitaet: { scene: Qualitaet, label: 'Qualität & Übergabe', group: 'themen', part: 3 },
  thema: { scene: Thema, label: 'Thema ohne eigene Illustration', group: 'themen' },

  lektion: { scene: Lektion, label: 'Lektion', group: 'einheiten' },
  karten: { scene: Karten, label: 'Lernkarten', group: 'einheiten' },
  quiz: { scene: Quiz, label: 'Quiz', group: 'einheiten' },
  wiederholen: { scene: Wiederholen, label: 'Wiederholen', group: 'einheiten' },

  'start-morgen': { scene: StartMorgen, label: 'Start · Morgen', group: 'bereiche' },
  'start-tag': { scene: StartTag, label: 'Start · Tag', group: 'bereiche' },
  'start-abend': { scene: StartAbend, label: 'Start · Abend', group: 'bereiche' },
  lernen: { scene: Lernen, label: 'Lernen', group: 'bereiche' },
  ueben: { scene: Ueben, label: 'Üben', group: 'bereiche' },
  fehlerheft: { scene: Fehlerheft, label: 'Fehlerheft', group: 'bereiche' },
  pruefung: { scene: Pruefung, label: 'Prüfung', group: 'bereiche' },
  probeklausur: { scene: Probeklausur, label: 'Probeklausur', group: 'bereiche' },
  archiv: { scene: Archiv, label: 'Prüfungsarchiv', group: 'bereiche' },
  lernplan: { scene: Lernplan, label: 'Lernplan', group: 'bereiche' },
  'kann-liste': { scene: KannListe, label: 'Kann-Liste', group: 'bereiche' },

  geschafft: { scene: Geschafft, label: 'Geschafft', group: 'zustaende' },
  pause: { scene: Pause, label: 'Nichts zu tun', group: 'zustaende' },
  baustelle: { scene: Baustelle, label: 'Inhalt folgt', group: 'zustaende' },
  'nicht-gefunden': { scene: NichtGefunden, label: 'Nicht gefunden', group: 'zustaende' },
} satisfies Record<string, Entry>;

export type IllustrationName = keyof typeof ILLUSTRATIONS;

export const ILLUSTRATION_NAMES = Object.keys(ILLUSTRATIONS) as IllustrationName[];

export const GROUP_LABEL: Record<IllustrationGroup, string> = {
  teile: 'Teile',
  themen: 'Themen',
  einheiten: 'Lerneinheiten',
  bereiche: 'Bereiche',
  zustaende: 'Zustände',
};

export function isIllustration(name: string | undefined): name is IllustrationName {
  return !!name && Object.hasOwn(ILLUSTRATIONS, name);
}

/** Illustration eines Teils: `illustration` aus dem Inhalt, sonst die id, sonst das Buch */
export function partIllustration(part: Pick<Part, 'id' | 'illustration'>): IllustrationName {
  const n = part.illustration ?? part.id;
  return isIllustration(n) ? n : 'thema';
}

/** Illustration eines Themas: `illustration` aus dem Inhalt, sonst die id, sonst das Buch */
export function topicIllustration(topic: Pick<Topic, 'id' | 'illustration'>): IllustrationName {
  const n = topic.illustration ?? topic.id;
  return isIllustration(n) ? n : 'thema';
}

/** Illustration eines Lernfelds: `illustration` aus src/content/lernfelder.ts, sonst das Buch */
export function lernfeldIllustration(lf: { illustration?: string }): IllustrationName {
  return isIllustration(lf.illustration) ? lf.illustration : 'thema';
}
