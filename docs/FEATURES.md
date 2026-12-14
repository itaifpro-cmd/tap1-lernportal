# Funktionen und Ideen für später

## Vorhanden (Grundgerüst)

| Bereich | Funktion | Wo |
| --- | --- | --- |
| Allgemein | Animierte Vektor-Illustrationen für Teile, Themen, Lernfelder und Bereiche (stehen bei Fokus und „Bewegung reduzieren“ still); Hell, Dunkel, Auto; Bewegung reduzieren; PWA (installierbar, offline); Seitenleiste am Desktop, Leiste unten am Handy | `src/layout/`, `vite.config.ts` |
| Start | Gruß und Countdown, Willkommens-Hinweis, „Als Nächstes“ (laut Plan, mit Überfällig-Hinweis), heute laut Plan, Wiederholen, Prüfungstraining, Fortschritt je Teil, Lernaktivität | `src/features/dashboard/` |
| Lernen | 3 Teile → Themen → Unterthemen; Lektionen als Folien (Texte, Abfragen, Schritte, Eselsbrücken, Diagramme, Videos), Lernkarten, Quiz mit 7 Fragetypen; Lernfeld-Seiten mit Kann-Liste zum Abhaken (Listen der Schule je Lehrjahr, Lernziele, Themen aus dem Unterricht) | `src/features/learn`, `lesson`, `flashcards`, `quiz` |
| Üben | Fällige Karten, Fehlerheft, gemischtes Quiz, 3 Rechentrainer mit Rechenweg, 7 interaktive Modelle | `src/features/practice/` |
| Prüfung | Probeklausur mit Timer, Entwurf wird gespeichert, Selbstbewertung nach Musterlösung, IHK-Notenschlüssel; Prüfungsarchiv als verknüpfter lokaler Ordner | `src/features/exam/` |
| Lernplan | Assistent in 5 Schritten, Kalender-Import (.ics) für Schule/Urlaub/Freistellung, automatischer Plan mit Puffer, Endspurt und Probeklausuren; Monatskalender, Tageskarte, Soll/Ist, „ab heute neu verteilen“, Export als .ics | `src/features/plan/`, `src/lib/planner.ts` |
| Daten | Alles lokal; Sicherung als JSON herunterladen/einspielen (mit Prüfung) | `src/features/settings/`, `src/lib/backup.ts` |
| Hilfe | „So lernst du hier“ mit Leitner-Demo, Zeitplan und Operatoren; Diagramm- und Illustrations-Galerie für Autor:innen | `src/features/info/`, `src/illustrations/` |

## Ideen für später

Grob nach Nutzen sortiert. Nichts davon ist begonnen.

### Inhalte und Medien
- **Echte Inhalte statt Platzhalter.** Das Wichtigste, siehe [`INHALTE.md`](INHALTE.md).
- **Videos:** Pro Unterthema 1–2 kuratierte YouTube-Videos (`media` oder Folienblock `video`). Sie
  werden datenschutzfreundlich erst nach Klick geladen (youtube-nocookie).
- **Podcasts / Audio:** Kurze Audio-Zusammenfassungen je Thema für unterwegs. In Lektionen gibt es den
  Folienblock `audio` schon mit Player. In der Medienliste eines Themas (`media: { type: 'podcast' }`)
  steht bisher nur „folgt“, dort fehlt noch der Player. Audiodateien kämen nach `public/audio/` oder von
  einem Podcast-Hoster.
- **Weitere Probeklausuren** im AP1-Stil, je mit Ausgangssituation, 4 Aufgaben und Musterlösung.
- **Lernzettel als PDF/Druck:** pro Thema die Kernaussagen auf einer Seite.
- **Illustrationen pro Unterthema** (z. B. als Titelbild der Lektion) und eine eigene Szene für den
  Speicher-Trainer. Bausteine und Regeln stehen in [`INHALTE.md`](INHALTE.md#illustrationen).

### Lernen
- **Suche** (Strg+K) über Themen, Karten und Fragen.
- **Eigene Lernkarten** anlegen, lokal gespeichert.
- **Feinere Wiederholungsplanung** (z. B. FSRS statt fester Leitner-Abstände), wenn genug Daten da sind.
- **Wochenrückblick** am Sonntag: was geschafft ist, was offen ist, was als Nächstes kommt.
- **Aufgaben mit Freitext und Musterlösung** auch außerhalb der Probeklausur (Operatoren üben).

### Konto und Geräte (optional)
- **Freiwillige Synchronisierung** mit Firebase Auth + Firestore, nur für Fortschritt, Plan und
  Einstellungen, **nie für Prüfungsdateien**. Dafür braucht es eine Datenschutzerklärung,
  Firestore-Sicherheitsregeln (jede Person nur ihre eigenen Daten) und eine Lösch-Funktion.
- **Erinnerungen** per Web-Push für fällige Karten. Das braucht einen Server. Bis dahin hilft der
  Kalender-Export.

### Qualität
- **Content-Security-Policy** in `firebase.json`, sobald feststeht, welche externen Quellen gebraucht werden
  (YouTube-Embed).
- **End-to-End-Tests** (Playwright) für Lektion, Quiz, Probeklausur und Lernplan-Assistent.
- **Barrierefreiheits-Audit** (axe, Tastatur, Screenreader) und Kontrast-Check der Teilfarben.
- **Analyse ohne Tracking:** höchstens anonyme, selbst gehostete Zählung (z. B. Plausible), nur nach Zustimmung.
