/**
 * Lokales Prüfungsarchiv
 * ======================
 * Alte Prüfungen bleiben auf dem Gerät der Lernenden. Es wird NICHTS hochgeladen.
 *
 * - Ordner verknüpfen (File System Access API, Chrome/Edge am Computer): Dateien werden direkt aus dem
 *   Ordner gelesen – es entstehen keine Kopien. Der Ordner-Zugriff (Handle) wird in IndexedDB gemerkt.
 * - Fallback (Firefox, Safari, Smartphone): einzelne Dateien öffnen – nur für diese Sitzung oder auf Wunsch
 *   als Kopie im Browser-Speicher (IndexedDB).
 */
import { create } from 'zustand';
import { del, get, set } from 'idb-keyval';
import { IS_ARTIFACT } from '@/lib/env';
import { loadBundledExams } from './bundled';

/* ---------- Dateinamen verstehen ---------- */

export type ExamKind = 'aufgaben' | 'loesung' | 'belegsatz' | 'unbekannt';
export type ExamType = 'AP1' | 'AP2' | 'unbekannt';
export type Season = 'Frühjahr' | 'Sommer' | 'Herbst' | 'Winter';

export interface ParsedName {
  year?: number;
  season?: Season;
  kind: ExamKind;
  exam: ExamType;
  /** Lesbarer Titel, z. B. "AP1 Frühjahr 2025" */
  title: string;
  /** Schlüssel für die Zuordnung Aufgaben ↔ Lösung */
  groupKey?: string;
}

const KIND_LABEL: Record<ExamKind, string> = {
  aufgaben: 'Aufgaben',
  loesung: 'Lösung',
  belegsatz: 'Belegsatz',
  unbekannt: 'Dokument',
};
export { KIND_LABEL };

export function parseExamFileName(fileName: string): ParsedName {
  const base = fileName.replace(/\.[a-z0-9]+$/i, '');
  const n = base.toLowerCase().replace(/[_]+/g, ' ');

  let season: Season | undefined;
  if (/fr(ü|ue|u)hjahr|fr(ü|ue|u)hling|\bfj(?![a-z])|spring/.test(n)) season = 'Frühjahr';
  else if (/herbst|\bhj(?![a-z])|autumn|\bfall\b/.test(n)) season = 'Herbst';
  else if (/sommer|summer/.test(n)) season = 'Sommer';
  else if (/winter/.test(n)) season = 'Winter';

  let year: number | undefined;
  const y4 = /(?:^|[^\d])((?:19|20)\d{2})(?:[^\d]|$)/.exec(n);
  if (y4) year = Number(y4[1]);
  else {
    // Kurzformen wie "FJ24", "Herbst 23", "H23"
    const y2 = /(?:fr(?:ü|ue|u)hjahr|fj|herbst|hj|h|s|w)[\s-]?(\d{2})(?:[^\d]|$)/.exec(n);
    if (y2) year = 2000 + Number(y2[1]);
    if (y2 && !season && /^h|hj/.test(y2[0].trim())) season = 'Herbst';
  }

  let kind: ExamKind = 'unbekannt';
  if (/l(ö|oe|o)sung|\blsg\b|musterl|solution|erwartungshorizont|korrektur/.test(n)) kind = 'loesung';
  else if (/beleg|anlage|material/.test(n)) kind = 'belegsatz';
  else if (/aufgabe|pr(ü|ue)fung|klausur|exam|\bt?ap\s?-?\s?[12]\b|teil\s?-?\s?[12]/.test(n)) kind = 'aufgaben';

  let exam: ExamType = 'unbekannt';
  if (/\bt?ap\s?-?\s?1\b|teil\s?-?\s?1\b|zwischenpr(ü|ue)fung|\bzp\b/.test(n)) exam = 'AP1';
  else if (/\bap\s?-?\s?2\b|teil\s?-?\s?2\b|\bga\s?-?\s?[12]\b|wiso|ganzheitlich/.test(n)) exam = 'AP2';

  const parts = [exam !== 'unbekannt' ? exam : null, season ?? null, year ? String(year) : null].filter(Boolean);
  const title = parts.length >= 2 ? parts.join(' ') : prettify(base);
  const groupKey = year ? `${exam}|${year}|${season ?? '-'}` : undefined;
  return { year, season, kind, exam, title, groupKey };
}

function prettify(base: string) {
  return base.replace(/[_]+/g, ' ').replace(/\s+-\s+/g, ' – ').replace(/\s{2,}/g, ' ').trim();
}

/* ---------- Dateien ---------- */

/** lokal = als Seitenbilder mitgeliefert (nur Dev-Modus und privates Artefakt, siehe bundled.ts) */
export type FileSource = 'ordner' | 'sitzung' | 'browser' | 'lokal';

