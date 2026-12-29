import type Icon from '../components/Icon.astro';
import type { bilder } from '../lib/zeichnungen.mjs';

type Bild = keyof typeof bilder;

type IconName = Parameters<typeof Icon>[0]['name'];

export const steps: { n: string; bild: Bild; title: string; text: string }[] = [
  { n: '1', bild: 'waehlen', title: 'Aufgabe wählen', text: 'Große Kacheln mit Bild und Name. Zum Beispiel Hände waschen oder Tisch decken.' },
  { n: '2', bild: 'vergleichen', title: 'Schritt für Schritt', text: 'Die App sagt und zeigt, was zu tun ist. Auf Knopfdruck vergleicht die App das Kamerabild mit einem Foto.' },
  { n: '3', bild: 'sticker', title: 'Geschafft und gelobt', text: 'Nach jedem Schritt gibt es Lob. Am Ende gibt es einen Sticker zum Sammeln.' },
];

export const detectFlow: { icon: IconName; title: string; text: string; tone: 'brand' | 'grass' | 'sun' }[] = [
  { icon: 'detect', title: 'Jetzt prüfen', text: 'Du tippst auf „Jetzt prüfen“. Die App vergleicht das Kamerabild mit einem Foto, das Betreuende vorher gemacht haben.', tone: 'brand' },
  { icon: 'lens', title: 'Das Bild passt', text: 'Sieht es ähnlich aus, geht es ruhig weiter. Die App kann sich dabei irren.', tone: 'grass' },
  { icon: 'star', title: 'Geschafft', text: 'Es gibt Lob und einen Sticker. Ohne Druck, ohne Vergleich.', tone: 'sun' },
];

export const features: { icon: IconName; title: string; text: string }[] = [
  { icon: 'camera', title: 'Kamera-Hilfe', text: 'Die App vergleicht das Kamerabild direkt auf dem Gerät mit einem Foto. Das ist eine Hilfe und kein Nachweis.' },
  { icon: 'voice', title: 'Einfache Sprache und Vorlesen', text: 'In einfachen Worten geschrieben, und jeder Schritt wird vorgelesen. Stimme und Tempo kannst du einstellen. Eine Prüfgruppe hat die Texte noch nicht geprüft.' },
  { icon: 'steps', title: 'Schritt für Schritt', text: 'Ruhige Begleitung mit sanften Hinweisen statt Fehlermeldungen.' },
  { icon: 'star', title: 'Sticker ohne Wettbewerb', text: 'Belohnung nur für dich, ohne Vergleich mit anderen.' },
  { icon: 'people', title: 'Mehrere Personen, ein Gerät', text: 'Eigene Profile mit eigenem Fortschritt, Stickern und Berichten. Ideal für ein gemeinsames Tablet.' },
  { icon: 'pin', title: 'Betreuer-Modus mit PIN', text: 'Ein geschützter Bereich für Betreuende. Merk dir die PIN gut. Die App speichert nur einen Prüfwert und kann sie nicht zurücksetzen, wenn du sie vergisst.' },
  { icon: 'pencil', title: 'Eigene Aufgaben', text: 'Neue Aufgaben selbst anlegen, mit eigenen Fotos und selbst aufgenommener Ansage.' },
  { icon: 'report', title: 'Berichte als PDF', text: 'Wie oft geübt wurde und was die Kamera nicht erkannt hat. Für Eltern, Einrichtung und Kostenträger. Kein Nachweis über Fähigkeiten.' },
  { icon: 'offline', title: 'Offline und privat', text: 'Üben geht ohne Internet. Fotos und Namen bleiben auf dem Gerät, außer du teilst sie. Keine Cloud, kein Konto.' },
  { icon: 'routine', title: 'Tagesplan und Tagebuch', text: 'Mehrere Aufgaben aneinanderreihen, auf Wunsch mit Erinnerung, und Erfolge festhalten.' },
];

export const tasks: { bild: Bild; name: string; meta: string; cat: string }[] = [
  { bild: 'haende', name: 'Hände waschen', meta: '4 Schritte · ca.\u00A06\u00A0Min.', cat: 'Bad & Körperpflege' },
  { bild: 'tisch', name: 'Tisch decken', meta: '3 Schritte · ca.\u00A05\u00A0Min.', cat: 'Küche' },
  { bild: 'kaffee', name: 'Kaffee machen', meta: '3 Schritte · ca.\u00A08\u00A0Min.', cat: 'Küche' },
  { bild: 'eigene', name: 'Eigene Aufgabe', meta: 'Selbst einlernen', cat: 'Unterwegs & Üben' },
];

export const editions = [
  {
    name: 'Lokal',
    price: '0 €',
    tag: 'Kostenlos',
    tone: 'grass' as const,
    lead: 'Aufgaben, Fotos und Namen bleiben auf dem Gerät. Ohne Konto.',
    items: [
      'Alle Kernfunktionen: Kamera-Hilfe, einfache Sprache, Vorlesen, Berichte',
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
