import type { Subtopic } from '../types';
import { buchLink } from '../buch';

// PLATZHALTER – Testinhalt (recherchiert), wird durch eigene Materialien ersetzt.
export const lastenheftPflichtenheft: Subtopic = {
  id: 'lastenheft-pflichtenheft',
  title: 'Lastenheft & Pflichtenheft',
  summary: 'Was der Kunde will und wie es umgesetzt wird – sauber getrennt dokumentiert.',
  status: 'platzhalter',
  relevance: 'hoch',
  goals: [
    'Du kannst Lastenheft und Pflichtenheft nach Verfasser und Inhalt unterscheiden.',
    'Du kannst funktionale und nicht-funktionale Anforderungen erkennen und messbar formulieren.',
    'Du kannst den Ablauf vom Lastenheft bis zur Abnahme beschreiben.',
  ],
  media: [buchLink(331, 'Buch: Lastenheft (ab S. 331)'), buchLink(414, 'Buch: Pflichtenheft (ab S. 414)')],
  sources: ['DIN 69901-5 (Projektmanagement – Begriffe)', 'Allgemeines Fachwissen Projektmanagement'],
  lesson: {
    slides: [
      {
        kicker: 'Einstieg',
        title: 'Erst aufschreiben, dann umsetzen',
        blocks: [
          {
            type: 'text',
            text: 'In IT-Projekten reden Kunde und Dienstleister schnell aneinander vorbei. Deshalb werden die Anforderungen **schriftlich** festgehalten – in zwei Dokumenten: dem **Lastenheft** und dem **Pflichtenheft**.',
          },
          {
            type: 'beispiel',
            title: 'Aus der Praxis',
            text: 'Eine Steuerkanzlei möchte, dass zehn Beschäftigte auch von zu Hause arbeiten können. Ohne schriftliche Anforderungen streitet man am Ende darüber, was eigentlich vereinbart war.',
          },
        ],
      },
      {
        kicker: 'Dokument 1',
        title: 'Das Lastenheft',
        blocks: [
          {
            type: 'definition',
            term: 'Lastenheft',
            text: 'Der **Auftraggeber** legt darin alle Anforderungen an die Lieferungen und Leistungen des Auftragnehmers fest (vgl. DIN 69901-5). Leitfragen: **Was** soll erreicht werden – und **wofür**?',
          },
          {
            type: 'text',
            text: 'Das steht typischerweise drin:',
          },
          {
            type: 'liste',
            items: [
              'Ausgangssituation (Ist-Zustand)',
              'Ziele (Soll-Zustand)',
              'Funktionale und nicht-funktionale Anforderungen',
              'Rahmenbedingungen, z. B. Termine und Vorschriften',
              'Abnahmekriterien',
            ],
          },
        ],
      },
      {
        kicker: 'Dokument 2',
        title: 'Das Pflichtenheft',
        blocks: [
          {
            type: 'definition',
            term: 'Pflichtenheft',
            text: 'Der **Auftragnehmer** beschreibt darin, wie er das Lastenheft umsetzen will (vgl. DIN 69901-5). Leitfragen: **Wie** und **womit**?',
          },
          {
            type: 'liste',
            items: [
              'Technische Lösung und Systemaufbau',
              'Konkrete Hard- und Software',
              'Schnittstellen und Datenübernahme',
              'Zeitplan mit Meilensteinen',
              'Testfälle und Abnahmekriterien',
            ],
          },
          {
            type: 'merke',
            text: 'Der Auftraggeber prüft das Pflichtenheft und gibt es frei. Danach ist es die **verbindliche Grundlage** für Umsetzung und Abnahme.',
          },
        ],
      },
      {
        kicker: 'Stolperstein',
        title: 'Wer schreibt was?',
        blocks: [
          {
            type: 'vergleich',
            left: {
              title: 'Lastenheft',
              subtitle: 'Was? Wofür?',
              points: ['Schreibt der Auftraggeber', 'Anforderungen aus Sicht des Kunden', 'Entsteht zuerst'],
            },
            right: {
              title: 'Pflichtenheft',
              subtitle: 'Wie? Womit?',
              points: ['Schreibt der Auftragnehmer', 'Umsetzung aus technischer Sicht', 'Baut auf dem Lastenheft auf'],
            },
          },
          {
            type: 'eselsbruecke',
            phrase: 'Im Lastenheft stehen die Lasten (Wünsche) des Kunden, im Pflichtenheft die Pflichten des Auftragnehmers.',
            parts: [
              { key: 'L', word: 'Lastenheft', meaning: 'die Lasten (Wünsche) des Auftraggebers: Was? Wofür?' },
              { key: 'P', word: 'Pflichtenheft', meaning: 'die Pflichten des Auftragnehmers: Wie? Womit?' },
            ],
            note: 'Und die Reihenfolge? L kommt im Alphabet vor P – genau wie das Lastenheft vor dem Pflichtenheft.',
          },
        ],
      },
      {
        kicker: 'Beispiel',
        title: 'Homeoffice für die Kanzlei',
        blocks: [
          {
            type: 'tabelle',
            head: ['Thema', 'Lastenheft: Was? Wofür?', 'Pflichtenheft: Wie? Womit?'],
            rows: [
              [
                'Geräte',
                'Zehn Beschäftigte sollen zu Hause und im Büro arbeiten können.',
                'Zehn Notebooks mit Dockingstation und Headset',
              ],
              [
                'Zugriff',
                'Sicherer Zugriff auf die Mandantendaten von zu Hause',
                'VPN über die vorhandene Firewall, Anmeldung mit zwei Faktoren',
              ],
              [
                'Datenschutz',
                'Bei Verlust eines Geräts darf niemand die Daten lesen können.',
                'Festplattenverschlüsselung auf allen Notebooks',
              ],
              [
                'Termin',
                'Alles soll ab 1. März laufen.',
                'Lieferung bis 15. Februar, Einrichtung und Schulung bis 28. Februar',
              ],
            ],
            caption: 'Jede Anforderung aus dem Lastenheft bekommt im Pflichtenheft eine konkrete Lösung.',
          },
        ],
      },
      {
        kicker: 'Anforderungen',
        title: 'Funktional oder nicht-funktional?',
        blocks: [
          {
            type: 'vergleich',
            left: {
              title: 'Funktional',
              subtitle: 'Was soll das System tun?',
              points: [
                'Beschreibt eine Funktion',
                '„Nutzer können ihr Passwort selbst zurücksetzen.“',
                '„Nach jeder Bestellung verschickt das System eine Bestätigung.“',
              ],
            },
            right: {
              title: 'Nicht-funktional',
              subtitle: 'Wie gut? Unter welchen Bedingungen?',
              points: [
                'Beschreibt Qualität und Rahmen',
                '„Die Suche antwortet in unter 2 Sekunden.“',
                '„Alle Daten werden verschlüsselt übertragen.“',
              ],
            },
          },
          {
            type: 'merke',
            text: 'Nicht-funktionale Anforderungen betreffen z. B. **Leistung**, **Sicherheit**, **Verfügbarkeit** und **Bedienbarkeit**. Formuliere sie messbar: „schnell“ kann niemand prüfen, „unter 2 Sekunden“ schon.',
          },
        ],
      },
      {
        kicker: 'Kurz gecheckt',
        title: 'Welche Art von Anforderung?',
        blocks: [
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'single',
              prompt:
                'Im Lastenheft steht: „Das Ticketsystem muss werktags von 7 bis 19 Uhr erreichbar sein.“ Was ist das für eine Anforderung?',
              options: [
                'Funktionale Anforderung',
                'Nicht-funktionale Anforderung',
                'Keine Anforderung – das gehört ins Pflichtenheft',
              ],
              answer: 1,
              explanation:
                'Hier geht es nicht um eine Funktion, sondern um die Verfügbarkeit – also um eine Qualität. Das ist eine nicht-funktionale Anforderung.',
            },
          },
        ],
      },
      {
        kicker: 'Ablauf',
        title: 'Vom Lastenheft zur Abnahme',
        blocks: [
          {
            type: 'schritte',
            steps: [
              {
                title: 'Lastenheft',
                text: 'Der Auftraggeber beschreibt seine Anforderungen und schickt sie an mögliche Anbieter.',
                result: 'Was? Wofür?',
              },
              {
                title: 'Angebot',
                text: 'Die Anbieter machen Angebote. Der Auftraggeber vergleicht sie und erteilt einen Auftrag.',
              },
              {
                title: 'Pflichtenheft',
                text: 'Der Auftragnehmer beschreibt die Umsetzung. Der Auftraggeber prüft das Pflichtenheft und gibt es frei.',
                result: 'Wie? Womit?',
              },
              {
                title: 'Umsetzung',
                text: 'Der Auftragnehmer liefert, installiert und testet die Lösung.',
              },
              {
                title: 'Abnahme',
                text: 'Der Auftraggeber prüft die Lösung gegen das Pflichtenheft und bestätigt die Abnahme – oft mit einem Abnahmeprotokoll.',
                result: 'Leistung abgenommen',
              },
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
            prompt:
              'Bei der Abnahme sagt die Kanzlei: „Die Notebooks sollten aber auch ein LTE-Modul haben!“ Im freigegebenen Pflichtenheft steht davon nichts. Was gilt?',
            answer:
              'Geprüft wird gegen das **freigegebene Pflichtenheft**. Ein LTE-Modul war nicht vereinbart – es fehlt also nichts.\nDer Wunsch ist eine **Änderungsanforderung** (Change Request). Dafür erstellt ihr ein neues Angebot mit Kosten und Termin.',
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
              '**Lastenheft:** schreibt der Auftraggeber – **Was** und **wofür**?',
              '**Pflichtenheft:** schreibt der Auftragnehmer auf Basis des Lastenhefts – **Wie** und **womit**?',
              '**Funktional** = was das System tut, **nicht-funktional** = wie gut es das tut.',
              'Ablauf: Lastenheft → Angebot → Pflichtenheft → Umsetzung → Abnahme.',
            ],
          },
          {
            type: 'hinweis',
            tone: 'pruefung',
            text: 'Klassiker: die beiden Dokumente abgrenzen. Nenne immer **Verfasser** und **Inhalt** (Was/Wofür bzw. Wie/Womit).',
          },
        ],
      },
    ],
  },
  cards: [
    {
      id: 'k1',
      front: 'Wer schreibt das **Lastenheft**?',
      back: 'Der **Auftraggeber** (Kunde). Er legt darin alle Anforderungen an Lieferungen und Leistungen fest.',
    },
    {
      id: 'k2',
      front: 'Wer schreibt das **Pflichtenheft**?',
      back: 'Der **Auftragnehmer** – auf Grundlage des Lastenhefts. Er beschreibt, wie er die Anforderungen umsetzt.',
    },
    {
      id: 'k3',
      front: 'Welche Leitfragen beantworten Lastenheft und Pflichtenheft?',
      back: 'Lastenheft: **Was** und **wofür**? Pflichtenheft: **Wie** und **womit**?',
    },
    {
      id: 'k4',
      front: 'Nenne vier typische Inhalte eines **Lastenhefts**.',
      back: 'z. B. Ausgangssituation, Ziele, funktionale und nicht-funktionale Anforderungen, Rahmenbedingungen, Abnahmekriterien.',
    },
    {
      id: 'k5',
      front: 'Nenne vier typische Inhalte eines **Pflichtenhefts**.',
      back: 'z. B. technische Lösung, konkrete Hard- und Software, Schnittstellen, Zeitplan, Testfälle und Abnahmekriterien.',
    },
    {
      id: 'k6',
      front: 'Was ist eine **funktionale Anforderung**?',
      back: 'Sie beschreibt, was das System tun soll, z. B. „Nutzer können ihr Passwort selbst zurücksetzen.“',
    },
    {
      id: 'k7',
      front: 'Was ist eine **nicht-funktionale Anforderung**?',
      back: 'Sie beschreibt, wie gut oder unter welchen Bedingungen das System arbeitet – z. B. Antwortzeit, Sicherheit, Verfügbarkeit.',
    },
    {
      id: 'k8',
      front: 'Gegen welches Dokument wird bei der **Abnahme** geprüft?',
      back: 'Gegen das vom Auftraggeber **freigegebene Pflichtenheft**.',
    },
    {
      id: 'k9',
      front: 'In welcher Reihenfolge entstehen Lastenheft, Angebot und Pflichtenheft?',
      back: 'Lastenheft → Angebot → Pflichtenheft. Danach folgen Umsetzung und Abnahme.',
      hint: 'L kommt im Alphabet vor P.',
    },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'single',
        prompt:
          'Eine Steuerkanzlei beauftragt euer Systemhaus mit neuen Homeoffice-Arbeitsplätzen. Wer schreibt das **Pflichtenheft**?',
        options: [
          'Euer Systemhaus als Auftragnehmer',
          'Die Kanzlei als Auftraggeber',
          'Der Hersteller der Notebooks',
          'Die Beschäftigten der Kanzlei',
        ],
        answer: 0,
        explanation:
          'Das Pflichtenheft schreibt der Auftragnehmer. Er beschreibt darin, wie und womit er die Anforderungen aus dem Lastenheft der Kanzlei umsetzt.',
      },
      {
        id: 'q2',
        type: 'zuordnung',
        prompt: 'Ordne jedem Begriff die passende Beschreibung zu.',
        pairs: [
          { left: 'Lastenheft', right: 'Was soll erreicht werden – und wofür?' },
          { left: 'Pflichtenheft', right: 'Wie und womit wird es umgesetzt?' },
          { left: 'Angebot', right: 'Preis und Bedingungen für die Leistung' },
          { left: 'Abnahme', right: 'Prüfung der Lösung gegen das Pflichtenheft' },
        ],
        explanation:
          'Das Lastenheft beschreibt die Anforderungen, das Pflichtenheft die Umsetzung. Das Angebot nennt Preis und Bedingungen, bei der Abnahme wird gegen das Pflichtenheft geprüft.',
      },
      {
        id: 'q3',
        type: 'multi',
        prompt: 'Welche Anforderungen sind **nicht-funktional**? Wähle alle passenden aus.',
        options: [
          'Die Anmeldung dauert höchstens 3 Sekunden.',
          'Nutzer können Tickets per E-Mail anlegen.',
          'Alle Daten werden verschlüsselt übertragen.',
          'Das System erstellt jeden Monat einen Bericht als PDF.',
          'Die Oberfläche ist auch mit einem Screenreader bedienbar.',
        ],
        answer: [0, 2, 4],
        explanation:
          'Antwortzeit, Verschlüsselung und Barrierefreiheit beschreiben, wie gut das System arbeitet. Tickets anlegen und Berichte erstellen sind Funktionen.',
      },
      {
        id: 'q4',
        type: 'wahr-falsch',
        prompt: 'Im Lastenheft steht, mit welcher Hard- und Software der Auftragnehmer die Anforderungen umsetzt.',
        answer: false,
        explanation:
          'Das gehört ins Pflichtenheft (Wie? Womit?). Das Lastenheft beschreibt, was gefordert ist und wofür.',
      },
      {
        id: 'q5',
        type: 'reihenfolge',
        prompt: 'Bringe die Schritte eines IT-Projekts in die richtige Reihenfolge.',
        items: [
          'Lastenheft erstellen',
          'Angebot abgeben',
          'Pflichtenheft erstellen und freigeben',
          'Lösung umsetzen',
          'Abnahme gegen das Pflichtenheft',
        ],
        explanation:
          'Erst beschreibt der Kunde seine Anforderungen, dann folgen Angebot und Pflichtenheft. Umgesetzt wird nach der Freigabe – abgenommen gegen das Pflichtenheft.',
      },
      {
        id: 'q6',
        type: 'single',
        prompt: 'Im Entwurf eines Lastenhefts steht nur: „ein schnelles WLAN“. Welche Formulierung eignet sich am besten als Anforderung?',
        options: [
          '„In allen Büroräumen erreicht jedes Gerät mindestens 100 Mbit/s.“',
          '„Das WLAN soll sehr schnell sein.“',
          '„Das WLAN soll schneller sein als bisher.“',
          '„Wir kaufen den teuersten Router.“',
        ],
        answer: 0,
        explanation:
          'Nur eine messbare Anforderung lässt sich bei der Abnahme prüfen. „Schnell“ versteht jeder anders, und der Router-Kauf ist eine Lösung, keine Anforderung.',
      },
      {
        id: 'q7',
        type: 'freitext',
        prompt: 'Erkläre den Unterschied zwischen Lastenheft und Pflichtenheft. Gehe auf **Verfasser** und **Inhalt** ein.',
        modelAnswer:
          'Das **Lastenheft** schreibt der **Auftraggeber**. Es beschreibt, **was** erreicht werden soll und **wofür** – also die Anforderungen.\nDas **Pflichtenheft** schreibt der **Auftragnehmer** auf Grundlage des Lastenhefts. Es beschreibt, **wie** und **womit** die Anforderungen umgesetzt werden.',
        keywords: ['Auftraggeber', 'Auftragnehmer', 'Anforderung', 'Umsetzung'],
        explanation:
          'Verfasser und Leitfragen sind der Kern der Abgrenzung: Kunde = Was/Wofür, Dienstleister = Wie/Womit.',
      },
    ],
  },
};
