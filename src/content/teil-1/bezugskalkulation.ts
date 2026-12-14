// PLATZHALTER – Lernziele aus Unterrichtsunterlagen (Teams, Stand 2026-12-12), Stoff überwiegend aus
// Allgemeinwissen in eigenen Worten erstellt, fachlich noch ungeprüft. Alle Rechenbeispiele mit eigenen Zahlen.
import type { Subtopic } from '../types';

export const bezugskalkulation: Subtopic = {
  id: 'bezugskalkulation',
  title: 'Handelskalkulation',
  summary: 'Vom Listeneinkaufspreis zum Verkaufspreis: vorwärts, rückwärts, Differenz – und Stundensätze.',
  status: 'platzhalter',
  relevance: 'hoch',
  goals: [
    'Du kannst den Bezugspreis einer Ware mit Rabatt, Skonto und Bezugskosten berechnen.',
    'Du kannst eine Vorwärts-, Rückwärts- und Differenzkalkulation berechnen.',
    'Du kannst den Unterschied zwischen Vorwärts-, Rückwärts- und Differenzkalkulation erklären.',
    'Du kannst eine Stundensatzkalkulation für Dienstleistungen durchführen.',
  ],
  sources: [
    'Unterricht LF2, Kann-Liste Handelskalkulation (Stand 2025-10-30)',
    'Unterricht LF2, Kann-Liste Lernfeld 2 (Stand 2025-11-04)',
    'Unterricht LF2, Lernzettel Prüfungsvorbereitung, Abschnitt Kalkulation & Kosten (Stand 2026-03-02)',
    'Allgemeines Fachwissen (Handelskalkulation)',
    'Rechenbeispiele mit eigenen Zahlen',
  ],
  lesson: {
    slides: [
      {
        kicker: 'Einstieg',
        title: 'Was darf das Notebook kosten?',
        blocks: [
          {
            type: 'text',
            text: 'Dein Betrieb kauft Notebooks beim Großhändler ein und verkauft sie an Firmenkunden weiter. Der Verkaufspreis muss **alle Kosten decken** und einen **Gewinn** bringen. Wie du ihn berechnest, zeigt die **Handelskalkulation**.',
          },
          {
            type: 'tabelle',
            head: ['Teil', 'Von … nach …', 'Was passiert?'],
            rows: [
              ['Bezugskalkulation', 'Listeneinkaufspreis → Bezugspreis', 'Rabatt und Skonto abziehen, Bezugskosten addieren'],
              ['Handlungskosten und Gewinn', 'Bezugspreis → Barverkaufspreis', 'Eigene Kosten und Gewinn aufschlagen'],
              ['Verkaufskalkulation', 'Barverkaufspreis → Listenverkaufspreis', 'Kundenskonto und Kundenrabatt einrechnen'],
            ],
            caption: 'Die Handelskalkulation im Überblick',
          },
        ],
      },
      {
        kicker: 'Teil 1',
        title: 'Bezugskalkulation: Was kostet uns die Ware?',
        blocks: [
          {
            type: 'liste',
            style: 'nummern',
            items: [
              '**Listeneinkaufspreis** (Preis laut Angebot des Lieferers)',
              '− **Liefererrabatt** (in % vom Listeneinkaufspreis)',
              '= **Zieleinkaufspreis**',
              '− **Liefererskonto** (in % vom Zieleinkaufspreis)',
              '= **Bareinkaufspreis**',
              '+ **Bezugskosten** (z. B. Versand, Verpackung, Versicherung)',
              '= **Bezugspreis** (Einstandspreis)',
            ],
          },
          {
            type: 'merke',
            text: 'Jeder Prozentwert bezieht sich auf die Zeile **direkt darüber**: Rabatt auf den Listeneinkaufspreis, Skonto auf den Zieleinkaufspreis.',
          },
        ],
      },
      {
        kicker: 'Beispiel 1',
        title: 'Bezugspreis für ein Notebook',
        blocks: [
          {
            type: 'text',
            text: 'Ein Großhändler bietet ein Notebook für **900,00 €** netto an. Er gewährt **15 % Rabatt** und **2 % Skonto** bei Zahlung innerhalb von 10 Tagen. Für Versand und Verpackung fallen **10,30 €** je Gerät an.',
          },
          {
            type: 'schritte',
            title: 'Bezugskalkulation je Gerät',
            steps: [
              { title: 'Listeneinkaufspreis', text: 'Laut Angebot.', result: '900,00 €' },
              { title: 'Liefererrabatt abziehen', text: '15 % von 900,00 € = 135,00 €', result: 'Zieleinkaufspreis: 765,00 €' },
              { title: 'Liefererskonto abziehen', text: '2 % von 765,00 € = 15,30 €', result: 'Bareinkaufspreis: 749,70 €' },
              { title: 'Bezugskosten addieren', text: '749,70 € + 10,30 €', result: 'Bezugspreis: 760,00 €' },
            ],
          },
        ],
      },
      {
        kicker: 'Teil 2',
        title: 'Handlungskosten und Gewinn',
        blocks: [
          {
            type: 'definition',
            term: 'Handlungskosten',
            text: 'Kosten des laufenden Betriebs, die keiner einzelnen Ware direkt zuzuordnen sind: Miete, Strom, Gehälter der Verwaltung, Werbung. Sie werden als **Handlungskostenzuschlag** in % auf den Bezugspreis aufgeschlagen.',
          },
          {
            type: 'text',
            text: '**Bezugspreis + Handlungskosten = Selbstkosten.** Darauf kommt der **Gewinnzuschlag** in % der Selbstkosten. Er belohnt das Risiko des Unternehmens. Ergebnis: der **Barverkaufspreis**.',
          },
          {
            type: 'hinweis',
            tone: 'info',
            text: 'Den Zuschlagssatz ermittelt der Betrieb aus dem Vorjahr: Handlungskosten ÷ Wareneinsatz × 100. Beispiel: 150.000 € ÷ 600.000 € × 100 = 25 %.',
          },
        ],
      },
      {
        kicker: 'Teil 3',
        title: 'Kundenskonto und Kundenrabatt „im Hundert“',
        blocks: [
          {
            type: 'text',
            text: 'Der Kunde zieht Rabatt und Skonto später vom **Listenverkaufspreis** bzw. vom **Zielverkaufspreis** ab. Diese Preise kennst du aber noch nicht. Der Barverkaufspreis ist also schon der **verminderte** Wert.',
          },
          {
            type: 'beispiel',
            title: 'So rechnest du',
            text: 'Kundenskonto 2 %: Der Barverkaufspreis entspricht **98 %** des Zielverkaufspreises.\nZielverkaufspreis = Barverkaufspreis ÷ 0,98\nKundenrabatt 5 %: Listenverkaufspreis = Zielverkaufspreis ÷ 0,95',
          },
          {
            type: 'hinweis',
            tone: 'achtung',
            title: 'Typischer Fehler',
            text: 'Nicht einfach 2 % vom Barverkaufspreis **aufschlagen**. Dann ist der Preis zu niedrig, und nach dem Skontoabzug fehlt dir Geld.',
          },
        ],
      },
      {
        kicker: 'Beispiel 2',
        title: 'Vorwärtskalkulation bis zum Listenverkaufspreis',
        blocks: [
          {
            type: 'text',
            text: 'Bezugspreis aus Beispiel 1: **760,00 €**. Der Betrieb rechnet mit **40 % Handlungskosten**, **12 % Gewinn**, **2 % Kundenskonto** und **5 % Kundenrabatt**. Dazu kommen **19 % Umsatzsteuer**.',
          },
          {
            type: 'schritte',
            title: 'Vorwärtskalkulation je Gerät',
            steps: [
              { title: 'Handlungskosten', text: '40 % von 760,00 € = 304,00 €', result: 'Selbstkosten: 1.064,00 €' },
              { title: 'Gewinn', text: '12 % von 1.064,00 € = 127,68 €', result: 'Barverkaufspreis: 1.191,68 €' },
              {
                title: 'Kundenskonto im Hundert',
                text: '1.191,68 € ÷ 0,98 = 1.216,00 € (Skonto: 2 % von 1.216,00 € = 24,32 €)',
                result: 'Zielverkaufspreis: 1.216,00 €',
              },
              {
                title: 'Kundenrabatt im Hundert',
                text: '1.216,00 € ÷ 0,95 = 1.280,00 € (Rabatt: 5 % von 1.280,00 € = 64,00 €)',
                result: 'Listenverkaufspreis netto: 1.280,00 €',
              },
              { title: 'Umsatzsteuer', text: '19 % von 1.280,00 € = 243,20 €', result: 'Listenverkaufspreis brutto: 1.523,20 €' },
            ],
          },
          {
            type: 'hinweis',
            tone: 'tipp',
            text: 'Firmenkunden bekommen meist Nettopreise genannt. Die Umsatzsteuer rechnest du nur ein, wenn die Aufgabe einen Bruttopreis verlangt.',
          },
        ],
      },
      {
        kicker: 'Kurz gecheckt',
        title: 'Im Hundert rechnen',
        blocks: [
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'zahl',
              prompt:
                'Der Barverkaufspreis einer Dockingstation beträgt **490,00 €**. Der Kunde darf **2 % Skonto** abziehen. Wie hoch ist der **Zielverkaufspreis**?',
              answer: 500,
              tolerance: 0.01,
              unit: '€',
              explanation:
                '490,00 € sind 98 % des Zielverkaufspreises: 490,00 € ÷ 0,98 = 500,00 €. Probe: 500,00 € − 2 % (10,00 €) = 490,00 €.',
            },
          },
        ],
      },
      {
        kicker: 'Rückwärtskalkulation',
        title: 'Der Markt gibt den Preis vor',
        blocks: [
          {
            type: 'text',
            text: 'Ein Konkurrent verkauft ein Business-Notebook für **1.500,00 €** netto. Mehr kannst du nicht verlangen. Wie viel darf das Gerät **im Einkauf höchstens kosten**? Du rechnest das Schema von unten nach oben – und kehrst jede Rechenart um.',
          },
          {
            type: 'text',
            text: '**Werte:** 10 % Kundenrabatt, 2 % Kundenskonto, 8 % Gewinn, 25 % Handlungskosten, 10,00 € Bezugskosten, 3 % Liefererskonto, 20 % Liefererrabatt.',
          },
          {
            type: 'schritte',
            title: 'Rückwärtskalkulation je Gerät',
            steps: [
              { title: 'Kundenrabatt abziehen', text: '1.500,00 € − 10 % (150,00 €)', result: 'Zielverkaufspreis: 1.350,00 €' },
              { title: 'Kundenskonto abziehen', text: '1.350,00 € − 2 % (27,00 €)', result: 'Barverkaufspreis: 1.323,00 €' },
              { title: 'Gewinn herausrechnen', text: '1.323,00 € ÷ 1,08 (Gewinn 98,00 €)', result: 'Selbstkosten: 1.225,00 €' },
              { title: 'Handlungskosten herausrechnen', text: '1.225,00 € ÷ 1,25 (Handlungskosten 245,00 €)', result: 'Bezugspreis: 980,00 €' },
              { title: 'Bezugskosten abziehen', text: '980,00 € − 10,00 €', result: 'Bareinkaufspreis: 970,00 €' },
              { title: 'Liefererskonto einrechnen', text: '970,00 € ÷ 0,97 (Skonto 30,00 €)', result: 'Zieleinkaufspreis: 1.000,00 €' },
              { title: 'Liefererrabatt einrechnen', text: '1.000,00 € ÷ 0,80 (Rabatt 250,00 €)', result: 'Höchster Listeneinkaufspreis: 1.250,00 €' },
            ],
          },
        ],
      },
      {
        kicker: 'Differenzkalkulation',
        title: 'Lohnt sich das Geschäft noch?',
        blocks: [
          {
            type: 'text',
            text: 'Einkaufs- **und** Verkaufspreis stehen fest. Du rechnest von oben **vorwärts** bis zu den Selbstkosten und von unten **rückwärts** bis zum Barverkaufspreis. Die **Differenz** ist der Gewinn.',
          },
          {
            type: 'text',
            text: '**Einkauf:** Listeneinkaufspreis 800,00 €, 10 % Rabatt, 2 % Skonto, 14,40 € Bezugskosten (zufällig so hoch wie der Skonto), 25 % Handlungskosten.\n**Verkauf:** Listenverkaufspreis 1.100,00 € netto, 10 % Kundenrabatt, 2 % Kundenskonto.',
          },
          {
            type: 'schritte',
            title: 'Differenzkalkulation je Gerät',
            steps: [
              {
                title: 'Vorwärts bis zu den Selbstkosten',
                text: '800,00 € − 80,00 € = 720,00 €; − 14,40 € Skonto = 705,60 €; + 14,40 € Bezugskosten = 720,00 €; + 25 % (180,00 €)',
                result: 'Selbstkosten: 900,00 €',
              },
              {
                title: 'Rückwärts bis zum Barverkaufspreis',
                text: '1.100,00 € − 10 % (110,00 €) = 990,00 €; − 2 % (19,80 €)',
                result: 'Barverkaufspreis: 970,20 €',
              },
              { title: 'Gewinn in Euro', text: '970,20 € − 900,00 €', result: 'Gewinn: 70,20 €' },
              { title: 'Gewinn in Prozent', text: '70,20 € ÷ 900,00 € × 100 (bezogen auf die Selbstkosten)', result: 'Gewinnzuschlag: 7,8 %' },
            ],
          },
        ],
      },
      {
        kicker: 'Vergleich',
        title: 'Drei Verfahren – welches wann?',
        blocks: [
          {
            type: 'tabelle',
            head: ['Verfahren', 'Gegeben', 'Gesucht', 'Typische Situation'],
            rows: [
              ['Vorwärtskalkulation', 'Einkaufspreis', 'Verkaufspreis', 'Neues Produkt ins Sortiment aufnehmen'],
              ['Rückwärtskalkulation', 'Verkaufspreis', 'Höchster Einkaufspreis', 'Markt oder Konkurrenz bestimmt den Preis'],
              ['Differenzkalkulation', 'Einkaufs- und Verkaufspreis', 'Gewinn', 'Beide Preise liegen fest, z. B. Preisbindung'],
            ],
          },
          {
            type: 'aufdecken',
            prompt: 'Bei der Rückwärtskalkulation teilst du den Barverkaufspreis durch 1,08, um 8 % Gewinn herauszurechnen. Warum ziehst du nicht einfach 8 % ab?',
            answer:
              'Der Gewinn wurde **auf die Selbstkosten** aufgeschlagen. Der Barverkaufspreis ist also 108 % der Selbstkosten. Ziehst du 8 % vom Barverkaufspreis ab, nimmst du die falsche Bezugsgröße und landest zu niedrig: 1.323,00 € − 8 % = 1.217,16 € statt richtig 1.225,00 €.',
          },
        ],
      },
      {
        kicker: 'Dienstleistungen',
        title: 'Stundensatzkalkulation',
        blocks: [
          {
            type: 'text',
            text: 'Für Support oder Einrichtung verkaufst du keine Ware, sondern **Arbeitszeit**. Der Stundensatz muss die Kosten der Fachkraft und ihren Anteil an den Gemeinkosten decken. Wichtig: Nur **fakturierbare** Stunden zählen – also Stunden, die du Kunden in Rechnung stellen kannst.',
          },
          {
            type: 'schritte',
            title: 'Stundensatz für eine Technikerin im Außendienst',
            steps: [
              {
                title: 'Jährliche Kosten ermitteln',
                text: 'Personalkosten 58.000 € (Gehalt plus Arbeitgeberanteile) + anteilige Gemeinkosten 14.800 € (Fahrzeug, Werkzeug, Büro)',
                result: '72.800 € pro Jahr',
              },
              {
                title: 'Fakturierbare Stunden',
                text: 'Urlaub, Krankheit, Fortbildung und Fahrzeiten sind schon abgezogen.',
                result: '1.400 Stunden pro Jahr',
              },
              { title: 'Kosten je Stunde', text: '72.800 € ÷ 1.400 h', result: '52,00 € pro Stunde' },
              { title: 'Gewinnzuschlag 15 %', text: '52,00 € + 7,80 €', result: 'Stundensatz netto: 59,80 €' },
              { title: 'Anwendung', text: 'Ein Einsatz von 3,5 Stunden: 3,5 × 59,80 €', result: '209,30 € netto' },
            ],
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
              'Einkauf: Rabatt vom Listeneinkaufspreis, Skonto vom Zieleinkaufspreis, dann Bezugskosten addieren.',
              'Handlungskosten in % vom Bezugspreis, Gewinn in % von den Selbstkosten.',
              'Kundenskonto und Kundenrabatt **im Hundert**: durch 0,98 bzw. (1 − Rabattsatz) teilen.',
              '**Vorwärts** sucht den Verkaufspreis, **rückwärts** den Einkaufspreis, **Differenz** den Gewinn.',
              'Stundensatz = Jahreskosten ÷ fakturierbare Stunden, plus Gewinnzuschlag.',
            ],
          },
          {
            type: 'hinweis',
            tone: 'pruefung',
            text: 'Schreib das Schema Zeile für Zeile auf und notiere bei jedem Prozentsatz, **worauf** er sich bezieht. Rechne Zwischenergebnisse auf zwei Nachkommastellen und mach am Ende eine Probe.',
          },
        ],
      },
    ],
  },
  cards: [
    {
      id: 'k1',
      front: 'Nenne die Schritte der **Bezugskalkulation** in der richtigen Reihenfolge.',
      back: 'Listeneinkaufspreis − Liefererrabatt = Zieleinkaufspreis − Liefererskonto = Bareinkaufspreis + Bezugskosten = Bezugspreis.',
    },
    {
      id: 'k2',
      front: 'Worauf bezieht sich der **Liefererskonto**?',
      back: 'Auf den Zieleinkaufspreis, also den Preis nach Abzug des Rabatts.',
    },
    {
      id: 'k3',
      front: 'Was sind **Bezugskosten**?',
      back: 'Kosten, die beim Beschaffen der Ware zusätzlich anfallen, z. B. Fracht, Verpackung, Transportversicherung.',
    },
    {
      id: 'k4',
      front: 'Was decken die **Handlungskosten**?',
      back: 'Die allgemeinen Kosten des Betriebs, z. B. Miete, Strom, Verwaltungsgehälter, Werbung. Sie werden in % auf den Bezugspreis aufgeschlagen.',
    },
    {
      id: 'k5',
      front: 'Wie kommst du vom **Barverkaufspreis** zum **Zielverkaufspreis** (Kundenskonto 3 %)?',
      back: 'Im Hundert rechnen: Barverkaufspreis ÷ 0,97. Der Barverkaufspreis ist nur 97 % des Zielverkaufspreises.',
    },
    {
      id: 'k6',
      front: 'Worin unterscheiden sich **Vorwärts-** und **Rückwärtskalkulation**?',
      back: 'Vorwärts: Einkaufspreis gegeben, Verkaufspreis gesucht. Rückwärts: Verkaufspreis gegeben (z. B. durch die Konkurrenz), höchster Einkaufspreis gesucht.',
    },
    {
      id: 'k7',
      front: 'Wann nutzt du die **Differenzkalkulation**?',
      back: 'Wenn Einkaufs- und Verkaufspreis feststehen. Du ermittelst, wie viel Gewinn übrig bleibt: Barverkaufspreis − Selbstkosten.',
    },
    {
      id: 'k8',
      front: 'Worauf bezieht sich der **Gewinnzuschlag** in Prozent?',
      back: 'Auf die Selbstkosten (Bezugspreis + Handlungskosten).',
    },
    {
      id: 'k9',
      front: 'Wie berechnest du einen **Stundensatz** für eine Dienstleistung?',
      back: 'Jährliche Kosten (Personal plus anteilige Gemeinkosten) ÷ fakturierbare Stunden = Kosten je Stunde. Darauf kommt der Gewinnzuschlag.',
      hint: 'Warum nicht alle bezahlten Arbeitsstunden?',
    },
    {
      id: 'k10',
      front: 'Was sind **fakturierbare Stunden**?',
      back: 'Stunden, die einem Kunden in Rechnung gestellt werden können. Urlaub, Krankheit, Fortbildung und interne Arbeiten zählen nicht dazu.',
    },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'zahl',
        prompt:
          'Ein Lieferer bietet einen Monitor für **1.200,00 €** an. Er gewährt **10 % Rabatt** und **2 % Skonto**. Die Bezugskosten betragen **15,00 €**. Berechne den **Bezugspreis**.',
        answer: 1073.4,
        tolerance: 0.01,
        unit: '€',
        explanation:
          '1.200,00 € − 120,00 € = 1.080,00 € (Zieleinkaufspreis). 2 % davon sind 21,60 €, bleibt 1.058,40 € (Bareinkaufspreis). Plus 15,00 € Bezugskosten = 1.073,40 €.',
      },
      {
        id: 'q2',
        type: 'zahl',
        prompt:
          'Der Barverkaufspreis eines Notebooks beträgt **882,00 €**. Der Kunde erhält **2 % Skonto** und **10 % Rabatt**. Berechne den **Listenverkaufspreis** (netto).',
        answer: 1000,
        tolerance: 0.01,
        unit: '€',
        hint: 'Beides im Hundert rechnen.',
        explanation:
          '882,00 € ÷ 0,98 = 900,00 € (Zielverkaufspreis). 900,00 € ÷ 0,90 = 1.000,00 € (Listenverkaufspreis). Wer stattdessen 2 % und 10 % aufschlägt, landet bei nur 989,60 €.',
      },
      {
        id: 'q3',
        type: 'reihenfolge',
        prompt: 'Bringe die Stufen der **Vorwärtskalkulation** ab dem Bezugspreis in die richtige Reihenfolge.',
        items: ['Bezugspreis', 'Selbstkosten', 'Barverkaufspreis', 'Zielverkaufspreis', 'Listenverkaufspreis'],
        explanation:
          'Bezugspreis + Handlungskosten = Selbstkosten, + Gewinn = Barverkaufspreis, + Kundenskonto = Zielverkaufspreis, + Kundenrabatt = Listenverkaufspreis.',
      },
      {
        id: 'q4',
        type: 'zuordnung',
        prompt: 'Ordne jeder Situation das passende Kalkulationsverfahren zu.',
        pairs: [
          { left: 'Ein neues Headset soll ins Sortiment. Der Einkaufspreis ist bekannt.', right: 'Vorwärtskalkulation' },
          {
            left: 'Ein Onlineshop verkauft ein Notebook deutlich billiger. Wie viel darfst du im Einkauf höchstens zahlen?',
            right: 'Rückwärtskalkulation',
          },
          {
            left: 'Einkaufspreis und vom Hersteller empfohlener Verkaufspreis stehen fest. Was bleibt übrig?',
            right: 'Differenzkalkulation',
          },
        ],
        explanation:
          'Gesucht ist jeweils: der Verkaufspreis (vorwärts), der Einkaufspreis (rückwärts) oder der Gewinn (Differenz).',
      },
      {
        id: 'q5',
        type: 'single',
        prompt: 'Worauf bezieht sich der Prozentsatz für die **Handlungskosten**?',
        options: ['Auf den Listeneinkaufspreis', 'Auf den Bezugspreis', 'Auf die Selbstkosten', 'Auf den Barverkaufspreis'],
        answer: 1,
        explanation:
          'Die Handlungskosten werden auf den Bezugspreis aufgeschlagen. Zusammen ergeben beide die Selbstkosten, auf die dann der Gewinn kommt.',
      },
      {
        id: 'q6',
        type: 'zahl',
        prompt:
          'Differenzkalkulation: Die Selbstkosten eines Druckers betragen **600,00 €**, der Barverkaufspreis **660,00 €**. Wie viel Prozent Gewinn erzielt der Betrieb?',
        answer: 10,
        tolerance: 0.01,
        unit: '%',
        explanation: 'Gewinn = 660,00 € − 600,00 € = 60,00 €. Bezogen auf die Selbstkosten: 60 ÷ 600 × 100 = 10 %.',
      },
      {
        id: 'q7',
        type: 'zahl',
        prompt:
          'Ein IT-Dienstleister hat für einen Mitarbeiter jährliche Kosten von **66.000 €** bei **1.500 fakturierbaren Stunden**. Er rechnet mit **10 % Gewinn**. Wie hoch ist der **Stundensatz** (netto)?',
        answer: 48.4,
        tolerance: 0.01,
        unit: '€',
        explanation: '66.000 € ÷ 1.500 h = 44,00 € Kosten je Stunde. Plus 10 % Gewinn (4,40 €) = 48,40 € pro Stunde.',
      },
      {
        id: 'q8',
        type: 'wahr-falsch',
        prompt: 'Bei der Rückwärtskalkulation ziehst du den Gewinn ab, indem du 8 % vom Barverkaufspreis abziehst.',
        answer: false,
        explanation:
          'Der Gewinn ist ein Zuschlag auf die Selbstkosten. Deshalb teilst du den Barverkaufspreis durch 1,08. Ein Abzug von 8 % würde die falsche Bezugsgröße nehmen.',
      },
      {
        id: 'q9',
        type: 'freitext',
        prompt: 'Erkläre, warum Kundenskonto und Kundenrabatt in der Vorwärtskalkulation „im Hundert“ gerechnet werden.',
        modelAnswer:
          'Der Kunde zieht Skonto vom Zielverkaufspreis und Rabatt vom Listenverkaufspreis ab. Diese Preise sind noch unbekannt. Der Barverkaufspreis ist bereits der verminderte Wert, z. B. 98 % des Zielverkaufspreises. Deshalb teilt man durch 0,98 statt 2 % aufzuschlagen – sonst wäre der Preis nach dem Abzug zu niedrig.',
        keywords: ['Zielverkaufspreis', 'vermindert', '0,98', 'Bezug'],
        explanation:
          'Entscheidend ist die Bezugsgröße: Der Prozentsatz bezieht sich auf den höheren, noch gesuchten Preis.',
      },
    ],
  },
};
