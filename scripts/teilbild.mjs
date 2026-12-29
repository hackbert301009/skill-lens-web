// Macht public/og.png, das Bild beim Teilen eines Links (1200 × 630). Die Bühne kommt von der Startseite.
//
// Braucht einen Browser, der nicht zum Projekt gehört:
//   npm run build && npx astro preview --port 4391
//   npm i --no-save playwright && npx playwright install chromium
//   node scripts/teilbild.mjs
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const browser = await chromium.launch();
const seite = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' });
await seite.goto(process.argv[2] ?? 'http://localhost:4391/');
await seite.evaluate(() => {
  const logo = document.querySelector('header nav > a').cloneNode(true);
  const start = document.querySelector('.sl-start');
  document.body.replaceChildren(start);
  const [text, buehne] = start.firstElementChild.children;
  // Knöpfe und Zahlen gehören nicht auf ein Bild, das bei anderen gespeichert bleibt.
  [...text.children].slice(2).forEach((el) => el.remove());
  const zeile = document.createElement('p');
  zeile.textContent = 'Die App für den Alltag. Schritt für Schritt, in einfacher Sprache. Kostenlos.';
  zeile.style.cssText = 'margin-top:20px;font-size:27px;line-height:1.4;color:var(--color-muted)';
  text.append(zeile);
  text.prepend(logo);
  logo.style.cssText = 'display:inline-block;margin-bottom:44px;zoom:1.35;text-decoration:none';
  start.style.cssText = 'height:630px';
  start.firstElementChild.style.cssText = 'display:grid;grid-template-columns:540px 1fr;gap:36px;height:630px;max-width:none;padding:0 40px 0 60px;align-items:center';
  text.querySelector('h1').style.fontSize = '82px';
  buehne.style.height = '540px';
});
await seite.evaluate(() => document.fonts.ready);
await seite.waitForTimeout(500);
await seite.screenshot({ path: fileURLToPath(new URL('../public/og.png', import.meta.url)) });
await browser.close();
