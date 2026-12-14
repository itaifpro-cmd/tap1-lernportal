# AP1 Lernportal

Lernportal für die **Abschlussprüfung Teil 1 (AP1)** der IT-Berufe, mit dem Schwerpunkt
Fachinformatiker/-in Anwendungsentwicklung. Es läuft im Browser, auf dem Handy auch als App (PWA),
hat einen hellen und einen dunklen Modus und speichert alles **nur lokal auf dem Gerät**.

> **Inhalte sind Platzhalter.** Alle Lerninhalte mit `status: 'platzhalter'` sind recherchierte
> Testdaten. Sie werden durch geprüfte Unterlagen ersetzt, sobald diese vorliegen. Die genaue Regel
> steht in [`docs/INHALTE.md`](docs/INHALTE.md).

## Was drin ist

| Bereich | Kurz |
| --- | --- |
| **Lernen** | 3 Teile → Themen → Unterthemen. Jedes Unterthema hat eine Lektion (Folien zum Durchklicken), Lernkarten und ein Quiz. Ein Thema ist geschafft, wenn alle Einheiten erledigt und die Quizze bestanden sind. Dieselben Inhalte gibt es nach Lernfeld sortiert, jedes Lernfeld mit einer **Kann-Liste** zum Abhaken. |
| **Üben** | Fällige Lernkarten (Leitner-System), Fehlerheft, gemischtes Quiz, Rechentrainer (Zahlensysteme, Subnetting, Speicher und Übertragung) und interaktive Modelle. |
| **Prüfung** | Probeklausur unter Prüfungsbedingungen (90 Min., 4 × 25 Punkte, IHK-Notenschlüssel). **Prüfungsarchiv:** Alte Prüfungen bleiben im eigenen Ordner. Sie werden verknüpft statt hochgeladen, es entstehen keine Kopien. |
| **Lernplan** | Assistent: Prüfungstermin, Wochentage (Betrieb, Schule, frei), Urlaub und Blockunterricht, auch per Kalender-Import (.ics). Der Plan verteilt den Stoff automatisch, mit Puffertagen, Endspurt und zwei Probeklausuren. Dazu kommen Kalender, Soll/Ist-Anzeige („voraus / hinterher“) und Export in den eigenen Kalender. |
| **Start** | Was heute dran ist, Weiterlernen, Wiederholen, Fortschritt je Teil und Lernaktivität. |
| **Einstellungen** | Hell, Dunkel oder Auto; Bewegung reduzieren; Lernmodus Interaktiv oder Fokus; Prüfungstermin; Sicherung als JSON-Datei herunterladen oder einspielen. |

Die didaktischen Grundlagen stehen in [`docs/DIDAKTIK.md`](docs/DIDAKTIK.md). Ideen für später stehen in
[`docs/FEATURES.md`](docs/FEATURES.md).

## Loslegen

Voraussetzung ist Node.js 22 oder neuer.

```bash
npm install
npm run dev        # http://localhost:5173
```

| Befehl | Zweck |
| --- | --- |
| `npm run dev` | Entwicklungsserver |
| `npm run build` | Typecheck und Produktions-Build nach `dist/` |
| `npm run preview` | Build lokal ansehen |
| `npm run typecheck` | Nur TypeScript prüfen |
| `npm test` | Alle Tests (Inhalte, Lernplan, Lernkarten, Archiv, Rechentrainer, Sicherung) |
| `npm run inhalte` | Inhalte prüfen und Statusübersicht anzeigen |
| `npm run deploy` | Build und Firebase Hosting |
| `npm run build:artifact` | Vorschau-Build nach `dist-artifact/`, zum Testen als Claude-Artefakt (siehe unten) |
| `npm run pruefungen` | Eigene Prüfungs-PDFs aus `quellen/pruefungen/pdf/` in Seitenbilder umwandeln (nur lokal) |
| `npm run build:artifact:privat` | Wie `build:artifact`, aber mit den lokalen Prüfungen. Nur für ein privates Artefakt |

## Datenschutz: lokal zuerst

- **Kein Konto, kein Server, kein Tracking.** Fortschritt, Lernplan und Einstellungen liegen im
  `localStorage` des Browsers (`ap1:progress`, `ap1:plan`, `ap1:settings`).
- **Alte Prüfungen** werden über die File System Access API als Ordner verknüpft (Chrome und Edge am
  Computer). Der Zugriff wird in IndexedDB gemerkt, die Dateien selbst bleiben im Ordner. In anderen
  Browsern lassen sich Dateien einzeln öffnen, nur für die Sitzung oder auf Wunsch als lokale Kopie.
