// PLATZHALTER – Testinhalt (recherchiert), wird durch eigene Materialien ersetzt.
import type { Subtopic } from '../types';

export const dsgvo: Subtopic = {
  id: 'dsgvo',
  title: 'DSGVO-Grundlagen',
  summary: 'Personenbezogene Daten erkennen und die wichtigsten Grundsätze und Rechte kennen.',
  status: 'platzhalter',
  relevance: 'hoch',
  goals: [
    'Du kannst erkennen, ob Daten personenbezogen sind, und Beispiele nennen.',
    'Du kannst die Grundsätze aus Art. 5 DSGVO erklären und auf Fälle anwenden.',
    'Du kannst Rechtsgrundlagen, Betroffenenrechte und die Folgen von Verstößen nennen.',
  ],
  sources: [
    'DSGVO Art. 4, 5, 6, 7, 9, 12, 15–18, 20, 21, 33, 34, 37–39, 82, 83',
    'BDSG § 38 (Stand Dezember 2026)',
    'Allgemeines Fachwissen Datenschutz',
  ],
  lesson: {
    slides: [
      {
        kicker: 'Einstieg',
        title: 'Warum gibt es die DSGVO?',
        blocks: [
          {
            type: 'text',
            text: 'Die **Datenschutz-Grundverordnung (DSGVO)** gilt seit dem 25. Mai 2018 in der ganzen EU. Sie schützt **Menschen** und ihre personenbezogenen Daten. In Deutschland ergänzt das **Bundesdatenschutzgesetz (BDSG)** die Regeln.',
          },
          {
            type: 'beispiel',
            title: 'Aus der Praxis',
            text: 'Du richtest den PC der Personalabteilung ein. Darauf landen Namen, Adressen, Bankdaten und Krankmeldungen – vom Speichern bis zum Löschen gilt dafür die DSGVO.',
          },
        ],
      },
      {
        kicker: 'Grundbegriff',
        title: 'Was sind personenbezogene Daten?',
        blocks: [
          {
            type: 'definition',
            term: 'Personenbezogene Daten (Art. 4 Nr. 1)',
            text: 'Alle Informationen, die sich auf eine **identifizierte oder identifizierbare natürliche Person** beziehen. Identifizierbar heißt: Die Person lässt sich direkt oder über Umwege ermitteln.',
          },
          {
            type: 'vergleich',
            left: {
              title: 'Personenbezogen',
              subtitle: 'führt zu einem Menschen',
              points: [
                'Name, Anschrift, Geburtsdatum',
                'E-Mail-Adresse wie j.schmidt@firma.de',
                'Personalnummer, Kfz-Kennzeichen',
                'IP-Adresse, Standortdaten, Fotos',
              ],
            },
            right: {
              title: 'Nicht personenbezogen',
              subtitle: 'kein Mensch erkennbar',
              points: [
                'Umsatz einer GmbH',
                'Richtig anonymisierte Statistiken',
                'Messwerte ohne Personenbezug, z. B. Raumtemperatur',
              ],
            },
          },
          {
            type: 'merke',
            text: 'Natürliche Person = ein Mensch. Daten über ein Unternehmen wie eine GmbH schützt die DSGVO nicht – die Daten seiner Beschäftigten aber schon.',
          },
        ],
      },
      {
        kicker: 'Besonders sensibel',
        title: 'Besondere Kategorien (Art. 9)',
        blocks: [
          {
            type: 'text',
            text: 'Manche Daten können Betroffenen besonders schaden, wenn sie in falsche Hände geraten. Ihre Verarbeitung ist **grundsätzlich verboten** und nur in Ausnahmefällen erlaubt, z. B. mit **ausdrücklicher Einwilligung**.',
          },
          {
            type: 'liste',
            items: [
              'Gesundheitsdaten, z. B. Krankmeldungen',
              'Biometrische Daten zur eindeutigen Identifizierung, z. B. Fingerabdruck',
              'Genetische Daten',
              'Ethnische Herkunft',
              'Politische Meinung, religiöse oder weltanschauliche Überzeugung',
              'Gewerkschaftszugehörigkeit',
              'Sexualleben oder sexuelle Orientierung',
            ],
          },
          {
            type: 'hinweis',
            tone: 'achtung',
            text: 'Arbeitest du mit solchen Daten, z. B. in der Personalabteilung, brauchen sie **besonders starken Schutz**: enge Zugriffsrechte und Verschlüsselung.',
          },
        ],
      },
      {
        kicker: 'Die Spielregeln',
        title: 'Grundsätze der Verarbeitung (Art. 5)',
        blocks: [
          {
            type: 'text',
            text: 'Art. 5 legt die Grundsätze fest, an denen sich **jede** Verarbeitung personenbezogener Daten messen lassen muss:',
          },
          {
            type: 'tabelle',
            head: ['Grundsatz', 'Bedeutung'],
            rows: [
              ['Rechtmäßigkeit, Treu und Glauben, Transparenz', 'Nur mit Rechtsgrundlage, fair und für Betroffene nachvollziehbar'],
              ['Zweckbindung', 'Nur für vorher festgelegte, eindeutige Zwecke – keine zweckfremde Weiterverwendung'],
              ['Datenminimierung', 'Nur so viele Daten wie für den Zweck nötig'],
              ['Richtigkeit', 'Daten müssen stimmen – falsche werden berichtigt oder gelöscht'],
              ['Speicherbegrenzung', 'Nur so lange speichern, wie der Zweck es erfordert'],
              ['Integrität und Vertraulichkeit', 'Daten durch technische und organisatorische Maßnahmen schützen'],
              ['Rechenschaftspflicht', 'Der Verantwortliche muss die Einhaltung nachweisen können'],
            ],
            caption: 'Die ersten sechs Grundsätze stehen in Art. 5 Abs. 1, die Rechenschaftspflicht in Abs. 2.',
          },
        ],
      },
      {
        kicker: 'Kurz gecheckt',
        title: 'Welcher Grundsatz ist verletzt?',
        blocks: [
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'single',
              prompt:
                'Für ein Gewinnspiel fragt ein Online-Formular neben Name und E-Mail-Adresse auch Familienstand, Einkommen und Arbeitgeber ab. Welcher Grundsatz wird vor allem verletzt?',
              options: ['Richtigkeit', 'Speicherbegrenzung', 'Datenminimierung', 'Rechenschaftspflicht'],
              answer: 2,
              explanation:
                'Für ein Gewinnspiel reichen Name und Kontaktdaten. Alles andere ist für den Zweck nicht nötig – ein klarer Verstoß gegen die Datenminimierung.',
            },
          },
        ],
      },
      {
        kicker: 'Rechtsgrundlagen',
        title: 'Verbot mit Erlaubnisvorbehalt (Art. 6)',
        blocks: [
          {
            type: 'text',
            text: 'Personenbezogene Daten darfst du nur verarbeiten, wenn eine **Rechtsgrundlage** es erlaubt. Art. 6 Abs. 1 nennt sechs:',
          },
          {
            type: 'tabelle',
            head: ['Rechtsgrundlage', 'Beispiel aus dem Betrieb'],
            rows: [
              ['a) Einwilligung', 'Anmeldung zum Newsletter'],
              ['b) Vertrag', 'Lieferadresse für eine Onlinebestellung'],
              ['c) Rechtliche Verpflichtung', 'Rechnungen nach Steuer- und Handelsrecht aufbewahren'],
              ['d) Lebenswichtige Interessen', 'Daten eines bewusstlosen Unfallopfers an die Klinik geben'],
              ['e) Öffentliche Aufgabe', 'Das Einwohnermeldeamt führt das Melderegister'],
              ['f) Berechtigtes Interesse', 'Server-Logs speichern, um Angriffe zu erkennen und abzuwehren'],
            ],
          },
          {
            type: 'merke',
            text: 'Eine **Einwilligung** muss freiwillig, informiert und eindeutig sein. Sie kann **jederzeit widerrufen** werden – das wirkt für die Zukunft.',
          },
        ],
      },
      {
        kicker: 'Betroffenenrechte',
        title: 'Welche Rechte haben Betroffene?',
        blocks: [
          {
            type: 'tabelle',
            head: ['Recht', 'Artikel', 'Kurz erklärt'],
            rows: [
              ['Auskunft', 'Art. 15', 'Erfahren, ob und welche Daten gespeichert sind – mit Zweck, Empfängern und Speicherdauer'],
              ['Berichtigung', 'Art. 16', 'Falsche Daten korrigieren lassen'],
              ['Löschung', 'Art. 17', 'Daten löschen lassen, z. B. wenn der Zweck entfallen ist'],
              ['Einschränkung', 'Art. 18', 'Daten sperren statt löschen, z. B. solange ihre Richtigkeit geprüft wird'],
              ['Datenübertragbarkeit', 'Art. 20', 'Eigene Daten in einem gängigen, maschinenlesbaren Format erhalten'],
              ['Widerspruch', 'Art. 21', 'Der Verarbeitung widersprechen, z. B. bei Direktwerbung'],
            ],
            caption: 'Frist: unverzüglich, spätestens innerhalb eines Monats (Art. 12 Abs. 3).',
          },
          {
            type: 'aufdecken',
            prompt:
              'Ein Kunde verlangt per E-Mail, dass ihr alle seine Daten löscht. Vor einem Jahr hat er bei euch bestellt. Was ist zu tun?',
            answer:
              '**Identität prüfen:** Stammt die Anfrage wirklich vom Kunden?\n**Löschen:** Kundenkonto und Newsletter-Daten (Art. 17).\n**Aufbewahren:** Rechnungen unterliegen gesetzlichen Aufbewahrungspflichten. Sie bleiben, dürfen aber nur noch dafür genutzt werden.\n**Antworten:** spätestens innerhalb eines Monats.',
          },
        ],
      },
      {
        kicker: 'Verantwortung',
        title: 'Die oder der Datenschutzbeauftragte',
        blocks: [
          {
            type: 'definition',
            term: 'Datenschutzbeauftragte/r (DSB)',
            text: 'Berät und schult das Unternehmen, überwacht den Datenschutz und ist Ansprechperson für Beschäftigte, Betroffene und Aufsichtsbehörde. Arbeitet **weisungsfrei**, intern oder extern.',
          },
          {
            type: 'merke',
            text: 'Verantwortlich bleibt die **Unternehmensleitung** – die/der DSB berät und überwacht nur.',
          },
          {
            type: 'hinweis',
            tone: 'info',
            title: 'Wann ist eine/ein DSB Pflicht?',
            text: 'Nach § 38 BDSG u. a., wenn in der Regel mindestens **20 Personen** ständig personenbezogene Daten automatisiert verarbeiten. Stand Dezember 2026 – die Abschaffung dieser Schwelle ist geplant.',
          },
        ],
      },
      {
        kicker: 'Wenn es schiefgeht',
        title: 'Datenpanne, Bußgeld, Schadenersatz',
        blocks: [
          {
            type: 'liste',
            items: [
              'Datenpanne mit Risiko für Betroffene, z. B. unverschlüsseltes Notebook mit Kundendaten gestohlen: Meldung an die **Aufsichtsbehörde** unverzüglich, möglichst binnen **72 Stunden** (Art. 33).',
              'Bei hohem Risiko müssen auch die **Betroffenen** informiert werden (Art. 34).',
              'Bußgeld bis **20 Mio. €** oder **4 %** des weltweiten Vorjahresumsatzes – je nachdem, welcher Betrag höher ist (Art. 83).',
              'Betroffene können **Schadenersatz** verlangen, auch für immaterielle Schäden (Art. 82).',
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
              'Personenbezogen = Bezug zu einer identifizierten oder identifizierbaren natürlichen Person.',
              'Besondere Kategorien (Art. 9) wie Gesundheitsdaten sind besonders geschützt.',
              'Art. 5: Rechtmäßigkeit, Zweckbindung, Datenminimierung, Richtigkeit, Speicherbegrenzung, Integrität und Vertraulichkeit, Rechenschaftspflicht.',
              'Ohne Rechtsgrundlage aus Art. 6 keine Verarbeitung (Verbot mit Erlaubnisvorbehalt).',
              'Betroffene haben u. a. Rechte auf Auskunft, Berichtigung, Löschung und Widerspruch.',
            ],
          },
          {
            type: 'hinweis',
            tone: 'pruefung',
            text: 'Beliebt sind kurze Fälle: Ist das personenbezogen? Welcher Grundsatz ist verletzt? Welches Recht macht die Person geltend? Nenne immer den **Fachbegriff** und begründe in einem Satz.',
          },
        ],
      },
    ],
  },
  cards: [
    {
      id: 'k1',
      front: 'Was sind **personenbezogene Daten**?',
      back: 'Alle Informationen über eine identifizierte oder identifizierbare natürliche Person (Art. 4 Nr. 1) – z. B. Name, E-Mail-Adresse, IP-Adresse.',
    },
    {
      id: 'k2',
      front: 'Nenne vier **besondere Kategorien** personenbezogener Daten (Art. 9).',
      back: 'z. B. Gesundheitsdaten, biometrische und genetische Daten, religiöse Überzeugung, politische Meinung, Gewerkschaftszugehörigkeit, ethnische Herkunft, sexuelle Orientierung.',
    },
    {
      id: 'k3',
      front: 'Nenne die **Grundsätze** aus Art. 5 DSGVO.',
      back: 'Rechtmäßigkeit, Treu und Glauben, Transparenz · Zweckbindung · Datenminimierung · Richtigkeit · Speicherbegrenzung · Integrität und Vertraulichkeit · Rechenschaftspflicht.',
    },
    {
      id: 'k4',
      front: 'Unterschied zwischen **Zweckbindung** und **Datenminimierung**?',
      back: 'Zweckbindung: Daten nur für den festgelegten Zweck nutzen. Datenminimierung: nur so viele Daten wie für diesen Zweck nötig.',
    },
    {
      id: 'k5',
      front: 'Was heißt **Verbot mit Erlaubnisvorbehalt**?',
      back: 'Die Verarbeitung personenbezogener Daten ist verboten – außer eine Rechtsgrundlage aus Art. 6 Abs. 1 erlaubt sie.',
    },
    {
      id: 'k6',
      front: 'Nenne die sechs **Rechtsgrundlagen** aus Art. 6 Abs. 1.',
      back: 'Einwilligung, Vertrag, rechtliche Verpflichtung, lebenswichtige Interessen, öffentliche Aufgabe, berechtigtes Interesse.',
    },
    {
      id: 'k7',
      front: 'Welche Anforderungen muss eine **Einwilligung** erfüllen?',
      back: 'Freiwillig, für einen bestimmten Fall, informiert und unmissverständlich. Sie ist jederzeit widerrufbar – mit Wirkung für die Zukunft.',
    },
    {
      id: 'k8',
      front: 'Nenne vier **Betroffenenrechte** mit Artikel.',
      back: 'Auskunft (Art. 15), Berichtigung (16), Löschung (17), Einschränkung (18), Datenübertragbarkeit (20), Widerspruch (21).',
      hint: 'Die Artikel 15 bis 21',
    },
    {
      id: 'k9',
      front: 'Welche Rolle hat die/der **Datenschutzbeauftragte**?',
      back: 'Berät, schult und überwacht – weisungsfrei. Verantwortlich für den Datenschutz bleibt aber die Unternehmensleitung.',
    },
    {
      id: 'k10',
      front: 'Wie hoch kann ein **DSGVO-Bußgeld** höchstens sein?',
      back: 'Bis zu 20 Mio. € oder 4 % des weltweiten Jahresumsatzes des Vorjahres – je nachdem, welcher Betrag höher ist (Art. 83).',
    },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'multi',
        prompt: 'Welche Daten sind **personenbezogen**? Wähle alle passenden aus.',
        options: [
          'Die IP-Adresse eines Website-Besuchers',
          'Der Jahresumsatz einer GmbH',
          'Die Personalnummer einer Mitarbeiterin',
          'Ein Foto der Belegschaft auf der Firmenwebsite',
          'Die durchschnittliche Temperatur im Serverraum',
        ],
        answer: [0, 2, 3],
        explanation:
          'IP-Adresse, Personalnummer und Foto lassen sich bestimmten Menschen zuordnen. Firmenkennzahlen und Messwerte ohne Personenbezug fallen nicht unter die DSGVO.',
      },
      {
        id: 'q2',
        type: 'zuordnung',
        prompt: 'Ordne jedem Fall den passenden Grundsatz aus Art. 5 DSGVO zu.',
        pairs: [
          { left: 'Abgelehnte Bewerbungen werden nach einer festen Frist gelöscht.', right: 'Speicherbegrenzung' },
          { left: 'Lieferadressen aus dem Webshop werden nicht für fremde Werbung genutzt.', right: 'Zweckbindung' },
          { left: 'Eine gemeldete Adressänderung wird sofort eingepflegt.', right: 'Richtigkeit' },
          {
            left: 'Das Unternehmen dokumentiert seine Datenschutzmaßnahmen, um sie belegen zu können.',
            right: 'Rechenschaftspflicht',
          },
        ],
        explanation:
          'Nicht länger als nötig = Speicherbegrenzung, nur für den ursprünglichen Zweck = Zweckbindung, aktuelle Daten = Richtigkeit, Nachweis = Rechenschaftspflicht.',
      },
      {
        id: 'q3',
        type: 'single',
        prompt:
          'Ein Kunde möchte wissen, welche Daten euer Unternehmen über ihn gespeichert hat. Auf welches Recht beruft er sich?',
        options: [
          'Recht auf Berichtigung (Art. 16)',
          'Auskunftsrecht (Art. 15)',
          'Widerspruchsrecht (Art. 21)',
          'Recht auf Datenübertragbarkeit (Art. 20)',
        ],
        answer: 1,
        explanation:
          'Art. 15 gibt das Recht zu erfahren, ob und welche Daten verarbeitet werden – samt Zweck, Empfängern und geplanter Speicherdauer.',
      },
      {
        id: 'q4',
        type: 'zahl',
        prompt:
          'Ein Unternehmen hat im Vorjahr weltweit 2 Mrd. € Umsatz erzielt. Es verstößt schwer gegen die Grundsätze aus Art. 5. Wie hoch ist das **maximal mögliche** Bußgeld in Mio. €?',
        answer: 80,
        unit: 'Mio. €',
        explanation:
          '4 % von 2.000 Mio. € = 80 Mio. €. Das ist mehr als 20 Mio. € – und es gilt der höhere Betrag.',
      },
      {
        id: 'q5',
        type: 'wahr-falsch',
        prompt: 'Die oder der Datenschutzbeauftragte ist dafür verantwortlich, dass das Unternehmen die DSGVO einhält.',
        answer: false,
        explanation:
          'Verantwortlich bleibt der Verantwortliche, also die Unternehmensleitung. Die/der DSB berät, schult und überwacht die Einhaltung.',
      },
      {
        id: 'q6',
        type: 'single',
        prompt:
          'Der Arbeitgeber meldet Lohndaten seiner Beschäftigten an das Finanzamt. Auf welche Rechtsgrundlage stützt sich das?',
        options: [
          'Einwilligung (Art. 6 Abs. 1 lit. a)',
          'Berechtigtes Interesse (Art. 6 Abs. 1 lit. f)',
          'Lebenswichtige Interessen (Art. 6 Abs. 1 lit. d)',
          'Rechtliche Verpflichtung (Art. 6 Abs. 1 lit. c)',
        ],
        answer: 3,
        explanation:
          'Das Steuerrecht schreibt die Meldung vor. Eine Einwilligung wäre hier sogar falsch: Sie müsste freiwillig sein und könnte widerrufen werden.',
      },
      {
        id: 'q7',
        type: 'freitext',
        prompt:
          'Ein Kunde fragt am Telefon, welche Rechte er bezüglich seiner gespeicherten Daten hat. Nenne drei Betroffenenrechte und erkläre jedes in einem Satz.',
        modelAnswer:
          'z. B. **Auskunft (Art. 15):** Er erfährt, welche Daten zu welchem Zweck gespeichert sind.\n**Berichtigung (Art. 16):** Falsche Daten werden korrigiert.\n**Löschung (Art. 17):** Daten werden gelöscht, z. B. wenn der Zweck entfallen ist.\nAuch möglich: Einschränkung (Art. 18), Datenübertragbarkeit (Art. 20), Widerspruch (Art. 21).',
        keywords: ['Auskunft', 'Berichtigung', 'Löschung', 'Einschränkung', 'Übertragbarkeit', 'Widerspruch'],
        explanation:
          'Jedes Recht braucht eine kurze Erklärung, was die Person damit erreicht. Die Artikelnummern sind ein Plus, aber nicht Pflicht.',
      },
    ],
  },
};
