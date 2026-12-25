// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Der Standard 'jsx' schluckt das Leerzeichen, wenn ein Link in einer neuen Zeile beginnt.
  compressHTML: true,
  site: 'https://skill-lens.de',
  vite: {
    plugins: [tailwindcss()],
  },
});
