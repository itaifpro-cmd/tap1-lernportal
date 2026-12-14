# Inhalte erstellen und ersetzen

> **Platzhalter-Regel:** Alle Inhalte mit `status: 'platzhalter'` sind recherchierte **Testdaten**.
> Sobald eigene Materialien (Listen, Skripte, Prüfungsthemen) geliefert werden, werden sie
> **ohne Rückfrage ersetzt** – Struktur, Texte, Karten, Fragen und Probeklausuren.
> In der App sind sie mit einem gelben „Platzhalter“-Abzeichen markiert.

## Aufbau

```
Teil (3×)  →  Thema  →  Unterthema  →  Einheiten
                                        ├─ Lektion     (Folien zum Durchklicken)
                                        ├─ Lernkarten  (Spaced Repetition, Leitner-System)
                                        └─ Quiz        (Bestehensgrenze 80 %)
```

- Inhalte liegen in `src/content/teil-1|2|3/` – je Unterthema eine Datei.
- Das Inhaltsmodell mit allen Feldern steht in `src/content/types.ts`.
- Referenz für Aufbau und Tonalität: `src/content/teil-1/umfeldanalyse.ts`.
- Unterthemen ohne Inhalt werden mit `geplant(...)` angelegt (`src/content/helpers.ts`). Sie erscheinen
  als „Inhalt folgt“ und werden im Lernplan mit geschätzter Dauer eingeplant.
- Probeklausuren: `src/content/exams/` (4 Aufgaben, Summe 100 Punkte).

## Status-Werte

| Status        | Bedeutung                                        | Anzeige          |
| ------------- | ------------------------------------------------ | ---------------- |
| `platzhalter` | Testdaten, werden ersetzt                        | gelbes Abzeichen |
| `entwurf`     | Echte Inhalte, noch nicht fachlich geprüft       | graues Abzeichen |
| `final`       | Geprüft und freigegeben                          | kein Abzeichen   |

## Schreibregeln (Zielgruppe: Azubis)

- **Du-Form**, kurze Sätze, Fachbegriffe beim ersten Auftreten erklären.
- **Eine Idee pro Folie.** Lieber eine Folie mehr als eine Textwand (max. ca. 60 Wörter Fließtext).
- Jede Lektion enthält mindestens eine **aktive Abfrage** (`check` oder `aufdecken`) – Abrufen schlägt Lesen.
- Beispiele immer aus dem **IT-Betriebsalltag**.
- Eselsbrücken nur, wenn sie wirklich helfen (Listen, Reihenfolgen).
- Diagramme nur, wenn sie etwas erklären, das Text schlecht kann (Abläufe, Strukturen, Zusammenhänge).
- Quizfragen: gemischte Typen, jede mit kurzer Erklärung, warum die Antwort stimmt.
- Probeklausuren: Sie-Form und Operatoren wie in der echten Prüfung („Nennen Sie …“, „Erläutern Sie …“).

## Textformat

In Texten funktionieren `**fett**`, `*kursiv*`, `` `Code` ``, Zeilenumbrüche (`\n`), Listen (`- ` am Zeilenanfang)
und einfache Tabellen im Markdown-Stil (`| a | b |`).

## Prüfen

```bash
npm run inhalte   # validiert alle Inhalte und zeigt eine Statusübersicht
```

## Verfügbare Diagramme (`type: 'diagramm'`)

| id             | Zeigt                                                                 | props                                            |
| -------------- | --------------------------------------------------------------------- | ------------------------------------------------ |
| `pestle`       | PESTLE-Ring, Eselsbrücken-Kette, Bezug zur SWOT-Matrix                | `start?: 'erkunden' \| 'kette' \| 'swot'`        |
| `osi`          | OSI-Schichten, TCP/IP-Zuordnung, Eselsbrücke, Kapselung               | `start?: 'schichten' \| 'eselsbruecke' \| 'kapselung'` |
| `bit-schalter` | 8 Bit-Schalter mit Dezimal-/Hex-Wert, optional Zielzahl-Challenge     | `ziel?: number`                                  |
| `subnetz`      | IPv4-Adresse binär, Präfix-Regler, Netz/Broadcast/Hosts               | `ip?: string`, `prefix?: number`                 |
| `cia`          | Schutzziele-Dreieck mit Bedrohungen und Maßnahmen                     | –                                                |
| `pdca`         | PDCA-Zyklus mit Phasen-Details                                        | –                                                |
| `backup-arten` | Wochenvergleich Voll / inkrementell / differenziell                   | `start?: 'voll' \| 'inkrementell' \| 'differenziell'` |

