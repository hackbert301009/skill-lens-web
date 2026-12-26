import assert from 'node:assert/strict';
import { test } from 'node:test';
import { shopProbleme } from './check-shop.mjs';

const shop = 'https://shop.example/';
const vorlage = `${shop}regal/vorlage.html`;
const gut = {
  [shop]: '<h2>Aus dem Gratis-Regal</h2>',
  [vorlage]: '<a href="../dateien/a.pdf">laden</a>',
  [`${shop}dateien/a.pdf`]: '%PDF-1.4',
};
const probleme = (seiten) =>
  shopProbleme({ shop, vorlage, hole: async (url) => (url in seiten ? new Response(seiten[url]) : new Response('', { status: 404 })) });

test('fertiger Shop: nichts zu melden', async () => assert.deepEqual(await probleme(gut), []));
test('fällt auf: leere Startseite vom Anbieter', async () => assert.match((await probleme({ ...gut, [shop]: 'Willkommen' })).join(), /noch nicht der Shop/));
test('fällt auf: Seite der Vorlage fehlt', async () => assert.match((await probleme({ [shop]: gut[shop] })).join(), /Status 404/));
test('fällt auf: Seite ohne Datei zum Laden', async () => assert.match((await probleme({ ...gut, [vorlage]: 'In Arbeit' })).join(), /keine PDF-Datei verlinkt/));
test('fällt auf: Fehlerseite statt PDF', async () => assert.match((await probleme({ ...gut, [`${shop}dateien/a.pdf`]: '<html>' })).join(), /keine PDF-Datei$/));
test('fällt auf: Shop nicht erreichbar', async () => {
  const hole = async () => { throw new TypeError('fetch failed', { cause: { code: 'ERR_TLS' } }); };
  assert.match((await shopProbleme({ shop, vorlage, hole })).join(), /nicht erreichbar \(ERR_TLS\)/);
});
