// ENTWURF – aus Unterrichtsunterlagen (Teams, Stand 2026-12-12) in eigenen Worten erstellt, fachlich noch ungeprüft.
import type { Subtopic } from '../types';

/** Einrückung für Pseudocode in Tabellenzellen (Leerzeichen würden beim Rendern zusammenfallen). */
const E = '    ';

export const algorithmen: Subtopic = {
  id: 'algorithmen',
  title: 'Algorithmen: Pseudocode, Struktogramm & Schreibtischtest',
  summary:
    'Kontrollstrukturen, drei Darstellungsformen für Algorithmen und der Schreibtischtest mit Trace-Tabelle.',
  status: 'entwurf',
  relevance: 'hoch',
  goals: [
    'Du kannst die Kontrollstrukturen Sequenz, Verzweigung und Wiederholung (kopfgesteuert, fußgesteuert, Zählschleife) unterscheiden.',
    'Du kannst Programmablaufplan, Struktogramm und Pseudocode vergleichen und ihre Elemente einander zuordnen.',
    'Du kannst ein Struktogramm oder einen Pseudocode lesen und das Ergebnis bestimmen.',
    'Du kannst einen Schreibtischtest mit Trace-Tabelle systematisch durchführen und typische Fehler vermeiden.',
  ],
  sources: [
    'Unterricht LF5, Vortrag Lernsituation 3 (Modellierungssprachen, PAP & Struktogramm, Pseudocode)',
    'Unterricht LF5, Kann-Liste (Stand 2025-11-04), Lernsituation 3',
    'Unterricht LF5, Lernzettel (Algorithmen & Struktogramme, Schreibtischtest)',
    'Unterricht LF5, Methodenanleitung Schreibtischtest (nur Methode, Beispiel eigenes)',
    'Allgemeines Fachwissen',
  ],
  lesson: {
    slides: [
      {
        kicker: 'Einstieg',
        title: 'Erst planen, dann programmieren',
        blocks: [
          {
            type: 'definition',
            term: 'Algorithmus',
            text: 'Eine **eindeutige, endliche Folge von Schritten**, die eine Aufgabe löst. Gleiche Eingabe führt immer zum gleichen Ergebnis.',
          },
          {
            type: 'text',
            text: 'Im **Entwurf** planst du Algorithmen, bevor du Code schreibst. Dafür nutzt du Darstellungen, die von der Programmiersprache unabhängig sind: **Programmablaufplan (PAP)**, **Struktogramm** und **Pseudocode**.',
          },
          {
            type: 'beispiel',
            title: 'Aus der Praxis',
            text: 'Ein kleiner IT-Dienstleister will die CPU-Last seiner Kundenserver auswerten. Bevor jemand programmiert, beschreibt das Team den Ablauf als Pseudocode. So können alle den Plan lesen und prüfen, auch ohne Python- oder C#-Kenntnisse.',
          },
        ],
      },
      {
        kicker: 'Grundlagen',
        title: 'Die drei Kontrollstrukturen',
        blocks: [
          {
            type: 'text',
            text: 'Jeder strukturierte Algorithmus besteht aus nur **drei Bausteinen**. Sie lassen sich beliebig ineinander schachteln.',
          },
          {
            type: 'tabelle',
            head: ['Kontrollstruktur', 'Bedeutung', 'Pseudocode'],
            rows: [
              ['Sequenz (Folge)', 'Anweisungen laufen nacheinander ab', '`Anweisung 1` dann `Anweisung 2`'],
              [
                'Verzweigung (Auswahl, Selektion)',
                'Eine Bedingung entscheidet, welcher Zweig läuft',
                '`WENN … DANN … SONST … ENDE WENN`',
              ],
              [
                'Wiederholung (Schleife, Iteration)',
                'Ein Block läuft mehrmals, solange bzw. bis eine Bedingung gilt',
                '`SOLANGE … ENDE SOLANGE`, `FÜR … ENDE FÜR`',
              ],
            ],
          },
          {
            type: 'merke',
            text: 'Eine Verzweigung kann **einseitig** (nur DANN), **zweiseitig** (DANN und SONST) oder eine **Mehrfachauswahl** sein (je nach Wert einer Variablen, z. B. `FALLS … `).',
          },
        ],
      },
      {
        kicker: 'Schleifen',
        title: 'Kopfgesteuert, fußgesteuert, Zählschleife',
        blocks: [
          {
            type: 'tabelle',
            head: ['Schleifenart', 'Wann wird geprüft?', 'Mindestens ein Durchlauf?', 'Typisch'],
            rows: [
              ['Kopfgesteuert', 'Vor jedem Durchlauf', 'Nein, evtl. 0-mal', '`SOLANGE Bedingung` (while)'],
              ['Fußgesteuert', 'Nach jedem Durchlauf', 'Ja, immer mindestens 1-mal', '`WIEDERHOLE … SOLANGE Bedingung` (do-while)'],
              ['Zählschleife', 'Vor jedem Durchlauf (Zähler)', 'Nein', '`FÜR i := 1 BIS 10` (for)'],
            ],
          },
          {
            type: 'hinweis',
            tone: 'achtung',
            text: 'Fußgesteuerte Schleifen gibt es in zwei Formen: „wiederhole **solange** Bedingung wahr“ und „wiederhole **bis** Bedingung wahr“. Die Bedingungen sind genau umgekehrt. Lies also genau, welches Wort dasteht.',
          },
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'single',
              prompt:
                'Eine Anmeldemaske soll das Passwort **mindestens einmal** abfragen und so lange wiederholen, bis es stimmt. Welche Schleife passt am besten?',
              options: ['Kopfgesteuerte Schleife', 'Fußgesteuerte Schleife', 'Zählschleife', 'Gar keine Schleife'],
              answer: 1,
              explanation:
                'Die Abfrage muss mindestens einmal laufen, geprüft wird erst danach. Genau das leistet die fußgesteuerte Schleife.',
            },
          },
        ],
      },
      {
        kicker: 'Darstellungsformen',
        title: 'PAP, Struktogramm oder Pseudocode?',
        blocks: [
          {
            type: 'tabelle',
            head: ['', 'PAP (Flussdiagramm)', 'Struktogramm (Nassi-Shneiderman)', 'Pseudocode'],
            rows: [
              ['Art', 'Grafisch, Symbole mit Pfeilen', 'Grafisch, ineinander geschachtelte Blöcke', 'Text mit Schlüsselwörtern'],
              ['Norm', 'DIN 66001', 'DIN 66261', 'Keine feste Syntax'],
              [
                'Stärke',
                'Zeigt den Ablauf sehr anschaulich',
                'Erzwingt strukturierte Programmierung, kompakt',
                'Schnell geschrieben und geändert, nah am Code',
              ],
              [
                'Schwäche',
                'Wird bei großen Abläufen unübersichtlich, Pfeile erlauben wilde Sprünge',
                'Änderungen sind mühsam, weil Blöcke neu gezeichnet werden',
                'Uneinheitlich, jeder schreibt etwas anders',
              ],
            ],
          },
          {
            type: 'merke',
            text: 'Im Struktogramm gibt es **keine Sprünge** (kein GOTO). Jeder Block hat genau **einen Eingang und einen Ausgang**.',
          },
        ],
      },
      {
        kicker: 'Elemente',
        title: 'Wie sieht welche Struktur aus?',
        blocks: [
          {
            type: 'tabelle',
            head: ['Struktur', 'PAP', 'Struktogramm'],
            rows: [
              ['Start / Ende', 'Oval (abgerundetes Rechteck)', 'Kein eigenes Symbol, der Name steht oft oben'],
              ['Anweisung', 'Rechteck', 'Rechteck, Blöcke untereinander'],
              ['Ein-/Ausgabe', 'Parallelogramm', 'Rechteck mit „Eingabe:“ / „Ausgabe:“'],
              ['Verzweigung', 'Raute mit zwei Ausgängen (ja/nein)', 'Block mit Dreieck oben, darunter Ja- und Nein-Spalte'],
              [
                'Kopfgesteuerte Schleife',
                'Raute vor dem Schleifenkörper, Pfeil zurück',
                'Bedingung oben, Körper eingerückt darunter (Form wie ein umgedrehtes L)',
              ],
              [
                'Fußgesteuerte Schleife',
                'Raute nach dem Schleifenkörper, Pfeil zurück',
                'Körper eingerückt, Bedingung unten (Form wie ein L)',
              ],
            ],
          },
          {
            type: 'hinweis',
            tone: 'pruefung',
            text: 'In der Prüfung sollst du oft eine Darstellung in eine andere übersetzen, z. B. ein Struktogramm in Pseudocode. Ordne dafür zuerst jede Struktur zu: Wo ist die Schleife, wo die Verzweigung, was steckt worin?',
          },
        ],
      },
      {
        kicker: 'Pseudocode',
        title: 'So schreibst du Pseudocode',
        blocks: [
          {
            type: 'liste',
            items: [
              'Schlüsselwörter groß und einheitlich: `WENN`, `DANN`, `SONST`, `SOLANGE`, `FÜR`, `RÜCKGABE`.',
              'Jeden Block sauber abschließen: `ENDE WENN`, `ENDE SOLANGE`.',
              'Zuweisung und Vergleich auseinanderhalten: `x := 5` weist zu, `x = 5` vergleicht.',
              'Einrücken zeigt, was zu welchem Block gehört.',
            ],
          },
          {
            type: 'tabelle',
            caption: 'Beispiel: Priorität eines Störungstickets festlegen',
            head: ['Zeile', 'Pseudocode'],
            rows: [
              ['1', '`WENN betroffeneNutzer > 20 DANN`'],
              ['2', `\`${E}prio := "hoch"\``],
              ['3', '`SONST`'],
              ['4', `\`${E}prio := "normal"\``],
              ['5', '`ENDE WENN`'],
              ['6', '`Ausgabe: prio`'],
            ],
          },
        ],
      },
      {
        kicker: 'Selbst denken',
        title: 'Ein Struktogramm lesen',
        blocks: [
          {
            type: 'text',
            text: 'Das Struktogramm unten ist als Pseudocode notiert. Spiel es Durchlauf für Durchlauf durch.',
          },
          {
            type: 'tabelle',
            head: ['Zeile', 'Anweisung'],
            rows: [
              ['1', '`x := 1`'],
              ['2', '`n := 0`'],
              ['3', '`SOLANGE x < 50`'],
              ['4', `\`${E}x := x * 3\``],
              ['5', `\`${E}n := n + 1\``],
              ['6', '`ENDE SOLANGE`'],
              ['7', '`Ausgabe: x, n`'],
            ],
          },
          {
            type: 'aufdecken',
            prompt: 'Welche Werte haben x und n am Ende?',
            answer:
              '**x = 81, n = 4.**\nDurchläufe: x wird 3 (n = 1), 9 (n = 2), 27 (n = 3), 81 (n = 4). Jetzt ist `81 < 50` falsch, die Schleife endet.',
          },
        ],
      },
      {
        kicker: 'Schreibtischtest',
        title: 'Den Algorithmus von Hand prüfen',
        blocks: [
          {
            type: 'definition',
            term: 'Schreibtischtest',
            text: 'Du spielst einen Algorithmus **ohne Computer** Schritt für Schritt durch und notierst jede Änderung der Variablen in einer **Trace-Tabelle**. So findest du logische Fehler und bestimmst das Ergebnis.',
          },
          {
            type: 'schritte',
            title: 'In sechs Phasen zum Ergebnis',
            steps: [
              { title: '1. Code gliedern', text: 'Zeilen nummerieren, Funktion und Aufruf trennen, Schleifen und Verzweigungen markieren.' },
              { title: '2. Eingaben notieren', text: 'Eingabewerte und Indizes aufschreiben. Listen beginnen meist beim Index 0.' },
              { title: '3. Tabelle anlegen', text: 'Eine Spalte je Variable und Bedingung, dazu eine für die Ausgabe.' },
              { title: '4. Startzeile', text: 'Alle Anfangswerte in eine eigene Zeile schreiben. Nichts nur im Kopf behalten.' },
              { title: '5. Streng der Reihe nach', text: 'Jede Bedingung als wahr/falsch notieren, Rechenregeln beachten, Zähler erhöhen.' },
              { title: '6. Ergebnis prüfen', text: 'Rückgabe bzw. Ausgabe ablesen und auf Plausibilität prüfen.' },
            ],
          },
        ],
      },
      {
        kicker: 'Beispiel',
        title: 'Der Algorithmus: CPU-Last auswerten',
        blocks: [
          {
            type: 'text',
            text: 'Die Funktion bekommt eine Liste mit Messwerten der CPU-Last in Prozent. Sie ermittelt den **Höchstwert** und gibt den **Durchschnitt** als ganze Zahl zurück. `DIV` ist die Ganzzahldivision.',
          },
          {
            type: 'tabelle',
            head: ['Zeile', 'Pseudocode'],
            rows: [
              ['1', '`FUNKTION auswerten(last)`'],
              ['2', `\`${E}maximum := last[0]\``],
              ['3', `\`${E}summe := 0\``],
              ['4', `\`${E}i := 0\``],
              ['5', `\`${E}SOLANGE i < Länge(last)\``],
              ['6', `\`${E}${E}WENN last[i] > maximum DANN\``],
              ['7', `\`${E}${E}${E}maximum := last[i]\``],
              ['8', `\`${E}${E}ENDE WENN\``],
              ['9', `\`${E}${E}summe := summe + last[i]\``],
              ['10', `\`${E}${E}i := i + 1\``],
              ['11', `\`${E}ENDE SOLANGE\``],
              ['12', `\`${E}Ausgabe: maximum\``],
              ['13', `\`${E}RÜCKGABE summe DIV Länge(last)\``],
            ],
          },
          {
            type: 'beispiel',
            title: 'Aufruf',
            text: '`auswerten([40, 75, 92, 35])` – die Liste hat 4 Werte, die Indizes laufen von 0 bis 3.',
          },
        ],
      },
      {
        kicker: 'Beispiel',
        title: 'Die Trace-Tabelle',
        blocks: [
          {
            type: 'tabelle',
            head: ['Schritt', 'i', 'i < 4?', 'last[i]', 'last[i] > maximum?', 'maximum', 'summe'],
            rows: [
              ['Start', '0', '–', '–', '–', '40', '0'],
              ['1', '0', 'wahr', '40', 'falsch', '40', '40'],
              ['2', '1', 'wahr', '75', 'wahr', '75', '115'],
              ['3', '2', 'wahr', '92', 'wahr', '92', '207'],
              ['4', '3', 'wahr', '35', 'falsch', '92', '242'],
              ['Ende', '4', 'falsch', '–', '–', '92', '242'],
            ],
          },
          {
            type: 'text',
            text: 'Ausgabe: **92**. Rückgabe: `242 DIV 4` = **60**. Die Nachkommastellen von 60,5 werden **abgeschnitten**, nicht gerundet.',
          },
          {
            type: 'merke',
            text: 'Plausibilitätsprobe: Der Durchschnitt muss zwischen dem kleinsten (35) und dem größten Wert (92) liegen. 60 passt.',
          },
        ],
      },
      {
        kicker: 'Fallen',
        title: 'Typische Fehler beim Schreibtischtest',
        blocks: [
          {
            type: 'tabelle',
            head: ['Falle', 'So vermeidest du sie'],
            rows: [
              ['Ganzzahldivision gerundet statt abgeschnitten', '`7 DIV 2` ergibt 3, nicht 4'],
              ['Rechenregeln vergessen', 'Punkt vor Strich, Klammern zuerst: `2 + 3 * 4` = 14'],
              ['Off-by-one (einmal zu viel oder zu wenig)', '`<` und `<=` genau lesen, Grenzfall ausprobieren'],
              ['Endlosschleife', 'Prüfen, ob sich die Schleifenvariable wirklich ändert'],
              ['Zuweisung und Vergleich verwechselt', '`:=` (bzw. `=` im Code) weist zu, `=` (bzw. `==`) vergleicht'],
              ['Index außerhalb der Liste', 'Bei n Werten laufen die Indizes von 0 bis n − 1'],
            ],
          },
          {
            type: 'hinweis',
            tone: 'tipp',
            text: 'In C-ähnlichen Sprachen (C#, Java) gehört zu einem `if` ohne geschweifte Klammern **nur die nächste Anweisung**. Achte darauf, wenn der Code nicht als Pseudocode gegeben ist.',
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
              'Drei Kontrollstrukturen: **Sequenz**, **Verzweigung**, **Wiederholung**.',
              'Kopfgesteuert prüft vorher (evtl. 0 Durchläufe), fußgesteuert prüft nachher (mindestens 1 Durchlauf).',
              'PAP (DIN 66001) zeigt Abläufe mit Symbolen, das Struktogramm (DIN 66261) mit Blöcken ohne Sprünge, Pseudocode als Text.',
              'Schreibtischtest: Startzeile, streng der Reihe nach, jede Bedingung notieren, Ergebnis prüfen.',
            ],
          },
          {
            type: 'hinweis',
            tone: 'pruefung',
            text: 'Schreib in der Prüfung die Trace-Tabelle **sichtbar** auf. Auch wenn das Endergebnis falsch ist, gibt es oft Punkte für einen richtigen Rechenweg.',
          },
        ],
      },
    ],
  },
  cards: [
    {
      id: 'k1',
      front: 'Welche drei **Kontrollstrukturen** gibt es in der strukturierten Programmierung?',
      back: 'Sequenz (Folge), Verzweigung (Auswahl) und Wiederholung (Schleife).',
    },
    {
      id: 'k2',
      front: 'Was unterscheidet eine **kopfgesteuerte** von einer **fußgesteuerten** Schleife?',
      back: 'Kopfgesteuert prüft die Bedingung vor jedem Durchlauf, der Körper läuft evtl. gar nicht. Fußgesteuert prüft danach, der Körper läuft mindestens einmal.',
    },
    {
      id: 'k3',
      front: 'Wann nimmst du eine **Zählschleife**?',
      back: 'Wenn die Anzahl der Durchläufe vorher feststeht, z. B. `FÜR i := 1 BIS 10`.',
    },
    {
      id: 'k4',
      front: 'Nach welcher Norm werden **PAP** und **Struktogramm** gezeichnet?',
      back: 'PAP nach DIN 66001, Struktogramm (Nassi-Shneiderman) nach DIN 66261.',
    },
    {
      id: 'k5',
      front: 'Welches PAP-Symbol steht für **Ein-/Ausgabe**, welches für eine **Verzweigung**?',
      back: 'Ein-/Ausgabe: Parallelogramm. Verzweigung: Raute. Anweisung: Rechteck, Start/Ende: Oval.',
    },
    {
      id: 'k6',
      front: 'Wie sieht eine **Verzweigung** im Struktogramm aus?',
      back: 'Ein Block mit einem Dreieck oben, in dem die Bedingung steht. Darunter teilt er sich in eine Ja- und eine Nein-Spalte.',
    },
    {
      id: 'k7',
      front: 'Warum gilt das Struktogramm als „strukturiert“?',
      back: 'Es kennt keine Sprünge (kein GOTO). Jeder Block hat genau einen Eingang und einen Ausgang.',
    },
    {
      id: 'k8',
      front: 'Was ist **Pseudocode**?',
      back: 'Eine textuelle, informelle Beschreibung eines Algorithmus mit Schlüsselwörtern wie WENN, SOLANGE, FÜR. Er hat keine feste Syntax und ist unabhängig von der Programmiersprache.',
    },
    {
      id: 'k9',
      front: 'Was ist ein **Schreibtischtest**?',
      back: 'Ein Algorithmus wird ohne Computer Schritt für Schritt durchgespielt. Jede Änderung der Variablen kommt in eine Trace-Tabelle.',
    },
    {
      id: 'k10',
      front: 'Was ist ein **Off-by-one-Fehler**?',
      back: 'Eine Schleife läuft einmal zu oft oder einmal zu wenig, oft wegen `<` statt `<=` oder umgekehrt.',
      hint: 'Wie oft läuft FÜR i := 0 BIS 4?',
    },
    {
      id: 'k11',
      front: 'Was ergibt `17 DIV 5` und `17 MOD 5`?',
      back: '`17 DIV 5` = 3 (Ganzzahldivision, abgeschnitten), `17 MOD 5` = 2 (Rest).',
    },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'single',
        prompt: 'Welche Aussage über eine **kopfgesteuerte** Schleife stimmt?',
        options: [
          'Ihr Körper läuft immer mindestens einmal.',
          'Die Bedingung wird vor jedem Durchlauf geprüft.',
          'Sie braucht immer eine Zählvariable.',
          'Sie darf nicht in einer Verzweigung stehen.',
        ],
        answer: 1,
        explanation:
          'Die Bedingung steht „im Kopf“ und wird vor jedem Durchlauf geprüft. Ist sie gleich zu Beginn falsch, läuft der Körper kein einziges Mal.',
      },
      {
        id: 'q2',
        type: 'zuordnung',
        prompt: 'Ordne jedem Struktogramm-Element die Kontrollstruktur zu.',
        pairs: [
          { left: 'Rechtecke direkt untereinander', right: 'Sequenz' },
          { left: 'Block mit Dreieck oben und Ja-/Nein-Spalte', right: 'Verzweigung' },
          { left: 'Bedingung oben, Körper eingerückt darunter', right: 'Kopfgesteuerte Schleife' },
          { left: 'Körper eingerückt, Bedingung unten', right: 'Fußgesteuerte Schleife' },
        ],
        explanation:
          'Wo die Bedingung einer Schleife steht, verrät, wann sie geprüft wird: oben = vorher (kopfgesteuert), unten = nachher (fußgesteuert).',
      },
      {
        id: 'q3',
        type: 'zahl',
        prompt:
          `Ein Speicherplatz wächst jeden Monat. Welchen Wert hat speicher am Ende?\n\`speicher := 120\`, \`monat := 0\`\n\`SOLANGE speicher < 500\`\n\`${E}WENN speicher > 300 DANN\`\n\`${E}${E}speicher := speicher + 100\`\n\`${E}SONST\`\n\`${E}${E}speicher := speicher * 2\`\n\`${E}ENDE WENN\`\n\`${E}monat := monat + 1\`\n\`ENDE SOLANGE\``,
        answer: 580,
        unit: 'GB',
        explanation:
          'Monat 1: 120 ist nicht > 300, also verdoppeln → 240. Monat 2: wieder verdoppeln → 480. Monat 3: 480 > 300, also + 100 → 580. Jetzt ist `580 < 500` falsch, die Schleife endet.',
      },
      {
        id: 'q4',
        type: 'reihenfolge',
        prompt: 'Bring die Phasen eines systematischen Schreibtischtests in die richtige Reihenfolge.',
        items: [
          'Code gliedern und Zeilen nummerieren',
          'Eingabewerte und Indizes notieren',
          'Trace-Tabelle mit Spalten je Variable anlegen',
          'Startwerte in eine eigene Zeile schreiben',
          'Anweisungen streng der Reihe nach abarbeiten',
          'Ergebnis ablesen und auf Plausibilität prüfen',
        ],
        explanation:
          'Erst vorbereiten (gliedern, Eingaben, Tabelle), dann mit einer Startzeile beginnen, sauber durchrechnen und zum Schluss das Ergebnis prüfen.',
      },
      {
        id: 'q5',
        type: 'multi',
        prompt: 'Welche Fehler passieren beim Schreibtischtest besonders häufig? Wähle alle passenden aus.',
        options: [
          'Ganzzahldivision runden statt abschneiden',
          'Die Schleifenbedingung `<` wie `<=` behandeln',
          'Die Startwerte in eine eigene Zeile schreiben',
          'Punkt-vor-Strich-Regel vergessen',
          'Jede Bedingung als wahr/falsch notieren',
        ],
        answer: [0, 1, 3],
        explanation:
          'Runden statt Abschneiden, Off-by-one und falsche Rechenreihenfolge sind klassische Fallen. Startzeile und notierte Bedingungen sind dagegen genau das, was Fehler verhindert.',
      },
      {
        id: 'q6',
        type: 'wahr-falsch',
        prompt: 'Im Struktogramm kannst du mit einem Pfeil an eine beliebige Stelle des Ablaufs zurückspringen.',
        answer: false,
        explanation:
          'Sprünge gibt es nur im PAP. Das Struktogramm besteht aus geschachtelten Blöcken mit genau einem Eingang und einem Ausgang. Das erzwingt strukturierte Programmierung.',
      },
      {
        id: 'q7',
        type: 'zahl',
        prompt: `Welchen Wert hat summe am Ende?\n\`summe := 0\`\n\`FÜR i := 1 BIS 5\`\n\`${E}summe := summe + i * 2\`\n\`ENDE FÜR\``,
        answer: 30,
        explanation: 'Es werden 2 + 4 + 6 + 8 + 10 addiert, das ergibt 30.',
      },
      {
        id: 'q8',
        type: 'zahl',
        prompt:
          `Welchen Wert hat k am Ende?\n\`k := 10\`\n\`WIEDERHOLE\`\n\`${E}k := k + 5\`\n\`SOLANGE k < 10\``,
        answer: 15,
        explanation:
          'Die Schleife ist fußgesteuert: Der Körper läuft einmal (k = 15), erst dann wird geprüft. `15 < 10` ist falsch, also endet sie. Eine kopfgesteuerte Schleife mit gleicher Bedingung wäre gar nicht gelaufen (k = 10).',
      },
      {
        id: 'q9',
        type: 'single',
        prompt: 'Welches Symbol steht im **Programmablaufplan** für eine Ein- oder Ausgabe?',
        options: ['Rechteck', 'Raute', 'Parallelogramm', 'Oval'],
        answer: 2,
        explanation: 'Parallelogramm = Ein-/Ausgabe. Rechteck = Anweisung, Raute = Verzweigung, Oval = Start/Ende.',
      },
      {
        id: 'q10',
        type: 'freitext',
        prompt:
          'Ein Webshop berechnet Versandkosten: Ab einem Bestellwert von 50 € ist der Versand kostenlos, sonst kostet er 4,90 €. Schreibe dazu Pseudocode.',
        modelAnswer:
          `\`Eingabe: bestellwert\`\n\`WENN bestellwert >= 50 DANN\`\n\`${E}versand := 0\`\n\`SONST\`\n\`${E}versand := 4,90\`\n\`ENDE WENN\`\n\`Ausgabe: versand\``,
        keywords: ['WENN', 'SONST', '50'],
        explanation:
          'Wichtig sind eine zweiseitige Verzweigung, die richtige Grenze (`>=`, denn genau 50 € ist schon kostenlos) und ein sauberer Abschluss mit ENDE WENN.',
      },
    ],
  },
};
