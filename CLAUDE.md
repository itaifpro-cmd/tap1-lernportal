# CLAUDE.md – Hinweise für die Arbeit an diesem Repo

Lernportal für die AP1 (Abschlussprüfung Teil 1) der IT-Berufe, Schwerpunkt Anwendungsentwicklung.
Vite + React 19 + TypeScript + Tailwind 4. Daten bleiben lokal, gehostet wird auf Firebase.
Überblick für Menschen: `README.md`.

## Platzhalter-Regel (wichtig, gilt dauerhaft)

- Alles mit `status: 'platzhalter'` ist **recherchierte Testdaten**: Unterthemen in
  `src/content/teil-1|2|3/` und die Probeklausuren in `src/content/exams/`.
- Liefert die Nutzerin oder der Nutzer eigene Materialien (Themenlisten, Skripte, Prüfungsthemen,
  Aufgaben), werden die Platzhalter **ohne Rückfrage ersetzt**: Struktur, Texte, Karten, Fragen und
  Probeklausuren. Danach gilt der Status `entwurf` (echt, ungeprüft). `final` vergibt nur ein Mensch.
- Ids möglichst stabil halten, wenn ein Thema inhaltlich gleich bleibt. Fortschritt, Lernkarten und
  Fehlerheft hängen an `subtopicId`, `cardId` und `questionId`.
- Nach dem Ersetzen `npm run inhalte` ausführen und `docs/INHALTE.md` aktuell halten (Diagramme, Modelle).
- Neue Testdaten immer als `platzhalter` markieren. In der App bekommen sie dann ein gelbes Abzeichen.
- Kann-Listen der Schule kommen namensfrei nach `src/content/kannlisten.ts` (feste ids, Regeln in
  `docs/INHALTE.md` unter „Kann-Listen“).

## Grenzen

- **Keine echten IHK-Prüfungen ins Repo.** Die Aufgaben sind urheberrechtlich geschützt (ZPA/IHK).
  Alte Prüfungen binden die Lernenden selbst als lokalen Ordner ein (`src/features/exam/archive.ts`).
- **Keine Nutzerdaten auf Server.** Kein Upload von Prüfungen, kein Tracking. Eine Synchronisierung
  wäre höchstens freiwillig und braucht Datenschutzhinweise (siehe `docs/FEATURES.md`).
- **Keine persönlichen Daten committen**, etwa Kalendereinträge oder Namen. Testdaten für Screenshots
  bleiben außerhalb des Repos.
- **Firebase-Deploy nur nach ausdrücklicher Freigabe.** `.firebaserc` enthält einen Platzhalter.

## Code-Konventionen

- UI-Texte auf Deutsch, Du-Form, einfache Sprache. Ausnahme: Prüfungsaufgaben in Sie-Form mit Operatoren.
- **Seitenmodule exportieren nur die Seitenkomponente.** `App.tsx` lädt Seiten lazy über
  `page(loader, name)`, und jeder Export muss eine Komponente sein. Hilfsfunktionen und Konstanten gehören
  in eigene Module (z. B. `planUi.tsx`, `usePlan.ts`, `lib/*`).
- Farben nur über Tokens aus `src/index.css`: `bg-surface`, `text-fg-muted`, `text-primary-ink`, die
  Teilfarben über die Klasse `.part-1|2|3` mit `bg-part`/`text-part-ink`, Lernplan-Farben über `bg-plan-*`.
  Hell und dunkel immer beide prüfen.
- Tailwind: Hat ein Element schon eine `display`-Klasse, zum Ausblenden `max-sm:hidden` nehmen statt
  `hidden sm:flex`.
- `Segmented` nutzt `layoutId` aus dem Label, also braucht jedes `label` auf einer Seite einen eigenen Namen.
- lucide-react (v1.x) kennt einige alte Namen nicht. Stattdessen: `TreePalm`, `Trash`, `LinkOff`,
  `CircleQuestionMark`, `Ellipsis`, `TriangleExclamationPoint`, `Image as ImageIcon`.
- Bewegung: `motion/react`. `MotionConfig` respektiert „Bewegung reduzieren“. Im Lernmodus „Fokus“ ist
  alles sofort sichtbar (`useSettings().learnMode === 'fokus'`).
- **Illustrationen statt Icons** für Teile, Themen, Lernfelder, Bereiche und leere Zustände: `<Illustration name>` bzw.
  `<IllustrationTile>` aus `src/illustrations/`. Szenen in `scenes/*`, Eintrag in `registry.ts`, Regeln in
  `docs/INHALTE.md`. Farben nur über `C` aus `kit.tsx` (`--ill-*`, abgeleitet aus `--part`), Bewegung über
  `i-*`/`e-*` aus `illustrations.css` mit `m({...})`. Ein animiertes Element trägt kein SVG-`transform`
  (in ein `<g>` packen). Bei Fokus, „Bewegung reduzieren“ und `prefers-reduced-motion` stehen sie still.
  Neue Szenen in der Galerie `/illustrationen` hell und dunkel prüfen. lucide bleibt für Bedienelemente.
- Lokale Speicher-Keys: `ap1:progress`, `ap1:settings`, `ap1:plan`, `ap1:exam-draft:<id>` und in IndexedDB
  `archive:*`. Wer eine Datenform ändert, erhöht die Store-`version` und schreibt eine Migration. Den
  Import in `src/lib/backup.ts` dabei anpassen.

## Prüfen vor dem Commit

```bash
npm run typecheck
npm test
npm run build
```

Die Lernplan-Regeln (Tempo, Puffertag, Endspurt, Probeklausuren) stehen im Kopf von
`src/lib/planner.ts` und sind in `planner.test.ts` abgesichert. Wer die Regeln ändert, passt die Tests an
und hält `docs/DIDAKTIK.md` aktuell.
