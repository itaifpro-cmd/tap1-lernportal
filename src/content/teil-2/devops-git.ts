// ENTWURF – nach dem Fachbuch LF 6–9 (Kap. 2.4.2) in eigenen Worten erstellt, fachlich noch ungeprüft.
import type { Subtopic } from '../types';
import { buchLink } from '../buch';

export const devopsGit: Subtopic = {
  id: 'devops-git',
  title: 'DevOps, CI/CD & Git',
  summary:
    'Was DevOps will, die Phasen der DevOps-Schleife, CI und CD sowie die wichtigsten Git-Befehle und ein einfacher Branch-Workflow.',
  status: 'entwurf',
  relevance: 'mittel',
  goals: [
    'Du kannst Ziele und Grundsätze von DevOps (CALMS) erklären.',
    'Du kannst die Phasen der DevOps-Schleife in die richtige Reihenfolge bringen.',
    'Du kannst Continuous Integration und Continuous Delivery unterscheiden.',
    'Du kannst die wichtigsten Git-Befehle ihrer Aufgabe zuordnen.',
  ],
  sources: ['Fachbuch IT-Berufe LF 6–9, Kap. 2.4.2 DevOps und Git (S. 128–133)'],
  media: [buchLink(128, 'Buch: DevOps & Git (S. 128–133)')],
  lesson: {
    slides: [
      {
        kicker: 'Idee',
        title: 'Entwicklung und Betrieb an einem Tisch',
        blocks: [
          {
            type: 'text',
            text: '**DevOps** verbindet **Dev**elopment (Entwicklung) und **Op**eration**s** (Betrieb). Früher arbeiteten beide getrennt: Die Entwicklung wollte schnell neue Funktionen liefern, der Betrieb wollte Stabilität. DevOps löst diesen Konflikt durch Zusammenarbeit und Automatisierung.',
          },
          {
            type: 'liste',
            style: 'haken',
            items: ['Häufiger lauffähige Versionen liefern', 'Weniger Fehler in neuen Versionen', 'Fehler schneller beheben', 'Schneller am Markt sein'],
          },
          {
            type: 'eselsbruecke',
            phrase: 'CALMS – die fünf Säulen von DevOps',
            parts: [
              { key: 'C', word: 'Culture', meaning: 'Zusammenarbeit statt Schuldzuweisung' },
              { key: 'A', word: 'Automation', meaning: 'Bauen, Testen, Ausliefern automatisieren' },
              { key: 'L', word: 'Lean', meaning: 'Verschwendung vermeiden, kleine Schritte' },
              { key: 'M', word: 'Measurement', meaning: 'Messen: Fehler, Ausfallzeiten, Durchlaufzeit' },
              { key: 'S', word: 'Sharing', meaning: 'Wissen und Verantwortung teilen' },
            ],
          },
        ],
      },
      {
        kicker: 'Ablauf',
        title: 'Die DevOps-Schleife',
        blocks: [
          {
            type: 'tabelle',
            head: ['Phase', 'Was passiert?', 'Beispiel-Werkzeug'],
            rows: [
              ['Plan', 'Aufgaben planen und priorisieren', 'Jira, Taskboard'],
              ['Code', 'Programmieren, Versionen verwalten', 'Git'],
              ['Build', 'Programm bauen und verpacken', 'Docker, Build-Server'],
              ['Test', 'Automatisch testen', 'Unit-Tests'],
              ['Release', 'Version freigeben', 'Tag in Git'],
              ['Deploy', 'Ausrollen, erst in eine Testumgebung (Staging)', 'Pipeline'],
              ['Operate', 'Betreiben', 'Server, Cloud'],
              ['Monitor', 'Überwachen, Rückmeldung sammeln', 'Monitoring, Logs'],
            ],
          },
          {
            type: 'merke',
            text: 'Die Phasen bilden eine **Endlosschleife** (oft als liegende Acht gezeichnet). Was beim Monitoring auffällt, fließt in die nächste Planung.',
          },
          {
            type: 'vergleich',
            left: { title: 'Continuous Integration (CI)', points: ['Jede Änderung wird sofort zusammengeführt, gebaut und getestet', 'Schnelle Rückmeldung bei Fehlern'] },
            right: { title: 'Continuous Delivery (CD)', points: ['Jede getestete Version landet automatisch in der Staging-Umgebung', 'Ein Mensch entscheidet, wann sie live geht'] },
          },
        ],
      },
      {
        kicker: 'Werkzeug',
        title: 'Git: Versionen verwalten',
        blocks: [
          {
            type: 'text',
            text: '**Git** ist ein **verteiltes** Versionsverwaltungssystem (2005 von Linus Torvalds entwickelt, Open Source). Jede Kopie enthält die komplette Versionsgeschichte.',
          },
          {
            type: 'tabelle',
            head: ['Befehl', 'Wirkung'],
            rows: [
              ['git init', 'Neues Repository im aktuellen Ordner anlegen'],
              ['git clone <url>', 'Entferntes Repository kopieren'],
              ['git status', 'Zeigt geänderte und vorgemerkte Dateien'],
              ['git add <datei>', 'Änderung für den nächsten Commit vormerken (Staging)'],
              ['git commit -m "…"', 'Vorgemerkte Änderungen als Version speichern'],
              ['git log', 'Versionsgeschichte anzeigen'],
              ['git push / git pull', 'Commits hochladen / herunterladen und einarbeiten'],
              ['git branch / git checkout', 'Zweig anlegen / zu einem Zweig wechseln'],
              ['git merge <zweig>', 'Zweig in den aktuellen Zweig zusammenführen'],
              ['git tag v1.0', 'Version markieren, z. B. ein Release'],
            ],
          },
          {
            type: 'vergleich',
            left: { title: 'git reset --soft HEAD~1', points: ['Nimmt den letzten Commit zurück', 'Die Änderungen bleiben erhalten und vorgemerkt'] },
            right: { title: 'git reset --hard HEAD~1', points: ['Nimmt den letzten Commit zurück', 'Die Änderungen sind weg – Vorsicht!'] },
          },
        ],
      },
      {
        kicker: 'Workflow',
        title: 'Mit Branches arbeiten',
        blocks: [
          {
            type: 'schritte',
            steps: [
              { title: 'Branch anlegen', text: 'Für ein neues Feature einen eigenen Zweig erstellen.', result: 'git checkout -b feature/co2-alarm' },
              { title: 'Arbeiten und committen', text: 'Kleine, sinnvolle Commits machen.', result: 'git add · git commit' },
              { title: 'Zusammenführen', text: 'Nach dem Test zurück in den Hauptzweig mergen.', result: 'git checkout main · git merge feature/co2-alarm' },
              { title: 'Release markieren', text: 'Version taggen und ausliefern.', result: 'git tag v1.1 · git push' },
            ],
          },
          {
            type: 'hinweis',
            tone: 'tipp',
            text: 'Für dringende Fehler im laufenden Betrieb nutzt man einen **Hotfix-Branch**, der direkt vom veröffentlichten Stand abzweigt.',
          },
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'single',
              prompt: 'Welcher Befehl merkt eine geänderte Datei für den nächsten Commit vor?',
              options: ['git commit', 'git add', 'git push', 'git log'],
              answer: 1,
            },
          },
        ],
      },
    ],
  },
  cards: [
    { id: 'k1', front: 'DevOps', back: 'Development + Operations: Entwicklung und Betrieb arbeiten zusammen und automatisieren Bauen, Testen und Ausliefern.' },
    { id: 'k2', front: 'CALMS', back: 'Culture, Automation, Lean, Measurement, Sharing.' },
    { id: 'k3', front: 'Phasen der DevOps-Schleife', back: 'Plan → Code → Build → Test → Release → Deploy → Operate → Monitor → wieder Plan.' },
    { id: 'k4', front: 'Continuous Integration', back: 'Änderungen werden laufend zusammengeführt, automatisch gebaut und getestet.' },
    { id: 'k5', front: 'Continuous Delivery', back: 'Getestete Versionen gehen automatisch in die Staging-Umgebung, der Schritt in die Produktion wird freigegeben.' },
    { id: 'k6', front: 'Staging-Umgebung', back: 'Testumgebung, die der Produktion möglichst gleicht.' },
    { id: 'k7', front: 'git add vs. git commit', back: 'add merkt Änderungen vor (Staging), commit speichert sie als Version.' },
    { id: 'k8', front: 'git reset --soft HEAD~1', back: 'Letzten Commit zurücknehmen, Änderungen bleiben vorgemerkt.' },
    { id: 'k9', front: 'git merge', back: 'Führt einen anderen Branch in den aktuellen Branch zusammen.' },
    { id: 'k10', front: 'Verteilte Versionsverwaltung', back: 'Jede Kopie (Clone) enthält die ganze Versionsgeschichte, man kann auch offline committen.' },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'reihenfolge',
        prompt: 'Bringe die DevOps-Phasen in die richtige Reihenfolge.',
        items: ['Plan', 'Code', 'Build', 'Test', 'Release', 'Deploy', 'Operate', 'Monitor'],
      },
      {
        id: 'q2',
        type: 'zuordnung',
        prompt: 'Ordne den Git-Befehl seiner Wirkung zu.',
        pairs: [
          { left: 'git clone', right: 'Entferntes Repository kopieren' },
          { left: 'git add', right: 'Änderung vormerken' },
          { left: 'git commit', right: 'Version speichern' },
          { left: 'git push', right: 'Commits hochladen' },
        ],
      },
      {
        id: 'q3',
        type: 'single',
        prompt: 'Was unterscheidet Continuous Delivery von Continuous Deployment?',
        options: [
          'Bei Delivery entscheidet ein Mensch über den Schritt in die Produktion',
          'Delivery testet nicht automatisch',
          'Deployment nutzt keine Pipeline',
          'Es gibt keinen Unterschied',
        ],
        answer: 0,
        explanation: 'Bei Continuous Deployment geht jede erfolgreich getestete Version ohne manuelle Freigabe live.',
      },
      {
        id: 'q4',
        type: 'wahr-falsch',
        prompt: 'Nach git reset --hard HEAD~1 sind die Änderungen des letzten Commits verworfen.',
        answer: true,
      },
      {
        id: 'q5',
        type: 'multi',
        prompt: 'Welche Ziele verfolgt DevOps?',
        options: ['Häufiger ausliefern', 'Weniger Fehler in neuen Versionen', 'Entwicklung und Betrieb strikt trennen', 'Fehler schneller beheben'],
        answer: [0, 1, 3],
      },
      {
        id: 'q6',
        type: 'freitext',
        prompt: 'Erläutern Sie den typischen Konflikt zwischen Entwicklung und Betrieb, den DevOps auflösen will.',
        modelAnswer:
          'Die Entwicklung will möglichst schnell neue Funktionen liefern, der Betrieb will ein stabiles System ohne Ausfälle. DevOps bringt beide Seiten zusammen und automatisiert Tests und Auslieferung, damit Änderungen schnell und trotzdem sicher live gehen.',
        keywords: ['Funktionen', 'Stabilität', 'Automatisierung'],
      },
    ],
  },
};
