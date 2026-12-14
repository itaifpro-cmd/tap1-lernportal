import type { Part } from '../types';
import { geplant } from '../helpers';
import { zahlensysteme } from './zahlensysteme';
import { speichereinheiten } from './speichereinheiten';
import { berechnungen } from './berechnungen';
import { osiModell } from './osi-modell';
import { ipv4Subnetting } from './ipv4-subnetting';
import { virtualisierungCloud } from './virtualisierung-cloud';
import { algorithmen } from './algorithmen';
import { oopUml } from './oop-uml';
import { datenbanken } from './datenbanken';
import { cpsGrundlagen } from './cps-grundlagen';
import { cpsAufbau } from './cps-aufbau';
import { iotFunk } from './iot-funk';
import { mqttOpcua } from './mqtt-opcua';
import { cpsAnalyse } from './cps-analyse';
import { cpsProjekt } from './cps-projekt';
import { devopsGit } from './devops-git';
import { cpsOptimieren } from './cps-optimieren';

// PLATZHALTER-GERÜST: Struktur und Inhalte werden durch die eigenen Materialien ersetzt.
export const teil2: Part = {
  id: 'teil-2',
  number: 2,
  title: 'IT-Systeme & Netzwerke',
  motto: 'Einrichten & vernetzen',
  summary: 'Hardware auswählen, Systeme einrichten, Netzwerke verstehen und Daten berechnen.',
  color: 'p2',
  icon: 'monitor',
  status: 'platzhalter',
  topics: [
    {
      id: 'hardware',
      title: 'Hardware & Arbeitsplatz',
      summary: 'Komponenten, Schnittstellen und ein gesunder, sparsamer Arbeitsplatz.',
      icon: 'cpu',
      subtopics: [
        geplant('pc-komponenten', 'PC-Komponenten', 'CPU, RAM, Mainboard und Massenspeicher – was steckt drin und worauf kommt es an?', {
          relevance: 'hoch',
        }),
        geplant(
          'schnittstellen-monitore',
          'Schnittstellen & Bildschirme',
          'USB, Thunderbolt, HDMI, DisplayPort – und wie Auflösung und Pixeldichte zusammenhängen.',
          { relevance: 'hoch' },
        ),
        geplant(
          'ergonomie-energie',
          'Ergonomie & Energieeffizienz',
          'Arbeitsplatz nach Arbeitsstättenverordnung gestalten und Stromkosten berechnen.',
          { relevance: 'mittel', estimate: { quiz: 10 } },
        ),
      ],
    },
    {
      id: 'zahlen-einheiten',
      title: 'Zahlensysteme & Einheiten',
      summary: 'Binär und hexadezimal rechnen, Speichergrößen umrechnen, Datenmengen berechnen.',
      icon: 'binary',
      subtopics: [zahlensysteme, speichereinheiten, berechnungen],
    },
    {
      id: 'netzwerke',
      title: 'Netzwerke',
      summary: 'Schichtenmodelle, IP-Adressen und die wichtigsten Netzwerkdienste.',
      icon: 'network',
      subtopics: [
        osiModell,
        ipv4Subnetting,
        geplant('ipv6', 'IPv6-Grundlagen', 'Aufbau, Kurzschreibweise und Adresstypen von IPv6.', { relevance: 'hoch' }),
        geplant('netzwerkdienste', 'DHCP, DNS & Ports', 'Wer vergibt Adressen, wer löst Namen auf – und welche Ports gehören wozu?', {
          relevance: 'mittel',
        }),
      ],
    },
    {
      id: 'software-betrieb',
      title: 'Betriebssysteme, Software & Cloud',
      summary: 'Systeme installieren, Rechte vergeben, virtualisieren und Lizenzen verstehen.',
      icon: 'app-window',
      subtopics: [
        geplant(
          'betriebssysteme',
          'Betriebssysteme & Dateisysteme',
          'Aufgaben eines Betriebssystems, NTFS, FAT32, exFAT und Zugriffsrechte.',
          { relevance: 'mittel' },
        ),
        virtualisierungCloud,
        geplant('lizenzen', 'Softwarelizenzen', 'Proprietär, Open Source, OEM und Volumenlizenzen im Überblick.', {
          relevance: 'mittel',
        }),
      ],
    },
    {
      id: 'programmierung',
      title: 'Programmierung & Daten',
      summary: 'Algorithmen darstellen und Daten strukturiert speichern.',
      icon: 'code',
      subtopics: [
        algorithmen,
        oopUml,
        datenbanken,
      ],
    },
    {
      id: 'cps',
      title: 'Cyber-physische Systeme & IoT',
      summary: 'Vernetzte Sensoren und Maschinen planen, programmieren, in Betrieb nehmen und optimieren (LF 7).',
      icon: 'cpu',
      subtopics: [cpsGrundlagen, cpsAufbau, iotFunk, mqttOpcua, cpsAnalyse, cpsProjekt, devopsGit, cpsOptimieren],
    },
  ],
};
