import type { ContentStatus } from './types';

/**
 * PLATZHALTER – recherchierte Informationen rund um die AP1.
 * Wird durch eigene Materialien / Angaben der zuständigen IHK ersetzt.
 * Quellen: FIAusbV §§ 8, 9 (gesetze-im-internet.de), Informationsseiten der IHKs (Stand Dez. 2026),
 * allgemein übliche IHK-Operatorenlisten.
 */
export const EXAM_INFO_STATUS: ContentStatus = 'platzhalter';

export interface Operator {
  verb: string;
  meaning: string;
  example: string;
}

/** Operatoren: Was verlangt die Aufgabe von dir? */
export const OPERATORS: Operator[] = [
  { verb: 'Nennen', meaning: 'Begriffe oder Fakten aufzählen – ohne Erklärung.', example: 'Nennen Sie zwei Schutzziele.' },
  {
    verb: 'Beschreiben',
    meaning: 'Einen Sachverhalt in eigenen Worten strukturiert wiedergeben.',
    example: 'Beschreiben Sie den Ablauf einer Datensicherung.',
  },
  {
    verb: 'Erläutern',
    meaning: 'Beschreiben und mit Beispiel oder Zusatzinfo verständlich machen.',
    example: 'Erläutern Sie einen Vorteil der Nutzwertanalyse.',
  },
  {
    verb: 'Erklären',
    meaning: 'Ursachen und Zusammenhänge darstellen – das „Warum“.',
    example: 'Erklären Sie, warum ein Switch Kollisionen vermeidet.',
  },
  {
    verb: 'Begründen',
    meaning: 'Eine Aussage mit Argumenten stützen.',
    example: 'Begründen Sie Ihre Empfehlung für Angebot A.',
  },
  {
    verb: 'Berechnen',
    meaning: 'Ergebnis rechnerisch ermitteln – Rechenweg und Einheit angeben.',
    example: 'Berechnen Sie die Übertragungsdauer.',
  },
  {
    verb: 'Unterscheiden / Vergleichen',
    meaning: 'Gemeinsamkeiten und Unterschiede gegenüberstellen.',
    example: 'Unterscheiden Sie Lasten- und Pflichtenheft.',
  },
  {
    verb: 'Beurteilen / Bewerten',
    meaning: 'Ein begründetes, eigenes Urteil bilden.',
    example: 'Beurteilen Sie, ob RAID 1 ein Backup ersetzt.',
  },
  {
    verb: 'Darstellen / Skizzieren',
    meaning: 'Strukturiert und oft grafisch wiedergeben (Tabelle, Skizze, Diagramm).',
    example: 'Skizzieren Sie den Netzwerkplan.',
  },
];

/** Tipps für die Bearbeitung – kurz und praxisnah */
export const EXAM_TIPS: string[] = [
  'Erst alle Aufgaben **überfliegen**, dann mit der leichtesten starten.',
  'Zeit einteilen: 90 Minuten für 100 Punkte – also knapp **1 Minute pro Punkt**.',
  'Auf den **Operator** achten: „Nennen“ braucht keine Erklärung, „Erläutern“ schon.',
  'Bei Rechnungen immer **Rechenweg und Einheit** angeben – das gibt Teilpunkte.',
  'Nichts leer lassen: Ein Stichwort bringt eher Punkte als eine leere Zeile.',
  'Taschenrechner vorher prüfen (Batterie, nicht programmierbar) und Ausweis einpacken.',
];
