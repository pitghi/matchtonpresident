#!/usr/bin/env python3
"""Superpose l'interface Instagram Reels (zones recouvertes, approximatives) sur des images du film.

  python3 -I igcheck.py <film.mp4> <sortie.png> t1 t2 ...        # images extraites du MP4 rendu
  python3 -I igcheck.py <dossier de snapshots> <sortie.png>       # PNG de `hyperframes snapshot` (avant le rendu)

Zones (1080×1920, plein écran), mesurées sur l'app Instagram : en-tête « Reels » en haut, colonne de boutons
à droite, compte + légende + musique en bas à gauche, barre d'onglets tout en bas. Pointillés bleus : marge
prudente de Meta pour les pubs Reels (14 % en haut, 35 % en bas, 6 % sur les côtés).
Ce qui compte doit rester hors du rouge : titres, éléments sortis, taps, carton final."""
import glob
import io
import os
import re
import subprocess
import sys
from PIL import Image, ImageDraw, ImageFont


def font(size):
    for p in ['/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', '/System/Library/Fonts/Supplemental/Arial.ttf', '/Library/Fonts/Arial.ttf']:
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


F, Fs = font(30), font(44)
ZONES = [  # (x0, y0, x1, y1, libellé)
    (0, 0, 1080, 210, 'en-tête Reels'),
    (955, 1040, 1080, 1770, ''),            # colonne de boutons
    (0, 1545, 930, 1775, 'compte · légende · son'),
    (0, 1775, 1080, 1920, 'onglets'),
]


def frames(src, times):
    if os.path.isdir(src):
        files = glob.glob(os.path.join(src, '*.png'))
        key = lambda f: float(re.search(r'at-([0-9.]+)s', f).group(1)) if re.search(r'at-([0-9.]+)s', f) else 0
        for f in sorted(files, key=key):
            yield key(f), Image.open(f).convert('RGBA').resize((1080, 1920))
        return
    for t in times:
        png = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(t), '-i', src, '-frames:v', '1', '-f', 'image2pipe', '-vcodec', 'png', '-'],
                             capture_output=True, check=True).stdout
        yield t, Image.open(io.BytesIO(png)).convert('RGBA')


def main():
    src, out, times = sys.argv[1], sys.argv[2], [float(t) for t in sys.argv[3:]]
    tiles = []
    for t, im in frames(src, times):
        ov = Image.new('RGBA', im.size, (0, 0, 0, 0))
        d = ImageDraw.Draw(ov)
        for x0, y0, x1, y1, lab in ZONES:
            d.rectangle([x0, y0, x1, y1], fill=(220, 30, 60, 95), outline=(220, 30, 60, 230), width=4)
            if lab:
                d.text((x0 + 18, y0 + 12), lab, fill=(255, 255, 255, 255), font=F)
        for x in range(0, 1080, 40):  # 65 % (Meta, pubs)
            d.line([x, 1248, x + 22, 1248], fill=(30, 60, 220, 255), width=5)
        for y in range(269, 1248, 40):  # côtés 6 %
            d.line([65, y, 65, y + 22], fill=(30, 60, 220, 200), width=3)
            d.line([1015, y, 1015, y + 22], fill=(30, 60, 220, 200), width=3)
        im = Image.alpha_composite(im, ov).convert('RGB')
        ImageDraw.Draw(im).text((24, 1180), f'{t:.2f} s', fill=(30, 60, 220), font=Fs)
        tiles.append(im.resize((540, 960)))
    if not tiles:
        sys.exit('aucune image')
    cols = min(len(tiles), 4)
    rows = (len(tiles) + cols - 1) // cols
    sheet = Image.new('RGB', (cols * 540, rows * 960), 'white')
    for i, tl in enumerate(tiles):
        sheet.paste(tl, ((i % cols) * 540, (i // cols) * 960))
    sheet.save(out)
    print('ok', out, f'({len(tiles)} images)')


if __name__ == '__main__':
    main()
