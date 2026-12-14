// ENTWURF – nach dem Fachbuch LF 6–9 (Kap. 2.1.4 und 2.3) und dem Unterricht LF7 in eigenen Worten erstellt, fachlich noch ungeprüft.
import type { Subtopic } from '../types';
import { buchLink } from '../buch';

export const cpsAufbau: Subtopic = {
  id: 'cps-aufbau',
  title: 'Aufbau eines CPS: Sensoren, Regelkreis & Schnittstellen',
  summary:
    'Die Funktionen eines CPS, typische Sensoren, der Regelkreis, Einplatinencomputer gegen Mikrocontroller und die Schnittstellen GPIO, UART, I²C und SPI.',
  status: 'entwurf',
  relevance: 'hoch',
  goals: [
    'Du kannst die Funktionen eines CPS nennen und einem Bauteil zuordnen.',
    'Du kannst gängige Sensoren ihrer Messgröße zuordnen.',
    'Du kannst Steuerung und Regelung unterscheiden und die Größen eines Regelkreises benennen.',
    'Du kannst Einplatinencomputer (SBC) und Mikrocontroller (MCU) vergleichen und für einen Einsatz auswählen.',
    'Du kannst die Schnittstellen GPIO, UART, I²C und SPI unterscheiden.',
    'Du kannst das EVA-Prinzip auf ein CPS anwenden.',
  ],
  sources: [
    'Fachbuch IT-Berufe LF 6–9, Kap. 2.1.4 Aufbau von CPS (S. 94–101)',
    'Fachbuch IT-Berufe LF 6–9, Kap. 2.3 Schnittstellen und EVA (S. 120–122)',
    'Unterricht LF7, Vortrag Lernsituation 1 (SBC vs. MCU)',
  ],
  media: [buchLink(94, 'Buch: Aufbau von CPS (S. 94–101)'), buchLink(120, 'Buch: EVA & Schnittstellen (S. 120–122)')],
  lesson: {
    slides: [
      {
        kicker: 'Überblick',
        title: 'Was ein CPS alles können muss',
        blocks: [
          {
            type: 'tabelle',
            head: ['Funktion', 'Bedeutung', 'Bauteil im Beispiel „Raumklima-Sensor“'],
            rows: [
              ['Erfassen', 'Messwerte aus der Umgebung aufnehmen', 'Temperatur- und CO₂-Sensor'],
              ['Verarbeiten', 'Messwerte auswerten, entscheiden', 'Mikrocontroller mit Programm'],
              ['Wirken', 'Physisch eingreifen', 'Relais schaltet den Lüfter'],
              ['Steuern/Regeln', 'Soll und Ist vergleichen und nachführen', 'Programm hält 21 °C'],
              ['Kommunizieren', 'Daten mit anderen Systemen austauschen', 'WLAN, MQTT'],
              ['Integrieren', 'In bestehende Systeme und Gehäuse einbauen', 'Gehäuse, Stromversorgung'],
              ['Anpassen', 'Verhalten ändern, dazulernen', 'Update, neue Grenzwerte'],
            ],
          },
          {
            type: 'merke',
            text: 'Kern jedes CPS: **Erfassen – Verarbeiten – Wirken** und dazu **Vernetzen**.',
          },
        ],
      },
      {
        kicker: 'Erfassen',
        title: 'Typische Sensoren im Unterricht und im Projekt',
        blocks: [
          {
            type: 'tabelle',
            head: ['Sensor', 'misst', 'Hinweis'],
            rows: [
              ['DHT22', 'Temperatur und Luftfeuchtigkeit', 'digital über eine Datenleitung'],
              ['DS18B20', 'Temperatur', '1-Wire-Bus, auch wasserdicht erhältlich'],
              ['HC-SR04', 'Abstand per Ultraschall', 'misst die Laufzeit des Echos'],
              ['HC-SR501', 'Bewegung (Infrarot, PIR)', 'für Bewegungsmelder'],
              ['MQ-2', 'Gas und Rauch', 'analoger Ausgang'],
              ['LDR (Fotowiderstand)', 'Helligkeit', 'Widerstand sinkt bei Licht'],
              ['MH-Z19B', 'CO₂-Konzentration', 'NDIR-Verfahren (Infrarot), Ausgabe über UART'],
            ],
          },
          {
            type: 'hinweis',
            tone: 'tipp',
            text: 'In Prüfungsaufgaben reicht meist: Messgröße, analog oder digital, und welche Schnittstelle der Sensor nutzt.',
          },
        ],
      },
      {
        kicker: 'Verarbeiten',
        title: 'Steuern oder regeln?',
        blocks: [
          {
            type: 'vergleich',
            left: {
              title: 'Steuerung',
              subtitle: 'offene Wirkungskette',
              points: ['Gibt einen Befehl aus, ohne das Ergebnis zu prüfen', 'Beispiel: Zeitschaltuhr schaltet das Licht um 18 Uhr ein'],
            },
            right: {
              title: 'Regelung',
              subtitle: 'geschlossener Kreis',
              points: ['Misst das Ergebnis und korrigiert laufend', 'Beispiel: Heizung misst die Raumtemperatur und regelt nach'],
            },
          },
          {
            type: 'tabelle',
            head: ['Größe im Regelkreis', 'Bedeutung', 'Beispiel Heizung'],
            rows: [
              ['Führungsgröße (Sollwert)', 'Was erreicht werden soll', '21 °C'],
              ['Regelgröße (Istwert)', 'Was der Sensor gerade misst', '19,5 °C'],
              ['Regelabweichung', 'Unterschied Soll – Ist, gebildet im Vergleicher', '1,5 K zu kalt'],
              ['Stellgröße', 'Befehl des Reglers an den Aktor', 'Ventil 60 % öffnen'],
              ['Stellglied (Aktor)', 'Setzt die Stellgröße um', 'Heizungsventil'],
              ['Störgröße', 'Einfluss von außen', 'Fenster wird geöffnet'],
            ],
          },
        ],
      },
      {
        kicker: 'Hardware',
        title: 'Einplatinencomputer oder Mikrocontroller?',
        blocks: [
          {
            type: 'vergleich',
            left: {
              title: 'SBC – Single Board Computer',
              subtitle: 'z. B. Raspberry Pi',
              points: [
                'Vollwertiger kleiner Computer mit Betriebssystem (Linux)',
                'Viel Rechenleistung und Speicher, HDMI, USB, Netzwerk',
                'Höherer Stromverbrauch, braucht Bootzeit',
                'Gut für Broker, Datenbank, Dashboard, Bildverarbeitung',
              ],
            },
            right: {
              title: 'MCU – Mikrocontroller',
              subtitle: 'z. B. Arduino, ESP8266, ESP32',
              points: [
                'Ein Chip mit CPU, kleinem Speicher und Ein-/Ausgängen, kein Betriebssystem',
                'Führt genau ein Programm aus, startet sofort',
                'Sehr sparsam, auch mit Batterie lange lauffähig',
                'Gut für Sensorknoten und Echtzeit-Aufgaben; ESP-Modelle haben WLAN (ESP32 auch Bluetooth)',
              ],
            },
          },
          {
            type: 'beispiel',
            title: 'Typische Aufteilung im Projekt',
            text: 'Mehrere ESP32 messen in verschiedenen Räumen und senden ihre Werte. Ein Raspberry Pi sammelt alles ein, speichert es und zeigt ein Dashboard an.',
          },
        ],
      },
      {
        kicker: 'Denkmodell',
        title: 'Das EVA-Prinzip im CPS',
        blocks: [
          {
            type: 'schritte',
            steps: [
              { title: 'Eingabe', text: 'Sensoren erfassen Messwerte, Taster und Schalter liefern Signale.', result: 'z. B. CO₂ = 1 250 ppm' },
              { title: 'Verarbeitung', text: 'Der Mikrocontroller vergleicht mit Grenzwerten und entscheidet.', result: 'über 1 000 ppm → lüften' },
              { title: 'Ausgabe', text: 'Aktoren handeln, Daten werden angezeigt oder gesendet.', result: 'Ampel-LED gelb, Fenstermotor öffnet, Wert per MQTT' },
            ],
          },
          {
            type: 'tabelle',
            head: ['CO₂-Gehalt', 'Raumluftqualität'],
            rows: [
              ['unter 800 ppm', 'hoch (IDA 1)'],
              ['800 – 1 000 ppm', 'mittel (IDA 2)'],
              ['1 000 – 1 400 ppm', 'mäßig (IDA 3)'],
              ['über 1 400 ppm', 'niedrig (IDA 4) – dringend lüften'],
            ],
            caption: 'Raumluftklassen nach CO₂-Gehalt, typisches Beispiel für eine CPS-Ampel',
          },
        ],
      },
      {
        kicker: 'Verbinden',
        title: 'Schnittstellen zwischen Sensor und Controller',
        blocks: [
          {
            type: 'definition',
            term: 'GPIO',
            text: 'General Purpose Input/Output: frei programmierbare Pins, die man als Eingang (Taster lesen) oder Ausgang (LED schalten) nutzt.',
          },
          {
            type: 'tabelle',
            head: ['', 'UART', 'I²C', 'SPI'],
            rows: [
              ['Leitungen', 'TX, RX (über Kreuz verbunden)', 'SDA (Daten), SCL (Takt)', 'SCLK, MOSI, MISO, CS'],
              ['Takt', 'asynchron (kein Taktsignal, gleiche Baudrate nötig)', 'synchron', 'synchron'],
              ['Teilnehmer', 'genau zwei Geräte', 'Bus mit 7-Bit-Adressen (bis 112 nutzbare Geräte), mehrere Master möglich', 'ein Master, je Slave eine eigene CS-Leitung'],
              ['Tempo', 'gering bis mittel', '100 kbit/s bis 3,4 Mbit/s', 'schnell, bis etwa 20 Mbit/s, Vollduplex'],
              ['Rahmen', 'Start- und Stoppbit je Byte', 'Adresse + Daten + Bestätigung', 'kein Protokoll-Overhead'],
            ],
          },
          {
            type: 'hinweis',
            tone: 'pruefung',
            text: 'Bei UART wird **TX des einen Geräts mit RX des anderen** verbunden. Beide müssen dieselbe Baudrate eingestellt haben.',
          },
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'single',
              prompt: 'Du willst fünf Sensoren mit nur zwei Datenleitungen an einen ESP32 hängen. Welche Schnittstelle passt?',
              options: ['UART', 'I²C', 'SPI', 'GPIO einzeln'],
              answer: 1,
              explanation: 'I²C ist ein Bus mit zwei Leitungen (SDA, SCL). Jeder Sensor hat eine eigene Adresse.',
            },
          },
        ],
      },
    ],
  },
  cards: [
    { id: 'k1', front: 'Drei Kernfunktionen eines CPS', back: 'Erfassen (Sensor) – Verarbeiten (Controller) – Wirken (Aktor), dazu Vernetzen.' },
    { id: 'k2', front: 'Steuerung vs. Regelung', back: 'Steuerung: offene Kette ohne Rückmeldung. Regelung: geschlossener Kreis, Istwert wird gemessen und an den Sollwert angeglichen.' },
    { id: 'k3', front: 'Führungsgröße, Regelgröße, Stellgröße', back: 'Führungsgröße = Sollwert. Regelgröße = gemessener Istwert. Stellgröße = Befehl des Reglers an den Aktor.' },
    { id: 'k4', front: 'SBC – Eigenschaften', back: 'Kleiner Computer mit Betriebssystem (z. B. Raspberry Pi): viel Leistung, mehr Strom, Bootzeit. Für Broker, Datenbank, Dashboard.' },
    { id: 'k5', front: 'MCU – Eigenschaften', back: 'Mikrocontroller ohne Betriebssystem (Arduino, ESP32): ein Programm, startet sofort, sehr sparsam. Für Sensorknoten.' },
    { id: 'k6', front: 'DHT22', back: 'Sensor für Temperatur und Luftfeuchtigkeit, digital.' },
    { id: 'k7', front: 'HC-SR04', back: 'Ultraschall-Abstandssensor (Laufzeit des Echos).' },
    { id: 'k8', front: 'Was ist GPIO?', back: 'General Purpose Input/Output – frei programmierbare Ein-/Ausgangspins.' },
    { id: 'k9', front: 'UART – Merkmale', back: 'Asynchron, TX↔RX über Kreuz, gleiche Baudrate, Start-/Stoppbits, Punkt-zu-Punkt.' },
    { id: 'k10', front: 'I²C – Merkmale', back: 'Synchroner Bus mit SDA und SCL, 7-Bit-Adressen, mehrere Teilnehmer, 100 kbit/s bis 3,4 Mbit/s.' },
    { id: 'k11', front: 'SPI – Merkmale', back: 'Synchron, SCLK/MOSI/MISO/CS, ein Master, pro Slave eine CS-Leitung, schnell und vollduplex.' },
    { id: 'k12', front: 'CO₂-Grenze für „lüften“', back: 'Ab etwa 1 000 ppm ist die Luftqualität nur noch mäßig, über 1 400 ppm niedrig.' },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'zuordnung',
        prompt: 'Ordne den Sensor seiner Messgröße zu.',
        pairs: [
          { left: 'DHT22', right: 'Temperatur und Luftfeuchtigkeit' },
          { left: 'HC-SR04', right: 'Abstand' },
          { left: 'HC-SR501', right: 'Bewegung' },
          { left: 'MH-Z19B', right: 'CO₂-Konzentration' },
        ],
      },
      {
        id: 'q2',
        type: 'single',
        prompt: 'Im Regelkreis einer Heizung: Wie heißt der Wert, den der Temperatursensor gerade misst?',
        options: ['Führungsgröße', 'Regelgröße (Istwert)', 'Stellgröße', 'Störgröße'],
        answer: 1,
      },
      {
        id: 'q3',
        type: 'wahr-falsch',
        prompt: 'Ein Mikrocontroller wie der ESP32 braucht ein Betriebssystem wie Linux, um ein Programm auszuführen.',
        answer: false,
        explanation: 'Mikrocontroller führen ihr Programm direkt ohne Betriebssystem aus. Das ist der Unterschied zum Einplatinencomputer.',
      },
      {
        id: 'q4',
        type: 'single',
        prompt: 'Ein batteriebetriebener Sensor soll jahrelang im Lager hängen und alle 10 Minuten einen Wert senden. Was nimmst du?',
        options: ['Raspberry Pi', 'Mikrocontroller', 'Industrie-PC', 'Server'],
        answer: 1,
        explanation: 'Ein Mikrocontroller ist sehr sparsam und kann zwischen den Messungen schlafen.',
      },
      {
        id: 'q5',
        type: 'multi',
        prompt: 'Welche Aussagen zu SPI stimmen?',
        options: ['Es gibt nur einen Master', 'Jeder Slave braucht eine eigene CS-Leitung', 'Die Übertragung ist asynchron', 'Es kann gleichzeitig senden und empfangen'],
        answer: [0, 1, 3],
        explanation: 'SPI ist synchron (eigene Taktleitung SCLK). Asynchron ist UART.',
      },
      {
        id: 'q6',
        type: 'reihenfolge',
        prompt: 'Bringe die Schritte nach dem EVA-Prinzip in die richtige Reihenfolge.',
        items: ['Sensor misst 1 250 ppm CO₂', 'Controller vergleicht mit dem Grenzwert 1 000 ppm', 'Fenstermotor öffnet das Fenster'],
      },
      {
        id: 'q7',
        type: 'freitext',
        prompt: 'Erklären Sie den Unterschied zwischen einer Steuerung und einer Regelung an einem Beispiel.',
        modelAnswer:
          'Eine Steuerung gibt einen Befehl ohne Rückmeldung aus (offene Wirkungskette), z. B. eine Zeitschaltuhr. Eine Regelung misst den Istwert laufend, vergleicht ihn mit dem Sollwert und korrigiert (geschlossener Kreis), z. B. eine Heizung mit Thermostat.',
        keywords: ['Rückmeldung', 'Istwert', 'Sollwert'],
      },
    ],
  },
};
