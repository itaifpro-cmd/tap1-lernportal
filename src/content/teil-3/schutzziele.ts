// PLATZHALTER – Testinhalt (recherchiert), wird durch eigene Materialien ersetzt.
import type { Subtopic } from '../types';

export const schutzziele: Subtopic = {
  id: 'schutzziele',
  title: 'Schutzziele der IT-Sicherheit',
  summary: 'Vertraulichkeit, Integrität und Verfügbarkeit – und wie man sie schützt.',
  status: 'platzhalter',
  relevance: 'hoch',
  goals: [
    'Du kannst die drei Grundschutzziele Vertraulichkeit, Integrität und Verfügbarkeit erklären.',
    'Du kannst zu jedem Schutzziel eine typische Bedrohung und eine passende Maßnahme nennen.',
    'Du kannst in einem Fallbeispiel erkennen, welches Schutzziel verletzt ist.',
  ],
  sources: [
    'BSI IT-Grundschutz-Kompendium, Glossar (Grundwerte der Informationssicherheit)',
    'Allgemeines Fachwissen IT-Sicherheit',
  ],
  lesson: {
    slides: [
      {
        kicker: 'Einstieg',
        title: 'Was soll IT-Sicherheit eigentlich schützen?',
        blocks: [
          {
            type: 'text',
            text: 'IT-Sicherheit schützt **Informationen** und die Systeme, die sie verarbeiten. Ob das gelingt, misst du an den **Schutzzielen**. Die drei wichtigsten heißen **Vertraulichkeit**, **Integrität** und **Verfügbarkeit**.',
          },
          {
            type: 'beispiel',
            title: 'Aus der Praxis',
            text: 'Du richtest einen PC für die Personalabteilung ein. Gehaltsdaten dürfen nur Befugte sehen, sie dürfen nicht unbemerkt verändert werden – und zur Abrechnung müssen sie bereitstehen. Das sind schon alle drei Schutzziele.',
          },
        ],
      },
      {
        kicker: 'Das Modell',
        title: 'Das CIA-Dreieck',
        blocks: [
          {
            type: 'diagramm',
            id: 'cia',
            caption: 'Tippe auf eine Ecke: Du siehst Definition, typische Bedrohung und passende Maßnahme.',
          },
          {
            type: 'eselsbruecke',
            phrase: 'Wie der Geheimdienst: Die CIA hütet Confidentiality, Integrity und Availability.',
            parts: [
              { key: 'C', word: 'Confidentiality', meaning: 'Vertraulichkeit – nur Befugte sehen die Daten' },
              { key: 'I', word: 'Integrity', meaning: 'Integrität – Daten sind vollständig und unverfälscht' },
              {
                key: 'A',
                word: 'Availability',
                meaning: 'Verfügbarkeit – Daten und Systeme sind nutzbar, wenn man sie braucht',
              },
            ],
            note: 'Die englischen Begriffe begegnen dir in Fachtexten und Dokumentationen ständig.',
          },
        ],
      },
      {
        kicker: 'Schutzziel 1',
        title: 'Vertraulichkeit: Nur Befugte dürfen lesen',
        blocks: [
          {
            type: 'definition',
            term: 'Vertraulichkeit',
            text: 'Informationen sind nur für **Befugte** zugänglich. Unbefugte können sie weder lesen noch einsehen.',
          },
          {
            type: 'beispiel',
            title: 'Bedrohung und Maßnahme',
            text: '**Bedrohung:** Die Gehaltsliste liegt auf einem Netzlaufwerk, das alle Abteilungen öffnen können.\n**Maßnahme:** Zugriffsrechte nur für die Personalabteilung. Weitere Klassiker: Verschlüsselung (z. B. BitLocker), Bildschirmsperre, Blickschutzfilter.',
          },
        ],
      },
      {
        kicker: 'Schutzziel 2',
        title: 'Integrität: Daten bleiben korrekt',
        blocks: [
          {
            type: 'definition',
            term: 'Integrität',
            text: 'Daten sind **vollständig und unverfälscht**. Unbefugte oder versehentliche Änderungen werden verhindert – oder zumindest **erkannt**.',
          },
          {
            type: 'beispiel',
            title: 'Bedrohung und Maßnahme',
            text: '**Bedrohung:** Ein Angreifer fängt eine Rechnung per E-Mail ab und tauscht die IBAN aus.\n**Maßnahme:** Rechnungen digital signieren, damit Änderungen auffallen. Geänderte Bankdaten telefonisch bestätigen lassen. Weitere Klassiker: Prüfsummen (Hashwerte), Schreibrechte nur für Befugte.',
          },
          {
            type: 'merke',
            text: 'Befugte dürfen Daten ändern. Integrität verlangt: keine **unbefugten** und keine **unbemerkten** Änderungen.',
          },
        ],
      },
      {
        kicker: 'Schutzziel 3',
        title: 'Verfügbarkeit: da, wenn man es braucht',
        blocks: [
          {
            type: 'definition',
            term: 'Verfügbarkeit',
            text: 'Daten, Systeme und Dienste stehen Befugten **zur vorgesehenen Zeit** zur Verfügung und funktionieren wie geplant.',
          },
          {
            type: 'beispiel',
            title: 'Bedrohung und Maßnahme',
            text: '**Bedrohung:** Die Festplatte im Dateiserver fällt aus, oder ein DDoS-Angriff überlastet den Webshop mit massenhaft Anfragen.\n**Maßnahme:** RAID und Backups, DDoS-Schutz beim Provider. Weitere Klassiker: USV, redundante Systeme, Notfallplan.',
          },
          {
            type: 'hinweis',
            tone: 'info',
            text: 'Verfügbarkeit wird oft in Prozent vereinbart: 99,9 % pro Jahr erlauben rund **8,8 Stunden** Ausfall.',
          },
        ],
      },
      {
        kicker: 'Erweiterte Schutzziele',
        title: 'Mehr als CIA',
        blocks: [
          {
            type: 'text',
            text: 'In Lehrbüchern und Prüfungen tauchen außerdem **erweiterte Schutzziele** auf:',
          },
          {
            type: 'tabelle',
            head: ['Schutzziel', 'Bedeutung', 'Typische Maßnahme'],
            rows: [
              [
                'Authentizität',
                'Echtheit: Person, Gerät oder Nachricht ist wirklich das, was sie vorgibt',
                'Zwei-Faktor-Anmeldung, Zertifikate, digitale Signatur',
              ],
              [
                'Verbindlichkeit (Nichtabstreitbarkeit)',
                'Eine Handlung, z. B. eine Bestellung, kann später nicht abgestritten werden',
                'Digitale Signatur',
              ],
              [
                'Zurechenbarkeit',
                'Jede Aktion lässt sich eindeutig einer Person zuordnen',
                'Persönliche Benutzerkonten, Protokollierung',
              ],
            ],
          },
          {
            type: 'merke',
            text: 'Ein gemeinsames Konto „admin“ für alle zerstört die Zurechenbarkeit. Jede Person braucht ein **eigenes** Konto.',
          },
        ],
      },
      {
        kicker: 'Kurz gecheckt',
        title: 'Welches Schutzziel ist verletzt?',
        blocks: [
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'single',
              prompt: 'Bei welchem Vorfall ist in erster Linie die **Integrität** verletzt?',
              options: [
                'Ein Praktikant liest Bewerbungsunterlagen, die offen am Drucker liegen.',
                'Ein Trojaner ändert unbemerkt Preise im Warenwirtschaftssystem.',
                'Der Mailserver ist wegen eines defekten Netzteils nicht erreichbar.',
                'Ein Fremder liest im Zug auf deinem Bildschirm mit.',
              ],
              answer: 1,
              explanation:
                'Die Preise werden unbemerkt verfälscht – das betrifft die Integrität. Bewerbungsunterlagen und der Blick auf den Bildschirm betreffen die Vertraulichkeit, der Mailserver die Verfügbarkeit.',
            },
          },
        ],
      },
      {
        kicker: 'Selbst denken',
        title: 'Ein Vorfall, mehrere Schutzziele',
        blocks: [
          {
            type: 'aufdecken',
            prompt:
              'Ein Außendienstler verliert sein Notebook im Zug. Die Festplatte ist nicht verschlüsselt, ein Backup gibt es nicht. Welche Schutzziele sind betroffen – und was hätte geholfen?',
            answer:
              '**Vertraulichkeit:** Der Finder kann alle Kundendaten lesen. Abhilfe: Festplattenverschlüsselung, z. B. BitLocker.\n**Verfügbarkeit:** Die Daten sind für den Mitarbeiter weg. Abhilfe: regelmäßige Backups oder Ablage auf dem Server.\nEin Vorfall kann also **mehrere** Schutzziele gleichzeitig treffen.',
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
              'Die drei Grundschutzziele: **Vertraulichkeit**, **Integrität**, **Verfügbarkeit** (CIA).',
              'Vertraulichkeit = nur Befugte lesen. Integrität = Daten bleiben unverfälscht. Verfügbarkeit = nutzbar, wenn man sie braucht.',
              'Erweitert: Authentizität, Verbindlichkeit (Nichtabstreitbarkeit), Zurechenbarkeit.',
              'Ein Vorfall kann **mehrere** Schutzziele gleichzeitig verletzen.',
            ],
          },
          {
            type: 'hinweis',
            tone: 'pruefung',
            text: 'Typische Aufgabe: Zu einem Vorfall das **verletzte Schutzziel** nennen und eine passende **Maßnahme** vorschlagen. Begründe kurz, *was* passiert ist – dann ist die Zuordnung eindeutig.',
          },
        ],
      },
    ],
  },
  cards: [
    {
      id: 'k1',
      front: 'Welche drei **Grundschutzziele** der IT-Sicherheit gibt es?',
      back: 'Vertraulichkeit, Integrität und Verfügbarkeit – englisch Confidentiality, Integrity, Availability (CIA).',
    },
    {
      id: 'k2',
      front: 'Was bedeutet **Vertraulichkeit**?',
      back: 'Informationen sind nur für Befugte zugänglich. Unbefugte können sie weder lesen noch einsehen.',
    },
    {
      id: 'k3',
      front: 'Was bedeutet **Integrität**?',
      back: 'Daten sind vollständig und unverfälscht. Unbefugte oder versehentliche Änderungen werden verhindert oder zumindest erkannt.',
    },
    {
      id: 'k4',
      front: 'Was bedeutet **Verfügbarkeit**?',
      back: 'Daten, Systeme und Dienste stehen Befugten zur vorgesehenen Zeit zur Verfügung und funktionieren wie geplant.',
    },
    {
      id: 'k5',
      front: 'Nenne zwei Maßnahmen, die die **Vertraulichkeit** schützen.',
      back: 'z. B. Verschlüsselung (BitLocker, VPN), Zugriffsrechte nur für Befugte, automatische Bildschirmsperre.',
    },
    {
      id: 'k6',
      front: 'Nenne zwei Maßnahmen, die die **Integrität** schützen.',
      back: 'z. B. digitale Signatur, Prüfsummen (Hashwerte), Schreibrechte nur für Befugte, Änderungen protokollieren.',
    },
    {
      id: 'k7',
      front: 'Nenne zwei Maßnahmen, die die **Verfügbarkeit** schützen.',
      back: 'z. B. Backups, RAID, USV, redundante Server und Leitungen, Notfallplan.',
    },
    {
      id: 'k8',
      front: 'Was bedeutet **Authentizität**?',
      back: 'Echtheit: Eine Person, ein Gerät oder eine Nachricht ist wirklich das, was sie vorgibt zu sein.',
    },
    {
      id: 'k9',
      front: 'Was bedeutet **Verbindlichkeit** (Nichtabstreitbarkeit)?',
      back: 'Eine Handlung, z. B. das Absenden einer Bestellung, kann später nicht abgestritten werden. Typische Maßnahme: digitale Signatur.',
    },
    {
      id: 'k10',
      front: 'Was bedeutet **Zurechenbarkeit**?',
      back: 'Jede Aktion lässt sich eindeutig einer Person zuordnen – z. B. durch persönliche Benutzerkonten und Protokollierung.',
      hint: 'Warum ist ein gemeinsames Admin-Konto schlecht?',
    },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'single',
        prompt:
          'Bei Bauarbeiten durchtrennt ein Bagger die einzige Internetleitung des Betriebs. Welches Schutzziel ist verletzt?',
        options: ['Vertraulichkeit', 'Integrität', 'Verfügbarkeit', 'Authentizität'],
        answer: 2,
        explanation:
          'Niemand liest oder verändert Daten – aber E-Mail und Cloud-Dienste sind nicht mehr nutzbar. Abhilfe: eine zweite, unabhängige Leitung, z. B. über Mobilfunk.',
      },
      {
        id: 'q2',
        type: 'zuordnung',
        prompt: 'Ordne jedem Vorfall das Schutzziel zu, das in erster Linie verletzt ist.',
        pairs: [
          { left: 'Ein Besucher liest Kundendaten an einem nicht gesperrten PC.', right: 'Vertraulichkeit' },
          { left: 'Ein Angreifer ändert Noten in der Datenbank einer Berufsschule.', right: 'Integrität' },
          { left: 'Ein Wasserschaden legt den Serverraum lahm.', right: 'Verfügbarkeit' },
        ],
        explanation:
          'Lesen durch Unbefugte = Vertraulichkeit, unbefugtes Ändern = Integrität, nicht nutzbare Systeme = Verfügbarkeit.',
      },
      {
        id: 'q3',
        type: 'multi',
        prompt: 'Welche Maßnahmen schützen in erster Linie die **Verfügbarkeit**? Wähle alle passenden aus.',
        options: [
          'Unterbrechungsfreie Stromversorgung (USV)',
          'Festplattenverschlüsselung',
          'Tägliches Backup',
          'Digitale Signatur',
          'Gespiegelte Festplatten (RAID 1)',
        ],
        answer: [0, 2, 4],
        explanation:
          'USV, Backup und RAID halten Systeme und Daten nutzbar. Verschlüsselung schützt die Vertraulichkeit, die digitale Signatur Integrität und Authentizität.',
      },
      {
        id: 'q4',
        type: 'wahr-falsch',
        prompt: 'Integrität bedeutet, dass Daten niemals verändert werden dürfen.',
        answer: false,
        explanation:
          'Befugte dürfen Daten ändern. Integrität verlangt, dass unbefugte oder unbemerkte Änderungen verhindert oder zumindest erkannt werden.',
      },
      {
        id: 'q5',
        type: 'zuordnung',
        prompt: 'Ordne jedem Fall das erweiterte Schutzziel zu, um das es geht.',
        pairs: [
          {
            left: 'Eine E-Mail gibt sich als Nachricht der Chefin aus, stammt aber von Betrügern.',
            right: 'Authentizität',
          },
          { left: 'Ein Kunde bestreitet, eine Bestellung abgeschickt zu haben.', right: 'Verbindlichkeit' },
          {
            left: 'Mehrere Admins teilen sich ein Konto – niemand weiß, wer die Firewall-Regel geändert hat.',
            right: 'Zurechenbarkeit',
          },
        ],
        explanation:
          'Echtheit des Absenders = Authentizität, nicht abstreitbare Handlung = Verbindlichkeit, eindeutige Zuordnung zu einer Person = Zurechenbarkeit.',
      },
      {
        id: 'q6',
        type: 'wahr-falsch',
        prompt: 'Ein einzelner Sicherheitsvorfall kann mehrere Schutzziele gleichzeitig verletzen.',
        answer: true,
        explanation:
          'Beispiel Ransomware: Die Daten sind verschlüsselt und nicht mehr nutzbar (Verfügbarkeit). Oft kopieren die Täter sie vorher auch noch (Vertraulichkeit).',
      },
      {
        id: 'q7',
        type: 'freitext',
        prompt:
          'Nenne die drei Grundschutzziele und beschreibe zu jedem eine passende Maßnahme für einen Büroarbeitsplatz.',
        modelAnswer:
          '**Vertraulichkeit:** z. B. automatische Bildschirmsperre und Festplattenverschlüsselung.\n**Integrität:** z. B. Schreibrechte nur für Befugte, Änderungen protokollieren.\n**Verfügbarkeit:** z. B. Daten auf dem gesicherten Server statt lokal ablegen, regelmäßige Backups.',
        keywords: ['Vertraulich', 'Integrit', 'Verfügbar'],
        explanation:
          'Wichtig ist, dass jede Maßnahme wirklich zum genannten Ziel passt: Verschlüsselung schützt die Vertraulichkeit – gegen einen Festplattendefekt hilft sie nicht.',
      },
    ],
  },
};
