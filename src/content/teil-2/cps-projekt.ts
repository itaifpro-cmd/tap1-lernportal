// ENTWURF – nach dem Fachbuch LF 6–9 (Kap. 2.4.1 und 2.5) in eigenen Worten erstellt, fachlich noch ungeprüft.
import type { Subtopic } from '../types';
import { buchLink } from '../buch';

export const cpsProjekt: Subtopic = {
  id: 'cps-projekt',
  title: 'CPS-Projekt: Anforderungen, Prototyp & Inbetriebnahme',
  summary:
    'IT/OT-Konvergenz und VUCA, Anforderungen und Stakeholder, Prototyp-Arten, der Aufbau eines Arduino-Sketches, die Inbetriebnahme mit Protokoll und Lessons Learned.',
  status: 'entwurf',
  relevance: 'mittel',
  goals: [
    'Du kannst IT/OT-Konvergenz und den Begriff VUCA erklären.',
    'Du kannst Anforderungen in Kategorien einordnen und Stakeholder benennen.',
    'Du kannst Prototyp-Arten unterscheiden.',
    'Du kannst den Aufbau eines Arduino-Sketches beschreiben (global, setup, loop).',
    'Du kannst Aufgaben bei der Inbetriebnahme und den Zweck eines Inbetriebnahmeprotokolls nennen.',
    'Du kannst Ziel und Ablauf von Lessons Learned erklären.',
  ],
  sources: [
    'Fachbuch IT-Berufe LF 6–9, Kap. 2.4 und 2.4.1 Projekt initiieren (S. 123–127)',
    'Fachbuch IT-Berufe LF 6–9, Kap. 2.5 Inbetriebnahme (S. 134–142)',
  ],
  media: [buchLink(123, 'Buch: Kap. 2.4 Planung (S. 123–127)'), buchLink(134, 'Buch: Kap. 2.5 Prototyp & Inbetriebnahme (S. 134–142)')],
  lesson: {
    slides: [
      {
        kicker: 'Rahmen',
        title: 'IT und OT wachsen zusammen',
        blocks: [
          {
            type: 'vergleich',
            left: { title: 'IT – Informationstechnik', points: ['Verarbeitet Daten im Büro', 'ERP, Webshop, MES', 'Ziel: Vertraulichkeit und Flexibilität'] },
            right: { title: 'OT – Operational Technology', points: ['Steuert physische Abläufe', 'SCADA, SPS, CNC, Antriebe, CPS', 'Ziel: Verfügbarkeit und Sicherheit für Menschen'] },
          },
          {
            type: 'text',
            text: 'Durch Standards wie OPC UA und MQTT wachsen beide Welten zusammen (**IT/OT-Konvergenz**). Vorteile: bessere Auslastung, Qualitätssicherung, Energiemanagement und vorausschauende Wartung (Predictive Maintenance).',
          },
          {
            type: 'eselsbruecke',
            phrase: 'VUCA – die Welt ist unberechenbar',
            parts: [
              { key: 'V', word: 'Volatility', meaning: 'Schwankungen – Antwort: klare Vision' },
              { key: 'U', word: 'Uncertainty', meaning: 'Unsicherheit – Antwort: Verstehen' },
              { key: 'C', word: 'Complexity', meaning: 'Komplexität – Antwort: Klarheit' },
              { key: 'A', word: 'Ambiguity', meaning: 'Mehrdeutigkeit – Antwort: Agilität' },
            ],
          },
        ],
      },
      {
        kicker: 'Anforderungen',
        title: 'Requirements Engineering in Kürze',
        blocks: [
          {
            type: 'definition',
            term: 'Requirements Engineering',
            text: 'Anforderungen systematisch **ermitteln**, **prüfen und dokumentieren** und **verwalten** (Freigabe, Änderungen, Rückverfolgbarkeit).',
          },
          {
            type: 'tabelle',
            head: ['Kategorie', 'Frage', 'Beispiel CO₂-Ampel'],
            rows: [
              ['Geschäftsanforderung', 'Was will das Unternehmen erreichen?', 'Weniger Krankmeldungen durch bessere Luft'],
              ['Stakeholder-Anforderung', 'Was brauchen die Beteiligten?', 'Mitarbeitende sehen sofort, wann gelüftet werden muss'],
              ['Lösungsanforderung', 'Was muss das System können (funktional / nicht-funktional)?', 'misst alle 60 s; Akku hält mindestens 1 Woche'],
              ['Übergangsanforderung', 'Was ist für den Wechsel vom Ist zum Soll nötig?', 'Einweisung, Montage in allen Räumen'],
            ],
          },
          {
            type: 'liste',
            style: 'haken',
            items: [
              'Gute Anforderungen sind **korrekt, eindeutig, vollständig, verständlich und widerspruchsfrei**.',
              '**Akzeptanzkriterien** machen sie objektiv prüfbar, z. B. „Abweichung höchstens ±50 ppm gegenüber dem Referenzgerät“.',
              '**Stakeholder** sind alle, die vom Projekt betroffen sind oder es beeinflussen: Kundschaft, Mitarbeitende, Geschäftsleitung, Betriebsrat, Behörden, Kapitalgeber.',
            ],
          },
          {
            type: 'hinweis',
            tone: 'info',
            text: 'Lastenheft und Pflichtenheft findest du ausführlich im Unterthema „Lastenheft & Pflichtenheft“.',
          },
        ],
      },
      {
        kicker: 'Prototyp',
        title: 'Erst ausprobieren, dann bauen',
        blocks: [
          {
            type: 'definition',
            term: 'Prototyp',
            text: 'Ein funktionsfähiges, vereinfachtes Modell. Er dient dazu, Funktionen zu testen und früh Rückmeldung zu bekommen.',
          },
          {
            type: 'tabelle',
            head: ['Art (Software)', 'Ziel'],
            rows: [
              ['explorativ', 'Anforderungen klären: Ist die Idee tragfähig?'],
              ['experimentell', 'Neue technische Lösungswege ausprobieren'],
              ['evolutionär', 'Schrittweise zum fertigen Produkt weiterentwickeln, Akzeptanz testen'],
            ],
          },
          {
            type: 'schritte',
            steps: [
              { title: 'Versuchsaufbau', text: 'Breadboard, Kabel, Sensoren – Hauptsache, es funktioniert.' },
              { title: 'Anschauungsmodell', text: 'Attrappe, die nur das Aussehen zeigt.' },
              { title: 'Funktionsmuster', text: 'Voll funktionsfähig im späteren Design.' },
              { title: 'Nullserie', text: 'Erste kleine Serie unter Produktionsbedingungen.' },
            ],
          },
          {
            type: 'hinweis',
            tone: 'tipp',
            text: 'Den Schaltplan dokumentiert man z. B. mit **Fritzing**. Manche Sensoren brauchen einen **Pull-up-Widerstand** an der Datenleitung (DHT22 z. B. 10 kΩ).',
          },
        ],
      },
      {
        kicker: 'Programmieren',
        title: 'Aufbau eines Arduino-Sketches',
        blocks: [
          {
            type: 'tabelle',
            head: ['Bereich', 'Wird ausgeführt', 'Inhalt'],
            rows: [
              ['Globaler Bereich', 'beim Start', 'Bibliotheken einbinden, Konstanten, Variablen, Sensor-Objekte'],
              ['setup()', 'genau einmal', 'Pins festlegen (pinMode), seriellen Monitor starten, WLAN verbinden – Pflicht, auch wenn leer'],
              ['loop()', 'endlos wiederholt', 'Messen, auswerten, senden'],
            ],
          },
          {
            type: 'liste',
            items: [
              'Programme heißen **Sketch** und werden in der Arduino IDE in C++ geschrieben, geprüft, kompiliert und hochgeladen.',
              'Der **serielle Monitor** zeigt Debug-Ausgaben, verzögert aber den Ablauf.',
              'Häufige Fehler: falsches Board ausgewählt, fehlendes Semikolon oder Klammer.',
              'Alternative: **MicroPython** auf dem ESP32 (kein Kompilieren, Dateien boot.py und main.py, Editor z. B. Thonny), braucht aber mehr Speicher.',
            ],
          },
        ],
      },
      {
        kicker: 'Übergabe',
        title: 'Inbetriebnahme und Lessons Learned',
        blocks: [
          {
            type: 'text',
            text: 'Mit der **Inbetriebnahme** geht die Verantwortung auf den Betreiber über. Deshalb dürfen nur Fachleute in Betrieb nehmen, z. B. eine Elektrofachkraft für die elektrische Sicherheit.',
          },
          {
            type: 'liste',
            style: 'haken',
            items: [
              'Funktionstest aller Sensoren und Aktoren',
              'Messwerte mit einem **Referenzgerät** vergleichen (Validierung)',
              'Netzwerk, Zugänge und Verschlüsselung einrichten und dokumentieren',
              'Datenschutz beachten, z. B. bei Kameras oder Bewegungsmeldern',
              'Ergebnis im **Inbetriebnahmeprotokoll** festhalten: Es weist nach, dass alles funktioniert hat',
            ],
          },
          {
            type: 'definition',
            term: 'Lessons Learned',
            text: 'Rückblick am Projektende: Was lief gut, was schlecht, was machen wir beim nächsten Mal anders, was behalten wir bei? Die Erkenntnisse werden dokumentiert, damit die ganze Firma davon lernt.',
          },
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'single',
              prompt: 'Wozu dient das Inbetriebnahmeprotokoll vor allem?',
              options: ['Es ersetzt das Pflichtenheft', 'Es weist die Funktionstüchtigkeit bei der Übergabe nach', 'Es enthält den Quellcode', 'Es ist die Rechnung'],
              answer: 1,
            },
          },
        ],
      },
    ],
  },
  cards: [
    { id: 'k1', front: 'IT/OT-Konvergenz', back: 'Büro-IT (ERP, MES) und Produktions-OT (SPS, SCADA, CPS) wachsen über Standards wie OPC UA und MQTT zusammen.' },
    { id: 'k2', front: 'VUCA', back: 'Volatility, Uncertainty, Complexity, Ambiguity – beschreibt eine unberechenbare Umwelt. Antwort: Vision, Verstehen, Klarheit, Agilität.' },
    { id: 'k3', front: 'Drei Tätigkeiten im Requirements Engineering', back: 'Ermitteln, Prüfen und Dokumentieren, Verwalten.' },
    { id: 'k4', front: 'Eigenschaften guter Anforderungen', back: 'Korrekt, eindeutig, vollständig, verständlich, widerspruchsfrei – und prüfbar über Akzeptanzkriterien.' },
    { id: 'k5', front: 'Stakeholder', back: 'Alle Personen und Gruppen, die vom Projekt betroffen sind oder es beeinflussen.' },
    { id: 'k6', front: 'Explorativer Prototyp', back: 'Dient dazu, Anforderungen zu klären und zu prüfen, ob die Idee trägt.' },
    { id: 'k7', front: 'Evolutionärer Prototyp', back: 'Wird schrittweise zum fertigen Produkt weiterentwickelt.' },
    { id: 'k8', front: 'setup() vs. loop()', back: 'setup() läuft einmal beim Start (Pins, WLAN). loop() wiederholt sich endlos (messen, senden).' },
    { id: 'k9', front: 'Inbetriebnahmeprotokoll', back: 'Dokument, das bei der Übergabe die Funktionstüchtigkeit nachweist.' },
    { id: 'k10', front: 'Lessons Learned', back: 'Projektrückblick: positive und negative Erfahrungen sammeln, analysieren, dokumentieren und weitergeben.' },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'zuordnung',
        prompt: 'Ordne die Anforderung ihrer Kategorie zu.',
        pairs: [
          { left: 'Weniger Krankheitstage im Büro', right: 'Geschäftsanforderung' },
          { left: 'Akku hält mindestens eine Woche', right: 'Lösungsanforderung' },
          { left: 'Schulung der Hausmeister vor dem Start', right: 'Übergangsanforderung' },
        ],
      },
      {
        id: 'q2',
        type: 'single',
        prompt: 'In welchem Teil eines Arduino-Sketches legst du mit pinMode fest, ob ein Pin Ein- oder Ausgang ist?',
        options: ['Im globalen Bereich', 'In setup()', 'In loop()', 'In einer Bibliothek'],
        answer: 1,
      },
      {
        id: 'q3',
        type: 'reihenfolge',
        prompt: 'Bringe die Stufen eines Hardware-Prototyps in die richtige Reihenfolge.',
        items: ['Versuchsaufbau auf dem Breadboard', 'Anschauungsmodell (Attrappe)', 'Funktionsmuster im Design', 'Nullserie'],
      },
      {
        id: 'q4',
        type: 'multi',
        prompt: 'Was gehört zur Inbetriebnahme eines CPS?',
        options: ['Funktionstest', 'Vergleich mit einem Referenzmessgerät', 'Inbetriebnahmeprotokoll', 'Lastenheft schreiben'],
        answer: [0, 1, 2],
        explanation: 'Das Lastenheft entsteht ganz am Anfang des Projekts.',
      },
      {
        id: 'q5',
        type: 'wahr-falsch',
        prompt: '„Das System soll schnell reagieren“ ist eine gut prüfbare Anforderung.',
        answer: false,
        explanation: 'Sie ist nicht eindeutig. Besser: „Das System meldet einen Grenzwert innerhalb von 5 Sekunden.“',
      },
      {
        id: 'q6',
        type: 'freitext',
        prompt: 'Beschreiben Sie Ziel und zwei typische Leitfragen einer Lessons-Learned-Sitzung.',
        modelAnswer:
          'Ziel ist, aus dem Projekt zu lernen: Fehler künftig vermeiden und Bewährtes beibehalten. Leitfragen: Was ist gut gelaufen? Was ist schlecht gelaufen? Was würden wir anders machen? Die Ergebnisse werden dokumentiert.',
        keywords: ['gut', 'schlecht', 'dokumentiert'],
      },
    ],
  },
};