- **Geräte wechseln:** In den Einstellungen eine Sicherung (JSON) herunterladen und auf dem neuen Gerät
  einspielen. Die Datei wird beim Einspielen streng geprüft.
- **Kalender-Import:** Die .ics-Datei wird im Browser gelesen und nicht hochgeladen.

## Firebase Hosting

1. In der [Firebase-Konsole](https://console.firebase.google.com/) ein Projekt anlegen. Hosting genügt,
   eine Datenbank ist nicht nötig.
2. In `.firebaserc` den Platzhalter `DEIN-FIREBASE-PROJEKT` durch die Projekt-ID ersetzen.
3. Firebase CLI anmelden und veröffentlichen:

   ```bash
   npx firebase-tools login
   npm run deploy
   ```

`firebase.json` leitet alle Pfade auf `index.html` um (Single-Page-App), cacht die Assets lange und
setzt Sicherheits-Header.

## Vorschau als Claude-Artefakt

Zum schnellen Testen am Handy baut `npm run build:artifact` eine Fassung für den Artefakt-Viewer
(Modus `artifact`, siehe `vite.config.ts` und `src/lib/env.ts`). Unterschiede zur echten App:

- Kein Service Worker, keine Installation, kein Offline-Betrieb.
- Die Navigation läuft im Speicher. Die Adresse bleibt gleich, Neuladen führt zur Startseite.
- Sicherung und Kalender-Export laufen über den Download-Dialog des Viewers (`src/lib/download.ts`).
- Ordner verknüpfen und PDFs anzeigen gehen dort nicht. Bilder lassen sich einzeln öffnen.
- Ob der Lernstand erhalten bleibt, hängt vom Viewer ab. Zum echten Lernen die gehostete App nehmen.

## Eigene Prüfungen Frage für Frage

Wer alte Prüfungen als PDF hat, legt sie in `quellen/pruefungen/pdf/`. Der Ordner steht in `.gitignore`
und kommt nie ins Repo. `npm run pruefungen` macht daraus Seitenbilder unter `quellen/pruefungen/seiten/`.
Optional beschreibt dort eine `<gruppe>.struktur.json` die Aufgaben und Teilaufgaben mit Seiten und Punkten.

- Im Dev-Modus (`npm run dev`) liefert Vite die Seiten unter `/pruefungen-lokal/` aus. Sie erscheinen im
  Prüfungsarchiv als „lokal mitgeliefert“.
- **Frage für Frage** (`/pruefung/archiv/bearbeiten`): links die Seite der Aufgabe, rechts ein Antwortfeld
  je Teilaufgabe. Nach dem Abgeben bewertest du dich selbst mit der Lösung daneben.
- `npm run build` (Firebase) enthält die Prüfungen nie. Nur `build:artifact:privat` packt sie ein, und
  so ein Artefakt darf nicht geteilt werden.

## Technik

Vite, React 19, TypeScript, Tailwind CSS 4, React Router, Zustand (mit `persist`), Motion,
date-fns, idb-keyval, Vitest und vite-plugin-pwa.

```
src/
  App.tsx              Routen (Seiten werden nachgeladen)
  layout/              AppShell (Seitenleiste, Navigation), FocusShell (Vollbild), Theme
  components/          UI-Bausteine (Button, Card, Dialog, Field, …)
  content/             Lerninhalte: teil-1|2|3, exams, types.ts  ← hier wird ersetzt
  diagrams/            Interaktive Diagramme (registry.tsx)
  illustrations/       Animierte Vektor-Illustrationen für Teile, Themen, Lernfelder und Bereiche (registry.ts)
  features/            Seiten: dashboard, learn, lesson, flashcards, quiz, practice, exam, plan, settings, info
  lib/                 Logik ohne UI: planner, srs, quiz, trainers, backup, dates, progress
  stores/              Zustand-Stores: progress, settings, plan, toast
docs/
  INHALTE.md           Inhalte schreiben und ersetzen (Platzhalter-Regel)
  DIDAKTIK.md          Lernprinzipien und wie das Portal sie umsetzt
  FEATURES.md          Funktionsüberblick und Ideen für später
```

Die App-Icons in `public/icons/` sind aus `public/favicon.svg` exportiert. Das Logo ist eine „1“ mit
Haken: Teil 1 abhaken.
