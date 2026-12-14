// PLATZHALTER – Lernziele aus der Kann-Liste LF5 (Lernsituation 6, Teams, Stand 2026-12-12), Lektionsinhalt
// aus allgemeinem Fachwissen in eigenen Worten erstellt. Die Unterlagen liefern nur Lernziele und die Teststufen
// des V-Modells, keinen eigenen Stoff zum Testen. Wird ersetzt, sobald Unterrichtsmaterial zu LS6 vorliegt.
import type { Subtopic } from '../types';
import { buchLink } from '../buch';

export const testverfahren: Subtopic = {
  id: 'testverfahren',
  title: 'Testverfahren',
  summary: 'Black-Box und White-Box, Teststufen, Testfälle mit Äquivalenzklassen und Grenzwerten, Debugging.',
  status: 'platzhalter',
  relevance: 'hoch',
  goals: [
    'Du kannst den Testprozess beschreiben und statische von dynamischen Tests unterscheiden.',
    'Du kannst Black-Box- und White-Box-Tests sowie die Teststufen Modul-, Integrations-, System- und Abnahmetest unterscheiden.',
    'Du kannst Testfälle mit Äquivalenzklassen und Grenzwerten erstellen und in einem Testprotokoll dokumentieren.',
    'Du kannst logische Fehler mit Debugging-Methoden (Print-Debugging, Breakpoints) finden.',
    'Du kannst Entwicklungs- und Benutzerdokumentation unterscheiden.',
  ],
  media: [buchLink(302, 'Buch: Testverfahren (ab S. 302)'), buchLink(309, 'Buch: Abnahmetest (ab S. 309)')],
  sources: [
    'Unterricht LF5, Kann-Liste (Stand 2025-11-04), Lernsituation 6 – nur Lernziele',
    'Unterricht LF5, Kann-Liste (Stand 2025-09-22), Lernsituation 6 – nur Lernziele',
    'Unterricht LF5, Vortrag Lernsituation 3 (V-Modell, Teststufen)',
    'Allgemeines Fachwissen Softwaretest',
  ],
  lesson: {
    slides: [
      {
        kicker: 'Einstieg',
        title: 'Warum testen?',
        blocks: [
          {
            type: 'text',
            text: 'Software enthält fast immer Fehler. Ein **Test** führt Software gezielt mit ausgewählten Daten aus und vergleicht das **Ist-Ergebnis** mit dem **Soll-Ergebnis**. Je früher ein Fehler auffällt, desto **billiger** ist seine Behebung.',
          },
          {
            type: 'beispiel',
            title: 'Aus der Praxis',
            text: 'Ein kleiner IT-Dienstleister baut für sein Kundenportal eine Lizenzbestellung. Ein Rechenfehler beim Rabatt fällt im Test auf und kostet eine Stunde. Fällt er erst nach Rechnungsversand auf, gibt es Gutschriften, Ärger und Imageschaden.',
          },
          {
            type: 'merke',
            text: 'Tests können zeigen, dass Fehler **vorhanden** sind. Dass ein Programm **fehlerfrei** ist, können sie nie beweisen.',
          },
        ],
      },
      {
        kicker: 'Ablauf',
        title: 'Der Testprozess',
        blocks: [
          {
            type: 'schritte',
            steps: [
              { title: '1. Planen', text: 'Was wird getestet, womit, von wem und bis wann? Welche Kriterien gelten als bestanden?' },
              { title: '2. Testfälle entwerfen', text: 'Eingaben, Vorbedingungen und erwartete Ergebnisse (Soll) festlegen.' },
              { title: '3. Durchführen', text: 'Die Testfälle ausführen und die Ist-Ergebnisse notieren.' },
              { title: '4. Auswerten', text: 'Soll und Ist vergleichen, Abweichungen im Testprotokoll festhalten.' },
              { title: '5. Abschließen', text: 'Fehler beheben lassen, erneut testen, Testbericht erstellen.' },
            ],
          },
          {
            type: 'hinweis',
            tone: 'info',
            text: 'Nach jeder Fehlerbehebung wird erneut getestet. Ein **Regressionstest** prüft zusätzlich, ob die Änderung woanders etwas kaputt gemacht hat.',
          },
        ],
      },
      {
        kicker: 'Testverfahren',
        title: 'Statisch oder dynamisch?',
        blocks: [
          {
            type: 'vergleich',
            left: {
              title: 'Statischer Test',
              subtitle: 'Code wird nicht ausgeführt',
              points: [
                'Code-Review: Kollegen lesen den Code',
                'Schreibtischtest: von Hand durchspielen',
                'Werkzeuge zur Codeanalyse (z. B. Linter)',
                'Findet Fehler früh, schon vor dem ersten Lauf',
              ],
            },
            right: {
              title: 'Dynamischer Test',
              subtitle: 'Programm wird mit Testdaten ausgeführt',
              points: [
                'Black-Box- und White-Box-Tests',
                'Vergleich von Soll- und Ist-Ergebnis',
                'Manuell oder automatisiert (z. B. Unit-Tests)',
                'Findet Fehler, die erst zur Laufzeit auftreten',
              ],
            },
          },
          {
            type: 'text',
            text: 'Außerdem unterscheidet man **funktionale Tests** (Tut die Software, was sie soll?) und **nicht-funktionale Tests** (Wie gut tut sie es? z. B. Last-, Sicherheits- oder Benutzbarkeitstest).',
          },
        ],
      },
      {
        kicker: 'Testverfahren',
        title: 'Black-Box oder White-Box?',
        blocks: [
          {
            type: 'vergleich',
            left: {
              title: 'Black-Box-Test',
              subtitle: 'Code ist unbekannt',
              points: [
                'Testfälle entstehen aus der **Spezifikation** (Anforderungen)',
                'Nur Eingabe und Ausgabe zählen',
                'Methoden: Äquivalenzklassen, Grenzwertanalyse',
                'Oft durch Tester oder Fachabteilung',
              ],
            },
            right: {
              title: 'White-Box-Test',
              subtitle: 'Code ist bekannt',
              points: [
                'Testfälle entstehen aus dem **Quellcode**',
                'Ziel: möglichst alle Anweisungen bzw. Zweige durchlaufen',
                'Findet z. B. toten Code und vergessene Zweige',
                'Meist durch Entwickler',
              ],
            },
          },
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'single',
              prompt:
                'Eine Testerin kennt nur das Pflichtenheft und prüft, ob das Portal bei 10 Lizenzen den Rabatt gewährt. Welcher Test ist das?',
              options: ['White-Box-Test', 'Black-Box-Test', 'Statischer Test', 'Code-Review'],
              answer: 1,
              explanation:
                'Sie kennt den Code nicht und leitet den Testfall aus der Spezifikation ab. Das Programm läuft dabei, es ist also ein dynamischer Black-Box-Test.',
            },
          },
        ],
      },
      {
        kicker: 'Teststufen',
        title: 'Vom kleinen Baustein zur Abnahme',
        blocks: [
          {
            type: 'tabelle',
            head: ['Teststufe', 'Was wird geprüft?', 'Wer testet?', 'Gegenüber im V-Modell'],
            rows: [
              ['Modultest (Unit-Test)', 'Einzelne Funktion oder Klasse, isoliert', 'Entwickler', 'Moduldesign'],
              ['Integrationstest', 'Zusammenspiel mehrerer Module, Schnittstellen', 'Entwickler, Testteam', 'Softwareentwurf'],
              ['Systemtest', 'Das ganze System gegen die Anforderungen', 'Testteam', 'Systementwurf'],
              ['Abnahmetest', 'Erfüllt die Software den Vertrag? Freigabe', 'Auftraggeber', 'Anforderungsspezifikation'],
            ],
          },
          {
            type: 'hinweis',
            tone: 'info',
            text: 'Bei Standardsoftware gibt es oft noch **Alpha-Tests** (intern beim Hersteller) und **Beta-Tests** (ausgewählte echte Nutzer vor dem Verkaufsstart).',
          },
        ],
      },
      {
        kicker: 'Testfälle',
        title: 'Was gehört in einen Testfall?',
        blocks: [
          {
            type: 'liste',
            items: [
              '**Testfall-ID**, z. B. TF-03',
              '**Beschreibung**: Was wird geprüft?',
              '**Vorbedingung**: z. B. Nutzer ist angemeldet',
              '**Eingabedaten**',
              '**Erwartetes Ergebnis (Soll)** – vor dem Test festlegen!',
              '**Tatsächliches Ergebnis (Ist)** und **Status** (bestanden / nicht bestanden)',
            ],
          },
          {
            type: 'definition',
            term: 'Testgetriebene Entwicklung (TDD)',
            text: 'Erst wird der Test geschrieben, dann der Code, bis der Test besteht. Danach wird der Code aufgeräumt (Refactoring).',
          },
        ],
      },
      {
        kicker: 'Methode',
        title: 'Äquivalenzklassen bilden',
        blocks: [
          {
            type: 'text',
            text: 'Man kann nicht jede Eingabe testen. Daher teilst du die Eingaben in **Klassen**, die sich gleich verhalten. Aus jeder Klasse testest du **einen Vertreter**. Vergiss die **ungültigen** Klassen nicht.',
          },
          {
            type: 'beispiel',
            title: 'Lizenzbestellung',
            text: 'Erlaubt sind 1 bis 50 Lizenzen à 20 €. Ab 10 Lizenzen gibt es 10 % Rabatt.',
          },
          {
            type: 'tabelle',
            head: ['Klasse', 'Bereich', 'Erwartung', 'Vertreter'],
            rows: [
              ['ungültig', '≤ 0', 'Fehlermeldung', '−3'],
              ['gültig', '1 bis 9', 'Normalpreis', '5'],
              ['gültig', '10 bis 50', '10 % Rabatt', '25'],
              ['ungültig', '≥ 51', 'Fehlermeldung', '80'],
              ['ungültig', 'keine ganze Zahl', 'Fehlermeldung', '„zehn“'],
            ],
          },
        ],
      },
      {
        kicker: 'Methode',
        title: 'Grenzwerte testen',
        blocks: [
          {
            type: 'text',
            text: 'Fehler stecken besonders oft **an den Rändern** der Klassen, etwa durch `>` statt `>=`. Bei der **Grenzwertanalyse** testest du deshalb die Werte direkt an jeder Grenze und knapp daneben.',
          },
          {
            type: 'aufdecken',
            prompt: 'Welche Grenzwerte testest du bei der Lizenzbestellung (1–9 Normalpreis, 10–50 Rabatt)?',
            answer:
              '**0 und 1** (Grenze ungültig/gültig unten), **9 und 10** (Grenze ohne/mit Rabatt), **50 und 51** (Grenze gültig/ungültig oben).',
          },
        ],
      },
      {
        kicker: 'Dokumentation',
        title: 'Das Testprotokoll',
        blocks: [
          {
            type: 'tabelle',
            head: ['ID', 'Eingabe', 'Soll', 'Ist', 'Status'],
            rows: [
              ['TF-01', '5 Lizenzen', '100,00 €', '100,00 €', 'bestanden'],
              ['TF-02', '10 Lizenzen', '180,00 €', '200,00 €', 'nicht bestanden'],
              ['TF-03', '51 Lizenzen', 'Fehlermeldung', 'Fehlermeldung', 'bestanden'],
            ],
          },
          {
            type: 'text',
            text: 'TF-02 zeigt einen **Grenzwertfehler**: Der Rabatt greift erst ab 11 Lizenzen. Im Code steht vermutlich `anzahl > 10` statt `anzahl >= 10`. Zum Protokoll gehören außerdem Datum, Tester, getestete Version und Testumgebung.',
          },
        ],
      },
      {
        kicker: 'Debugging',
        title: 'Den Fehler finden und beheben',
        blocks: [
          {
            type: 'text',
            text: 'Ein Test zeigt, **dass** etwas falsch ist. Beim **Debugging** findest du heraus, **wo und warum**. Ein Syntaxfehler fällt schon beim Übersetzen auf. Logische Fehler laufen dagegen ohne Absturz durch und liefern nur ein falsches Ergebnis.',
          },
          {
            type: 'tabelle',
            head: ['Werkzeug', 'So hilft es'],
            rows: [
              ['Print-Debugging', 'Zwischenwerte mit Ausgaben (z. B. `print`) sichtbar machen'],
              ['Breakpoint', 'Haltepunkt: Das Programm stoppt an dieser Zeile im Debugger'],
              ['Einzelschritt', 'Zeile für Zeile weiter, auch in Funktionen hinein'],
              ['Variablen beobachten', 'Aktuelle Werte im Debugger ansehen (Watch)'],
            ],
          },
          {
            type: 'merke',
            text: 'Ablauf: Fehler **nachstellen** → **eingrenzen** → **Ursache** finden → **beheben** → **erneut testen**.',
          },
        ],
      },
      {
        kicker: 'Dokumentation',
        title: 'Für wen wird dokumentiert?',
        blocks: [
          {
            type: 'vergleich',
            left: {
              title: 'Entwicklungsdokumentation',
              subtitle: 'für Entwickler und Admins',
              points: [
                'Sinnvolle Kommentare im Quellcode',
                'Architektur, Datenmodell, Schnittstellen',
                'Testpläne und Testprotokolle',
                'Installations- und Betriebsanleitung',
              ],
            },
            right: {
              title: 'Benutzerdokumentation',
              subtitle: 'für Anwender',
              points: [
                'Benutzerhandbuch, Schritt-für-Schritt-Anleitungen',
                'Einfache Sprache, Screenshots',
                'FAQ und Hilfe bei typischen Fehlermeldungen',
                'Kein Fachjargon',
              ],
            },
          },
          {
            type: 'hinweis',
            tone: 'tipp',
            text: 'Gute Kommentare erklären, **warum** etwas so gelöst ist. Was der Code tut, sieht man meist schon am Code selbst.',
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
              'Statisch = ohne Ausführung (Review, Schreibtischtest), dynamisch = mit Ausführung.',
              'Black-Box testet gegen die Spezifikation, White-Box gegen den Quellcode.',
              'Teststufen: **Modul → Integration → System → Abnahme**.',
              'Testfälle mit Äquivalenzklassen (ein Vertreter je Klasse) und Grenzwerten (Ränder der Klassen).',
              'Testprotokoll: Soll und Ist vergleichen. Debugging findet die Ursache.',
            ],
          },
          {
            type: 'hinweis',
            tone: 'pruefung',
            text: 'Typische Aufgabe: Zu einer Eingabe mit Wertebereich die **Äquivalenzklassen** und **Grenzwerte** nennen und dazu Testfälle mit Soll-Ergebnis angeben. Denk an die ungültigen Klassen.',
          },
        ],
      },
    ],
  },
  cards: [
    {
      id: 'k1',
      front: 'Was ist der Unterschied zwischen **statischem** und **dynamischem** Test?',
      back: 'Statisch: Der Code wird nicht ausgeführt (Review, Schreibtischtest, Codeanalyse). Dynamisch: Das Programm läuft mit Testdaten.',
    },
    {
      id: 'k2',
      front: 'Was ist ein **Black-Box-Test**?',
      back: 'Ein Test ohne Kenntnis des Codes. Die Testfälle stammen aus der Spezifikation, es zählen nur Eingabe und Ausgabe.',
    },
    {
      id: 'k3',
      front: 'Was ist ein **White-Box-Test**?',
      back: 'Ein Test mit Kenntnis des Codes. Die Testfälle sollen möglichst alle Anweisungen bzw. Zweige durchlaufen.',
    },
    {
      id: 'k4',
      front: 'Nenne die vier **Teststufen** in der richtigen Reihenfolge.',
      back: 'Modultest (Unit-Test) → Integrationstest → Systemtest → Abnahmetest.',
    },
    {
      id: 'k5',
      front: 'Was prüft der **Integrationstest**?',
      back: 'Das Zusammenspiel mehrerer Module, vor allem ihre Schnittstellen.',
    },
    {
      id: 'k6',
      front: 'Wer führt den **Abnahmetest** durch und wozu?',
      back: 'Der Auftraggeber. Er prüft, ob die Software die vereinbarten Anforderungen erfüllt, und gibt sie frei.',
    },
    {
      id: 'k7',
      front: 'Was ist eine **Äquivalenzklasse**?',
      back: 'Eine Gruppe von Eingaben, bei denen sich das Programm gleich verhält. Ein Vertreter je Klasse genügt, gültige und ungültige Klassen zählen.',
    },
    {
      id: 'k8',
      front: 'Was ist die **Grenzwertanalyse**?',
      back: 'Man testet die Werte direkt an den Grenzen der Äquivalenzklassen und knapp daneben, weil dort besonders oft Fehler stecken.',
      hint: 'Gültig ist 1 bis 50 – welche Werte testest du?',
    },
    {
      id: 'k9',
      front: 'Was gehört in ein **Testprotokoll**?',
      back: 'Testfall-ID, Eingabe, Soll- und Ist-Ergebnis, Status (bestanden / nicht bestanden), außerdem Datum, Tester, Version und Testumgebung.',
    },
    {
      id: 'k10',
      front: 'Was ist ein **Breakpoint**?',
      back: 'Ein Haltepunkt im Debugger. Das Programm stoppt an dieser Zeile, damit du Variablen ansehen und Schritt für Schritt weitergehen kannst.',
    },
    {
      id: 'k11',
      front: 'Was unterscheidet **Entwicklungs-** und **Benutzerdokumentation**?',
      back: 'Entwicklungsdoku richtet sich an Entwickler und Admins (Code-Kommentare, Architektur, Tests). Benutzerdoku richtet sich an Anwender (Handbuch, Anleitungen, einfache Sprache).',
    },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'single',
        prompt: 'Woraus leitest du die Testfälle für einen **Black-Box-Test** ab?',
        options: ['Aus dem Quellcode', 'Aus der Spezifikation der Anforderungen', 'Aus dem Debugger-Protokoll', 'Aus den Code-Kommentaren'],
        answer: 1,
        explanation:
          'Beim Black-Box-Test ist der Code unbekannt. Grundlage sind die Anforderungen, z. B. aus dem Pflichtenheft.',
      },
      {
        id: 'q2',
        type: 'zuordnung',
        prompt: 'Ordne jeder Teststufe die passende Beschreibung zu.',
        pairs: [
          { left: 'Modultest', right: 'Eine einzelne Funktion wird isoliert geprüft.' },
          { left: 'Integrationstest', right: 'Die Schnittstellen zwischen mehreren Modulen werden geprüft.' },
          { left: 'Systemtest', right: 'Das komplette System wird gegen die Anforderungen geprüft.' },
          { left: 'Abnahmetest', right: 'Der Auftraggeber prüft die Software und gibt sie frei.' },
        ],
        explanation:
          'Die Stufen werden von klein nach groß durchlaufen: vom einzelnen Baustein bis zur Freigabe durch den Kunden.',
      },
      {
        id: 'q3',
        type: 'multi',
        prompt:
          'Ein Eingabefeld erlaubt 10 bis 50. Welche Werte gehören zu einer **Grenzwertanalyse**? Wähle alle passenden aus.',
        options: ['9', '10', '25', '50', '51', '100'],
        answer: [0, 1, 3, 4],
        explanation:
          'Getestet werden die Grenzen selbst (10 und 50) und die Werte knapp daneben (9 und 51). 25 und 100 sind Vertreter von Äquivalenzklassen, aber keine Grenzwerte.',
      },
      {
        id: 'q4',
        type: 'wahr-falsch',
        prompt: 'Ein Schreibtischtest ist ein statischer Test.',
        answer: true,
        explanation: 'Beim Schreibtischtest wird der Code nicht ausgeführt, sondern von Hand durchgespielt. Das ist statisch.',
      },
      {
        id: 'q5',
        type: 'reihenfolge',
        prompt: 'Bring die Teststufen in die Reihenfolge, in der sie durchlaufen werden.',
        items: ['Modultest', 'Integrationstest', 'Systemtest', 'Abnahmetest'],
        explanation: 'Erst die Bausteine, dann ihr Zusammenspiel, dann das ganze System und zum Schluss die Freigabe durch den Auftraggeber.',
      },
      {
        id: 'q6',
        type: 'single',
        prompt: 'Wozu setzt du im Debugger einen **Breakpoint**?',
        options: [
          'Um das Programm schneller laufen zu lassen',
          'Um das Programm an einer bestimmten Zeile anzuhalten und Variablen anzusehen',
          'Um einen Syntaxfehler automatisch zu beheben',
          'Um den Code zu kommentieren',
        ],
        answer: 1,
        explanation:
          'Am Haltepunkt stoppt das Programm. Du siehst die aktuellen Werte und kannst Schritt für Schritt weitergehen.',
      },
      {
        id: 'q7',
        type: 'zahl',
        prompt:
          'Eine Lizenz kostet 20 €. Ab 10 Lizenzen gibt es 10 % Rabatt. Welches **Soll-Ergebnis** trägst du für den Testfall „12 Lizenzen“ ein?',
        answer: 216,
        unit: '€',
        explanation: '12 × 20 € = 240 €. Davon 10 % Rabatt: 240 € × 0,9 = 216 €.',
      },
      {
        id: 'q8',
        type: 'multi',
        prompt: 'Was gehört in ein **Testprotokoll**? Wähle alle passenden aus.',
        options: ['Eingabedaten', 'Soll-Ergebnis', 'Ist-Ergebnis', 'Gehalt des Testers', 'Status bestanden / nicht bestanden'],
        answer: [0, 1, 2, 4],
        explanation:
          'Das Protokoll macht nachvollziehbar, was mit welchen Daten getestet wurde und ob Soll und Ist übereinstimmen. Persönliche Daten wie das Gehalt gehören nicht hinein.',
      },
      {
        id: 'q9',
        type: 'single',
        prompt:
          'Ein Programm stürzt nicht ab, berechnet aber den Rabatt falsch. Um welche Fehlerart handelt es sich?',
        options: ['Syntaxfehler', 'Logischer Fehler', 'Hardwarefehler', 'Übersetzungsfehler'],
        answer: 1,
        explanation:
          'Das Programm läuft, liefert aber ein falsches Ergebnis. Solche logischen Fehler findest du mit Tests und Debugging, nicht durch den Compiler.',
      },
      {
        id: 'q10',
        type: 'freitext',
        prompt:
          'Ein Passwortfeld akzeptiert 8 bis 64 Zeichen. Nenne die Äquivalenzklassen mit je einem Vertreter und die Grenzwerte, die du testest.',
        modelAnswer:
          'Äquivalenzklassen: **ungültig** unter 8 Zeichen (z. B. 3 Zeichen), **gültig** 8 bis 64 Zeichen (z. B. 20 Zeichen), **ungültig** über 64 Zeichen (z. B. 100 Zeichen). Zusätzlich ungültig: leeres Feld.\nGrenzwerte: 7, 8, 64 und 65 Zeichen.',
        keywords: ['gültig', '8', '64', '65'],
        explanation:
          'Jede Klasse braucht einen Vertreter, auch die ungültigen. Die Grenzwerte liegen direkt an den Rändern des gültigen Bereichs und knapp außerhalb.',
      },
    ],
  },
};
