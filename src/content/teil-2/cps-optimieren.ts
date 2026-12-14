// ENTWURF – nach dem Fachbuch LF 6–9 (Kap. 2.6) in eigenen Worten und mit eigenen Zahlen erstellt, fachlich noch ungeprüft.
import type { Subtopic } from '../types';
import { buchLink } from '../buch';

export const cpsOptimieren: Subtopic = {
  id: 'cps-optimieren',
  title: 'CPS optimieren: OT-Sicherheit, FMEA & Verbesserungsvorschläge',
  summary:
    'Wie man vernetzte Anlagen absichert, mit der FMEA und der Risikoprioritätszahl Schwachstellen findet und Verbesserungen über das betriebliche Vorschlagswesen und einen Elevator Pitch voranbringt.',
  status: 'entwurf',
  relevance: 'hoch',
  goals: [
    'Du kannst erklären, warum OT-Sicherheit wichtiger wird, und Schutzmaßnahmen nennen.',
    'Du kannst die Schritte einer FMEA in die richtige Reihenfolge bringen.',
    'Du kannst die Risikoprioritätszahl (RPZ) berechnen und bewerten.',
    'Du kannst Maßnahmen nach der richtigen Priorität auswählen.',
    'Du kannst einen Verbesserungsvorschlag aufbauen und einen Elevator Pitch nach AIDA gliedern.',
  ],
  sources: ['Fachbuch IT-Berufe LF 6–9, Kap. 2.6 Optimieren (S. 142–151)'],
  media: [buchLink(143, 'Buch: OT-Sicherheit (S. 143)'), buchLink(144, 'Buch: FMEA (S. 144–148)'), buchLink(149, 'Buch: Verbesserungsvorschläge & Pitch (S. 149–151)')],
  lesson: {
    slides: [
      {
        kicker: 'Sicherheit',
        title: 'Wenn Hacker Maschinen steuern',
        blocks: [
          {
            type: 'text',
            text: 'Sobald Produktionsanlagen (OT) mit dem Büronetz und dem Internet verbunden sind, werden sie angreifbar. Anders als in der IT drohen hier **physische Schäden**: Maschinen laufen falsch, Menschen werden verletzt, bei Kraftwerken oder Wasserwerken (KRITIS) ist die Versorgung gefährdet.',
          },
          {
            type: 'tabelle',
            head: ['Bereich', 'Maßnahmen'],
            rows: [
              ['Überblick schaffen', 'Alle vernetzten Bereiche erfassen, Prozesse nach Kritikalität bewerten, Risiken je Prozess bestimmen, Systeme in Schutzkategorien einteilen'],
              ['Vereinfachen', 'Komplexität reduzieren, Systeme standardisieren, unnötige Dienste abschalten'],
              ['Netz trennen', 'OT-Netz mit Firewall und DMZ vom Büronetz abschotten'],
              ['Geräte und Rechte', 'Mobile Geräte zentral verwalten (MDM), privat und dienstlich trennen, rollenbasierte Rechte'],
              ['Menschen und Partner', 'Schulungen zu Updates, Verschlüsselung und Anmeldung; Sicherheitsdienstleister oder Frühwarnsystem einbinden, SLAs vereinbaren'],
            ],
          },
          {
            type: 'hinweis',
            tone: 'pruefung',
            text: 'In der OT hat **Verfügbarkeit** meist Vorrang. Ein Sicherheitsupdate, das die Anlage neu startet, muss geplant werden.',
          },
        ],
      },
      {
        kicker: 'Qualität',
        title: 'Die FMEA: Fehler finden, bevor sie passieren',
        blocks: [
          {
            type: 'definition',
            term: 'FMEA',
            text: 'Fehler-Möglichkeits- und Einfluss-Analyse (englisch Failure Mode and Effects Analysis): ein Werkzeug des Qualitätsmanagements. Man sucht systematisch mögliche Fehler eines Produkts oder Prozesses, bewertet ihr Risiko und plant Maßnahmen.',
          },
          {
            type: 'schritte',
            steps: [
              { title: 'Vorbereiten', text: 'Formblatt, Ziel und Umfang festlegen, Unterlagen sammeln (Pflichtenheft, Zeichnungen, Fehlerlisten, Normen).' },
              { title: 'Team bilden', text: 'Etwa 5 bis 8 Personen aus verschiedenen Bereichen.' },
              { title: 'Strukturanalyse', text: 'Das Produkt als Baum zerlegen, z. B. CO₂-Ampel → Gehäuse, Stromversorgung, Sensor, Mikrocontroller.' },
              { title: 'Funktionsanalyse', text: 'Für jedes Element festhalten, welche Funktion es erfüllt.' },
              { title: 'Fehleranalyse', text: 'Wie kann die Funktion versagen? Fällt aus, nur teilweise, außerhalb der Toleranz, nicht unter allen Bedingungen.' },
              { title: 'Risikobewertung', text: 'B, A und E bewerten und die RPZ berechnen.' },
              { title: 'Optimieren', text: 'Maßnahmen festlegen, mit Verantwortlichen und Termin, danach neu bewerten.' },
            ],
          },
        ],
      },
      {
        kicker: 'Rechnen',
        title: 'Die Risikoprioritätszahl',
        blocks: [
          {
            type: 'merke',
            text: '**RPZ = B × A × E**, jeder Faktor von 1 bis 10. Die RPZ liegt also zwischen 1 und 1 000.',
          },
          {
            type: 'tabelle',
            head: ['Faktor', 'Frage', '1 bedeutet', '10 bedeutet'],
            rows: [
              ['B – Bedeutung', 'Wie schlimm ist die Folge für die Kundschaft?', 'kaum spürbar', 'Gefahr für Menschen oder Gesetzesverstoß'],
              ['A – Auftreten', 'Wie wahrscheinlich tritt der Fehler auf?', 'nahezu unmöglich', 'sehr häufig'],
              ['E – Entdeckung', 'Wie wahrscheinlich wird der Fehler **vor** der Auslieferung entdeckt?', 'wird sicher entdeckt', 'kann nicht geprüft werden'],
            ],
          },
          {
            type: 'hinweis',
            tone: 'achtung',
            text: 'Vorsicht bei **E**: Hier ist eine **kleine** Zahl gut. Ein Fehler, den man leicht findet, bekommt E = 1.',
          },
          {
            type: 'beispiel',
            title: 'Rechenbeispiel CO₂-Ampel (eigene Zahlen)',
            text: 'Fehler: Lötstelle am Sensor bricht durch Vibration. B = 7 (Ampel zeigt falsche Werte, Raum wird nicht gelüftet), A = 5, E = 6 (fällt erst im Betrieb auf). RPZ = 7 × 5 × 6 = **210** → Handlungsbedarf. Maßnahme: Sensor mit Steckverbinder und Zugentlastung, automatischer Selbsttest beim Start. Neu: B = 7, A = 2, E = 2 → RPZ = **28**.',
          },
          {
            type: 'liste',
            items: [
              'Handeln, wenn die RPZ etwa **100 bis 150** überschreitet (die Grenze legt jedes Unternehmen selbst fest) …',
              '… oder wenn ein einzelner Faktor **8 oder höher** ist, auch bei kleiner RPZ.',
            ],
          },
          {
            type: 'schritte',
            steps: [
              { title: '1. Ursache beseitigen', text: 'Konstruktion ändern, damit der Fehler gar nicht entsteht oder harmloser wird.' },
              { title: '2. Auftreten senken', text: 'Zuverlässigere Bauteile, bessere Fertigung.' },
              { title: '3. Entdeckung verbessern', text: 'Zusätzliche Prüfungen – nur als letzte Wahl, weil sie den Fehler nicht verhindern.' },
            ],
          },
        ],
      },
      {
        kicker: 'Verbessern',
        title: 'Vorschlagswesen und Elevator Pitch',
        blocks: [
          {
            type: 'definition',
            term: 'Betriebliches Vorschlagswesen (BVW)',
            text: 'Mitarbeitende reichen Verbesserungsideen bei einer zentralen Stelle ein, namentlich oder anonym. Gute Vorschläge werden oft prämiert.',
          },
          {
            type: 'liste',
            style: 'nummern',
            items: ['Welches Problem gibt es heute?', 'Wie sieht die Lösung aus?', 'Was kostet sie und was bringt sie (Kosten-Nutzen)?'],
          },
          {
            type: 'eselsbruecke',
            phrase: 'AIDA – in einer Aufzugfahrt überzeugen',
            parts: [
              { key: 'A', word: 'Attention', meaning: 'Aufmerksamkeit wecken, z. B. mit einer überraschenden Zahl' },
              { key: 'I', word: 'Interest', meaning: 'Interesse halten: Was ist neu, was ist der Vorteil?' },
              { key: 'D', word: 'Desire', meaning: 'Wunsch wecken: Wie löst es das Problem des Gegenübers?' },
              { key: 'A', word: 'Action', meaning: 'Zum Handeln auffordern, z. B. Folgetermin vereinbaren' },
            ],
          },
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'zahl',
              prompt: 'Berechne die RPZ für B = 6, A = 4, E = 3.',
              answer: 72,
              explanation: '6 × 4 × 3 = 72',
            },
          },
        ],
      },
    ],
  },
  cards: [
    { id: 'k1', front: 'Warum ist OT-Sicherheit besonders kritisch?', back: 'Angriffe können physische Schäden verursachen, bis hin zu Gefahr für Menschen und Ausfall kritischer Infrastruktur (KRITIS).' },
    { id: 'k2', front: 'Drei Maßnahmen für OT-Sicherheit', back: 'z. B. OT-Netz per Firewall/DMZ abschotten, unnötige Dienste abschalten, rollenbasierte Rechte, Schulungen, MDM.' },
    { id: 'k3', front: 'FMEA – Bedeutung', back: 'Fehler-Möglichkeits- und Einfluss-Analyse (Failure Mode and Effects Analysis).' },
    { id: 'k4', front: 'Sieben Schritte der FMEA', back: 'Vorbereiten, Team bilden, Strukturanalyse, Funktionsanalyse, Fehleranalyse, Risikobewertung, Optimieren.' },
    { id: 'k5', front: 'RPZ-Formel', back: 'RPZ = Bedeutung × Auftreten × Entdeckung, Bereich 1 bis 1 000.' },
    { id: 'k6', front: 'E = 1 in der FMEA', back: 'Der Fehler wird sicher entdeckt (gut). E = 10: nicht prüfbar.' },
    { id: 'k7', front: 'Wann besteht laut FMEA Handlungsbedarf?', back: 'RPZ über etwa 100–150 oder ein einzelner Faktor ≥ 8.' },
    { id: 'k8', front: 'Reihenfolge der Maßnahmen', back: '1. Ursache beseitigen, 2. Auftreten senken, 3. Entdeckung verbessern.' },
    { id: 'k9', front: 'Was ist das BVW?', back: 'Betriebliches Vorschlagswesen: Ideen an zentrale Stelle, mit Problem, Lösung und Kosten-Nutzen.' },
    { id: 'k10', front: 'AIDA', back: 'Attention, Interest, Desire, Action – Aufbau eines Elevator Pitch.' },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'zahl',
        prompt: 'Ein Fehler hat B = 8, A = 3, E = 5. Wie hoch ist die RPZ?',
        answer: 120,
        explanation: '8 × 3 × 5 = 120',
      },
      {
        id: 'q2',
        type: 'single',
        prompt: 'Ein Fehler hat die RPZ 54 (B = 9, A = 3, E = 2). Was gilt?',
        options: ['Kein Handlungsbedarf, weil die RPZ klein ist', 'Handlungsbedarf, weil B ≥ 8 ist', 'Nur E muss verbessert werden', 'Die RPZ ist falsch berechnet'],
        answer: 1,
        explanation: 'Schon ein einzelner Faktor von 8 oder mehr verlangt Maßnahmen, hier die hohe Bedeutung.',
      },
      {
        id: 'q3',
        type: 'reihenfolge',
        prompt: 'Bringe die FMEA-Schritte in die richtige Reihenfolge.',
        items: ['Team bilden', 'Strukturanalyse', 'Funktionsanalyse', 'Fehleranalyse', 'Risikobewertung', 'Optimieren'],
      },
      {
        id: 'q4',
        type: 'wahr-falsch',
        prompt: 'Bei der Entdeckungswahrscheinlichkeit E ist ein hoher Wert gut.',
        answer: false,
        explanation: 'E = 1 heißt: Der Fehler wird sicher entdeckt. Hohe Werte sind schlecht.',
      },
      {
        id: 'q5',
        type: 'single',
        prompt: 'Welche Maßnahme hat in der FMEA die höchste Priorität?',
        options: ['Zusätzliche Endkontrolle', 'Die Fehlerursache konstruktiv beseitigen', 'Mehr Garantie anbieten', 'Das Formblatt erweitern'],
        answer: 1,
      },
      {
        id: 'q6',
        type: 'zuordnung',
        prompt: 'Ordne die AIDA-Stufe dem passenden Satz im Pitch zu.',
        pairs: [
          { left: 'Attention', right: '„Jeden Winter fehlen bei uns 40 Arbeitstage wegen Erkältungen.“' },
          { left: 'Interest', right: '„Unsere CO₂-Ampel zeigt, wann gelüftet werden muss.“' },
          { left: 'Desire', right: '„Ihre Teams bleiben gesünder und konzentrierter.“' },
          { left: 'Action', right: '„Lassen Sie uns nächste Woche einen Testraum ausstatten.“' },
        ],
      },
      {
        id: 'q7',
        type: 'freitext',
        prompt: 'Erläutern Sie, warum bei der Optimierung in der FMEA zusätzliche Prüfungen nur die letzte Wahl sind.',
        modelAnswer:
          'Eine zusätzliche Prüfung verhindert den Fehler nicht, sie findet ihn nur und kostet bei jedem Produkt Zeit und Geld. Besser ist, die Ursache zu beseitigen oder das Auftreten zu senken, dann entsteht der Fehler gar nicht erst.',
        keywords: ['Ursache', 'verhindert', 'Kosten'],
      },
    ],
  },
};
