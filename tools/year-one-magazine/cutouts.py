#!/usr/bin/env python3
"""Subject cutouts (rembg isnet-general-use, local, no upload) for text-wrap devices and the cover.
Writes cache/cut/<KEY>.png (cropped to subject) and <KEY>.json: wrap profile = per-row left/right extents (0..1)
that build.mjs turns into CSS shape-outside polygons. Source photos are authentic Chris Spears frames; only the background is removed."""
import json, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage
from rembg import remove, new_session
here = os.path.dirname(os.path.abspath(__file__))
cache = os.environ.get('YO_CACHE', os.path.join(here, 'cache'))
os.makedirs(cache + '/cut', exist_ok=True)
keys = sys.argv[1:] or ['FSU-69', 'AUB-101', 'VAN-38', 'SC-9', 'FAU-17', 'UGA-34']
photos = json.load(open(os.path.join(here, 'photos.json')))['photos']
sess = new_session('isnet-general-use')
for k in keys:
    ov = [f"{here}/originals/{k}.{e}" for e in ('jpg', 'jpeg', 'png', 'tif', 'tiff') if os.path.exists(f"{here}/originals/{k}.{e}")]
    src = ov[0] if ov else f"{cache}/orig/{k}.{photos[k]['ext']}"
    if os.path.exists(f'{cache}/cut/{k}.png') and '--force' not in os.environ.get('YO_ARGS', ''):
        continue
    im = Image.open(src).convert('RGB')
    out = remove(im, session=sess)
    a = np.array(out.getchannel('A'))
    lab, n = ndimage.label(a > 40)
    if n > 1:
        sizes = ndimage.sum(a > 40, lab, range(1, n + 1)); keep = 1 + int(np.argmax(sizes))
        mask = (lab == keep)
        mask = ndimage.binary_dilation(mask, iterations=6)
        a = np.where(mask, a, 0).astype('uint8')
        out.putalpha(Image.fromarray(a))
    bb = out.getchannel('A').point(lambda v: 255 if v > 40 else 0).getbbox()
    out = out.crop(bb); out.save(f'{cache}/cut/{k}.png')
    A = np.array(out.getchannel('A')) > 40
    h, w = A.shape; rows = 48; prof = []
    for r in range(rows):
        band = A[int(r * h / rows):int((r + 1) * h / rows) + 1]
        cols = np.where(band.any(axis=0))[0]
        prof.append([float(cols[0] / w), float((cols[-1] + 1) / w)] if len(cols) else [0.5, 0.5])
    json.dump({'w': w, 'h': h, 'bbox': bb, 'rows': prof}, open(f'{cache}/cut/{k}.json', 'w'))
    print(k, out.size)
