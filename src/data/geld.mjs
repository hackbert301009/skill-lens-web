// Was diese Website über Geld sagt.
//
// Dein Brief an die Einrichtungen kündigt bezahlte Schulungen an. Dann stimmt „kein Geschäft“ hier nicht mehr.
// Darum gibt es einen eigenen Schalter: Die neuen Sätze können schon vor dem Shop gelten.
// Mit dem Shop gelten sie immer. Sie sind ein VORSCHLAG, der Betreiber entscheidet.
import { probe, shopAn } from './shop.mjs';

/** @type {'aus' | 'an'} Vor dem ersten Brief auf „an“ stellen. */
export const GELD = 'aus';

const aus = {
  kurz: { t: 'Ohne Gewinn', d: 'Ein Herzensprojekt, kein Geschäft.' },
  zeile: 'Kostenlos, ohne Gewinn',
  titel: 'Ein Herzensprojekt, kein Geschäft',
  zusatz: '',
  motivation: 'Geld verdienen soll es nicht.',
  wert: 'Kein Gewinn',
  offen: 'Gewinn für den Anbieter: 0 Euro.',
  kontakt: 'Ich antworte persönlich, kein Vertrieb, kein Newsletter.',
};
const spaeter = 'Die App ist kostenlos. Später möchte ich mit Schulungen für Einrichtungen Geld verdienen.';
const an = {
  kurz: { t: 'Kostenlos', d: 'Die App kostet nichts.' },
  zeile: 'Die App ist kostenlos',
  titel: 'Ein Herzensprojekt',
  zusatz: spaeter,
  motivation: spaeter,
  wert: 'Kostenlose App',
  offen: 'Gewinn mit der App: 0 Euro.',
  kontakt: 'Ich antworte persönlich. Es gibt keinen Newsletter.',
};
export const geld = shopAn || (probe ? probe === 'geld' : GELD === 'an') ? an : aus;
