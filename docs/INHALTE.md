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

## Stand der Inhalte (2026-12-14)

Aus den Unterrichtsunterlagen (Teams-Export, siehe `quellen/teams/INDEX.md` und `docs/QUELLEN.md`)
in eigenen Worten erstellt. Ein Mensch prüft und setzt danach `final`.

| Unterthema | Datei | Status | Grundlage |
| ---------- | ----- | ------ | --------- |
| Vorgehensmodelle | `teil-1/vorgehensmodelle.ts` | `entwurf` | Vorträge LF5/LF8 |
| Netzplan & Gantt | `teil-1/netzplan-gantt.ts` | `entwurf` | Vortrag LF8; Gantt nur aus Kann-Liste |
| Handelskalkulation | `teil-1/bezugskalkulation.ts` | `platzhalter` | nur Kann-Liste + Lernzettel-Stichpunkte |
| Kaufvertrag & -störungen | `teil-1/vertragsarten.ts` | `platzhalter` | nur Kann-Listen + Lernzettel-Stichpunkte |
| Virtualisierung, Container & Cloud | `teil-2/virtualisierung-cloud.ts` | `entwurf` | Unterlagen Docker, VM vs. Container, Lernzettel LF2 |
| Algorithmen & Schreibtischtest | `teil-2/algorithmen.ts` | `entwurf` | Vortrag LF5, Lernzettel LF5, Methodenanleitung |
| OOP & UML-Klassendiagramm (neu) | `teil-2/oop-uml.ts` | `entwurf` | Vortrag + Lösungen LF8 |
| Datenbanken | `teil-2/datenbanken.ts` | `platzhalter` | nur Kann-Liste + Lernzettel-Stichpunkte |
| Firewall, DMZ & IDS/IPS (neu) | `teil-3/firewall.ts` | `entwurf` | Unterlage Firewall LF4 |
| Testverfahren | `teil-3/testverfahren.ts` | `platzhalter` | nur Kann-Listen LF5/LF8 |
| CPS, IoT & Industrie 4.0 (LF7) | `teil-2/cps-grundlagen.ts` | `entwurf` | Fachbuch LF 6–9 Kap. 2.1, Vortrag LF7 |
| Aufbau eines CPS (LF7) | `teil-2/cps-aufbau.ts` | `entwurf` | Fachbuch Kap. 2.1.4, 2.3.2 |
| Funktechniken & Protokolle (LF7) | `teil-2/iot-funk.ts` | `entwurf` | Fachbuch Kap. 2.2.1 |
| MQTT, OPC UA & Node-RED (LF7) | `teil-2/mqtt-opcua.ts` | `entwurf` | Fachbuch Kap. 2.2.2, 2.2.3, 2.5.3 |
| CPS analysieren (LF7) | `teil-2/cps-analyse.ts` | `entwurf` | Fachbuch Kap. 2.3 |
| CPS-Projekt & Inbetriebnahme (LF7) | `teil-2/cps-projekt.ts` | `entwurf` | Fachbuch Kap. 2.4.1, 2.5 |
| DevOps, CI/CD & Git (LF7) | `teil-2/devops-git.ts` | `entwurf` | Fachbuch Kap. 2.4.2 |
| CPS optimieren, FMEA (LF7) | `teil-2/cps-optimieren.ts` | `entwurf` | Fachbuch Kap. 2.6 |

`platzhalter` heißt hier: Lernziele (`goals`) stammen aus der Kann-Liste, der Stoff aber aus
allgemeinem Fachwissen. Mit einer echten Unterlage zum Thema wird daraus ein `entwurf`.

**Buchverweise:** Über `media: [buchLink(seite, 'Buch: …')]` (`src/content/buch.ts`) bekommt ein
Unterthema Links auf Seiten des Fachbuchs LF 6–9 in der BiBox. Sie erscheinen unter „Vertiefen“ auf
der Themen- und der Lernfeld-Seite. Welche Seiten wozu gehören, steht in `docs/QUELLEN.md`.

