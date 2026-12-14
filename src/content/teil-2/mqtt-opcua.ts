// ENTWURF – nach dem Fachbuch LF 6–9 (Kap. 2.2.2, 2.2.3 und 2.5.3) und dem Unterricht LF7 in eigenen Worten erstellt, fachlich noch ungeprüft.
import type { Subtopic } from '../types';
import { buchLink } from '../buch';

export const mqttOpcua: Subtopic = {
  id: 'mqtt-opcua',
  title: 'MQTT, OPC UA & Node-RED',
  summary:
    'Wie MQTT mit Broker, Topics, Wildcards und QoS funktioniert, wann man stattdessen OPC UA nimmt und wie Mosquitto und Node-RED im Projekt zusammenspielen.',
  status: 'entwurf',
  relevance: 'hoch',
  goals: [
    'Du kannst das Publish/Subscribe-Prinzip mit Broker erklären.',
    'Du kannst Topics richtig aufbauen und die Wildcards + und # anwenden.',
    'Du kannst die QoS-Stufen 0, 1 und 2 unterscheiden.',
    'Du kannst Retained Message, Last Will und Keep Alive erklären.',
    'Du kannst MQTT und OPC UA vergleichen.',
    'Du kannst den Weg eines Messwerts vom ESP32 über Mosquitto bis ins Node-RED-Dashboard beschreiben.',
  ],
  sources: [
    'Fachbuch IT-Berufe LF 6–9, Kap. 2.2.2 MQTT und 2.2.3 OPC UA (S. 106–113)',
    'Fachbuch IT-Berufe LF 6–9, Kap. 2.5.3 Broker und Node-RED (S. 138–139)',
  ],
  media: [buchLink(106, 'Buch: MQTT (S. 106–111)'), buchLink(112, 'Buch: OPC UA (S. 112–113)'), buchLink(138, 'Buch: Broker & Node-RED (S. 138–139)')],
  lesson: {
    slides: [
      {
        kicker: 'Prinzip',
        title: 'Publish/Subscribe: Der Broker verteilt',
        blocks: [
          {
            type: 'text',
            text: '**MQTT** (Message Queuing Telemetry Transport) ist ein schlankes Anwendungsprotokoll für Maschinen-Nachrichten. Es wurde 1999 für die Überwachung von Öl-Pipelines entwickelt und ist seit 2014 ein offener OASIS-Standard. Die aktuelle Version ist MQTT 5.',
          },
          {
            type: 'schritte',
            steps: [
              { title: 'Abonnieren', text: 'Das Dashboard meldet beim Broker: „Ich will alles zu büro/co2.“' },
              { title: 'Veröffentlichen', text: 'Der Sensor schickt seinen Messwert mit dem Topic büro/co2 an den Broker.' },
              { title: 'Verteilen', text: 'Der Broker leitet die Nachricht an alle Abonnenten dieses Topics weiter.' },
            ],
          },
          {
            type: 'liste',
            style: 'haken',
            items: [
              'Sender und Empfänger kennen sich nicht. Sie sind über den Broker **entkoppelt**.',
              '**Ereignisgesteuert**: Es wird nur gesendet, wenn es etwas Neues gibt. Kein ständiges Nachfragen (Polling) wie bei HTTP.',
              'Kleine binäre Header, dadurch wenig Datenverkehr und wenig Energie.',
              'Inhalt beliebig: Text, JSON oder Binärdaten.',
            ],
          },
          {
            type: 'hinweis',
            tone: 'achtung',
            text: 'MQTT selbst bringt kaum Sicherheit mit. Absichern musst du es selbst: **TLS** für die Verschlüsselung, Benutzername/Passwort oder Zertifikate und **ACLs**, die regeln, wer welches Topic lesen oder schreiben darf.',
          },
        ],
      },
      {
        kicker: 'Adressen',
        title: 'Topics und Wildcards',
        blocks: [
          {
            type: 'text',
            text: 'Ein Topic ist eine Adresse aus Ebenen, getrennt durch `/`, zum Beispiel `gebaeude1/etage2/raum5/temperatur`.',
          },
          {
            type: 'liste',
            items: [
              'Groß- und Kleinschreibung zählt: `Raum5` ist nicht `raum5`.',
              'Nicht mit `/` beginnen, keine Leerzeichen, keine Umlaute oder Sonderzeichen.',
              'Topics mit `$` am Anfang sind für den Broker selbst reserviert (z. B. `$SYS`).',
              'Kurz und sprechend halten.',
            ],
          },
          {
            type: 'tabelle',
            head: ['Abo', 'passt auf', 'passt nicht auf'],
            rows: [
              ['haus/+/temp (+ = genau eine Ebene)', 'haus/kueche/temp', 'haus/temp, haus/og/bad/temp'],
              ['haus/# (# = beliebig viele Ebenen, nur am Ende)', 'haus/temp, haus/og/bad/co2', 'garage/temp'],
            ],
          },
          {
            type: 'merke',
            text: 'Wildcards gibt es **nur beim Abonnieren**. Wer veröffentlicht, nennt immer das vollständige Topic. `#` allein abonniert alles.',
          },
        ],
      },
      {
        kicker: 'Zuverlässigkeit',
        title: 'Quality of Service: 0, 1, 2',
        blocks: [
          {
            type: 'tabelle',
            head: ['QoS', 'Name', 'Ablauf', 'Wann sinnvoll?'],
            rows: [
              ['0', 'höchstens einmal (at most once)', 'senden und vergessen, keine Bestätigung', 'Temperatur jede Minute – ein fehlender Wert ist egal'],
              ['1', 'mindestens einmal (at least once)', 'Empfänger bestätigt mit PUBACK, sonst wird erneut gesendet; Duplikate möglich', 'Alarmmeldung, die sicher ankommen muss und doppelt nicht schadet'],
              ['2', 'genau einmal (exactly once)', 'vierfacher Handschlag: PUBLISH, PUBREC, PUBREL, PUBCOMP', 'Bestellung oder Zählimpuls, der nicht doppelt zählen darf'],
            ],
          },
          {
            type: 'hinweis',
            tone: 'pruefung',
            text: 'Je höher die QoS, desto sicherer, aber auch langsamer und mit mehr Datenverkehr.',
          },
        ],
      },
      {
        kicker: 'Extras',
        title: 'Retained, Last Will, Keep Alive',
        blocks: [
          {
            type: 'tabelle',
            head: ['Funktion', 'Was passiert?'],
            rows: [
              ['Retained Message', 'Der Broker merkt sich die letzte Nachricht eines Topics. Wer neu abonniert, bekommt sofort den letzten Wert.'],
              ['Last Will and Testament (LWT)', 'Der Client hinterlegt beim Verbinden eine Nachricht. Bricht die Verbindung unerwartet ab, verschickt der Broker sie, z. B. „sensor3 offline“.'],
              ['Keep Alive', 'Client und Broker prüfen mit PINGREQ und PINGRESP, ob die Verbindung noch steht.'],
              ['Persistent Session', 'Der Broker merkt sich Abos und verpasste Nachrichten anhand der Client-ID.'],
              ['MQTT over WebSockets', 'MQTT direkt im Browser, z. B. für Web-Dashboards.'],
            ],
          },
        ],
      },
      {
        kicker: 'Industrie',
        title: 'OPC UA im Vergleich zu MQTT',
        blocks: [
          {
            type: 'text',
            text: '**OPC UA** (Open Platform Communications Unified Architecture, Norm IEC 62541) ist der Standard für den Datenaustausch zwischen Maschinen und Steuerungen in der Industrie. Er ist herstellerunabhängig und wird von der gemeinnützigen OPC Foundation gepflegt.',
          },
          {
            type: 'vergleich',
            left: {
              title: 'MQTT',
              points: [
                'Publish/Subscribe über einen Broker',
                'Sehr schlank, ideal für viele kleine Sensoren',
                'Daten fließen vor allem vom Gerät weg',
                'Sicherheit muss man selbst ergänzen (TLS, ACL)',
                'Port 1883, mit TLS 8883',
              ],
            },
            right: {
              title: 'OPC UA',
              points: [
                'Client-Server, verbindungsorientiert (seit neueren Versionen auch Pub/Sub)',
                'Beschreibt Daten mit Bedeutung (Informationsmodell)',
                'Auch steuernde Eingriffe in die Maschine (bidirektional)',
                'Sicherheit eingebaut: Authentifizierung, Verschlüsselung, Signatur, Audit',
                'Port 4840 (binär über TCP), alternativ HTTPS',
              ],
            },
          },
          {
            type: 'beispiel',
            title: 'Typische Kombination',
            text: 'In der Fabrik spricht die SPS mit dem MES über OPC UA. Ein Gateway übersetzt ausgewählte Werte nach MQTT und schickt sie in die Cloud.',
          },
        ],
      },
      {
        kicker: 'Praxis',
        title: 'Vom Sensor ins Dashboard',
        blocks: [
          {
            type: 'schritte',
            steps: [
              { title: 'ESP32 misst', text: 'Der Sketch liest DHT22 und CO₂-Sensor aus.', result: 'veröffentlicht esp32/temperature, esp32/humidity, esp32/co2' },
              { title: 'Mosquitto verteilt', text: 'Der Broker läuft auf einem Raspberry Pi oder in einer VM.', result: 'Test mit MQTT Explorer oder MQTTX' },
              { title: 'Node-RED verarbeitet', text: 'Im Browser (Port 1880) verbindet man Nodes zu einem Flow: mqtt in → switch → chart.', result: 'Diagramm im Dashboard' },
              { title: 'Zurück zum Gerät', text: 'Ein mqtt-out-Node veröffentlicht z. B. esp32/led = on.', result: 'Der ESP32 hat das Topic abonniert und schaltet die LED' },
            ],
          },
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'single',
              prompt: 'Das Dashboard abonniert esp32/+. Welche Nachricht erhält es NICHT?',
              options: ['esp32/co2', 'esp32/temperature', 'esp32/raum1/co2', 'esp32/humidity'],
              answer: 2,
              explanation: '+ steht für genau eine Ebene. esp32/raum1/co2 hat zwei Ebenen nach esp32.',
            },
          },
        ],
      },
    ],
  },
  cards: [
    { id: 'k1', front: 'Publish/Subscribe', back: 'Sender veröffentlichen zu einem Topic beim Broker, der Broker verteilt an alle Abonnenten. Sender und Empfänger sind entkoppelt.' },
    { id: 'k2', front: 'Aufgabe des MQTT-Brokers', back: 'Nimmt Nachrichten an und verteilt sie an alle Clients, die das Topic abonniert haben (z. B. Mosquitto).' },
    { id: 'k3', front: 'Wildcard +', back: 'Genau eine Topic-Ebene, z. B. haus/+/temp.' },
    { id: 'k4', front: 'Wildcard #', back: 'Beliebig viele Ebenen, nur am Ende, z. B. haus/#. Allein: alles.' },
    { id: 'k5', front: 'QoS 0', back: 'At most once: senden und vergessen, keine Bestätigung.' },
    { id: 'k6', front: 'QoS 1', back: 'At least once: Bestätigung mit PUBACK, Duplikate möglich.' },
    { id: 'k7', front: 'QoS 2', back: 'Exactly once: PUBLISH, PUBREC, PUBREL, PUBCOMP – sicher, aber am langsamsten.' },
    { id: 'k8', front: 'Retained Message', back: 'Der Broker speichert die letzte Nachricht eines Topics und schickt sie neuen Abonnenten sofort.' },
    { id: 'k9', front: 'Last Will (LWT)', back: 'Nachricht, die der Broker verschickt, wenn ein Client unerwartet die Verbindung verliert.' },
    { id: 'k10', front: 'MQTT-Ports', back: '1883 unverschlüsselt, 8883 mit TLS.' },
    { id: 'k11', front: 'OPC UA – Kernmerkmale', back: 'Industriestandard IEC 62541, herstellerunabhängig, Client-Server, Informationsmodell, eingebaute Sicherheit, Port 4840.' },
    { id: 'k12', front: 'Node-RED', back: 'Grafisches Werkzeug im Browser (Port 1880). Nodes werden zu Flows verbunden: Eingabe, Verarbeitung, Ausgabe.' },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'multi',
        prompt: 'Das Dashboard abonniert halle1/#. Welche Topics erreichen es?',
        options: ['halle1/temp', 'halle1/linie2/motor/strom', 'halle2/temp', 'Halle1/temp'],
        answer: [0, 1],
        explanation: '# passt auf beliebig viele Ebenen unter halle1. Groß- und Kleinschreibung zählt, deshalb passt Halle1 nicht.',
      },
      {
        id: 'q2',
        type: 'zuordnung',
        prompt: 'Ordne die QoS-Stufe dem passenden Einsatz zu.',
        pairs: [
          { left: 'QoS 0', right: 'Temperaturwert jede Minute' },
          { left: 'QoS 1', right: 'Alarm, doppelt ist unkritisch' },
          { left: 'QoS 2', right: 'Zählimpuls, der nicht doppelt zählen darf' },
        ],
      },
      {
        id: 'q3',
        type: 'reihenfolge',
        prompt: 'Bringe den Ablauf bei MQTT in die richtige Reihenfolge.',
        items: ['Client abonniert ein Topic beim Broker', 'Sensor veröffentlicht einen Wert zu diesem Topic', 'Broker leitet die Nachricht an den Abonnenten weiter'],
      },
      {
        id: 'q4',
        type: 'single',
        prompt: 'Ein Sensor fällt aus. Welche MQTT-Funktion sorgt dafür, dass das Dashboard „Sensor offline“ erfährt?',
        options: ['Retained Message', 'Last Will and Testament', 'QoS 0', 'Wildcard #'],
        answer: 1,
      },
      {
        id: 'q5',
        type: 'wahr-falsch',
        prompt: 'Wildcards dürfen auch beim Veröffentlichen (Publish) verwendet werden.',
        answer: false,
        explanation: 'Wildcards gibt es nur beim Abonnieren.',
      },
      {
        id: 'q6',
        type: 'single',
        prompt: 'Eine SPS soll Maschinendaten mit Bedeutung an das MES liefern und Steuerbefehle empfangen. Welches Protokoll passt am besten?',
        options: ['MQTT mit QoS 0', 'OPC UA', 'NFC', 'UART'],
        answer: 1,
      },
      {
        id: 'q7',
        type: 'freitext',
        prompt: 'Erläutern Sie zwei Vorteile von MQTT gegenüber HTTP für batteriebetriebene Sensoren.',
        modelAnswer:
          'MQTT ist ereignisgesteuert: Es wird nur gesendet, wenn es neue Daten gibt, statt ständig abzufragen (Polling). Die Header sind klein und binär, dadurch fließen weniger Daten und der Sensor braucht weniger Energie.',
        keywords: ['Polling', 'Header', 'Energie'],
      },
    ],
  },
};
