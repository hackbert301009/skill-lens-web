// Baut die Website mit beiden Stellungen des Shop-Schalters und sieht in die fertigen Dateien.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { DATEIEN, dateiUrl, liesDatei, SHOP } from '../src/data/shop.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const astro = join(root, 'node_modules/astro/bin/astro.mjs');
const seite = {};

function baue(probe) {
  const env = { ...process.env, SHOP_PROBE: probe };
  delete env.CI; // sonst gilt der Schalter statt der Probe
  execFileSync(process.execPath, [astro, 'build'], { cwd: root, env, stdio: 'pipe' });
  const dist = join(root, `dist-probe-${probe}`);
  const dateien = readdirSync(dist, { recursive: true }).map(String).filter((d) => statSync(join(dist, d)).isFile());
  return { dist, dateien, html: Object.fromEntries(dateien.filter((d) => d.endsWith('.html')).map((d) => [d, readFileSync(join(dist, d), 'utf8')])) };
}

before(() => {
  seite.an = baue('an');
  seite.aus = baue('aus');
  seite.geld = baue('geld');
});

test('aus: nichts zeigt auf den Shop', () => {
  for (const d of seite.aus.dateien.filter((d) => /\.(html|js|css|xml|txt|json)$/.test(d))) {
    const text = readFileSync(join(seite.aus.dist, d), 'utf8');
    assert.ok(!text.includes(new URL(SHOP).host), d);
    assert.ok(!/href="\/shop|\/media\/shop|shop-film/.test(text), d);
  }
  assert.deepEqual(seite.aus.dateien.filter((d) => /shop|werbevideo|leere-vorlage/i.test(d)), []);
});

test('an: Startseite, Seite, Menü und Fuß zeigen auf den Shop', () => {
  assert.ok(seite.an.html['shop/index.html'].includes(`href="${SHOP}"`));
  assert.ok(seite.an.html['index.html'].includes(SHOP));
  for (const [d, html] of Object.entries(seite.an.html)) {
    if (d.startsWith('material/')) continue; // nur eine Weiterleitung
    // Breite Leiste, Menü am Handy und Fuß
    assert.ok(html.split('href="/shop"').length - 1 >= 3, d);
  }
  assert.deepEqual(DATEIEN.filter((d) => !existsSync(join(seite.an.dist, dateiUrl(d)))), []);
});

test('an: Der Film startet nicht von allein und lädt nichts vorab', () => {
  for (const d of ['index.html', 'shop/index.html']) {
    const video = seite.an.html[d].match(/<video[^>]*shop-film[^>]*>/)?.[0];
    assert.ok(video, d);
    assert.match(video, /preload="none"/);
    assert.match(video, /\bcontrols\b/);
    assert.doesNotMatch(video, /autoplay|\sposter=|\ssrc=/);
    assert.match(seite.an.html[d], /<track kind="captions" srclang="de"/);
  }
});

test('an: keine Preise und kein Bestellen bei den Hinweisen', () => {
  const abschnitt = seite.an.html['index.html'].match(/<section[^>]*aria-labelledby="shop-titel"[\s\S]*?<\/section>/)[0];
  for (const text of [abschnitt, seite.an.html['shop/index.html'].match(/<main[\s\S]*<\/main>/)[0]]) {
    assert.doesNotMatch(text, /€|\bEuro\b|Preis|bestell|kaufen|Warenkorb/i);
  }
});

test('an: Kein Satz sagt noch, dass hier niemand Geld verdienen will', () => {
  const alt = ['Ohne Gewinn', 'kein Geschäft', 'Geld verdienen soll es nicht', 'kein Vertrieb', 'Kein Gewinn', 'Gewinn für den Anbieter'];
  for (const satz of alt) {
    assert.deepEqual(Object.keys(seite.an.html).filter((d) => seite.an.html[d].includes(satz)), [], satz);
    assert.ok(Object.values(seite.aus.html).some((h) => h.includes(satz)), `aus bleibt, wie es ist: ${satz}`);
  }
  assert.ok(!seite.an.html['index.html'].includes('Kostenlos, ohne Gewinn'));
  for (const d of ['index.html', 'motivation/index.html']) assert.match(seite.an.html[d], /Später möchte ich mit Schulungen für Einrichtungen Geld verdienen/, d);
});

test('an: Drucken gehört dazu, und alle Gefahren aus dem Shop stehen da', async () => {
  const html = seite.an.html['shop/index.html'];
  assert.match(html, /Druck die Fotos klein aus\. Kleb sie auf das Blatt\./);
  for (const g of ['Herd und heißes Wasser', 'scharfe Messer', 'Medikamente', 'gefährliche Reinigungsmittel', 'Maschinen']) assert.ok(html.includes(`>${g}</li>`), g);
  for (const d of ['index.html', 'shop/index.html']) {
    assert.match(seite.an.html[d], /Ein Drucker druckt das Foto klein auf Papier/, d);
    assert.match(seite.an.html[d], /Druck die Vorlage aus und deine Fotos klein dazu/, d);
  }
});

test('Untertitel: Der Stift schreibt, während „Schreib einen Satz dazu“ zu sehen ist', async () => {
  const stelle = new TextDecoder().decode(await liesDatei('shop-werbevideo.de.vtt')).split('\n\n').find((x) => x.includes('[Ein Stift schreibt]'));
  assert.match(stelle, /Schreib einen/);
});

test('an: Die gedruckte Adresse führt zu den Korrekturen im Shop. aus: Es gibt sie noch nicht', () => {
  assert.ok(seite.an.html['material/korrekturen/index.html'].includes(`url=${SHOP}material/korrekturen.html`));
  assert.equal(seite.aus.html['material/korrekturen/index.html'], undefined);
});

test('geld: neue Sätze über Geld, aber noch nichts vom Shop', () => {
  const alles = Object.values(seite.geld.html).join('');
  assert.doesNotMatch(alles, /Ohne Gewinn|kein Geschäft|Geld verdienen soll es nicht|kein Vertrieb|Kein Gewinn|Gewinn für den Anbieter/);
  for (const d of ['index.html', 'motivation/index.html']) assert.match(seite.geld.html[d], /Später möchte ich mit Schulungen für Einrichtungen Geld verdienen/, d);
  assert.ok(!alles.includes(new URL(SHOP).host) && !alles.includes('href="/shop"'));
});

test('jeder eigene Link und jede eigene Datei ist da', () => {
  for (const { dist, html } of [seite.an, seite.aus]) {
    for (const [d, text] of Object.entries(html)) {
      for (const [, ziel] of text.matchAll(/(?:href|src|poster|data-bild-\w+)="(\/[^"#?]*)/g)) {
        const pfad = join(dist, decodeURI(ziel));
        assert.ok((existsSync(pfad) && statSync(pfad).isFile()) || existsSync(join(pfad, 'index.html')), `${d}: ${ziel}`);
      }
    }
  }
});
