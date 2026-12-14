// ENTWURF – aus Unterrichtsunterlagen (Teams, Stand 2026-12-12) in eigenen Worten erstellt, fachlich noch ungeprüft.
import type { Subtopic } from '../types';
import { buchLink } from '../buch';

export const vorgehensmodelle: Subtopic = {
  id: 'vorgehensmodelle',
  title: 'Vorgehensmodelle: Wasserfall, V-Modell & Scrum',
  summary: 'Klassisch oder agil? Phasen, Rollen und Artefakte im Vergleich.',
  status: 'entwurf',
  relevance: 'hoch',
  goals: [
    'Du kannst die Phasen eines Projekts und des Softwareentwicklungsprozesses beschreiben.',
    'Du kannst Wasserfallmodell, V-Modell, Spiralmodell, Scrum und DevOps unterscheiden.',
    'Du kannst im V-Modell jeder Entwicklungsstufe die passende Teststufe zuordnen.',
    'Du kannst Rollen, Events und Artefakte von Scrum erklären.',
    'Du kannst klassische und agile Vorgehensmodelle vergleichen und für ein Projekt ein passendes auswählen.',
  ],
  media: [buchLink(156, 'Buch: Agile Vorgehensmodelle (ab S. 156)'), buchLink(161, 'Buch: Scrum (ab S. 161)')],
  sources: [
    'Unterricht LF5, Vortrag Lernsituation 3 (Stand 2025-11-03)',
    'Unterricht LF8, Vortrag Lernsituation 1 (Softwareentwicklungsprozesse, Scrum)',
    'Unterricht LF8, Lösungen Lernsituation 1 (Vergleich klassisch/agil, Scrum-Grundlagen)',
    'Unterricht LF5, Kann-Liste (Stand 2025-11-04)',
    'Unterricht LF8, Kann-Liste (Stand 2025-11-04)',
    'Allgemeines Fachwissen',
  ],
  lesson: {
    slides: [
      {
        kicker: 'Einstieg',
        title: 'Ohne Plan wird Software selten fertig',
        blocks: [
          {
            type: 'text',
            text: 'Software entsteht meist in **Projekten**: einmalig, zeitlich begrenzt, mit klarem Ziel und begrenztem Budget. Damit das Team weiß, wer wann was tut, folgt es einem **Vorgehensmodell**. Es legt fest, in welchen Schritten entwickelt wird.',
          },
          {
            type: 'beispiel',
            title: 'Aus der Praxis',
            text: 'Ein kleiner IT-Dienstleister soll für eine Tierarztpraxis eine Online-Terminbuchung bauen. Soll das Team erst alles planen und dann in einem Stück liefern – oder alle zwei Wochen ein Stück zeigen und nachsteuern? Genau das entscheidet das Vorgehensmodell.',
          },
        ],
      },
      {
        kicker: 'Grundlagen',
        title: 'Projektphasen und Entwicklungsphasen',
        blocks: [
          {
            type: 'text',
            text: 'Jedes Projekt durchläuft grob **Start → Planung → Durchführung → Abschluss**. Die **Kontrolle** läuft parallel zur Durchführung.',
          },
          {
            type: 'text',
            text: 'Die Softwareentwicklung selbst gliedert sich in diese Phasen (angelehnt an IEEE 12207):',
          },
          {
            type: 'tabelle',
            head: ['Phase', 'Leitfrage'],
            rows: [
              ['Anforderungsanalyse', 'Was soll die Software leisten?'],
              ['Entwurf (Design)', 'Wie wird sie aufgebaut – Architektur, Daten, Schnittstellen?'],
              ['Implementierung', 'Der Code wird geschrieben.'],
              ['Test', 'Erfüllt die Software die Anforderungen?'],
              ['Auslieferung', 'Installation und Einrichtung beim Kunden'],
              ['Wartung', 'Fehler beheben, anpassen, verbessern'],
            ],
            caption: 'Die Dokumentation läuft begleitend durch alle Phasen.',
          },
        ],
      },
      {
        kicker: 'Überblick',
        title: 'Zwei Familien: klassisch und agil',
        blocks: [
          {
            type: 'vergleich',
            left: {
              title: 'Klassisch',
              subtitle: 'plangetrieben',
              points: [
                'Anforderungen stehen am Anfang fest',
                'Phasen in fester Reihenfolge',
                'Viel Planung und Dokumentation vorab',
                'Beispiele: Wasserfall, V-Modell, Spiralmodell',
              ],
            },
            right: {
              title: 'Agil',
              subtitle: 'feedbackgetrieben',
              points: [
                'Anforderungen dürfen sich ändern',
                'Kurze Zyklen (Iterationen) mit lauffähigem Ergebnis',
                'Enge Zusammenarbeit mit dem Kunden',
                'Beispiele: Scrum, Kanban, Extreme Programming, DevOps',
              ],
            },
          },
          {
            type: 'text',
            text: 'Agile Methoden entstanden, weil klassische Modelle bei wechselnden Anforderungen zu träge waren. Das Agile Manifest setzt vier Schwerpunkte – das Rechte bleibt wichtig, das Linke ist **wichtiger**:',
          },
          {
            type: 'tabelle',
            head: ['Wichtiger …', '… als'],
            rows: [
              ['Individuen und Interaktionen', 'Prozesse und Werkzeuge'],
              ['Funktionierende Software', 'umfassende Dokumentation'],
              ['Zusammenarbeit mit dem Kunden', 'Vertragsverhandlung'],
              ['Reagieren auf Veränderung', 'Befolgen eines Plans'],
            ],
          },
        ],
      },
      {
        kicker: 'Klassisch',
        title: 'Das Wasserfallmodell',
        blocks: [
          {
            type: 'text',
            text: 'Die Phasen laufen **nacheinander** ab, wie Wasser über Stufen: Analyse → Entwurf → Implementierung → Test → Einsatz und Wartung. Eine Phase muss fertig sein, bevor die nächste beginnt. Am Ende jeder Phase steht ein **Meilenstein**.',
          },
          {
            type: 'vergleich',
            left: {
              title: 'Stärken',
              points: [
                'Leicht zu verstehen und zu steuern',
                'Kosten und Termine gut planbar',
                'Gute Dokumentation (Pflichtenheft)',
              ],
            },
            right: {
              title: 'Schwächen',
              points: [
                'Änderungen später sind teuer',
                'Fehler fallen erst spät im Test auf',
                'Der Kunde sieht das Produkt erst am Ende',
              ],
            },
          },
        ],
      },
      {
        kicker: 'Klassisch',
        title: 'Das V-Modell: zu jeder Stufe ein Test',
        blocks: [
          {
            type: 'text',
            text: 'Das V-Modell erweitert den Wasserfall um die **Qualitätssicherung**. Der linke Arm geht vom Groben ins Feine, unten wird programmiert, der rechte Arm testet wieder hoch. Jede Entwicklungsstufe hat ihre **eigene Teststufe** – und die Tests werden schon beim Entwurf geplant.',
          },
          {
            type: 'tabelle',
            head: ['Entwicklungsstufe (links)', 'Teststufe (rechts)', 'Geprüft wird …'],
            rows: [
              ['Anforderungsspezifikation', 'Abnahmetest', '… ob der Kunde bekommt, was er bestellt hat'],
              ['Systementwurf', 'Systemtest', '… das ganze System in einer realistischen Umgebung'],
              ['Softwareentwurf (Architektur)', 'Integrationstest', '… das Zusammenspiel der Module'],
              ['Moduldesign', 'Modultest (Unittest)', '… jedes Modul einzeln'],
            ],
            caption: 'Ganz unten im V steht die Implementierung.',
          },
          {
            type: 'hinweis',
            tone: 'info',
            text: 'Geeignet für große, sicherheitskritische Projekte, z. B. bei Behörden. Für kleine Projekte ist es zu aufwendig.',
          },
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'single',
              prompt:
                'Das Team prüft, ob das Buchungsmodul und das Benachrichtigungsmodul der Terminbuchung richtig zusammenarbeiten. Welche Teststufe ist das im V-Modell?',
              options: ['Modultest', 'Integrationstest', 'Systemtest', 'Abnahmetest'],
              answer: 1,
              explanation:
                'Geprüft wird das Zusammenspiel mehrerer Module – das ist der Integrationstest. Er steht dem Softwareentwurf (Architektur) gegenüber.',
            },
          },
        ],
      },
      {
        kicker: 'Iterativ',
        title: 'Spiralmodell und DevOps',
        blocks: [
          {
            type: 'definition',
            term: 'Spiralmodell',
            text: 'Ein klassisches, aber **iteratives** Modell: Die Phasen werden mehrfach durchlaufen. Jede Runde: Ziele festlegen → Risiken analysieren → entwickeln und prüfen → nächste Runde planen. Stärke: Risiken werden früh erkannt. Schwäche: hoher Managementaufwand.',
          },
          {
            type: 'definition',
            term: 'DevOps',
            text: 'Verbindet **Dev**elopment (Entwicklung) und **Op**eration**s** (Betrieb). Build, Test und Auslieferung werden automatisiert, Updates gehen schnell und häufig live. Verlangt aber neue Werkzeuge und ein Umdenken im ganzen Unternehmen.',
          },
        ],
      },
      {
        kicker: 'Scrum',
        title: 'Drei Rollen',
        blocks: [
          {
            type: 'text',
            text: '**Scrum** ist das am häufigsten genutzte agile Rahmenwerk. Es kommt ohne klassischen Projektleiter aus und verteilt die Verantwortung auf drei Rollen:',
          },
          {
            type: 'tabelle',
            head: ['Rolle', 'Aufgabe'],
            rows: [
              [
                'Product Owner',
                'Vertritt Kunden und Auftraggeber, pflegt und priorisiert allein das Product Backlog, maximiert den Wert des Produkts. Eine Person, kein Gremium.',
              ],
              [
                'Scrum Master',
                'Sorgt dafür, dass Scrum verstanden und gelebt wird, räumt Hindernisse (Impediments) aus dem Weg, schützt das Team vor Störungen.',
              ],
              [
                'Entwicklungsteam (Developers)',
                'Setzt die Anforderungen um. Selbstorganisiert und interdisziplinär, ohne Hierarchie im Team.',
              ],
            ],
          },
          {
            type: 'hinweis',
            tone: 'achtung',
            text: 'Der Scrum Master ist **kein** Projektleiter. Er verteilt keine Aufgaben – das Team organisiert sich selbst.',
          },
        ],
      },
      {
        kicker: 'Scrum',
        title: 'Der Sprint und seine Events',
        blocks: [
          {
            type: 'text',
            text: 'Gearbeitet wird in **Sprints**: feste Zeitboxen von **1 bis 4 Wochen**. Am Ende steht ein fertiges, nutzbares **Inkrement**.',
          },
          {
            type: 'schritte',
            title: 'Ablauf eines Sprints',
            steps: [
              {
                title: 'Sprint Planning',
                text: 'Das Team wählt Einträge aus dem Product Backlog und plant, wie es sie umsetzt.',
                result: 'Sprint Backlog und Sprint-Ziel',
              },
              {
                title: 'Daily Scrum',
                text: 'Jeden Tag höchstens 15 Minuten: Wo stehen wir, was blockiert uns?',
              },
              {
                title: 'Sprint Review',
                text: 'Das Team zeigt das Inkrement den Stakeholdern und holt Feedback ein.',
                result: 'Angepasstes Product Backlog',
              },
              {
                title: 'Sprint Retrospektive',
                text: 'Das Team schaut auf seine Zusammenarbeit: Was behalten wir, was ändern wir?',
                result: 'Verbesserungen für den nächsten Sprint',
              },
            ],
          },
          {
            type: 'merke',
            text: 'Review = **Produkt** prüfen (mit Kunde). Retrospektive = **Zusammenarbeit** prüfen (nur Scrum-Team).',
          },
        ],
      },
      {
        kicker: 'Scrum',
        title: 'Artefakte und Hilfsmittel',
        blocks: [
          {
            type: 'liste',
            items: [
              '**Product Backlog:** geordnete, ständig gepflegte Liste aller Anforderungen, oft als User Stories. Gehört dem Product Owner.',
              '**Sprint Backlog:** die für den Sprint ausgewählten Einträge plus Plan zur Umsetzung. Gehört dem Entwicklungsteam.',
              '**Inkrement:** alle im Sprint fertiggestellten Einträge – nutzbar und potenziell auslieferbar.',
              '**Definition of Done:** gemeinsame Kriterien, wann etwas wirklich „fertig“ ist, z. B. programmiert, getestet, dokumentiert.',
            ],
          },
          {
            type: 'text',
            text: 'Für Transparenz sorgen außerdem das **Taskboard** (Spalten To Do, In Progress, Done) und das **Burndown-Chart**: Es zeigt die Restarbeit über die Zeit und macht sofort sichtbar, ob das Team im Plan liegt.',
          },
        ],
      },
      {
        kicker: 'Weitere agile Methoden',
        title: 'Kanban und Extreme Programming',
        blocks: [
          {
            type: 'tabelle',
            head: ['Merkmal', 'Scrum', 'Kanban', 'Extreme Programming (XP)'],
            rows: [
              ['Takt', 'feste Sprints (1–4 Wochen)', 'kontinuierlicher Fluss, keine Sprints', 'sehr kurze Zyklen'],
              ['Rollen', 'fest vorgegeben', 'nicht vorgeschrieben', 'nicht zwingend'],
              [
                'Schwerpunkt',
                'Organisation der Zusammenarbeit',
                'Arbeitsfluss, WIP-Limits gegen Überlastung',
                'Codequalität: Pair Programming, testgetriebene Entwicklung, Refactoring',
              ],
            ],
            caption: 'Gemeinsam ist allen: kleine Schritte, schnelles Feedback, das Team zieht sich Aufgaben selbst (Pull-Prinzip).',
          },
        ],
      },
      {
        kicker: 'Auswählen',
        title: 'Welches Modell passt zum Projekt?',
        blocks: [
          {
            type: 'tabelle',
            head: ['Kriterium', 'Spricht für klassisch', 'Spricht für agil'],
            rows: [
              ['Anforderungen', 'stehen fest und ändern sich kaum', 'unklar oder ändern sich oft'],
              ['Kunde', 'will festen Preis und Termin', 'will früh Ergebnisse sehen und mitreden'],
              ['Risiko und Vorschriften', 'sicherheitskritisch, viel Nachweispflicht', 'neues Produkt, schnelles Lernen wichtig'],
              ['Team', 'klare Hierarchie, verteilt', 'klein, selbstorganisiert, eng im Austausch'],
            ],
          },
          {
            type: 'aufdecken',
            prompt:
              'Die Tierarztpraxis weiß noch nicht genau, welche Funktionen die Terminbuchung braucht, und möchte früh etwas ausprobieren. Klassisch oder agil – und warum?',
            answer:
              '**Agil, z. B. Scrum.** Die Anforderungen sind unklar und werden sich ändern. Nach jedem Sprint kann die Praxis das Inkrement testen und Wünsche ins Product Backlog geben.\nGegenbeispiel: Eine Behördensoftware mit festen gesetzlichen Vorgaben und Nachweispflichten passt eher zum **V-Modell**.',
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
              '**Wasserfall:** Phasen streng nacheinander – planbar, aber unflexibel.',
              '**V-Modell:** jede Entwicklungsstufe hat ihre Teststufe (Anforderungen ↔ Abnahmetest … Moduldesign ↔ Modultest).',
              '**Agil:** kurze Zyklen, Kundenfeedback, Änderungen sind willkommen.',
              '**Scrum:** 3 Rollen, Sprints mit Planning, Daily, Review, Retrospektive, Artefakte Product Backlog, Sprint Backlog, Inkrement.',
              'Das passende Modell hängt von Anforderungen, Kunde, Risiko und Team ab.',
            ],
          },
          {
            type: 'hinweis',
            tone: 'tipp',
            text: 'Lastenheft und Pflichtenheft gehören vor allem zu klassischen Modellen. Mehr dazu im Unterthema **Lastenheft & Pflichtenheft**.',
          },
          {
            type: 'hinweis',
            tone: 'pruefung',
            text: 'Typisch: Vor- und Nachteile zweier Modelle gegenüberstellen, eine Teststufe zuordnen oder Scrum-Rollen und -Events erklären. Begründe deine Wahl immer mit dem Szenario.',
          },
        ],
      },
    ],
  },
  cards: [
    {
      id: 'k1',
      front: 'Was ist ein **Vorgehensmodell**?',
      back: 'Ein bewährter Ablaufplan für die Softwareentwicklung. Er legt fest, in welchen Phasen und Schritten ein Projekt durchgeführt wird.',
    },
    {
      id: 'k2',
      front: 'Nenne die Phasen des **Wasserfallmodells**.',
      back: 'Anforderungsanalyse → Entwurf → Implementierung → Test → Einsatz und Wartung. Jede Phase wird abgeschlossen, bevor die nächste beginnt.',
    },
    {
      id: 'k3',
      front: 'Nenne zwei **Nachteile** des Wasserfallmodells.',
      back: 'z. B. späte Änderungen sind teuer, Fehler fallen erst spät auf, der Kunde sieht das Ergebnis erst am Ende.',
    },
    {
      id: 'k4',
      front: 'Welche Teststufen stehen im **V-Modell** welchen Entwicklungsstufen gegenüber?',
      back: 'Anforderungsspezifikation ↔ Abnahmetest\nSystementwurf ↔ Systemtest\nSoftwareentwurf ↔ Integrationstest\nModuldesign ↔ Modultest',
    },
    {
      id: 'k5',
      front: 'Was unterscheidet das **Spiralmodell** vom Wasserfall?',
      back: 'Die Phasen werden mehrfach in Runden durchlaufen. In jeder Runde steht eine Risikoanalyse im Mittelpunkt.',
    },
    {
      id: 'k6',
      front: 'Welche **drei Rollen** gibt es in Scrum?',
      back: 'Product Owner (Was? Priorisiert das Backlog), Scrum Master (Wie läuft Scrum? Räumt Hindernisse weg), Entwicklungsteam (setzt um).',
    },
    {
      id: 'k7',
      front: 'Welche **Events** gibt es in einem Sprint?',
      back: 'Sprint Planning, Daily Scrum (max. 15 Minuten), Sprint Review, Sprint Retrospektive.',
    },
    {
      id: 'k8',
      front: 'Was ist der Unterschied zwischen **Product Backlog** und **Sprint Backlog**?',
      back: 'Product Backlog: alle Anforderungen, gepflegt vom Product Owner. Sprint Backlog: die für den aktuellen Sprint ausgewählten Einträge plus Umsetzungsplan, gehört dem Team.',
    },
    {
      id: 'k9',
      front: 'Was ist die **Definition of Done**?',
      back: 'Gemeinsam festgelegte Kriterien, wann ein Eintrag wirklich fertig ist, z. B. programmiert, getestet und dokumentiert.',
    },
    {
      id: 'k10',
      front: 'Was zeigt ein **Burndown-Chart**?',
      back: 'Die verbleibende Arbeit im Verhältnis zur restlichen Zeit des Sprints. So sieht das Team sofort, ob es im Plan liegt.',
    },
    {
      id: 'k11',
      front: 'Was bedeutet **DevOps**?',
      back: 'Die Verbindung von Entwicklung (Development) und Betrieb (Operations). Build, Test und Auslieferung werden automatisiert, Updates erscheinen schnell und häufig.',
    },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'zuordnung',
        prompt: 'Ordne im V-Modell jeder Entwicklungsstufe ihre Teststufe zu.',
        pairs: [
          { left: 'Anforderungsspezifikation', right: 'Abnahmetest' },
          { left: 'Systementwurf', right: 'Systemtest' },
          { left: 'Softwareentwurf', right: 'Integrationstest' },
          { left: 'Moduldesign', right: 'Modultest' },
        ],
        explanation:
          'Das V wird von außen nach innen gespiegelt: Die gröbste Stufe (Anforderungen) wird zuletzt geprüft (Abnahme), die feinste (Moduldesign) zuerst (Modultest).',
      },
      {
        id: 'q2',
        type: 'reihenfolge',
        prompt: 'Bring die Phasen des Wasserfallmodells in die richtige Reihenfolge.',
        items: ['Anforderungsanalyse', 'Entwurf', 'Implementierung', 'Test', 'Einsatz und Wartung'],
        explanation:
          'Erst klären, was gebraucht wird, dann planen, wie es gebaut wird, dann programmieren, testen und ausliefern.',
      },
      {
        id: 'q3',
        type: 'single',
        prompt: 'Wer priorisiert in Scrum das **Product Backlog**?',
        options: ['Der Scrum Master', 'Das Entwicklungsteam', 'Der Product Owner', 'Die Geschäftsführung'],
        answer: 2,
        explanation:
          'Allein der Product Owner verantwortet und priorisiert das Product Backlog. Er vertritt die Interessen der Kunden.',
      },
      {
        id: 'q4',
        type: 'zuordnung',
        prompt: 'Ordne jedem Scrum-Event seinen Zweck zu.',
        pairs: [
          { left: 'Sprint Planning', right: 'Einträge für den Sprint auswählen und die Umsetzung planen' },
          { left: 'Daily Scrum', right: 'Täglich kurz abstimmen, Hindernisse erkennen' },
          { left: 'Sprint Review', right: 'Inkrement den Stakeholdern zeigen, Feedback einholen' },
          { left: 'Sprint Retrospektive', right: 'Die eigene Zusammenarbeit verbessern' },
        ],
        explanation:
          'Planning plant, Daily synchronisiert, Review prüft das Produkt, Retrospektive prüft den Prozess.',
      },
      {
        id: 'q5',
        type: 'wahr-falsch',
        prompt: 'Der Scrum Master verteilt die Aufgaben an die Entwickler.',
        answer: false,
        explanation:
          'Das Entwicklungsteam organisiert sich selbst. Der Scrum Master unterstützt, räumt Hindernisse aus dem Weg und achtet auf die Scrum-Regeln.',
      },
      {
        id: 'q6',
        type: 'multi',
        prompt: 'Welche Aussagen beschreiben **agile** Vorgehensmodelle? Wähle alle passenden aus.',
        options: [
          'Der Kunde sieht früh lauffähige Zwischenergebnisse.',
          'Alle Anforderungen müssen zu Projektbeginn vollständig feststehen.',
          'Es wird in kurzen Iterationen entwickelt.',
          'Änderungswünsche sind auch spät im Projekt willkommen.',
          'Getestet wird erst ganz am Ende.',
        ],
        answer: [0, 2, 3],
        explanation:
          'Feste Anforderungen zu Beginn und Tests erst am Ende sind typisch für den Wasserfall. Agil heißt: kurze Zyklen, frühes Feedback, Änderungen einplanen.',
      },
      {
        id: 'q7',
        type: 'single',
        prompt:
          'Ein Systemhaus entwickelt Steuerungssoftware für Ampelanlagen. Die Anforderungen sind gesetzlich vorgegeben, jeder Test muss lückenlos dokumentiert sein. Welches Modell passt am besten?',
        options: ['Scrum', 'Kanban', 'V-Modell', 'Extreme Programming'],
        answer: 2,
        explanation:
          'Stabile Anforderungen, Sicherheitskritik und Nachweispflichten sprechen für das V-Modell: Zu jeder Entwicklungsstufe gibt es eine geplante, dokumentierte Teststufe.',
      },
      {
        id: 'q8',
        type: 'single',
        prompt: 'Welche Methode setzt auf **WIP-Limits** und einen kontinuierlichen Arbeitsfluss ohne feste Sprints?',
        options: ['Scrum', 'Kanban', 'Wasserfallmodell', 'Spiralmodell'],
        answer: 1,
        explanation:
          'Kanban begrenzt die Zahl gleichzeitig bearbeiteter Aufgaben je Spalte (Work in Progress). So werden Engpässe sichtbar. Feste Sprints gibt es dort nicht.',
      },
      {
        id: 'q9',
        type: 'wahr-falsch',
        prompt: 'Ein Sprint in Scrum dauert höchstens vier Wochen.',
        answer: true,
        explanation:
          'Ein Sprint ist eine feste Zeitbox von 1 bis 4 Wochen. Kurze Sprints bedeuten häufigeres Feedback.',
      },
      {
        id: 'q10',
        type: 'freitext',
        prompt:
          'Nenne je einen Vorteil und einen Nachteil des Wasserfallmodells und von Scrum.',
        modelAnswer:
          '**Wasserfall:** Vorteil – Kosten und Termine sind gut planbar. Nachteil – späte Änderungen sind teuer, Fehler fallen erst spät auf.\n**Scrum:** Vorteil – flexibel bei Änderungen, der Kunde sieht früh Ergebnisse. Nachteil – Gesamtkosten und Endtermin sind schwer vorab festzulegen, das Team braucht viel Disziplin.',
        keywords: ['planbar', 'Änderung', 'flexibel', 'Feedback'],
        explanation:
          'Die Vorteile des einen Modells sind meist die Nachteile des anderen: Planbarkeit gegen Flexibilität.',
      },
    ],
  },
};