export interface ArchiveFile {
  id: string;
  name: string;
  /** Pfad relativ zum verknüpften Ordner */
  path: string;
  size: number;
  lastModified: number;
  type: string;
  meta: ParsedName;
  source: FileSource;
  getFile: () => Promise<File>;
  /** Nur bei source „lokal“: Seitenbilder und Gruppe für die Aufgaben-Struktur */
  bundled?: { group: string; pages: string[] };
}

const ACCEPT = /\.(pdf|png|jpe?g|webp)$/i;

export function isSupportedFile(name: string) {
  return ACCEPT.test(name);
}

export function mimeFor(name: string) {
  const ext = name.split('.').pop()?.toLowerCase();
  if (ext === 'pdf') return 'application/pdf';
  if (ext === 'png') return 'image/png';
  if (ext === 'webp') return 'image/webp';
  return 'image/jpeg';
}

/** Sortierung: neueste Jahre zuerst, Frühjahr vor Herbst, Aufgaben vor Lösung */
export function sortFiles(files: ArchiveFile[]) {
  const seasonRank = { Frühjahr: 0, Sommer: 1, Herbst: 2, Winter: 3 } as const;
  const kindRank = { aufgaben: 0, belegsatz: 1, loesung: 2, unbekannt: 3 } as const;
  return [...files].sort(
    (a, b) =>
      (b.meta.year ?? 0) - (a.meta.year ?? 0) ||
      (a.meta.season ? seasonRank[a.meta.season] : 9) - (b.meta.season ? seasonRank[b.meta.season] : 9) ||
      kindRank[a.meta.kind] - kindRank[b.meta.kind] ||
      a.name.localeCompare(b.name, 'de'),
  );
}

/** Passende Lösung zu einer Aufgaben-Datei (gleiche Prüfung, gleiches Jahr, gleiche Saison) */
export function findSolution(files: ArchiveFile[], f: ArchiveFile) {
  if (!f.meta.groupKey || f.meta.kind === 'loesung') return undefined;
  return files.find((x) => x.meta.kind === 'loesung' && x.meta.groupKey === f.meta.groupKey);
}

/* ---------- File System Access API (minimal typisiert) ---------- */

type PermState = 'granted' | 'denied' | 'prompt';

interface FsFileHandle {
  kind: 'file';
  name: string;
  getFile(): Promise<File>;
}
interface FsDirHandle {
  kind: 'directory';
  name: string;
  values(): AsyncIterable<FsFileHandle | FsDirHandle>;
  queryPermission?(o: { mode: 'read' }): Promise<PermState>;
  requestPermission?(o: { mode: 'read' }): Promise<PermState>;
}

type PickerWindow = Window & {
  showDirectoryPicker?: (o?: { id?: string; mode?: 'read' | 'readwrite' }) => Promise<FsDirHandle>;
};

export function supportsFolderLink(): boolean {
  if (IS_ARTIFACT) return false; // im abgeschotteten Rahmen verweigert der Browser den Ordner-Dialog
  return typeof window !== 'undefined' && typeof (window as PickerWindow).showDirectoryPicker === 'function';
}

const DIR_KEY = 'archive:dir';
const STORED_KEY = 'archive:stored';

interface StoredFile {
  id: string;
  name: string;
  size: number;
  lastModified: number;
  type: string;
  blob: Blob;
}

async function scanDir(dir: FsDirHandle, prefix = '', depth = 0, out: ArchiveFile[] = []): Promise<ArchiveFile[]> {
  for await (const h of dir.values()) {
    if (h.kind === 'directory') {
      if (depth < 3 && !h.name.startsWith('.')) await scanDir(h, `${prefix}${h.name}/`, depth + 1, out);
      continue;
    }
    if (!isSupportedFile(h.name)) continue;
    const file = await h.getFile();
    const path = `${prefix}${h.name}`;
    out.push({
      id: `ordner:${path}`,
      name: h.name,
      path,
      size: file.size,
      lastModified: file.lastModified,
      type: file.type || mimeFor(h.name),
      meta: parseExamFileName(h.name),
      source: 'ordner',
      getFile: () => h.getFile(),
    });
  }
  return out;
}

/* ---------- Store ---------- */

type Status = 'idle' | 'loading' | 'ready' | 'needs-permission' | 'error';

interface ArchiveState {
  status: Status;
  folderName?: string;
  files: ArchiveFile[];
  error?: string;
  initialized: boolean;
  init: () => Promise<void>;
  linkFolder: () => Promise<void>;
  regrant: () => Promise<void>;
  rescan: () => Promise<void>;
  unlink: () => Promise<void>;
  addFiles: (list: FileList | File[], keep: boolean) => Promise<void>;
  removeFile: (id: string) => Promise<void>;
}

let dirHandle: FsDirHandle | null = null;

