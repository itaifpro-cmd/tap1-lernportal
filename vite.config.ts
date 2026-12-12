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
    'automatischer Lernplan mit Kalender. Hell und dunkel, für Handy und Computer – ähnlich einer Karteikarten- und Lernplan-App.';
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

export default defineConfig(({ mode }) => {
  const artifact = mode === 'artifact';
  return {
    base: artifact ? './' : '/',
    plugins: [react(), tailwindcss(), artifact ? artifactHtml() : pwa()],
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
