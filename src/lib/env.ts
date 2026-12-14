/**
 * Läuft die App als Claude-Artefakt (Vorschau zum Testen auf dem Handy)?
 * Gebaut mit `npm run build:artifact` (Vite-Modus „artifact“) oder `npm run build:artifact:privat`
 * (Modus „artifact-privat“, zusätzlich mit den eigenen Prüfungen aus quellen/pruefungen). Dort gilt ein abgeschotteter Rahmen:
 * kein Service Worker, keine Adresszeile fürs Routing, Downloads nur über die Plattform,
 * kein Ordner-Zugriff und keine eingebetteten PDFs.
 */
export const IS_ARTIFACT = import.meta.env.MODE === 'artifact' || import.meta.env.MODE === 'artifact-privat';