async function loadStored(): Promise<ArchiveFile[]> {
  const stored = ((await get(STORED_KEY)) as StoredFile[] | undefined) ?? [];
  return stored.map((s) => ({
    id: s.id,
    name: s.name,
    path: s.name,
    size: s.size,
    lastModified: s.lastModified,
    type: s.type,
    meta: parseExamFileName(s.name),
    source: 'browser' as const,
    getFile: async () => new File([s.blob], s.name, { type: s.type, lastModified: s.lastModified }),
  }));
}

export const useArchive = create<ArchiveState>()((setState, getState) => {
  const merge = (folderFiles: ArchiveFile[], others: ArchiveFile[]) => sortFiles([...folderFiles, ...others]);

  const refresh = async () => {
    const others = getState().files.filter((f) => f.source !== 'ordner');
    if (!dirHandle) {
      setState({ files: merge([], others), status: 'ready' });
      return;
    }
    setState({ status: 'loading' });
    try {
      const folderFiles = await scanDir(dirHandle);
      setState({ files: merge(folderFiles, others), status: 'ready', folderName: dirHandle.name, error: undefined });
    } catch (e) {
      setState({ status: 'error', error: e instanceof Error ? e.message : String(e) });
    }
  };

  return {
    status: 'idle',
    files: [],
    initialized: false,

    init: async () => {
      if (getState().initialized) return;
      setState({ initialized: true, status: 'loading' });
      try {
        const [stored, bundled] = await Promise.all([loadStored(), loadBundledExams()]);
        setState({ files: sortFiles([...bundled, ...stored]) });
        const saved = (await get(DIR_KEY)) as FsDirHandle | undefined;
        if (!saved) {
          setState({ status: 'ready' });
          return;
        }
        dirHandle = saved;
        setState({ folderName: saved.name });
        const perm = (await saved.queryPermission?.({ mode: 'read' })) ?? 'granted';
        if (perm === 'granted') await refresh();
        else setState({ status: 'needs-permission' });
      } catch (e) {
        setState({ status: 'error', error: e instanceof Error ? e.message : String(e) });
      }
    },

    linkFolder: async () => {
      const picker = (window as PickerWindow).showDirectoryPicker;
      if (!picker) return;
      try {
        const handle = await picker({ id: 'ap1-pruefungen', mode: 'read' });
        dirHandle = handle;
        await set(DIR_KEY, handle);
        setState({ folderName: handle.name });
        await refresh();
      } catch (e) {
        // Abbruch im Dialog ist kein Fehler
        if (e instanceof DOMException && e.name === 'AbortError') return;
        setState({ status: 'error', error: e instanceof Error ? e.message : String(e) });
      }
    },

    regrant: async () => {
      if (!dirHandle) return;
      const perm = (await dirHandle.requestPermission?.({ mode: 'read' })) ?? 'granted';
      if (perm === 'granted') await refresh();
      else setState({ status: 'needs-permission' });
    },

    rescan: refresh,

    unlink: async () => {
      dirHandle = null;
      await del(DIR_KEY);
      setState({
        folderName: undefined,
        files: getState().files.filter((f) => f.source !== 'ordner'),
        status: 'ready',
      });
    },

    addFiles: async (list, keep) => {
      const files = Array.from(list).filter((f) => isSupportedFile(f.name));
      if (files.length === 0) return;
      const added: ArchiveFile[] = files.map((file) => {
        const id = `${keep ? 'browser' : 'sitzung'}:${file.name}:${file.size}:${file.lastModified}`;
        return {
          id,
          name: file.name,
          path: file.name,
          size: file.size,
          lastModified: file.lastModified,
          type: file.type || mimeFor(file.name),
          meta: parseExamFileName(file.name),
          source: keep ? 'browser' : 'sitzung',
          getFile: async () => file,
        };
      });
      if (keep) {
        const stored = ((await get(STORED_KEY)) as StoredFile[] | undefined) ?? [];
        const next = [...stored];
        for (const [i, file] of files.entries()) {
          if (!next.some((s) => s.id === added[i].id))
            next.push({
              id: added[i].id,
              name: file.name,
              size: file.size,
              lastModified: file.lastModified,
              type: added[i].type,
              blob: file,
            });
        }
        await set(STORED_KEY, next);
      }
      const existing = getState().files.filter((f) => !added.some((a) => a.id === f.id));
      setState({ files: sortFiles([...existing, ...added]), status: 'ready' });
    },

    removeFile: async (id) => {
      const f = getState().files.find((x) => x.id === id);
      if (!f || f.source === 'ordner' || f.source === 'lokal') return;
      if (f.source === 'browser') {
        const stored = ((await get(STORED_KEY)) as StoredFile[] | undefined) ?? [];
        await set(
          STORED_KEY,
          stored.filter((s) => s.id !== id),
        );
      }
      setState({ files: getState().files.filter((x) => x.id !== id) });
    },
  };
});

export function formatBytes(n: number) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${Math.round(n / 1024)} KB`;
  return `${(n / 1024 / 1024).toLocaleString('de-DE', { maximumFractionDigits: 1 })} MB`;
}
