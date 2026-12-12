import type { Subtopic } from '../types';

// PLATZHALTER – Testinhalt (recherchiert), wird durch eigene Materialien ersetzt.
export const fragetechniken: Subtopic = {
  id: 'fragetechniken',
  title: 'Fragetechniken im Kundengespräch',
  summary: 'Mit offenen, geschlossenen und gezielten Fragen den echten Bedarf herausfinden.',
  status: 'platzhalter',
  relevance: 'hoch',
  goals: [
    'Du kannst offene, geschlossene, Alternativ-, Suggestiv- und Kontrollfragen erkennen und selbst formulieren.',
    'Du kannst erklären, warum Suggestivfragen in der Bedarfsermittlung schaden.',
    'Du kannst ein Beratungsgespräch nach dem Gesprächstrichter aufbauen.',
  ],
  sources: ['Allgemeines Fachwissen Gesprächsführung und Bedarfsermittlung im Verkaufsgespräch'],
  lesson: {
    slides: [
      {
        kicker: 'Einstieg',
        title: 'Was heißt eigentlich „schnell“?',
        blocks: [
          {
            type: 'text',
            text: 'Ein Kunde sagt: „Ich brauche einen **schnellen Laptop**.“ Klingt klar – ist es aber nicht. Mit den richtigen Fragen findest du heraus, was er wirklich braucht. Das nennt man **Bedarfsermittlung**.',
          },
          {
            type: 'beispiel',
            title: 'Drei Kunden, drei Bedeutungen',
            text: '- **Grafikerin:** starke Grafikkarte, großer Bildschirm\n- **Außendienst:** SSD für schnellen Start, langer Akku\n- **Controlling:** viel Arbeitsspeicher für große Excel-Dateien',
          },
        ],
      },
      {
        kicker: 'Grundlagen',
        title: 'Offene und geschlossene Fragen',
        blocks: [
          {
            type: 'vergleich',
            left: {
              title: 'Offene Fragen',
              subtitle: 'Der Kunde erzählt',
              points: [
                'Beginnen mit einem W-Wort: Was, Wie, Wofür …',
                '„Wofür nutzen Sie den Laptop?“',
                'Liefern viele Infos und Hintergründe',
                'Ideal für den Einstieg',
              ],
            },
            right: {
              title: 'Geschlossene Fragen',
              subtitle: 'Antwort: Ja oder Nein',
              points: [
                'Beginnen meist mit einem Verb: Haben, Brauchen, Soll …',
                '„Brauchen Sie einen HDMI-Anschluss?“',
                'Liefern schnelle, klare Antworten',
                'Ideal zum Klären und Festlegen',
              ],
            },
          },
          {
            type: 'merke',
            text: 'Offene Fragen **öffnen** das Gespräch, geschlossene Fragen **klären** Details. Viele geschlossene Fragen am Stück wirken allerdings wie ein Verhör.',
          },
        ],
      },
      {
        kicker: 'Frageart',
        title: 'Die Alternativfrage',
        blocks: [
          {
            type: 'definition',
            term: 'Alternativfrage',
            text: 'Eine Frage mit zwei oder mehr vorgegebenen Antwortmöglichkeiten. Sie hilft dem Kunden, sich zu **entscheiden**.',
          },
          {
            type: 'beispiel',
            text: '„Ist Ihnen ein geringes Gewicht wichtiger oder ein großer Bildschirm?“\n„Passt Ihnen die Lieferung am Dienstag oder am Donnerstag?“',
          },
          {
            type: 'hinweis',
            tone: 'tipp',
            text: 'Stell Alternativfragen erst, wenn du den Bedarf kennst. Sonst fallen gute Lösungen weg, die gar nicht zur Auswahl standen.',
          },
        ],
      },
      {
        kicker: 'Finger weg',
        title: 'Die Suggestivfrage',
        blocks: [
          {
            type: 'definition',
            term: 'Suggestivfrage',
            text: 'Eine Frage, die dem Gegenüber die gewünschte Antwort schon in den Mund legt. Typische Signalwörter: *doch*, *sicher*, *bestimmt*, *nicht wahr?*, *oder?*',
          },
          {
            type: 'beispiel',
            text: '„Sie wollen doch sicher auch die Garantieverlängerung, oder?“',
          },
          {
            type: 'hinweis',
            tone: 'achtung',
            title: 'Warum vermeiden?',
            text: 'Du erfährst nicht den echten Bedarf. Der Kunde fühlt sich gedrängt – und ist später mit dem Kauf unzufrieden.',
          },
        ],
      },
      {
        kicker: 'Kurz gecheckt',
        title: 'Welche Frage passt?',
        blocks: [
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'single',
              prompt: 'Welche Frage ist eine **Alternativfrage**?',
              options: [
                '„Wie arbeiten Sie im Homeoffice?“',
                '„Möchten Sie das Notebook mit oder ohne Dockingstation?“',
                '„Sie brauchen doch sicher eine Dockingstation, oder?“',
                '„Brauchen Sie eine Dockingstation?“',
              ],
              answer: 1,
              explanation:
                'Die Alternativfrage gibt zwei Möglichkeiten zur Auswahl vor. „Wie …?“ ist offen, „Brauchen Sie …?“ ist geschlossen, und „doch sicher … oder?“ ist suggestiv.',
            },
          },
        ],
      },
      {
        kicker: 'Frageart',
        title: 'Die Kontrollfrage',
        blocks: [
          {
            type: 'definition',
            term: 'Kontrollfrage (Rückfrage)',
            text: 'Du gibst mit eigenen Worten wieder, was du verstanden hast (**paraphrasieren**), und lässt es dir bestätigen.',
          },
          {
            type: 'beispiel',
            text: '„Habe ich Sie richtig verstanden: Sie arbeiten oft im Zug, brauchen mindestens acht Stunden Akku und öffnen große Excel-Dateien?“',
          },
          {
            type: 'merke',
            text: 'Kontrollfragen decken Missverständnisse auf, **bevor** du ein Angebot schreibst. Das spart dir später Ärger und Nacharbeit.',
          },
        ],
      },
      {
        kicker: 'Strategie',
        title: 'Der Gesprächstrichter',
        blocks: [
          {
            type: 'text',
            text: 'Wie ein Trichter: oben weit, unten eng. Du fragst erst breit und grenzt dann Schritt für Schritt ein.',
          },
          {
            type: 'schritte',
            steps: [
              {
                title: 'Öffnen',
                text: 'Offene Fragen zu Situation und Ziel: „Wofür nutzen Sie den Laptop hauptsächlich?“',
                result: 'Einsatzzweck klar',
              },
              {
                title: 'Vertiefen',
                text: 'Gezielte offene Fragen: „Was dauert Ihnen am alten Gerät zu lange?“',
                result: 'Probleme bekannt',
              },
              {
                title: 'Eingrenzen',
                text: 'Geschlossene und Alternativfragen: „Brauchen Sie zwei Monitore?“ – „Lieber 14 oder 16 Zoll?“',
                result: 'Anforderungen fest',
              },
              {
                title: 'Absichern',
                text: 'Kontrollfrage: „Habe ich Sie richtig verstanden, dass …?“',
                result: 'Bedarf bestätigt',
              },
            ],
          },
        ],
      },
      {
        kicker: 'Überblick',
        title: 'Welche Frage wann?',
        blocks: [
          {
            type: 'tabelle',
            head: ['Frageart', 'Wozu?', 'Wann in der Bedarfsermittlung?'],
            rows: [
              ['Offene Frage', 'Infos sammeln, Kunde erzählt', 'Zu Beginn'],
              ['Geschlossene Frage', 'Details klären, festlegen', 'Beim Eingrenzen'],
              ['Alternativfrage', 'Entscheidung erleichtern', 'Gegen Ende'],
              ['Kontrollfrage', 'Verständnis absichern', 'Zum Abschluss, vor dem Angebot'],
              ['Suggestivfrage', 'Antwort vorgeben', 'Gar nicht'],
            ],
          },
        ],
      },
      {
        kicker: 'Selbst denken',
        title: 'Erst überlegen, dann aufdecken',
        blocks: [
          {
            type: 'aufdecken',
            prompt:
              'Eine Kundin sagt: „Unser Drucker ist zu langsam, wir brauchen einen neuen.“ Formuliere zwei **offene Fragen** für die Bedarfsermittlung.',
            answer:
              'z. B.\n- „Was drucken Sie im Alltag hauptsächlich?“\n- „Wann genau ist Ihnen der Drucker zu langsam?“\n- „Wie viele Personen drucken über das Gerät?“\nJede Frage beginnt mit einem **W-Wort** und lässt sich nicht mit Ja oder Nein beantworten.',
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
              '**Offene Fragen** (W-Fragen) öffnen das Gespräch und liefern Infos.',
              '**Geschlossene** und **Alternativfragen** klären Details und führen zur Entscheidung.',
              '**Suggestivfragen** vermeidest du – sie verfälschen den Bedarf.',
              '**Kontrollfragen** sichern ab, dass du richtig verstanden hast.',
            ],
          },
          {
            type: 'hinweis',
            tone: 'pruefung',
            text: 'Typisch: Du sollst zu einer Situation **Fragen formulieren** und die Frageart nennen. Schreib jede Frage wörtlich in Anführungszeichen – bei offenen Fragen mit dem W-Wort am Anfang.',
          },
        ],
      },
    ],
  },
  cards: [
    {
      id: 'k1',
      front: 'Woran erkennst du eine **offene Frage**?',
      back: 'Sie beginnt mit einem W-Wort (Was, Wie, Wofür …) und lässt sich nicht mit Ja oder Nein beantworten.',
    },
    {
      id: 'k2',
      front: 'Wofür eignen sich **offene Fragen** im Kundengespräch?',
      back: 'Für den Einstieg in die Bedarfsermittlung: Der Kunde erzählt von Situation, Zielen und Problemen.',
    },
    {
      id: 'k3',
      front: 'Woran erkennst du eine **geschlossene Frage**?',
      back: 'Sie beginnt meist mit einem Verb (Haben, Brauchen, Soll …) und wird mit Ja oder Nein beantwortet.',
    },
    {
      id: 'k4',
      front: 'Vor- und Nachteil **geschlossener Fragen**?',
      back: 'Vorteil: schnelle, eindeutige Antworten. Nachteil: kaum Zusatzinfos – viele am Stück wirken wie ein Verhör.',
    },
    {
      id: 'k5',
      front: 'Was ist eine **Alternativfrage**?',
      back: 'Eine Frage mit vorgegebenen Antwortmöglichkeiten, z. B. „Lieber 14 oder 16 Zoll?“ Sie erleichtert die Entscheidung.',
    },
    {
      id: 'k6',
      front: 'Was ist eine **Suggestivfrage**?',
      back: 'Eine Frage, die die Antwort schon vorgibt, z. B. „Sie wollen doch sicher auch …, oder?“',
      hint: 'Signalwörter: doch, sicher, bestimmt',
    },
    {
      id: 'k7',
      front: 'Warum gehören Suggestivfragen nicht in die **Bedarfsermittlung**?',
      back: 'Du erfährst nicht den echten Bedarf, der Kunde fühlt sich gedrängt und ist am Ende unzufrieden.',
    },
    {
      id: 'k8',
      front: 'Was ist eine **Kontrollfrage**?',
      back: 'Du fasst mit eigenen Worten zusammen und lässt es bestätigen: „Habe ich Sie richtig verstanden, dass …?“',
    },
    {
      id: 'k9',
      front: 'Wie funktioniert der **Gesprächstrichter**?',
      back: 'Öffnen (offene Fragen) → vertiefen → eingrenzen (geschlossene und Alternativfragen) → absichern (Kontrollfrage).',
    },
    {
      id: 'k10',
      front: 'Warum können **Warum-Fragen** heikel sein?',
      back: 'Sie klingen schnell nach Vorwurf und setzen unter Rechtfertigungsdruck. Oft besser: „Wofür …?“ oder „Wozu …?“',
    },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'zuordnung',
        prompt: 'Ordne jeder Frage aus einem Laptop-Beratungsgespräch die passende Frageart zu.',
        pairs: [
          { left: '„Wofür nutzen Sie den Laptop hauptsächlich?“', right: 'Offene Frage' },
          { left: '„Brauchen Sie einen HDMI-Anschluss?“', right: 'Geschlossene Frage' },
          { left: '„Lieber mit 14 oder mit 16 Zoll?“', right: 'Alternativfrage' },
          { left: '„Sie nehmen doch sicher das stärkere Modell, oder?“', right: 'Suggestivfrage' },
          { left: '„Habe ich richtig verstanden, dass Sie viel im Zug arbeiten?“', right: 'Kontrollfrage' },
        ],
        explanation:
          'W-Wort = offen, Ja/Nein = geschlossen, zwei Möglichkeiten = Alternativfrage, „doch sicher … oder?“ = Suggestivfrage, eigene Zusammenfassung zum Bestätigen = Kontrollfrage.',
      },
      {
        id: 'q2',
        type: 'single',
        prompt: 'Ein Kunde sagt: „Ich brauche einen schnellen Laptop.“ Mit welcher Frage startest du die Bedarfsermittlung am besten?',
        options: [
          '„Wofür möchten Sie den Laptop hauptsächlich nutzen?“',
          '„Soll er 32 GB Arbeitsspeicher haben?“',
          '„Sie nehmen doch sicher das Gaming-Modell, oder?“',
          '„Möchten Sie Marke A oder Marke B?“',
        ],
        answer: 0,
        explanation:
          'Am Anfang brauchst du Informationen. Eine offene Frage lässt den Kunden erzählen, was „schnell“ für ihn bedeutet.',
      },
      {
        id: 'q3',
        type: 'wahr-falsch',
        prompt: 'Geschlossene Fragen sind im Kundengespräch grundsätzlich falsch.',
        answer: false,
        explanation:
          'Geschlossene Fragen sind wichtig, um Details zu klären und Entscheidungen festzuhalten – nur nicht zum Einstieg und nicht ausschließlich.',
      },
      {
        id: 'q4',
        type: 'multi',
        prompt: 'Welche Fragen sind **Suggestivfragen**? Wähle alle passenden aus.',
        options: [
          '„Sie möchten doch bestimmt gleich eine Tasche dazu, oder?“',
          '„Wie wichtig ist Ihnen eine lange Garantie?“',
          '„Ein Profi wie Sie braucht doch sicher zwei Monitore?“',
          '„Arbeiten Sie mit zwei Monitoren?“',
          '„Cloud-Speicher ist doch viel praktischer, nicht wahr?“',
        ],
        answer: [0, 2, 4],
        explanation:
          'Signalwörter wie „doch“, „sicher“, „bestimmt“, „nicht wahr?“ oder ein angehängtes „oder?“ legen dem Kunden die Antwort in den Mund.',
      },
      {
        id: 'q5',
        type: 'reihenfolge',
        prompt: 'Bringe die Phasen des Gesprächstrichters in die richtige Reihenfolge.',
        items: [
          'Mit offenen Fragen die Situation erfassen',
          'Mit gezielten Fragen Details vertiefen',
          'Mit geschlossenen und Alternativfragen eingrenzen',
          'Mit einer Kontrollfrage das Ergebnis absichern',
        ],
        explanation: 'Der Trichter geht vom Groben ins Detail: erst breit fragen, dann eingrenzen und zum Schluss absichern.',
      },
      {
        id: 'q6',
        type: 'single',
        prompt: 'Wozu dient eine **Kontrollfrage** am Ende der Bedarfsermittlung?',
        options: [
          'Du prüfst, ob du den Kunden richtig verstanden hast.',
          'Du testest, ob der Kunde Fachbegriffe kennt.',
          'Du lenkst den Kunden zum teuersten Angebot.',
          'Du beendest das Gespräch möglichst schnell.',
        ],
        answer: 0,
        explanation:
          'Mit der Kontrollfrage fasst du den Bedarf zusammen und lässt ihn bestätigen. So deckst du Missverständnisse auf, bevor du ein Angebot schreibst.',
      },
      {
        id: 'q7',
        type: 'freitext',
        prompt:
          'Formuliere die Suggestivfrage „Sie brauchen doch bestimmt das große Office-Paket, oder?“ als offene Frage um. Begründe kurz, warum das besser ist.',
        modelAnswer:
          'z. B. „Mit welchen Office-Programmen arbeiten Sie im Alltag?“\nBesser, weil der Kunde frei antworten kann. So erfährst du den **echten Bedarf**, und er fühlt sich nicht zum Kauf gedrängt.',
        keywords: ['offen', 'Bedarf', 'frei'],
        explanation:
          'Eine offene Frage beginnt mit einem W-Wort und gibt keine Antwort vor. Der Kunde sagt selbst, was er braucht.',
      },
    ],
  },
};
