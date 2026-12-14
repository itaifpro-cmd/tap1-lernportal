// PLATZHALTER – Lernziele aus der Kann-Liste LF5 (Lernsituation 5) und einem kurzen Lernzettel aus den
// Unterrichtsunterlagen (Teams, Stand 2026-12-12). Der Stoff selbst ist überwiegend aus Allgemeinwissen
// in eigenen Worten erstellt (keine Unterrichtsfolien zu ANSI/SPARC, ERM-Überführung und SQL vorhanden).
// Wird ersetzt, sobald Unterlagen zu LF5 LS5 vorliegen. Fachlich noch ungeprüft.
import type { Subtopic } from '../types';
import { buchLink } from '../buch';

export const datenbanken: Subtopic = {
  id: 'datenbanken',
  title: 'Datenbanken: ER-Modell & SQL-Grundlagen',
  summary: 'Vom ER-Modell über Tabellen mit Primär- und Fremdschlüsseln bis zu den ersten SQL-Befehlen.',
  status: 'platzhalter',
  relevance: 'hoch',
  goals: [
    'Du kannst den Aufbau eines Datenbanksystems mit den drei Ebenen nach ANSI/SPARC beschreiben.',
    'Du kannst Daten und ihre Beziehungen mit einem Entity-Relationship-Modell (Entität, Attribut, Beziehung, Kardinalität 1:1, 1:n, n:m) beschreiben.',
    'Du kannst die Grundbegriffe des relationalen Datenmodells erklären: Tabelle, Primärschlüssel, Fremdschlüssel, referenzielle Integrität.',
    'Du kannst ein ER-Modell nach festen Regeln in Tabellen überführen – auch n:m-Beziehungen über eine Zwischentabelle.',
    'Du kannst mit SQL Tabellen anlegen (DDL) sowie Daten einfügen, ändern, löschen und abfragen (DML).',
  ],
  media: [buchLink(269, 'Buch: Datenbanken (ab S. 269)'), buchLink(277, 'Buch: Normalisierung (ab S. 277)'), buchLink(281, 'Buch: SQL (ab S. 281)'), buchLink(294, 'Buch: NoSQL (ab S. 294)')],
  sources: [
    'Unterricht LF5, Kann-Liste Lernsituation 5 (Stand 2025-11-04)',
    'Lernzettel LF5 (Relationale Datenbanken, ER-Modell, JOINs)',
    'Allgemeines Fachwissen Datenbanken und SQL',
  ],
  lesson: {
    slides: [
      {
        kicker: 'Einstieg',
        title: 'Warum nicht einfach eine Tabelle in Excel?',
        blocks: [
          {
            type: 'text',
            text: 'Ein kleiner IT-Dienstleister führt Kunden und Aufträge in einer einzigen Liste. Die Adresse eines Kunden steht bei jedem Auftrag erneut. Zieht der Kunde um, wird sie an einer Stelle geändert, an drei anderen nicht.',
          },
          {
            type: 'definition',
            term: 'Redundanz und Inkonsistenz',
            text: '**Redundanz** = dieselbe Information ist mehrfach gespeichert. Daraus folgt schnell **Inkonsistenz** = die Kopien widersprechen sich.',
          },
          {
            type: 'definition',
            term: 'Datenbanksystem',
            text: 'Besteht aus der **Datenbank** (den gespeicherten Daten) und dem **DBMS** (Datenbankmanagementsystem, z. B. MariaDB, PostgreSQL, SQLite). Das DBMS verwaltet Zugriff, Rechte und Konsistenz.',
          },
        ],
      },
      {
        kicker: 'Architektur',
        title: 'Drei Ebenen nach ANSI/SPARC',
        blocks: [
          {
            type: 'tabelle',
            head: ['Ebene', 'Was sie beschreibt', 'Beispiel'],
            rows: [
              [
                'Externe Ebene',
                'Die Sicht einzelner Benutzer oder Programme – nur die Daten, die sie brauchen',
                'Die Buchhaltung sieht Rechnungen, der Support sieht Tickets',
              ],
              [
                'Konzeptionelle (logische) Ebene',
                'Die Gesamtstruktur aller Daten: Tabellen, Attribute, Beziehungen',
                'Das Datenmodell mit Kunde, Auftrag, Techniker',
              ],
              [
                'Interne (physische) Ebene',
                'Wie die Daten tatsächlich gespeichert werden',
                'Dateien, Indizes, Speicherorte auf dem Server',
              ],
            ],
          },
          {
            type: 'merke',
            text: 'Ziel ist **Datenunabhängigkeit**: Ändert sich die Speicherung (intern), müssen Programme (extern) nicht angepasst werden.',
          },
        ],
      },
      {
        kicker: 'ER-Modell',
        title: 'Entitäten, Attribute, Beziehungen',
        blocks: [
          {
            type: 'text',
            text: 'Das **Entity-Relationship-Modell (ERM)** zeigt die Datenstruktur grafisch – **bevor** die Datenbank gebaut wird.',
          },
          {
            type: 'tabelle',
            head: ['Symbol (Chen)', 'Bedeutung', 'Beispiel'],
            rows: [
              ['Rechteck', 'Entität(styp): ein Ding, über das Daten gespeichert werden', 'Kunde, Auftrag'],
              ['Raute', 'Beziehung zwischen Entitäten', 'erteilt, bearbeitet'],
              ['Ellipse (Oval)', 'Attribut: eine Eigenschaft', 'Firma, Ort, Datum'],
              ['Unterstrichenes Attribut', 'Primärschlüssel: identifiziert eindeutig', 'KundeNr'],
            ],
          },
          {
            type: 'hinweis',
            tone: 'info',
            text: 'Ein **Primärschlüssel** muss eindeutig sein und darf nicht leer (NULL) sein. Oft nimmt man eine fortlaufende Nummer.',
          },
        ],
      },
      {
        kicker: 'Kardinalitäten',
        title: '1:1, 1:n und n:m',
        blocks: [
          {
            type: 'tabelle',
            head: ['Kardinalität', 'Bedeutung', 'Beispiel IT-Dienstleister'],
            rows: [
              ['1:1', 'Einem A ist genau ein B zugeordnet – und umgekehrt', 'Mitarbeiter – Firmen-Notebook (je eins)'],
              ['1:n', 'Ein A hat viele B, jedes B gehört zu genau einem A', 'Kunde – Auftrag'],
              ['n:m', 'Viele A hängen mit vielen B zusammen', 'Techniker – Auftrag (ein Auftrag, mehrere Techniker)'],
            ],
          },
          {
            type: 'hinweis',
            tone: 'achtung',
            title: 'Min-Max-Notation',
            text: 'Manche Aufgaben nutzen **(min,max)** statt 1 und n. Die Angabe steht an der Entität und sagt, **wie oft sie an der Beziehung teilnimmt**: Kunde (0,n) — erteilt — (1,1) Auftrag. Ein Kunde erteilt 0 bis n Aufträge, jeder Auftrag gehört zu genau einem Kunden. Die Zahlen stehen also **auf der anderen Seite** als in der Chen-Notation.',
          },
        ],
      },
      {
        kicker: 'Kurz gecheckt',
        title: 'Welche Kardinalität passt?',
        blocks: [
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'single',
              prompt:
                'Ein Gerät kann in mehreren Wartungsverträgen stehen, und jeder Wartungsvertrag umfasst mehrere Geräte. Welche Kardinalität hat die Beziehung?',
              options: ['1:1', '1:n', 'n:m', 'Keine Beziehung'],
              answer: 2,
              explanation:
                'Auf beiden Seiten „mehrere“ – das ist n:m. In Tabellen braucht diese Beziehung später eine Zwischentabelle.',
            },
          },
        ],
      },
      {
        kicker: 'Relationales Modell',
        title: 'Tabellen und Schlüssel',
        blocks: [
          {
            type: 'text',
            text: 'In einer relationalen Datenbank liegen die Daten in **Tabellen (Relationen)**. Jede Zeile ist ein **Datensatz**, jede Spalte ein **Attribut**.',
          },
          {
            type: 'tabelle',
            caption: 'Tabelle auftrag – kunde_id ist ein Fremdschlüssel auf die Tabelle kunde',
            head: ['auftrag_id (PK)', 'kunde_id (FK)', 'datum', 'thema'],
            rows: [
              ['101', '1', '2026-11-03', 'Drucker einrichten'],
              ['102', '2', '2026-11-05', 'WLAN erweitern'],
              ['103', '1', '2026-11-12', 'Backup prüfen'],
              ['104', '3', '2026-11-20', 'Notebook tauschen'],
            ],
          },
          {
            type: 'liste',
            items: [
              '**Primärschlüssel (PK):** identifiziert jeden Datensatz eindeutig.',
              '**Fremdschlüssel (FK):** verweist auf den Primärschlüssel einer anderen Tabelle und stellt so die Beziehung her.',
              '**Referenzielle Integrität:** Ein Fremdschlüssel darf nur auf vorhandene Datensätze zeigen. Ein Auftrag für Kunde 9 geht nicht, wenn es Kunde 9 nicht gibt.',
            ],
          },
        ],
      },
      {
        kicker: 'Überführung',
        title: 'Vom ER-Modell zu Tabellen',
        blocks: [
          {
            type: 'schritte',
            steps: [
              {
                title: 'Jede Entität wird eine Tabelle',
                text: 'Attribute werden Spalten, der Schlüssel wird Primärschlüssel.',
                result: 'kunde, auftrag, techniker',
              },
              {
                title: '1:n – Fremdschlüssel auf der n-Seite',
                text: 'Die Tabelle auf der „viele“-Seite bekommt den Primärschlüssel der anderen als Fremdschlüssel.',
                result: 'auftrag.kunde_id → kunde.kunde_id',
              },
              {
                title: '1:1 – Fremdschlüssel auf einer Seite',
                text: 'Eine der beiden Tabellen bekommt den Fremdschlüssel. Er muss eindeutig (UNIQUE) sein.',
              },
              {
                title: 'n:m – Zwischentabelle',
                text: 'Eine neue Tabelle mit **beiden** Primärschlüsseln als Fremdschlüssel. Zusammen bilden sie ihren Primärschlüssel. Attribute der Beziehung kommen mit hinein.',
                result: 'einsatz(techniker_id, auftrag_id, stunden)',
              },
            ],
          },
        ],
      },
      {
        kicker: 'Selbst denken',
        title: 'Eine n:m-Beziehung auflösen',
        blocks: [
          {
            type: 'aufdecken',
            prompt:
              'Ein Kurs (KursNr, Titel) wird von vielen Azubis besucht, ein Azubi (AzubiNr, Ausbildungsberuf) besucht viele Kurse. Gespeichert werden soll auch die Note. Welche Tabellen entstehen?',
            answer:
              '**kurs**(kurs_nr PK, titel)\n**azubi**(azubi_nr PK, ausbildungsberuf)\n**teilnahme**(kurs_nr FK, azubi_nr FK, note) – Primärschlüssel ist die Kombination aus kurs_nr und azubi_nr.\nDie Note gehört in die Zwischentabelle, weil sie weder nur zum Kurs noch nur zum Azubi gehört.',
          },
        ],
      },
      {
        kicker: 'SQL – DDL',
        title: 'Tabellen anlegen mit CREATE TABLE',
        blocks: [
          {
            type: 'text',
            text: '**SQL** ist die Standardsprache für relationale Datenbanken. Die **DDL** (Data Definition Language) legt die Struktur fest: `CREATE`, `ALTER`, `DROP`.',
          },
          {
            type: 'beispiel',
            title: 'Zwei Tabellen mit Primär- und Fremdschlüssel',
            text: "`CREATE TABLE kunde (`\n`  kunde_id INTEGER PRIMARY KEY,`\n`  firma VARCHAR(80) NOT NULL,`\n`  ort VARCHAR(50)`\n`);`\n\n`CREATE TABLE auftrag (`\n`  auftrag_id INTEGER PRIMARY KEY,`\n`  kunde_id INTEGER NOT NULL,`\n`  datum DATE,`\n`  thema VARCHAR(100),`\n`  FOREIGN KEY (kunde_id) REFERENCES kunde(kunde_id)`\n`);`",
          },
          {
            type: 'hinweis',
            tone: 'tipp',
            text: 'Lege zuerst die Tabelle an, auf die verwiesen wird (`kunde`), dann die mit dem Fremdschlüssel (`auftrag`).',
          },
        ],
      },
      {
        kicker: 'SQL – DML',
        title: 'Daten einfügen, ändern, löschen',
        blocks: [
          {
            type: 'text',
            text: 'Die **DML** (Data Manipulation Language) arbeitet mit den Daten: `INSERT`, `UPDATE`, `DELETE` und `SELECT`.',
          },
          {
            type: 'beispiel',
            title: 'Die drei Änderungsbefehle',
            text: "Ein neuer Kunde wird angelegt, zieht um und wird wieder entfernt:\n`INSERT INTO kunde (kunde_id, firma, ort) VALUES (4, 'Praxis Sonnenweg', 'Bonn');`\n`UPDATE kunde SET ort = 'Köln' WHERE kunde_id = 4;`\n`DELETE FROM kunde WHERE kunde_id = 4;`",
          },
          {
            type: 'hinweis',
            tone: 'achtung',
            text: 'Ohne `WHERE` wirken `UPDATE` und `DELETE` auf **alle** Zeilen der Tabelle. Prüfe die Bedingung vorher mit einem `SELECT`.',
          },
        ],
      },
      {
        kicker: 'SQL – Abfragen',
        title: 'SELECT mit WHERE, ORDER BY und JOIN',
        blocks: [
          {
            type: 'beispiel',
            title: 'Filtern und sortieren',
            text: "`SELECT firma, ort FROM kunde WHERE ort = 'Bonn' ORDER BY firma;`\nLiefert alle Kunden aus Bonn, alphabetisch nach Firma. `ORDER BY … DESC` sortiert absteigend.",
          },
          {
            type: 'beispiel',
            title: 'Zwei Tabellen verbinden',
            text: '`SELECT k.firma, a.thema, a.datum`\n`FROM auftrag a`\n`INNER JOIN kunde k ON a.kunde_id = k.kunde_id`\n`ORDER BY a.datum DESC;`',
          },
          {
            type: 'tabelle',
            caption: 'Ergebnis der JOIN-Abfrage (neueste Aufträge zuerst)',
            head: ['firma', 'thema', 'datum'],
            rows: [
              ['Kanzlei am Markt', 'Notebook tauschen', '2026-11-20'],
              ['Bäckerei Korn', 'Backup prüfen', '2026-11-12'],
              ['Autohaus Nord', 'WLAN erweitern', '2026-11-05'],
              ['Bäckerei Korn', 'Drucker einrichten', '2026-11-03'],
            ],
          },
          {
            type: 'merke',
            text: '**INNER JOIN** zeigt nur Zeilen mit Treffer in beiden Tabellen. **LEFT JOIN** zeigt alle Zeilen der linken Tabelle – fehlt der Partner, steht dort NULL.',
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
              'ANSI/SPARC: externe, konzeptionelle, interne Ebene – Ziel Datenunabhängigkeit.',
              'ERM: Entität (Rechteck), Beziehung (Raute), Attribut (Oval), Primärschlüssel unterstrichen.',
              'Kardinalitäten 1:1, 1:n, n:m. Min-Max zählt die Teilnahme je Entität.',
              'Überführung: 1:n → FK auf der n-Seite, n:m → Zwischentabelle.',
              'SQL: DDL (`CREATE`, `ALTER`, `DROP`) und DML (`INSERT`, `UPDATE`, `DELETE`, `SELECT`).',
            ],
          },
          {
            type: 'hinweis',
            tone: 'pruefung',
            text: 'Typische Aufgaben: zu einem Text ein ER-Modell mit Kardinalitäten zeichnen, es in Tabellen mit PK und FK überführen und eine einfache `SELECT`-Abfrage mit `WHERE`, `ORDER BY` oder `JOIN` schreiben.',
          },
        ],
      },
    ],
  },
  cards: [
    {
      id: 'k1',
      front: 'Was ist ein **DBMS**?',
      back: 'Das Datenbankmanagementsystem: die Software, die die Datenbank verwaltet – Zugriff, Rechte, Konsistenz. Beispiele: MariaDB, PostgreSQL, SQLite.',
    },
    {
      id: 'k2',
      front: 'Nenne die drei Ebenen nach **ANSI/SPARC**.',
      back: 'Externe Ebene (Benutzersichten), konzeptionelle Ebene (Gesamtstruktur), interne Ebene (physische Speicherung).',
      hint: 'Ziel: Datenunabhängigkeit',
    },
    {
      id: 'k3',
      front: 'Welche Symbole nutzt das ER-Modell nach Chen?',
      back: 'Rechteck = Entität, Raute = Beziehung, Oval = Attribut, unterstrichenes Attribut = Primärschlüssel.',
    },
    {
      id: 'k4',
      front: 'Erkläre die Kardinalität **1:n** an einem Beispiel.',
      back: 'Ein Kunde erteilt viele Aufträge, jeder Auftrag gehört zu genau einem Kunden.',
    },
    {
      id: 'k5',
      front: 'Was ist ein **Primärschlüssel**?',
      back: 'Ein Attribut (oder eine Kombination), das jeden Datensatz einer Tabelle eindeutig identifiziert. Er darf nicht NULL sein.',
    },
    {
      id: 'k6',
      front: 'Was ist ein **Fremdschlüssel**?',
      back: 'Ein Feld, dessen Wert den Primärschlüssel eines Datensatzes in einer anderen Tabelle enthält. So werden zwei Tabellen verknüpft.',
    },
    {
      id: 'k7',
      front: 'Was bedeutet **referenzielle Integrität**?',
      back: 'Fremdschlüssel dürfen nur auf vorhandene Datensätze verweisen. Das DBMS verhindert z. B. einen Auftrag für einen Kunden, den es nicht gibt.',
    },
    {
      id: 'k8',
      front: 'Wie überführst du eine **n:m**-Beziehung in Tabellen?',
      back: 'Mit einer Zwischentabelle, die beide Primärschlüssel als Fremdschlüssel enthält. Zusammen bilden sie ihren Primärschlüssel.',
    },
    {
      id: 'k9',
      front: 'Was gehört zu **DDL**, was zu **DML**?',
      back: 'DDL (Struktur): CREATE, ALTER, DROP.\nDML (Daten): INSERT, UPDATE, DELETE, SELECT.',
    },
    {
      id: 'k10',
      front: 'Warum ist `DELETE FROM auftrag;` gefährlich?',
      back: 'Ohne WHERE löscht der Befehl **alle** Zeilen der Tabelle.',
    },
    {
      id: 'k11',
      front: 'Unterschied **INNER JOIN** und **LEFT JOIN**?',
      back: 'INNER JOIN: nur Zeilen mit Treffer in beiden Tabellen. LEFT JOIN: alle Zeilen der linken Tabelle, fehlende Partner als NULL.',
    },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'zuordnung',
        prompt: 'Ordne jeder ANSI/SPARC-Ebene zu, was sie beschreibt.',
        pairs: [
          { left: 'Externe Ebene', right: 'Sichten einzelner Benutzer oder Anwendungen' },
          { left: 'Konzeptionelle Ebene', right: 'Gesamtstruktur aller Daten und Beziehungen' },
          { left: 'Interne Ebene', right: 'Physische Speicherung auf dem Datenträger' },
        ],
        explanation: 'Außen die Sicht der Nutzer, in der Mitte das logische Modell, innen die tatsächliche Speicherung.',
      },
      {
        id: 'q2',
        type: 'single',
        prompt: 'Jeder Mitarbeiter hat genau einen Firmenausweis, jeder Ausweis gehört genau einem Mitarbeiter. Welche Kardinalität liegt vor?',
        options: ['1:1', '1:n', 'n:1', 'n:m'],
        answer: 0,
        explanation: 'Auf beiden Seiten „genau einer“ – das ist eine 1:1-Beziehung.',
      },
      {
        id: 'q3',
        type: 'wahr-falsch',
        prompt: 'Ein Primärschlüssel darf leer (NULL) sein, solange alle anderen Werte eindeutig sind.',
        answer: false,
        explanation: 'Ein Primärschlüssel muss in jeder Zeile einen Wert haben und eindeutig sein. Sonst ließe sich der Datensatz nicht sicher identifizieren.',
      },
      {
        id: 'q4',
        type: 'single',
        prompt: 'Kunde und Auftrag stehen in einer 1:n-Beziehung. Wo landet der Fremdschlüssel?',
        options: [
          'In der Tabelle kunde (auftrag_id)',
          'In der Tabelle auftrag (kunde_id)',
          'In einer Zwischentabelle',
          'In beiden Tabellen',
        ],
        answer: 1,
        explanation:
          'Bei 1:n bekommt die n-Seite den Fremdschlüssel. Jeder Auftrag merkt sich „seinen“ Kunden. Eine Zwischentabelle braucht man nur bei n:m.',
      },
      {
        id: 'q5',
        type: 'zahl',
        prompt:
          'Ein ER-Modell hat die Entitäten Kunde, Auftrag und Techniker. Kunde–Auftrag ist 1:n, Techniker–Auftrag ist n:m. Wie viele Tabellen entstehen bei der Überführung?',
        answer: 4,
        unit: 'Tabellen',
        explanation:
          'Drei Entitäten ergeben drei Tabellen. Die 1:n-Beziehung braucht nur einen Fremdschlüssel in auftrag. Die n:m-Beziehung braucht eine Zwischentabelle: 3 + 1 = 4.',
      },
      {
        id: 'q6',
        type: 'multi',
        prompt: 'Welche SQL-Befehle gehören zur **DML**? Wähle alle passenden.',
        options: ['INSERT', 'CREATE TABLE', 'UPDATE', 'DROP TABLE', 'SELECT', 'DELETE'],
        answer: [0, 2, 4, 5],
        explanation:
          'DML arbeitet mit den Daten: INSERT, UPDATE, DELETE, SELECT. CREATE und DROP ändern die Struktur und gehören zur DDL.',
      },
      {
        id: 'q7',
        type: 'zuordnung',
        prompt: 'Ordne jedem SQL-Befehl seine Aufgabe zu.',
        pairs: [
          { left: 'CREATE TABLE', right: 'Neue Tabelle mit Spalten anlegen' },
          { left: 'INSERT INTO', right: 'Neue Zeile einfügen' },
          { left: 'UPDATE', right: 'Werte vorhandener Zeilen ändern' },
          { left: 'DELETE FROM', right: 'Zeilen entfernen' },
        ],
        explanation: 'CREATE baut die Struktur, INSERT fügt hinzu, UPDATE ändert, DELETE löscht.',
      },
      {
        id: 'q8',
        type: 'reihenfolge',
        prompt: 'In welcher Reihenfolge stehen die Teile einer SELECT-Abfrage?',
        items: ['SELECT', 'FROM', 'WHERE', 'ORDER BY'],
        explanation: 'Erst die Spalten (SELECT), dann die Tabelle (FROM), dann der Filter (WHERE), zum Schluss die Sortierung (ORDER BY).',
      },
      {
        id: 'q9',
        type: 'zahl',
        prompt:
          "Die Tabelle kunde enthält: (1, 'Bäckerei Korn', 'Bonn'), (2, 'Autohaus Nord', 'Köln'), (3, 'Kanzlei am Markt', 'Bonn'). Die Tabelle auftrag enthält vier Aufträge: zwei von Kunde 1, je einen von Kunde 2 und 3. Wie viele Zeilen liefert diese Abfrage?\n`SELECT a.thema FROM auftrag a INNER JOIN kunde k ON a.kunde_id = k.kunde_id WHERE k.ort = 'Bonn';`",
        answer: 3,
        unit: 'Zeilen',
        explanation:
          'Kunden in Bonn sind 1 und 3. Kunde 1 hat zwei Aufträge, Kunde 3 einen: 2 + 1 = 3 Zeilen.',
      },
      {
        id: 'q10',
        type: 'freitext',
        prompt:
          'Schreibe eine SQL-Abfrage, die Firma und Ort aller Kunden aus Köln ausgibt – alphabetisch sortiert nach Firma.',
        modelAnswer: "`SELECT firma, ort FROM kunde WHERE ort = 'Köln' ORDER BY firma;`",
        keywords: ['SELECT', 'FROM kunde', 'WHERE', 'ORDER BY'],
        explanation:
          'Spalten nach SELECT, Tabelle nach FROM, Bedingung mit WHERE (Text in einfachen Anführungszeichen), Sortierung mit ORDER BY – aufsteigend ist Standard.',
      },
    ],
  },
};
