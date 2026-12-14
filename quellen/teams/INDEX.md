# Quellen aus dem Unterricht (Teams) – Themenindex

**Stand: 2026-12-12** · Abruf aus den Klassen-Teams (SharePoint-Dokumentbibliotheken und Aufgaben).
Dieser Index ist bewusst **namensfrei**: keine Lehrkräfte, keine Mitschüler, keine Dateien aus Abgaben.
Die vollständige Dateiliste mit Pfaden liegt nur lokal unter `quellen/teams/roh/` (gitignored).
Wie man den Abruf wiederholt, steht in [`docs/QUELLEN.md`](../../docs/QUELLEN.md).

Legende Portal-Spalte: ✅ im Portal abgedeckt · 🟡 teilweise / als Platzhalter · ❌ fehlt noch.
**Schätzung** nach Stichwortsuche in `src/content` (Stand 2026-12-12). „geplant“ = Unterthema angelegt, aber noch ohne Inhalt.

## 1. Prüfungsbezug: Analyse AP1 Frühjahr 2026 (Stand der Quelle: 2026-03-02)

Die Schule hat die AP1 Frühjahr 2026 in 22 „Ich kann …“-Kompetenzen zerlegt. Unten in eigenen Worten,
mit Bloom-Stufe (1 = Kennen … 4 = Bewerten/Erschaffen) und Lernfeld. Die Prüfungsaufgaben selbst
sind **nicht** im Repo (Urheberrecht ZPA/IHK).

| # | Kompetenz (Kurzform) | Stufe | LF | Portal |
|---|---|---|---|---|
| 1 | Risiken von Standardpasswörtern / unsicheren Defaults beschreiben | 2 | LF4 | 🟡 Schutzziele |
| 2 | Ausstattungsmerkmale von Peripherie (IR, Heizung bei Kameras) benennen | 1 | LF2 | ❌ |
| 3 | PoE-Standard (802.3af/at) zuordnen, Strom mit I = P/U berechnen | 3 | LF3 | ❌ |
| 4 | Datenrate eines Videostreams (Auflösung, fps, Farbtiefe, Kompression) berechnen | 3 | LF3 | 🟡 Berechnungen |
| 5 | Speicherbedarf (TiB) aus Dauer und Datenrate berechnen | 3 | LF5 | 🟡 Speichereinheiten |
| 6 | Daisy Chaining / Multi-Stream-Transport bei Monitoren erklären | 3 | LF2 | ❌ |
| 7 | IPv4-Subnetting mit CIDR: Maske, Netz-, Broadcastadresse, Hosts | 4 | LF3 | ✅ IPv4-Subnetting |
| 8 | Netzwerkfehler mit ping/nslookup eingrenzen und beheben | 3 | LF3 | 🟡 OSI-Modell (ping-Beispiel) |
| 9 | Unterschiede IPv4 / IPv6 beschreiben | 2 | LF3 | ❌ (geplant: `ipv6`) |
| 10 | Dual Stack und Tunneling erklären | 2 | LF3 | ❌ |
| 11 | Netzplan (FAZ/FEZ/SAZ/SEZ, Puffer, kritischer Pfad) prüfen und berechnen | 3 | LF2/LF8 | ✅ Netzplan & Gantt (Entwurf) |
| 12 | DSGVO-Pflichten bei Kameraüberwachung beschreiben | 2 | LF4 | 🟡 DSGVO |
| 13 | Nutzen digitaler Erfassung für Wertschöpfung und Logistik erklären | 2 | LF1 | ❌ |
| 14 | Kundenrechte bei Lieferverzug und Folgen (Imageverlust) beschreiben | 2 | LF1/LF2 | 🟡 Kaufvertrag & Kaufvertragsstörungen (Platzhalter) |
| 15 | Private IP-Bereiche, NAT, Erreichbarkeit aus dem Internet beurteilen | 2 | LF3 | 🟡 IPv4-Subnetting |
| 16 | Ping-Statistik (Latenz, Verlust) auswerten | 3 | LF3 | ❌ |
| 17 | Change Management, Parallelbetrieb vs. Stichtagsumstellung abwägen | 2 | LF6/LF4 | ❌ |
| 18 | Ergonomie am Bildschirmarbeitsplatz | 1 | LF2 | ❌ (geplant: `ergonomie-energie`) |
| 19 | Vorteile OOP gegenüber prozeduraler Programmierung | 2 | LF8 | ✅ OOP & UML (Entwurf) |
| 20 | UML-Klassendiagramm aus Anforderungen erstellen (Attribute, Typen, Sichtbarkeit) | 4 | LF8 | ✅ OOP & UML (Entwurf) |
| 21 | Schreibtischtest eines Pseudocodes (Schleifen, Verzweigungen) | 3 | LF5 | ✅ Algorithmen (Entwurf) |
| 22 | ER-Modell entwerfen (Entitäten, Attribute, Primärschlüssel) | 4 | LF5 | 🟡 Datenbanken (Platzhalter) |

