// PLATZHALTER – Testinhalt (recherchiert), wird durch eigene Materialien ersetzt.
import type { Subtopic } from '../types';

export const backup: Subtopic = {
  id: 'backup',
  title: 'Backup-Strategien',
  summary: 'Voll, inkrementell, differenziell – und die 3-2-1-Regel.',
  status: 'platzhalter',
  relevance: 'hoch',
  goals: [
    'Du kannst Voll-, inkrementelle und differenzielle Sicherung unterscheiden und ihre Vor- und Nachteile nennen.',
    'Du kannst bestimmen, welche Sicherungen du für eine Wiederherstellung brauchst, und den Speicherbedarf berechnen.',
    'Du kannst die 3-2-1-Regel und das Generationenprinzip erklären.',
  ],
  sources: ['BSI IT-Grundschutz-Kompendium, Baustein CON.3 Datensicherungskonzept', 'Allgemeines Fachwissen'],
  lesson: {
    slides: [
      {
        kicker: 'Einstieg',
        title: 'Ohne Backup kein Plan B',
        blocks: [
          {
            type: 'text',
            text: 'Festplatten fallen aus, Dateien werden versehentlich gelöscht, Ransomware verschlüsselt ganze Server. Ein **Backup** ist eine Kopie deiner Daten auf einem anderen Speicher, aus der du sie **wiederherstellen** kannst.',
          },
          {
            type: 'beispiel',
            title: 'Aus der Praxis',
            text: 'Freitagnachmittag löscht eine Kollegin aus Versehen den Projektordner. Mit der Sicherung von letzter Nacht ist er in Minuten zurück – ohne Backup wäre die Arbeit weg.',
          },
        ],
      },
      {
        kicker: 'Sicherungsart 1',
        title: 'Vollsicherung: alles auf einmal',
        blocks: [
          {
            type: 'definition',
            term: 'Vollsicherung',
            text: 'Bei jeder Sicherung werden **alle** ausgewählten Daten komplett kopiert – egal, ob sie sich geändert haben.',
          },
          {
            type: 'vergleich',
            left: {
              title: 'Vorteile',
              points: ['Wiederherstellung am einfachsten: nur eine Sicherung nötig', 'Jede Sicherung ist für sich vollständig'],
            },
            right: {
              title: 'Nachteile',
              points: ['Dauert am längsten', 'Braucht am meisten Speicherplatz'],
            },
          },
          {
            type: 'merke',
            text: 'Deshalb läuft die Vollsicherung oft nur einmal pro Woche, z. B. am Wochenende. Dazwischen gibt es **Teilsicherungen**.',
          },
        ],
      },
      {
        kicker: 'Sicherungsart 2',
        title: 'Inkrementell: nur das Neueste',
        blocks: [
          {
            type: 'definition',
            term: 'Inkrementelle Sicherung',
            text: 'Gesichert wird nur, was sich **seit der letzten Sicherung** geändert hat – egal, ob das eine Voll- oder eine inkrementelle Sicherung war.',
          },
          {
            type: 'diagramm',
            id: 'backup-arten',
            props: { start: 'inkrementell' },
            caption: 'Wochenvergleich: Achte darauf, was an jedem Tag gesichert wird.',
          },
          {
            type: 'merke',
            title: 'Wiederherstellung',
            text: 'Du brauchst die letzte **Vollsicherung** und **alle** Inkremente danach – in der richtigen Reihenfolge. Fehlt ein Inkrement, ist die Kette unterbrochen.',
          },
        ],
      },
      {
        kicker: 'Sicherungsart 3',
        title: 'Differenziell: alles seit der Vollsicherung',
        blocks: [
          {
            type: 'definition',
            term: 'Differenzielle Sicherung',
            text: 'Gesichert wird alles, was sich **seit der letzten Vollsicherung** geändert hat. Die Sicherung wird darum von Tag zu Tag größer.',
          },
          {
            type: 'diagramm',
            id: 'backup-arten',
            props: { start: 'differenziell' },
            caption: 'Wochenvergleich: Sieh dir an, wie die Sicherung jeden Tag wächst.',
          },
          {
            type: 'merke',
            title: 'Wiederherstellung',
            text: 'Du brauchst nur die letzte **Vollsicherung** und die **letzte** differenzielle Sicherung. Zwei Sicherungen – fertig.',
          },
        ],
      },
      {
        kicker: 'Auf einen Blick',
        title: 'Die drei Arten im Vergleich',
        blocks: [
          {
            type: 'tabelle',
            head: ['Merkmal', 'Voll', 'Inkrementell', 'Differenziell'],
            rows: [
              ['Sichert', 'alle Daten', 'Änderungen seit der letzten Sicherung', 'Änderungen seit der letzten Vollsicherung'],
              ['Zeit und Speicher', 'hoch', 'gering', 'mittel, wächst täglich'],
              ['Restore braucht', 'nur diese Sicherung', 'Voll + alle Inkremente', 'Voll + letzte Differenz'],
              ['Restore-Aufwand', 'gering', 'hoch', 'mittel'],
              ['Archivbit danach', 'zurückgesetzt', 'zurückgesetzt', 'bleibt gesetzt'],
            ],
          },
          {
            type: 'hinweis',
            tone: 'info',
            title: 'Was ist das Archivbit?',
            text: 'Das Dateisystem markiert jede neue oder geänderte Datei mit dem **Archivbit**. Daran erkennt die Backup-Software, was zu sichern ist. Die differenzielle Sicherung lässt das Bit stehen – deshalb sichert sie Änderungen jeden Tag erneut. Moderne Software nutzt oft auch Zeitstempel oder Änderungsprotokolle.',
          },
        ],
      },
      {
        kicker: 'Durchgerechnet',
        title: 'Speicherbedarf einer Woche',
        blocks: [
          {
            type: 'text',
            text: 'Sonntag: Vollsicherung mit **200 GB**. Von Montag bis Freitag ändern sich täglich **10 GB** – jeden Tag andere Dateien. Gesichert wird jeden Abend.',
          },
          {
            type: 'schritte',
            steps: [
              {
                title: 'Inkrementell',
                text: 'Jeden Tag nur die Änderungen des Tages: 5 × 10 GB = 50 GB.',
                result: '200 GB + 50 GB = 250 GB',
              },
              {
                title: 'Differenziell',
                text: 'Jeden Tag alles seit Sonntag: 10 + 20 + 30 + 40 + 50 GB = 150 GB.',
                result: '200 GB + 150 GB = 350 GB',
              },
              {
                title: 'Vergleich',
                text: 'Differenziell braucht hier 100 GB mehr Speicher – dafür ist die Wiederherstellung einfacher.',
                result: 'Speicherplatz gegen Restore-Aufwand',
              },
            ],
          },
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'single',
              prompt:
                'Am Freitagabend fällt der Server **nach** der Sicherung aus. Wie viele Sicherungen brauchst du bei **differenzieller** Sicherung für die Wiederherstellung?',
              options: [
                '1 – nur die Differenz vom Freitag',
                '2 – Vollsicherung + Differenz vom Freitag',
                '5 – alle Differenzen von Montag bis Freitag',
                '6 – Vollsicherung + alle fünf Differenzen',
              ],
              answer: 1,
              explanation:
                'Die Freitags-Differenz enthält alle Änderungen seit Sonntag. Zusammen mit der Vollsicherung ist alles da. Bei inkrementeller Sicherung bräuchtest du 6 Sicherungen: Voll + 5 Inkremente.',
            },
          },
        ],
      },
      {
        kicker: 'Goldene Regel',
        title: 'Die 3-2-1-Regel',
        blocks: [
          {
            type: 'eselsbruecke',
            phrase: '3 Kopien auf 2 Medien, davon 1 außer Haus.',
            parts: [
              { key: '3', word: '3 Kopien', meaning: 'Original plus mindestens zwei Sicherungen' },
              {
                key: '2',
                word: '2 Medien',
                meaning: 'Zwei unterschiedliche Speichertypen, z. B. Festplatte und Band oder Cloud',
              },
              { key: '1', word: '1 außer Haus', meaning: 'Eine Kopie an einem anderen Standort, z. B. in der Cloud' },
            ],
            note: 'So übersteht mindestens eine Kopie auch Brand, Diebstahl oder einen Defekt.',
          },
          {
            type: 'hinweis',
            tone: 'achtung',
            text: 'Gegen Ransomware hilft zusätzlich eine **Offline-Kopie** (z. B. abgezogene Festplatte, Band) oder ein unveränderbarer Speicher. Sonst verschlüsselt der Angreifer das Backup gleich mit.',
          },
        ],
      },
      {
        kicker: 'Aufbewahren',
        title: 'Generationenprinzip: Großvater, Vater, Sohn',
        blocks: [
          {
            type: 'text',
            text: 'Damit du auch an **ältere Stände** kommst, werden die Sicherungsmedien nach einem festen Plan wiederverwendet:',
          },
          {
            type: 'tabelle',
            head: ['Generation', 'Rhythmus', 'Typische Aufbewahrung'],
            rows: [
              ['Sohn', 'täglich, z. B. Montag bis Donnerstag', 'eine Woche, dann überschrieben'],
              ['Vater', 'wöchentlich, z. B. freitags', 'etwa einen Monat'],
              ['Großvater', 'monatlich', 'z. B. ein Jahr oder länger'],
            ],
          },
          {
            type: 'merke',
            text: 'So kannst du auch einen Fehler beheben, der erst nach Wochen auffällt – z. B. eine unbemerkt beschädigte Datei.',
          },
        ],
      },
      {
        kicker: 'Stolpersteine',
        title: 'RAID ist kein Backup',
        blocks: [
          {
            type: 'aufdecken',
            prompt: 'Die Chefin meint: „Unser Server hat RAID 1 – ein Backup brauchen wir nicht.“ Was antwortest du?',
            answer:
              'RAID schützt nur vor dem **Ausfall einer Festplatte**. Löscht jemand eine Datei oder verschlüsselt Ransomware die Daten, passiert das auf **allen** Platten gleichzeitig. Gegen Brand, Diebstahl oder einen defekten Controller hilft RAID auch nicht. Ein Backup bleibt Pflicht.',
          },
          {
            type: 'merke',
            title: 'Restore testen',
            text: 'Ein Backup ist erst etwas wert, wenn die **Wiederherstellung regelmäßig getestet** wird. Sonst merkst du erst im Notfall, dass die Sicherung unvollständig war.',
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
              'Voll = alles. Inkrementell = seit der **letzten Sicherung**. Differenziell = seit der **letzten Vollsicherung**.',
              'Restore inkrementell: Voll + **alle** Inkremente. Restore differenziell: Voll + **letzte** Differenz.',
              '3-2-1-Regel: 3 Kopien, 2 Medien, 1 außer Haus.',
              'Generationenprinzip: Sohn (täglich), Vater (wöchentlich), Großvater (monatlich).',
              'RAID ist kein Backup – und nur ein getestetes Backup zählt.',
            ],
          },
          {
            type: 'hinweis',
            tone: 'pruefung',
            text: 'Beliebt sind Rechenaufgaben: Wie viel Speicher braucht eine Woche? Welche Sicherungen brauchst du für den Restore an Tag X? Skizziere die Woche als kleine Tabelle – dann passieren kaum Fehler.',
          },
        ],
      },
    ],
  },
  cards: [
    {
      id: 'k1',
      front: 'Was ist eine **Vollsicherung**?',
      back: 'Alle ausgewählten Daten werden komplett gesichert. Restore einfach (nur eine Sicherung), aber langsam und speicherintensiv.',
    },
    {
      id: 'k2',
      front: 'Was sichert eine **inkrementelle** Sicherung?',
      back: 'Nur die Änderungen seit der **letzten Sicherung** – egal, ob das eine Voll- oder eine inkrementelle Sicherung war.',
      hint: 'Seit wann?',
    },
    {
      id: 'k3',
      front: 'Was sichert eine **differenzielle** Sicherung?',
      back: 'Alle Änderungen seit der **letzten Vollsicherung**. Sie wächst daher von Tag zu Tag.',
      hint: 'Seit wann?',
    },
    {
      id: 'k4',
      front: 'Was brauchst du für den Restore bei **inkrementeller** Sicherung?',
      back: 'Die letzte Vollsicherung und **alle** Inkremente danach – in der richtigen Reihenfolge.',
    },
    {
      id: 'k5',
      front: 'Was brauchst du für den Restore bei **differenzieller** Sicherung?',
      back: 'Die letzte Vollsicherung und die **letzte** differenzielle Sicherung.',
    },
    {
      id: 'k6',
      front: 'Welche Rolle spielt das **Archivbit**?',
      back: 'Es markiert neue oder geänderte Dateien. Voll- und inkrementelle Sicherung setzen es zurück, die differenzielle lässt es stehen.',
    },
    {
      id: 'k7',
      front: 'Was besagt die **3-2-1-Regel**?',
      back: '3 Kopien der Daten, auf 2 unterschiedlichen Speichermedien, davon 1 Kopie außer Haus.',
    },
    {
      id: 'k8',
      front: 'Was ist das **Generationenprinzip**?',
      back: 'Großvater-Vater-Sohn: tägliche (Sohn), wöchentliche (Vater) und monatliche (Großvater) Sicherungen werden rotierend aufbewahrt – so kommst du auch an ältere Stände.',
    },
    {
      id: 'k9',
      front: 'Warum ist **RAID kein Backup**?',
      back: 'RAID schützt nur vor Plattenausfall. Löschungen, Ransomware oder Brand treffen alle Platten gleichzeitig.',
    },
    {
      id: 'k10',
      front: 'Wann ist ein Backup wirklich etwas wert?',
      back: 'Wenn die **Wiederherstellung regelmäßig getestet** wurde und funktioniert.',
    },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'single',
        prompt: 'Welche Sicherungsart sichert alle Daten, die sich **seit der letzten Vollsicherung** geändert haben?',
        options: ['Vollsicherung', 'Inkrementelle Sicherung', 'Differenzielle Sicherung', 'Spiegelung mit RAID 1'],
        answer: 2,
        explanation:
          'Differenziell = seit der letzten Vollsicherung. Inkrementell = seit der letzten Sicherung jeder Art. RAID ist gar keine Sicherung.',
      },
      {
        id: 'q2',
        type: 'multi',
        prompt:
          'Sonntag: Vollsicherung. Montag bis Freitag: jeden Abend eine inkrementelle Sicherung. Am **Donnerstagmittag** fällt der Server aus. Welche Sicherungen brauchst du? Wähle alle aus.',
        options: [
          'Vollsicherung vom Sonntag',
          'Inkrement vom Montag',
          'Inkrement vom Dienstag',
          'Inkrement vom Mittwoch',
          'Inkrement vom Donnerstag',
        ],
        answer: [0, 1, 2, 3],
        explanation:
          'Du brauchst die Vollsicherung und alle Inkremente danach. Das Donnerstags-Inkrement gibt es noch nicht – es läuft erst abends. Die Änderungen vom Donnerstagvormittag sind verloren.',
      },
      {
        id: 'q3',
        type: 'zahl',
        prompt:
          'Vollsicherung am Sonntag: 300 GB. Von Montag bis Freitag ändern sich täglich 20 GB (jeden Tag andere Dateien), gesichert wird **differenziell**. Wie viel Speicher belegen die Vollsicherung und alle differenziellen Sicherungen der Woche zusammen?',
        answer: 600,
        unit: 'GB',
        explanation:
          'Differenzen: 20 + 40 + 60 + 80 + 100 = 300 GB. Plus 300 GB Vollsicherung = 600 GB. Inkrementell wären es nur 300 + 5 × 20 = 400 GB.',
      },
      {
        id: 'q4',
        type: 'reihenfolge',
        prompt: 'Ordne die Strategien nach ihrem Speicherbedarf für eine Woche – vom kleinsten zum größten.',
        items: [
          'Sonntags voll, sonst inkrementell',
          'Sonntags voll, sonst differenziell',
          'Jeden Tag eine Vollsicherung',
        ],
        explanation:
          'Inkremente enthalten nur die Änderungen eines Tages. Differenzen wachsen täglich. Tägliche Vollsicherungen kopieren jedes Mal alles.',
      },
      {
        id: 'q5',
        type: 'wahr-falsch',
        prompt: 'Ein Server mit RAID 1 braucht kein zusätzliches Backup, weil die Daten ja doppelt vorhanden sind.',
        answer: false,
        explanation:
          'RAID 1 spiegelt auch Fehler sofort: Eine gelöschte oder verschlüsselte Datei ist auf beiden Platten weg. RAID erhöht die Verfügbarkeit, ersetzt aber kein Backup.',
      },
      {
        id: 'q6',
        type: 'zuordnung',
        prompt: 'Ordne die Generationen des Generationenprinzips dem passenden Sicherungsrhythmus zu.',
        pairs: [
          { left: 'Sohn', right: 'Tägliche Sicherung' },
          { left: 'Vater', right: 'Wöchentliche Sicherung' },
          { left: 'Großvater', right: 'Monatliche Sicherung' },
        ],
        explanation:
          'Je älter die Generation, desto seltener wird gesichert – und desto länger wird die Sicherung aufbewahrt.',
      },
      {
        id: 'q7',
        type: 'freitext',
        prompt: 'Erkläre die 3-2-1-Regel und nenne ein konkretes Beispiel für einen kleinen Betrieb.',
        modelAnswer:
          '**3** Kopien der Daten (Original + 2 Sicherungen) auf **2** unterschiedlichen Speichermedien, davon **1** Kopie außer Haus.\nBeispiel: Originaldaten auf dem Server, tägliches Backup auf ein NAS im Haus, zusätzlich eine verschlüsselte Kopie in einem Cloud-Speicher oder auf einem Band, das an einem anderen Ort lagert.',
        keywords: ['Kopien', 'Medien', 'außer Haus'],
        explanation:
          'Wichtig sind alle drei Zahlen mit ihrer Bedeutung und ein Beispiel, das wirklich zwei Medientypen und einen externen Standort enthält.',
      },
    ],
  },
};
