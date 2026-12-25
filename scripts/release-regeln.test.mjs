import assert from 'node:assert/strict';
import { test } from 'node:test';
import { assetProblems, releaseProblems } from './release-regeln.mjs';

const sum = (c) => c.repeat(64);
const good = () => ({
  version: '1.4.1',
  date: '2027-01-05',
  sizeMb: 144,
  sha256: { private: sum('a'), school: sum('b'), werkstatt: sum('c') },
});
const post = (over = {}) => ({ file: '2027-01-05-v1-4-1.md', version: '1.4.1', date: '2027-01-05', text: '', ...over });
const today = '2027-01-05';

test('vollständige Angaben bestehen', () => {
  assert.deepEqual(releaseProblems(good(), [post()], today), []);
});

const broken = {
  'Platzhalter als Prüfsumme': [(r) => (r.sha256.school = 'EINTRAGEN'), post(), /Prüfsumme für school/],
  'zweimal dieselbe Prüfsumme': [(r) => (r.sha256.school = sum('a')), post(), /dieselbe Prüfsumme/],
  'Platzhalter als Datum': [(r) => (r.date = 'EINTRAGEN'), post(), /json: date fehlt/],
  'Datum, das es nicht gibt': [(r) => (r.date = '2027-02-31'), post(), /json: date fehlt/],
  'Datum in der Zukunft': [(r) => (r.date = '2027-01-06'), post({ date: '2027-01-06', file: '2027-01-06-v1-4-1.md' }), /json: date liegt/],
  'fehlende Größe': [(r) => (r.sizeMb = null), post(), /sizeMb/],
  'Größe als Text': [(r) => (r.sizeMb = 'EINTRAGEN'), post(), /sizeMb/],
  'Größe in der falschen Einheit': [(r) => (r.sizeMb = 0.144), post(), /sizeMb/],
  'kein Artikel zur Version': [() => {}, post({ version: '1.4.0' }), /0 Artikel/],
  'Artikel mit Entwurfsdatum': [() => {}, post({ date: '2099-01-01', file: 'JJJJ-MM-TT-v1-4-1.md' }), /md: Datum fehlt/],
  'Dateiname passt nicht zum Datum': [() => {}, post({ file: 'JJJJ-MM-TT-v1-4-1.md' }), /Dateiname/],
  'Platzhalter im Artikel': [() => {}, post({ text: 'Stand EINTRAGEN' }), /enthält noch/],
  'Artikel und Release an verschiedenen Tagen': [() => {}, post({ date: '2027-01-04', file: '2027-01-04-v1-4-1.md' }), /verschiedene Tage/],
};
for (const [name, [change, p, message]] of Object.entries(broken)) {
  test(`fällt auf: ${name}`, () => {
    const r = good();
    change(r);
    assert.match(releaseProblems(r, [p], today).join('\n'), message);
  });
}

test('Dateien bei GitHub werden verglichen', () => {
  const assets = ['private', 'school', 'werkstatt'].map((p) => ({
    name: `skill-lens-${p}.apk`,
    digest: `sha256:${good().sha256[p]}`,
  }));
  assert.deepEqual(assetProblems(good(), { draft: false, assets }), []);
  assert.equal(assetProblems(good(), { draft: true, assets }).length, 1);
  assert.equal(assetProblems(good(), { draft: false, assets: assets.slice(1) }).length, 1);
  const swapped = [{ ...assets[0], digest: assets[1].digest }, assets[1], assets[2]];
  assert.equal(assetProblems(good(), { draft: false, assets: swapped }).length, 1);
});
