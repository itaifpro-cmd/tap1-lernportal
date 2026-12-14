// ENTWURF – nach dem Fachbuch LF 6–9 (Kap. 2.2.1) und dem Unterricht LF7 in eigenen Worten erstellt, fachlich noch ungeprüft.
import type { Subtopic } from '../types';
import { buchLink } from '../buch';

export const iotFunk: Subtopic = {
  id: 'iot-funk',
  title: 'Funktechniken & Protokolle im IoT',
  summary:
    'Nach welchen Kriterien man ein IoT-Netz auswählt, wie sich die Protokolle ins OSI-Modell einordnen und was WLAN, Bluetooth LE, ZigBee, RFID/NFC, Mobilfunk und LPWAN können.',
  status: 'entwurf',
  relevance: 'hoch',
  goals: [
    'Du kannst Kriterien für die Wahl einer Funktechnik nennen: Datenrate, Reichweite, Energiebedarf und Latenz.',
    'Du kannst IoT-Protokolle wie MQTT, TCP/UDP, IPv6/6LoWPAN und die Funktechniken den OSI-Schichten zuordnen.',
    'Du kannst WLAN, Bluetooth/BLE, ZigBee, Z-Wave, RFID, NFC, Mobilfunk/5G und LPWAN (LoRaWAN, NB-IoT, Sigfox) vergleichen.',
    'Du kannst für ein Szenario eine passende Funktechnik auswählen und begründen.',
  ],
  sources: [
    'Fachbuch IT-Berufe LF 6–9, Kap. 2.2.1 Netzwerke und Protokolle (S. 102–106)',
    'Unterricht LF7, Vortrag Lernsituation 2',
  ],
  media: [buchLink(102, 'Buch: Kap. 2.2.1 Netze & Protokolle (S. 102–106)')],
  lesson: {
    slides: [
      {
        kicker: 'Auswahl',
        title: 'Nicht jedes Funknetz passt zu jedem Sensor',
        blocks: [
          {
            type: 'text',
            text: 'Ein Bodenfeuchtesensor auf einem Acker, ein Fitnessarmband und eine Überwachungskamera haben völlig unterschiedliche Ansprüche. Deshalb gibt es so viele Funktechniken.',
          },
          {
            type: 'liste',
            items: [
              '**Datenmenge und Datenrate**: ein paar Bytes pro Stunde oder ein Videostream?',
              '**Reichweite**: Zentimeter, ein Raum, ein Gebäude oder Kilometer?',
              '**Energiebedarf**: Steckdose oder Batterie für mehrere Jahre?',
              '**Latenz**: Muss die Nachricht in Millisekunden ankommen?',
              'außerdem: Kosten, Netzabdeckung, Sicherheit, Anzahl der Geräte',
            ],
          },
          {
            type: 'merke',
            text: 'Faustregel: **Hohe Reichweite, wenig Energie und hohe Datenrate gibt es nicht gleichzeitig.** Man muss sich für zwei davon entscheiden.',
          },
        ],
      },
      {
        kicker: 'Einordnung',
        title: 'IoT-Protokolle im OSI-Modell',
        blocks: [
          {
            type: 'tabelle',
            head: ['OSI-Schicht', 'Beispiele im IoT'],
            rows: [
              ['5–7 Anwendung', 'MQTT, OPC UA, HTTP, CoAP'],
              ['4 Transport', 'TCP, UDP'],
              ['3 Vermittlung', 'IPv4, IPv6, 6LoWPAN (IPv6 für sparsame Funknetze)'],
              ['1–2 Bitübertragung und Sicherung', 'WLAN, Bluetooth/BLE, ZigBee, Z-Wave, RFID, NFC, Mobilfunk, LPWAN'],
            ],
          },
          {
            type: 'hinweis',
            tone: 'pruefung',
            text: 'Beliebte Falle: **MQTT ist ein Anwendungsprotokoll**, kein Transportprotokoll. Es nutzt TCP als Transport.',
          },
        ],
      },
      {
        kicker: 'Nahbereich',
        title: 'Kurze Strecken: NFC, RFID, Bluetooth, ZigBee, WLAN',
        blocks: [
          {
            type: 'tabelle',
            head: ['Technik', 'Reichweite (ca.)', 'Datenrate (ca.)', 'Typischer Einsatz'],
            rows: [
              ['NFC', 'bis 10 cm', '100–420 kbit/s', 'Bezahlen mit Karte oder Handy, Zutritt; 13,56 MHz'],
              ['RFID', 'wenige cm bis über 100 m (je nach Frequenz, aktiv/passiv)', 'gering', 'Waren und Werkzeuge kennzeichnen, Lager, Logistik'],
              ['Bluetooth', '10–100 m', 'ca. 1–3 Mbit/s', 'Kopfhörer, Tastatur, Datenübertragung'],
              ['Bluetooth Low Energy (BLE)', 'ähnlich Bluetooth', 'geringer', 'Fitnessarmband, Beacons – sehr stromsparend'],
              ['ZigBee', '10–100 m', '250 kbit/s', 'Smart Home, Vermaschung (Mesh), AES-Verschlüsselung'],
              ['Z-Wave', 'ca. 30 m', '100 kbit/s', 'Hausautomation, unter 1 GHz, bis 232 Geräte'],
              ['WLAN', 'bis ca. 100 m', 'hoch (Hunderte Mbit/s)', 'Kamera, Tablet, ESP32 – aber hoher Energiebedarf'],
            ],
          },
          {
            type: 'vergleich',
            left: { title: 'Passiver RFID-Tag', points: ['Keine eigene Batterie', 'Bekommt Energie aus dem Feld des Lesegeräts', 'Billig, kurze Reichweite'] },
            right: { title: 'Aktiver RFID-Tag', points: ['Eigene Batterie', 'Sendet selbstständig', 'Teurer, große Reichweite'] },
          },
        ],
      },
      {
        kicker: 'Weitbereich',
        title: 'Lange Strecken: Mobilfunk und LPWAN',
        blocks: [
          {
            type: 'tabelle',
            head: ['Technik', 'Reichweite', 'Datenrate', 'Besonderheit'],
            rows: [
              ['Mobilfunk 4G/5G', 'flächendeckend', 'hoch (5G bis in den Gbit/s-Bereich)', 'geringe Latenz bei 5G, aber Vertrag und Energiebedarf'],
              ['LTE-M', 'Mobilfunknetz', 'ca. 1 Mbit/s', 'IoT-Variante von LTE, auch für bewegte Geräte'],
              ['NB-IoT', 'ca. 10 km', 'sehr gering', 'dringt gut in Keller und Gebäude ein, z. B. Stromzähler'],
              ['LoRaWAN', 'Stadt 2–5 km, Land bis 15 km', '0,3–50 kbit/s', 'eigene Gateways möglich, sehr sparsam'],
              ['Sigfox', 'viele km', 'winzig', 'nur kurze Nachrichten, Gerät sendet nur bei Bedarf in die Cloud'],
            ],
          },
          {
            type: 'definition',
            term: 'LPWAN',
            text: 'Low Power Wide Area Network: Funknetze mit **großer Reichweite** und **sehr geringem Energiebedarf**, dafür nur mit **kleinen Datenmengen**. Beispiele: LoRaWAN, NB-IoT, Sigfox.',
          },
        ],
      },
      {
        kicker: 'Anwenden',
        title: 'Welche Technik passt?',
        blocks: [
          {
            type: 'aufdecken',
            prompt: 'Wasserzähler im Keller eines Mehrfamilienhauses, Batterie soll zehn Jahre halten, ein Wert pro Tag.',
            answer: 'NB-IoT (oder LoRaWAN): durchdringt Wände und Keller, sehr sparsam, kleine Datenmenge.',
          },
          {
            type: 'aufdecken',
            prompt: 'Mitarbeitende öffnen die Bürotür mit ihrem Firmenausweis.',
            answer: 'RFID bzw. NFC: kurze Reichweite, passive Karte ohne Batterie.',
          },
          {
            type: 'aufdecken',
            prompt: 'Eine Kamera soll ein Livebild aus der Lagerhalle ins Firmennetz übertragen.',
            answer: 'WLAN (oder Kabel): hohe Datenrate nötig, Stromanschluss vorhanden.',
          },
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'single',
              prompt: 'Was beschreibt LPWAN am besten?',
              options: ['Hohe Datenrate, kurze Reichweite', 'Große Reichweite, wenig Energie, kleine Datenmengen', 'Nur kabelgebunden', 'Nur für Mobiltelefone'],
              answer: 1,
            },
          },
        ],
      },
    ],
  },
  cards: [
    { id: 'k1', front: 'Vier Kriterien zur Auswahl einer Funktechnik', back: 'Datenrate/Datenmenge, Reichweite, Energiebedarf, Latenz (dazu Kosten, Sicherheit, Abdeckung).' },
    { id: 'k2', front: 'OSI-Schicht von MQTT', back: 'Anwendung (Schicht 5–7). Transport erledigt TCP (Schicht 4).' },
    { id: 'k3', front: '6LoWPAN', back: 'IPv6 über stromsparende Funknetze, OSI-Schicht 3 (Vermittlung).' },
    { id: 'k4', front: 'NFC – Merkmale', back: 'Near Field Communication: 13,56 MHz, bis ca. 10 cm, z. B. kontaktlos bezahlen.' },
    { id: 'k5', front: 'Passiver vs. aktiver RFID-Tag', back: 'Passiv: ohne Batterie, Energie vom Lesegerät, kurze Reichweite. Aktiv: mit Batterie, größere Reichweite.' },
    { id: 'k6', front: 'BLE – Merkmale', back: 'Bluetooth Low Energy: sehr stromsparende Bluetooth-Variante, z. B. Fitnessarmband, Beacons.' },
    { id: 'k7', front: 'ZigBee', back: 'Smart-Home-Funk, 10–100 m, 250 kbit/s, Mesh-Netz, AES-verschlüsselt.' },
    { id: 'k8', front: 'LPWAN – Beispiele', back: 'LoRaWAN, NB-IoT, Sigfox: große Reichweite, wenig Energie, kleine Datenmengen.' },
    { id: 'k9', front: 'NB-IoT – Stärke', back: 'Gute Gebäudedurchdringung (Keller), sehr sparsam, z. B. Zähler.' },
    { id: 'k10', front: 'WLAN im IoT – Nachteil', back: 'Hoher Energiebedarf, für Batteriesensoren nur bedingt geeignet.' },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'zuordnung',
        prompt: 'Ordne die Protokolle den OSI-Schichten zu.',
        pairs: [
          { left: 'MQTT', right: 'Anwendung' },
          { left: 'TCP', right: 'Transport' },
          { left: '6LoWPAN', right: 'Vermittlung' },
          { left: 'ZigBee', right: 'Bitübertragung und Sicherung' },
        ],
      },
      {
        id: 'q2',
        type: 'single',
        prompt: 'Welche Technik nutzt man typischerweise zum kontaktlosen Bezahlen an der Kasse?',
        options: ['LoRaWAN', 'NFC', 'ZigBee', 'WLAN'],
        answer: 1,
      },
      {
        id: 'q3',
        type: 'multi',
        prompt: 'Welche Techniken zählen zu LPWAN?',
        options: ['LoRaWAN', 'NB-IoT', 'Sigfox', 'Bluetooth'],
        answer: [0, 1, 2],
      },
      {
        id: 'q4',
        type: 'wahr-falsch',
        prompt: 'Ein passiver RFID-Tag braucht eine eigene Batterie.',
        answer: false,
        explanation: 'Passive Tags bekommen ihre Energie aus dem Feld des Lesegeräts.',
      },
      {
        id: 'q5',
        type: 'single',
        prompt: 'Ein Bauer will auf 10 km² Feld Bodenfeuchtesensoren mit Batterie verteilen. Welche Technik passt am besten?',
        options: ['WLAN', 'NFC', 'LoRaWAN', 'Bluetooth'],
        answer: 2,
        explanation: 'LoRaWAN überbrückt auf dem Land viele Kilometer und ist sehr sparsam. Die Datenmenge ist klein.',
      },
      {
        id: 'q6',
        type: 'single',
        prompt: 'Welches Kriterium spricht am stärksten gegen WLAN bei einem Batteriesensor?',
        options: ['Zu geringe Datenrate', 'Hoher Energiebedarf', 'Zu große Reichweite', 'Keine IP-Adresse möglich'],
        answer: 1,
      },
      {
        id: 'q7',
        type: 'freitext',
        prompt: 'Nennen Sie drei Kriterien für die Auswahl einer Funktechnik für ein IoT-Projekt und erläutern Sie eines davon.',
        modelAnswer:
          'Kriterien: Datenrate/Datenmenge, Reichweite, Energiebedarf, Latenz, Kosten. Beispiel Energiebedarf: Ein Sensor mit Batterie soll lange laufen, deshalb braucht er eine sparsame Technik wie BLE oder LPWAN statt WLAN.',
        keywords: ['Reichweite', 'Energie', 'Datenrate'],
      },
    ],
  },
};