**Gewichtung laut Auswertung der Schule:**
- A (Kern): Kalkulation/Beschaffung (Strom, Datenrate, Speicher), IT-Sicherheit/Datenschutz, Netzwerk
- B: Algorithmik (UML, Schreibtischtest)
- C: Hardware/Ergonomie, ERM (ohne SQL), Projektmanagement (Netzplan, Change Management)
- D: WiSo (Kaufvertragsstörungen)

## 2. Kann-Listen (Lernziele der Schule)

| Bereich | Kann-Liste | Stand Quelle |
|---|---|---|
| LF1 | Duales System der Berufsausbildung | 2025-08-18 |
| LF1 | Schutzrechte im Arbeitsleben (JArbSchG u. a.) | 2025-09-23 |
| LF1 | Betriebsrat und JAV | 2025-11-24 |
| LF1 | Den Ausbildungsbetrieb beschreiben (1) und (2) | 2026-02-10 / 2026-03-10 |
| LF1 | Informationen zum Marktumfeld | 2026-05-18 |
| LF2 | Kann-Liste LF2, 2 Fassungen (Handelskalkulation vorwärts/rückwärts/Differenz, Stundensatz, Angebotsvergleich quantitativ und per Scoring, Angebot und Kaufvertrag, Hardware) | 2025-10-30 / Aug 2025 |
| LF2 | Mengen- und Zeitplanung (Mindest-/Melde-/Höchstbestand, optimale Bestellmenge, Bestellrhythmus) | 2026-04-16 |
| LF5 | Kann-Liste LF5 (2 Fassungen, 30 Punkte, s. u.) | 2025-08-28 / 2025-09-22 |
| SOWI | Grundlagen Vertragsrecht | 2025-08-21 |
| SOWI | Fernabsatz und Kaufvertragsstörungen | 2025-09-25 |
| SOWI | Verbraucherschutz | 2025-11-07 |
| SOWI | Zahlungsverzug | 2026-01-16 |
| SOWI | Unternehmensgründung | 2026-03-13 |
| SOWI | Rechtsformen | 2026-04-23 |
| SOWI | Tarifvertragsrecht | 2026-09-28 |
| SOWI | Sozialversicherungen | 2026-12-02 |
| alle LF | Sammlung aller Kann-Listen (ZIP): LF1–LF9 und LF10–12 je Fachrichtung (AE, SI, DPA, DV) | 2025-11-04 |
| LF1–LF5 | Lernzettel und Quiz je Lernfeld (ZIP, 5 + 5 Seiten, Quizfragen mit Erklärung) | s. Manifest |

**LF5 im Detail** (Lernsituationen):
- LS1 Softwarearten
- LS2 Daten und EVA, Datenarten, Zahlensysteme, Zweierkomplement, ASCII/Unicode/RGB, Dateneinheiten und
  Speicherbedarf, Dateiformate, Schutzziele
- LS3 Projektphasen, Wasserfall/V-Modell/Scrum, Lasten-/Pflichtenheft, PAP/Struktogramm/Pseudocode,
  Compiler/Interpreter/IDE
- LS4 Python: Syntax, Ein-/Ausgabe, try/except, Kontrollstrukturen, Listen, CSV
- LS5 Datenbanken: ANSI/SPARC, ERM und Kardinalitäten, relationales Modell (PK/FK), ERM → Tabellen,
  SQL (DDL, DML, SELECT), SQLite mit Python
