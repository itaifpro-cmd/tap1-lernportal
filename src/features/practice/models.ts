import type { DiagramId } from '@/content/types';

/** Interaktive Modelle zum freien Ausprobieren (Üben → Modelle). Neue Diagramme hier ergänzen. */
export const MODELS: { id: DiagramId; title: string; text: string; part: 1 | 2 | 3; subtopicId: string }[] = [
  { id: 'pestle', title: 'PESTLE & SWOT', text: 'Umfeldanalyse erkunden – mit Eselsbrücke und SWOT-Verbindung.', part: 1, subtopicId: 'umfeldanalyse' },
  { id: 'osi', title: 'OSI-Modell', text: 'Sieben Schichten, Eselsbrücken und Kapselung Schritt für Schritt.', part: 2, subtopicId: 'osi-modell' },
  { id: 'bit-schalter', title: 'Bit-Schalter', text: 'Bits an- und ausknipsen und Binär, Dezimal und Hex live sehen.', part: 2, subtopicId: 'zahlensysteme' },
  { id: 'subnetz', title: 'Subnetz-Rechner', text: 'IP und Präfix wählen – Netz, Broadcast und Hosts mit Rechenweg.', part: 2, subtopicId: 'ipv4-subnetting' },
  { id: 'cia', title: 'Schutzziele (CIA)', text: 'Vertraulichkeit, Integrität und Verfügbarkeit mit Prüfungsbeispielen.', part: 3, subtopicId: 'schutzziele' },
  { id: 'pdca', title: 'PDCA-Zyklus', text: 'Plan, Do, Check, Act an einem durchgehenden Beispiel.', part: 3, subtopicId: 'qm-pdca' },
  { id: 'backup-arten', title: 'Backup-Arten', text: 'Voll, inkrementell, differenziell – und was du beim Ausfall brauchst.', part: 3, subtopicId: 'backup' },
];

export const getModel = (id: string | undefined) => MODELS.find((m) => m.id === id);
