import type { Part } from '../types';
import { geplant } from '../helpers';
import { umfeldanalyse } from './umfeldanalyse';
import { kommunikation } from './kommunikation';
import { fragetechniken } from './fragetechniken';
import { lastenheftPflichtenheft } from './lastenheft-pflichtenheft';
import { nutzwertanalyse } from './nutzwertanalyse';
import { vorgehensmodelle } from './vorgehensmodelle';
import { netzplanGantt } from './netzplan-gantt';
import { bezugskalkulation } from './bezugskalkulation';
import { vertragsarten } from './vertragsarten';

// PLATZHALTER-GERÜST: Struktur und Inhalte werden durch die eigenen Materialien ersetzt.
export const teil1: Part = {
  id: 'teil-1',
  number: 1,
  title: 'Kunde, Projekt & Wirtschaft',
  motto: 'Planen & beraten',
  summary: 'Kundenwünsche verstehen, Projekte planen, Angebote vergleichen und wirtschaftlich entscheiden.',
  color: 'p1',
  icon: 'briefcase',
  status: 'platzhalter',
  topics: [
    {
      id: 'unternehmen-markt',
      title: 'Unternehmen & Markt',
      summary: 'Wie dein Betrieb aufgestellt ist und welche Einflüsse von außen wirken.',
      icon: 'target',
      subtopics: [
        umfeldanalyse,
        geplant(
          'unternehmensziele',
          'Unternehmensziele & Zielkonflikte',
          'Ökonomische, ökologische und soziale Ziele – und warum sie sich manchmal widersprechen.',
          { relevance: 'mittel' },
        ),
        geplant(
          'organisation',
          'Aufbau- & Ablauforganisation',
          'Organigramme, Weisungswege und Geschäftsprozesse lesen und darstellen.',
          { relevance: 'mittel' },
        ),
      ],
    },
    {
      id: 'kundenberatung',
      title: 'Kundengespräch & Anforderungen',
      summary: 'Bedarfe im Gespräch ermitteln und sauber dokumentieren.',
      icon: 'messages',
      subtopics: [kommunikation, fragetechniken, lastenheftPflichtenheft],
    },
    {
      id: 'projektmanagement',
      title: 'Projektmanagement',
      summary: 'Projekte erkennen, planen und steuern – klassisch und agil.',
      icon: 'kanban',
      subtopics: [
        geplant(
          'projekt-grundlagen',
          'Projektmerkmale & magisches Dreieck',
          'Was ein Projekt ausmacht und wie Zeit, Kosten und Qualität zusammenhängen.',
          { relevance: 'hoch' },
        ),
        vorgehensmodelle,
        netzplanGantt,
      ],
    },
    {
      id: 'beschaffung',
      title: 'Beschaffung & Wirtschaftlichkeit',
      summary: 'Angebote vergleichen, Preise kalkulieren und die passende Finanzierung wählen.',
      icon: 'calculator',
      subtopics: [
        nutzwertanalyse,
        bezugskalkulation,
        geplant(
          'kauf-miete-leasing',
          'Kauf, Miete & Leasing',
          'Vor- und Nachteile der Finanzierungsformen für IT-Ausstattung.',
          { relevance: 'mittel' },
        ),
        vertragsarten,
      ],
    },
  ],
};