## Lernfelder

Neben den drei Prüfungsteilen hat jedes Unterthema ein oder mehrere Lernfeld-Tags (LF1–LF9).
Die Zuordnung steht zentral in `src/content/lernfelder.ts` (`LERNFELD_ZUORDNUNG`), das wichtigste
Lernfeld zuerst. Unter `/lernen/lernfeld/lf7` usw. sieht man alles zu einem Lernfeld; die Lernen-Seite
zeigt dafür Kacheln.

- Ein neues Unterthema braucht einen Eintrag in der Zuordnung. Der Inhaltstest schlägt sonst fehl.
- `fehlt` listet Themen aus dem Unterricht, die es im Portal noch nicht gibt. Sie erscheinen auf der
  Lernfeld-Seite als „fehlt hier noch“.
- Die Zuordnung stammt teils aus den Kann-Listen und Unterlagen (`quellen/teams/INDEX.md`), teils aus
  dem Rahmenlehrplan. Sie ist ungeprüft.
- Jedes Lernfeld zeigt eine Illustration (`illustration` in `LERNFELDER`, z. B. `cps` für LF 7). Es gibt
  keine eigenen Lernfeld-Szenen, sondern passende Themen-Szenen (siehe „Illustrationen“).

## Kann-Listen

Jedes Lernfeld hat unter `/lernen/lernfeld/<id>/kann-liste` eine Kann-Liste zum Abhaken. Die Lernfeld-Seite
verlinkt sie oben. Die Haken liegen nur im Browser (`ap1:progress` → `kann`) und stecken in der Sicherung.

Die Seite setzt sich aus drei Quellen zusammen, Logik in `src/lib/kann.ts`:

1. **Kann-Listen der Schule** aus `src/content/kannlisten.ts` (`KANN_LISTEN`). Eine Liste gehört zu einem
   Lernfeld, optional zu einem Lehrjahr (`lehrjahr: 1 | 2 | 3`). Gibt es für ein Lernfeld mehrere Lehrjahre,
   kann man auf der Seite nach Lehrjahr filtern. Jede Liste und jeder Punkt hat eine feste `id`, daran hängt
   der Haken (`liste:<listen-id>:<punkt-id>`). Ändert sich nur der Text, bleibt die id. Über `subtopics`
   bekommt ein Punkt Links zum Nachlernen.
2. **Lernziele der Unterthemen** (`goals`), die zum Lernfeld gehören. Sie sind auch auf den Themenseiten
   abhakbar, mit demselben Haken (`ziel:<unterthema-id>:<hash>`). Ändert sich der Text eines Ziels, ist der
   Haken weg. Deshalb müssen Lernziele je Unterthema eindeutig sein (Inhaltstest).
3. **`fehlt`** aus `lernfelder.ts`: Themen aus dem Unterricht ohne Lektion, ebenfalls abhakbar.

Regeln für `kannlisten.ts`:

- Namensfrei: keine Lehrkräfte, Klassen oder Teams-Dateinamen. Quelle kurz in `quelle`, Datum in `stand`.
- Wortlaut der Schule übernehmen („Ich kann …“), nur Tippfehler korrigieren.
- SOWI-Listen hängen an Lernfeld 1 (wie in `quellen/teams/INDEX.md`). LF 10–12 kommen nicht ins Portal.
- Der Test in `src/lib/kann.test.ts` prüft eindeutige ids, gültige Lernfelder und gültige Links.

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

Teile, Themen, Lernfelder und die Bereiche der App zeigen animierte Vektor-Illustrationen statt Icons. Sie liegen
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
|           | `zahlen-einheiten`, `netzwerke`, `software-betrieb`, `programmierung`, `cps`,                  |
|           | `it-sicherheit`, `datenschutz`, `datensicherung`, `qualitaet`, `thema` (Ersatz)                |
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
