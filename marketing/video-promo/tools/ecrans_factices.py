#!/usr/bin/env python3
"""Écrans factices pour essayer le modèle avant d'avoir les vraies captures (et un masque de logo provisoire).

  python3 -I ecrans_factices.py <racine du projet> [--l 920] [--h 2000] [--nom MonApp] [--fond '#F7F3EE'] [--accent '#E4572E']

Écrit dans assets/screens/ : accueil.png (une grande carte, deux petites, un bouton « + » en bas à droite),
detail.png et detail-bg.png (la même page sans ses cartes), feuille.png (feuille du bas, transparente au-dessus,
bouton « Ajouter » en bas). Et assets/img/logo-mask.png : l'initiale du nom, noire sur fond transparent.
Les coordonnées utilisées par build.mjs (modèle) sont celles de ces écrans en 920×2000 : à remplacer par
celles des vraies captures."""
import os
import sys
from PIL import Image, ImageDraw, ImageFont


def arg(name, default, cast=str):
    return cast(sys.argv[sys.argv.index(name) + 1]) if name in sys.argv else default


def font(size, bold=True):
    for p in (['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'] if bold else []) + ['/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf']:
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


root = sys.argv[1]
Wd, Hd = arg('--l', 920, int), arg('--h', 2000, int)
NAME = arg('--nom', 'MonApp')
BG = arg('--fond', '#F7F3EE')
ACC = arg('--accent', '#E4572E')
INK, GREY, CARD = '#24202A', '#8C8590', '#FFFFFF'
sx, sy = Wd / 920, Hd / 2000  # tout est dessiné en 920×2000 puis mis à l'échelle
sd = os.path.join(root, 'assets', 'screens')
os.makedirs(sd, exist_ok=True)
os.makedirs(os.path.join(root, 'assets', 'img'), exist_ok=True)


def R(x, y, w, h):
    return [round(x * sx), round(y * sy), round((x + w) * sx), round((y + h) * sy)]


def status(d):
    d.text((round(70 * sx), round(38 * sy)), '9:41', fill=INK, font=font(round(38 * sy)))


def card(d, box, title, lines, color=CARD):
    x, y, w, h = box
    d.rounded_rectangle(R(x, y, w, h), radius=round(36 * sx), fill=color)
    d.text((round((x + 40) * sx), round((y + 36) * sy)), title, fill=INK, font=font(round(44 * sy)))
    for i, ln in enumerate(lines):
        d.text((round((x + 40) * sx), round((y + 106 + 52 * i) * sy)), ln, fill=GREY, font=font(round(34 * sy), bold=False))


def page(title, cards, fab=False):
    im = Image.new('RGB', (Wd, Hd), BG)
    d = ImageDraw.Draw(im)
    status(d)
    d.text((round(55 * sx), round(190 * sy)), title, fill=INK, font=font(round(84 * sy)))
    for c in cards:
        card(d, *c)
    if fab:
        d.ellipse(R(755, 1826, 110, 110), fill=ACC)
        d.text((round(810 * sx), round(1881 * sy)), '+', fill='white', font=font(round(80 * sy)), anchor='mm')
    return im


home_cards = [
    ((55, 435, 810, 700), 'Week-end à Lisbonne', ['12 → 14 mai · 3 personnes', '4 idées · 2 réservations', 'Prochaine étape : le tram 28']),
    ((55, 1170, 810, 260), 'Courses de la semaine', ['8 articles · 3 cochés']),
    ((55, 1460, 810, 260), 'Anniversaire de Léa', ['Samedi · 11 invités']),
]
page(NAME, home_cards, fab=True).save(os.path.join(sd, 'accueil.png'))
det_cards = [
    ((55, 380, 810, 400), 'Jour 1 · Alfama', ['Miradouro de Santa Luzia', 'Déjeuner : Taberna da Rua', 'Tram 28 jusqu’à Estrela']),
    ((55, 810, 810, 400), 'Jour 2 · Belém', ['Tour de Belém, 10 h', 'Pastéis de nata', 'Retour par le fleuve']),
    ((55, 1240, 810, 400), 'Jour 3 · Sintra', ['Train de 9 h 11', 'Palais de Pena', 'Dîner tous ensemble']),
]
page('Le programme', det_cards).save(os.path.join(sd, 'detail.png'))
page('Le programme', []).save(os.path.join(sd, 'detail-bg.png'))

# Feuille du bas : transparente au-dessus de son bord haut (la page reste visible, assombrie)
sh = Image.new('RGBA', (Wd, Hd), (0, 0, 0, 0))
d = ImageDraw.Draw(sh)
top = 900
d.rounded_rectangle(R(0, top, 920, 2000 - top + 60), radius=round(56 * sx), fill=BG)
d.rounded_rectangle(R(410, top + 20, 100, 12), radius=round(6 * sx), fill='#D5D0CC')
d.text((round(55 * sx), round((top + 80) * sy)), 'Nouvelle idée', fill=INK, font=font(round(60 * sy)))
d.rounded_rectangle(R(55, top + 200, 810, 330), radius=round(28 * sx), fill=CARD)
d.text((round(95 * sx), round((top + 240) * sy)), 'Dîner sur les toits, jour 2', fill=INK, font=font(round(38 * sy), bold=False))
d.rounded_rectangle(R(55, 1776, 810, 118), radius=round(27.5 * sx), fill=ACC)
d.text((round(460 * sx), round(1835 * sy)), 'Ajouter', fill='white', font=font(round(42 * sy)), anchor='mm')
sh.save(os.path.join(sd, 'feuille.png'))

# Masque du logo : l'initiale, noire sur transparent (le moteur la remplit de noir sur la tuile blanche finale)
m = Image.new('RGBA', (512, 512), (0, 0, 0, 0))
ImageDraw.Draw(m).text((256, 270), NAME[0].upper(), fill=(0, 0, 0, 255), font=font(400), anchor='mm')
m.save(os.path.join(root, 'assets', 'img', 'logo-mask.png'))
print(f'écrans factices {Wd}×{Hd} dans {sd} ; masque de logo dans assets/img/logo-mask.png')
