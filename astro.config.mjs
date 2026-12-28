// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { probe, SHOP, shopAn } from './src/data/shop.mjs';

// https://astro.build/config
export default defineConfig({
  // Der Standard 'jsx' schluckt das Leerzeichen, wenn ein Link in einer neuen Zeile beginnt.
  compressHTML: true,
  site: 'https://skill-lens.de',
  // Diese Adresse ist auf den Blättern gedruckt. Sie muss bleiben. Die Seite selbst steht im Shop und gilt mit dem Schalter.
  redirects: shopAn ? { '/material/korrekturen': `${SHOP}material/korrekturen.html` } : {},
  // Proben für den Schalter landen nie in dist/, siehe src/data/shop.mjs.
  outDir: probe ? `./dist-probe-${probe}` : './dist',
  vite: {
    plugins: [tailwindcss()],
  },
});
