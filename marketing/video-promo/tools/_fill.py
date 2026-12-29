# Remplissage harmonique (Laplace) d’une zone masquée, numpy seul, par pyramide (multigrille). Utilisé par remplir.py.
# Harmonic (Laplace) fill of a masked region, numpy only, multigrid pyramid.
import numpy as np

def _jacobi(x, mask, iters):
    for _ in range(iters):
        p = np.pad(x, ((1, 1), (1, 1), (0, 0)), mode='edge')
        avg = (p[:-2, 1:-1] + p[2:, 1:-1] + p[1:-1, :-2] + p[1:-1, 2:]) * 0.25
        x[mask] = avg[mask]
    return x

def harmonic_fill(img, mask, min_size=12, iters=80):
    """img: HxWxC float; mask: HxW bool, True = to fill."""
    H, W = mask.shape
    if min(H, W) <= min_size:
        x = img.copy()
        known = ~mask
        x[mask] = img[known].mean(axis=0) if known.any() else 0
        return _jacobi(x, mask, 3000)
    H2, W2 = (H + 1) // 2, (W + 1) // 2
    ip = np.pad(img, ((0, H2 * 2 - H), (0, W2 * 2 - W), (0, 0)), mode='edge')
    kp = np.pad((~mask).astype(np.float64), ((0, H2 * 2 - H), (0, W2 * 2 - W)), mode='edge')
    w = kp.reshape(H2, 2, W2, 2).sum(axis=(1, 3))
    s = (ip * kp[..., None]).reshape(H2, 2, W2, 2, -1).sum(axis=(1, 3))
    small_mask = w == 0  # un bloc n'est inconnu que s'il l'est en entier
    small_img = np.where(w[..., None] > 0, s / np.maximum(w[..., None], 1e-9), 0)
    small = harmonic_fill(small_img, small_mask, min_size, iters)
    up = np.repeat(np.repeat(small, 2, axis=0), 2, axis=1)[:H, :W]
    x = img.copy()
    x[mask] = up[mask]
    return _jacobi(x, mask, iters)

def fill_small(img, mask, iters=4000):
    """Petite zone : Jacobi direct, départ = moyenne du connu."""
    x = img.copy()
    x[mask] = img[~mask].mean(axis=0)
    return _jacobi(x, mask, iters)
