import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// Base path do GitHub Pages (site de projeto: coimbradouglas.github.io/listatudo-app/)
const BASE = '/listatudo-app/';

// https://vitejs.dev/config/
export default defineConfig({
  base: BASE,
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'ListaTudo — Listas de Compras',
        short_name: 'ListaTudo',
        description: 'Suas listas de compras, offline, na palma da mão.',
        lang: 'pt-BR',
        theme_color: '#059669',
        background_color: '#ecfdf5',
        display: 'standalone',
        orientation: 'portrait',
        start_url: BASE,
        scope: BASE,
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        // Precache do app shell para funcionar 100% offline.
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        cleanupOutdatedCaches: true,
        clientsClaim: true,
      },
      devOptions: {
        // permite testar o SW em dev
        enabled: false,
      },
    }),
  ],
  server: {
    host: true,
    port: 5173,
  },
});
