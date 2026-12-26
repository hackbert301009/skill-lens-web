// Die Adresse /material/korrekturen ist auf den Blättern gedruckt. Sie muss bleiben,
// auch wenn die Blätter selbst im Shop liegen.
//
// Blatt geändert oder zurückgezogen? Dann hier und im Shop eintragen.

export interface Korrektur {
  blatt: BlattName;
  alteVersion: string;
  /** Leer, solange das Blatt zurückgezogen ist. */
  neueVersion?: string;
  /** JJJJ-MM-TT */
  datum: string;
  /** Was falsch war und was jetzt anders ist. */
  text: string;
}

/** So heißen die Blätter auf dem Papier. */
export type BlattName = 'Leere Vorlage' | 'Tisch decken' | 'Hände waschen' | 'Kaffee machen';

/** Version und Datum wie in der Fußzeile auf dem Blatt. */
export const fertig: { blatt: BlattName; version: string; datum: string }[] = [
  { blatt: 'Leere Vorlage', version: '1.0', datum: '2026-12-26' },
];

/** Gibt es erst als Entwurf 0.1 auf Papier. Fertige hier herausnehmen. */
export const entwuerfe: BlattName[] = ['Tisch decken', 'Hände waschen', 'Kaffee machen'];

/** Neueste zuerst. */
export const korrekturen: Korrektur[] = [];

/** Wann ich zuletzt nachgesehen habe, ob etwas fehlt. JJJJ-MM-TT */
export const korrekturenStand = '2026-12-26';

export function datumText(tag: string): string {
  return new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${tag}T12:00:00Z`));
}
