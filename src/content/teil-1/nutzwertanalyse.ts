import type { Subtopic } from '../types';

// PLATZHALTER – Testinhalt (recherchiert), wird durch eigene Materialien ersetzt.
export const nutzwertanalyse: Subtopic = {
  id: 'nutzwertanalyse',
  title: 'Angebotsvergleich & Nutzwertanalyse',
  summary: 'Angebote nicht nur nach Preis, sondern nach gewichteten Kriterien vergleichen.',
  status: 'platzhalter',
  relevance: 'hoch',
  goals: [
    'Du kannst quantitativen und qualitativen Angebotsvergleich unterscheiden.',
    'Du kannst eine Nutzwertanalyse Schritt für Schritt durchrechnen und das beste Angebot bestimmen.',
    'Du kannst Stärken und Grenzen der Nutzwertanalyse nennen.',
  ],
  sources: [
    'Allgemeines BWL-Grundwissen (Angebotsvergleich, Nutzwertanalyse)',
    'Rechenbeispiel mit eigenen Beispielzahlen',
  ],
  lesson: {
    slides: [
      {
        kicker: 'Einstieg',
        title: 'Billig ist nicht immer günstig',
        blocks: [
          {
            type: 'text',
            text: 'Dein Betrieb braucht neue Notebooks für den Außendienst. Drei Händler schicken Angebote. Das billigste Gerät hat aber den schwächsten Akku und kaum Service. Welches Angebot ist also das **beste**?',
          },
          {
            type: 'beispiel',
            title: 'Aus der Praxis',
            text: 'Ein Akku, der nur drei Stunden hält, kostet im Außendienst jeden Tag Zeit und Nerven. Das steht auf keinem Preisschild.',
          },
        ],
      },
      {
        kicker: 'Zwei Blickwinkel',
        title: 'Quantitativ oder qualitativ?',
        blocks: [
          {
            type: 'vergleich',
            left: {
              title: 'Quantitativer Vergleich',
              subtitle: 'Es zählt der Preis',
              points: [
                'Listenpreis minus Rabatt und Skonto',
                'Plus Bezugskosten, z. B. Versand',
                'Ergebnis: Bezugspreis',
                'Das günstigste Angebot gewinnt',
              ],
            },
            right: {
              title: 'Qualitativer Vergleich',
              subtitle: 'Es zählt mehr als der Preis',
              points: [
                'Qualität und Leistung',
                'Lieferzeit und Zuverlässigkeit',
                'Service und Garantie',
                'Umweltaspekte, z. B. Energieverbrauch',
              ],
            },
          },
          {
            type: 'merke',
            text: 'Die **Nutzwertanalyse** bringt beides zusammen: Sie macht auch Kriterien vergleichbar, die man nicht in Euro messen kann.',
          },
        ],
      },
      {
        kicker: 'Das Verfahren',
        title: 'Was ist eine Nutzwertanalyse?',
        blocks: [
          {
            type: 'definition',
            term: 'Nutzwertanalyse',
            text: 'Verfahren, mit dem du mehrere Angebote anhand **gewichteter Kriterien** vergleichst. Jedes Angebot bekommt Punkte – am Ende gewinnt das Angebot mit dem höchsten **Nutzwert**. Auch: Scoring-Modell.',
          },
          {
            type: 'hinweis',
            tone: 'tipp',
            title: 'K.-o.-Kriterien zuerst',
            text: 'Prüfe vorab die **Muss-Kriterien**. Ein Angebot, das z. B. erst nach dem Stichtag liefern kann, scheidet sofort aus – egal, wie viele Punkte es sonst bekäme.',
          },
        ],
      },
      {
        kicker: 'Schritt für Schritt',
        title: 'So gehst du vor',
        blocks: [
          {
            type: 'liste',
            style: 'nummern',
            items: [
              '**Kriterien festlegen** – z. B. Preis, Leistung, Akku, Service',
              '**Kriterien gewichten** – zusammen genau 100 %',
              '**Punkte vergeben** – Erfüllungsgrad je Angebot, z. B. 1 bis 10',
              '**Gewichtete Punkte berechnen** – Gewichtung × Punkte',
              '**Nutzwert bilden** – gewichtete Punkte je Angebot addieren',
              '**Entscheiden** – der höchste Nutzwert gewinnt',
            ],
          },
          {
            type: 'merke',
            text: 'Gewichtete Punkte = Gewichtung × Punkte\nNutzwert = Summe aller gewichteten Punkte',
          },
        ],
      },
      {
        kicker: 'Beispiel',
        title: 'Drei Notebooks im Vergleich',
        blocks: [
          {
            type: 'text',
            text: 'Dein Team hat vier Kriterien gewichtet und jedes Angebot mit 1 bis 10 Punkten bewertet (10 = sehr gut).',
          },
          {
            type: 'tabelle',
            head: ['Kriterium', 'Gewichtung', 'Notebook A', 'Notebook B', 'Notebook C'],
            rows: [
              ['Preis', '40 %', '7', '5', '9'],
              ['Leistung', '30 %', '8', '9', '5'],
              ['Akkulaufzeit', '20 %', '7', '8', '6'],
              ['Service & Garantie', '10 %', '6', '8', '4'],
            ],
            caption: 'Preise: A 949 €, B 1.149 €, C 799 €. Je günstiger, desto mehr Punkte beim Preis.',
          },
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'zahl',
              prompt: 'Probier es selbst: Wie hoch ist der Nutzwert von **Notebook A**?',
              answer: 7.2,
              tolerance: 0.05,
              unit: 'Punkte',
              hint: 'Für jedes Kriterium Gewichtung × Punkte – dann alles addieren.',
              explanation: '40 % × 7 + 30 % × 8 + 20 % × 7 + 10 % × 6 = 2,8 + 2,4 + 1,4 + 0,6 = 7,2 Punkte.',
            },
          },
        ],
      },
      {
        kicker: 'Lösung',
        title: 'Schritt für Schritt gerechnet',
        blocks: [
          {
            type: 'schritte',
            title: 'Nutzwerte der drei Notebooks',
            steps: [
              {
                title: 'Gewichtung prüfen',
                text: 'Addiere alle Gewichte: 40 % + 30 % + 20 % + 10 %. Nur bei genau 100 % ist die Gewichtung vollständig.',
                result: 'Summe = 100 %',
              },
              {
                title: 'Notebook A',
                text: 'Preis: 40 % × 7 = 2,8\nLeistung: 30 % × 8 = 2,4\nAkku: 20 % × 7 = 1,4\nService: 10 % × 6 = 0,6',
                result: 'Nutzwert A = 7,2',
              },
              {
                title: 'Notebook B',
                text: 'Preis: 40 % × 5 = 2,0\nLeistung: 30 % × 9 = 2,7\nAkku: 20 % × 8 = 1,6\nService: 10 % × 8 = 0,8',
                result: 'Nutzwert B = 7,1',
              },
              {
                title: 'Notebook C',
                text: 'Preis: 40 % × 9 = 3,6\nLeistung: 30 % × 5 = 1,5\nAkku: 20 % × 6 = 1,2\nService: 10 % × 4 = 0,4',
                result: 'Nutzwert C = 6,7',
              },
              {
                title: 'Entscheiden',
                text: 'Rangfolge: A (7,2) vor B (7,1) vor C (6,7). Das günstigste Notebook C landet nur auf Platz 3.',
                result: 'Sieger: Notebook A',
              },
            ],
          },
        ],
      },
      {
        kicker: 'Was wäre, wenn …?',
        title: 'Andere Gewichte, anderer Sieger?',
        blocks: [
          {
            type: 'text',
            text: 'Deine Chefin findet Leistung wichtiger als den Preis. Die Punkte bleiben gleich, nur die Gewichtung ändert sich:',
          },
          {
            type: 'tabelle',
            head: ['Kriterium', 'Neue Gewichtung', 'A', 'B', 'C'],
            rows: [
              ['Preis', '30 %', '7', '5', '9'],
              ['Leistung', '40 %', '8', '9', '5'],
              ['Akkulaufzeit', '20 %', '7', '8', '6'],
              ['Service & Garantie', '10 %', '6', '8', '4'],
            ],
          },
          {
            type: 'aufdecken',
            prompt: 'Welches Notebook gewinnt jetzt? Rechne erst selbst.',
            answer:
              '**Notebook B** gewinnt:\n- A: 2,1 + 3,2 + 1,4 + 0,6 = **7,3**\n- B: 1,5 + 3,6 + 1,6 + 0,8 = **7,5**\n- C: 2,7 + 2,0 + 1,2 + 0,4 = **6,3**\nEine Verschiebung um nur 10 Prozentpunkte reicht – und der Sieger wechselt.',
          },
        ],
      },
      {
        kicker: 'Bewertung',
        title: 'Stärken und Grenzen',
        blocks: [
          {
            type: 'vergleich',
            left: {
              title: 'Stärken',
              subtitle: 'Darum lohnt sie sich',
              points: [
                'Berücksichtigt auch qualitative Kriterien',
                'Macht die Entscheidung nachvollziehbar',
                'Viele Kriterien auf einen Blick',
              ],
            },
            right: {
              title: 'Grenzen',
              subtitle: 'Darauf musst du achten',
              points: [
                'Gewichte und Punkte sind subjektiv',
                'Kleine Änderungen können den Sieger drehen',
                'Überschneidende Kriterien zählen doppelt',
              ],
            },
          },
          {
            type: 'merke',
            text: 'Die Rechnung ist exakt – die Eingaben sind Einschätzungen. Lege Kriterien und Gewichte deshalb **vor** dem Vergleich fest und begründe sie.',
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
              '**Quantitativ** = Preisvergleich, **qualitativ** = weitere Kriterien wie Leistung oder Service.',
              'Die Gewichtungen ergeben zusammen **100 %**.',
              '**Gewichtung × Punkte** = gewichtete Punkte, ihre Summe = **Nutzwert**.',
              'Der **höchste Nutzwert** gewinnt – nicht automatisch der niedrigste Preis.',
            ],
          },
          {
            type: 'hinweis',
            tone: 'pruefung',
            text: 'Schreib den Rechenweg auf (Gewichtung × Punkte) und nenne am Ende ausdrücklich das beste Angebot. Für den Rechenweg gibt es oft Teilpunkte.',
          },
        ],
      },
    ],
  },
  cards: [
    {
      id: 'k1',
      front: 'Was vergleicht der **quantitative** Angebotsvergleich?',
      back: 'Den Preis: Listenpreis minus Rabatt und Skonto, plus Bezugskosten ergibt den Bezugspreis. Der niedrigste gewinnt.',
    },
    {
      id: 'k2',
      front: 'Was berücksichtigt der **qualitative** Angebotsvergleich?',
      back: 'Kriterien außer dem Preis, z. B. Qualität, Leistung, Lieferzeit, Service, Garantie oder Umweltaspekte.',
    },
    {
      id: 'k3',
      front: 'Nenne die Schritte der **Nutzwertanalyse**.',
      back: 'Kriterien festlegen → gewichten (100 %) → Punkte vergeben → Gewichtung × Punkte → summieren → höchster Nutzwert gewinnt.',
    },
    {
      id: 'k4',
      front: 'Welche Summe müssen die **Gewichtungen** ergeben?',
      back: 'Genau **100 %** (bzw. 1,0).',
    },
    {
      id: 'k5',
      front: 'Wie berechnest du **gewichtete Punkte**?',
      back: 'Gewichtung × Punkte, z. B. 40 % × 7 = 2,8.',
    },
    {
      id: 'k6',
      front: 'Was ist der **Nutzwert** eines Angebots?',
      back: 'Die Summe seiner gewichteten Punkte. Das Angebot mit dem höchsten Nutzwert ist das beste.',
    },
    {
      id: 'k7',
      front: 'Was sind **K.-o.-Kriterien**?',
      back: 'Muss-Kriterien. Erfüllt ein Angebot sie nicht, scheidet es vor der Bewertung aus – egal, wie viele Punkte es sonst hätte.',
    },
    {
      id: 'k8',
      front: 'Nenne zwei **Stärken** der Nutzwertanalyse.',
      back: 'z. B. berücksichtigt qualitative Kriterien, macht Entscheidungen nachvollziehbar, zeigt viele Kriterien auf einen Blick.',
    },
    {
      id: 'k9',
      front: 'Was ist die größte **Schwäche** der Nutzwertanalyse?',
      back: 'Sie ist **subjektiv**: Gewichte und Punkte sind Einschätzungen. Kleine Änderungen können das Ergebnis drehen.',
    },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'reihenfolge',
        prompt: 'Bringe die Schritte der Nutzwertanalyse in die richtige Reihenfolge.',
        items: [
          'Kriterien festlegen',
          'Kriterien gewichten (Summe 100 %)',
          'Punkte je Angebot vergeben',
          'Gewichtete Punkte berechnen',
          'Gewichtete Punkte zum Nutzwert addieren',
          'Angebot mit dem höchsten Nutzwert wählen',
        ],
        explanation:
          'Erst legst du fest, was zählt und wie stark. Dann bewertest du die Angebote, rechnest und entscheidest.',
      },
      {
        id: 'q2',
        type: 'zahl',
        prompt:
          'Preis (35 %), Leistung (30 %) und Service (15 %) sind schon gewichtet. Welche Gewichtung bekommt das vierte Kriterium **Akkulaufzeit**?',
        answer: 20,
        unit: '%',
        explanation: 'Alle Gewichte ergeben zusammen 100 %: 100 % − 35 % − 30 % − 15 % = 20 %.',
      },
      {
        id: 'q3',
        type: 'zahl',
        prompt:
          'Ein Monitor wird bewertet: Bildqualität 50 % (8 Punkte), Ergonomie 30 % (6 Punkte), Preis 20 % (9 Punkte). Berechne den **Nutzwert**.',
        answer: 7.6,
        tolerance: 0.05,
        unit: 'Punkte',
        hint: 'Gewichtung × Punkte – dann alles addieren.',
        explanation: '50 % × 8 = 4,0; 30 % × 6 = 1,8; 20 % × 9 = 1,8. Summe: 4,0 + 1,8 + 1,8 = 7,6 Punkte.',
      },
      {
        id: 'q4',
        type: 'zuordnung',
        prompt: 'Ordne jedem Begriff die passende Bedeutung zu.',
        pairs: [
          { left: 'Gewichtung', right: 'Wie wichtig ist ein Kriterium?' },
          { left: 'Punkte', right: 'Wie gut erfüllt ein Angebot ein Kriterium?' },
          { left: 'Gewichtete Punkte', right: 'Gewichtung × Punkte' },
          { left: 'Nutzwert', right: 'Summe aller gewichteten Punkte eines Angebots' },
        ],
        explanation:
          'Die Gewichtung sagt, wie viel ein Kriterium zählt, die Punkte sagen, wie gut ein Angebot es erfüllt. Multipliziert und addiert ergibt sich der Nutzwert.',
      },
      {
        id: 'q5',
        type: 'multi',
        prompt: 'Welche Aussagen beschreiben **Grenzen** der Nutzwertanalyse? Wähle alle passenden aus.',
        options: [
          'Gewichte und Punkte beruhen auf subjektiven Einschätzungen.',
          'Kleine Änderungen der Gewichte können den Sieger ändern.',
          'Qualitative Kriterien lassen sich nicht berücksichtigen.',
          'Die Entscheidung wird schriftlich nachvollziehbar.',
          'Überschneiden sich Kriterien, zählt ein Aspekt doppelt.',
        ],
        answer: [0, 1, 4],
        explanation:
          'Qualitative Kriterien einzubeziehen und Entscheidungen nachvollziehbar zu machen, sind gerade die Stärken der Nutzwertanalyse.',
      },
      {
        id: 'q6',
        type: 'wahr-falsch',
        prompt: 'Weil bei der Nutzwertanalyse gerechnet wird, ist ihr Ergebnis objektiv.',
        answer: false,
        explanation:
          'Die Rechnung ist exakt, aber Gewichte und Punkte legen Menschen fest. Das Ergebnis bleibt subjektiv und sollte begründet werden.',
      },
      {
        id: 'q7',
        type: 'freitext',
        prompt:
          'Deine Chefin fragt: „Warum nehmen wir nicht einfach das billigste Notebook?“ Erkläre ihr in zwei bis drei Sätzen, was eine Nutzwertanalyse zusätzlich leistet.',
        modelAnswer:
          'Ein reiner Preisvergleich zeigt nur die Kosten. Die **Nutzwertanalyse** bezieht auch **qualitative Kriterien** wie Leistung, Akkulaufzeit oder Service ein. Durch **Gewichtung** und **Punkte** sehen wir, welches Angebot insgesamt den größten Nutzen bringt – und die Entscheidung ist nachvollziehbar.',
        keywords: ['qualitativ', 'Kriterien', 'Gewicht', 'Punkte'],
        explanation:
          'Das billigste Angebot ist nicht automatisch das beste. Die Nutzwertanalyse macht sichtbar, was ein Angebot außer dem Preis leistet.',
      },
    ],
  },
};
