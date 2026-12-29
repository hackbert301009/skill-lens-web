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
  const innen = start.firstElementChild;
  const [titel, tueren] = innen.children;
  start.style.cssText = 'height:630px';
  innen.style.cssText = 'max-width:none;padding:34px 44px 0';
  // Knöpfe und Zahlen gehören nicht auf ein Bild, das bei anderen gespeichert bleibt.
  tueren.querySelectorAll('.sl-tuertext > :is(a, p:last-child)').forEach((el) => el.remove());
  titel.style.cssText = 'display:flex;justify-content:space-between;align-items:center';
  titel.querySelector('h1').style.fontSize = '76px';
  titel.lastElementChild.replaceWith(logo);
  logo.style.cssText = 'zoom:1.5;text-decoration:none';
  tueren.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:30px';
  for (const tuer of tueren.children) tuer.style.cssText = 'height:456px;grid-template-columns:1fr 250px';
  tueren.querySelectorAll('.sl-tuertext p').forEach((el) => (el.style.fontSize = '25px'));
});
await seite.evaluate(() => document.fonts.ready);
await seite.waitForTimeout(500);
await seite.screenshot({ path: fileURLToPath(new URL('../public/og.png', import.meta.url)) });
await browser.close();
