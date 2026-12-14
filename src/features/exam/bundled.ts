/**
 * Lokal mitgelieferte Prüfungen (nur Dev-Modus und privater Artefakt-Build)
 * ======================================================================
 * Echte IHK-Prüfungen liegen NIE im Repo. Wer eigene Exemplare hat, wandelt sie lokal in Seitenbilder um
 * (`python -X utf8 scripts/pruefungen-seiten.py`, Ordner `quellen/pruefungen/`, per .gitignore ausgeschlossen).
 * Der Vite-Plugin `pruefungenLokal` in vite.config.ts liefert den Ordner im Dev-Modus unter
 * `/pruefungen-lokal/` aus und legt ihn nur beim Build `npm run build:artifact:privat` mit ins Artefakt.
 * Im normalen Build (Firebase) ist nichts davon enthalten und es wird auch nichts abgefragt.
 */
import { IS_ARTIFACT } from '@/lib/env';
import type { ArchiveFile, ExamKind, Season } from './archive';

export const BUNDLED_BASE = `${import.meta.env.BASE_URL}pruefungen-lokal/`;

export type TeilArt = 'text' | 'tabelle' | 'rechnung' | 'zeichnung' | 'auswahl' | 'code';

export interface ExamTeil {
  /** z. B. "a", "ba" */
  id: string;
  punkte: number;
  /** Seite (1-basiert) in den Aufgaben, auf der die Teilaufgabe beginnt */
  seite?: number;
  /** Seite in der Lösung */
  loesungSeite?: number;
  art?: TeilArt;
}

export interface ExamAufgabe {
  nr: number;
  thema?: string;
  punkte: number;
  seiten: number[];
  loesungSeiten?: number[];
  teile: ExamTeil[];
}

export interface ExamStructure {
  group?: string;
  aufgaben: ExamAufgabe[];
}

interface ManifestEntry {
  id: string;
  group: string;
  year: number;
  season: Season;
  kind: Extract<ExamKind, 'aufgaben' | 'loesung'>;
  title: string;
  pages: number;
  file: string;
}

export const bundledEnabled = import.meta.env.DEV || IS_ARTIFACT;

async function fetchJson<T>(url: string): Promise<T | undefined> {
  try {
    const r = await fetch(url, { cache: 'no-cache' });
    if (!r.ok) return undefined;
    // Vite und manche Hosts antworten auf unbekannte Pfade mit index.html – das ist dann kein JSON.
    return JSON.parse(await r.text()) as T;
  } catch {
    return undefined;
  }
}

export function pageUrls(id: string, count: number) {
  return Array.from({ length: count }, (_, i) => `${BUNDLED_BASE}${id}/${String(i + 1).padStart(2, '0')}.webp`);
}

export async function loadBundledExams(): Promise<ArchiveFile[]> {
  if (!bundledEnabled) return [];
  const m = await fetchJson<{ version: number; files: ManifestEntry[] }>(`${BUNDLED_BASE}manifest.json`);
  if (!m || !Array.isArray(m.files)) return [];
  return m.files
    .filter((e) => e && typeof e.id === 'string' && e.pages > 0)
    .map((e) => ({
      id: `lokal:${e.id}`,
      name: e.file,
      path: e.file,
      size: 0,
      lastModified: 0,
      type: 'image/webp',
      meta: {
        year: e.year,
        season: e.season,
        kind: e.kind,
        exam: 'AP1' as const,
        title: e.title,
        groupKey: `AP1|${e.year}|${e.season}`,
      },
      source: 'lokal' as const,
      bundled: { group: e.group, pages: pageUrls(e.id, e.pages) },
      getFile: () => Promise.reject(new Error('Seitenbilder, kein Einzeldokument')),
    }));
}

const structureCache = new Map<string, Promise<ExamStructure | undefined>>();

/** Aufgaben-Struktur (von Hand oder per Skript erfasst) – nur für mitgelieferte Prüfungen */
export function loadStructure(group: string) {
  let p = structureCache.get(group);
  if (!p) {
    p = fetchJson<ExamStructure>(`${BUNDLED_BASE}${group}.struktur.json`).then((s) =>
      s && Array.isArray(s.aufgaben) && s.aufgaben.length > 0 ? s : undefined,
    );
    structureCache.set(group, p);
  }
  return p;
}

/** Ohne erfasste Struktur: 4 Aufgaben à 25 Punkte, jeweils als ein Block */
export function fallbackStructure(count = 4, points = 25): ExamStructure {
  return {
    aufgaben: Array.from({ length: count }, (_, i) => ({
      nr: i + 1,
      punkte: points,
      seiten: [],
      teile: [{ id: '', punkte: points }],
    })),
  };
}
