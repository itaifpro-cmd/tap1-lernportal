// PLATZHALTER – Testinhalt (recherchiert), wird durch eigene Materialien ersetzt.
import type { Subtopic } from '../types';

export const zahlensysteme: Subtopic = {
  id: 'zahlensysteme',
  title: 'Binär, Dezimal, Hexadezimal',
  summary: 'Zahlen zwischen den Systemen umrechnen – mit Stellenwerten statt Auswendiglernen.',
  status: 'platzhalter',
  relevance: 'hoch',
  goals: [
    'Du kannst erklären, wie ein Stellenwertsystem mit Basis 10, 2 oder 16 aufgebaut ist.',
    'Du kannst Zahlen sicher zwischen Dezimal-, Binär- und Hexadezimalsystem umrechnen.',
    'Du kannst Hexadezimalzahlen im IT-Alltag lesen, z. B. Farbcodes und MAC-Adressen.',
  ],
  sources: [
    'Allgemeines Fachwissen (Zahlensysteme)',
    'IEEE 802 (MAC-Adressen)',
    'RFC 4291 (IPv6-Adressen)',
    'W3C CSS Color (Hex-Farbcodes)',
  ],
  lesson: {
    slides: [
      {
        kicker: 'Einstieg',
        title: 'Warum rechnet die IT mit 0 und 1?',
        blocks: [
          {
            type: 'text',
            text: 'Digitale Schaltungen unterscheiden nur zwei Zustände: Spannung an oder aus, also 1 oder 0. Eine solche Stelle ist die kleinste Informationseinheit, das **Bit**. Lange Ketten aus Nullen und Einsen sind aber schwer lesbar – deshalb nutzt die IT das **Hexadezimalsystem** als Kurzschrift.',
          },
          {
            type: 'beispiel',
            title: 'Hier begegnen dir Hexzahlen',
            text: '- Farbcode im Webdesign: `#FF8800`\n- MAC-Adresse einer Netzwerkkarte: `00:1A:2B:3C:4D:5E` (48 Bit)\n- IPv6-Adresse: `2001:db8::1` (128 Bit)',
          },
        ],
      },
      {
        kicker: 'Grundlagen',
        title: 'Stellenwertsysteme: Jede Stelle hat ihren Wert',
        blocks: [
          {
            type: 'text',
            text: 'Der Wert einer Ziffer hängt von ihrer **Position** ab. Die **Basis** gibt an, wie viele verschiedene Ziffern es gibt. Im Dezimalsystem gilt zum Beispiel: 345 = 3 · 100 + 4 · 10 + 5 · 1.',
          },
          {
            type: 'tabelle',
            head: ['System', 'Basis', 'Ziffern', 'Schreibweise'],
            rows: [
              ['Dezimal', '10', '0 bis 9', '42 oder 42₁₀'],
              ['Binär (Dual)', '2', '0 und 1', '101010₂ oder 0b101010'],
              ['Hexadezimal', '16', '0 bis 9 und A bis F', '2A₁₆ oder 0x2A'],
            ],
            caption: 'Alle drei Schreibweisen stehen für dieselbe Zahl: 42.',
          },
          {
            type: 'merke',
            text: 'Stellenwert = Basis hoch Position. Du zählst die Positionen **von rechts** und beginnst bei 0.',
          },
        ],
      },
      {
        kicker: 'Binär → Dezimal',
        title: 'Stellenwerte addieren',
        blocks: [
          {
            type: 'text',
            text: 'Schreib über jedes Bit seinen Stellenwert: 128, 64, 32, 16, 8, 4, 2, 1. Dann addierst du alle Stellenwerte, unter denen eine **1** steht.',
          },
          {
            type: 'tabelle',
            head: ['128', '64', '32', '16', '8', '4', '2', '1'],
            rows: [['1', '0', '1', '1', '0', '1', '1', '0']],
            caption: '1011 0110₂ = 128 + 32 + 16 + 4 + 2 = 182',
          },
          {
            type: 'diagramm',
            id: 'bit-schalter',
            caption: 'Leg die Schalter um und beobachte, wie sich Dezimal- und Hex-Wert ändern.',
          },
        ],
      },
      {
        kicker: 'Dezimal → Binär',
        title: 'Weg 1: Stellenwerte abziehen',
        blocks: [
          {
            type: 'text',
            text: 'Geh die Stellenwerte von 128 abwärts durch. Passt der Wert in deine Zahl, schreibst du eine **1** und ziehst ihn ab. Passt er nicht, schreibst du eine **0**.',
          },
          {
            type: 'schritte',
            title: 'Beispiel: 168 ins Binärsystem',
            steps: [
              { title: '128 prüfen', text: '128 passt in 168 → **1**. Rest: 168 − 128 = 40.', result: 'Rest 40' },
              { title: '64 und 32 prüfen', text: '64 passt nicht in 40 → **0**. 32 passt → **1**. Rest: 40 − 32 = 8.', result: 'Rest 8' },
              { title: '16 und 8 prüfen', text: '16 passt nicht in 8 → **0**. 8 passt genau → **1**. Rest: 0.', result: 'Rest 0' },
              { title: 'Mit Nullen auffüllen', text: 'Für 4, 2 und 1 bleibt nichts übrig → jeweils **0**.', result: '168 = 1010 1000₂' },
            ],
          },
        ],
      },
      {
        kicker: 'Dezimal → Binär',
        title: 'Weg 2: Division mit Rest',
        blocks: [
          {
            type: 'text',
            text: 'Teile die Zahl immer wieder durch 2 und notiere jeweils den Rest – so lange, bis 0 herauskommt. Beispiel: 77.',
          },
          {
            type: 'tabelle',
            head: ['Rechnung', 'Ergebnis', 'Rest'],
            rows: [
              ['77 ÷ 2', '38', '1'],
              ['38 ÷ 2', '19', '0'],
              ['19 ÷ 2', '9', '1'],
              ['9 ÷ 2', '4', '1'],
              ['4 ÷ 2', '2', '0'],
              ['2 ÷ 2', '1', '0'],
              ['1 ÷ 2', '0', '1'],
            ],
            caption: 'Reste von unten nach oben: 1001101₂ = 77 (als Byte: 0100 1101₂)',
          },
          {
            type: 'merke',
            text: 'Die Reste liest du **von unten nach oben**. Der erste Rest ist das Bit ganz rechts (Stellenwert 1).',
          },
        ],
      },
      {
        kicker: 'Hexadezimal',
        title: '16 Ziffern – 4 Bit pro Ziffer',
        blocks: [
          {
            type: 'definition',
            term: 'Nibble (Halbbyte)',
            text: 'Eine Gruppe aus 4 Bit. Sie kann 16 Werte (0 bis 15) annehmen – genau so viele, wie es Hex-Ziffern gibt. Ein Byte besteht aus zwei Nibbles.',
          },
          {
            type: 'tabelle',
            head: ['Dez', 'Binär', 'Hex', 'Dez', 'Binär', 'Hex'],
            rows: [
              ['0', '0000', '0', '8', '1000', '8'],
              ['1', '0001', '1', '9', '1001', '9'],
              ['2', '0010', '2', '10', '1010', 'A'],
              ['3', '0011', '3', '11', '1011', 'B'],
              ['4', '0100', '4', '12', '1100', 'C'],
              ['5', '0101', '5', '13', '1101', 'D'],
              ['6', '0110', '6', '14', '1110', 'E'],
              ['7', '0111', '7', '15', '1111', 'F'],
            ],
          },
        ],
      },
      {
        kicker: 'Binär ↔ Hex',
        title: 'In 4er-Gruppen denken',
        blocks: [
          {
            type: 'schritte',
            title: 'Beispiel: 1011 0110₂ ins Hexadezimalsystem',
            steps: [
              {
                title: 'Von rechts in 4er-Gruppen teilen',
                text: 'Fehlen ganz links Stellen, füllst du mit Nullen auf.',
                result: '1011 | 0110',
              },
              { title: 'Jede Gruppe übersetzen', text: '1011 = 8 + 2 + 1 = 11 = **B**\n0110 = 4 + 2 = **6**', result: 'B | 6' },
              { title: 'Zusammensetzen', text: 'Die Hex-Ziffern in derselben Reihenfolge aufschreiben.', result: '1011 0110₂ = B6₁₆ = 0xB6' },
            ],
          },
          {
            type: 'aufdecken',
            prompt: 'Und rückwärts: Wie lautet 0x3C im Binärsystem?',
            answer: 'Jede Hex-Ziffer wird zu genau 4 Bit:\n**3** = 0011 und **C** = 1100\n→ **0011 1100₂** (dezimal 60)',
          },
        ],
      },
      {
        kicker: 'Hex → Dezimal',
        title: 'Stellenwerte mit Basis 16',
        blocks: [
          {
            type: 'text',
            text: 'Die Stellenwerte im Hexadezimalsystem sind von rechts: 16⁰ = 1, 16¹ = 16, 16² = 256 und 16³ = 4.096.',
          },
          {
            type: 'schritte',
            title: 'Beispiel: 0x1F4 ins Dezimalsystem',
            steps: [
              { title: 'Ziffern übersetzen', text: '1 → 1, F → 15, 4 → 4' },
              { title: 'Mit Stellenwerten multiplizieren', text: '1 · 256 + 15 · 16 + 4 · 1', result: '256 + 240 + 4' },
              { title: 'Addieren', text: 'Alle Produkte zusammenzählen.', result: '0x1F4 = 500' },
            ],
          },
          {
            type: 'beispiel',
            title: 'Farbcode #FF8800',
            text: 'Je zwei Hex-Ziffern bilden einen Farbkanal: Rot **FF** = 255, Grün **88** = 8 · 16 + 8 = 136, Blau **00** = 0. Ergebnis: ein kräftiges Orange.',
          },
        ],
      },
      {
        kicker: 'Challenge',
        title: 'Stell die 42 ein!',
        blocks: [
          {
            type: 'text',
            text: 'Zerlege 42 in Stellenwerte und leg genau die passenden Schalter um. Schaffst du es ohne Ausprobieren?',
          },
          { type: 'diagramm', id: 'bit-schalter', props: { ziel: 42 } },
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'zahl',
              prompt: 'Und jetzt ohne Schalter: Rechne 1100 1000₂ in eine Dezimalzahl um.',
              answer: 200,
              explanation: 'Einsen stehen bei den Stellenwerten 128, 64 und 8: 128 + 64 + 8 = 200.',
            },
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
              'Stellenwert = Basis hoch Position, von rechts ab 0 gezählt.',
              'Dezimal → Binär: Stellenwerte (128 … 1) abziehen oder durch 2 teilen.',
              'Binär ↔ Hex: in 4er-Gruppen (Nibbles) umrechnen.',
              'Hex → Dezimal: Ziffer mal Stellenwert (1, 16, 256 …), dann addieren.',
            ],
          },
          {
            type: 'hinweis',
            tone: 'pruefung',
            text: 'Notier dir zu Beginn die Stellenwerte 128 … 1 und A = 10 bis F = 15. Zeig deinen Rechenweg – das bringt oft Teilpunkte.',
          },
        ],
      },
    ],
  },
  cards: [
    {
      id: 'k1',
      front: 'Welche Basis und welche Ziffern hat das **Hexadezimalsystem**?',
      back: 'Basis 16. Ziffern 0 bis 9 und A bis F (A = 10, B = 11 … F = 15).',
    },
    {
      id: 'k2',
      front: 'Nenne die **Stellenwerte eines Bytes** von links nach rechts.',
      back: '128 – 64 – 32 – 16 – 8 – 4 – 2 – 1 (also 2⁷ bis 2⁰).',
    },
    {
      id: 'k3',
      front: 'Wie funktioniert **Dezimal → Binär** mit Division mit Rest?',
      back: 'Immer wieder durch 2 teilen, bis 0 herauskommt. Die Reste von unten nach oben gelesen ergeben die Binärzahl.',
    },
    {
      id: 'k4',
      front: 'Was ist ein **Nibble**?',
      back: 'Ein Halbbyte aus 4 Bit. Es hat 16 mögliche Werte (0 bis 15) und entspricht genau einer Hex-Ziffer.',
    },
    {
      id: 'k5',
      front: 'Wie rechnest du **Binär → Hex** um?',
      back: 'Von rechts in 4er-Gruppen teilen, jede Gruppe in eine Hex-Ziffer übersetzen, Ziffern zusammensetzen.',
      hint: '1011 0110 → B6',
    },
    {
      id: 'k6',
      front: 'Welche Stellenwerte hat das **Hexadezimalsystem**?',
      back: 'Von rechts: 16⁰ = 1, 16¹ = 16, 16² = 256, 16³ = 4.096.',
    },
    {
      id: 'k7',
      front: 'Wie viele verschiedene Werte kannst du mit **n Bit** darstellen?',
      back: '2ⁿ Werte. Beispiel: 8 Bit → 2⁸ = 256 Werte, also 0 bis 255.',
    },
    {
      id: 'k8',
      front: 'Welchen Wert hat **0xFF** – dezimal und binär?',
      back: '255 = 1111 1111₂ – der größte Wert, der in ein Byte passt.',
    },
    {
      id: 'k9',
      front: 'Was bedeutet der Farbcode **#FF8800**?',
      back: 'Rot FF = 255, Grün 88 = 136, Blau 00 = 0 – ein kräftiges Orange.',
    },
    {
      id: 'k10',
      front: 'Wo begegnen dir **Hexzahlen** in der IT?',
      back: 'z. B. Farbcodes (#FF8800), MAC-Adressen (48 Bit = 12 Hex-Ziffern) und IPv6-Adressen (128 Bit).',
    },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'zahl',
        prompt: 'Rechne 1011 0011₂ in eine Dezimalzahl um.',
        answer: 179,
        explanation: 'Einsen stehen bei 128, 32, 16, 2 und 1: 128 + 32 + 16 + 2 + 1 = 179.',
      },
      {
        id: 'q2',
        type: 'single',
        prompt: 'Welche Binärzahl entspricht der Dezimalzahl **100**?',
        options: ['0110 0100₂', '0110 0010₂', '0101 0100₂', '1100 1000₂'],
        answer: 0,
        explanation: '100 = 64 + 32 + 4. An genau diesen Stellen steht eine 1: 0110 0100₂.',
      },
      {
        id: 'q3',
        type: 'zahl',
        prompt: 'Rechne AC₁₆ in eine Dezimalzahl um.',
        answer: 172,
        explanation: 'A = 10 und C = 12. Also 10 · 16 + 12 · 1 = 160 + 12 = 172.',
      },
      {
        id: 'q4',
        type: 'single',
        prompt: 'Welche Hexadezimalzahl entspricht **1101 1110₂**?',
        options: ['DE₁₆', 'ED₁₆', 'CE₁₆', 'DF₁₆'],
        answer: 0,
        explanation: 'In 4er-Gruppen: 1101 = 13 = D und 1110 = 14 = E. Zusammen: DE₁₆.',
      },
      {
        id: 'q5',
        type: 'wahr-falsch',
        prompt: 'Mit 8 Bit kannst du die Zahlen von 0 bis 256 darstellen.',
        answer: false,
        explanation: '8 Bit ergeben 2⁸ = 256 verschiedene Werte. Weil die Zählung bei 0 beginnt, reicht der Bereich nur bis 255.',
      },
      {
        id: 'q6',
        type: 'zuordnung',
        prompt: 'Ordne jedem Nibble die passende Hex-Ziffer zu.',
        pairs: [
          { left: '1010', right: 'A' },
          { left: '1100', right: 'C' },
          { left: '1111', right: 'F' },
          { left: '0111', right: '7' },
        ],
        explanation: '1010 = 10 = A, 1100 = 12 = C, 1111 = 15 = F und 0111 = 4 + 2 + 1 = 7.',
      },
      {
        id: 'q7',
        type: 'reihenfolge',
        prompt: 'Sortiere die Zahlen aufsteigend – den kleinsten Wert zuerst.',
        items: ['1010₂', 'F₁₆', '20₁₀', '1F₁₆', '10 0000₂'],
        explanation: '1010₂ = 10, F₁₆ = 15, 20₁₀ = 20, 1F₁₆ = 16 + 15 = 31 und 10 0000₂ = 32.',
      },
    ],
  },
};
