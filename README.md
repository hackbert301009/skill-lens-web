# Skill-Lens

Webseite der Assistenz-App **Skill-Lens**, die Menschen mit Lernschwierigkeiten in
Leichter Sprache Schritt für Schritt durch Alltagsaufgaben führt. Die Kamera vergleicht
dabei mit einem Foto. Das ist eine Hilfe und kein Nachweis. Üben geht ohne Internet.

Live: https://skill-lens.de

## Technik

- [Astro](https://astro.build) (statische Ausgabe)
- Tailwind CSS v4
- Eigenes, barrierefreies Design (WCAG 2.1 AA orientiert): Fokus-Ringe, Skip-Link,
  große Ziele, `prefers-reduced-motion`, No-JS-Fallback
- Zeichnungen: `src/lib/zeichnungen.mjs`, gezeigt mit `<Zeichnung bild="tisch" />`. Derselbe Stil wie im Shop
- Vorschaubild beim Teilen: `public/og.png`, gemacht mit `scripts/teilbild.mjs`
- Schriftarten: Baloo 2 (Anzeige) und Atkinson Hyperlegible (Fließtext)

## Entwicklung

```bash
npm install
npm run dev      # lokaler Dev-Server
npm run build    # Produktions-Build nach ./dist
npm run preview  # Build lokal ansehen
npm test         # Regeln für die Release-Angaben und den Shop-Schalter
npm run check:release  # sind Version, Datum und Prüfsummen vollständig?
```

## Neue App-Version

Version, Datum, Größe und Prüfsummen stehen in `src/data/release.json`, dazu kommt ein
Blogartikel. Solange etwas fehlt oder nicht zum GitHub-Release passt, bricht der Build auf
dem Server ab und die bisherige Website bleibt online.

## Hinweis auf den Shop

Alles, was auf shop.skill-lens.de zeigt, hängt an `SCHALTER` in `src/data/shop.mjs`. Er steht auf
`aus`. Dann gibt es weder Film noch Abschnitt, Seite oder Link.

```bash
SHOP_PROBE=an npm run build                       # Probe nach dist-probe-an/, nie nach dist/
SHOP_PROBE=an npx astro preview                   # Probe ansehen
npm run check:shop                                # ist die leere Vorlage im Shop wirklich zu laden?
```

**Der Schalter versteckt nichts im Repo.** `github.com/hackbert301009/skill-lens-web` ist öffentlich. Ein
Push macht Texte, Film und den Plan mit den Schulungen für alle lesbar, auch auf einem anderen Zweig und
auch mit `aus`. Der Schalter entscheidet nur, was auf der Website steht. Ein Push auf `main` ändert dazu
sofort die Website. Also erst pushen, wenn beides öffentlich sein darf.

Was die Website über Geld sagt, steht in `src/data/geld.mjs`. Mit `an` gilt dort der neue Vorschlag, mit
`aus` bleiben die Sätze wie bisher.

Erst wenn `check:shop` nichts meldet und die Liste darunter abgehakt ist, `SCHALTER` auf `an` stellen. Hier stehen nur Hinweise, keine
Preise und kein Bestellen. Film und Bilder liegen in `src/assets/shop/`.

`/material/korrekturen` ist auf den Blättern gedruckt. Mit dem Schalter leitet die Adresse zur Seite im Shop weiter. Einträge
pflegst du nur dort.

Die Sätze über Geld haben in `src/data/geld.mjs` einen eigenen Schalter `GELD`. Er muss vor dem ersten Brief an
Einrichtungen auf `an` stehen. Ansehen: `SHOP_PROBE=geld npm run build`.

## Hosting

Automatischer Build und Deploy nach GitHub Pages über
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) bei jedem Push auf `main`.
Die Custom-Domain wird über [`public/CNAME`](public/CNAME) gesetzt.

## Rechtliches

Impressum und Datenschutzerklärung sind unter `/impressum` und `/datenschutz` erreichbar.
Ein Projekt von Albert Heruth, siehe [hackbert.org](https://hackbert.org).
