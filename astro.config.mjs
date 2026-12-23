import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://github.io',
  base: '/mls_lite_db',
  vite: {
    optimizeDeps: {
      exclude: ['maplibre-gl'],
    },
  },
});