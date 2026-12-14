// ENTWURF – aus Unterrichtsunterlagen (Teams, Stand 2026-12-12) in eigenen Worten erstellt, fachlich noch ungeprüft.
import type { Subtopic } from '../types';
import { buchLink } from '../buch';

export const oopUml: Subtopic = {
  id: 'oop-uml',
  title: 'Objektorientierung & UML-Klassendiagramm',
  summary: 'Programmierparadigmen, Klassen und Objekte, Kapselung – und wie du aus Anforderungen ein Klassendiagramm baust.',
  status: 'entwurf',
  relevance: 'hoch',
  goals: [
    'Du kannst imperative und deklarative Programmierparadigmen unterscheiden und die OOP einordnen.',
    'Du kannst die Begriffe Klasse, Objekt, Attribut und Methode an einem Beispiel erklären.',
    'Du kannst Kapselung und die Sichtbarkeiten public (+), private (-) und protected (#) erklären.',
    'Du kannst aus einer Anforderung eine UML-Klasse mit Attributen, Datentypen, Sichtbarkeiten und Methoden erstellen.',
    'Du kannst Beziehungen zwischen Klassen (Assoziation, Aggregation, Komposition, Vererbung) mit Multiplizitäten modellieren.',
    'Du kannst erklären, wie Kapselung und Datenvalidierung zur Informationssicherheit beitragen.',
  ],
  media: [buchLink(186, 'Buch: Programmierparadigmen (ab S. 186)'), buchLink(190, 'Buch: Objektorientierung (ab S. 190)'), buchLink(195, 'Buch: UML (ab S. 195)'), buchLink(199, 'Buch: Anwendungsfalldiagramm (ab S. 199)'), buchLink(202, 'Buch: Klassendiagramm (ab S. 202)'), buchLink(207, 'Buch: Aktivitätsdiagramm (ab S. 207)')],
  sources: [
    'Unterricht LF8, Vortrag Lernsituation 3 (Objektorientierte Programme planen, Informationssicherheit)',
    'Unterricht LF8, Musterlösungen Lernsituation 3 (Paradigmen, OOP-Konzepte, UML-Diagramme)',
    'Unterricht LF8, Kann-Liste Lernsituation 3 (Stand 2025-11-04)',
    'Allgemeines Fachwissen Softwareentwicklung',
  ],
  lesson: {
    slides: [
      {
        kicker: 'Einstieg',
        title: 'Wie man Programme denkt: Paradigmen',
        blocks: [
          {
            type: 'definition',
            term: 'Programmierparadigma',
            text: 'Die **Grundidee**, nach der Programme aufgebaut und ausgeführt werden. Sie prägt deinen Programmierstil. Es gibt kein „richtig“ oder „falsch“ – nur „passt gut“ oder „passt schlecht“ zum Problem.',
          },
          {
            type: 'beispiel',
            title: 'Unser Szenario',
            text: 'Ein kleiner IT-Dienstleister möchte ein eigenes **Ticket-System**: Kunden melden Störungen, Techniker bearbeiten sie, Geräte werden erfasst. Das Team soll das Programm planen – objektorientiert und mit UML.',
          },
        ],
      },
      {
        kicker: 'Überblick',
        title: 'Imperativ oder deklarativ?',
        blocks: [
          {
            type: 'vergleich',
            left: {
              title: 'Imperativ',
              subtitle: 'Beschreibt, WIE das Problem gelöst wird',
              points: [
                'Schritt-für-Schritt-Befehle mit Verzweigungen und Schleifen',
                'Leicht nachzuvollziehen, aber oft viel Code',
                'Strukturiert, prozedural, **objektorientiert**',
                'Beispiele: C, Pascal, Java, C#',
              ],
            },
            right: {
              title: 'Deklarativ',
              subtitle: 'Beschreibt, WAS herauskommen soll',
              points: [
                'Den Lösungsweg übernimmt das System',
                'Kurz und präzise, aber abstrakter',
                'Funktional (z. B. Haskell), logisch (z. B. Prolog)',
                'Auch SQL arbeitet deklarativ',
              ],
            },
          },
          {
            type: 'merke',
            text: 'Die OOP gehört zu den **imperativen** Paradigmen. Sie baut auf der strukturierten und prozeduralen Programmierung auf. Viele moderne Sprachen (z. B. Python) unterstützen mehrere Paradigmen.',
          },
        ],
      },
      {
        kicker: 'Warum OOP?',
        title: 'Prozedural vs. objektorientiert',
        blocks: [
          {
            type: 'vergleich',
            left: {
              title: 'Prozedural',
              points: [
                'Programm = Folge von Funktionen (Prozeduren)',
                'Daten und Funktionen liegen getrennt',
                'Jede Funktion kann Daten direkt ändern',
                'Bei großen Programmen schnell unübersichtlich',
              ],
            },
            right: {
              title: 'Objektorientiert',
              points: [
                'Programm = zusammenarbeitende **Objekte**',
                'Daten und passende Methoden bilden eine Einheit',
                'Zugriff nur über definierte Methoden (Kapselung)',
                'Orientiert sich an Dingen der echten Welt',
              ],
            },
          },
          {
            type: 'liste',
            style: 'haken',
            items: [
              '**Wiederverwendbar:** Eine fertige Klasse lässt sich in anderen Programmen nutzen, per Vererbung auch erweitern.',
              '**Änderbar und wartbar:** Änderungen bleiben meist innerhalb einer Klasse.',
              '**Zuverlässiger:** Daten werden nur kontrolliert verändert.',
              '**Verständlich:** Das Modell ähnelt der Wirklichkeit (Kunde, Ticket, Gerät).',
            ],
          },
        ],
      },
      {
        kicker: 'Grundbegriffe',
        title: 'Klasse und Objekt',
        blocks: [
          {
            type: 'definition',
            term: 'Klasse',
            text: 'Der **Bauplan** für gleichartige Objekte. Sie legt fest, welche Eigenschaften (**Attribute**) und welches Verhalten (**Methoden**) alle Objekte haben.',
          },
          {
            type: 'definition',
            term: 'Objekt (Instanz)',
            text: 'Ein **konkretes Exemplar** einer Klasse – mit eigenen Werten in den Attributen. Aus einer Klasse kannst du beliebig viele Objekte erzeugen.',
          },
          {
            type: 'tabelle',
            caption: 'Drei Objekte der Klasse Ticket – gleicher Bauplan, eigene Werte',
            head: ['Objekt', 'ticketNr', 'titel', 'prioritaet', 'status'],
            rows: [
              ['t1', '1001', 'Drucker druckt nicht', '2', 'offen'],
              ['t2', '1002', 'VPN bricht ab', '1', 'in Arbeit'],
              ['t3', '1003', 'Neues Notebook einrichten', '3', 'geschlossen'],
            ],
          },
        ],
      },
      {
        kicker: 'Notation',
        title: 'So sieht eine UML-Klasse aus',
        blocks: [
          {
            type: 'text',
            text: 'Eine Klasse ist ein Rechteck mit **drei Feldern**: oben der Name, in der Mitte die Attribute, unten die Methoden.',
          },
          {
            type: 'beispiel',
            title: 'Klasse Ticket',
            text: '**Ticket**\n`- ticketNr: int`\n`- titel: String`\n`- prioritaet: int`\n`- status: String`\n\n`+ Ticket(titel: String, prioritaet: int)`\n`+ setPrioritaet(p: int): boolean`\n`+ schliessen(): void`\n`+ getStatus(): String`',
          },
          {
            type: 'liste',
            items: [
              'Klassenname im **Singular**, mit Großbuchstaben: `Ticket`, nicht `Tickets`.',
              'Attribut: `Sichtbarkeit name: Datentyp`',
              'Methode: `Sichtbarkeit name(parameter: Typ): Rückgabetyp` – ohne Rückgabe steht `void`.',
            ],
          },
        ],
      },
      {
        kicker: 'Kapselung',
        title: 'Sichtbarkeiten: Wer darf zugreifen?',
        blocks: [
          {
            type: 'text',
            text: '**Kapselung** heißt: Die Daten eines Objekts sind von außen nicht direkt erreichbar. Andere Teile des Programms nutzen nur die **Methoden** als Schnittstelle. Geregelt wird das über Sichtbarkeiten.',
          },
          {
            type: 'tabelle',
            head: ['Symbol', 'Sichtbarkeit', 'Zugriff erlaubt für …', 'Typisch für'],
            rows: [
              ['`+`', 'public', 'alle Klassen', 'Methoden als Schnittstelle'],
              ['`-`', 'private', 'nur die eigene Klasse', 'Attribute, interne Hilfsmethoden'],
              ['`#`', 'protected', 'eigene Klasse und abgeleitete Unterklassen', 'Attribute, die Unterklassen brauchen'],
            ],
          },
          {
            type: 'merke',
            text: 'Faustregel: Attribute **private**, Methoden **public**. Sollen Unterklassen ein Attribut direkt nutzen, wird es **protected**.',
          },
        ],
      },
      {
        kicker: 'Kurz gecheckt',
        title: 'Sichtbarkeit wählen',
        blocks: [
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'single',
              prompt:
                'Das Attribut `status` eines Tickets soll nur über die Methode `schliessen()` geändert werden. Welche Sichtbarkeit bekommt `status`?',
              options: ['public (+)', 'private (-)', 'protected (#)', 'Keine Angabe nötig'],
              answer: 1,
              explanation:
                'Mit private kommt niemand von außen direkt an das Attribut. Ändern geht nur über die öffentliche Methode – das ist Kapselung.',
            },
          },
        ],
      },
      {
        kicker: 'Vorgehen',
        title: 'Vom Anforderungstext zum Klassendiagramm',
        blocks: [
          {
            type: 'beispiel',
            title: 'Anforderung',
            text: '„Für jedes **Gerät** eines Kunden speichern wir Seriennummer, Hersteller und Kaufdatum. Ein Gerät kann man einem Kunden **zuordnen** und die **Garantie prüfen**.“',
          },
          {
            type: 'schritte',
            steps: [
              { title: 'Klassen finden', text: 'Wichtige **Substantive** werden Klassen.', result: 'Geraet, Kunde' },
              {
                title: 'Attribute mit Datentyp',
                text: 'Eigenschaften der Klasse notieren und einen passenden Datentyp wählen.',
                result: 'seriennummer: String, hersteller: String, kaufdatum: Date',
              },
              {
                title: 'Methoden',
                text: '**Tätigkeiten** (Verben) werden Methoden, mit Parametern und Rückgabetyp.',
                result: 'zuordnen(k: Kunde): void, garantiePruefen(): boolean',
              },
              { title: 'Sichtbarkeiten', text: 'Attribute private (-), Methoden public (+).' },
              {
                title: 'Beziehungen',
                text: 'Wie hängen die Klassen zusammen – und wie viele Objekte jeweils?',
                result: 'Kunde 1 —— 0..* Geraet',
              },
            ],
          },
        ],
      },
      {
        kicker: 'Beziehungen',
        title: 'Wie Klassen zusammenhängen',
        blocks: [
          {
            type: 'tabelle',
            head: ['Beziehung', 'Darstellung', 'Bedeutung', 'Beispiel Ticket-System'],
            rows: [
              ['Assoziation', 'Linie (mit Pfeil: gerichtet)', 'Allgemeine Verbindung, kein Teil-Ganzes', 'Kunde —— Ticket'],
              [
                'Aggregation',
                'Linie mit **leerer** Raute am Ganzen',
                'Schwaches Teil-Ganzes: Teile leben auch allein weiter',
                'Team ◇—— Techniker',
              ],
              [
                'Komposition',
                'Linie mit **gefüllter** Raute am Ganzen',
                'Starkes Teil-Ganzes: Teile werden mit dem Ganzen gelöscht',
                'Ticket ◆—— Kommentar',
              ],
              [
                'Vererbung',
                'Linie mit leerem Dreieck zur Oberklasse',
                'Unterklasse übernimmt Attribute und Methoden und ergänzt eigene',
                'Notebook ——▷ Geraet',
              ],
            ],
          },
          {
            type: 'hinweis',
            tone: 'tipp',
            title: 'Aggregation oder Komposition?',
            text: 'Frag dich: **Lebt das Teil weiter, wenn das Ganze gelöscht wird?** Löst sich das Team auf, gibt es die Techniker noch (Aggregation). Wird ein Ticket gelöscht, sind seine Kommentare sinnlos (Komposition).',
          },
        ],
      },
      {
        kicker: 'Multiplizitäten',
        title: 'Wie viele Objekte gehören zusammen?',
        blocks: [
          {
            type: 'tabelle',
            head: ['Angabe', 'Bedeutung'],
            rows: [
              ['`1`', 'genau eins'],
              ['`0..1`', 'keins oder eins'],
              ['`0..*` oder `*`', 'beliebig viele, auch keins'],
              ['`1..*`', 'mindestens eins'],
              ['`2..5`', 'zwei bis fünf'],
            ],
          },
          {
            type: 'beispiel',
            title: 'So liest du es',
            text: '`Kunde 1 —— 0..* Ticket`\nDie Zahl steht immer **bei der Klasse, die gezählt wird**: Ein Kunde hat `0..*` Tickets. Ein Ticket gehört zu genau `1` Kunden.',
          },
          {
            type: 'aufdecken',
            prompt:
              'Ein Techniker bearbeitet beliebig viele Tickets. Ein Ticket ist höchstens einem Techniker zugewiesen – neue Tickets noch keinem. Welche Multiplizitäten schreibst du an die Assoziation?',
            answer:
              '`Techniker 0..1 —— 0..* Ticket`\nNeben **Ticket** steht `0..*` (ein Techniker hat beliebig viele Tickets). Neben **Techniker** steht `0..1` (ein Ticket hat keinen oder einen Techniker).',
          },
        ],
      },
      {
        kicker: 'Sicherheit von Anfang an',
        title: 'Kapselung schützt Daten',
        blocks: [
          {
            type: 'text',
            text: 'Informationssicherheit beginnt schon bei der Planung (**Security by Design**). Kapselung hilft dabei: Weil Attribute private sind, läuft jede Änderung durch eine Methode – und dort kannst du die Daten **prüfen (validieren)**.',
          },
          {
            type: 'beispiel',
            title: 'Validierung in der Methode',
            text: '`+ setPrioritaet(p: int): boolean`\nDie Methode nimmt nur Werte von 1 bis 3 an. Bei 0 oder 99 gibt sie `false` zurück und lässt das Attribut unverändert. So landen keine ungültigen Werte im System.',
          },
          {
            type: 'liste',
            items: [
              '**Integrität:** Nur geprüfte Daten kommen ins Objekt.',
              '**Vertraulichkeit:** Sensible Attribute (z. B. ein Passwort-Hash) bekommen gar keine öffentliche get-Methode.',
              '**Minimalprinzip:** Nur so viel public wie nötig.',
            ],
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
              'Imperativ = **wie**, deklarativ = **was**. OOP ist imperativ.',
              'Klasse = Bauplan, Objekt = konkretes Exemplar mit eigenen Werten.',
              'UML-Klasse: Name | Attribute mit Datentyp | Methoden mit Parametern und Rückgabetyp.',
              'Sichtbarkeiten: `+` public, `-` private, `#` protected.',
              'Beziehungen: Assoziation, Aggregation (leere Raute), Komposition (gefüllte Raute), Vererbung (leeres Dreieck).',
              'Kapselung + Validierung in Methoden = sicherere Daten.',
            ],
          },
          {
            type: 'hinweis',
            tone: 'pruefung',
            text: 'Typische Aufgabe: Aus einem kurzen Anforderungstext eine Klasse oder ein kleines Klassendiagramm erstellen – mit **Sichtbarkeit, Datentypen, Methoden** und **Multiplizitäten**. Vergiss den Rückgabetyp nicht.',
          },
        ],
      },
    ],
  },
  cards: [
    {
      id: 'k1',
      front: 'Was ist ein **Programmierparadigma**?',
      back: 'Die Grundidee, nach der Programme aufgebaut und ausgeführt werden. Es prägt den Programmierstil und liegt Programmiersprachen zugrunde.',
    },
    {
      id: 'k2',
      front: 'Unterschied **imperativ** und **deklarativ**?',
      back: 'Imperativ beschreibt Schritt für Schritt, **wie** ein Problem gelöst wird (strukturiert, prozedural, OOP). Deklarativ beschreibt, **was** herauskommen soll (funktional, logisch).',
    },
    {
      id: 'k3',
      front: 'Nenne drei **Vorteile der OOP** gegenüber prozeduraler Programmierung.',
      back: 'z. B. Wiederverwendbarkeit (auch per Vererbung), bessere Änderbarkeit und Wartbarkeit, Schutz der Daten durch Kapselung, Modell nah an der Wirklichkeit.',
    },
    {
      id: 'k4',
      front: 'Unterschied **Klasse** und **Objekt**?',
      back: 'Die Klasse ist der Bauplan (welche Attribute und Methoden). Das Objekt ist ein konkretes Exemplar (Instanz) mit eigenen Attributwerten.',
    },
    {
      id: 'k5',
      front: 'Was ist **Kapselung**?',
      back: 'Die Daten eines Objekts sind von außen nicht direkt zugreifbar. Zugriff nur über definierte Methoden (Schnittstelle).',
    },
    {
      id: 'k6',
      front: 'Was bedeuten `+`, `-` und `#` im Klassendiagramm?',
      back: '`+` public (alle), `-` private (nur eigene Klasse), `#` protected (eigene Klasse und Unterklassen).',
    },
    {
      id: 'k7',
      front: 'Wie notierst du ein **Attribut** und eine **Methode** in UML?',
      back: 'Attribut: `- name: Datentyp`\nMethode: `+ name(param: Typ): Rückgabetyp` – ohne Rückgabe `void`.',
    },
    {
      id: 'k8',
      front: 'Unterschied **Aggregation** und **Komposition**?',
      back: 'Beides Teil-Ganzes. Aggregation (leere Raute): Teile existieren auch ohne das Ganze. Komposition (gefüllte Raute): Teile werden mit dem Ganzen gelöscht.',
      hint: 'Team und Techniker – Ticket und Kommentar',
    },
    {
      id: 'k9',
      front: 'Wie wird **Vererbung** im Klassendiagramm dargestellt?',
      back: 'Linie mit leerem Dreieck, das zur **Oberklasse** zeigt. Die Unterklasse übernimmt public- und protected-Mitglieder und ergänzt eigene.',
    },
    {
      id: 'k10',
      front: 'Was bedeutet die Multiplizität `0..*`?',
      back: 'Beliebig viele Objekte, auch keins. Kurzform: `*`.',
    },
    {
      id: 'k11',
      front: 'Wie hilft Kapselung der **Informationssicherheit**?',
      back: 'Änderungen laufen nur über Methoden. Dort werden Eingaben validiert (Integrität), und sensible Attribute bleiben verborgen (Vertraulichkeit).',
    },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'single',
        prompt: 'Zu welcher Gruppe von Programmierparadigmen gehört die objektorientierte Programmierung?',
        options: ['Deklarativ', 'Imperativ', 'Funktional', 'Logisch'],
        answer: 1,
        explanation:
          'OOP beschreibt mit Anweisungen, wie ein Problem gelöst wird – sie ist imperativ und baut auf strukturierter und prozeduraler Programmierung auf. Funktional und logisch sind deklarative Paradigmen.',
      },
      {
        id: 'q2',
        type: 'wahr-falsch',
        prompt:
          'Eine SQL-Abfrage legt fest, welche Daten du haben willst, aber nicht, in welchen Schritten die Datenbank sie sucht. SQL arbeitet also nach dem deklarativen Prinzip.',
        answer: true,
        explanation: 'Richtig: deklarativ = „was“, imperativ = „wie“. Bei SQL beschreibst du das gewünschte Ergebnis, den Suchweg wählt das Datenbanksystem.',
      },
      {
        id: 'q3',
        type: 'zuordnung',
        prompt: 'Ordne jedem UML-Symbol die Sichtbarkeit zu.',
        pairs: [
          { left: '+', right: 'public – Zugriff für alle' },
          { left: '-', right: 'private – nur die eigene Klasse' },
          { left: '#', right: 'protected – eigene Klasse und Unterklassen' },
        ],
        explanation: 'Plus = öffentlich, Minus = privat, Doppelkreuz (#) = geschützt (auch für abgeleitete Klassen).',
      },
      {
        id: 'q4',
        type: 'multi',
        prompt: 'Welche Aussagen beschreiben Vorteile der OOP gegenüber rein prozeduraler Programmierung? Wähle alle passenden.',
        options: [
          'Klassen lassen sich wiederverwenden und per Vererbung erweitern.',
          'Daten werden durch Kapselung vor unkontrolliertem Zugriff geschützt.',
          'Objektorientierte Programme brauchen keine Planung.',
          'Änderungen bleiben oft auf eine Klasse beschränkt.',
          'OOP-Programme laufen grundsätzlich schneller.',
        ],
        answer: [0, 1, 3],
        explanation:
          'Wiederverwendbarkeit, Kapselung und gute Änderbarkeit sind die Stärken der OOP. Planung (z. B. mit UML) ist gerade wichtig, und schneller ist OOP nicht automatisch.',
      },
      {
        id: 'q5',
        type: 'wahr-falsch',
        prompt: 'Aus einer Klasse kann man beliebig viele Objekte mit unterschiedlichen Attributwerten erzeugen.',
        answer: true,
        explanation: 'Die Klasse ist der Bauplan. Jedes Objekt (Instanz) hat dieselben Attribute, aber eigene Werte.',
      },
      {
        id: 'q6',
        type: 'zuordnung',
        prompt: 'Ordne jedem Klassenpaar die passende Beziehung zu.',
        pairs: [
          { left: 'Kunde und Ticket (Kunde meldet Ticket)', right: 'Assoziation' },
          { left: 'Team und Techniker (Techniker bleiben, wenn das Team aufgelöst wird)', right: 'Aggregation' },
          { left: 'Ticket und Kommentar (Kommentare werden mit dem Ticket gelöscht)', right: 'Komposition' },
          { left: 'Drucker und Geraet (ein Drucker ist ein Gerät)', right: 'Vererbung' },
        ],
        explanation:
          'Allgemeine Verbindung = Assoziation. Teil-Ganzes, Teile leben weiter = Aggregation. Teile sterben mit dem Ganzen = Komposition. „ist ein“ = Vererbung.',
      },
      {
        id: 'q7',
        type: 'single',
        prompt: 'An einer Assoziation steht neben der Klasse Geraet die Multiplizität `1..*`. Was bedeutet das?',
        options: [
          'Genau ein Gerät',
          'Kein oder ein Gerät',
          'Mindestens ein Gerät, nach oben offen',
          'Beliebig viele Geräte, auch keins',
        ],
        answer: 2,
        explanation: '`1..*` heißt: Untergrenze 1, Obergrenze beliebig. „Auch keins“ wäre `0..*`.',
      },
      {
        id: 'q8',
        type: 'reihenfolge',
        prompt: 'Bringe die Schritte zum Klassendiagramm aus einem Anforderungstext in eine sinnvolle Reihenfolge.',
        items: [
          'Wichtige Substantive als Klassen festlegen',
          'Attribute mit Datentypen ergänzen',
          'Methoden aus den Tätigkeiten ableiten',
          'Sichtbarkeiten vergeben',
          'Beziehungen mit Multiplizitäten einzeichnen',
        ],
        explanation:
          'Erst die Klassen, dann ihr Inhalt (Attribute, Methoden, Sichtbarkeiten), zuletzt die Verbindungen zwischen den Klassen.',
      },
      {
        id: 'q9',
        type: 'single',
        prompt:
          'Warum ist `- prioritaet: int` mit einer Methode `+ setPrioritaet(p: int): boolean` sicherer als `+ prioritaet: int`?',
        options: [
          'Weil int-Werte privat schneller gespeichert werden.',
          'Weil die Methode ungültige Werte abweisen kann, bevor sie ins Objekt gelangen.',
          'Weil private Attribute automatisch verschlüsselt werden.',
          'Es gibt keinen Unterschied.',
        ],
        answer: 1,
        explanation:
          'Durch die Kapselung führt jede Änderung über die Methode. Dort wird validiert (z. B. nur 1 bis 3). Das schützt die Integrität der Daten. Verschlüsselt wird dadurch nichts.',
      },
      {
        id: 'q10',
        type: 'freitext',
        prompt:
          'Erstelle eine UML-Klasse **Lizenz**: Gespeichert werden Produktname, Lizenzschlüssel und Ablaufdatum. Man soll prüfen können, ob die Lizenz noch gültig ist, und sie um eine Anzahl Monate verlängern können. Achte auf Sichtbarkeiten und Datentypen.',
        modelAnswer:
          '**Lizenz**\n`- produktname: String`\n`- lizenzschluessel: String`\n`- ablaufdatum: Date`\n\n`+ istGueltig(): boolean`\n`+ verlaengern(monate: int): void`',
        keywords: ['String', 'Date', 'boolean', 'void'],
        explanation:
          'Attribute private mit Datentyp, Methoden public mit Parametern und Rückgabetyp. Der Lizenzschlüssel ist sensibel – er bekommt besser keine öffentliche get-Methode.',
      },
    ],
  },
};
