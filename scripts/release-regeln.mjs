// Regeln für die Angaben zum aktuellen Release. Reine Prüfung ohne Dateizugriff,
// damit sie sich testen lässt. Aufgerufen von check-release.mjs.

export const PROFILES = ['private', 'school', 'werkstatt'];
export const PLACEHOLDER = 'EINTRAGEN';

const DAY = /^\d{4}-\d{2}-\d{2}$/;
const realDay = (s) => DAY.test(s) && new Date(`${s}T00:00:00Z`).toISOString().slice(0, 10) === s;

/**
 * @param release Inhalt von src/data/release.json
 * @param posts   Blogartikel: { file, version, date, text }
 * @param today   JJJJ-MM-TT
 */
export function releaseProblems(release, posts, today) {
  const problems = [];
  if (!/^\d+\.\d+\.\d+$/.test(String(release.version))) problems.push('release.json: version ist keine Versionsnummer');
  if (!safeDay(release.date)) problems.push(`release.json: date fehlt oder ist kein Datum (${release.date})`);
  else if (release.date > today) problems.push(`release.json: date liegt in der Zukunft (${release.date})`);
  if (typeof release.sizeMb !== 'number' || release.sizeMb < 50) problems.push('release.json: sizeMb fehlt');

  const sums = PROFILES.map((p) => release.sha256?.[p]);
  PROFILES.forEach((p, i) => {
    if (!/^[0-9a-f]{64}$/.test(String(sums[i]))) problems.push(`release.json: Prüfsumme für ${p} fehlt`);
  });
  if (new Set(sums).size !== sums.length) problems.push('release.json: zwei Versionen haben dieselbe Prüfsumme');

  const own = posts.filter((p) => p.version === release.version);
  if (own.length !== 1) problems.push(`Blog: ${own.length} Artikel zu Version ${release.version}, erwartet genau einer`);
  for (const post of posts) {
    if (!safeDay(post.date) || post.date > today) problems.push(`${post.file}: Datum fehlt oder liegt in der Zukunft`);
    if (!post.file.startsWith(`${post.date}-`)) problems.push(`${post.file}: Dateiname und Datum passen nicht zusammen`);
    if (post.text.includes(PLACEHOLDER)) problems.push(`${post.file}: enthält noch ${PLACEHOLDER}`);
  }
  if (own.length === 1 && own[0].date !== release.date) problems.push('Blogartikel und release.json nennen verschiedene Tage');
  return problems;
}

function safeDay(s) {
  try {
    return typeof s === 'string' && realDay(s);
  } catch {
    return false;
  }
}

/** Vergleicht release.json mit dem, was GitHub zu diesem Release meldet. */
export function assetProblems(release, githubRelease) {
  const problems = [];
  if (githubRelease.draft) problems.push('GitHub: das Release ist noch ein Entwurf');
  for (const p of PROFILES) {
    const name = `skill-lens-${p}.apk`;
    const asset = githubRelease.assets?.find((a) => a.name === name);
    if (!asset) problems.push(`GitHub: ${name} fehlt am Release`);
    else if (asset.digest && asset.digest !== `sha256:${release.sha256?.[p]}`)
      problems.push(`GitHub: Prüfsumme von ${name} weicht von release.json ab`);
  }
  return problems;
}
