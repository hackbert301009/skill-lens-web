# PDF-Dateien neu erzeugen

`public/downloads/` enthält zwei PDFs. Sie entstehen aus Seiten dieser Website, nur auf macOS:

```bash
npm run build && npm run preview     # in einem zweiten Fenster laufen lassen
swift scripts/pdf/html2pdf.swift http://localhost:4321/datenschutz/ public/downloads/skill-lens-datenschutzerklaerung.pdf
```

Nach jeder Änderung an der Seite das PDF neu erzeugen, sonst sagen beide Verschiedenes.
