import type { Part } from '../types';
import { geplant } from '../helpers';
import { schutzziele } from './schutzziele';
import { dsgvo } from './dsgvo';
import { tom } from './tom';
import { backup } from './backup';
import { qmPdca } from './qm-pdca';

// PLATZHALTER-GERÜST: Struktur und Inhalte werden durch die eigenen Materialien ersetzt.
export const teil3: Part = {
  id: 'teil-3',
  number: 3,
  title: 'Sicherheit, Datenschutz & Qualität',
  motto: 'Absichern & übergeben',
  summary: 'Systeme absichern, Daten schützen und sichern, Qualität prüfen und sauber übergeben.',
  color: 'p3',
  icon: 'shield-check',
  status: 'platzhalter',
  topics: [
    {
      id: 'it-sicherheit',
      title: 'IT-Sicherheit',
      summary: 'Schutzziele, typische Angriffe und passende Gegenmaßnahmen.',
      icon: 'shield',
      subtopics: [
        schutzziele,
        geplant(
          'bedrohungen',
          'Bedrohungen & Schutzmaßnahmen',
          'Malware, Phishing und Social Engineering erkennen und abwehren.',
          { relevance: 'hoch' },
        ),
        geplant(
          'verschluesselung',
          'Verschlüsselung & Authentifizierung',
          'Symmetrisch, asymmetrisch, hybrid – plus Passwörter und Mehr-Faktor-Anmeldung.',
          { relevance: 'hoch' },
        ),
        geplant(
          'schutzbedarf',
          'Schutzbedarfsfeststellung (BSI)',
          'Schutzbedarfskategorien und Maximumprinzip nach IT-Grundschutz.',
          { relevance: 'mittel' },
        ),
      ],
    },
    {
      id: 'datenschutz',
      title: 'Datenschutz',
      summary: 'Personenbezogene Daten rechtssicher verarbeiten.',
      icon: 'file-lock',
      subtopics: [dsgvo, tom],
    },
    {
      id: 'datensicherung',
      title: 'Datensicherung & Verfügbarkeit',
      summary: 'Daten sichern, Ausfälle abfedern und Verfügbarkeit berechnen.',
      icon: 'database-backup',
      subtopics: [
        backup,
        geplant('raid', 'RAID-Systeme', 'RAID 0, 1, 5, 6 und 10: Funktion, Ausfallsicherheit und Nettokapazität.', {
          relevance: 'hoch',
          estimate: { quiz: 12 },
        }),
        geplant('usv-verfuegbarkeit', 'USV & Verfügbarkeit', 'USV-Typen auswählen und Verfügbarkeit in Prozent berechnen.', {
          relevance: 'mittel',
        }),
      ],
    },
    {
      id: 'qualitaet',
      title: 'Qualität & Übergabe',
      summary: 'Qualität sichern, testen und den Arbeitsplatz professionell übergeben.',
      icon: 'badge-check',
      subtopics: [
        qmPdca,
        geplant('testverfahren', 'Testverfahren', 'Black-Box, White-Box und Teststufen vom Modultest bis zur Abnahme.', {
          relevance: 'hoch',
        }),
        geplant(
          'uebergabe',
          'Einweisung, Dokumentation & Abnahme',
          'Nutzer einweisen, Dokumentation erstellen und die Abnahme protokollieren.',
          { relevance: 'mittel' },
        ),
      ],
    },
  ],
};
