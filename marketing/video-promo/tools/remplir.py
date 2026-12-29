#!/usr/bin/env python3
"""Efface des zones d'une capture en les remplissant à partir de leurs bords (remplissage harmonique) :
sert à faire la version « -bg » d'un écran (la page sans la carte qui va sortir), ou à effacer un nom, une photo,
un compteur avant d'y réécrire une donnée fictive.

  python3 -I remplir.py <entrée.png> <sortie.png> x0,y0,x1,y1 [x0,y0,x1,y1 ...]

Les rectangles sont en px de la capture (x1, y1 exclus). Le résultat est lisse : parfait sur un fond uni ou
dégradé, flou sur une photo (alors, recadrer ou repeindre une couleur unie à la place)."""
import os
import sys
import numpy as np
from PIL import Image

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _fill import harmonic_fill  # noqa: E402

src, dst, rects = sys.argv[1], sys.argv[2], sys.argv[3:]
im = Image.open(src)
alpha = im.getchannel('A') if im.mode == 'RGBA' else None
a = np.asarray(im.convert('RGB')).astype(np.float64)
m = np.zeros(a.shape[:2], bool)
for r in rects:
    x0, y0, x1, y1 = (int(v) for v in r.split(','))
    m[y0:y1, x0:x1] = True
out = Image.fromarray(np.clip(harmonic_fill(a, m) + 0.5, 0, 255).astype(np.uint8))
if alpha is not None:
    out.putalpha(alpha)
out.save(dst)
print('écrit', dst, f'({m.sum()} px remplis)')
