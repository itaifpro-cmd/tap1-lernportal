# Didaktik – wie das Portal Lernen unterstützt

Die Seite **„So lernst du hier“** (`/so-lernst-du`) erklärt das Folgende in einfacher Sprache.
Dieses Dokument richtet sich an alle, die Inhalte schreiben oder Funktionen bauen. Es zeigt, welches
Prinzip wo im Code steckt.

## Acht Prinzipien und ihre Umsetzung

| Prinzip | Kernaussage | Umsetzung im Portal |
| --- | --- | --- |
| **Verteilt lernen** (Spacing) | Mehrere kurze Einheiten mit Abstand wirken besser als Pauken am Stück. | Lernplan (`src/lib/planner.ts`) mit Tagesbudgets je Tagestyp; Lernkarten mit wachsenden Abständen (`src/lib/srs.ts`). |
| **Abrufen** (Retrieval Practice) | Selbst abfragen schlägt Wiederlesen. | Jede Lektion enthält Abfragen (`check`, `aufdecken`); je Unterthema Lernkarten und ein Quiz; das Quiz liegt frühestens am Tag nach der Lektion. |
| **Mischen** (Interleaving) | Gemischte Aufgaben trainieren, das passende Verfahren zu erkennen. | Der Lernplan wechselt zwischen den drei Teilen ab; gemischtes Quiz; Probeklausuren über alle Themen. |
| **Lösungsbeispiele** (Worked Examples) | Neue Rechenwege zuerst an vorgerechneten Beispielen lernen. | Folienblock `schritte` (Schritt für Schritt aufdecken); Rechentrainer mit Rechenweg zu jeder Aufgabe (`src/lib/trainers.ts`). |
| **Bild und Wort** (Dual Coding, Multimedia) | Ein erklärendes Bild neben kurzem Text wird besser verstanden. | Interaktive Diagramme (`src/diagrams/`), nur wo sie Abläufe oder Strukturen zeigen. |
| **Aus Fehlern lernen** | Fehler zeigen, was sich zu üben lohnt, wenn die Korrektur bald folgt. | Sofortiges Feedback mit Erklärung; Fehlerheft: eine Frage gilt nach zwei richtigen Antworten in Folge als gelöst. |
| **Wann und wo festlegen** (Implementation Intentions) | „Wenn …, dann lerne ich …“ klappt besser als gute Vorsätze. | Feste Lerntage im Lernplan; Export als .ics in den eigenen Kalender. |
| **Schlaf und Pausen** | Schlaf festigt Gelerntes, Durchlernen schadet. | Puffertage, lernfreie Tage, am Tag vor der Prüfung nur lockeres Wiederholen. |

## Lernkarten (Leitner-System)

| Box | 1 Neu | 2 Frisch | 3 Gefestigt | 4 Sicher | 5 Stark | 6 Gemeistert |
| --- | --- | --- | --- | --- | --- | --- |
| Nächste Wiederholung | sofort | nach 1 Tag | nach 3 Tagen | nach 7 Tagen | nach 14 Tagen | nach 30 Tagen |

- **Gewusst:** eine Box weiter.
- **Schwer:** bleibt in der Box, kommt nach dem halben Abstand wieder, mindestens nach 1 Tag.
- **Nochmal:** zurück in Box 2 („Frisch“) und heute noch einmal.
- **Vor der Prüfung:** Jede gelernte Karte wird spätestens am Vortag der Prüfung fällig.

## Einheiten und Abschluss

- Ein Unterthema besteht aus **Lektion → Lernkarten → Quiz**.
- Eine Lektion ist erledigt, wenn die letzte Folie erreicht ist. Ein Kartenstapel ist erledigt, wenn jede
  Karte in einer Runde mindestens mit „Schwer“ bewertet wurde („Nochmal“-Karten kommen in derselben Runde wieder). Ein Quiz ist erst bestanden ab **80 %** (`DEFAULT_PASS_PERCENT`,
  pro Unterthema änderbar).
- Ein **Thema ist geschafft**, wenn alle Einheiten aller Unterthemen erledigt und alle Quizze bestanden sind.
- Fortschrittsbalken zeigen Teilfortschritt: gesehene Folien und gelernte Karten zählen bis höchstens 90 %.
  Die letzten 10 % gibt es nur für den Abschluss.

## Lernplan-Regeln

