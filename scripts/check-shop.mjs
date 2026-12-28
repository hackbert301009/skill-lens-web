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

  /** Was auf keiner Seite stehen darf, die alle sehen sollen. */
  const unfertig = (url, res, html) => {
    if (/noindex/i.test(res.headers.get('x-robots-tag') ?? '') || /<meta\b[^>]*\bnoindex\b/i.test(html)) probleme.push(`${url}: Dort steht noch „noindex“. Suchmaschinen finden die Seite nicht`);
    const text = html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ');
    if (/\bEntwurf\b/.test(text)) probleme.push(`${url}: Dort steht noch „Entwurf“`);
    const luecken = [...new Set(text.match(/\[[A-Za-zÄÖÜäöüß0-9][^\][<>]*\]/g) ?? [])];
    if (luecken.length) probleme.push(`${url}: Es fehlen noch Angaben: ${luecken.slice(0, 3).join(', ')}`);
  };

  const start = await lade(shop);
  if (start) {
    const html = await start.text();
    if (!html.includes('Gratis-Regal')) probleme.push(`${shop}: Das ist noch nicht der Shop, „Gratis-Regal“ fehlt`);
    unfertig(shop, start, html);
  }
  const impressum = `${shop}impressum.html`, recht = await lade(impressum);
  if (recht) unfertig(impressum, recht, await recht.text());

  const seite = await lade(vorlage);
  if (!seite) return probleme;
  const html = await seite.text();
  unfertig(vorlage, seite, html);
  const pdfs = [...new Set([...html.matchAll(/href="([^"]+\.pdf)"/g)].map((m) => new URL(m[1], seite.url || vorlage).href))];
  if (pdfs.length === 0) probleme.push(`${vorlage}: Dort ist keine PDF-Datei verlinkt`);
  for (const url of pdfs) {
    const pdf = await lade(url);
    if (pdf && !Buffer.from(await pdf.arrayBuffer()).subarray(0, 5).equals(Buffer.from('%PDF-'))) probleme.push(`${url}: Das ist keine PDF-Datei`);
  }
  return probleme;
}

/** Das sieht kein Programm. Darum sagt die Prüfung nie „alles fertig“. */
export const NOCH_SELBST = `Bevor du SCHALTER auf „an“ stellst, prüf selbst:
  - Stimmen die Sätze über Geld in src/data/geld.mjs? Sie gelten spätestens mit dem Schalter und sind bis zu deinem Ja nur ein Vorschlag.
  - Hast du die Probe angesehen? SHOP_PROBE=an npm run build
  - Sind Impressum und Datenschutz im Shop von Fachleuten geprüft?
  - Passt der Film noch zum Shop, auch die Adresse und „gratis, ohne Konto“?
  - Ein Push auf main veröffentlicht sofort. Ein Push auf jeden Zweig macht den Text öffentlich lesbar, das Repo ist öffentlich.`;

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const probleme = await shopProbleme();
  if (probleme.length === 0) console.log(`[shop] Die Vorlage ist zu laden.\n${NOCH_SELBST}`);
  else {
    console.error(`[shop] Noch nicht einschalten:\n  - ${probleme.join('\n  - ')}`);
    process.exit(1);
  }
}
