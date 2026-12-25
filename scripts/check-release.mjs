// Läuft vor jedem Build. Auf dem Server (CI) bricht der Build bei einem Fund ab,
// dann bleibt die bisherige Website online. Lokal wird nur gewarnt, damit sich
// ein vorbereitetes Release ansehen lässt. `npm run check:release` ist streng.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assetProblems, releaseProblems } from './release-regeln.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const strict = process.argv.includes('--strict') || Boolean(process.env.CI);

const release = JSON.parse(readFileSync(join(root, 'src/data/release.json'), 'utf8'));
const blogDir = join(root, 'src/content/blog');
const posts = readdirSync(blogDir)
  .filter((f) => f.endsWith('.md'))
  .map((file) => {
    const text = readFileSync(join(blogDir, file), 'utf8');
    const field = (name) => text.match(new RegExp(`^${name}:\\s*"?([^"\\n]*)"?\\s*$`, 'm'))?.[1];
    return { file, text, version: field('version'), date: field('date') };
  });

const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Berlin' }).format(new Date());
const problems = releaseProblems(release, posts, today);

if (strict && problems.length === 0) {
  const url = `https://api.github.com/repos/hackbert301009/skill-lens-web/releases/tags/app-v${release.version}`;
  try {
    const res = await fetch(url, {
      headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'skill-lens-web-build' },
      signal: AbortSignal.timeout(10_000),
    });
    if (res.status === 404) problems.push(`GitHub: Release app-v${release.version} gibt es nicht oder es ist ein Entwurf`);
    else if (!res.ok) throw new Error(`Status ${res.status}`);
    else problems.push(...assetProblems(release, await res.json()));
  } catch (e) {
    // Ein Aussetzer bei GitHub darf den täglichen Neubau nicht anhalten.
    console.warn('[release] GitHub nicht erreichbar, Dateien nicht verglichen:', String(e));
  }
}

if (problems.length === 0) {
  console.log(`[release] ${release.version}: Angaben vollständig`);
} else {
  console.error(`[release] ${release.version} ist noch nicht fertig:\n  - ${problems.join('\n  - ')}`);
  if (strict) process.exit(1);
  console.error('[release] Nur ein Hinweis, weil dieser Build lokal läuft. So nicht veröffentlichen.');
}
