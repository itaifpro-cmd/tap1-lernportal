// PLATZHALTER – Testinhalt (recherchiert), wird durch eigene Materialien ersetzt.
import type { Subtopic } from '../types';

export const speichereinheiten: Subtopic = {
  id: 'speichereinheiten',
  title: 'Speichereinheiten: kB vs. KiB',
  summary: 'Warum eine 1-TB-Festplatte im System kleiner wirkt – Dezimal- und Binärpräfixe.',
  status: 'platzhalter',
  relevance: 'hoch',
  goals: [
    'Du kannst Bit und Byte unterscheiden und Datenraten von Mbit/s in MB/s umrechnen.',
    'Du kannst Dezimalpräfixe (kB, MB, GB, TB) und Binärpräfixe (KiB, MiB, GiB, TiB) sicher umrechnen.',
    'Du kannst erklären, warum eine 1-TB-Festplatte im Betriebssystem nur rund 931 GiB anzeigt.',
  ],
  sources: ['IEC 80000-13 (Binärpräfixe)', 'BIPM: SI-Broschüre (Dezimalpräfixe)', 'Allgemeines Fachwissen'],
  lesson: {
    slides: [
      {
        kicker: 'Einstieg',
        title: 'Wo sind die fehlenden 69 GB?',
        blocks: [
          {
            type: 'beispiel',
            title: 'Aus der Praxis',
            text: 'Du baust bei einer Kollegin eine neue SSD mit **1 TB** ein. Windows zeigt danach nur rund **931 GB** an. Sie fragt dich: „Wurde ich betrogen?“',
          },
          {
            type: 'text',
            text: 'Nein – es fehlt kein einziges Byte. Hersteller und Betriebssystem **zählen nur unterschiedlich**: der eine in 1000er-Schritten, der andere in 1024er-Schritten. In dieser Lektion lernst du, beides sicher umzurechnen.',
          },
        ],
      },
      {
        kicker: 'Grundlagen',
        title: 'Bit und Byte',
        blocks: [
          {
            type: 'definition',
            term: 'Bit',
            text: 'Die kleinste Informationseinheit: 0 oder 1. Kurzzeichen **bit**, oft auch **b**.',
          },
          {
            type: 'definition',
            term: 'Byte',
            text: '8 Bit bilden 1 Byte. Ein Byte kann 2⁸ = 256 verschiedene Werte speichern, z. B. ein Zeichen im ASCII-Code. Kurzzeichen **B**.',
          },
          {
            type: 'merke',
            text: '**1 Byte = 8 Bit.** Kleines b = Bit, großes B = Byte. Achte genau auf die Schreibweise: 100 Mbit sind nicht 100 MB!',
          },
        ],
      },
      {
        kicker: 'Dezimalpräfixe',
        title: 'SI-Präfixe: Faktor 1000',
        blocks: [
          {
            type: 'text',
            text: 'Kilo, Mega, Giga und Tera kennst du aus dem Alltag (Kilometer, Megawatt). Im internationalen Einheitensystem (SI) stehen sie immer für **Zehnerpotenzen**. So rechnen Hersteller von Festplatten und SSDs – und die Netzwerktechnik.',
          },
          {
            type: 'tabelle',
            head: ['Einheit', 'Name', 'Byte'],
            rows: [
              ['1 kB', 'Kilobyte', '1.000 (10³)'],
              ['1 MB', 'Megabyte', '1.000.000 (10⁶)'],
              ['1 GB', 'Gigabyte', '1.000.000.000 (10⁹)'],
              ['1 TB', 'Terabyte', '1.000.000.000.000 (10¹²)'],
            ],
            caption: 'Jede Stufe ist 1.000-mal so groß wie die vorige.',
          },
        ],
      },
      {
        kicker: 'Binärpräfixe',
        title: 'IEC-Präfixe: Faktor 1024',
        blocks: [
          {
            type: 'text',
            text: 'Computer rechnen in Zweierpotenzen. 2¹⁰ = 1.024 liegt nah an 1.000 – deshalb wurde „Kilo“ früher oft für 1.024 benutzt. Um Verwechslungen zu vermeiden, gibt es eigene **Binärpräfixe**. Sie sind heute in der Norm IEC 80000-13 festgelegt.',
          },
          {
            type: 'tabelle',
            head: ['Einheit', 'Name', 'Byte'],
            rows: [
              ['1 KiB', 'Kibibyte', '1.024 (2¹⁰)'],
              ['1 MiB', 'Mebibyte', '1.048.576 (2²⁰)'],
              ['1 GiB', 'Gibibyte', '1.073.741.824 (2³⁰)'],
              ['1 TiB', 'Tebibyte', '1.099.511.627.776 (2⁴⁰)'],
            ],
            caption: 'Jede Stufe ist 1.024-mal so groß wie die vorige.',
          },
        ],
      },
      {
        kicker: 'Eselsbrücke',
        title: 'Das i verrät: binär',
        blocks: [
          {
            type: 'eselsbruecke',
            phrase: 'Kibi, Mebi, Gibi, Tebi – das „bi“ steht für binär.',
            parts: [
              { key: 'K', word: 'Kibi', meaning: 'Kilo binär: 1 KiB = 1.024 Byte' },
              { key: 'M', word: 'Mebi', meaning: 'Mega binär: 1 MiB = 1.024 KiB' },
              { key: 'G', word: 'Gibi', meaning: 'Giga binär: 1 GiB = 1.024 MiB' },
              { key: 'T', word: 'Tebi', meaning: 'Tera binär: 1 TiB = 1.024 GiB' },
            ],
            note: 'Im Kurzzeichen bleibt vom „bi“ das **i** übrig: KiB, MiB, GiB, TiB. Mit i rechnest du mit **1024**, ohne i mit **1000**.',
          },
          {
            type: 'hinweis',
            tone: 'achtung',
            title: 'Stolperfalle im Alltag',
            text: 'Windows rechnet mit 1024, schreibt aber „KB“, „MB“ und „GB“. Auch beim Arbeitsspeicher sind „16 GB“ in Wahrheit 16 GiB. Achte also immer auf den Zusammenhang.',
          },
        ],
      },
      {
        kicker: 'Beispiel',
        title: 'Warum aus 1 TB „931 GB“ werden',
        blocks: [
          {
            type: 'schritte',
            title: '1 TB in GiB umrechnen',
            steps: [
              { title: 'In Byte umrechnen', text: 'Der Hersteller rechnet dezimal: 1 TB = 10¹² Byte.', result: '1.000.000.000.000 Byte' },
              { title: 'Durch 1024 teilen', text: 'Byte → KiB', result: '976.562.500 KiB' },
              { title: 'Noch einmal durch 1024', text: 'KiB → MiB', result: '≈ 953.674,32 MiB' },
              { title: 'Ein drittes Mal durch 1024', text: 'MiB → GiB', result: '≈ 931,32 GiB' },
            ],
          },
          {
            type: 'merke',
            text: 'Windows zeigt diese ≈ 931 GiB als „931 GB“ an. Der Unterschied wächst mit jeder Stufe: Ein GiB ist rund 7 % größer als ein GB, ein TiB schon rund 10 % größer als ein TB.',
          },
        ],
      },
      {
        kicker: 'Methode',
        title: 'Umrechnen Stufe für Stufe',
        blocks: [
          {
            type: 'liste',
            items: [
              'Zur **größeren** Einheit teilen, zur **kleineren** multiplizieren.',
              'Faktor pro Stufe: **1000** ohne i, **1024** mit i.',
              'Zwischen Dezimal und Binär wechselst du am sichersten über **Byte**.',
            ],
          },
          {
            type: 'beispiel',
            text: '3 GiB = 3 · 1024 MiB = **3.072 MiB**\n2,5 GB = 2,5 · 1000 MB = **2.500 MB**\n500 GB = 500.000.000.000 Byte → ÷ 1024³ ≈ **465,66 GiB**',
          },
        ],
      },
      {
        kicker: 'Datenraten',
        title: 'Mbit/s oder MB/s?',
        blocks: [
          {
            type: 'vergleich',
            left: {
              title: 'Mbit/s',
              subtitle: 'Datenrate der Leitung',
              points: ['Megabit pro Sekunde', 'Angabe bei Internetanschluss, LAN und WLAN', 'Immer dezimal: 1 Mbit/s = 1.000.000 bit/s'],
            },
            right: {
              title: 'MB/s',
              subtitle: 'Anzeige beim Download',
              points: ['Megabyte pro Sekunde', 'Anzeige im Browser oder beim Kopieren', 'Zahlenwert 8-mal kleiner'],
            },
          },
          {
            type: 'merke',
            text: '**Mbit/s ÷ 8 = MB/s.** 100 Mbit/s → 12,5 MB/s, 1 Gbit/s → 125 MB/s. In der Praxis ist es etwas weniger, weil Protokolle zusätzliche Verwaltungsdaten (Overhead) mitschicken.',
          },
        ],
      },
      {
        kicker: 'Kurz gecheckt',
        title: 'Rechne selbst',
        blocks: [
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'single',
              prompt: 'Eine SSD hat laut Hersteller **512 GB**. Wie viele GiB sind das ungefähr?',
              options: ['ca. 477 GiB', 'ca. 500 GiB', 'ca. 512 GiB', 'ca. 550 GiB'],
              answer: 0,
              explanation: '512.000.000.000 Byte ÷ 1024³ ≈ 476,84 GiB. Windows beschriftet diesen Wert mit „GB“.',
            },
          },
          {
            type: 'aufdecken',
            prompt: 'Dein Internetanschluss hat 250 Mbit/s. Wie viele MB/s kann ein Download höchstens erreichen?',
            answer: '250 ÷ 8 = **31,25 MB/s**. In der Praxis etwas weniger wegen Protokoll-Overhead.',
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
              '1 Byte (B) = 8 Bit (b).',
              'Ohne i: Faktor 1000 (kB, MB, GB, TB).',
              'Mit i: Faktor 1024 (KiB, MiB, GiB, TiB).',
              '1 TB ≈ 931 GiB – es fehlt nichts, es wird nur anders gezählt.',
              'Datenraten sind dezimal: Mbit/s ÷ 8 = MB/s.',
            ],
          },
          {
            type: 'hinweis',
            tone: 'pruefung',
            text: 'Rechne mit dem Faktor (**1000 oder 1024**), den die Aufgabe vorgibt. Fehlt die Angabe, schreib deine Annahme dazu, z. B. „1 KiB = 1.024 Byte“.',
          },
        ],
      },
    ],
  },
  cards: [
    {
      id: 'k1',
      front: 'Wie viele Bit hat ein **Byte**?',
      back: '8 Bit. Damit kann ein Byte 2⁸ = 256 verschiedene Werte speichern (0 bis 255).',
    },
    {
      id: 'k2',
      front: 'Was bedeutet **b** und was **B** bei Einheiten?',
      back: 'Kleines b = Bit (z. B. Mbit/s), großes B = Byte (z. B. MB).',
    },
    {
      id: 'k3',
      front: 'Wie viel Byte sind **1 kB** und wie viel **1 KiB**?',
      back: '1 kB = 1.000 Byte (SI, dezimal). 1 KiB = 1.024 Byte (IEC, binär).',
    },
    {
      id: 'k4',
      front: 'Wofür steht das **i** in KiB, MiB, GiB und TiB?',
      back: 'Für **binär** (Kibi = Kilo binär). Mit i rechnest du mit Faktor 1024, ohne i mit 1000.',
    },
    {
      id: 'k5',
      front: 'Nenne die **Binärpräfixe** in aufsteigender Reihenfolge.',
      back: 'Kibi (KiB), Mebi (MiB), Gibi (GiB), Tebi (TiB) – jede Stufe ist 1.024-mal so groß.',
    },
    {
      id: 'k6',
      front: 'Wie viel Byte sind **1 GiB**?',
      back: '2³⁰ = 1.073.741.824 Byte.',
    },
    {
      id: 'k7',
      front: 'Warum zeigt Windows bei einer 1-TB-Platte nur rund **931 GB** an?',
      back: 'Der Hersteller rechnet 1 TB = 10¹² Byte. Windows teilt durch 1024³, erhält ≈ 931 GiB und beschriftet das mit „GB“.',
    },
    {
      id: 'k8',
      front: 'Wie wechselst du sicher zwischen **GB und GiB**?',
      back: 'Über die Einheit Byte: erst mit Faktor 1000 in Byte umrechnen, dann je Stufe durch 1024 teilen.',
    },
    {
      id: 'k9',
      front: 'Wie rechnest du **Mbit/s in MB/s** um?',
      back: 'Durch 8 teilen. Beispiel: 100 Mbit/s ÷ 8 = 12,5 MB/s.',
    },
    {
      id: 'k10',
      front: 'Rechnet man bei **Datenraten** mit 1000 oder 1024?',
      back: 'Mit 1000. 1 Mbit/s = 1.000.000 Bit pro Sekunde – Datenraten sind immer dezimal.',
    },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'single',
        prompt: 'Wie viel Byte sind **1 KiB**?',
        options: ['1.000 Byte', '1.024 Byte', '1.000 Bit', '8.192 Byte'],
        answer: 1,
        explanation: 'KiB ist ein Binärpräfix: 2¹⁰ = 1.024 Byte. 1 kB (ohne i) wären 1.000 Byte.',
      },
      {
        id: 'q2',
        type: 'zahl',
        prompt: 'Eine Festplatte hat laut Hersteller **4 TB**. Wie viele **TiB** sind das? Runde auf zwei Nachkommastellen.',
        answer: 3.64,
        tolerance: 0.01,
        unit: 'TiB',
        explanation: '4 TB = 4.000.000.000.000 Byte. Geteilt durch 1024⁴ (1.099.511.627.776) ergibt das ≈ 3,64 TiB.',
      },
      {
        id: 'q3',
        type: 'zahl',
        prompt: 'Wie viele **MB/s** überträgt eine 1-Gbit/s-Verbindung theoretisch höchstens?',
        answer: 125,
        unit: 'MB/s',
        explanation: '1 Gbit/s = 1.000 Mbit/s. 1.000 ÷ 8 = 125 MB/s.',
      },
      {
        id: 'q4',
        type: 'wahr-falsch',
        prompt: '1 MB und 1 MiB sind genau gleich groß.',
        answer: false,
        explanation: '1 MB = 1.000.000 Byte, 1 MiB = 1.048.576 Byte. Das MiB ist also knapp 5 % größer.',
      },
      {
        id: 'q5',
        type: 'zuordnung',
        prompt: 'Ordne jeder Einheit die passende Anzahl Byte zu.',
        pairs: [
          { left: '1 kB', right: '1.000 Byte' },
          { left: '1 KiB', right: '1.024 Byte' },
          { left: '1 MB', right: '1.000.000 Byte' },
          { left: '1 MiB', right: '1.048.576 Byte' },
        ],
        explanation: 'Ohne i: Faktor 1000 je Stufe. Mit i: Faktor 1024 je Stufe (1.024² = 1.048.576).',
      },
      {
        id: 'q6',
        type: 'reihenfolge',
        prompt: 'Sortiere die Datenmengen aufsteigend – die kleinste zuerst.',
        items: ['900 MiB', '1 GB', '1 GiB', '1.100 MB'],
        explanation: '900 MiB ≈ 943,7 Mio. Byte, 1 GB = 1.000 Mio. Byte, 1 GiB ≈ 1.073,7 Mio. Byte, 1.100 MB = 1.100 Mio. Byte.',
        hint: 'Rechne alles in Byte um.',
      },
      {
        id: 'q7',
        type: 'freitext',
        prompt:
          'Ein Kunde beschwert sich: Seine neue 1-TB-SSD zeigt in Windows nur rund 931 GB an. Erkläre ihm in zwei bis drei Sätzen, woran das liegt.',
        modelAnswer:
          'Der Hersteller rechnet **dezimal**: 1 TB = 1.000.000.000.000 Byte. Windows rechnet **binär** in 1024er-Schritten (1 GiB = 1.073.741.824 Byte) und kommt so auf ≈ 931 GiB – beschriftet das aber mit „GB“. Es fehlt also kein Speicher, er wird nur anders gezählt.',
        keywords: ['dezimal', 'binär', '1024'],
        explanation:
          'Entscheidend ist der Unterschied zwischen Dezimalpräfix (Hersteller, Faktor 1000) und Binärpräfix (Windows, Faktor 1024).',
      },
    ],
  },
};
