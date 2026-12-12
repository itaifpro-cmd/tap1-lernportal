import type { Subtopic } from '../types';

/**
 * PLATZHALTER – Testinhalt (recherchiert), wird durch eigene Materialien ersetzt.
 * Dient gleichzeitig als Referenz ("Goldstandard") für Aufbau und Tonalität aller Inhalte.
 */
export const umfeldanalyse: Subtopic = {
  id: 'umfeldanalyse',
  title: 'Umfeldanalyse: PESTLE & SWOT',
  summary: 'Mit sechs Brillen das Umfeld eines Projekts prüfen – und Chancen und Risiken ableiten.',
  status: 'platzhalter',
  relevance: 'mittel',
  goals: [
    'Du kannst die sechs PESTLE-Bereiche nennen und mit IT-Beispielen füllen.',
    'Du kannst politische und rechtliche Faktoren sicher unterscheiden.',
    'Du kannst erklären, wie PESTLE und SWOT zusammenhängen.',
  ],
  sources: ['Allgemeines BWL-Grundwissen; Beispiel-Idee: interaktive PESTLE-Folie mit Eselsbrücke'],
  lesson: {
    slides: [
      {
        kicker: 'Einstieg',
        title: 'Warum der Blick nach außen?',
        blocks: [
          {
            type: 'text',
            text: 'Kein Betrieb arbeitet im luftleeren Raum. Gesetze, Preise, Trends und neue Technik verändern sich ständig. Mit einer **Umfeldanalyse** erkennst du früh, was dein Projekt beeinflusst.',
          },
          {
            type: 'beispiel',
            title: 'Aus der Praxis',
            text: 'Dein Betrieb bestellt 50 neue Notebooks. Steigende Chip-Preise, die DSGVO und der Wunsch nach Homeoffice entscheiden mit, **welche** Geräte ihr kauft.',
          },
        ],
      },
      {
        kicker: 'Das Modell',
        title: 'PESTLE – sechs Brillen für das Umfeld',
        blocks: [
          { type: 'diagramm', id: 'pestle', caption: 'Tippe auf einen Bereich, um Beispiele aus der IT zu sehen.' },
        ],
      },
      {
        kicker: 'Eselsbrücke',
        title: 'Eine Kette, die hängen bleibt',
        blocks: [
          {
            type: 'eselsbruecke',
            phrase:
              'Politics steuert die Economy, die Economy prägt das Social Life, die Gesellschaft treibt die Technology, neue Technik braucht Laws – und Gesetze schützen das Environment.',
            parts: [
              { key: 'P', word: 'Politics', meaning: 'Political – politische Einflüsse' },
              { key: 'E', word: 'Economy', meaning: 'Economic – wirtschaftliche Einflüsse' },
              { key: 'S', word: 'Social', meaning: 'Social – gesellschaftliche Einflüsse' },
              { key: 'T', word: 'Technology', meaning: 'Technological – technische Entwicklungen' },
              { key: 'L', word: 'Laws', meaning: 'Legal – Gesetze und Vorschriften' },
              { key: 'E', word: 'Environment', meaning: 'Environmental – Umwelt und Ökologie' },
            ],
            note: 'Jeder Bereich beeinflusst den nächsten. So merkst du dir Inhalt und Reihenfolge auf einmal.',
          },
          { type: 'diagramm', id: 'pestle', props: { start: 'kette' } },
        ],
      },
      {
        kicker: 'Stolperstein',
        title: 'Politisch oder rechtlich?',
        blocks: [
          {
            type: 'vergleich',
            left: {
              title: 'Political',
              subtitle: 'Richtung & Absicht',
              points: ['Förderprogramme', 'Steuerpolitik', 'Politische Stabilität', 'Handelsabkommen'],
            },
            right: {
              title: 'Legal',
              subtitle: 'Verbindliche Regeln',
              points: ['DSGVO', 'Arbeitsschutz', 'Urheber- und Lizenzrecht', 'Barrierefreiheitsstärkungsgesetz'],
            },
          },
          {
            type: 'merke',
            text: 'Politik = was geplant oder gefördert wird. Recht = was du verbindlich einhalten musst.',
          },
        ],
      },
      {
        kicker: 'Kurz gecheckt',
        title: 'Wohin gehört das?',
        blocks: [
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'single',
              prompt: 'Der Bund startet ein Förderprogramm für digitale Weiterbildung. Welcher PESTLE-Bereich ist das?',
              options: ['Political', 'Legal', 'Economic', 'Social'],
              answer: 0,
              explanation: 'Ein Förderprogramm ist eine politische Entscheidung – kein Gesetz, das du einhalten musst.',
            },
          },
        ],
      },
      {
        kicker: 'Weiterdenken',
        title: 'SWOT: innen trifft außen',
        blocks: [
          {
            type: 'text',
            text: 'Die **SWOT-Analyse** stellt das eigene Unternehmen (innen) dem Umfeld (außen) gegenüber. Die PESTLE-Faktoren landen bei **Chancen** und **Risiken** – denn sie kommen von außen.',
          },
          { type: 'diagramm', id: 'pestle', props: { start: 'swot' } },
        ],
      },
      {
        kicker: 'Beispiel',
        title: 'Homeoffice-Ausstattung im Check',
        blocks: [
          {
            type: 'tabelle',
            head: ['Bereich', 'Faktor', 'Chance oder Risiko?'],
            rows: [
              ['Political', 'Förderung für Digitalisierung im Mittelstand', 'Chance'],
              ['Economic', 'Steigende Hardwarepreise', 'Risiko'],
              ['Social', 'Mitarbeitende wünschen Homeoffice', 'Chance'],
              ['Technological', 'Schnelle Cloud-Dienste und VPN', 'Chance'],
              ['Legal', 'DSGVO gilt auch am Küchentisch', 'Risiko / Pflicht'],
              ['Environmental', 'Weniger Pendeln spart CO₂', 'Chance'],
            ],
          },
        ],
      },
      {
        kicker: 'Selbst denken',
        title: 'Erst überlegen, dann aufdecken',
        blocks: [
          {
            type: 'aufdecken',
            prompt: 'Ein Kunde will alle Daten in eine Cloud außerhalb der EU verlagern. Welche zwei PESTLE-Bereiche prüfst du zuerst?',
            answer:
              '**Legal:** Die DSGVO stellt strenge Regeln für Datenübermittlungen in Drittländer auf.\n**Political:** Abkommen zwischen der EU und dem Zielland können sich ändern.\nOft spielt auch **Economic** (Kosten, Wechselkurs) eine Rolle.',
          },
        ],
      },
      {
        kicker: 'Zusammenfassung',
        title: 'Das nimmst du mit',
        blocks: [
          {
            type: 'liste',
            style: 'haken',
            items: [
              'PESTLE = Political, Economic, Social, Technological, Legal, Environmental.',
              'PESTLE betrachtet nur das **externe** Umfeld.',
              'SWOT verbindet innen (Stärken, Schwächen) mit außen (Chancen, Risiken).',
              'Political = Absicht und Förderung, Legal = verbindliche Vorschrift.',
            ],
          },
          {
            type: 'hinweis',
            tone: 'pruefung',
            text: 'Oft sollst du Faktoren **zuordnen** oder **Beispiele nennen**. Nenne immer ein konkretes IT-Beispiel – das bringt die Punkte.',
          },
        ],
      },
    ],
  },
  cards: [
    {
      id: 'k1',
      front: 'Wofür steht **PESTLE**?',
      back: 'Political, Economic, Social, Technological, Legal, Environmental – die sechs Bereiche des externen Umfelds.',
    },
    {
      id: 'k2',
      front: 'Was untersucht eine PESTLE-Analyse?',
      back: 'Das **externe** Umfeld eines Unternehmens oder Projekts – Einflüsse, die man selbst kaum steuern kann.',
    },
    {
      id: 'k3',
      front: 'Unterschied zwischen **Political** und **Legal**?',
      back: 'Political = politische Richtung, Förderungen, Steuern. Legal = verbindliche Gesetze und Vorschriften.',
      hint: 'Absicht vs. Pflicht',
    },
    {
      id: 'k4',
      front: 'Nenne ein IT-Beispiel für einen **Legal**-Faktor.',
      back: 'z. B. DSGVO, Barrierefreiheitsstärkungsgesetz, Urheber- und Lizenzrecht.',
    },
    {
      id: 'k5',
      front: 'Nenne ein IT-Beispiel für einen **Environmental**-Faktor.',
      back: 'z. B. Energieverbrauch von Rechenzentren, CO₂-Ziele, Entsorgung von Elektroschrott.',
    },
    {
      id: 'k6',
      front: 'Wofür steht **SWOT**?',
      back: 'Strengths (Stärken), Weaknesses (Schwächen), Opportunities (Chancen), Threats (Risiken).',
    },
    {
      id: 'k7',
      front: 'Welche SWOT-Felder sind **intern**, welche **extern**?',
      back: 'Intern: Stärken und Schwächen. Extern: Chancen und Risiken.',
    },
    {
      id: 'k8',
      front: 'Wie hängen PESTLE und SWOT zusammen?',
      back: 'Die PESTLE-Faktoren liefern die externen **Chancen** und **Risiken** für die SWOT-Analyse.',
    },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'single',
        prompt: 'Ein Hersteller erhöht wegen Chipknappheit die Preise um 15 %. Welcher PESTLE-Bereich ist betroffen?',
        options: ['Economic', 'Technological', 'Political', 'Environmental'],
        answer: 0,
        explanation: 'Preise, Kosten und Lieferengpässe sind wirtschaftliche (ökonomische) Faktoren.',
      },
      {
        id: 'q2',
        type: 'multi',
        prompt: 'Welche Faktoren gehören zum **externen** Umfeld? Wähle alle passenden aus.',
        options: [
          'Neue Datenschutzvorgaben',
          'Ein gut ausgebildetes eigenes IT-Team',
          'Der Trend zu mobilem Arbeiten',
          'Veraltete Server im eigenen Rechenzentrum',
          'Steigende Energiepreise',
        ],
        answer: [0, 2, 4],
        explanation: 'Das eigene Team und die eigenen Server sind intern – sie gehören in der SWOT-Analyse zu Stärken bzw. Schwächen.',
      },
      {
        id: 'q3',
        type: 'wahr-falsch',
        prompt: 'Die PESTLE-Analyse bewertet die Stärken und Schwächen des eigenen Unternehmens.',
        answer: false,
        explanation: 'Stärken und Schwächen sind intern – dafür ist die SWOT-Analyse da. PESTLE schaut nur nach außen.',
      },
      {
        id: 'q4',
        type: 'zuordnung',
        prompt: 'Ordne jedem Beispiel den passenden PESTLE-Bereich zu.',
        pairs: [
          { left: 'Barrierefreiheitsstärkungsgesetz', right: 'Legal' },
          { left: 'Förderprogramm für Digitalisierung', right: 'Political' },
          { left: 'Homeoffice wird zum Standard', right: 'Social' },
          { left: 'Rechenzentren sollen CO₂ einsparen', right: 'Environmental' },
        ],
        explanation: 'Gesetz = Legal, Förderung = Political, gesellschaftlicher Trend = Social, Klimaschutz = Environmental.',
      },
      {
        id: 'q5',
        type: 'reihenfolge',
        prompt: 'Bringe die Bereiche in die Reihenfolge von P-E-S-T-L-E.',
        items: ['Political', 'Economic', 'Social', 'Technological', 'Legal', 'Environmental'],
        explanation: 'Denk an die Kette: Politics → Economy → Social → Technology → Laws → Environment.',
      },
      {
        id: 'q6',
        type: 'freitext',
        prompt:
          'Nenne zwei Chancen aus dem Umfeld, die für Homeoffice-Arbeitsplätze sprechen, und ordne sie jeweils einem PESTLE-Bereich zu.',
        modelAnswer:
          'z. B. **Social:** Mitarbeitende wünschen sich flexibles Arbeiten – der Betrieb wird attraktiver.\n**Technological:** Cloud-Dienste und VPN ermöglichen sicheres Arbeiten von zu Hause.\n**Environmental:** Weniger Pendelverkehr spart CO₂.',
        keywords: ['Social', 'Technolog', 'Environment'],
      },
    ],
  },
};
