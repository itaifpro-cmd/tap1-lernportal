// PLATZHALTER – Testinhalt (recherchiert), wird durch eigene Materialien ersetzt.
import type { Subtopic } from '../types';

export const tom: Subtopic = {
  id: 'tom',
  title: 'Technische & organisatorische Maßnahmen',
  summary: 'Mit TOM nach Art. 32 DSGVO Daten wirksam schützen.',
  status: 'platzhalter',
  relevance: 'hoch',
  goals: [
    'Du kannst erklären, was Art. 32 DSGVO von einem Unternehmen verlangt.',
    'Du kannst technische und organisatorische Maßnahmen unterscheiden und Beispiele nennen.',
    'Du kannst Zutritts-, Zugangs- und Zugriffskontrolle sicher auseinanderhalten.',
  ],
  sources: [
    'DSGVO Art. 4 Nr. 5, Art. 28, Art. 32',
    'BDSG alte Fassung (bis 24.05.2018), Anlage zu § 9 Satz 1',
    'Allgemeines Fachwissen Datenschutz',
  ],
  lesson: {
    slides: [
      {
        kicker: 'Einstieg',
        title: 'Vom Gesetz zur Praxis',
        blocks: [
          {
            type: 'text',
            text: 'Die DSGVO sagt, **was** geschützt werden muss. **Wie** das im Betrieb passiert, regeln die **technischen und organisatorischen Maßnahmen** – kurz **TOM**.',
          },
          {
            type: 'beispiel',
            title: 'Aus der Praxis',
            text: 'Das beste Passwort hilft nichts, wenn es auf einem Zettel am Monitor klebt. Darum braucht es **Technik** (z. B. Zwei-Faktor-Anmeldung) **und** klare **Regeln** (z. B. keine Passwortzettel).',
          },
        ],
      },
      {
        kicker: 'Rechtsgrundlage',
        title: 'Art. 32 DSGVO: Sicherheit der Verarbeitung',
        blocks: [
          {
            type: 'text',
            text: 'Verantwortliche und Auftragsverarbeiter müssen ein **dem Risiko angemessenes Schutzniveau** sicherstellen – unter Berücksichtigung von Stand der Technik, Kosten und Risiko für die Betroffenen. Art. 32 nennt u. a.:',
          },
          {
            type: 'liste',
            items: [
              'Pseudonymisierung und Verschlüsselung personenbezogener Daten',
              'Vertraulichkeit, Integrität, Verfügbarkeit und **Belastbarkeit** (Widerstandsfähigkeit) der Systeme dauerhaft sicherstellen',
              'Verfügbarkeit der Daten nach einem Zwischenfall **rasch wiederherstellen**',
              'Wirksamkeit der Maßnahmen **regelmäßig überprüfen**, bewerten und evaluieren',
            ],
          },
        ],
      },
      {
        kicker: 'Begriffe',
        title: 'Pseudonymisieren oder anonymisieren?',
        blocks: [
          {
            type: 'vergleich',
            left: {
              title: 'Pseudonymisierung',
              subtitle: 'Personenbezug versteckt',
              points: [
                'Name wird durch eine Kennung ersetzt, z. B. „MA-4711“',
                'Die Zuordnungstabelle liegt getrennt und geschützt',
                'Rückführung möglich – Daten bleiben personenbezogen',
              ],
            },
            right: {
              title: 'Anonymisierung',
              subtitle: 'Personenbezug entfernt',
              points: [
                'Alle Merkmale, die auf eine Person zeigen, werden entfernt oder vergröbert',
                'Keine Rückführung mehr möglich',
                'Keine personenbezogenen Daten mehr – die DSGVO gilt nicht',
              ],
            },
          },
          {
            type: 'merke',
            text: 'Pseudonymisierte Daten fallen **weiter** unter die DSGVO. Sie senken aber das Risiko, falls Daten in falsche Hände geraten.',
          },
        ],
      },
      {
        kicker: 'Zwei Seiten',
        title: 'Technisch oder organisatorisch?',
        blocks: [
          {
            type: 'vergleich',
            left: {
              title: 'Technische Maßnahmen',
              subtitle: 'Die Technik setzt den Schutz durch',
              points: [
                'Festplattenverschlüsselung',
                'Firewall und Virenschutz',
                'Zwei-Faktor-Anmeldung',
                'Automatische Bildschirmsperre',
                'Backups und USV',
              ],
            },
            right: {
              title: 'Organisatorische Maßnahmen',
              subtitle: 'Regeln und Abläufe für Menschen',
              points: [
                'Datenschutzschulungen',
                'Clean-Desk-Regel',
                'Besucher anmelden und begleiten',
                'Vier-Augen-Prinzip',
                'Notfallplan mit klaren Zuständigkeiten',
              ],
            },
          },
          {
            type: 'hinweis',
            tone: 'tipp',
            title: 'Grenzfall Passwortregel',
            text: 'Steht die Regel nur im Handbuch, ist sie **organisatorisch**. Erzwingt das System sie, z. B. per Gruppenrichtlinie, ist sie **technisch**.',
          },
        ],
      },
      {
        kicker: 'Checkliste',
        title: 'Die acht Kontrollen',
        blocks: [
          {
            type: 'text',
            text: 'Viele Betriebe ordnen ihre TOM nach acht Kontrollen. Sie stammen aus der **Anlage zu § 9 BDSG alter Fassung** (gültig bis Mai 2018). Die DSGVO nennt sie nicht mehr – als **Checkliste** sind sie aber weiter verbreitet, auch in Prüfungen.',
          },
          {
            type: 'tabelle',
            head: ['Kontrolle', 'Ziel', 'Beispiel'],
            rows: [
              ['Zutrittskontrolle', 'Unbefugte kommen nicht in Gebäude und Räume mit IT', 'Chipkarte, Schließanlage, Alarmanlage'],
              ['Zugangskontrolle', 'Unbefugte können Systeme nicht benutzen', 'Passwort, Zwei-Faktor-Anmeldung, Bildschirmsperre'],
              ['Zugriffskontrolle', 'Berechtigte sehen nur die Daten, die sie brauchen', 'Berechtigungskonzept, Ordnerrechte'],
              ['Weitergabekontrolle', 'Daten sind bei Übertragung und Transport geschützt', 'VPN, TLS, verschlüsselte USB-Sticks'],
              ['Eingabekontrolle', 'Nachvollziehbar, wer Daten eingegeben, geändert oder gelöscht hat', 'Protokollierung, persönliche Konten'],
              ['Auftragskontrolle', 'Dienstleister verarbeiten Daten nur nach Weisung', 'Auftragsverarbeitungsvertrag (AVV)'],
              ['Verfügbarkeitskontrolle', 'Schutz vor zufälliger Zerstörung oder Verlust', 'Backup, USV, RAID, Brandmelder'],
              ['Trennungsgebot', 'Für verschiedene Zwecke erhobene Daten getrennt verarbeiten', 'Getrennte Datenbanken, Test- und Produktivsystem trennen'],
            ],
          },
        ],
      },
      {
        kicker: 'Stolperstein',
        title: 'Zutritt, Zugang oder Zugriff?',
        blocks: [
          {
            type: 'eselsbruecke',
            phrase: 'Zutritt mit den Füßen, Zugang mit dem Passwort, Zugriff mit den Rechten.',
            parts: [
              { key: 'F', word: 'Füßen', meaning: 'Zutrittskontrolle: physisch in Gebäude und Räume' },
              { key: 'P', word: 'Passwort', meaning: 'Zugangskontrolle: Anmeldung am System' },
              { key: 'R', word: 'Rechten', meaning: 'Zugriffskontrolle: Berechtigungen auf bestimmte Daten' },
            ],
            note: 'Von außen nach innen: erst ins Gebäude, dann ins System, dann an die Daten.',
          },
          {
            type: 'beispiel',
            text: 'Am Serverraum hängt ein Transponderleser (**Zutritt**). Am Server meldest du dich mit Passwort und App-Code an (**Zugang**). Im Dateisystem öffnest du nur die Ordner deiner Abteilung (**Zugriff**).',
          },
        ],
      },
      {
        kicker: 'Kurz gecheckt',
        title: 'Welche Kontrolle ist das?',
        blocks: [
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'single',
              prompt:
                'Nach drei falschen Passworteingaben wird ein Benutzerkonto für 15 Minuten gesperrt. Zu welcher Kontrolle gehört diese Maßnahme?',
              options: ['Zutrittskontrolle', 'Zugangskontrolle', 'Zugriffskontrolle', 'Eingabekontrolle'],
              answer: 1,
              explanation:
                'Die Sperre verhindert, dass Unbefugte durch Raten ins **System** kommen – das ist Zugangskontrolle („mit dem Passwort“). Welche Daten jemand danach sehen darf, regelt die Zugriffskontrolle.',
            },
          },
        ],
      },
      {
        kicker: 'Selbst denken',
        title: 'Ein Arbeitsplatz für die Lohnbuchhaltung',
        blocks: [
          {
            type: 'aufdecken',
            prompt:
              'Du richtest einen Arbeitsplatz für die Lohnbuchhaltung ein. Nenne je zwei technische und zwei organisatorische Maßnahmen, die die Gehaltsdaten schützen.',
            answer:
              '**Technisch:** z. B. Festplattenverschlüsselung, Ordnerrechte nur für die Lohnbuchhaltung, automatische Bildschirmsperre, Zwei-Faktor-Anmeldung.\n**Organisatorisch:** z. B. Datenschutzschulung, Clean-Desk-Regel, Ausdrucke sofort abholen und im Aktenvernichter entsorgen, schriftliche Verpflichtung auf Vertraulichkeit.',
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
              'Art. 32 DSGVO verlangt ein **dem Risiko angemessenes** Schutzniveau durch TOM.',
              'Technisch = die Technik setzt es durch. Organisatorisch = Regeln und Abläufe für Menschen.',
              'Pseudonymisierte Daten bleiben personenbezogen, anonymisierte nicht.',
              'Die acht Kontrollen stammen aus dem alten BDSG und dienen heute als Checkliste.',
              'Zutritt mit den Füßen, Zugang mit dem Passwort, Zugriff mit den Rechten.',
            ],
          },
          {
            type: 'hinweis',
            tone: 'pruefung',
            text: 'Häufige Aufgabe: Maßnahmen für eine Situation vorschlagen und einer **Kontrolle** zuordnen. Nenne konkrete Maßnahmen wie „Transponder am Serverraum“ – nicht nur „Sicherheit erhöhen“.',
          },
        ],
      },
    ],
  },
  cards: [
    {
      id: 'k1',
      front: 'Wofür steht **TOM**?',
      back: 'Technische und organisatorische Maßnahmen. Sie sorgen nach Art. 32 DSGVO für ein dem Risiko angemessenes Schutzniveau.',
    },
    {
      id: 'k2',
      front: 'Was nennt **Art. 32 DSGVO** beispielhaft als Maßnahmen?',
      back: 'Pseudonymisierung und Verschlüsselung; dauerhafte Vertraulichkeit, Integrität, Verfügbarkeit und Belastbarkeit; rasche Wiederherstellung nach Zwischenfällen; regelmäßige Überprüfung der Wirksamkeit.',
    },
    {
      id: 'k3',
      front: 'Unterschied zwischen **technischer** und **organisatorischer** Maßnahme?',
      back: 'Technisch: Die Technik setzt den Schutz durch, z. B. Verschlüsselung. Organisatorisch: Regeln und Abläufe für Menschen, z. B. Schulung, Clean Desk.',
    },
    {
      id: 'k4',
      front: 'Unterschied zwischen **Pseudonymisierung** und **Anonymisierung**?',
      back: 'Pseudonymisiert: Rückführung über getrennt aufbewahrte Zusatzinfos möglich – bleibt personenbezogen. Anonymisiert: Personenbezug endgültig weg – DSGVO gilt nicht.',
    },
    {
      id: 'k5',
      front: '**Zutritt – Zugang – Zugriff**: Wie hältst du sie auseinander?',
      back: 'Zutritt mit den Füßen (Raum), Zugang mit dem Passwort (System), Zugriff mit den Rechten (Daten).',
      hint: 'Füße – Passwort – Rechte',
    },
    {
      id: 'k6',
      front: 'Was regelt die **Eingabekontrolle**?',
      back: 'Es muss nachvollziehbar sein, ob und von wem Daten eingegeben, verändert oder gelöscht wurden – z. B. durch Protokollierung und persönliche Konten.',
    },
    {
      id: 'k7',
      front: 'Was regelt die **Weitergabekontrolle**?',
      back: 'Daten sind bei Übertragung und Transport vor unbefugtem Lesen, Kopieren, Verändern oder Entfernen geschützt – z. B. VPN, TLS, verschlüsselte Datenträger.',
    },
    {
      id: 'k8',
      front: 'Was regelt die **Auftragskontrolle**?',
      back: 'Dienstleister verarbeiten personenbezogene Daten nur nach Weisung des Auftraggebers. Grundlage ist ein Auftragsverarbeitungsvertrag (AVV).',
    },
    {
      id: 'k9',
      front: 'Was bedeutet das **Trennungsgebot**?',
      back: 'Daten, die für unterschiedliche Zwecke erhoben wurden, werden getrennt verarbeitet – z. B. getrennte Datenbanken, Test- und Produktivsystem trennen.',
    },
    {
      id: 'k10',
      front: 'Woher stammen die **acht Kontrollen** von Zutritt bis Trennungsgebot?',
      back: 'Aus der Anlage zu § 9 BDSG in der alten Fassung (bis Mai 2018). Heute dienen sie als bewährte Checkliste für TOM.',
    },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'zuordnung',
        prompt: 'Ordne jede Maßnahme der passenden Kontrolle zu.',
        pairs: [
          { left: 'Besucher dürfen den Serverraum nur in Begleitung betreten.', right: 'Zutrittskontrolle' },
          { left: 'Anmeldung am Notebook mit Passwort und Fingerabdruck', right: 'Zugangskontrolle' },
          { left: 'Azubis können den Ordner „Gehälter“ nicht öffnen.', right: 'Zugriffskontrolle' },
          { left: 'Ein Protokoll zeigt, wer einen Kundendatensatz geändert hat.', right: 'Eingabekontrolle' },
          { left: 'Kundendaten gehen nur per VPN an die Filiale.', right: 'Weitergabekontrolle' },
        ],
        explanation:
          'Raum = Zutritt, Anmeldung = Zugang, Rechte auf Daten = Zugriff, Nachvollziehbarkeit von Änderungen = Eingabe, geschützte Übertragung = Weitergabe.',
      },
      {
        id: 'q2',
        type: 'multi',
        prompt: 'Welche Maßnahmen sind **organisatorisch**? Wähle alle passenden aus.',
        options: [
          'Festplattenverschlüsselung mit BitLocker',
          'Datenschutzschulung für neue Mitarbeitende',
          'Firewall am Internetanschluss',
          'Besucher melden sich am Empfang an und werden begleitet',
          'Clean-Desk-Regel',
        ],
        answer: [1, 3, 4],
        explanation:
          'Schulung, Besucherregelung und Clean Desk sind Regeln für Menschen. BitLocker und Firewall setzen den Schutz technisch durch.',
      },
      {
        id: 'q3',
        type: 'wahr-falsch',
        prompt: 'Pseudonymisierte Daten fallen nicht mehr unter die DSGVO.',
        answer: false,
        explanation:
          'Mit der getrennt aufbewahrten Zuordnung lässt sich die Person wieder ermitteln – die Daten bleiben personenbezogen. Nur anonymisierte Daten fallen heraus.',
      },
      {
        id: 'q4',
        type: 'single',
        prompt: 'Welche Anforderung nennt Art. 32 DSGVO ausdrücklich?',
        options: [
          'Jedes Jahr neue Hardware anschaffen',
          'Alle Daten in einer Cloud innerhalb der EU speichern',
          'Verfügbarkeit und Zugang zu den Daten nach einem Zwischenfall rasch wiederherstellen',
          'Ausschließlich zertifizierte Software einsetzen',
        ],
        answer: 2,
        explanation:
          'Art. 32 verlangt u. a. die Fähigkeit zur raschen Wiederherstellung nach einem physischen oder technischen Zwischenfall – z. B. durch getestete Backups.',
      },
      {
        id: 'q5',
        type: 'single',
        prompt:
          'Ein externer Dienstleister übernimmt die Lohnabrechnung. Welche Kontrolle stellt sicher, dass er die Daten nur nach Weisung verarbeitet?',
        options: ['Weitergabekontrolle', 'Auftragskontrolle', 'Trennungsgebot', 'Zutrittskontrolle'],
        answer: 1,
        explanation:
          'Auftragskontrolle: Ein Auftragsverarbeitungsvertrag (AVV) legt fest, was der Dienstleister mit den Daten tun darf – und was nicht.',
      },
      {
        id: 'q6',
        type: 'reihenfolge',
        prompt:
          'Eine Person will vor Ort an Gehaltsdaten auf einem Büro-PC gelangen. Bringe die Kontrollen in die Reihenfolge, in der sie diese überwinden müsste (von außen nach innen).',
        items: [
          'Zutrittskontrolle – ins Gebäude und ins Büro',
          'Zugangskontrolle – Anmeldung am PC',
          'Zugriffskontrolle – Rechte auf den Ordner mit den Gehaltsdaten',
        ],
        explanation:
          'Erst der Raum (Füße), dann das System (Passwort), dann die Daten (Rechte). Jede Schicht ist eine eigene Hürde.',
      },
      {
        id: 'q7',
        type: 'freitext',
        prompt:
          'Ein Kollege meint: „Wir haben doch eine Firewall – damit sind unsere TOM erledigt.“ Was entgegnest du? Begründe mit Beispielen.',
        modelAnswer:
          'Eine Firewall ist nur **eine** technische Maßnahme. TOM müssen das Risiko **insgesamt** abdecken, z. B. Zutrittskontrolle zum Serverraum, Berechtigungskonzept, Backups für die Verfügbarkeit – und **organisatorische** Maßnahmen wie Schulungen und Clean-Desk-Regeln. Außerdem verlangt Art. 32 eine **regelmäßige Überprüfung** der Wirksamkeit.',
        keywords: ['organisatorisch', 'Schulung', 'Backup', 'Überprüfung'],
        explanation:
          'Schutz entsteht erst durch das Zusammenspiel vieler technischer und organisatorischer Maßnahmen, die regelmäßig überprüft werden.',
      },
    ],
  },
};
