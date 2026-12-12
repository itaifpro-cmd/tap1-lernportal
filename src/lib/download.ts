import { IS_ARTIFACT } from './env';

/** Ergebnis eines Downloads */
export type SaveOutcome = 'saved' | 'declined' | 'unavailable';

interface DownloadsApi {
  save(req: { filename: string; data: string | Blob }): Promise<{ status: 'saved' | 'delivered' }>;
}
type ClaudeRuntime = { use(name: string): Promise<unknown> };

let downloadsApi: Promise<DownloadsApi | null> | undefined;

/** Im Artefakt laufen Downloads nur über die Plattform-Funktion „downloads“ (mit Bestätigung). */
function artifactDownloads(): Promise<DownloadsApi | null> {
  if (downloadsApi) return downloadsApi;
  const runtime = (window as Window & { claude?: ClaudeRuntime }).claude;
  // Noch nicht da? Nichts merken, beim nächsten Klick erneut versuchen.
  if (!runtime?.use) return Promise.resolve(null);
  downloadsApi = runtime.use('downloads').then(
    (api) => (api as DownloadsApi | null) ?? null,
    () => null,
  );
  return downloadsApi;
}

/** Früh anfragen, damit ein späterer Klick ohne Wartezeit speichern kann. */
export function prepareDownloads() {
  if (IS_ARTIFACT) void artifactDownloads();
}

/** Textdatei speichern – im Browser direkt, im Artefakt über die Plattform. */
export async function saveFile(filename: string, text: string, mime: string): Promise<SaveOutcome> {
  if (IS_ARTIFACT) {
    const api = await artifactDownloads();
    if (!api) return 'unavailable';
    try {
      await api.save({ filename, data: text });
      return 'saved';
    } catch (e) {
      return (e as { code?: string } | null)?.code === 'declined' ? 'declined' : 'unavailable';
    }
  }
  const blob = new Blob([text], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  return 'saved';
}

/** Hinweis, wenn nicht gespeichert wurde */
export const SAVE_FAILED = {
  declined: { title: 'Nicht gespeichert', text: 'Du hast den Download abgelehnt.' },
  unavailable: { title: 'Download nicht möglich', text: 'In dieser Ansicht lassen sich keine Dateien speichern.' },
} as const;
