import assert from 'node:assert/strict';
import { test } from 'node:test';
import { NOCH_SELBST, shopProbleme } from './check-shop.mjs';

const shop = 'https://shop.example/';
const vorlage = `${shop}regal/vorlage.html`;
const gut = {
  [shop]: '<h2>Aus dem Gratis-Regal</h2>',
  [`${shop}impressum.html`]: '<h1>Impressum</h1><p>Vera Test</p>',
  [vorlage]: '<a href="../dateien/a.pdf">laden</a>',
  [`${shop}dateien/a.pdf`]: '%PDF-1.4',
};
const probleme = (seiten) =>
  shopProbleme({ shop, vorlage, hole: async (url) => (seiten[url] !== undefined ? new Response(seiten[url]) : new Response('', { status: 404 })) });

test('fertiger Shop: nichts zu melden', async () => assert.deepEqual(await probleme(gut), []));
test('fällt auf: leere Startseite vom Anbieter', async () => assert.match((await probleme({ ...gut, [shop]: 'Willkommen' })).join(), /noch nicht der Shop/));
test('fällt auf: Seite der Vorlage fehlt', async () => assert.match((await probleme({ ...gut, [vorlage]: undefined })).join(), /Status 404/));
test('fällt auf: Seite ohne Datei zum Laden', async () => assert.match((await probleme({ ...gut, [vorlage]: 'In Arbeit' })).join(), /keine PDF-Datei verlinkt/));
test('fällt auf: Fehlerseite statt PDF', async () => assert.match((await probleme({ ...gut, [`${shop}dateien/a.pdf`]: '<html>' })).join(), /keine PDF-Datei$/));
for (const [wo, url] of [['Startseite', shop], ['Impressum', `${shop}impressum.html`], ['Vorlage', vorlage]]) {
  for (const [was, text, muster] of [['noindex', '<meta name="robots" content="noindex, nofollow">', /noindex/], ['Entwurf', '<strong>Entwurf, noch kein Verkauf</strong>', /„Entwurf“/], ['Platzhalter', '<p>[Name] und [E-Mail]</p>', /\[Name\], \[E-Mail\]/]])
    test(`fällt auf: ${was} auf ${wo}`, async () => { const p = await probleme({ ...gut, [url]: gut[url] + text }); assert.equal(p.length, 1); assert.match(p[0], muster); assert.ok(p[0].startsWith(url)); });
}
test('fällt auf: Impressum fehlt', async () => assert.match((await probleme({ ...gut, [`${shop}impressum.html`]: undefined })).join(), /impressum\.html: Status 404/));
test('fällt auf: noindex nur vom Server', async () => {
  const hole = async (url) => new Response(gut[url], { headers: url === shop ? { 'x-robots-tag': 'noindex' } : {} });
  assert.match((await shopProbleme({ shop, vorlage, hole })).join(), /noindex/);
});
test('Ein guter Befund heißt nicht „fertig“: Die übrigen Punkte stehen da, auch das Geld', () => {
  assert.match(NOCH_SELBST, /Sätze über Geld/);
  assert.match(NOCH_SELBST, /Push auf main veröffentlicht sofort/);
});
test('fällt auf: Shop nicht erreichbar', async () => {
  const hole = async () => { throw new TypeError('fetch failed', { cause: { code: 'ERR_TLS' } }); };
  assert.match((await shopProbleme({ shop, vorlage, hole })).join(), /nicht erreichbar \(ERR_TLS\)/);
});
