#!/usr/bin/env python3
"""Repère les à-coups d'un film rendu : différence moyenne d'une image à l'autre (basse résolution, gris).

  python3 -I motion.py <film.mp4> [diff.npy]

Un « saut » est une image qui change beaucoup plus que ses voisines (> 2,2 × la médiane locale).
Chaque saut listé doit être voulu (feuille qui monte vite, coupe, révélation) : le vérifier image par image
(`hyperframes snapshot --at` autour de l'instant). Un mouvement continu n'en produit pas."""
import subprocess
import sys
import numpy as np

src = sys.argv[1]
W, H = 180, 320
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-vf', f'scale={W}:{H}', '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], capture_output=True, check=True).stdout
fr = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.float32)
d = np.abs(np.diff(fr, axis=0)).mean(axis=(1, 2))
fps = 30
med = np.median(d)
print(f'{len(fr)} images, diff médiane {med:.2f}, p95 {np.percentile(d, 95):.2f}, max {d.max():.2f}')
k = 7
pad = np.pad(d, k, mode='edge')
loc = np.array([np.median(np.r_[pad[i:i + k], pad[i + k + 1:i + 2 * k + 1]]) for i in range(len(d))])
peaks = [(i, d[i], loc[i]) for i in range(len(d)) if d[i] > max(2.2 * loc[i], loc[i] + 1.5)]
for i, v, l in peaks:
    print(f'  saut {i / fps:6.2f}s -> {(i + 1) / fps:6.2f}s  diff {v:5.2f} (local {l:4.2f})')
np.save(sys.argv[2] if len(sys.argv) > 2 else 'diff.npy', d)
