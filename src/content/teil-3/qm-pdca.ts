// PLATZHALTER – Testinhalt (recherchiert), wird durch eigene Materialien ersetzt.
import type { Subtopic } from '../types';

export const qmPdca: Subtopic = {
  id: 'qm-pdca',
  title: 'Qualitätsmanagement & PDCA',
  summary: 'Qualität planbar machen: der PDCA-Zyklus und kontinuierliche Verbesserung.',
  status: 'platzhalter',
  relevance: 'hoch',
  goals: [
    'Du kannst erklären, was Qualität bedeutet und wie sich Qualitätssicherung und Qualitätsmanagement unterscheiden.',
    'Du kannst die vier Phasen des PDCA-Zyklus nennen und an einem IT-Beispiel erklären.',
    'Du kannst den kontinuierlichen Verbesserungsprozess (KVP) beschreiben.',
  ],
  sources: [
    'DIN EN ISO 9000 (Begriffe), DIN EN ISO 9001 (Anforderungen an QM-Systeme)',
    'PDCA-Zyklus nach W. Edwards Deming',
    'Allgemeines Fachwissen',
  ],
  lesson: {
    slides: [
      {
        kicker: 'Einstieg',
        title: 'Was ist eigentlich Qualität?',
        blocks: [
          {
            type: 'definition',
            term: 'Qualität',
            text: 'Der Grad, in dem ein Produkt oder eine Dienstleistung die **Anforderungen** erfüllt (nach DIN EN ISO 9000).',
          },
          {
            type: 'beispiel',
            title: 'Aus der Praxis',
            text: 'Ein neuer Arbeitsplatz hat hohe Qualität, wenn alles Vereinbarte läuft und die Nutzerin sofort arbeiten kann. Ein teurer Rechner ohne Netzwerkzugang hat **keine** hohe Qualität.',
          },
          {
            type: 'merke',
            text: 'Qualität heißt nicht Luxus. Anforderungen können **festgelegt** sein (z. B. im Pflichtenheft) oder **selbstverständlich** (z. B. aktueller Virenschutz).',
          },
        ],
      },
      {
        kicker: 'Begriffe',
        title: 'Qualitätssicherung oder Qualitätsmanagement?',
        blocks: [
          {
            type: 'vergleich',
            left: {
              title: 'Qualitätssicherung (QS)',
              subtitle: 'Anforderungen erfüllen und nachweisen',
              points: [
                'Tests, Reviews und Abnahmen',
                'Checklisten für die Einrichtung von Arbeitsplätzen',
                'Fehler finden – und ihnen vorbeugen',
              ],
            },
            right: {
              title: 'Qualitätsmanagement (QM)',
              subtitle: 'Das ganze Unternehmen steuern',
              points: [
                'Qualitätspolitik und Qualitätsziele festlegen',
                'Prozesse und Verantwortlichkeiten regeln',
                'Ständig verbessern (KVP)',
              ],
            },
          },
          {
            type: 'merke',
            text: 'Qualitätssicherung ist ein **Teil** des Qualitätsmanagements.',
          },
        ],
      },
      {
        kicker: 'Die Norm',
        title: 'ISO 9001: Qualitätsmanagement mit System',
        blocks: [
          {
            type: 'text',
            text: '**DIN EN ISO 9001** ist die am weitesten verbreitete Norm für **Qualitätsmanagementsysteme**. Sie legt fest, was ein QM-System leisten muss – z. B. Kundenorientierung, klar geregelte Prozesse und ständige Verbesserung.',
          },
          {
            type: 'liste',
            items: [
              'Eine unabhängige Zertifizierungsstelle prüft das QM-System in **Audits**.',
              'Das Zertifikat gilt **drei Jahre**, dazwischen gibt es jährliche Überwachungsaudits.',
            ],
          },
          {
            type: 'hinweis',
            tone: 'achtung',
            text: 'Das Zertifikat bestätigt ein funktionierendes **QM-System** – nicht, dass jedes Produkt fehlerfrei ist.',
          },
        ],
      },
      {
        kicker: 'Das Modell',
        title: 'Der PDCA-Zyklus',
        blocks: [
          {
            type: 'text',
            text: 'Der **PDCA-Zyklus** (nach W. Edwards Deming, auch Deming-Kreis) ist das Werkzeug für Verbesserung: planen, umsetzen, überprüfen, handeln – und dann von vorn. Auch die ISO 9001 ist nach diesem Prinzip aufgebaut.',
          },
          { type: 'diagramm', id: 'pdca', caption: 'Tippe auf eine Phase, um Details zu sehen.' },
        ],
      },
      {
        kicker: 'Die vier Phasen',
        title: 'Plan, Do, Check, Act im Detail',
        blocks: [
          {
            type: 'tabelle',
            head: ['Phase', 'Was passiert?', 'Leitfrage'],
            rows: [
              [
                'Plan',
                'Ist-Zustand analysieren, Ursachen finden, messbares Ziel und Maßnahmen festlegen',
                'Was wollen wir erreichen – und wie?',
              ],
              ['Do', 'Maßnahmen umsetzen, oft erst im Kleinen als Pilot', 'Wie klappt es in der Praxis?'],
              ['Check', 'Ergebnisse messen und mit dem Ziel vergleichen', 'Haben wir das Ziel erreicht?'],
              ['Act', 'Bei Erfolg zum Standard machen, sonst nachsteuern', 'Was übernehmen wir dauerhaft?'],
            ],
          },
          {
            type: 'merke',
            text: 'Nach **Act** ist nicht Schluss: Der nächste Durchlauf beginnt mit einem neuen Plan.',
          },
        ],
      },
      {
        kicker: 'Beispiel',
        title: 'PDCA im IT-Alltag: weniger Druckertickets',
        blocks: [
          {
            type: 'schritte',
            title: 'Rollout neuer Arbeitsplätze',
            steps: [
              {
                title: 'Plan',
                text: 'Nach dem letzten Rollout betraf fast jedes zweite Ticket die Druckereinrichtung. Ziel: Druckertickets halbieren. Maßnahme: Drucker automatisch per Gruppenrichtlinie zuweisen.',
                result: 'Ziel: 50 % weniger Druckertickets',
              },
              {
                title: 'Do',
                text: 'Die Gruppenrichtlinie wird zuerst nur im Vertrieb eingesetzt.',
                result: 'Pilot im Vertrieb',
              },
              {
                title: 'Check',
                text: 'Vergleich vorher und nachher: Die Druckertickets im Vertrieb sinken von 20 auf 8.',
                result: '60 % weniger – Ziel erreicht',
              },
              {
                title: 'Act',
                text: 'Die Gruppenrichtlinie wird Standard für alle Abteilungen und kommt in die Rollout-Checkliste. Der nächste Zyklus nimmt sich das nächste Problem vor.',
                result: 'Neuer Standard',
              },
            ],
          },
        ],
      },
      {
        kicker: 'Dauerhaft besser',
        title: 'KVP: kontinuierlicher Verbesserungsprozess',
        blocks: [
          {
            type: 'definition',
            term: 'KVP',
            text: 'Prozesse, Produkte und Services werden **ständig in kleinen Schritten** verbessert – und alle Mitarbeitenden machen mit. Vorbild ist das japanische **Kaizen**.',
          },
          {
            type: 'text',
            text: 'PDCA ist der Motor des KVP: Jeder Durchlauf hebt die Qualität ein Stück an. **Standards** sichern das Erreichte – wie ein Keil, der das PDCA-Rad am Zurückrollen hindert.',
          },
        ],
      },
      {
        kicker: 'Kurz gecheckt',
        title: 'In welcher Phase steckt das Team?',
        blocks: [
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'single',
              prompt:
                'Ein Team misst nach einem Pilotprojekt die Anzahl der Support-Tickets und vergleicht sie mit dem geplanten Ziel. In welcher PDCA-Phase ist es?',
              options: ['Plan', 'Do', 'Check', 'Act'],
              answer: 2,
              explanation:
                'Messen und mit dem Ziel vergleichen ist die Check-Phase. Erst danach wird in der Act-Phase entschieden, was zum Standard wird.',
            },
          },
        ],
      },
      {
        kicker: 'Selbst denken',
        title: 'Und wenn es nicht klappt?',
        blocks: [
          {
            type: 'aufdecken',
            prompt: 'In der Check-Phase zeigt sich: Das Ziel wurde **nicht** erreicht. Was passiert jetzt in der Act-Phase?',
            answer:
              'Die Maßnahme wird **nicht** zum Standard. Stattdessen werden die Ursachen analysiert und es wird nachgesteuert. Ein neuer Durchlauf startet mit einem verbesserten Plan – auch ein Fehlschlag liefert also wertvolle Erkenntnisse.',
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
              'Qualität = Grad der Erfüllung von Anforderungen – nicht Luxus.',
              'Qualitätssicherung (z. B. Tests) ist ein Teil des Qualitätsmanagements.',
              'ISO 9001 legt Anforderungen an QM-Systeme fest. Das Zertifikat gibt es nach einem Audit.',
              'PDCA: Plan, Do, Check, Act – und wieder von vorn.',
              'KVP = ständige Verbesserung in kleinen Schritten. PDCA ist sein Werkzeug.',
            ],
          },
          {
            type: 'hinweis',
            tone: 'pruefung',
            text: 'Oft sollst du den PDCA-Zyklus **an einem Beispiel beschreiben**. Nenne zu jeder Phase eine konkrete Tätigkeit aus dem IT-Alltag – z. B. aus einem Rollout oder dem Support.',
          },
        ],
      },
    ],
  },
  cards: [
    {
      id: 'k1',
      front: 'Was bedeutet **Qualität** nach DIN EN ISO 9000?',
      back: 'Der Grad, in dem ein Produkt oder eine Dienstleistung die Anforderungen erfüllt – nicht „Luxus“ oder „teuer“.',
    },
    {
      id: 'k2',
      front: 'Unterschied zwischen **Qualitätssicherung** und **Qualitätsmanagement**?',
      back: 'QS: Maßnahmen wie Tests und Reviews, die die Erfüllung der Anforderungen sichern. QM: Ziele, Prozesse und Verbesserung im ganzen Unternehmen steuern. QS ist Teil des QM.',
    },
    {
      id: 'k3',
      front: 'Was ist **ISO 9001**?',
      back: 'Die internationale Norm mit Anforderungen an ein Qualitätsmanagementsystem. Unternehmen können sich danach zertifizieren lassen.',
    },
    {
      id: 'k4',
      front: 'Was bestätigt ein **ISO-9001-Zertifikat**?',
      back: 'Dass das Unternehmen ein funktionierendes QM-System betreibt – nicht, dass jedes Produkt fehlerfrei ist.',
    },
    {
      id: 'k5',
      front: 'Wofür steht **PDCA**?',
      back: 'Plan, Do, Check, Act – planen, umsetzen, überprüfen, handeln. Ein Kreislauf zur ständigen Verbesserung nach W. Edwards Deming.',
    },
    {
      id: 'k6',
      front: 'Was passiert in der **Check**-Phase?',
      back: 'Die Ergebnisse werden gemessen und mit dem geplanten Ziel verglichen.',
    },
    {
      id: 'k7',
      front: 'Was passiert in der **Act**-Phase?',
      back: 'Bei Erfolg wird die Lösung zum Standard, sonst wird nachgesteuert. Danach beginnt ein neuer Durchlauf.',
    },
    {
      id: 'k8',
      front: 'Warum läuft die **Do**-Phase oft als Pilot?',
      back: 'Die Maßnahme wird erst im Kleinen erprobt. So bleiben Fehler begrenzt und günstig.',
    },
    {
      id: 'k9',
      front: 'Was ist der **KVP**?',
      back: 'Kontinuierlicher Verbesserungsprozess: ständige Verbesserung in kleinen Schritten unter Beteiligung aller Mitarbeitenden (japanisches Vorbild: Kaizen).',
    },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'reihenfolge',
        prompt: 'Bringe die Tätigkeiten in die Reihenfolge des PDCA-Zyklus.',
        items: [
          'Ist-Zustand analysieren und ein messbares Ziel festlegen',
          'Maßnahme in einem Pilotbereich umsetzen',
          'Ergebnisse messen und mit dem Ziel vergleichen',
          'Erfolgreiche Lösung als Standard für alle einführen',
        ],
        explanation: 'Plan (Ziel festlegen) → Do (Pilot) → Check (messen und vergleichen) → Act (Standard einführen).',
      },
      {
        id: 'q2',
        type: 'zuordnung',
        prompt: 'Ordne jedem Begriff die passende Beschreibung zu.',
        pairs: [
          { left: 'Qualität', right: 'Grad der Erfüllung von Anforderungen' },
          { left: 'Qualitätssicherung', right: 'Maßnahmen wie Tests, Reviews und Abnahmen' },
          { left: 'ISO 9001', right: 'Norm für Qualitätsmanagementsysteme' },
          { left: 'KVP', right: 'Ständige Verbesserung in kleinen Schritten' },
        ],
        explanation:
          'Qualität ist die Erfüllung von Anforderungen. QS sichert sie mit Prüfungen ab, ISO 9001 beschreibt das QM-System, der KVP sorgt für stetige Verbesserung.',
      },
      {
        id: 'q3',
        type: 'single',
        prompt: 'Was bestätigt ein ISO-9001-Zertifikat?',
        options: [
          'Alle Produkte des Unternehmens sind fehlerfrei.',
          'Das Unternehmen betreibt ein normgerechtes Qualitätsmanagementsystem.',
          'Die IT des Unternehmens ist vor Angriffen geschützt.',
          'Das Unternehmen hält die DSGVO ein.',
        ],
        answer: 1,
        explanation:
          'ISO 9001 bewertet das QM-System, also Prozesse und Abläufe – nicht jedes einzelne Produkt. Für IT-Sicherheit gibt es eigene Normen, z. B. ISO/IEC 27001.',
      },
      {
        id: 'q4',
        type: 'wahr-falsch',
        prompt: 'Ein Produkt hat dann hohe Qualität, wenn es möglichst teuer und luxuriös ausgestattet ist.',
        answer: false,
        explanation:
          'Qualität bedeutet, dass die Anforderungen erfüllt werden. Ein günstiger Rechner, der genau passt, kann höhere Qualität haben als ein teures Gerät, das die Anforderungen verfehlt.',
      },
      {
        id: 'q5',
        type: 'multi',
        prompt: 'Welche Aussagen zum KVP stimmen? Wähle alle passenden aus.',
        options: [
          'Verbesserung erfolgt in vielen kleinen Schritten.',
          'Der KVP endet, sobald das Unternehmen zertifiziert ist.',
          'Alle Mitarbeitenden können Verbesserungen anstoßen.',
          'Verbesserungen setzen ausschließlich externe Beraterinnen und Berater um.',
          'Der PDCA-Zyklus ist eine Methode für den KVP.',
        ],
        answer: [0, 2, 4],
        explanation:
          'Der KVP ist eine Daueraufgabe aller Beschäftigten – er endet nie. PDCA liefert dafür den Ablauf.',
      },
      {
        id: 'q6',
        type: 'zahl',
        prompt:
          'Check-Phase: Vor der Maßnahme gab es 40 Druckertickets pro Monat, danach 26. Um wie viel Prozent sind die Tickets gesunken?',
        answer: 35,
        unit: '%',
        explanation:
          '(40 − 26) ÷ 40 = 14 ÷ 40 = 0,35 → 35 %. Lag das Ziel z. B. bei 30 %, ist es erreicht – in der Act-Phase wird die Lösung zum Standard.',
      },
      {
        id: 'q7',
        type: 'freitext',
        prompt: 'Beschreibe den PDCA-Zyklus an einem Beispiel aus der IT, z. B. der Einführung neuer Arbeitsplätze.',
        modelAnswer:
          '**Plan:** Problem analysieren (z. B. viele Druckertickets nach dem Rollout), Ziel festlegen (50 % weniger), Maßnahme planen (Drucker per Gruppenrichtlinie verteilen).\n**Do:** Maßnahme in einer Pilotabteilung umsetzen.\n**Check:** Ticketzahlen vorher und nachher vergleichen.\n**Act:** Bei Erfolg als Standard für alle übernehmen, sonst nachsteuern – dann beginnt ein neuer Durchlauf.',
        keywords: ['Plan', 'Do', 'Check', 'Act'],
        explanation:
          'Jede Phase braucht eine konkrete Tätigkeit. Wichtig ist der Kreislauf: Nach Act beginnt ein neuer Durchlauf.',
      },
    ],
  },
};