- LS6 Testverfahren, Testfälle und Testprotokoll, Debugging, Dokumentation

## 3. Themen nach Lernfeld (aus Unterlagen und Aufgaben)

- **LF1 / SOWI:** Duales System, Schutzgesetze, Betriebsrat/JAV, Marktumfeld, Vertragsrecht,
  Kaufvertragsstörungen, Verbraucherschutz, Zahlungsverzug, Rechtsformen, Tarifvertrag,
  Sozialversicherungen. Prüfungsübungen „SOWI Winter 2026/27“ (2026-12-09).
- **LF2:** Angebotsvergleich quantitativ und qualitativ (Scoring/Nutzwert), Kaufvertrag,
  Handelskalkulation vorwärts/rückwärts, Stundensatzkalkulation, Bestellrhythmus und optimale
  Bestellmenge, Annuitätendarlehen vs. Leasing, Hardware (Büro-/Gaming-PC), Peripherie und Ergonomie,
  RAID 3/5/10, Netzplantechnik.
- **LF3:** Computernetze, Netzbereiche, Servertypen und Dienste, Datenübertragung und -rate,
  Medienzugriff, Ethernet, TCP/IP, Topologien, strukturierte Verkabelung, Netzwerkmedien,
  Schichtenmodelle, Adressen, IPv4-Adressierung und Subnetzmaske, IPv6. Packet-Tracer-Übung (WPF).
- **LF4:** Docker (Dockerfile, Image, Container, Registry), Virtualisierung (Hypervisor Typ 1/2) vs.
  Container, Firewall (Arten, OSI-Bezug, DMZ ein-/mehrstufig, IDS vs. IPS, Regelwerk).
- **LF5:** siehe Kann-Liste. Dazu Struktogramme (Structorizer), Python-Übungen und interaktive
  Übungsblätter (Python, Struktogramme), Klassenarbeiten LS1/2 und LS3/4 mit Lösung, Methodenleitfaden
  **Schreibtischtest** (6 Phasen, Trace-Tabelle, Checkliste, typische Fehler; Stand 2026-12-04).
- **LF6 / PM:** Projektmanagement Modul 1–3 (Projektidee, Stakeholder), Business Case, RACI-Matrix,
  Vertragsgestaltung (2026-12-04), Service-Management Modul 1 (2026-11-18, Inhalt nicht gelesen).
- **LF7:** Cyber-physische Systeme und Industrie 4.0, Automatisierungspyramide, IoT-Plattformen (LS1);
  OSI-Modell, Übertragungstechnologien RFID/NFC, Bluetooth LE, WLAN, Mobilfunk (LS2). Mit Lösungen.
- **LF8:** Projektmanagement und Netzplan, Vorgehensmodelle (LS1); Datenqualität, quantitative vs.
  qualitative Daten, Daten zusammenführen (LS2); Programmierparadigmen, OOP-Planung und
  Informationssicherheit (LS3). Mit Lösungen (neueste 2026-12-11).
- **Englisch:** Skript Module 1–5, Company profile, Elevator Pitch, Business idea.
- **Fachübergreifend:** Kompetenzbereiche (Skript und Beispiele, 2026-12-02).

## 4. Lokale Rohtexte

Alle gelesenen Unterlagen liegen als Text unter `quellen/teams/roh/texte/teams_2026-12-12/`
(101 Dateien, je mit Quelle, `quelleId` und Abrufdatum im Kopf). Seiten, deren Aufgaben erst per
JavaScript entstehen (Quiz, Übungsblätter), enthalten zusätzlich die eingebetteten Skriptdaten.
Die Originale liegen unter `roh/dateien/`. Alles nur lokal.

## 5. Nicht übernommen

- Lösungen zu echten IHK-Prüfungen und Prüfungsausschnitte (z. B. GA2 Sommer 2018, Kalkulation 2019):
  nur als Hinweis gelistet, Inhalt bleibt draußen.
- Organisatorisches (Befreiungsanträge, Adobe-Anmeldungen, Notenermittlung, Unterrichtsprotokolle).
- Alles aus „Student Work“ und Abgaben anderer Personen.
