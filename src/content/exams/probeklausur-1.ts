// PLATZHALTER – eigene Probeklausur im AP1-Stil (keine Original-Prüfungsaufgaben), wird ersetzt/ergänzt.
import type { MockExam } from '../types';

/** Mehrzeilige Texte lesbar notieren: jedes Argument ist eine Zeile (verbunden mit \n). */
const zeilen = (...z: string[]): string => z.join('\n');

export const probeklausur1: MockExam = {
  id: 'probeklausur-1',
  title: 'Probeklausur 1 – Neue Arbeitsplätze für die Nordlicht Medien GmbH',
  status: 'platzhalter',
  durationMin: 90,
  scenario:
    'Die **Nordlicht Medien GmbH** in Kiel ist eine Agentur für Werbung, Webdesign und Videoproduktion mit 45 Beschäftigten. ' +
    'Weil das Unternehmen wächst, hat es zusätzlich eine Etage im Nachbargebäude angemietet. ' +
    'Dort entstehen **zwölf neue Arbeitsplätze**: sechs für das neu gegründete Team „Bewegtbild“ (Videoproduktion) und sechs für den Vertrieb. ' +
    'Künftig arbeiten alle Beschäftigten **hybrid** – an zwei bis drei Tagen pro Woche im Büro, an den übrigen Tagen im Homeoffice. ' +
    'Die Büroarbeitsplätze werden deshalb als **Desk-Sharing-Plätze** mit Dockingstation und zwei Monitoren eingerichtet; alle Beschäftigten erhalten ein eigenes Notebook. ' +
    'Sie absolvieren Ihre Ausbildung in der IT-Abteilung der Nordlicht Medien GmbH und unterstützen die IT-Leiterin **Frau Jansen** bei Planung, Beschaffung, Einrichtung und Übergabe der neuen Arbeitsplätze.',
  tasks: [
    /* ------------------------------------------------------------------ */
    {
      id: 'a1',
      title: 'Aufgabe 1: Kundenbedarf und Beschaffung',
      intro:
        'Herr Petersen leitet das neue Team „Bewegtbild“. Seine sechs Mitarbeitenden schneiden Imagefilme und Social-Media-Clips in 4K-Auflösung und sind regelmäßig bei Dreharbeiten vor Ort bei Kunden. ' +
        'Für das Team sollen sechs leistungsstarke Notebooks (mobile Workstations) beschafft werden; die Notebooks für den Vertrieb werden über einen bestehenden Rahmenvertrag bezogen. ' +
        'Frau Jansen bittet Sie, den Bedarf zu ermitteln und die Beschaffung vorzubereiten.',
      subtasks: [
        {
          id: 'a',
          kind: 'text',
          points: 4,
          prompt:
            'Sie bereiten das Bedarfsgespräch mit Herrn Petersen vor. Formulieren Sie vier **offene Fragen**, mit denen Sie die Anforderungen an die neuen Notebooks ermitteln.',
          solution: zeilen(
            'Offene Fragen (W-Fragen) lassen sich nicht mit „Ja“ oder „Nein“ beantworten. Der Kunde antwortet ausführlich – so erfahren Sie auch Anforderungen, an die Sie selbst nicht gedacht hätten. Mögliche Fragen:',
            '- „Mit welchen Programmen bearbeiten Sie Ihre Videos und Bilder?“',
            '- „In welcher Auflösung und in welchem Format produzieren Sie überwiegend?“',
            '- „Wie groß sind Ihre Projektdateien typischerweise und wo speichern Sie sie?“',
            '- „Welche Geräte, z. B. Kameras, Kartenleser oder externe Laufwerke, schließen Sie an?“',
            '- „Wie oft und unter welchen Bedingungen arbeiten Sie unterwegs, z. B. bei Drehs beim Kunden?“',
            '- „Welche Probleme gibt es mit Ihren bisherigen Geräten?“',
            '- „Welches Budget steht für die Anschaffung zur Verfügung?“',
            '- „Bis wann müssen die Geräte einsatzbereit sein?“',
            'Nicht gewertet werden geschlossene Fragen wie „Brauchen Sie 32 GB Arbeitsspeicher?“ und Suggestivfragen wie „Sie wollen doch sicher ein leichtes Gerät, oder?“.',
          ),
          grading:
            'Je situationsbezogene, korrekt formulierte offene Frage 1 Punkt, max. 4 Punkte. Geschlossene Fragen und Suggestivfragen: 0 Punkte.',
        },
        {
          id: 'b',
          kind: 'text',
          points: 4,
          prompt:
            'Nach dem Gespräch fasst Herr Petersen seine Anforderungen in einem Dokument zusammen. Frau Jansen bittet Sie, auf dieser Grundlage ein Pflichtenheft zu erstellen. Unterscheiden Sie **Lastenheft** und **Pflichtenheft** hinsichtlich Ersteller und Inhalt.',
          solution: zeilen(
            '| Merkmal | Lastenheft | Pflichtenheft |',
            '|---|---|---|',
            '| Ersteller | Auftraggeber – hier Herr Petersen bzw. das Team Bewegtbild | Auftragnehmer – hier die IT-Abteilung |',
            '| Inhalt | **Was** soll erreicht werden und **wofür**? Alle Anforderungen aus Sicht des Auftraggebers, z. B. „Die Notebooks müssen 4K-Videos flüssig schneiden können.“ | **Wie** und **womit** werden die Anforderungen umgesetzt? Konkrete technische Lösung, z. B. „Mobile Workstation mit 32 GB RAM, dedizierter Grafikkarte, 2 TB NVMe-SSD und Thunderbolt 4“ |',
            '',
            'Das Dokument von Herrn Petersen ist also das Lastenheft. Das Pflichtenheft baut darauf auf und wird nach Abstimmung mit dem Auftraggeber zur verbindlichen Grundlage für die Umsetzung.',
          ),
          grading:
            'Je Dokument 1 Punkt für den richtigen Ersteller und 1 Punkt für den richtigen Inhalt (Was/Wofür bzw. Wie/Womit), max. 4 Punkte.',
        },
        {
          id: 'c',
          kind: 'zahl',
          points: 8,
          prompt: zeilen(
            'Für die Notebooks liegen drei Angebote vor, die alle Muss-Kriterien aus dem Lastenheft erfüllen. Frau Jansen hat die Kriterien gewichtet und die Angebote mit Punkten von 1 (sehr schlecht) bis 10 (sehr gut) bewertet:',
            '',
            '| Kriterium | Gewichtung | Angebot A | Angebot B | Angebot C |',
            '|---|---|---|---|---|',
            '| Leistung (Prozessor, Grafik, Arbeitsspeicher) | 40 % | 8 | 6 | 9 |',
            '| Anschaffungspreis | 25 % | 6 | 9 | 4 |',
            '| Service und Garantie | 20 % | 9 | 5 | 7 |',
            '| Mobilität (Gewicht, Akkulaufzeit) | 15 % | 7 | 8 | 5 |',
            '',
            'Berechnen Sie mithilfe einer **Nutzwertanalyse** den Nutzwert jedes Angebots (Rechenweg angeben; Gewichtung als Dezimalzahl, z. B. 40 % = 0,40). Geben Sie als Ergebnis den **höchsten Nutzwert** an und nennen Sie das Angebot, das Sie empfehlen.',
          ),
          answer: 7.55,
          tolerance: 0.01,
          unit: 'Punkte',
          solution: zeilen(
            'Gewichteter Wert = Gewichtung · Punkte; Nutzwert = Summe der gewichteten Werte eines Angebots.',
            '',
            '| Kriterium | Gewichtung | Angebot A | Angebot B | Angebot C |',
            '|---|---|---|---|---|',
            '| Leistung | 0,40 | 0,40 · 8 = 3,20 | 0,40 · 6 = 2,40 | 0,40 · 9 = 3,60 |',
            '| Anschaffungspreis | 0,25 | 0,25 · 6 = 1,50 | 0,25 · 9 = 2,25 | 0,25 · 4 = 1,00 |',
            '| Service und Garantie | 0,20 | 0,20 · 9 = 1,80 | 0,20 · 5 = 1,00 | 0,20 · 7 = 1,40 |',
            '| Mobilität | 0,15 | 0,15 · 7 = 1,05 | 0,15 · 8 = 1,20 | 0,15 · 5 = 0,75 |',
            '| **Nutzwert** | 1,00 | **7,55** | **6,85** | **6,75** |',
            '',
            'Empfehlung: **Angebot A** mit dem höchsten Nutzwert von **7,55 Punkten** – obwohl Angebot B am günstigsten und Angebot C am leistungsstärksten ist.',
            'Hinweis: Wer mit Prozentwerten rechnet (40 · 8 + 25 · 6 + …), erhält 755 statt 7,55. Die Rangfolge ist dieselbe.',
          ),
          grading:
            'Je Angebot 2 Punkte für den richtig berechneten Nutzwert mit Rechenweg (6 Punkte), 2 Punkte für die Empfehlung von Angebot A mit 7,55 Punkten. Folgefehler werden berücksichtigt.',
        },
        {
          id: 'd',
          kind: 'text',
          points: 4,
          prompt:
            'Die Geschäftsführung fragt, warum nicht einfach das günstigste Angebot B gekauft wird. Erläutern Sie je einen **Vorteil** und einen **Nachteil** der Nutzwertanalyse gegenüber einem reinen Preisvergleich.',
          solution: zeilen(
            '**Vorteile (einer genügt):**',
            '- Neben dem Preis fließen auch nicht in Geld messbare (qualitative) Kriterien wie Leistung, Service und Mobilität ein – jeweils gewichtet nach ihrer Bedeutung. Ein billiges, aber zu leistungsschwaches Gerät würde das Team bei der Arbeit ausbremsen.',
            '- Die Entscheidung wird transparent, nachvollziehbar und dokumentiert und lässt sich gegenüber der Geschäftsführung begründen.',
            '**Nachteile (einer genügt):**',
            '- Gewichtung und Punktvergabe sind subjektiv; andere Bewerter kommen eventuell zu einem anderen Ergebnis (Gefahr der Manipulation).',
            '- Das Ergebnis täuscht eine Genauigkeit vor, die es nicht gibt (Scheingenauigkeit); knappe Unterschiede wie 6,85 zu 6,75 sind kaum aussagekräftig.',
            '- Höherer Aufwand als ein reiner Preisvergleich; Kriterien können sich überschneiden und dadurch doppelt ins Gewicht fallen.',
          ),
          grading:
            'Vorteil mit Erläuterung 2 Punkte, Nachteil mit Erläuterung 2 Punkte. Reine Stichworte ohne Erläuterung je 1 Punkt.',
        },
        {
          id: 'e',
          kind: 'text',
          points: 5,
          prompt:
            'Lieferant A hat der Nordlicht Medien GmbH ein schriftliches Angebot über sechs Notebooks zu je 2.690,00 € netto geschickt und sich daran bis zum 31. März gebunden. Frau Jansen bestellt am 20. März schriftlich sechs Notebooks genau zu diesen Bedingungen. Erläutern Sie, ob und wodurch ein **Kaufvertrag** zustande gekommen ist. Beschreiben Sie außerdem die Rechtslage, wenn Frau Jansen in ihrer Bestellung zusätzlich 5 % Rabatt verlangt hätte.',
          solution: zeilen(
            '**Ja, der Kaufvertrag ist zustande gekommen.** Ein Kaufvertrag entsteht durch zwei übereinstimmende Willenserklärungen: **Antrag** und **Annahme**.',
            '- Antrag: das verbindliche Angebot von Lieferant A (er ist bis zum 31. März daran gebunden).',
            '- Annahme: die Bestellung von Frau Jansen – sie erfolgt innerhalb der Frist und stimmt inhaltlich mit dem Angebot überein.',
            'Der Vertrag ist geschlossen, sobald die Bestellung beim Lieferanten eingeht. Eine Auftragsbestätigung ist rechtlich nicht mehr nötig, aber üblich.',
            '',
            '**Mit 5 % Rabattforderung:** Die Bestellung weicht vom Angebot ab. Sie gilt als Ablehnung des Angebots, verbunden mit einem **neuen Antrag** (§ 150 Abs. 2 BGB). Ein Kaufvertrag entsteht erst, wenn Lieferant A diesen neuen Antrag annimmt – z. B. durch eine Auftragsbestätigung oder durch die Lieferung.',
          ),
          grading:
            '1 Punkt: Kaufvertrag durch zwei übereinstimmende Willenserklärungen; 2 Punkte: Angebot = Antrag und fristgerechte, unveränderte Bestellung = Annahme; 2 Punkte: abweichende Bestellung = neuer Antrag, Vertrag erst nach Annahme durch den Lieferanten.',
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'a2',
      title: 'Aufgabe 2: Hardware und Netzwerk',
      intro: zeilen(
        'Jeder Desk-Sharing-Platz erhält eine Dockingstation, zwei 27-Zoll-Monitore, Tastatur und Maus. Für die neue Etage steht das Netz **192.168.40.0/24** zur Verfügung. Es soll in **vier gleich große Subnetze** aufgeteilt werden (in dieser Reihenfolge):',
        '- Subnetz 1: Notebooks der Beschäftigten',
        '- Subnetz 2: Drucker und Konferenztechnik',
        '- Subnetz 3: Gäste-WLAN',
        '- Subnetz 4: Reserve für Erweiterungen',
      ),
      subtasks: [
        {
          id: 'a',
          kind: 'text',
          points: 4,
          prompt:
            'Die Notebooks sollen am Desk-Sharing-Platz mit **nur einem Kabel** an die Dockingstation angeschlossen werden. Über diese Verbindung sollen beide Monitore, Tastatur, Maus, das kabelgebundene Netzwerk und die Stromversorgung des Notebooks laufen. Nennen Sie eine dafür geeignete Schnittstelle und erläutern Sie drei Funktionen, die diese Schnittstelle dabei übernimmt.',
          solution: zeilen(
            '**Geeignete Schnittstelle:** USB-C-Anschluss mit **Thunderbolt 4** (alternativ Thunderbolt 5, USB4 oder USB-C mit DisplayPort Alt Mode und USB Power Delivery).',
            '**Funktionen:**',
            '- **Bildübertragung:** Das DisplayPort-Signal für beide Monitore läuft über das Kabel (DisplayPort Alt Mode bzw. Tunneling; Thunderbolt 4 unterstützt z. B. zwei 4K-Monitore).',
            '- **Datenübertragung:** USB-Verbindung zu Tastatur, Maus und weiteren USB-Geräten sowie die Netzwerkverbindung über den LAN-Anschluss (RJ45) der Dockingstation.',
            '- **Stromversorgung:** Das Notebook wird per USB Power Delivery geladen (üblich bis 100 W, mit USB PD 3.1 bis 240 W).',
            'Praxistipp: Leistungsstarke mobile Workstations brauchen oft mehr als 100 W – die Ladeleistung der Dockingstation muss zum Notebook passen.',
          ),
          grading:
            '1 Punkt für eine geeignete Schnittstelle, je erläuterter Funktion 1 Punkt (max. 3 Punkte). HDMI, VGA oder USB-A: 0 Punkte – darüber lassen sich Bild, Daten und Strom nicht gemeinsam über ein Kabel übertragen.',
        },
        {
          id: 'b',
          kind: 'zahl',
          points: 6,
          prompt:
            'Eine Mitarbeiterin des Teams Bewegtbild möchte aus dem Homeoffice einen fertig geschnittenen Videoclip mit einer Dateigröße von **4,5 GiB** über die VPN-Verbindung auf den Dateiserver im Büro hochladen. Ihr Internetanschluss hat eine Upload-Rate von **40 Mbit/s**. Wegen des VPN- und Protokoll-Overheads stehen davon nur **90 %** für die Nutzdaten zur Verfügung. Berechnen Sie die Übertragungszeit in Minuten (Rechenweg angeben, Ergebnis auf zwei Nachkommastellen runden).',
          answer: 17.9,
          tolerance: 0.05,
          unit: 'min',
          solution: zeilen(
            '**1. Dateigröße in Bit** (Binärpräfix: 1 GiB = 1024³ Byte = 1.073.741.824 Byte)',
            '4,5 GiB = 4,5 · 1.073.741.824 Byte = 4.831.838.208 Byte',
            '4.831.838.208 Byte · 8 Bit/Byte = 38.654.705.664 Bit',
            '**2. Nutzbare Übertragungsrate** (Dezimalpräfix: 1 Mbit/s = 1.000.000 Bit/s)',
            '40 Mbit/s · 0,9 = 36 Mbit/s = 36.000.000 Bit/s',
            '**3. Übertragungszeit**',
            't = 38.654.705.664 Bit : 36.000.000 Bit/s ≈ 1.073,74 s',
            't = 1.073,74 s : 60 s/min ≈ **17,90 min** (≈ 17 min 54 s)',
            '',
            'Typischer Fehler: GiB wie GB rechnen (4,5 · 10⁹ Byte). Dann ergeben sich 1.000 s ≈ 16,67 min – falsch, weil die Dateigröße mit Binärpräfix angegeben ist.',
          ),
          grading:
            '2 Punkte Umrechnung der Dateigröße in Bit (Binärpräfix beachtet), 1 Punkt nutzbare Übertragungsrate, 2 Punkte Berechnung der Zeit in Sekunden, 1 Punkt Ergebnis in Minuten. Folgefehler werden berücksichtigt.',
        },
        {
          id: 'c',
          kind: 'zahl',
          points: 4,
          prompt:
            'Ermitteln Sie die Präfixlänge der vier Subnetze und berechnen Sie die Anzahl der **nutzbaren Host-Adressen** je Subnetz (Rechenweg angeben).',
          answer: 62,
          tolerance: 0,
          unit: 'Hosts',
          solution: zeilen(
            '**Präfixlänge:** Für 4 Subnetze werden 2 zusätzliche Netzbits benötigt, denn 2² = 4. Neue Präfixlänge: /24 + 2 = **/26** (Subnetzmaske 255.255.255.192).',
            '**Hostbits:** 32 − 26 = 6',
            '**Nutzbare Hosts:** 2⁶ − 2 = 64 − 2 = **62 Hosts** je Subnetz',
            'Abgezogen werden die Netzadresse und die Broadcast-Adresse – sie können keinem Gerät zugewiesen werden.',
            'Alternativer Rechenweg: 256 Adressen : 4 Subnetze = 64 Adressen je Subnetz, davon 62 nutzbar.',
          ),
          grading: '1 Punkt zusätzliche Netzbits (2² = 4), 1 Punkt Präfixlänge /26, 1 Punkt Ansatz 2⁶ − 2, 1 Punkt Ergebnis 62.',
        },
        {
          id: 'd',
          kind: 'text',
          points: 5,
          prompt:
            'Geben Sie für **Subnetz 2** (Drucker und Konferenztechnik) die Subnetzmaske in Dezimalschreibweise, die Netzadresse, die erste und die letzte nutzbare Host-Adresse sowie die Broadcast-Adresse an.',
          solution: zeilen(
            'Blockgröße: 256 − 192 = 64. Die Subnetze beginnen also bei .0, .64, .128 und .192.',
            '',
            '| Angabe | Subnetz 2 |',
            '|---|---|',
            '| Subnetzmaske | 255.255.255.192 (/26) |',
            '| Netzadresse | 192.168.40.64 |',
            '| Erste nutzbare Host-Adresse | 192.168.40.65 |',
            '| Letzte nutzbare Host-Adresse | 192.168.40.126 |',
            '| Broadcast-Adresse | 192.168.40.127 |',
            '',
            'Zum Vergleich alle vier Subnetze (Netzadresse bis Broadcast-Adresse): Subnetz 1 = .0 bis .63 · Subnetz 2 = .64 bis .127 · Subnetz 3 = .128 bis .191 · Subnetz 4 = .192 bis .255.',
          ),
          grading: 'Je richtige Angabe 1 Punkt, max. 5 Punkte. Folgefehler aus Teilaufgabe c werden berücksichtigt.',
        },
        {
          id: 'e',
          kind: 'text',
          points: 6,
          prompt:
            'Ordnen Sie die folgenden Komponenten und Protokolle jeweils der zutreffenden Schicht des **OSI-Modells** zu (Nummer und Bezeichnung): Patchkabel (Cat 6A), Switch, Router, TCP, DNS. Nennen Sie außerdem, anhand welcher Adresse ein Switch bzw. ein Router Daten weiterleitet.',
          solution: zeilen(
            '| Komponente/Protokoll | OSI-Schicht |',
            '|---|---|',
            '| Patchkabel (Cat 6A) | 1 – Bitübertragungsschicht (Physical Layer) |',
            '| Switch | 2 – Sicherungsschicht (Data Link Layer) |',
            '| Router | 3 – Vermittlungsschicht (Network Layer) |',
            '| TCP | 4 – Transportschicht (Transport Layer) |',
            '| DNS | 7 – Anwendungsschicht (Application Layer) |',
            '',
            '- Ein **Switch** leitet Frames anhand der **MAC-Adresse** weiter (physische Adresse, Schicht 2).',
            '- Ein **Router** leitet Pakete anhand der **IP-Adresse** weiter (logische Adresse, Schicht 3) – z. B. zwischen den Subnetzen der Etage.',
            'Hinweis: Ein Layer-3-Switch beherrscht zusätzlich Routing-Funktionen; gemeint ist hier der klassische Switch.',
          ),
          grading:
            'Je richtige Zuordnung mit Nummer und Bezeichnung 1 Punkt, nur Nummer oder nur Bezeichnung 0,5 Punkte (max. 5 Punkte). 1 Punkt für MAC-Adresse (Switch) und IP-Adresse (Router).',
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'a3',
      title: 'Aufgabe 3: IT-Sicherheit und Datenschutz',
      intro:
        'Die Agentur verarbeitet viele personenbezogene Daten, z. B. Kontaktdaten von Kundinnen und Kunden, Personaldaten sowie Fotos und Videos von Personen. ' +
        'Durch das hybride Arbeiten verlassen die Notebooks regelmäßig das Büro. Frau Jansen bittet Sie, IT-Sicherheit und Datenschutz an den neuen Arbeitsplätzen zu überprüfen.',
      subtasks: [
        {
          id: 'a',
          kind: 'text',
          points: 6,
          prompt: zeilen(
            'Frau Jansen schildert Ihnen drei Vorfälle, die sich in den letzten Jahren im Hauptgebäude ereignet haben. Nennen Sie für jeden Vorfall das hauptsächlich betroffene **Schutzziel** der Informationssicherheit und je eine geeignete Maßnahme, die den Vorfall verhindert oder seine Folgen begrenzt.',
            '- Vorfall 1: Ein Mitarbeiter lässt sein Notebook im Zug liegen. Die SSD ist unverschlüsselt; darauf befinden sich unveröffentlichte Kampagnen eines Kunden.',
            '- Vorfall 2: In einer Angebotskalkulation auf dem Dateiserver wurden Preise unbemerkt verändert, weil alle Beschäftigten Schreibrechte auf den Ordner haben.',
            '- Vorfall 3: Der einzige Switch einer Etage fällt aus. Bis ein Ersatzgerät geliefert wird, kann dort zwei Tage lang niemand auf das Netzwerk zugreifen.',
          ),
          solution: zeilen(
            '| Vorfall | Schutzziel | Mögliche Maßnahmen (eine genügt) |',
            '|---|---|---|',
            '| 1 – Notebook im Zug vergessen | **Vertraulichkeit** – Unbefugte könnten die Kundendaten lesen. | Festplattenverschlüsselung (z. B. BitLocker mit TPM und PIN), Fernsperrung bzw. Fernlöschung per Mobile-Device-Management, Daten zentral statt lokal speichern |',
            '| 2 – Preise unbemerkt verändert | **Integrität** – Daten wurden unbefugt und unbemerkt verändert. | Berechtigungskonzept nach dem Need-to-know-Prinzip (Schreibrecht nur für den Vertrieb), Versionierung, Protokollierung von Änderungen, Vier-Augen-Prinzip bei Angeboten |',
            '| 3 – Switch ausgefallen | **Verfügbarkeit** – Netzwerk und Daten sind nicht nutzbar. | Ersatzgerät vorrätig halten, redundante Switches (z. B. Stack), Wartungsvertrag mit kurzer Reaktionszeit |',
          ),
          grading: 'Je Vorfall 1 Punkt für das richtige Schutzziel und 1 Punkt für eine passende Maßnahme, max. 6 Punkte.',
        },
        {
          id: 'b',
          kind: 'text',
          points: 6,
          prompt:
            'Zum Schutz personenbezogener Daten sollen technische und organisatorische Maßnahmen (TOM) umgesetzt werden. Unterscheiden Sie **Zutrittskontrolle**, **Zugangskontrolle** und **Zugriffskontrolle** und nennen Sie jeweils eine konkrete Maßnahme für die neue Etage bzw. die mobilen Arbeitsplätze.',
          solution: zeilen(
            '| Kontrolle | Ziel | Beispielmaßnahmen |',
            '|---|---|---|',
            '| **Zutrittskontrolle** | Unbefugte erhalten keinen **räumlichen** Zutritt zu Räumen und Anlagen, in denen Daten verarbeitet werden. | Transponder-Schließsystem an Etagentür und Technikraum, abgeschlossener Netzwerkschrank, Besucher anmelden und begleiten |',
            '| **Zugangskontrolle** | Unbefugte können IT-Systeme **nicht benutzen** (keine Anmeldung möglich). | Persönliche Benutzerkonten mit sicheren Passwörtern, Zwei-Faktor-Authentifizierung für das VPN, automatische Bildschirmsperre, Kontosperre nach Fehlversuchen |',
            '| **Zugriffskontrolle** | Angemeldete Benutzer greifen **nur auf die Daten** zu, für die sie berechtigt sind. | Berechtigungskonzept mit Gruppen (z. B. Bewegtbild, Vertrieb), NTFS- und Freigabeberechtigungen, Protokollierung von Zugriffen |',
            '',
            'Merkhilfe: Zutritt = Raum, Zugang = System, Zugriff = Daten.',
            'Die Einteilung stammt aus dem alten BDSG und ist in Ausbildung und Prüfung weiterhin üblich; die DSGVO fordert in Art. 32 allgemein „geeignete technische und organisatorische Maßnahmen“.',
          ),
          grading: 'Je Kontrollart 1 Punkt für die richtige Abgrenzung und 1 Punkt für eine passende Maßnahme, max. 6 Punkte.',
        },
        {
          id: 'c',
          kind: 'text',
          points: 7,
          prompt:
            'Frau Kowalski, Inhaberin eines Cafés und ehemalige Kundin der Agentur, schreibt per E-Mail: „Teilen Sie mir bitte mit, welche Daten Sie über mich gespeichert haben. Anschließend löschen Sie bitte alle meine Daten.“ Nennen Sie die beiden **Betroffenenrechte** der DSGVO, auf die sich Frau Kowalski beruft, und die Frist, innerhalb derer die Agentur reagieren muss. Nennen Sie zwei Angaben, die die Auskunft neben den gespeicherten Daten enthalten muss. Erläutern Sie, warum die Agentur nicht alle Daten sofort löschen darf.',
          solution: zeilen(
            '**Betroffenenrechte:**',
            '- Recht auf **Auskunft** (Art. 15 DSGVO)',
            '- Recht auf **Löschung**, auch „Recht auf Vergessenwerden“ (Art. 17 DSGVO)',
            '**Frist:** unverzüglich, spätestens **innerhalb eines Monats** nach Eingang des Antrags (Art. 12 Abs. 3 DSGVO). Bei komplexen Anfragen ist eine Verlängerung um zwei Monate möglich – das muss der Person innerhalb des ersten Monats begründet mitgeteilt werden.',
            '**Angaben der Auskunft (zwei genügen):**',
            '- Zwecke der Verarbeitung',
            '- Kategorien der gespeicherten Daten',
            '- Empfänger, an die Daten weitergegeben wurden',
            '- geplante Speicherdauer',
            '- Herkunft der Daten, falls nicht bei ihr selbst erhoben',
            '- Hinweis auf die Rechte auf Berichtigung, Löschung, Einschränkung und Widerspruch sowie auf das Beschwerderecht bei einer Aufsichtsbehörde',
            'Zusätzlich hat Frau Kowalski Anspruch auf eine Kopie ihrer Daten.',
            '**Keine sofortige Löschung:** Für Rechnungen, Verträge und Geschäftsbriefe gelten gesetzliche **Aufbewahrungspflichten** nach Handels- und Steuerrecht (HGB, Abgabenordnung). Die DSGVO erlaubt die weitere Speicherung zur Erfüllung einer rechtlichen Verpflichtung (Art. 17 Abs. 3 lit. b DSGVO). Diese Daten werden bis zum Fristende **gesperrt** (Einschränkung der Verarbeitung) und danach gelöscht. Daten ohne Aufbewahrungspflicht, z. B. für Werbezwecke gespeicherte Kontaktdaten, müssen sofort gelöscht werden.',
          ),
          grading:
            'Je Betroffenenrecht 1 Punkt (2 Punkte), Frist 1 Punkt, je Angabe der Auskunft 1 Punkt (max. 2 Punkte), Begründung mit gesetzlicher Aufbewahrungspflicht 2 Punkte.',
        },
        {
          id: 'd',
          kind: 'text',
          points: 6,
          prompt:
            'Für die VPN-Anmeldung aus dem Homeoffice soll eine **Zwei-Faktor-Authentifizierung** (2FA) eingeführt werden. Erläutern Sie das Prinzip der 2FA. Nennen Sie die drei Kategorien von Authentifizierungsfaktoren mit je einem Beispiel. Begründen Sie, warum die Kombination aus Passwort und Sicherheitsfrage keine 2FA ist.',
          solution: zeilen(
            '**Prinzip:** Bei der Anmeldung muss die Identität durch **zwei Faktoren aus zwei unterschiedlichen Kategorien** nachgewiesen werden. Erbeutet ein Angreifer nur einen Faktor (z. B. das Passwort per Phishing), kann er sich trotzdem nicht anmelden.',
            '**Kategorien:**',
            '- **Wissen:** Passwort, PIN',
            '- **Besitz:** Smartphone mit Authenticator-App (Einmalcode), Hardware-Token bzw. Sicherheitsschlüssel (FIDO2), Smartcard',
            '- **Inhärenz (Sein, Biometrie):** Fingerabdruck, Gesichtserkennung',
            '**Passwort + Sicherheitsfrage:** Beide Faktoren gehören zur Kategorie **Wissen**. Wer das Opfer ausspäht oder per Phishing täuscht, kann beides erbeuten. Es handelt sich nur um eine zweistufige Abfrage, nicht um zwei unabhängige Faktoren.',
          ),
          grading:
            '2 Punkte Prinzip (zwei Faktoren aus unterschiedlichen Kategorien), je Kategorie mit Beispiel 1 Punkt (3 Punkte), 1 Punkt Begründung (beides Wissen).',
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'a4',
      title: 'Aufgabe 4: Datensicherung, Qualität und Übergabe',
      intro: zeilen(
        'Die Projektdaten aller Teams liegen auf einem zentralen Dateiserver (derzeit 1.800 GB). Frau Jansen plant folgende Datensicherung:',
        '- jeden Freitag um 22:00 Uhr eine **Vollsicherung**',
        '- montags bis donnerstags jeweils um 22:00 Uhr eine **Teilsicherung**',
        'Ob die Teilsicherungen **inkrementell** oder **differenziell** erfolgen, ist noch nicht entschieden. Außerdem sollen die neuen Arbeitsplätze getestet und an das Team übergeben werden.',
      ),
      subtasks: [
        {
          id: 'a',
          kind: 'text',
          points: 6,
          prompt:
            'Am Donnerstag um 15:00 Uhr verschlüsselt eine Schadsoftware (Ransomware) die Daten auf dem Dateiserver. Nachdem der Server neu aufgesetzt wurde, sollen die Daten aus der Datensicherung wiederhergestellt werden. Nennen Sie für **beide Varianten** (inkrementell und differenziell), welche Sicherungen in welcher Reihenfolge zurückgespielt werden müssen. Nennen Sie außerdem, welche Daten trotz Wiederherstellung verloren sind.',
          solution: zeilen(
            '**Variante inkrementell:**',
            '- zuerst die Vollsicherung vom Freitag',
            '- danach die inkrementellen Sicherungen von Montag, Dienstag und Mittwoch – lückenlos und in dieser Reihenfolge',
            'Grund: Jede inkrementelle Sicherung enthält nur die Änderungen seit der jeweils letzten Sicherung. Fehlt eine davon, sind alle späteren Stände unvollständig.',
            '**Variante differenziell:**',
            '- zuerst die Vollsicherung vom Freitag',
            '- danach nur die differenzielle Sicherung vom Mittwoch',
            'Grund: Jede differenzielle Sicherung enthält alle Änderungen seit der letzten Vollsicherung; die Sicherungen von Montag und Dienstag werden nicht benötigt.',
            '**Datenverlust (beide Varianten):** alle Änderungen seit der letzten Sicherung am Mittwoch um 22:00 Uhr – also die Arbeit vom Donnerstag bis 15:00 Uhr.',
          ),
          grading:
            'Inkrementell 3 Punkte (richtige Sicherungen 2 Punkte, richtige Reihenfolge 1 Punkt), differenziell 2 Punkte, Datenverlust 1 Punkt.',
        },
        {
          id: 'b',
          kind: 'zahl',
          points: 4,
          prompt:
            'An jedem Arbeitstag werden durchschnittlich **50 GB** Daten neu angelegt oder geändert. Gehen Sie vereinfachend davon aus, dass jeden Tag andere Dateien betroffen sind und die Sicherungen nicht komprimiert werden. Berechnen Sie, wie viel GB Speicherplatz die vier Teilsicherungen einer Woche (Montag bis Donnerstag) bei **differenzieller** Sicherung **mehr** benötigen als bei **inkrementeller** Sicherung (Rechenweg angeben).',
          answer: 300,
          tolerance: 0,
          unit: 'GB',
          solution: zeilen(
            '**Inkrementell** (nur die Änderungen seit der letzten Sicherung):',
            'Mo 50 GB + Di 50 GB + Mi 50 GB + Do 50 GB = 4 · 50 GB = 200 GB',
            '**Differenziell** (alle Änderungen seit der letzten Vollsicherung, wächst täglich an):',
            'Mo 50 GB + Di 100 GB + Mi 150 GB + Do 200 GB = 500 GB',
            '**Mehrbedarf:** 500 GB − 200 GB = **300 GB**',
            '',
            'Mit der Vollsicherung (1.800 GB) belegt eine Woche 2.000 GB (inkrementell) bzw. 2.300 GB (differenziell). Die differenzielle Sicherung braucht mehr Platz, lässt sich aber mit weniger Sicherungen und schneller wiederherstellen.',
          ),
          grading: '1 Punkt inkrementelle Datenmenge (200 GB), 2 Punkte differenzielle Datenmenge (500 GB), 1 Punkt Ergebnis 300 GB.',
        },
        {
          id: 'c',
          kind: 'text',
          points: 5,
          prompt:
            'Bevor die Arbeitsplätze übergeben werden, testen Sie sie. Beschreiben Sie zwei **Testfälle** für einen Desk-Sharing-Arbeitsplatz mit jeweils Vorgehen und erwartetem Ergebnis. Einer der beiden Testfälle soll ein **Negativtest** sein, also prüfen, dass etwas Unerlaubtes verhindert wird.',
          solution: zeilen(
            'Beispiele (zwei genügen, davon ein Negativtest):',
            '',
            '| Testfall | Vorgehen | Erwartetes Ergebnis |',
            '|---|---|---|',
            '| Dockingstation | Notebook mit einem Kabel an die Dockingstation anschließen | Beide Monitore zeigen ein Bild in nativer Auflösung; Tastatur, Maus und LAN funktionieren; das Notebook wird geladen. |',
            '| Netzwerk | Mit `ipconfig` die Adresse prüfen und den Dateiserver anpingen | Das Notebook erhält per DHCP eine Adresse aus 192.168.40.0/26; der Dateiserver ist erreichbar. |',
            '| VPN mit 2FA | Aus einem externen Netz (z. B. Mobilfunk-Hotspot) eine VPN-Verbindung aufbauen | Die Verbindung steht erst nach Bestätigung des zweiten Faktors; die Netzlaufwerke sind erreichbar. |',
            '| Berechtigungen (Negativtest) | Mit einem Testkonto des Vertriebs den Projektordner des Teams Bewegtbild öffnen | Der Zugriff wird verweigert. |',
            '| Gäste-WLAN (Negativtest) | Mit einem Testgerät im Gäste-WLAN den Dateiserver anpingen | Keine Verbindung – nur der Internetzugang funktioniert. |',
            '',
            'Die Ergebnisse werden in einem Testprotokoll festgehalten (Testfall, Datum, Tester, Ist-Ergebnis, bestanden/nicht bestanden).',
          ),
          grading:
            'Je Testfall 1 Punkt für ein nachvollziehbares Vorgehen und 1 Punkt für ein konkretes erwartetes Ergebnis (max. 4 Punkte), 1 Punkt, wenn einer der Testfälle ein korrekter Negativtest ist.',
        },
        {
          id: 'd',
          kind: 'text',
          points: 6,
          prompt:
            'Nach erfolgreichen Tests übergeben Sie die Arbeitsplätze an Herrn Petersen und weisen die Beschäftigten ein. Nennen Sie vier Angaben, die das **Abnahmeprotokoll** enthalten sollte. Nennen Sie außerdem zwei Inhalte, die Sie bei der **Einweisung** der Beschäftigten in das hybride Arbeiten unbedingt ansprechen sollten, und begründen Sie diese kurz.',
          solution: zeilen(
            '**Abnahmeprotokoll (vier Angaben genügen):**',
            '- Projekt bzw. Auftrag, Datum und Ort der Abnahme',
            '- Teilnehmende beider Seiten, z. B. Herr Petersen als Auftraggeber und Frau Jansen für die IT-Abteilung',
            '- Gegenstand der Abnahme: gelieferte Geräte mit Seriennummern, eingerichtete Software und erbrachte Leistungen',
            '- durchgeführte Tests und ihre Ergebnisse (Verweis auf das Testprotokoll)',
            '- festgestellte Mängel mit Frist zur Beseitigung',
            '- Ergebnis: Abnahme erteilt, unter Vorbehalt erteilt oder verweigert',
            '- Unterschriften beider Seiten',
            '**Einweisung (zwei Inhalte mit Begründung genügen):**',
            '- Daten auf dem Netzlaufwerk statt lokal speichern – nur dann sind sie in der Datensicherung enthalten.',
            '- VPN-Anmeldung mit 2FA im Homeoffice – nur so ist der Zugriff auf Firmendaten möglich und abgesichert.',
            '- Bildschirm beim Verlassen sperren (Windows-Taste + L) und Arbeitsplatz aufgeräumt hinterlassen (Clean Desk) – den Platz nutzen auch andere.',
            '- Notebook richtig an- und abdocken – damit Monitore, Netzwerk und Laden zuverlässig funktionieren.',
            '- Ansprechpartner und Ticketsystem bei Störungen – Probleme werden schnell und nachvollziehbar gelöst.',
          ),
          grading:
            'Je Angabe zum Abnahmeprotokoll 1 Punkt (max. 4 Punkte), je Einweisungsinhalt mit Begründung 1 Punkt (max. 2 Punkte).',
        },
        {
          id: 'e',
          kind: 'text',
          points: 4,
          prompt:
            'Einige Wochen nach der Übergabe melden mehrere Beschäftigte, dass die VPN-Verbindung im Homeoffice häufig abbricht. Frau Jansen möchte das Problem mithilfe des **PDCA-Zyklus** dauerhaft lösen. Beschreiben Sie die vier Phasen des PDCA-Zyklus jeweils mit einer konkreten Tätigkeit für diese Situation.',
          solution: zeilen(
            '- **Plan (Planen):** Problem analysieren – Störungsmeldungen und Protokolle des VPN-Gateways auswerten, Ursache ermitteln (z. B. veralteter VPN-Client, zu kurze Timeouts), Ziel festlegen (z. B. höchstens ein Abbruch pro Woche) und eine Maßnahme planen.',
            '- **Do (Umsetzen):** Maßnahme zunächst im kleinen Rahmen umsetzen, z. B. den VPN-Client bei einer Pilotgruppe von drei Beschäftigten aktualisieren.',
            '- **Check (Überprüfen):** Wirkung messen – Abbrüche der Pilotgruppe zählen, mit dem Ausgangszustand und dem Ziel vergleichen, Rückmeldungen einholen.',
            '- **Act (Handeln):** Bei Erfolg die Maßnahme auf alle Notebooks ausrollen und als Standard dokumentieren; bei Misserfolg mit den neuen Erkenntnissen einen weiteren PDCA-Durchlauf starten.',
          ),
          grading: 'Je Phase 1 Punkt für die richtige Bezeichnung mit einer passenden, situationsbezogenen Tätigkeit, max. 4 Punkte.',
        },
      ],
    },
  ],
};
