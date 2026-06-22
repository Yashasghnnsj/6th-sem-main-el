import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import basicSsl from '@vitejs/plugin-basic-ssl';

export default defineConfig({
  plugins: [
    react(),
    basicSsl(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['**/*.{js,mjs,css,html,ico,png,svg,json,webmanifest}'],
      manifest: {
        short_name: 'KrishiVigyan',
        name: 'KrishiVigyan AI – Smart Farming',
        icons: [
          { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
        ],
        start_url: '/',
        display: 'standalone',
        theme_color: '#1B5E20',
        background_color: '#FAF9F6',
      },
    }),
  ],
  server: {
    host: '0.0.0.0',
    https: true,
  },
});
