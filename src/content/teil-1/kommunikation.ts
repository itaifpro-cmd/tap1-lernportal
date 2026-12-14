import type { Subtopic } from '../types';
import { buchLink } from '../buch';

// PLATZHALTER – Testinhalt (recherchiert), wird durch eigene Materialien ersetzt.
export const kommunikation: Subtopic = {
  id: 'kommunikation',
  title: 'Kommunikationsmodelle',
  summary: 'Sender-Empfänger-Modell und Vier-Ohren-Modell – damit im Kundengespräch ankommt, was du meinst.',
  status: 'platzhalter',
  relevance: 'hoch',
  goals: [
    'Du kannst das Sender-Empfänger-Modell erklären und typische Störungen nennen.',
    'Du kannst eine Kundenaussage nach den vier Seiten einer Nachricht analysieren.',
    'Du kannst aktiv zuhören und Kritik als Ich-Botschaft formulieren.',
  ],
  media: [buchLink(66, 'Buch: Kommunikation (ab S. 66)')],
  sources: [
    'Shannon & Weaver: The Mathematical Theory of Communication (1949)',
    'Schulz von Thun: Miteinander reden 1',
    'Allgemeines Fachwissen Gesprächsführung',
  ],
  lesson: {
    slides: [
      {
        kicker: 'Einstieg',
        title: 'Gesagt ist noch nicht verstanden',
        blocks: [
          {
            type: 'text',
            text: 'Im IT-Alltag sprichst du ständig mit Kunden und Kollegen. Viele Probleme entstehen nicht durch Technik, sondern durch **Missverständnisse**. Kommunikationsmodelle zeigen dir, *wo* eine Botschaft verloren geht.',
          },
          {
            type: 'beispiel',
            title: 'Aus dem Support',
            text: 'Ein Kunde ruft an: „Das Internet ist kaputt!“ Nach fünf Minuten zeigt sich: Nur sein E-Mail-Programm startet nicht. Gemeint war also etwas ganz anderes als gesagt.',
          },
        ],
      },
      {
        kicker: 'Modell 1',
        title: 'Das Sender-Empfänger-Modell',
        blocks: [
          {
            type: 'definition',
            term: 'Sender-Empfänger-Modell',
            text: 'Modell aus der Nachrichtentechnik (Shannon und Weaver, 1949): Ein **Sender** codiert eine Nachricht und schickt sie über einen **Kanal**. Der **Empfänger** decodiert sie.',
          },
          {
            type: 'tabelle',
            head: ['Element', 'Bedeutung', 'Beispiel im Support'],
            rows: [
              ['Sender', 'Will etwas mitteilen', 'Kundin mit Druckerproblem'],
              ['Codierung', 'Gedanken in Zeichen übersetzen', 'Sie wählt ihre Worte'],
              ['Nachricht', 'Das, was übertragen wird', '„Der Drucker druckt nur Streifen.“'],
              ['Kanal', 'Weg der Übertragung', 'Telefon'],
              ['Decodierung', 'Zeichen deuten', 'Du verstehst: Er druckt, aber schlecht.'],
              ['Empfänger', 'Nimmt die Nachricht auf', 'Du im IT-Support'],
            ],
            caption: 'Erst die Rückmeldung (Feedback) des Empfängers zeigt, ob die Nachricht richtig angekommen ist.',
          },
        ],
      },
      {
        kicker: 'Stolperstein',
        title: 'Wo es rauscht: Störungen',
        blocks: [
          {
            type: 'liste',
            items: [
              '**Technik:** Funkloch, Rauschen, abgehackte Videokonferenz',
              '**Umgebung:** Lärm im Großraumbüro, ständige Unterbrechungen',
              '**Sprache:** Fachbegriffe, die der andere nicht kennt',
              '**Gefühle:** Stress, Ärger, Zeitdruck',
            ],
          },
          {
            type: 'merke',
            text: 'Sender und Empfänger brauchen einen **gemeinsamen Zeichenvorrat** – also dieselbe Sprache und dieselben Begriffe. Sag einer Kundin nicht „Ich leere den DNS-Cache“, sondern erkläre, was du tust und warum.',
          },
        ],
      },
      {
        kicker: 'Modell 2',
        title: 'Vier Seiten einer Nachricht',
        blocks: [
          {
            type: 'text',
            text: 'Der Psychologe **Friedemann Schulz von Thun** sagt: Jede Nachricht hat **vier Seiten** – und der Empfänger hört mit „vier Ohren“. Das Modell heißt auch **Kommunikationsquadrat** oder Vier-Ohren-Modell.',
          },
          {
            type: 'tabelle',
            head: ['Seite', 'Darum geht es', 'Ohr des Empfängers'],
            rows: [
              ['Sachinhalt', 'Daten und Fakten: Worüber informiere ich?', 'Sach-Ohr'],
              ['Selbstkundgabe', 'Was zeige ich von mir? (Gefühle, Stimmung)', 'Selbstkundgabe-Ohr'],
              ['Beziehung', 'Was halte ich von dir? Wie stehen wir zueinander?', 'Beziehungs-Ohr'],
              ['Appell', 'Wozu möchte ich dich bringen?', 'Appell-Ohr'],
            ],
            caption: 'Die Selbstkundgabe heißt in älteren Büchern auch Selbstoffenbarung.',
          },
        ],
      },
      {
        kicker: 'Beispiel',
        title: '„Der Drucker geht schon wieder nicht!“',
        blocks: [
          {
            type: 'text',
            text: 'Ein Kunde ruft im Support an und sagt nur diesen einen Satz. Was steckt alles darin?',
          },
          {
            type: 'tabelle',
            head: ['Seite', 'Was der Kunde (vielleicht) mitteilt'],
            rows: [
              ['Sachinhalt', 'Der Drucker funktioniert nicht – und das nicht zum ersten Mal.'],
              ['Selbstkundgabe', 'Ich bin genervt und stehe unter Zeitdruck.'],
              ['Beziehung', 'Sie haben das Problem beim letzten Mal nicht richtig gelöst.'],
              ['Appell', 'Kümmern Sie sich sofort darum – und zwar dauerhaft!'],
            ],
          },
          {
            type: 'merke',
            text: 'Alle vier Seiten stecken gleichzeitig in jeder Nachricht. Welche davon ankommt, hängt vom **Ohr des Empfängers** ab. Viele Menschen haben ein „Lieblingsohr“, mit dem sie bevorzugt hören.',
          },
        ],
      },
      {
        kicker: 'Kurz gecheckt',
        title: 'Mit welchem Ohr gehört?',
        blocks: [
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'single',
              prompt:
                'Du fragst eine Kundin: „Haben Sie den PC schon neu gestartet?“ Sie antwortet gereizt: „Halten Sie mich für ahnungslos?“ Mit welchem Ohr hat sie deine Frage gehört?',
              options: ['Sach-Ohr', 'Selbstkundgabe-Ohr', 'Beziehungs-Ohr', 'Appell-Ohr'],
              answer: 2,
              explanation:
                'Sie hat herausgehört: „Du traust mir nichts zu.“ Das betrifft die Beziehung. Besser mit Begründung fragen: „Ein Neustart behebt diesen Fehler oft. Probieren wir das zuerst?“',
            },
          },
        ],
      },
      {
        kicker: 'Mehr als Worte',
        title: 'Verbal, paraverbal, nonverbal',
        blocks: [
          {
            type: 'vergleich',
            left: {
              title: 'Verbal',
              subtitle: 'Was du sagst',
              points: ['Wortwahl', 'Fachbegriffe oder einfache Sprache', 'Text in E-Mail und Ticket'],
            },
            right: {
              title: 'Nonverbal',
              subtitle: 'Was dein Körper sagt',
              points: ['Mimik und Blickkontakt', 'Gestik und Haltung', 'Abstand zum Gegenüber'],
            },
          },
          {
            type: 'hinweis',
            tone: 'info',
            title: 'Dazwischen: paraverbal',
            text: '*Wie* du etwas sagst: Tonfall, Lautstärke, Tempo, Pausen. Am Telefon zählt deine Stimme doppelt – in einer E-Mail bleiben nur deine Worte.',
          },
          {
            type: 'merke',
            text: '„Man kann nicht nicht kommunizieren“ (Paul Watzlawick). Auch Schweigen oder ein genervter Blick senden eine Botschaft.',
          },
        ],
      },
      {
        kicker: 'Gesprächstechnik',
        title: 'Aktives Zuhören',
        blocks: [
          {
            type: 'text',
            text: 'Beim **aktiven Zuhören** zeigst du: Ich bin ganz bei dir und will dich richtig verstehen. Das beugt Missverständnissen vor und beruhigt verärgerte Kunden.',
          },
          {
            type: 'liste',
            items: [
              '**Zuwenden:** Blickkontakt, nicken, ausreden lassen',
              '**Nachfragen:** „Seit wann tritt der Fehler auf?“',
              '**Paraphrasieren:** mit eigenen Worten wiederholen – „Sie meinen also …?“',
              '**Gefühle ansprechen:** „Ich verstehe, dass Sie das ärgert.“',
              '**Zusammenfassen:** am Ende das Wichtigste bündeln',
            ],
          },
        ],
      },
      {
        kicker: 'Konflikte entschärfen',
        title: 'Ich-Botschaft statt Du-Botschaft',
        blocks: [
          {
            type: 'text',
            text: '**Du-Botschaften** klingen wie ein Vorwurf: „Du hast schon wieder …!“ Dein Gegenüber geht in Abwehr. **Ich-Botschaften** beschreiben, wie *du* die Lage erlebst – ohne anzugreifen.',
          },
          {
            type: 'merke',
            title: 'So baust du eine Ich-Botschaft',
            text: '- **Beobachtung:** Was ist passiert? (ohne Wertung)\n- **Wirkung:** Was löst das bei dir aus?\n- **Wunsch:** Was soll sich ändern?',
          },
          {
            type: 'aufdecken',
            prompt: 'Formuliere als Ich-Botschaft: „Du klebst dein Passwort schon wieder an den Monitor!“',
            answer:
              '„Ich habe gesehen, dass dein Passwort am Monitor klebt. Ich mache mir Sorgen, denn so kann jeder an deine Daten. Ich wünsche mir, dass wir zusammen einen Passwort-Manager einrichten.“',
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
              'Sender **codiert**, Empfänger **decodiert** – Störungen führen zu Missverständnissen.',
              'Jede Nachricht hat vier Seiten: **Sachinhalt, Selbstkundgabe, Beziehung, Appell**.',
              'Welche Seite ankommt, entscheidet das **Ohr** des Empfängers.',
              '**Aktives Zuhören** und **Ich-Botschaften** entschärfen schwierige Gespräche.',
            ],
          },
          {
            type: 'hinweis',
            tone: 'pruefung',
            text: 'Typische Aufgabe: eine Kundenaussage nach den **vier Seiten** analysieren. Schreib zu jeder Seite einen Satz aus Sicht des Kunden, z. B. Selbstkundgabe: „Ich bin genervt.“',
          },
        ],
      },
    ],
  },
  cards: [
    {
      id: 'k1',
      front: 'Nenne die Elemente des **Sender-Empfänger-Modells**.',
      back: 'Sender, Codierung, Nachricht, Kanal, Decodierung, Empfänger – dazu Störungen und die Rückmeldung (Feedback).',
    },
    {
      id: 'k2',
      front: 'Was bedeuten **Codierung** und **Decodierung**?',
      back: 'Codierung: Der Sender übersetzt Gedanken in Zeichen (Worte, Gesten). Decodierung: Der Empfänger deutet diese Zeichen.',
    },
    {
      id: 'k3',
      front: 'Warum braucht gute Kommunikation einen **gemeinsamen Zeichenvorrat**?',
      back: 'Nur wenn beide dieselbe Sprache und dieselben Begriffe kennen, kommt die Nachricht so an, wie sie gemeint war.',
    },
    {
      id: 'k4',
      front: 'Nenne die **vier Seiten** einer Nachricht nach Schulz von Thun.',
      back: 'Sachinhalt, Selbstkundgabe (früher: Selbstoffenbarung), Beziehung, Appell.',
      hint: 'Fakten · Ich · Wir · Tu was!',
    },
    {
      id: 'k5',
      front: 'Was steckt auf der **Beziehungsseite** einer Nachricht?',
      back: 'Was der Sender vom Empfänger hält und wie die beiden zueinander stehen – oft versteckt in Tonfall und Wortwahl.',
    },
    {
      id: 'k6',
      front: '„Der Drucker geht schon wieder nicht!“ – Was könnte der **Appell** sein?',
      back: 'z. B. „Kümmern Sie sich sofort darum – und zwar so, dass es diesmal hält!“',
    },
    {
      id: 'k7',
      front: 'Was ist **paraverbale** Kommunikation?',
      back: 'Wie etwas gesagt wird: Tonfall, Lautstärke, Sprechtempo, Betonung und Pausen.',
    },
    {
      id: 'k8',
      front: 'Nenne drei Techniken des **aktiven Zuhörens**.',
      back: 'z. B. zuwenden und ausreden lassen, nachfragen, paraphrasieren, Gefühle ansprechen, zusammenfassen.',
    },
    {
      id: 'k9',
      front: 'Wie ist eine **Ich-Botschaft** aufgebaut?',
      back: 'Beobachtung ohne Wertung + Wirkung auf dich (Gefühl) + Wunsch. So sprichst du Kritik an, ohne anzugreifen.',
    },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'single',
        prompt:
          'Du sagst einem Kunden am Telefon: „Ihr DHCP-Lease ist abgelaufen.“ Er versteht kein Wort. Was ist nach dem Sender-Empfänger-Modell das Problem?',
        options: [
          'Es fehlt ein gemeinsamer Zeichenvorrat.',
          'Der Kanal ist technisch gestört.',
          'Der Kunde hat die Nachricht falsch codiert.',
          'Du hast gar keine Nachricht gesendet.',
        ],
        answer: 0,
        explanation:
          'Der Kunde kennt den Fachbegriff nicht und kann deine Nachricht deshalb nicht decodieren. Erkläre in einfachen Worten, was los ist.',
      },
      {
        id: 'q2',
        type: 'zuordnung',
        prompt:
          'Ein Kunde sagt: „Ich warte schon seit zwei Stunden auf Ihren Rückruf!“ Ordne jede mögliche Botschaft der passenden Seite zu.',
        pairs: [
          { left: 'Seit zwei Stunden hat sich niemand gemeldet.', right: 'Sachinhalt' },
          { left: 'Ich bin verärgert und ungeduldig.', right: 'Selbstkundgabe' },
          { left: 'Sie nehmen mich als Kunden nicht ernst.', right: 'Beziehung' },
          { left: 'Kümmern Sie sich jetzt sofort um mein Problem!', right: 'Appell' },
        ],
        explanation:
          'Fakten = Sachinhalt, eigene Gefühle = Selbstkundgabe, wie er dich sieht = Beziehung, was du tun sollst = Appell.',
      },
      {
        id: 'q3',
        type: 'wahr-falsch',
        prompt: 'Nach Schulz von Thun legt allein der Sender fest, wie seine Nachricht beim Empfänger ankommt.',
        answer: false,
        explanation:
          'Der Empfänger entscheidet – oft unbewusst –, mit welchem Ohr er hört. Deshalb kann dieselbe Nachricht ganz unterschiedlich ankommen.',
      },
      {
        id: 'q4',
        type: 'multi',
        prompt: 'Welche Beispiele gehören zur **nonverbalen** Kommunikation? Wähle alle passenden aus.',
        options: [
          'Verschränkte Arme',
          'Blickkontakt',
          'Die Wortwahl in einer E-Mail',
          'Ein Lächeln zur Begrüßung',
          'Fachbegriffe im Gespräch',
        ],
        answer: [0, 1, 3],
        explanation:
          'Nonverbal ist alles ohne Worte: Mimik, Gestik, Haltung und Blickkontakt. Wortwahl und Fachbegriffe gehören zur verbalen Kommunikation.',
      },
      {
        id: 'q5',
        type: 'reihenfolge',
        prompt: 'Bringe den Ablauf im Sender-Empfänger-Modell in die richtige Reihenfolge.',
        items: [
          'Der Sender hat einen Gedanken',
          'Der Sender codiert ihn in Worte oder Zeichen',
          'Die Nachricht läuft über einen Kanal',
          'Der Empfänger decodiert die Nachricht',
          'Der Empfänger gibt eine Rückmeldung',
        ],
        explanation:
          'Erst codieren, dann übertragen, dann decodieren. Die Rückmeldung zeigt dem Sender, ob seine Nachricht richtig angekommen ist.',
      },
      {
        id: 'q6',
        type: 'single',
        prompt: 'Welche Aussage ist eine **Ich-Botschaft**?',
        options: [
          '„Du schließt Tickets immer ohne Lösung!“',
          '„Mir ist aufgefallen, dass in drei Tickets die Lösung fehlt. Das kostet mich viel Suchzeit. Ich wünsche mir, dass wir sie kurz notieren.“',
          '„Jeder weiß doch, dass man Lösungen dokumentiert.“',
          '„Warum kannst du nicht einmal ordentlich arbeiten?“',
        ],
        answer: 1,
        explanation:
          'Die Ich-Botschaft nennt eine Beobachtung, die Wirkung auf dich und einen Wunsch – ohne Vorwurf. Die anderen Sätze greifen an oder verallgemeinern.',
      },
      {
        id: 'q7',
        type: 'freitext',
        prompt:
          'Ein Kunde sagt verärgert: „Der Drucker geht schon wieder nicht!“ Nenne zwei Techniken des aktiven Zuhörens und formuliere zu jeder einen passenden Satz.',
        modelAnswer:
          'z. B. **Paraphrasieren:** „Habe ich Sie richtig verstanden: Der Drucker streikt nicht zum ersten Mal?“\n**Gefühle ansprechen:** „Ich verstehe, dass Sie das ärgert – Sie brauchen den Drucker jeden Tag.“\nAuch richtig: **Nachfragen** („Welche Meldung zeigt der Drucker an?“) oder **Zusammenfassen**.',
        keywords: ['Paraphrasieren', 'Gefühl', 'Nachfrage', 'Zusammenfassen'],
        explanation:
          'Aktives Zuhören zeigt dem Kunden, dass du ihn ernst nimmst. Das beruhigt ihn – und du verstehst das Problem genauer.',
      },
    ],
  },
};
