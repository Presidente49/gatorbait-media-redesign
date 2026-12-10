#!/usr/bin/env python3
"""Dead-space check on rendered page PNGs: flags any 1.0 x 1.0 in. window of blank paper or white (flat light fill with no photo, type or rule).
Usage: deadspace.py <png dir> -> prints page numbers + rough location of flat windows (inches from the page's top-left)."""
import sys, glob, numpy as np
from PIL import Image
from scipy.ndimage import uniform_filter
files = sorted(glob.glob(sys.argv[1] + '/p-*.png'))
bad = {}
for i, f in enumerate(files, 1):
    im = Image.open(f).convert('L'); w, h = im.size
    dpi = w / 8.5; s = 20 / dpi
    sm = im.resize((int(w * s), int(h * s)), Image.BILINEAR); a = np.asarray(sm, dtype=float)
    k = 20  # 1.0 in at 20 dpi
    m = uniform_filter(a, k); m2 = uniform_filter(a * a, k); sd = np.sqrt(np.maximum(m2 - m * m, 0))
    flat = (sd < 2.0) & (m > 225)   # blank paper / white (flat dark and colour blocks are design fields, checked by eye)
    flat[:k // 2, :] = False; flat[-k // 2:, :] = False; flat[:, :k // 2] = False; flat[:, -k // 2:] = False
    ys, xs = np.where(flat)
    if len(ys):
        bad[i] = (len(ys), round(xs.mean() / 20, 1), round(ys.mean() / 20, 1))
for p, (n, x, y) in bad.items(): print(f'p{p}: flat windows {n} near x={x}in y={y}in')
print('pages flagged:', len(bad))
