// Vor dem Einschalten des Shop-Hinweises: Ist die leere Vorlage im Shop wirklich zu laden?
// Der Film sagt „gratis, zum Ausdrucken, ohne Konto“. Das muss dann auch stimmen.
// Ruft nur öffentliche Seiten auf und schickt nichts ab.
import { pathToFileURL } from 'node:url';
import { SHOP, VORLAGE } from '../src/data/shop.mjs';

/** Leere Liste heißt: alles in Ordnung. */
export async function shopProbleme({ shop = SHOP, vorlage = VORLAGE, hole = fetch } = {}) {
  const probleme = [];
  const lade = async (url) => {
    try {
      const res = await hole(url, { signal: AbortSignal.timeout(10_000) });
      if (res.ok) return res;
      probleme.push(`${url}: Status ${res.status}`);
    } catch (e) {
      probleme.push(`${url}: nicht erreichbar (${e.cause?.code ?? e.message})`);
    }
  };

  const start = await lade(shop);
  if (start && !(await start.text()).includes('Gratis-Regal')) probleme.push(`${shop}: Das ist noch nicht der Shop, „Gratis-Regal“ fehlt`);

  const seite = await lade(vorlage);
  if (!seite) return probleme;
  const html = await seite.text();
  const pdfs = [...new Set([...html.matchAll(/href="([^"]+\.pdf)"/g)].map((m) => new URL(m[1], seite.url || vorlage).href))];
  if (pdfs.length === 0) probleme.push(`${vorlage}: Dort ist keine PDF-Datei verlinkt`);
  for (const url of pdfs) {
    const pdf = await lade(url);
    if (pdf && !Buffer.from(await pdf.arrayBuffer()).subarray(0, 5).equals(Buffer.from('%PDF-'))) probleme.push(`${url}: Das ist keine PDF-Datei`);
  }
  return probleme;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const probleme = await shopProbleme();
  if (probleme.length === 0) console.log('[shop] Die leere Vorlage ist zu laden. Der Schalter darf an.');
  else {
    console.error(`[shop] Noch nicht einschalten:\n  - ${probleme.join('\n  - ')}`);
    process.exit(1);
  }
}
