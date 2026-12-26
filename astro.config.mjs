// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { probe } from './src/data/shop.mjs';

// https://astro.build/config
export default defineConfig({
  // Der Standard 'jsx' schluckt das Leerzeichen, wenn ein Link in einer neuen Zeile beginnt.
  compressHTML: true,
  site: 'https://skill-lens.de',
  // Proben für den Shop-Schalter landen nie in dist/, siehe src/data/shop.mjs.
  outDir: probe ? `./dist-probe-${probe}` : './dist',
  vite: {
    plugins: [tailwindcss()],
  },
});
