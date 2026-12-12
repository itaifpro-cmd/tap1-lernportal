// PLATZHALTER – Testinhalt (recherchiert), wird durch eigene Materialien ersetzt.
import type { Subtopic } from '../types';

export const berechnungen: Subtopic = {
  id: 'berechnungen',
  title: 'Speicherbedarf & Übertragungszeit',
  summary: 'Speicherbedarf von Bildern berechnen und Übertragungszeiten abschätzen.',
  status: 'platzhalter',
  relevance: 'hoch',
  goals: [
    'Du kannst den Speicherbedarf einer unkomprimierten Rastergrafik aus Auflösung und Farbtiefe berechnen.',
    'Du kannst die Übertragungszeit einer Datei aus Datenmenge und Datenrate berechnen.',
    'Du kannst deinen Rechenweg mit Einheiten nachvollziehbar aufschreiben.',
  ],
  sources: ['Allgemeines Fachwissen (Datenmengen und Datenraten)', 'IEC 80000-13 (Binärpräfixe)'],
  lesson: {
    slides: [
      {
        kicker: 'Einstieg',
        title: 'Wie groß – und wie lange?',
        blocks: [
          {
            type: 'text',
            text: 'Im Betrieb und in der Prüfung musst du oft zwei Fragen beantworten: **Wie viel Speicher** braucht eine Datei? Und **wie lange** dauert es, sie über das Netz zu schicken? Beides rechnest du mit einfachen Formeln aus.',
          },
          {
            type: 'beispiel',
            title: 'Aus der Praxis',
            text: 'Ein Fotostudio will Produktfotos unkomprimiert archivieren und jeden Abend in die Cloud hochladen. Du sollst den Speicherbedarf und die Dauer des Uploads berechnen.',
          },
        ],
      },
      {
        kicker: 'Grundlagen',
        title: 'Pixel und Farbtiefe',
        blocks: [
          {
            type: 'text',
            text: 'Eine **Rastergrafik** besteht aus einzelnen Bildpunkten, den **Pixeln**. Die **Auflösung** gibt an, wie viele Pixel ein Bild in der Breite und Höhe hat, z. B. 1920 × 1080.',
          },
          {
            type: 'definition',
            term: 'Farbtiefe',
            text: 'Anzahl der Bit, die pro Pixel gespeichert werden. Mit n Bit lassen sich 2ⁿ Farben darstellen.',
          },
          {
            type: 'tabelle',
            head: ['Farbtiefe', 'Farben', 'Beispiel'],
            rows: [
              ['1 Bit', '2', 'Schwarz-Weiß'],
              ['8 Bit', '256', 'Graustufen'],
              ['16 Bit', '65.536', 'High Color'],
              ['24 Bit', '16.777.216', 'True Color (je 8 Bit für Rot, Grün, Blau)'],
            ],
          },
        ],
      },
      {
        kicker: 'Formel',
        title: 'Speicherbedarf eines Bildes',
        blocks: [
          {
            type: 'merke',
            title: 'Rastergrafik (unkomprimiert)',
            text: 'Breite × Höhe × Farbtiefe (Bit) ÷ 8 = Speicherbedarf in **Byte**',
          },
          {
            type: 'schritte',
            title: 'Beispiel: Full-HD-Bild mit 24 Bit Farbtiefe',
            steps: [
              { title: 'Pixel zählen', text: '1920 × 1080', result: '2.073.600 Pixel' },
              { title: 'Mal Farbtiefe', text: '2.073.600 × 24 Bit', result: '49.766.400 Bit' },
              { title: 'Durch 8 teilen', text: '49.766.400 Bit ÷ 8 – aus Bit wird Byte.', result: '6.220.800 Byte' },
              {
                title: 'Sinnvoll umrechnen',
                text: 'Dezimal: ÷ 1.000.000\nBinär: ÷ 1.048.576 (1024²)',
                result: '≈ 6,22 MB bzw. ≈ 5,93 MiB',
              },
            ],
          },
        ],
      },
      {
        kicker: 'Erweiterung',
        title: 'Unkomprimiertes Audio',
        blocks: [
          {
            type: 'text',
            text: 'Ton wird viele Male pro Sekunde gemessen (**Abtastrate** in Hz). Jeder Messwert hat eine feste **Bittiefe** – und das für jeden **Kanal** (Stereo = 2).',
          },
          {
            type: 'merke',
            title: 'Audio (unkomprimiert, z. B. WAV)',
            text: 'Abtastrate × Bittiefe × Kanäle × Dauer (s) ÷ 8 = Speicherbedarf in **Byte**',
          },
          {
            type: 'beispiel',
            title: '1 Minute in CD-Qualität',
            text: '44.100 Hz × 16 Bit × 2 Kanäle × 60 s = 84.672.000 Bit\n84.672.000 Bit ÷ 8 = **10.584.000 Byte ≈ 10,58 MB**',
          },
        ],
      },
      {
        kicker: 'Formel',
        title: 'Übertragungszeit',
        blocks: [
          {
            type: 'merke',
            title: 'Übertragungszeit',
            text: 'Zeit (s) = Datenmenge (**Bit**) ÷ Datenrate (**Bit/s**)',
          },
          {
            type: 'schritte',
            title: 'Beispiel: 2 GB über eine 100-Mbit/s-Leitung',
            steps: [
              { title: 'Datenmenge in Byte', text: '2 GB = 2 · 1.000.000.000 Byte', result: '2.000.000.000 Byte' },
              { title: 'Byte in Bit', text: '2.000.000.000 Byte × 8', result: '16.000.000.000 Bit' },
              { title: 'Datenrate in Bit/s', text: '100 Mbit/s = 100 · 1.000.000 Bit/s', result: '100.000.000 Bit/s' },
              { title: 'Teilen', text: '16.000.000.000 Bit ÷ 100.000.000 Bit/s', result: '160 s = 2 min 40 s' },
            ],
          },
        ],
      },
      {
        kicker: 'Stolperstein',
        title: '1000 oder 1024? Die Aufgabe entscheidet',
        blocks: [
          {
            type: 'text',
            text: 'Ob du eine Dateigröße mit 1000 oder 1024 umrechnest, verändert das Ergebnis spürbar. Datenraten wie Mbit/s sind dagegen **immer dezimal**: 100 Mbit/s = 100.000.000 Bit/s.',
          },
          {
            type: 'tabelle',
            head: ['Datei', 'Datenmenge in Bit', 'Zeit bei 100 Mbit/s'],
            rows: [
              ['2 GB (1 GB = 1000³ Byte)', '16.000.000.000', '160 s'],
              ['2 GiB (1 GiB = 1024³ Byte)', '17.179.869.184', '≈ 171,8 s'],
            ],
          },
          {
            type: 'hinweis',
            tone: 'pruefung',
            text: 'Nimm genau den Faktor, den die Aufgabe vorgibt. Steht nichts da, schreib deine Annahme dazu, z. B. „1 MB = 1.000.000 Byte“.',
          },
        ],
      },
      {
        kicker: 'Kurz gecheckt',
        title: 'Jetzt rechnest du',
        blocks: [
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'zahl',
              prompt: 'Wie viele Sekunden dauert es, **500 MB** über eine **40-Mbit/s**-Leitung zu übertragen? (1 MB = 1.000.000 Byte)',
              answer: 100,
              unit: 's',
              explanation: '500 MB = 500.000.000 Byte, mal 8 sind das 4.000.000.000 Bit. 4.000.000.000 Bit ÷ 40.000.000 Bit/s = 100 s.',
            },
          },
          {
            type: 'aufdecken',
            prompt: 'Umgekehrt: Ein Video mit **600 MB** soll in **2 Minuten** hochgeladen sein. Welche Datenrate brauchst du mindestens?',
            answer:
              'Formel umgestellt: Datenrate = Datenmenge ÷ Zeit\n600.000.000 Byte × 8 = 4.800.000.000 Bit\n2 min = 120 s\n4.800.000.000 Bit ÷ 120 s = 40.000.000 Bit/s = **40 Mbit/s**',
          },
        ],
      },
      {
        kicker: 'Methode',
        title: 'Dein Rechenweg in fünf Schritten',
        blocks: [
          {
            type: 'liste',
            style: 'nummern',
            items: [
              'Gegebene Werte **mit Einheiten** notieren.',
              'Formel aufschreiben.',
              'Einheiten angleichen: Byte ↔ Bit, 1000 oder 1024 laut Aufgabe.',
              'Einsetzen und rechnen – große Zahlen als Zehnerpotenzen eintippen.',
              'Ergebnis runden und **mit Einheit** angeben.',
            ],
          },
          {
            type: 'hinweis',
            tone: 'info',
            text: 'In der Praxis dauert es etwas länger, weil Protokolle Zusatzdaten (Overhead) mitschicken. In der Prüfung rechnest du mit den angegebenen Werten.',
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
              'Bild: Breite × Höhe × Farbtiefe (Bit) ÷ 8 = Byte.',
              'Audio: Abtastrate × Bittiefe × Kanäle × Dauer (s) ÷ 8 = Byte.',
              'Übertragungszeit = Datenmenge in Bit ÷ Datenrate in Bit/s.',
              'Aus Byte wird Bit mit × 8. Datenraten sind immer dezimal.',
            ],
          },
          {
            type: 'hinweis',
            tone: 'pruefung',
            text: 'Schreib den Rechenweg **mit Einheiten** auf und nenne deine Annahme (1000 oder 1024 – so, wie die Aufgabe es vorgibt). Das bringt oft Teilpunkte, selbst bei einem Rechenfehler.',
          },
        ],
      },
    ],
  },
  cards: [
    {
      id: 'k1',
      front: 'Formel für den Speicherbedarf einer **Rastergrafik**?',
      back: 'Breite × Höhe × Farbtiefe (Bit) ÷ 8 = Byte (unkomprimiert).',
    },
    {
      id: 'k2',
      front: 'Was gibt die **Farbtiefe** an?',
      back: 'Wie viele Bit pro Pixel gespeichert werden. Mit n Bit sind 2ⁿ Farben möglich.',
    },
    {
      id: 'k3',
      front: 'Wie viele Farben bietet **True Color** (24 Bit)?',
      back: '2²⁴ = 16.777.216 Farben – je 8 Bit für Rot, Grün und Blau.',
    },
    {
      id: 'k4',
      front: 'Speicherbedarf eines **Full-HD-Bildes** (1920 × 1080, 24 Bit)?',
      back: '6.220.800 Byte ≈ 6,22 MB ≈ 5,93 MiB.',
    },
    {
      id: 'k5',
      front: 'Formel für **unkomprimiertes Audio**?',
      back: 'Abtastrate × Bittiefe × Kanäle × Dauer (s) ÷ 8 = Byte.',
      hint: 'CD-Qualität: 44.100 Hz, 16 Bit, 2 Kanäle',
    },
    {
      id: 'k6',
      front: 'Formel für die **Übertragungszeit**?',
      back: 'Zeit (s) = Datenmenge (Bit) ÷ Datenrate (Bit/s).',
    },
    {
      id: 'k7',
      front: 'Warum rechnest du bei Übertragungszeiten oft **mal 8**?',
      back: 'Dateigrößen stehen meist in Byte, Datenraten in Bit/s. Mit × 8 machst du aus Byte Bit – erst dann passen die Einheiten.',
    },
    {
      id: 'k8',
      front: 'Wie lange dauern **2 GB** bei **100 Mbit/s**?',
      back: '16.000.000.000 Bit ÷ 100.000.000 Bit/s = 160 s, also 2 min 40 s.',
    },
    {
      id: 'k9',
      front: 'Wie berechnest du die nötige **Datenrate**?',
      back: 'Datenrate = Datenmenge (Bit) ÷ Zeit (s). Beispiel: 4.800.000.000 Bit ÷ 120 s = 40 Mbit/s.',
    },
    {
      id: 'k10',
      front: 'Rechnest du mit **1000 oder 1024**?',
      back: 'Mit dem Faktor, den die Aufgabe vorgibt. Ohne Angabe: Annahme hinschreiben. Datenraten sind immer dezimal.',
    },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'zahl',
        prompt:
          'Wie viele **MB** belegt ein unkomprimiertes Bild mit 1280 × 720 Pixeln und 24 Bit Farbtiefe? (1 MB = 1.000.000 Byte, auf zwei Nachkommastellen runden)',
        answer: 2.76,
        tolerance: 0.01,
        unit: 'MB',
        explanation: '1280 × 720 = 921.600 Pixel. 921.600 × 24 Bit ÷ 8 = 2.764.800 Byte ≈ 2,76 MB.',
      },
      {
        id: 'q2',
        type: 'zahl',
        prompt:
          'Ein 4K-Foto hat 3840 × 2160 Pixel und 24 Bit Farbtiefe. Wie viele **MiB** belegt es unkomprimiert? Runde auf zwei Nachkommastellen.',
        answer: 23.73,
        tolerance: 0.01,
        unit: 'MiB',
        explanation: '3840 × 2160 × 24 Bit ÷ 8 = 24.883.200 Byte. 24.883.200 ÷ 1.048.576 (1024²) ≈ 23,73 MiB.',
      },
      {
        id: 'q3',
        type: 'zahl',
        prompt: 'Wie viele Sekunden dauert die Übertragung von **750 MB** über eine **50-Mbit/s**-Leitung? (1 MB = 1.000.000 Byte)',
        answer: 120,
        unit: 's',
        explanation: '750.000.000 Byte × 8 = 6.000.000.000 Bit. 6.000.000.000 Bit ÷ 50.000.000 Bit/s = 120 s, also 2 Minuten.',
      },
      {
        id: 'q4',
        type: 'single',
        prompt:
          'Eine Datei mit **3 GB** soll in **4 Minuten** übertragen sein. Welche Datenrate ist mindestens nötig? (1 GB = 1.000.000.000 Byte)',
        options: ['12,5 Mbit/s', '100 Mbit/s', '750 Mbit/s', '6.000 Mbit/s'],
        answer: 1,
        explanation:
          '3 GB = 24.000.000.000 Bit und 4 min = 240 s. 24.000.000.000 Bit ÷ 240 s = 100.000.000 Bit/s = 100 Mbit/s.',
      },
      {
        id: 'q5',
        type: 'multi',
        prompt: 'Welche Angaben brauchst du, um den Speicherbedarf einer **unkomprimierten Rastergrafik** zu berechnen?',
        options: ['Breite in Pixeln', 'Höhe in Pixeln', 'Farbtiefe in Bit', 'Datenrate der Leitung', 'Bildwiederholrate des Monitors'],
        answer: [0, 1, 2],
        explanation: 'Speicherbedarf = Breite × Höhe × Farbtiefe ÷ 8. Datenrate und Bildwiederholrate spielen dafür keine Rolle.',
      },
      {
        id: 'q6',
        type: 'wahr-falsch',
        prompt: 'Über eine 100-Mbit/s-Leitung lassen sich theoretisch 100 MB pro Sekunde übertragen.',
        answer: false,
        explanation: '100 Mbit/s sind 100 Megabit pro Sekunde. Geteilt durch 8 sind das nur 12,5 Megabyte pro Sekunde.',
      },
      {
        id: 'q7',
        type: 'reihenfolge',
        prompt: 'Bring die Schritte zur Berechnung einer Übertragungszeit in die richtige Reihenfolge.',
        items: [
          'Datenmenge in Byte bestimmen',
          'Byte mal 8 nehmen, um Bit zu erhalten',
          'Durch die Datenrate in Bit/s teilen',
          'Ergebnis in Sekunden angeben und bei Bedarf in Minuten umrechnen',
        ],
        explanation: 'Erst die Datenmenge in Bit bestimmen, dann durch die Datenrate in Bit/s teilen – so passen die Einheiten zusammen.',
      },
    ],
  },
};
