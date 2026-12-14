// ENTWURF – nach dem Fachbuch LF 6–9 (Kap. 2.1) und dem Unterricht LF7 in eigenen Worten erstellt, fachlich noch ungeprüft.
import type { Subtopic } from '../types';
import { buchLink } from '../buch';

export const cpsGrundlagen: Subtopic = {
  id: 'cps-grundlagen',
  title: 'Cyber-physische Systeme, IoT & Industrie 4.0',
  summary:
    'Was ein CPS ist, wie IoT, IIoT, Smart Factory und Smart Home zusammenhängen, die Automatisierungspyramide und wo CPS heute eingesetzt werden.',
  status: 'entwurf',
  relevance: 'hoch',
  goals: [
    'Du kannst die Begriffe CPS, CPPS, IoT, IIoT, Smart Factory und Smart Home erklären und abgrenzen.',
    'Du kannst die vier industriellen Revolutionen in die richtige Reihenfolge bringen.',
    'Du kannst die Ebenen der Automatisierungspyramide nennen und vertikale von horizontaler Integration unterscheiden.',
    'Du kannst Anforderungen an eine IoT-Plattform nennen.',
    'Du kannst Einsatzfelder von CPS mit Chancen und Risiken beschreiben.',
    'Du kannst erklären, was Retrofitting ist und warum es sich lohnt.',
  ],
  sources: [
    'Fachbuch IT-Berufe LF 6–9, Kap. 2.1 Grundlagen von CPS (S. 80–93)',
    'Unterricht LF7, Vortrag Lernsituation 1',
  ],
  media: [buchLink(80, 'Buch: Kap. 2.1 Grundlagen (S. 80–93)'), buchLink(83, 'Buch: Automatisierungspyramide (S. 83)')],
  lesson: {
    slides: [
      {
        kicker: 'Einstieg',
        title: 'Wenn Dinge mitdenken',
        blocks: [
          {
            type: 'text',
            text: 'Ein Thermostat, das merkt, dass niemand zu Hause ist. Eine Fräsmaschine, die selbst meldet, dass ihr Lager bald verschleißt. Ein Paket, das unterwegs seine Temperatur funkt. All das sind **cyber-physische Systeme**.',
          },
          {
            type: 'definition',
            term: 'Cyber-physisches System (CPS)',
            text: 'Ein Verbund aus **Software und Elektronik** („cyber“) mit **mechanischen bzw. physischen Teilen** („physisch“), der über ein Netzwerk mit anderen IT-Systemen kommuniziert. Ein CPS misst etwas in der realen Welt, verarbeitet es und wirkt wieder auf die reale Welt zurück.',
          },
          {
            type: 'liste',
            items: [
              '**Sensor**: liefert Daten aus der Umgebung (z. B. Temperatur, Abstand, Bewegung)',
              '**Aktor**: setzt Befehle in eine physische Wirkung um (z. B. Motor, Ventil, Relais, LED)',
              '**Steuerung**: Mikrocontroller oder Kleinrechner mit Software',
              '**Vernetzung**: WLAN, Funk, Kabel – das Gerät ist mit anderen Systemen verbunden',
            ],
          },
        ],
      },
      {
        kicker: 'Begriffe',
        title: 'Die Grundbegriffe der Industrie 4.0',
        blocks: [
          {
            type: 'tabelle',
            head: ['Begriff', 'Kurz erklärt'],
            rows: [
              ['CPS', 'Vernetztes System aus Software, Elektronik und Mechanik'],
              ['CPPS', 'Cyber-physisches **Produktions**system: CPS in Maschinen und Anlagen der Industrie'],
              ['IoT', 'Internet of Things: Sammelbegriff für die weltweite Vernetzung von physischen und virtuellen Dingen über das Internet'],
              ['IIoT', 'Industrial IoT: das IoT in der Industrie, Schwerpunkt Maschinen und Sensorik'],
              ['Smart Factory', 'Fabrik, die sich mithilfe von CPS selbst organisiert und optimiert'],
              ['Smart Home', 'CPS in Wohnungen und Bürogebäuden: Komfort, Sicherheit und Energiemanagement'],
            ],
          },
          {
            type: 'hinweis',
            tone: 'pruefung',
            text: 'Reine Automatisierung ist noch **keine** Industrie 4.0. Entscheidend sind vernetzte, modulare Einheiten, die **selbstständig** Entscheidungen treffen und miteinander kommunizieren.',
          },
        ],
      },
      {
        kicker: 'Geschichte',
        title: 'Vier industrielle Revolutionen',
        blocks: [
          {
            type: 'tabelle',
            head: ['Stufe', 'Kennzeichen', 'ungefähr ab'],
            rows: [
              ['1.0 Mechanisierung', 'Dampfmaschine, mechanischer Webstuhl', 'Ende 18. Jh.'],
              ['2.0 Massenproduktion', 'Elektrizität, Fließband', 'Ende 19. Jh.'],
              ['3.0 Automatisierung', 'Elektronik, SPS, Computer in der Fertigung', '1970er'],
              ['4.0 Vernetzung', 'CPS, IoT, Smart Factory', '2010er'],
            ],
          },
          {
            type: 'eselsbruecke',
            phrase: 'Dampf, Strom, Chip, Netz',
            parts: [
              { key: 'D', word: 'Dampf', meaning: '1.0 Mechanisierung' },
              { key: 'S', word: 'Strom', meaning: '2.0 Elektrifizierung und Massenproduktion' },
              { key: 'C', word: 'Chip', meaning: '3.0 Elektronik und Automatisierung' },
              { key: 'N', word: 'Netz', meaning: '4.0 Vernetzung durch CPS' },
            ],
          },
        ],
      },
      {
        kicker: 'Aufbau einer Fabrik',
        title: 'Die Automatisierungspyramide',
        blocks: [
          {
            type: 'text',
            text: 'Die klassische Pyramide zeigt, welche Systeme in einem Industriebetrieb übereinander liegen. Je weiter oben, desto mehr Planung und desto längere Zeiträume. Je weiter unten, desto näher an der Maschine und desto schneller (Echtzeit).',
          },
          {
            type: 'tabelle',
            head: ['Ebene', 'System', 'Aufgabe'],
            rows: [
              ['Unternehmensleitebene', 'ERP', 'Aufträge, Material, Finanzen planen'],
              ['Betriebsleitebene', 'MES', 'Produktion steuern und Aufträge in der Fertigung verfolgen'],
              ['Prozessleitebene', 'SCADA, HMI', 'Anlagen überwachen und bedienen, Messwerte sammeln'],
              ['Steuerungsebene', 'SPS, CNC, Industrie-PC', 'Maschinen steuern, angebunden über Feldbusse'],
              ['Feldebene', 'Sensoren und Aktoren', 'Messen und Bewegen direkt an der Maschine'],
            ],
          },
          {
            type: 'vergleich',
            left: {
              title: 'Vertikale Integration',
              subtitle: 'von oben nach unten',
              points: ['Durchgängiger Datenfluss vom Sensor bis zum ERP', 'Beispiel: Ein Auftrag im ERP stellt die Maschine automatisch um'],
            },
            right: {
              title: 'Horizontale Integration',
              subtitle: 'entlang der Wertschöpfungskette',
              points: ['Vernetzung von Lieferanten, eigener Fertigung und Kunden', 'Beispiel: Der Lieferant sieht den Lagerbestand und liefert automatisch nach'],
            },
          },
          {
            type: 'hinweis',
            tone: 'info',
            text: 'Mit CPS löst sich die starre Pyramide auf: Sensoren melden ihre Daten direkt an Plattformen und Cloud, statt nur Stufe für Stufe nach oben.',
          },
        ],
      },
      {
        kicker: 'Plattformen',
        title: 'Was muss eine IoT-Plattform können?',
        blocks: [
          {
            type: 'text',
            text: 'Eine IoT-Plattform verbindet ganz unterschiedliche Systeme: Geräte in der Fertigung, mobile Apps und Business-Software wie ERP oder CRM. Sie muss deshalb mit vielen Formaten und Schnittstellen umgehen können. Offene **APIs** sind dafür unverzichtbar.',
          },
          {
            type: 'liste',
            style: 'haken',
            items: [
              '**Konnektivität**: viele Geräte und Protokolle anbinden',
              '**Geräteverwaltung**: Geräte registrieren, konfigurieren, Updates verteilen',
              '**Datenanalyse**: Messwerte auswerten, auch in Echtzeit',
              '**Visualisierung und Berichte**: Dashboards, Alarme',
              '**Sicherheit**: Authentifizierung, Verschlüsselung, Schutz vor fremdem Zugriff',
            ],
          },
          {
            type: 'text',
            text: 'Treiber für die Verbreitung: günstige Sensoren, schnelles mobiles Internet, Cloud-Speicher und bessere Datenanalyse (bis hin zu KI).',
          },
        ],
      },
      {
        kicker: 'Einsatzfelder',
        title: 'Wo CPS heute stecken',
        blocks: [
          {
            type: 'tabelle',
            head: ['Bereich', 'Beispiele'],
            rows: [
              ['Smart Home', 'Heizung, Licht, Rollläden, Alarmanlage per App steuern; Energieverbrauch überwachen'],
              ['Smart Factory', 'Vorausschauende Wartung (Predictive Maintenance), fahrerlose Transportsysteme, MES-Anbindung'],
              ['Automotive', 'Fahrassistenz, Fahrzeuge tauschen Daten mit Ampeln und anderen Fahrzeugen aus (V2X)'],
              ['Gesundheit', 'Fitnessarmband, Fernüberwachung von Patienten'],
              ['Smart City', 'Intelligente Parkplatzsuche, Verkehrssteuerung, Straßenbeleuchtung'],
              ['Konsum', 'Sprachassistenten, AR/VR-Brillen'],
            ],
          },
          {
            type: 'vergleich',
            left: {
              title: 'Chancen',
              points: ['Effizientere Prozesse, weniger Ausfälle', 'Energie sparen', 'Neue Geschäftsmodelle und Dienstleistungen', 'Mehr Komfort und Sicherheit'],
            },
            right: {
              title: 'Risiken',
              points: ['Angriffsfläche für Hacker wird größer', 'Datenschutz: Geräte sammeln viele persönliche Daten', 'Abhängigkeit von Herstellern und Netzverfügbarkeit', 'Weniger Arbeitsplätze mit einfachen Tätigkeiten'],
            },
          },
        ],
      },
      {
        kicker: 'Praxis',
        title: 'Retrofitting – alte Maschinen schlau machen',
        blocks: [
          {
            type: 'definition',
            term: 'Retrofitting',
            text: 'Bestehende Maschinen und Anlagen werden mit Sensoren, Steuerung und Netzwerkanbindung **nachgerüstet**, statt sie komplett zu ersetzen.',
          },
          {
            type: 'beispiel',
            title: 'Aus der Praxis',
            text: 'Eine 20 Jahre alte Stanzmaschine bekommt einen Schwingungssensor und ein kleines Funkmodul. Die Daten landen in einem Dashboard. Ungewöhnliche Vibrationen kündigen einen Lagerschaden an, bevor die Maschine ausfällt.',
          },
          {
            type: 'liste',
            items: ['geringere Kosten als eine Neuanschaffung', 'Maschine bleibt in Betrieb, Mitarbeitende kennen sie', 'schrittweiser Einstieg in Industrie 4.0', 'nachhaltiger, weil Ressourcen geschont werden'],
          },
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'single',
              prompt: 'Auf welcher Ebene der Automatisierungspyramide arbeitet ein MES?',
              options: ['Feldebene', 'Steuerungsebene', 'Betriebsleitebene', 'Unternehmensleitebene'],
              answer: 2,
              explanation: 'Das MES steuert die laufende Produktion und liegt zwischen SCADA (Prozessleitebene) und ERP (Unternehmensleitebene).',
            },
          },
        ],
      },
    ],
  },
  cards: [
    { id: 'k1', front: 'Was ist ein cyber-physisches System (CPS)?', back: 'Verbund aus Software/Elektronik und mechanischen Teilen, der vernetzt mit anderen IT-Systemen kommuniziert, misst und auf die reale Welt einwirkt.' },
    { id: 'k2', front: 'Sensor vs. Aktor', back: 'Sensor = liefert Daten aus der Umgebung. Aktor = setzt Befehle in eine physische Wirkung um (Motor, Ventil, Relais).' },
    { id: 'k3', front: 'CPPS', back: 'Cyber-physisches Produktionssystem: CPS in industriellen Maschinen und Anlagen.' },
    { id: 'k4', front: 'IoT vs. IIoT', back: 'IoT: allgemeine Vernetzung von Dingen über das Internet. IIoT: IoT in der Industrie, Fokus auf Maschinen und Sensorik.' },
    { id: 'k5', front: 'Smart Factory', back: 'Produktionsumgebung, die sich mithilfe vernetzter CPS selbst organisiert und optimiert.' },
    { id: 'k6', front: 'Die vier industriellen Revolutionen', back: '1.0 Dampf/Mechanisierung · 2.0 Strom/Massenproduktion · 3.0 Elektronik/Automatisierung · 4.0 Vernetzung/CPS' },
    { id: 'k7', front: 'Ebenen der Automatisierungspyramide (oben → unten)', back: 'ERP – MES – SCADA/HMI – SPS/CNC – Sensoren/Aktoren (Feldebene)' },
    { id: 'k8', front: 'Vertikale vs. horizontale Integration', back: 'Vertikal: Datenfluss durch alle Ebenen vom Sensor bis ERP. Horizontal: Vernetzung entlang der Wertschöpfungskette (Lieferant – Fertigung – Kunde).' },
    { id: 'k9', front: 'Fünf Anforderungen an eine IoT-Plattform', back: 'Konnektivität, Geräteverwaltung, Datenanalyse, Visualisierung/Reporting, Sicherheit' },
    { id: 'k10', front: 'Retrofitting', back: 'Bestehende Maschinen mit Sensorik, Steuerung und Netzwerk nachrüsten statt neu kaufen.' },
    { id: 'k11', front: 'Predictive Maintenance', back: 'Vorausschauende Wartung: Sensordaten zeigen Verschleiß an, bevor eine Maschine ausfällt.' },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'zuordnung',
        prompt: 'Ordne die Begriffe ihrer Beschreibung zu.',
        pairs: [
          { left: 'CPPS', right: 'CPS in Produktionsanlagen' },
          { left: 'IIoT', right: 'IoT mit Schwerpunkt Industrie und Maschinen' },
          { left: 'Smart Home', right: 'CPS in Wohn- und Bürogebäuden' },
          { left: 'Smart Factory', right: 'Selbst organisierende Produktion' },
        ],
      },
      {
        id: 'q2',
        type: 'reihenfolge',
        prompt: 'Bringe die Ebenen der Automatisierungspyramide in die Reihenfolge von oben nach unten.',
        items: ['ERP', 'MES', 'SCADA', 'SPS', 'Sensoren und Aktoren'],
      },
      {
        id: 'q3',
        type: 'wahr-falsch',
        prompt: 'Eine automatisierte Fertigungsstraße mit SPS ist automatisch schon Industrie 4.0.',
        answer: false,
        explanation: 'Automatisierung gibt es seit Industrie 3.0. Für 4.0 braucht es vernetzte, modulare Einheiten, die selbstständig kommunizieren und entscheiden.',
      },
      {
        id: 'q4',
        type: 'single',
        prompt: 'Ein Lieferant sieht in Echtzeit den Lagerbestand seines Kunden und liefert automatisch nach. Was ist das?',
        options: ['Vertikale Integration', 'Horizontale Integration', 'Retrofitting', 'Edge Computing'],
        answer: 1,
        explanation: 'Die Vernetzung entlang der Wertschöpfungskette (Lieferant – Unternehmen – Kunde) heißt horizontale Integration.',
      },
      {
        id: 'q5',
        type: 'multi',
        prompt: 'Welche Punkte gehören zu den Anforderungen an eine IoT-Plattform?',
        options: ['Geräteverwaltung', 'Datenanalyse', 'Sicherheit', 'Nur ein einziges Protokoll unterstützen'],
        answer: [0, 1, 2],
        explanation: 'Eine Plattform muss viele Protokolle und Formate verstehen – gerade nicht nur eines.',
      },
      {
        id: 'q6',
        type: 'single',
        prompt: 'Welches Gerät ist ein Aktor?',
        options: ['Temperatursensor', 'Bewegungsmelder', 'Stellmotor eines Fensters', 'Lichtsensor'],
        answer: 2,
        explanation: 'Der Stellmotor setzt einen Befehl in Bewegung um. Die anderen liefern nur Messwerte.',
      },
      {
        id: 'q7',
        type: 'freitext',
        prompt: 'Erläutern Sie den Begriff Retrofitting und nennen Sie zwei Vorteile.',
        modelAnswer:
          'Retrofitting bedeutet, bestehende Maschinen mit Sensoren, Steuerung und Netzwerkanbindung nachzurüsten. Vorteile: geringere Kosten als eine Neuanschaffung, die Maschine bleibt in Betrieb, schrittweiser Einstieg in Industrie 4.0, Ressourcen werden geschont.',
        keywords: ['nachrüsten', 'Sensor', 'Kosten'],
      },
    ],
  },
};
