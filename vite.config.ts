import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vitest/config';
import type { Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

const pwa = () =>
  VitePWA({
    registerType: 'autoUpdate',
    includeAssets: ['favicon.svg', 'theme-init.js'],
    manifest: {
      name: 'AP1 Lernportal – Fachinformatik',
      short_name: 'AP1 Lernen',
      description: 'Lernportal für die Abschlussprüfung Teil 1 der IT-Berufe',
      lang: 'de',
      start_url: '/',
      display: 'standalone',
      background_color: '#0c0e13',
      theme_color: '#6a4ce2',
      icons: [
        { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
        { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    },
    workbox: {
      globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
      // Nicht-lateinische Schriftteile nicht vorab laden – der Browser holt sie bei Bedarf.
      globIgnores: ['**/*cyrillic*.woff2', '**/*greek*.woff2', '**/*vietnamese*.woff2'],
      navigateFallback: '/index.html',
    },
  });

/**
 * Artefakt-Build (`npm run build:artifact`): die App als Claude-Artefakt zum Testen, z. B. auf dem Handy.
 * Ohne Service Worker und ohne viewport-fit=cover (die Claude-App zeichnet die Seite sonst unter ihre Leiste),
 * mit relativen Pfaden und einer Suchbeschreibung für claude.ai.
 */
function artifactHtml(): Plugin {
  const search =
    'Lern-App für die AP1-Zwischenprüfung der IT-Berufe (Fachinformatik): Lektionen als Folien, Lernkarten mit ' +
    'Leitner-System, Quiz, interaktive Modelle wie PESTLE, OSI und Subnetz-Rechner, Probeklausur und ein ' +
    'automatischer Lernplan mit Kalender. Freundlich gestaltet mit animierten Illustrationen, hell und dunkel, ' +
    'für Handy und Computer – ähnlich einer Karteikarten- und Lernplan-App.';
  return {
    name: 'ap1-artifact-html',
    transformIndexHtml: {
      order: 'post',
      handler: (html) =>
        html
          .replace(', viewport-fit=cover', '')
          .replace('</title>', `</title>\n    <meta name="claude:search" content="${search}" />`)
          .replace(/(href|src)="\/(?!\/)/g, '$1="./'),
    },
  };
}

/**
 * Eigene Prüfungen als Seitenbilder (`quellen/pruefungen/seiten`, per .gitignore ausgeschlossen, siehe
 * scripts/pruefungen-seiten.py). Im Dev-Modus unter /pruefungen-lokal/ ausgeliefert. In einen Build kommen sie
 * NUR mit `npm run build:artifact:privat` (privates Claude-Artefakt) – nie in den normalen Build für Firebase.
 */
function pruefungenLokal(emit: boolean): Plugin {
  const dir = fileURLToPath(new URL('./quellen/pruefungen/seiten', import.meta.url));
  const walk = (d: string): string[] =>
    fs.existsSync(d)
      ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
          const full = path.join(d, e.name);
          if (e.isDirectory()) return walk(full);
          return /\.(webp|json)$/.test(e.name) ? [full] : [];
        })
      : [];
  return {
    name: 'ap1-pruefungen-lokal',
    configureServer(server) {
      server.middlewares.use('/pruefungen-lokal', (req, res) => {
        const rel = decodeURIComponent((req.url ?? '/').split('?')[0]).replace(/^\/+/, '');
        const file = path.resolve(dir, rel);
        if (!file.startsWith(dir + path.sep) || !/\.(webp|json)$/.test(file) || !fs.existsSync(file)) {
          res.statusCode = 404;
          res.end();
          return;
        }
        res.setHeader('Content-Type', file.endsWith('.json') ? 'application/json; charset=utf-8' : 'image/webp');
        res.setHeader('Cache-Control', 'no-cache');
        fs.createReadStream(file).pipe(res);
      });
    },
    generateBundle() {
      if (!emit) return;
      for (const f of walk(dir)) {
        const rel = path.relative(dir, f).split(path.sep).join('/');
        this.emitFile({ type: 'asset', fileName: `pruefungen-lokal/${rel}`, source: fs.readFileSync(f) });
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const artifact = mode === 'artifact' || mode === 'artifact-privat';
  return {
    base: artifact ? './' : '/',
    plugins: [react(), tailwindcss(), artifact ? artifactHtml() : pwa(), pruefungenLokal(mode === 'artifact-privat')],
    build: artifact ? { outDir: 'dist-artifact', emptyOutDir: true } : {},
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    test: {
      environment: 'node',
      include: ['src/**/*.test.{ts,tsx}'],
    },
  };
});
