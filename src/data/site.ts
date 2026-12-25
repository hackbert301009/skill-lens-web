import type Icon from '../components/Icon.astro';

type IconName = Parameters<typeof Icon>[0]['name'];

export const steps: { n: string; icon: IconName; title: string; text: string }[] = [
  { n: '1', icon: 'tap', title: 'Aufgabe wählen', text: 'Große Kacheln mit Bild und Name. Zum Beispiel Hände waschen oder Tisch decken.' },
  { n: '2', icon: 'camera', title: 'Schritt für Schritt', text: 'Die App sagt und zeigt, was zu tun ist. Auf Knopfdruck vergleicht die App das Kamerabild mit einem Foto.' },
  { n: '3', icon: 'star', title: 'Geschafft und gelobt', text: 'Nach jedem Schritt gibt es Lob. Am Ende gibt es einen Sticker zum Sammeln.' },
];

export const detectFlow: { icon: IconName; title: string; text: string; tone: 'brand' | 'grass' | 'sun' }[] = [
  { icon: 'detect', title: 'Jetzt prüfen', text: 'Du tippst auf „Jetzt prüfen“. Die App vergleicht das Kamerabild mit einem Foto, das Betreuende vorher gemacht haben.', tone: 'brand' },
  { icon: 'lens', title: 'Das Bild passt', text: 'Sieht es ähnlich aus, geht es ruhig weiter. Die App kann sich dabei irren.', tone: 'grass' },
  { icon: 'star', title: 'Geschafft', text: 'Es gibt Lob und einen Sticker. Ohne Druck, ohne Vergleich.', tone: 'sun' },
];

export const features: { icon: IconName; title: string; text: string }[] = [
  { icon: 'camera', title: 'Kamera-Hilfe', text: 'Die App vergleicht das Kamerabild direkt auf dem Gerät mit einem Foto. Das ist eine Hilfe und kein Nachweis.' },
  { icon: 'voice', title: 'Leichte Sprache und Vorlesen', text: 'In einfachen Worten geschrieben. Eine Prüfgruppe hat die Texte noch nicht geprüft. Jeder Schritt wird vorgelesen, Stimme und Tempo lassen sich einstellen.' },
  { icon: 'steps', title: 'Schritt für Schritt', text: 'Ruhige Führung mit Overlay und sanften Hinweisen statt Fehlermeldungen.' },
  { icon: 'star', title: 'Sticker ohne Wettbewerb', text: 'Belohnung nur für dich, ohne Vergleich mit anderen.' },
  { icon: 'people', title: 'Mehrere Personen, ein Gerät', text: 'Eigene Profile mit eigenem Fortschritt, Stickern und Berichten. Ideal für ein gemeinsames Tablet.' },
  { icon: 'pin', title: 'Betreuer-Modus mit PIN', text: 'Ein geschützter Bereich für Betreuende. Die PIN selbst speichert die App nicht, nur einen Prüfwert. Vergessen heißt: Die App kann sie nicht zurücksetzen.' },
  { icon: 'pencil', title: 'Eigene Aufgaben', text: 'Neue Aufgaben selbst anlegen, mit eigenen Fotos und selbst aufgenommener Ansage.' },
  { icon: 'report', title: 'Berichte als PDF', text: 'Wie oft geübt wurde und was die Kamera nicht erkannt hat. Für Eltern, Einrichtung und Kostenträger. Kein Nachweis über Fähigkeiten.' },
  { icon: 'offline', title: 'Offline und privat', text: 'Üben geht ohne Internet. Fotos und Namen bleiben auf dem Gerät, außer du teilst sie. Keine Cloud, kein Konto.' },
  { icon: 'routine', title: 'Tagesplan und Tagebuch', text: 'Mehrere Aufgaben aneinanderreihen, auf Wunsch mit Erinnerung, und Erfolge festhalten.' },
];

export const tasks = [
  { emoji: '🧼', name: 'Hände waschen', meta: '4 Schritte · ca. 6 Min.', cat: 'Bad & Körperpflege' },
  { emoji: '🍽️', name: 'Tisch decken', meta: '3 Schritte · ca. 5 Min.', cat: 'Küche' },
  { emoji: '☕', name: 'Kaffee machen', meta: '3 Schritte · ca. 8 Min.', cat: 'Küche' },
  { emoji: '📷', name: 'Eigene Aufgabe', meta: 'Selbst einlernen', cat: 'Unterwegs & Üben' },
];

export const editions = [
  {
    name: 'Lokal',
    price: '0 €',
    tag: 'Gratis, für immer',
    tone: 'grass' as const,
    lead: 'Aufgaben, Fotos und Namen bleiben auf dem Gerät. Ohne Konto.',
    items: [
      'Alle Kernfunktionen: Kamera-Hilfe, Leichte Sprache, Vorlesen, Berichte',
      'Üben ohne Internet',
      'Aufgaben teilen von Hand per QR oder Datei',
    ],
    note: 'Kein automatischer Abgleich zwischen Geräten. Berichte je Gerät getrennt.',
  },
  {
    name: 'Cloud',
    price: 'Gibt es noch nicht',
    tag: 'Nur eine Idee',
    tone: 'brand' as const,
    lead: 'So könnte eine zentrale Verwaltung aussehen, falls sie einmal kommt.',
    items: [
      'Mehrere Geräte automatisch abgleichen',
      'Personen, Aufgaben und Berichte im Browser verwalten',
      'Daten auf Servern in der EU',
    ],
    note: 'Nichts davon kannst du heute nutzen, und einen Termin gibt es nicht. Käme es dazu, dann nur zu den echten Serverkosten, ohne Gewinn.',
  },
];
