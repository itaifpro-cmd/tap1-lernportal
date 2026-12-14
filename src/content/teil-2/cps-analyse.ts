// ENTWURF – nach dem Fachbuch LF 6–9 (Kap. 2.3 und 2.3.1) in eigenen Worten erstellt, fachlich noch ungeprüft.
import type { Subtopic } from '../types';
import { buchLink } from '../buch';

export const cpsAnalyse: Subtopic = {
  id: 'cps-analyse',
  title: 'CPS analysieren: Flüsse, Edge & Cloud',
  summary:
    'Wie man einen Einsatzort für ein CPS untersucht, Gefahren im Serverraum erkennt, Energie-, Material- und Informationsflüsse beschreibt und Aufgaben auf Gerät, Edge und Cloud verteilt.',
  status: 'entwurf',
  relevance: 'mittel',
  goals: [
    'Du kannst Gefahren für einen Serverraum nennen und passende Sensoren zuordnen.',
    'Du kannst ein System über seine Energie-, Material- und Informationsflüsse beschreiben.',
    'Du kannst ein mechatronisches System von einem CPS abgrenzen.',
    'Du kannst Aufgaben sinnvoll auf CPS, Edge und Cloud verteilen.',
  ],
  sources: ['Fachbuch IT-Berufe LF 6–9, Kap. 2.3 Analyse und 2.3.1 Systembetrachtung (S. 114–119)'],
  media: [buchLink(114, 'Buch: Kap. 2.3 Analyse (S. 114–119)')],
  lesson: {
    slides: [
      {
        kicker: 'Ist-Aufnahme',
        title: 'Was kann im Serverraum schiefgehen?',
        blocks: [
          {
            type: 'text',
            text: 'Bevor man ein CPS plant, schaut man sich den Einsatzort genau an. Ein gutes Beispiel ist der Serverraum: Hier können Umwelteinflüsse in kurzer Zeit großen Schaden anrichten.',
          },
          {
            type: 'tabelle',
            head: ['Gefahr', 'Folge', 'Gegenmaßnahme / Sensor'],
            rows: [
              ['Temperatur zu hoch', 'Server drosseln oder schalten ab, Hardware altert schneller', 'Temperatursensoren im Rack, Klimaüberwachung'],
              ['Luftfeuchte zu hoch', 'Kondenswasser, Korrosion', 'Feuchtesensor'],
              ['Luftfeuchte zu niedrig', 'elektrostatische Entladung (ESD)', 'Feuchtesensor'],
              ['Wasser (Leck, Klimaanlage)', 'Kurzschluss', 'Wassersensor im Doppelboden'],
              ['Brand', 'Totalausfall', 'Rauchmelder, Löschanlage, Notfallplan (Disaster Recovery)'],
              ['Stromausfall', 'Datenverlust, Ausfall', 'USV, Power-Monitoring, PDUs'],
              ['Einbruch, Sabotage', 'Diebstahl, Manipulation', 'Zutrittskontrolle, Türsensor, Video'],
            ],
          },
          {
            type: 'hinweis',
            tone: 'tipp',
            text: 'Die Werte laufen in einem **Dashboard** zusammen. Bei Grenzwertverletzungen geht ein Alarm aufs Handy. Bestehende Räume werden oft **nachgerüstet** (Retrofit).',
          },
        ],
      },
      {
        kicker: 'Systembetrachtung',
        title: 'Drei Flüsse: Energie, Material, Information',
        blocks: [
          {
            type: 'text',
            text: 'Man betrachtet ein System als Kasten mit Eingängen und Ausgängen. Daraus ergibt sich, welche Schnittstellen für Kommunikation und Energie nötig sind.',
          },
          {
            type: 'tabelle',
            head: ['Fluss', 'Beispiel CO₂-Ampel: Eingang', 'Ausgang'],
            rows: [
              ['Energie', 'Strom aus Akku oder Netzteil', 'Abwärme'],
              ['Material (Stoff)', 'Raumluft strömt in den Sensor', 'Luft strömt wieder hinaus'],
              ['Information', 'CO₂-Gehalt der Luft', 'Messwert in ppm per WLAN, Ampelfarbe'],
            ],
          },
        ],
      },
      {
        kicker: 'Abgrenzung',
        title: 'Mechatronik plus Vernetzung = CPS',
        blocks: [
          {
            type: 'vergleich',
            left: {
              title: 'Mechatronisches System',
              points: ['Sensor, Informationsverarbeitung, Aktor, Mechanik, Energieversorgung', 'In sich abgeschlossen', 'Beispiel: klassische Waschmaschine'],
            },
            right: {
              title: 'Cyber-physisches System',
              points: [
                'Alles vom mechatronischen System …',
                '… plus Kommunikation mit anderen Maschinen, Steuerungen und Menschen (über HMI)',
                'Kann Wissen aus Cloud oder Edge nutzen, z. B. KI-Modelle',
              ],
            },
          },
          {
            type: 'definition',
            term: 'HMI',
            text: 'Human Machine Interface: die Bedienoberfläche zwischen Mensch und Maschine, z. B. ein Touch-Panel an der Anlage oder ein Web-Dashboard.',
          },
        ],
      },
      {
        kicker: 'Architektur',
        title: 'Gerät, Edge oder Cloud?',
        blocks: [
          {
            type: 'tabelle',
            head: ['Ebene', 'Verbindung', 'Typische Aufgaben'],
            rows: [
              ['CPS (Gerät)', '–', 'Messen, Steuern, schnelle lokale Reaktion'],
              ['Edge (IoT-Gateway, lokaler Server)', 'LAN/WLAN', 'Echtzeit, Vorverarbeitung, Filtern, einfache Auswertung, Visualisierung, M2M'],
              ['Cloud', 'Internet', 'Big Data, langfristige Speicherung (Data Warehouse), Business Intelligence, KI-Training'],
            ],
          },
          {
            type: 'merke',
            text: '**Edge** heißt: Daten nah an der Quelle verarbeiten. Das spart Bandbreite, senkt die Latenz und funktioniert auch, wenn das Internet ausfällt.',
          },
          {
            type: 'aufdecken',
            prompt: 'Eine Maschine muss bei Überhitzung innerhalb von Millisekunden abschalten. Wo gehört diese Logik hin?',
            answer: 'Direkt ins Gerät bzw. an die Edge. Der Umweg über die Cloud wäre zu langsam und hängt am Internet.',
          },
          {
            type: 'aufdecken',
            prompt: 'Die Vibrationsdaten aller Maschinen eines Konzerns sollen über Jahre ausgewertet werden, um Ausfälle vorherzusagen.',
            answer: 'In der Cloud: große Datenmengen, Langzeitspeicherung und rechenintensive Analysen (Predictive Maintenance).',
          },
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'single',
              prompt: 'Welcher Vorteil spricht für Edge-Computing?',
              options: ['Unbegrenzter Speicher', 'Geringe Latenz und weniger Datenverkehr ins Internet', 'Keine Hardware vor Ort nötig', 'Automatisch sicher'],
              answer: 1,
            },
          },
        ],
      },
    ],
  },
  cards: [
    { id: 'k1', front: 'Warum ist zu trockene Luft im Serverraum gefährlich?', back: 'Elektrostatische Entladung (ESD) kann Bauteile beschädigen.' },
    { id: 'k2', front: 'Wo sitzt der Wassersensor im Serverraum?', back: 'Im Doppelboden, wo sich Wasser zuerst sammelt.' },
    { id: 'k3', front: 'Drei Flüsse der Systembetrachtung', back: 'Energiefluss, Material-(Stoff-)fluss, Informationsfluss.' },
    { id: 'k4', front: 'Mechatronisches System vs. CPS', back: 'CPS = mechatronisches System (Sensor, Verarbeitung, Aktor, Mechanik, Energie) plus Vernetzung und Kommunikation.' },
    { id: 'k5', front: 'Was ist ein HMI?', back: 'Human Machine Interface – Bedienoberfläche zwischen Mensch und Maschine.' },
    { id: 'k6', front: 'Edge-Computing', back: 'Verarbeitung nah an der Datenquelle (Gateway, lokaler Server): geringe Latenz, weniger Bandbreite, läuft auch ohne Internet.' },
    { id: 'k7', front: 'Typische Cloud-Aufgaben im IoT', back: 'Big Data Analytics, Langzeitspeicherung, Business Intelligence, KI-Training.' },
    { id: 'k8', front: 'Retrofit', back: 'Bestehende Räume oder Maschinen nachträglich mit Sensorik und Vernetzung ausstatten.' },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'zuordnung',
        prompt: 'Ordne die Gefahr im Serverraum der passenden Maßnahme zu.',
        pairs: [
          { left: 'Stromausfall', right: 'USV' },
          { left: 'Wasserleck', right: 'Wassersensor im Doppelboden' },
          { left: 'Einbruch', right: 'Zutrittskontrolle mit Türsensor' },
          { left: 'Brand', right: 'Rauchmelder' },
        ],
      },
      {
        id: 'q2',
        type: 'zuordnung',
        prompt: 'Ordne die Aufgabe der passenden Ebene zu.',
        pairs: [
          { left: 'Not-Aus in Millisekunden', right: 'Gerät' },
          { left: 'Werte filtern und lokal visualisieren', right: 'Edge' },
          { left: 'Jahresauswertung aller Standorte', right: 'Cloud' },
        ],
      },
      {
        id: 'q3',
        type: 'single',
        prompt: 'Was unterscheidet ein CPS von einem rein mechatronischen System?',
        options: ['Es hat Sensoren', 'Es hat einen Aktor', 'Es ist vernetzt und kommuniziert mit anderen Systemen', 'Es braucht Energie'],
        answer: 2,
      },
      {
        id: 'q4',
        type: 'wahr-falsch',
        prompt: 'Bei einer CO₂-Ampel gehört der Messwert, der per WLAN verschickt wird, zum Informationsfluss.',
        answer: true,
      },
      {
        id: 'q5',
        type: 'multi',
        prompt: 'Welche Vorteile hat Edge-Computing gegenüber reiner Cloud-Verarbeitung?',
        options: ['Geringere Latenz', 'Weniger Datenverkehr ins Internet', 'Funktioniert auch bei Internetausfall', 'Unbegrenzte Rechenleistung'],
        answer: [0, 1, 2],
      },
      {
        id: 'q6',
        type: 'freitext',
        prompt: 'Nennen Sie drei Umweltgefahren für einen Serverraum und je einen geeigneten Sensor.',
        modelAnswer:
          'Zu hohe Temperatur – Temperatursensor im Rack. Zu hohe oder zu niedrige Luftfeuchte – Feuchtesensor. Wasserleck – Wassersensor im Doppelboden. Brand – Rauchmelder.',
        keywords: ['Temperatur', 'Feuchte', 'Wasser'],
      },
    ],
  },
};
