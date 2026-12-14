// PLATZHALTER – Testinhalt (recherchiert), wird durch eigene Materialien ersetzt.
import type { Subtopic } from '../types';
import { buchLink } from '../buch';

export const osiModell: Subtopic = {
  id: 'osi-modell',
  title: 'OSI- & TCP/IP-Modell',
  summary: 'Sieben Schichten verstehen – und wissen, wo Switch, Router und Protokolle arbeiten.',
  status: 'platzhalter',
  relevance: 'hoch',
  goals: [
    'Du kannst die sieben OSI-Schichten in der richtigen Reihenfolge mit deutschem und englischem Namen nennen.',
    'Du kannst Geräte, Protokolle und Dateneinheiten (PDUs) der passenden Schicht zuordnen.',
    'Du kannst das TCP/IP-Modell dem OSI-Modell gegenüberstellen.',
  ],
  media: [buchLink(336, 'Buch: Internet-Protokolle (ab S. 336)')],
  sources: [
    'ISO/IEC 7498-1 (OSI-Referenzmodell)',
    'RFC 1122 (Schichten der Internet-Protokollfamilie)',
    'Allgemeines Fachwissen',
  ],
  lesson: {
    slides: [
      {
        kicker: 'Einstieg',
        title: 'Warum ein Schichtenmodell?',
        blocks: [
          {
            type: 'text',
            text: 'Beim Aufruf einer Webseite werden Daten verpackt, adressiert, als Signale verschickt und beim Empfänger wieder ausgepackt. Ein **Schichtenmodell** teilt diese Arbeit auf: Jede Schicht hat eine klare Aufgabe und nutzt die Dienste der Schicht darunter.',
          },
          {
            type: 'beispiel',
            title: 'Aus der Praxis',
            text: 'Ein Kollege meldet: „Das Internet geht nicht.“ Mit dem Schichtenmodell prüfst du systematisch: Steckt das Kabel? Hat der PC eine IP-Adresse? Klappt die Namensauflösung (DNS)?',
          },
        ],
      },
      {
        kicker: 'Das Modell',
        title: 'Sieben Schichten im Überblick',
        blocks: [
          {
            type: 'definition',
            term: 'OSI-Modell',
            text: '*Open Systems Interconnection* – ein Referenzmodell der ISO. Es beschreibt in sieben Schichten, wie Systeme verschiedener Hersteller im Netzwerk miteinander kommunizieren.',
          },
          { type: 'diagramm', id: 'osi', caption: 'Tippe auf eine Schicht, um mehr über sie zu erfahren.' },
        ],
      },
      {
        kicker: 'Die Schichten',
        title: 'Namen auf Deutsch und Englisch',
        blocks: [
          {
            type: 'tabelle',
            head: ['Nr.', 'Deutsch', 'Englisch', 'Aufgabe'],
            rows: [
              ['7', 'Anwendungsschicht', 'Application', 'Schnittstelle zu Anwendungen wie Browser oder Mailprogramm'],
              ['6', 'Darstellungsschicht', 'Presentation', 'Datenformate, Zeichenkodierung, Verschlüsselung, Kompression'],
              ['5', 'Sitzungsschicht', 'Session', 'Sitzungen aufbauen, steuern und beenden'],
              ['4', 'Transportschicht', 'Transport', 'Ende-zu-Ende-Transport, Ports, Zuverlässigkeit'],
              ['3', 'Vermittlungsschicht', 'Network', 'Logische Adressen (IP) und Wegewahl (Routing)'],
              ['2', 'Sicherungsschicht', 'Data Link', 'Physische Adressen (MAC), Rahmen, Fehlererkennung'],
              ['1', 'Bitübertragungsschicht', 'Physical', 'Bits als Signale über Kabel oder Funk übertragen'],
            ],
          },
          {
            type: 'hinweis',
            tone: 'info',
            text: 'Die Sitzungsschicht heißt auch **Kommunikationssteuerungsschicht**.',
          },
        ],
      },
      {
        kicker: 'Eselsbrücke',
        title: 'Sieben Schichten in einem Satz',
        blocks: [
          {
            type: 'eselsbruecke',
            phrase: 'Alle deutschen Studenten trinken verschiedene Sorten Bier',
            parts: [
              { key: 'A', word: 'Alle', meaning: '7 – Anwendungsschicht' },
              { key: 'd', word: 'deutschen', meaning: '6 – Darstellungsschicht' },
              { key: 'S', word: 'Studenten', meaning: '5 – Sitzungsschicht' },
              { key: 't', word: 'trinken', meaning: '4 – Transportschicht' },
              { key: 'v', word: 'verschiedene', meaning: '3 – Vermittlungsschicht' },
              { key: 'S', word: 'Sorten', meaning: '2 – Sicherungsschicht' },
              { key: 'B', word: 'Bier', meaning: '1 – Bitübertragungsschicht' },
            ],
            note: 'Der Satz läuft von oben nach unten: von Schicht 7 bis Schicht 1.',
          },
          {
            type: 'hinweis',
            tone: 'tipp',
            title: 'Auf Englisch – von unten nach oben',
            text: '**P**lease **D**o **N**ot **T**hrow **S**ausage **P**izza **A**way = Physical, Data Link, Network, Transport, Session, Presentation, Application (Schicht 1 → 7).',
          },
        ],
      },
      {
        kicker: 'Hardware',
        title: 'Hub, Switch, Router – wer arbeitet wo?',
        blocks: [
          {
            type: 'tabelle',
            head: ['Gerät', 'Schicht', 'Arbeitsweise'],
            rows: [
              ['Hub, Repeater', '1 – Bitübertragung', 'Hub verteilt Signale an alle Ports, Repeater verstärkt sie – beide lesen keine Adressen'],
              ['Switch, Bridge', '2 – Sicherung', 'Leitet Frames gezielt anhand der MAC-Adresse weiter'],
              ['Router', '3 – Vermittlung', 'Verbindet Netze, leitet Pakete anhand der IP-Adresse weiter'],
            ],
          },
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'single',
              prompt:
                'Ein Gerät verbindet das Firmennetz mit dem Internet und entscheidet anhand der **IP-Adresse**, wohin ein Paket geht. Auf welcher Schicht arbeitet es?',
              options: [
                'Schicht 3 – Vermittlungsschicht',
                'Schicht 2 – Sicherungsschicht',
                'Schicht 1 – Bitübertragungsschicht',
                'Schicht 4 – Transportschicht',
              ],
              answer: 0,
              explanation: 'Weiterleiten anhand von IP-Adressen heißt Routing. Das erledigt ein Router auf Schicht 3.',
            },
          },
        ],
      },
      {
        kicker: 'Protokolle & PDUs',
        title: 'Was auf welcher Schicht unterwegs ist',
        blocks: [
          {
            type: 'definition',
            term: 'PDU (Protocol Data Unit)',
            text: 'Die Dateneinheit, mit der eine Schicht arbeitet. Je nach Schicht hat sie einen eigenen Namen.',
          },
          {
            type: 'tabelle',
            head: ['Schicht', 'PDU', 'Beispiele'],
            rows: [
              ['7 – Anwendung', 'Daten', 'HTTP, HTTPS, DNS, SMTP'],
              ['4 – Transport', 'Segment (TCP) bzw. Datagramm (UDP)', 'TCP, UDP'],
              ['3 – Vermittlung', 'Paket', 'IP, ICMP'],
              ['2 – Sicherung', 'Frame (Rahmen)', 'Ethernet, WLAN'],
              ['1 – Bitübertragung', 'Bit', 'Signale über Kupferkabel, Glasfaser, Funk'],
            ],
            caption: 'Auf den Schichten 5 bis 7 spricht man allgemein von Daten.',
          },
        ],
      },
      {
        kicker: 'Kapselung',
        title: 'Wie ein Brief in mehreren Umschlägen',
        blocks: [
          {
            type: 'text',
            text: 'Beim **Senden** wandern die Daten von Schicht 7 nach unten. Jede Schicht setzt ihre Steuerinformationen als **Header** davor – das heißt **Kapselung**. Schicht 2 hängt zusätzlich eine Prüfsumme als **Trailer** an. Der Empfänger packt von unten nach oben wieder aus (**Entkapselung**).',
          },
          {
            type: 'diagramm',
            id: 'osi',
            props: { start: 'kapselung' },
            caption: 'Verfolge, wie die Daten Schicht für Schicht verpackt werden.',
          },
        ],
      },
      {
        kicker: 'Praxis-Modell',
        title: 'Das TCP/IP-Modell',
        blocks: [
          {
            type: 'text',
            text: 'Das OSI-Modell ist ein **Referenzmodell** zum Erklären und Einordnen. Das Internet arbeitet mit der TCP/IP-Protokollfamilie. Ihr **TCP/IP-Modell** fasst mehrere OSI-Schichten zusammen und kommt mit **vier Schichten** aus.',
          },
          {
            type: 'tabelle',
            head: ['TCP/IP-Schicht', 'OSI-Schichten', 'Beispiele'],
            rows: [
              ['Anwendung (Application)', '5, 6 und 7', 'HTTP, DNS, SMTP'],
              ['Transport', '4', 'TCP, UDP'],
              ['Internet', '3', 'IP, ICMP'],
              ['Netzzugang (Link)', '1 und 2', 'Ethernet, WLAN'],
            ],
          },
        ],
      },
      {
        kicker: 'Nutzen',
        title: 'Warum Schichten helfen',
        blocks: [
          {
            type: 'liste',
            items: [
              '**Austauschbarkeit:** Du ersetzt das Kabel durch WLAN – Browser und HTTP merken davon nichts.',
              '**Fehlersuche:** Du prüfst systematisch Schicht für Schicht, meist von unten nach oben.',
              '**Herstellerunabhängigkeit:** Einheitliche Standards je Schicht sorgen dafür, dass Geräte verschiedener Hersteller zusammenarbeiten.',
            ],
          },
          {
            type: 'aufdecken',
            prompt:
              'Ein PC kann `8.8.8.8` anpingen. Bei `ping www.example.com` meldet er aber, dass der Host nicht gefunden wurde. Wo liegt der Fehler?',
            answer:
              'Der Ping auf die IP-Adresse klappt – die Schichten 1 bis 3 funktionieren also. Nur der **Name** wird nicht in eine IP-Adresse aufgelöst: ein **DNS-Problem** auf **Schicht 7**. Prüfe z. B., welcher DNS-Server eingetragen ist.',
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
              'OSI: 7 Anwendung, 6 Darstellung, 5 Sitzung, 4 Transport, 3 Vermittlung, 2 Sicherung, 1 Bitübertragung.',
              'Hub = Schicht 1, Switch = Schicht 2 (MAC-Adressen), Router = Schicht 3 (IP-Adressen).',
              'PDUs: Bits (1), Frames (2), Pakete (3), Segmente bzw. Datagramme (4).',
              'TCP/IP: Anwendung (OSI 5–7), Transport (4), Internet (3), Netzzugang (1–2).',
              'Kapselung: Beim Senden setzt jede Schicht ihren Header davor.',
            ],
          },
          {
            type: 'hinweis',
            tone: 'pruefung',
            text: 'Typisch: Geräte oder Protokolle einer Schicht zuordnen. Nenne immer **Nummer und Namen**, z. B. „Schicht 3 – Vermittlungsschicht“.',
          },
        ],
      },
    ],
  },
  cards: [
    {
      id: 'k1',
      front: 'Nenne die **7 OSI-Schichten** von 7 nach 1.',
      back: 'Anwendung, Darstellung, Sitzung, Transport, Vermittlung, Sicherung, Bitübertragung.',
      hint: 'Alle deutschen Studenten trinken verschiedene Sorten Bier',
    },
    {
      id: 'k2',
      front: 'Wie heißen die OSI-Schichten 1 bis 7 auf **Englisch**?',
      back: 'Physical, Data Link, Network, Transport, Session, Presentation, Application.',
      hint: 'Please Do Not Throw Sausage Pizza Away',
    },
    {
      id: 'k3',
      front: 'Auf welcher Schicht arbeitet ein **Hub**?',
      back: 'Schicht 1 (Bitübertragung). Er verteilt eingehende Signale an alle Ports, ohne Adressen zu lesen.',
    },
    {
      id: 'k4',
      front: 'Auf welcher Schicht arbeitet ein **Switch** – und womit?',
      back: 'Schicht 2 (Sicherungsschicht). Er leitet Frames anhand der **MAC-Adresse** gezielt an einen Port weiter.',
    },
    {
      id: 'k5',
      front: 'Auf welcher Schicht arbeitet ein **Router** – und womit?',
      back: 'Schicht 3 (Vermittlungsschicht). Er verbindet Netze und leitet Pakete anhand der **IP-Adresse** weiter.',
    },
    {
      id: 'k6',
      front: 'Wie heißen die **PDUs** der Schichten 1 bis 4?',
      back: '1: Bits, 2: Frames (Rahmen), 3: Pakete, 4: Segmente (TCP) bzw. Datagramme (UDP).',
    },
    {
      id: 'k7',
      front: 'Welche Protokolle arbeiten auf der **Transportschicht**?',
      back: 'TCP (verbindungsorientiert, zuverlässig) und UDP (verbindungslos, wenig Overhead).',
    },
    {
      id: 'k8',
      front: 'Was bedeutet **Kapselung** (Encapsulation)?',
      back: 'Beim Senden setzt jede Schicht ihren Header vor die Daten (Schicht 2 zusätzlich einen Trailer). Der Empfänger entfernt sie in umgekehrter Reihenfolge.',
    },
    {
      id: 'k9',
      front: 'Welche **4 Schichten** hat das TCP/IP-Modell?',
      back: 'Anwendung (OSI 5–7), Transport (OSI 4), Internet (OSI 3), Netzzugang (OSI 1–2).',
    },
    {
      id: 'k10',
      front: 'Nenne zwei **Vorteile** des Schichtenmodells.',
      back: 'Austauschbarkeit einzelner Schichten (z. B. WLAN statt Kabel) und systematische Fehlersuche. Außerdem: herstellerunabhängige Standards.',
    },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'reihenfolge',
        prompt: 'Bring die OSI-Schichten in die richtige Reihenfolge – von Schicht 7 (oben) bis Schicht 1 (unten).',
        items: [
          'Anwendungsschicht',
          'Darstellungsschicht',
          'Sitzungsschicht',
          'Transportschicht',
          'Vermittlungsschicht',
          'Sicherungsschicht',
          'Bitübertragungsschicht',
        ],
        explanation: 'Alle deutschen Studenten trinken verschiedene Sorten Bier – von Schicht 7 bis Schicht 1.',
      },
      {
        id: 'q2',
        type: 'zuordnung',
        prompt: 'Ordne jedem Protokoll die OSI-Schicht zu, auf der es arbeitet.',
        pairs: [
          { left: 'HTTP', right: 'Schicht 7 – Anwendung' },
          { left: 'TCP', right: 'Schicht 4 – Transport' },
          { left: 'IP', right: 'Schicht 3 – Vermittlung' },
          { left: 'Ethernet', right: 'Schicht 2 – Sicherung' },
        ],
        explanation: 'HTTP ist ein Anwendungsprotokoll, TCP sorgt für den Transport, IP für Adressierung und Routing, Ethernet für Frames im lokalen Netz.',
      },
      {
        id: 'q3',
        type: 'single',
        prompt: 'Mit welcher Dateneinheit (PDU) arbeitet ein **Switch**?',
        options: ['Frames (Rahmen)', 'Pakete', 'Segmente', 'Bits'],
        answer: 0,
        explanation: 'Ein Switch arbeitet auf Schicht 2. Dort heißen die Dateneinheiten Frames bzw. Rahmen.',
      },
      {
        id: 'q4',
        type: 'multi',
        prompt: 'Welche Protokolle gehören zur **Anwendungsschicht** (Schicht 7)? Wähle alle passenden aus.',
        options: ['DNS', 'SMTP', 'TCP', 'HTTPS', 'ICMP'],
        answer: [0, 1, 3],
        explanation: 'DNS, SMTP und HTTPS sind Anwendungsprotokolle. TCP gehört zu Schicht 4, ICMP zu Schicht 3.',
      },
      {
        id: 'q5',
        type: 'wahr-falsch',
        prompt: 'Das TCP/IP-Modell fasst die OSI-Schichten 5, 6 und 7 zu einer Anwendungsschicht zusammen.',
        answer: true,
        explanation: 'Richtig. Außerdem werden die OSI-Schichten 1 und 2 zur Netzzugangsschicht zusammengefasst.',
      },
      {
        id: 'q6',
        type: 'single',
        prompt: 'Ein Gerät verteilt eingehende Signale ungeprüft an **alle** Ports. Um welches Gerät handelt es sich?',
        options: ['Hub – Schicht 1', 'Switch – Schicht 2', 'Router – Schicht 3', 'Switch – Schicht 1'],
        answer: 0,
        explanation: 'Ein Hub liest keine Adressen und arbeitet nur mit Signalen – Schicht 1. Ein Switch würde gezielt anhand der MAC-Adresse weiterleiten.',
      },
      {
        id: 'q7',
        type: 'freitext',
        prompt: 'Nenne zwei Vorteile eines Schichtenmodells wie OSI und erläutere einen davon an einem Beispiel.',
        modelAnswer:
          '**Austauschbarkeit:** Eine Schicht lässt sich ersetzen, ohne die anderen zu ändern – z. B. WLAN statt Kabel, der Browser funktioniert weiter.\n**Fehlersuche:** Man prüft systematisch Schicht für Schicht, z. B. erst das Kabel, dann die IP-Adresse, dann DNS.\n**Herstellerunabhängigkeit:** Einheitliche Standards sorgen dafür, dass Geräte verschiedener Hersteller zusammenarbeiten.',
        keywords: ['Austausch', 'Fehler', 'Hersteller', 'Standard'],
        explanation:
          'Jede Schicht hat eine klar abgegrenzte Aufgabe und feste Schnittstellen. Deshalb lässt sie sich einzeln austauschen und gezielt prüfen.',
      },
    ],
  },
};