Alle Diagramme mit ihren Optionen zeigt die **Diagramm-Galerie** unter `/diagramme` (Einstellungen → Mehr).
Ein neues Diagramm wird in `src/diagrams/registry.tsx` registriert. Soll es unter **Üben → Interaktive
Modelle** erscheinen, kommt es zusätzlich in die Liste `MODELS` in `src/features/practice/models.ts`
(mit Teil und passendem Unterthema).

## Illustrationen

Teile, Themen und die Bereiche der App zeigen animierte Vektor-Illustrationen statt Icons. Sie liegen
in `src/illustrations/` und sind in `registry.ts` eingetragen.

- **Zuordnung über die id.** Teil `teil-2` bekommt die Szene `teil-2`, Thema `netzwerke` die Szene
  `netzwerke`. Soll ein Thema ein anderes Bild nutzen, setzt du `illustration: '<name>'` im Thema.
- **Ohne passende Szene** erscheint das Buch `thema`. `npm run inhalte` listet solche Themen auf.
  Ein Name, den es nicht gibt, lässt den Test scheitern. Jeder Teil braucht eine eigene Szene.
- **Beim Ersetzen:** Bleibt ein Thema inhaltlich gleich, behält es seine id und damit sein Bild.
  Neue Themen bekommen eine neue Szene oder ein `illustration`-Feld mit einem passenden Namen.
- Alle Szenen zeigt die **Illustrations-Galerie** unter `/illustrationen` (Einstellungen → Mehr),
  mit Schaltern für Animation, Hintergrund und kleine Größe.

| Gruppe    | Namen                                                                                          |
| --------- | ---------------------------------------------------------------------------------------------- |
| Teile     | `teil-1`, `teil-2`, `teil-3`                                                                   |
| Themen    | `unternehmen-markt`, `kundenberatung`, `projektmanagement`, `beschaffung`, `hardware`,         |
|           | `zahlen-einheiten`, `netzwerke`, `software-betrieb`, `programmierung`, `it-sicherheit`,        |
|           | `datenschutz`, `datensicherung`, `qualitaet`, `thema` (Ersatz)                                 |
| Einheiten | `lektion`, `karten`, `quiz`, `wiederholen`                                                     |
| Bereiche  | `start-morgen`, `start-tag`, `start-abend`, `lernen`, `ueben`, `fehlerheft`, `pruefung`,       |
|           | `probeklausur`, `archiv`, `lernplan`                                                           |
| Zustände  | `geschafft`, `pause`, `baustelle`, `nicht-gefunden`                                            |

Eine neue Szene ist eine React-Komponente in `src/illustrations/scenes/` (SVG 120 × 120, Boden bei
y ≈ 104). Farben kommen aus `C` in `kit.tsx` und folgen damit der Teilfarbe sowie Hell und Dunkel.
Bewegung kommt über die Klassen `i-*` (Schleife) und `e-*` (Auftritt) aus `illustrations.css`, die
Werte setzt `m({ d, t, o, dx, dy, r, s })`. Danach in `registry.ts` eintragen und in der Galerie hell
und dunkel ansehen.

## Rechentrainer

Die Aufgaben werden erzeugt, nicht geschrieben: `src/lib/trainers.ts` enthält Zahlensysteme, Subnetting
sowie Speicher und Übertragung, jeweils mit Rechenweg. Ein neuer Aufgabentyp braucht einen Generator mit
`steps` (Rechenweg) und eine Prüfung der Antwort. `src/lib/trainers.test.ts` stellt sicher, dass jede
angezeigte Lösung die eigene Prüfung besteht.

## Probeklausuren

- Liegen in `src/content/exams/` und werden in `exams/index.ts` eingetragen.
- Aufbau wie die AP1: eine **Ausgangssituation**, **4 Aufgaben à 25 Punkte**, 90 Minuten, Operatoren in Sie-Form.
- Jede Teilaufgabe hat eine Musterlösung und Bewertungshinweise. Rechenaufgaben mit eindeutigem Ergebnis
  werden automatisch geprüft, alles andere bewerten die Lernenden selbst anhand der Musterlösung.
- **Keine echten IHK-Prüfungen übernehmen** (Urheberrecht). Echte alte Prüfungen binden die Lernenden
  lokal über **Prüfung → Prüfungsarchiv** ein.
