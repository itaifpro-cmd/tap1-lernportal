/**
 * Läuft die App als Claude-Artefakt (Vorschau zum Testen auf dem Handy)?
 * Gebaut mit `npm run build:artifact` (Vite-Modus „artifact“). Dort gilt ein abgeschotteter Rahmen:
 * kein Service Worker, keine Adresszeile fürs Routing, Downloads nur über die Plattform,
 * kein Ordner-Zugriff und keine eingebetteten PDFs.
 */
export const IS_ARTIFACT = import.meta.env.MODE === 'artifact';
