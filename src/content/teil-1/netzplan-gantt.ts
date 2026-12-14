// ENTWURF – aus Unterrichtsunterlagen (Teams, Stand 2026-12-12) in eigenen Worten erstellt, fachlich noch ungeprüft.
// Netzplan-Kenngrößen, Zählweise (Start bei 0) und kritischer Pfad stammen aus dem Unterricht (LF8, LS1).
// Gantt-Diagramm und Fehlerprüfung sind mit allgemeinem Fachwissen ergänzt. Alle Werte mit Python nachgerechnet.
import type { Subtopic } from '../types';

export const netzplanGantt: Subtopic = {
  id: 'netzplan-gantt',
  title: 'Netzplan & Gantt-Diagramm',
  summary: 'Vorgänge planen, Puffer berechnen und den kritischen Pfad finden.',
  status: 'entwurf',
  relevance: 'hoch',
  goals: [
    'Du kannst aus einer Vorgangsliste mit Vorgängern einen Netzplan aufbauen.',
    'Du kannst FAZ, FEZ, SAZ, SEZ, Gesamtpuffer und freien Puffer per Vorwärts- und Rückwärtsrechnung bestimmen.',
    'Du kannst den kritischen Pfad ermitteln und erklären, warum er die Projektdauer festlegt.',
    'Du kannst einen Netzplan in ein Gantt-Diagramm übertragen und beide Darstellungen vergleichen.',
    'Du kannst einen vorgegebenen Netzplan auf Rechenfehler prüfen.',
  ],
  sources: [
    'Unterricht LF8, Vortrag Lernsituation 1 (Netzplan, kritischer Pfad)',
    'Unterricht LF8, Lösungen Lernsituation 1 (Netzplan-Tabelle, Zählweise)',
    'Unterricht LF8, Kann-Liste (Stand 2025-11-04)',
    'Unterricht LF2, Kann-Liste (Stand 2025-11-04)',
    'Unterricht LF9, Kann-Liste (Stand 2025-11-04) (Gantt-Diagramm als Lernziel)',
    'Allgemeines Fachwissen Projektmanagement (Gantt-Diagramm, Fehlerprüfung)',
  ],
  lesson: {
    slides: [
      {
        kicker: 'Einstieg',
        title: 'Wann sind die neuen Arbeitsplätze fertig?',
        blocks: [
          {
            type: 'text',
            text: 'Ein Projekt besteht aus vielen **Vorgängen**. Manche können parallel laufen, andere müssen warten, bis ein Vorgänger fertig ist. Ein **Netzplan** zeigt diese Abhängigkeiten und rechnet aus, wie lange das Projekt mindestens dauert.',
          },
          {
            type: 'beispiel',
            title: 'Unser Szenario',
            text: 'Ein kleiner IT-Dienstleister richtet für ein Steuerbüro zehn neue Arbeitsplätze ein. Die Kundin fragt: „Ab wann kann mein Team arbeiten – und was darf sich auf keinen Fall verzögern?“ Genau diese beiden Fragen beantwortet der Netzplan.',
          },
        ],
      },
      {
        kicker: 'Schritt 1',
        title: 'Die Vorgangsliste',
        blocks: [
          {
            type: 'text',
            text: 'Am Anfang steht eine Tabelle: Jeder Vorgang bekommt eine **Nummer**, eine **Dauer** und seine **Vorgänger**. Ein Vorgang darf erst starten, wenn **alle** Vorgänger fertig sind.',
          },
          {
            type: 'tabelle',
            head: ['Nr.', 'Vorgang', 'Dauer (Tage)', 'Vorgänger'],
            rows: [
              ['A', 'Anforderungen beim Kunden aufnehmen', '2', '–'],
              ['B', 'Hardware bestellen und liefern lassen', '5', 'A'],
              ['C', 'Software-Image vorbereiten', '3', 'A'],
              ['D', 'Netzwerkdosen und Switch installieren', '2', 'A'],
              ['E', 'Rechner aufstellen und Image aufspielen', '3', 'B, C'],
              ['F', 'Netzwerkanbindung testen', '1', 'D'],
              ['G', 'Gesamttest mit Druckern und Fachsoftware', '2', 'E, F'],
              ['H', 'Einweisung der Mitarbeitenden', '1', 'G'],
            ],
            caption: 'Vorgangsliste für die Einrichtung der Arbeitsplätze',
          },
        ],
      },
      {
        kicker: 'Schritt 2',
        title: 'Der Netzplanknoten',
        blocks: [
          {
            type: 'text',
            text: 'Jeder Vorgang wird zu einem **Knoten** (einem Kasten). Pfeile verbinden Vorgänger und Nachfolger. In jedem Knoten stehen sieben Werte:',
          },
          {
            type: 'tabelle',
            head: ['FAZ', 'Dauer', 'FEZ'],
            rows: [
              ['Nr.', 'Bezeichnung', ''],
              ['SAZ', 'GP | FP', 'SEZ'],
            ],
            caption: 'Ein möglicher Knotenaufbau. Die Anordnung variiert – halte dich an die Legende in der Aufgabe.',
          },
          {
            type: 'liste',
            items: [
              '**FAZ / FEZ:** frühester Anfangs- bzw. Endzeitpunkt',
              '**SAZ / SEZ:** spätester Anfangs- bzw. Endzeitpunkt, ohne das Projektende zu gefährden',
              '**GP:** Gesamtpuffer · **FP:** freier Puffer',
            ],
          },
        ],
      },
      {
        kicker: 'Schritt 3 und 4',
        title: 'Vorwärts- und Rückwärtsrechnung',
        blocks: [
          {
            type: 'vergleich',
            left: {
              title: 'Vorwärts',
              subtitle: 'von links nach rechts: FAZ und FEZ',
              points: [
                'Der erste Vorgang startet bei **0**.',
                '**FEZ = FAZ + Dauer**',
                'FAZ eines Vorgangs = FEZ des Vorgängers',
                'Mehrere Vorgänger: den **größten** FEZ nehmen – er muss auf den langsamsten warten.',
                'Der größte FEZ am Ende ist die **Projektdauer**.',
              ],
            },
            right: {
              title: 'Rückwärts',
              subtitle: 'von rechts nach links: SEZ und SAZ',
              points: [
                'Beim letzten Vorgang gilt **SEZ = FEZ** (Projektdauer).',
                '**SAZ = SEZ − Dauer**',
                'SEZ eines Vorgangs = SAZ des Nachfolgers',
                'Mehrere Nachfolger: den **kleinsten** SAZ nehmen – sonst käme ein Nachfolger zu spät.',
              ],
            },
          },
          {
            type: 'merke',
            text: 'Vorwärts = **Maximum** der Vorgänger-FEZ. Rückwärts = **Minimum** der Nachfolger-SAZ.',
          },
        ],
      },
      {
        kicker: 'Schritt 5',
        title: 'Gesamtpuffer und freier Puffer',
        blocks: [
          {
            type: 'definition',
            term: 'Gesamtpuffer (GP)',
            text: 'So viel darf sich ein Vorgang verschieben, **ohne das Projektende** zu gefährden. **GP = SAZ − FAZ** (oder SEZ − FEZ).',
          },
          {
            type: 'definition',
            term: 'Freier Puffer (FP)',
            text: 'So viel darf sich ein Vorgang verschieben, **ohne einen Nachfolger** zu verschieben. **FP = kleinster FAZ der Nachfolger − eigener FEZ**.',
          },
          {
            type: 'hinweis',
            tone: 'tipp',
            text: 'Der freie Puffer ist nie größer als der Gesamtpuffer. Beim letzten Vorgang rechnest du FP = Projektende − FEZ.',
          },
        ],
      },
      {
        kicker: 'Durchgerechnet',
        title: 'Das Beispiel Schritt für Schritt',
        blocks: [
          {
            type: 'schritte',
            title: 'Netzplan für die Arbeitsplätze',
            steps: [
              {
                title: 'Vorwärts: A bis D',
                text: 'A startet bei 0 und endet bei 0 + 2 = 2. B, C und D haben nur A als Vorgänger und starten deshalb bei 2.',
                result: 'B: 2 → 7 · C: 2 → 5 · D: 2 → 4',
              },
              {
                title: 'Vorwärts: E und F',
                text: 'E wartet auf B (FEZ 7) und C (FEZ 5). Das Maximum ist 7. F wartet nur auf D.',
                result: 'E: 7 → 10 · F: 4 → 5',
              },
              {
                title: 'Vorwärts: G und H',
                text: 'G wartet auf E (10) und F (5), also FAZ 10. H folgt auf G.',
                result: 'G: 10 → 12 · H: 12 → 13 · Projektdauer 13 Tage',
              },
              {
                title: 'Rückwärts: H bis E',
                text: 'H: SEZ 13, SAZ 12. G: SEZ 12, SAZ 10. E: SEZ 10, SAZ 7. F: SEZ 10, SAZ 9.',
                result: 'E: SAZ 7 · F: SAZ 9',
              },
              {
                title: 'Rückwärts: D bis A',
                text: 'D hat nur F als Nachfolger: SEZ 9, SAZ 7. B: SEZ 7, SAZ 2. C: SEZ 7, SAZ 4. A hat drei Nachfolger mit SAZ 2, 4 und 7 – das Minimum ist 2.',
                result: 'A: SEZ 2, SAZ 0',
              },
              {
                title: 'Puffer',
                text: 'GP = SAZ − FAZ. FP = kleinster FAZ der Nachfolger − FEZ. Beispiel D: GP = 7 − 2 = 5, FP = 4 − 4 = 0.',
                result: 'GP > 0 nur bei C (2), D (5) und F (5)',
              },
            ],
          },
        ],
      },
      {
        kicker: 'Ergebnis',
        title: 'Der fertige Netzplan als Tabelle',
        blocks: [
          {
            type: 'tabelle',
            head: ['Nr.', 'Dauer', 'FAZ', 'FEZ', 'SAZ', 'SEZ', 'GP', 'FP'],
            rows: [
              ['A', '2', '0', '2', '0', '2', '0', '0'],
              ['B', '5', '2', '7', '2', '7', '0', '0'],
              ['C', '3', '2', '5', '4', '7', '2', '2'],
              ['D', '2', '2', '4', '7', '9', '5', '0'],
              ['E', '3', '7', '10', '7', '10', '0', '0'],
              ['F', '1', '4', '5', '9', '10', '5', '5'],
              ['G', '2', '10', '12', '10', '12', '0', '0'],
              ['H', '1', '12', '13', '12', '13', '0', '0'],
            ],
            caption: 'Zeitpunkte in Tagen ab Projektstart (0). Projektdauer: 13 Tage.',
          },
          {
            type: 'definition',
            term: 'Kritischer Pfad',
            text: 'Die Kette der Vorgänge mit **Gesamtpuffer 0**. Jede Verzögerung dort verschiebt das ganze Projekt. Hier: **A → B → E → G → H** (2 + 5 + 3 + 2 + 1 = 13 Tage).',
          },
        ],
      },
      {
        kicker: 'Kurz gecheckt',
        title: 'Wer darf sich verspäten?',
        blocks: [
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'single',
              prompt:
                'Die Installation der Netzwerkdosen (D, GP 5, FP 0) dauert einen Tag länger. Was passiert?',
              options: [
                'Das Projekt dauert einen Tag länger.',
                'Nichts verschiebt sich, weil D Puffer hat.',
                'Der Test der Netzwerkanbindung (F) startet einen Tag später, das Projektende bleibt bei 13 Tagen.',
                'D liegt jetzt auf dem kritischen Pfad.',
              ],
              answer: 2,
              explanation:
                'D hat keinen freien Puffer: Der Nachfolger F rutscht sofort mit. Der Gesamtpuffer von 5 Tagen reicht aber locker – das Projektende bleibt gleich. D und F teilen sich diesen Puffer.',
            },
          },
        ],
      },
      {
        kicker: 'Gegenstück',
        title: 'Das Gantt-Diagramm',
        blocks: [
          {
            type: 'text',
            text: 'Ein **Gantt-Diagramm** (Balkenplan) zeigt jeden Vorgang als **Balken auf einer Zeitachse**. Achtung beim Übertragen: Der Netzplan zählt **Zeitpunkte** ab 0, der Kalender zählt **Tage** ab 1. FAZ 2 heißt also „startet an Tag 3“.',
          },
          {
            type: 'tabelle',
            head: ['Nr.', 'Arbeitstage', 'Balken (■ Arbeit, □ Gesamtpuffer)'],
            rows: [
              ['A', 'Tag 1–2', '`■■···········`'],
              ['B', 'Tag 3–7', '`··■■■■■······`'],
              ['C', 'Tag 3–5', '`··■■■□□······`'],
              ['D', 'Tag 3–4', '`··■■□□□□□····`'],
              ['E', 'Tag 8–10', '`·······■■■···`'],
              ['F', 'Tag 5', '`····■□□□□□···`'],
              ['G', 'Tag 11–12', '`··········■■·`'],
              ['H', 'Tag 13', '`············■`'],
            ],
            caption: 'Gantt-Diagramm zum Beispiel, jede Spalte ist ein Tag. D und F teilen sich ihren Puffer.',
          },
        ],
      },
      {
        kicker: 'Vergleich',
        title: 'Netzplan oder Gantt?',
        blocks: [
          {
            type: 'vergleich',
            left: {
              title: 'Netzplan',
              subtitle: 'Abhängigkeiten im Fokus',
              points: [
                'Zeigt genau, welcher Vorgang auf welchen wartet',
                'Liefert Puffer und kritischen Pfad rechnerisch',
                'Keine echte Zeitachse, Dauer nur als Zahl',
                'Bei vielen Vorgängen schnell unübersichtlich',
              ],
            },
            right: {
              title: 'Gantt-Diagramm',
              subtitle: 'Zeit im Fokus',
              points: [
                'Balken auf einer Kalenderachse, sofort lesbar',
                'Gut für Kunden, Statusmeetings und Ressourcenplanung',
                'Abhängigkeiten nur als zusätzliche Pfeile',
                'Puffer muss man vorher berechnen',
              ],
            },
          },
          {
            type: 'merke',
            text: 'In der Praxis rechnest du mit dem Netzplan und **zeigst** mit dem Gantt-Diagramm. Projektmanagement-Tools erzeugen beides aus derselben Vorgangsliste.',
          },
        ],
      },
      {
        kicker: 'Fehler finden',
        title: 'Ein Kollege hat gerechnet – stimmt das?',
        blocks: [
          {
            type: 'text',
            text: 'Prüfungsaufgaben geben oft einen fertigen Netzplan vor. Prüfe jeden Wert gegen die Regeln. Ein Kollege hat für unser Beispiel notiert:',
          },
          {
            type: 'tabelle',
            head: ['Nr.', 'Eingetragen', 'Seine Begründung'],
            rows: [
              ['A', 'SEZ 7, SAZ 5, GP 5', '„Der späteste Nachfolger startet bei 7.“'],
              ['E', 'FAZ 5, FEZ 8', '„C ist schon bei 5 fertig.“'],
              ['Kritischer Pfad', 'A → C → E → G → H', '„C ist der längste Vorgang nach A.“'],
            ],
          },
          {
            type: 'aufdecken',
            prompt: 'Finde zu jeder Zeile den Fehler und nenne den richtigen Wert.',
            answer:
              '**A:** Rückwärts gilt das **Minimum** der Nachfolger-SAZ (2, 4, 7) → SEZ 2, SAZ 0, GP 0. A ist kritisch.\n**E:** Vorwärts gilt das **Maximum** der Vorgänger-FEZ (B 7, C 5) → FAZ 7, FEZ 10.\n**Kritischer Pfad:** C ist mit 3 Tagen kürzer als B mit 5 und hat GP 2. Richtig ist A → B → E → G → H.\nFaustregel: Am Ende muss gelten SAZ ≥ FAZ, also nie ein negativer Puffer, und der kritische Pfad läuft lückenlos vom Start bis zum Ende.',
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
              'Vorwärts: **FEZ = FAZ + Dauer**, bei mehreren Vorgängern das **Maximum**.',
              'Rückwärts: **SAZ = SEZ − Dauer**, bei mehreren Nachfolgern das **Minimum**.',
              '**GP = SAZ − FAZ**, **FP = kleinster FAZ der Nachfolger − FEZ**.',
              'Kritischer Pfad = alle Vorgänge mit **GP 0**. Er bestimmt die Projektdauer.',
              'Das **Gantt-Diagramm** zeigt dieselben Vorgänge als Balken auf einer Zeitachse.',
            ],
          },
          {
            type: 'hinweis',
            tone: 'pruefung',
            text: 'Typisch: einen Netzplan vervollständigen, den kritischen Pfad angeben und beurteilen, was eine Verzögerung bewirkt. Schreib die Projektdauer mit Einheit hin und prüfe am Ende, ob der kritische Pfad lückenlos ist.',
          },
        ],
      },
    ],
  },
  cards: [
    {
      id: 'k1',
      front: 'Was bedeuten **FAZ** und **FEZ**?',
      back: 'Frühester Anfangszeitpunkt und frühester Endzeitpunkt eines Vorgangs. FEZ = FAZ + Dauer.',
    },
    {
      id: 'k2',
      front: 'Was bedeuten **SAZ** und **SEZ**?',
      back: 'Spätester Anfangszeitpunkt und spätester Endzeitpunkt, ohne das Projektende zu gefährden. SAZ = SEZ − Dauer.',
    },
    {
      id: 'k3',
      front: 'Ein Vorgang hat **mehrere Vorgänger**. Wie bestimmst du seinen FAZ?',
      back: 'Du nimmst den **größten** FEZ der Vorgänger. Der Vorgang muss auf den langsamsten warten.',
    },
    {
      id: 'k4',
      front: 'Ein Vorgang hat **mehrere Nachfolger**. Wie bestimmst du seinen SEZ?',
      back: 'Du nimmst den **kleinsten** SAZ der Nachfolger. Sonst würde ein Nachfolger zu spät starten.',
    },
    {
      id: 'k5',
      front: 'Wie berechnest du den **Gesamtpuffer (GP)**?',
      back: 'GP = SAZ − FAZ (gleichwertig: SEZ − FEZ). Er sagt, wie weit sich ein Vorgang verschieben darf, ohne das Projektende zu gefährden.',
    },
    {
      id: 'k6',
      front: 'Wie berechnest du den **freien Puffer (FP)**?',
      back: 'FP = kleinster FAZ der Nachfolger − eigener FEZ. Er sagt, wie weit sich ein Vorgang verschieben darf, ohne einen Nachfolger zu verschieben.',
    },
    {
      id: 'k7',
      front: 'Was ist der **kritische Pfad**?',
      back: 'Die Kette der Vorgänge mit Gesamtpuffer 0. Jede Verzögerung auf diesem Pfad verlängert das ganze Projekt.',
    },
    {
      id: 'k8',
      front: 'Welche Werte bekommt der **erste** und der **letzte** Vorgang?',
      back: 'Der erste Vorgang startet mit FAZ 0. Beim letzten Vorgang gilt SEZ = FEZ, also die Projektdauer.',
    },
    {
      id: 'k9',
      front: 'Was zeigt ein **Gantt-Diagramm**?',
      back: 'Jeden Vorgang als Balken auf einer Zeitachse. Gut lesbar für Kunden und Statusberichte, Abhängigkeiten nur über zusätzliche Pfeile.',
    },
    {
      id: 'k10',
      front: 'Ein Netzplan-Vorgang hat **FAZ 4**. An welchem Kalendertag startet er?',
      back: 'An Tag 5. Der Netzplan zählt Zeitpunkte ab 0, der Kalender zählt Tage ab 1.',
      hint: 'Zeitpunkt 0 = Beginn von Tag 1',
    },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'single',
        prompt: 'Ein Vorgang hat zwei Vorgänger mit FEZ 6 und FEZ 9. Wie groß ist sein FAZ?',
        options: ['6', '7,5', '9', '15'],
        answer: 2,
        explanation:
          'Ein Vorgang startet erst, wenn alle Vorgänger fertig sind. Deshalb zählt das Maximum der FEZ-Werte: 9.',
      },
      {
        id: 'q2',
        type: 'zahl',
        prompt:
          'Vorgangsliste: P (3 Tage, kein Vorgänger), Q (2, kein Vorgänger), R (4, nach P), S (5, nach P und Q), T (2, nach R), U (1, nach S und T). Wie lange dauert das Projekt mindestens?',
        answer: 10,
        unit: 'Tage',
        explanation:
          'Vorwärts: P 0→3, Q 0→2, R 3→7, S 3→8 (Maximum von 3 und 2), T 7→9, U 9→10 (Maximum von 8 und 9). Kritischer Pfad: P → R → T → U.',
      },
      {
        id: 'q3',
        type: 'zahl',
        prompt: 'Vorgangsliste: P (3 Tage, kein Vorgänger), Q (2, kein Vorgänger), R (4, nach P), S (5, nach P und Q), T (2, nach R), U (1, nach S und T). Projektdauer 10 Tage. Wie groß ist der **Gesamtpuffer** von Q?',
        answer: 2,
        unit: 'Tage',
        explanation:
          'Rückwärts: U SAZ 9, S SEZ 9 → SAZ 4. Q hat nur S als Nachfolger: SEZ 4, SAZ 4 − 2 = 2. GP = SAZ − FAZ = 2 − 0 = 2.',
      },
      {
        id: 'q4',
        type: 'zahl',
        prompt: 'Vorgangsliste: P (3 Tage, kein Vorgänger), Q (2, kein Vorgänger), R (4, nach P), S (5, nach P und Q), T (2, nach R), U (1, nach S und T). Wie groß ist der **freie Puffer** von Q?',
        answer: 1,
        unit: 'Tag',
        explanation:
          'FP = FAZ des Nachfolgers S − FEZ von Q = 3 − 2 = 1. S kann wegen P ohnehin erst bei 3 starten, Q darf sich also einen Tag verspäten, ohne S zu verschieben.',
      },
      {
        id: 'q5',
        type: 'zahl',
        prompt:
          'Ein Netzplan: A (2 Tage, kein Vorgänger), B (5, nach A), C (3, nach A), E (3, nach B und C), G (2, nach E), H (1, nach G). Weitere Vorgänge haben genug Puffer. Bisher dauert das Projekt 13 Tage. Jetzt dauert C 6 statt 3 Tage. Wie lange dauert das Projekt nun?',
        answer: 14,
        unit: 'Tage',
        explanation:
          'C endet jetzt bei 2 + 6 = 8 statt 5. E wartet auf B (7) und C (8) und startet erst bei 8. Alles danach rutscht einen Tag: 14 Tage. C hatte nur 2 Tage Gesamtpuffer, die Verzögerung war 3 Tage – ein Tag geht aufs Projektende. Neuer kritischer Pfad: A → C → E → G → H.',
      },
      {
        id: 'q6',
        type: 'reihenfolge',
        prompt: 'Bring die Arbeitsschritte zur Berechnung eines Netzplans in die richtige Reihenfolge.',
        items: [
          'Vorgangsliste mit Dauer und Vorgängern aufstellen',
          'Vorwärtsrechnung: FAZ und FEZ bestimmen',
          'Projektdauer am letzten Vorgang ablesen',
          'Rückwärtsrechnung: SEZ und SAZ bestimmen',
          'Gesamtpuffer und freien Puffer berechnen',
          'Kritischen Pfad markieren',
        ],
        explanation:
          'Erst die Liste, dann vorwärts bis zum Ende. Die Projektdauer ist der Startwert für die Rückwärtsrechnung. Puffer brauchst du, um den kritischen Pfad (GP 0) zu erkennen.',
      },
      {
        id: 'q7',
        type: 'zuordnung',
        prompt: 'Ordne jeder Formel die passende Kenngröße zu.',
        pairs: [
          { left: 'FAZ + Dauer', right: 'FEZ' },
          { left: 'SEZ − Dauer', right: 'SAZ' },
          { left: 'SAZ − FAZ', right: 'Gesamtpuffer' },
          { left: 'kleinster FAZ der Nachfolger − FEZ', right: 'Freier Puffer' },
        ],
        explanation:
          'Vorwärts addierst du die Dauer, rückwärts ziehst du sie ab. Der Gesamtpuffer vergleicht späteste und früheste Lage, der freie Puffer den eigenen Endzeitpunkt mit dem Start der Nachfolger.',
      },
      {
        id: 'q8',
        type: 'multi',
        prompt: 'Welche Aussagen zum **kritischen Pfad** stimmen? Wähle alle passenden aus.',
        options: [
          'Alle Vorgänge auf dem kritischen Pfad haben Gesamtpuffer 0.',
          'Er ist immer der Pfad mit den meisten Vorgängen.',
          'Verzögert sich ein Vorgang auf ihm, verlängert sich das Projekt.',
          'Seine Dauer entspricht der kürzestmöglichen Projektdauer.',
          'Ein Netzplan kann mehr als einen kritischen Pfad haben.',
        ],
        answer: [0, 2, 3, 4],
        explanation:
          'Entscheidend ist die Summe der Dauern, nicht die Anzahl der Vorgänge. Sind zwei Pfade gleich lang und am längsten, sind beide kritisch.',
      },
      {
        id: 'q9',
        type: 'wahr-falsch',
        prompt: 'Der freie Puffer eines Vorgangs kann größer sein als sein Gesamtpuffer.',
        answer: false,
        explanation:
          'Der freie Puffer ist immer kleiner oder gleich dem Gesamtpuffer. Beispiel D im Lektionsbeispiel: GP 5, aber FP 0, weil der Nachfolger F sofort mitrutscht.',
      },
      {
        id: 'q10',
        type: 'freitext',
        prompt:
          'Deine Kundin möchte einen Überblick über den Zeitplan. Erkläre ihr kurz, wann du einen Netzplan und wann ein Gantt-Diagramm einsetzt.',
        modelAnswer:
          'Mit dem **Netzplan** plane und berechne ich: Er zeigt, welcher Vorgang auf welchen wartet, und liefert Puffer und kritischen Pfad. Das **Gantt-Diagramm** zeige ich Ihnen zur Übersicht: Jeder Vorgang ist ein Balken auf dem Kalender, so sehen Sie sofort, was wann passiert und wann alles fertig ist.',
        keywords: ['Abhängig', 'kritisch', 'Balken', 'Zeitachse'],
        explanation:
          'Netzplan = Rechenwerkzeug für Abhängigkeiten und Puffer, Gantt = anschauliche Zeitdarstellung für Kommunikation und Statusberichte.',
      },
    ],
  },
};
