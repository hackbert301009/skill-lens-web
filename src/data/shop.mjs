// ──────────────────────────────────────────────────────────────
// Der Shop auf dieser Website
//
// SCHALTER ist die einzige Stelle, die entscheidet, ob hier etwas auf den Shop
// zeigt: Film und Abschnitt auf der Startseite, die Seite /shop, die Links in
// Menü und Fuß und die Weiterleitung von /material/korrekturen.
//
// Vor dem Einschalten: `npm run check:shop`. Erst wenn die leere Vorlage dort
// wirklich zu laden ist, stimmt, was der Film und die Seite sagen.
//
// Hier stehen nur Hinweise. Preise und Bestellen gehören in den Shop, nicht auf
// diese Seite: GitHub Pages ist für Verkauf nicht gedacht.
// ──────────────────────────────────────────────────────────────
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

/** @type {'aus' | 'an'} */
export const SCHALTER = 'aus';

/**
 * Nur zum Ansehen und Testen: `SHOP_PROBE=an npm run build` baut nach dist-probe-an/.
 * `geld` zeigt nur die neuen Sätze über Geld, ohne Shop, siehe geld.mjs.
 * Auf dem Server (CI) gilt immer der Schalter.
 */
export const probe = process.env.CI ? undefined : process.env.SHOP_PROBE || undefined;
if (probe && !['an', 'aus', 'geld'].includes(probe)) throw new Error(`SHOP_PROBE=${probe} gibt es nicht. Möglich sind an, aus und geld.`);

export const shopAn = (probe ?? SCHALTER) === 'an';

export const SHOP = 'https://shop.skill-lens.de/';
/** Mit .html, denn so heißt die Datei im Shop. Das geht auch ohne Regeln auf dem Server. */
export const VORLAGE = `${SHOP}gratis-regal/leere-vorlage.html`;

/** Liegt nicht in public/, sonst wären Film und Bilder auch bei ausgeschaltetem Shop abrufbar. */
export const liesDatei = async (/** @type {string} */ datei) => new Uint8Array(await readFile(join(process.cwd(), 'src/assets/shop', datei)));
export const FILM = {
  breit: { video: 'shop-werbevideo-16x9.mp4', bild: 'shop-werbevideo-16x9.webp' },
  quadrat: { video: 'shop-werbevideo-1x1.mp4', bild: 'shop-werbevideo-1x1.webp' },
  untertitel: 'shop-werbevideo.de.vtt',
};
/** Seite 1 der leeren Vorlage. */
export const BLATT = 'leere-vorlage.webp';
export const DATEIEN = [FILM.breit.video, FILM.breit.bild, FILM.quadrat.video, FILM.quadrat.bild, FILM.untertitel, BLATT];
export const dateiUrl = (/** @type {string} */ datei) => `/media/shop/${datei}`;