| Regel | Wert |
| --- | --- |
| Tagesbudget in Minuten (Betrieb / Schule / frei / Lerntag) | entspannt 20 / 40 / 45 / 150 · ausgewogen 30 / 60 / 75 / 240 · intensiv 45 / 90 / 120 / 300 |
| Wiederholungsanteil je Lerntag | 15 %, mindestens 5 Minuten |
| Puffertag | Der **kürzeste** Lerntag jeder Woche mit mindestens 4 Lerntagen (bei Gleichstand der spätere). Kein neuer Stoff, nur Nachholen und Wiederholen. |
| Endspurt | Die letzten **10 Tage** vor der Prüfung (änderbar: 5, 7, 10 oder 14). Kein neuer Stoff. |
| Probeklausuren | 2 × 120 Minuten (90 Min. schreiben und 30 Min. auswerten): die erste am längsten Tag der ersten Endspurt-Hälfte, die zweite am längsten Tag der zweiten Hälfte. |
| Vortag der Prüfung | Nur lockeres Wiederholen. |
| Reihenfolge | Vorhandene Inhalte vor noch fehlenden; die Teile wechseln sich ab; innerhalb eines Unterthemas Lektion → Karten → Quiz. |
| Überlauf | Was nicht passt, landet auf Puffertagen und zuletzt im Endspurt. Der Assistent warnt („Knapp“, „Passt nicht“). |
| Soll/Ist | „voraus / im Plan / hinterher“ in Lerntagen, gerechnet aus den geplanten und den erledigten Minuten bis gestern. |

Die Annahmen zu den Tagestypen kommen aus der Ausbildung: Ein Betriebstag hat etwa 8 Stunden Arbeit,
ein Berufsschultag etwa 5 Stunden Unterricht. Schultage bekommen deshalb mehr Lernzeit als Betriebstage.

## Lernmodi: Interaktiv und Fokus

„Lerntypen“ (visuell, auditiv …) sind nicht belegt (Pashler et al., 2008). Die Modi passen deshalb
nicht zu einem Typ, sondern zum Umgang mit **Ablenkung**:

| | Interaktiv | Fokus |
| --- | --- | --- |
| Lösungsschritte, Eselsbrücken | einzeln aufdecken | sofort alle sichtbar |
| Diagramme | erkunden (Klicken, Regler) | Gesamtansicht |
| Übergänge und Konfetti | sanft animiert, Konfetti an | kurz und ruhig, kein Konfetti |

„Bewegung reduzieren“ (Einstellungen oder Betriebssystem) schaltet Animationen unabhängig vom Modus ab.

## Schreiben für Azubis

Die Schreibregeln (Du-Form, eine Idee pro Folie, aktive Abfragen, Beispiele aus dem Betrieb) stehen in
[`INHALTE.md`](INHALTE.md).

## Quellen

- Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T. & Rohrer, D. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. *Psychological Bulletin, 132*(3), 354–380.
- Diekelmann, S. & Born, J. (2010). The memory function of sleep. *Nature Reviews Neuroscience, 11*(2), 114–126.
- Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J. & Willingham, D. T. (2013). Improving students’ learning with effective learning techniques. *Psychological Science in the Public Interest, 14*(1), 4–58.
- Gollwitzer, P. M. (1999). Implementation intentions: Strong effects of simple plans. *American Psychologist, 54*(7), 493–503.
- Gollwitzer, P. M. & Sheeran, P. (2006). Implementation intentions and goal achievement: A meta-analysis of effects and processes. *Advances in Experimental Social Psychology, 38*, 69–119.
- Leitner, S. (1972). *So lernt man lernen.* Freiburg: Herder.
- Mayer, R. E. (2009). *Multimedia Learning* (2. Aufl.). Cambridge University Press.
- Metcalfe, J. (2017). Learning from errors. *Annual Review of Psychology, 68*, 465–489.
- Paivio, A. (1986). *Mental Representations: A Dual Coding Approach.* Oxford University Press.
- Pashler, H., McDaniel, M., Rohrer, D. & Bjork, R. (2008). Learning styles: Concepts and evidence. *Psychological Science in the Public Interest, 9*(3), 105–119.
- Roediger, H. L. & Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. *Psychological Science, 17*(3), 249–255.
- Rohrer, D. & Taylor, K. (2007). The shuffling of mathematics problems improves learning. *Instructional Science, 35*(6), 481–498.
- Sweller, J. & Cooper, G. A. (1985). The use of worked examples as a substitute for problem solving in learning algebra. *Cognition and Instruction, 2*(1), 59–89.
