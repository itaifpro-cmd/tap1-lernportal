"""
Prüfungs-PDFs (Scans) in Seitenbilder umwandeln – nur lokal.

    python -X utf8 scripts/pruefungen-seiten.py [quelle] [ziel]

Standard: quelle = quellen/pruefungen/pdf, ziel = quellen/pruefungen/seiten
Beide Ordner sind per .gitignore ausgeschlossen. Echte IHK-Prüfungen kommen nie ins Repo.

Ergebnis:
  seiten/<id>/01.webp, 02.webp, …
  seiten/manifest.json   – Liste der Dateien mit Titel, Art, Jahr, Saison und Seitenzahl
  seiten/<gruppe>.struktur.json (optional, von Hand) – Aufgaben, Teilaufgaben, Punkte, Seiten

Der Vite-Plugin `pruefungenPlugin` in vite.config.ts liefert den Ordner im Dev-Modus aus.
"""
import io
import json
import re
import sys
from pathlib import Path

import pypdf
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / 'quellen/pruefungen/pdf'
DST = Path(sys.argv[2]) if len(sys.argv) > 2 else ROOT / 'quellen/pruefungen/seiten'
WIDTH = 1400  # px – gut lesbar, klein genug fürs Handy


def meta(name: str):
    n = name.lower()
    season = 'Frühjahr' if re.search(r'fr(ü|ue|u)hjahr', n) else 'Herbst' if 'herbst' in n else None
    m = re.search(r'(20\d{2})', n)
    year = int(m.group(1)) if m else None
    kind = 'loesung' if re.search(r'l(ö|oe|o)sung', n) else 'aufgaben'
    group = f"ap1-{year}-{'fruehjahr' if season == 'Frühjahr' else 'herbst'}"
    return {
        'id': f'{group}-{kind}',
        'group': group,
        'year': year,
        'season': season,
        'kind': kind,
        'title': f'AP1 {season} {year}',
    }


def page_image(page, rendered: Path) -> Image.Image:
    # Vorher mit scripts/pdf-rendern.ps1 gerenderte Seite (für Text-PDFs ohne Scanbild)
    if rendered.exists():
        return Image.open(rendered).convert('L')
    imgs = list(page.images)
    if not imgs:
        raise RuntimeError(f'Seite ohne Scanbild – erst rendern: scripts/pdf-rendern.ps1 <pdf> {rendered.parent}')
    img = max(imgs, key=lambda i: i.image.size[0] * i.image.size[1]).image
    return img.convert('L')


def main():
    DST.mkdir(parents=True, exist_ok=True)
    out = []
    for pdf in sorted(SRC.glob('*.pdf')):
        m = meta(pdf.stem)
        folder = DST / m['id']
        folder.mkdir(exist_ok=True)
        reader = pypdf.PdfReader(str(pdf))
        for i, page in enumerate(reader.pages, 1):
            target = folder / f'{i:02d}.webp'
            if target.exists():
                continue
            img = page_image(page, folder / f'{i:02d}.png')
            if img.width > WIDTH:
                img = img.resize((WIDTH, round(img.height * WIDTH / img.width)), Image.LANCZOS)
            img.save(target, 'WEBP', quality=62, method=6)
        m['pages'] = len(reader.pages)
        m['file'] = pdf.name
        out.append(m)
        print(f"{m['id']}: {m['pages']} Seiten")
    (DST / 'manifest.json').write_text(json.dumps({'version': 1, 'files': out}, ensure_ascii=False, indent=2), 'utf-8')
    total = sum(p.stat().st_size for p in DST.rglob('*.webp'))
    print(f'{len(out)} Dateien, {total / 1024 / 1024:.1f} MB Bilder → {DST}')


if __name__ == '__main__':
    main()
