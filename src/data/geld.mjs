// Was diese Website über Geld sagt. Der Schalter in shop.mjs wählt die Fassung.
//
// Zeigt die Website auf den Shop, stimmt „kein Geschäft“ nicht mehr: Dort soll es später
// bezahlte Schulungen für Einrichtungen geben. Die Sätze unter „an“ sind ein VORSCHLAG.
// Der Betreiber entscheidet sie vor dem Einschalten.
import { shopAn } from './shop.mjs';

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
export const geld = shopAn ? an : aus;
