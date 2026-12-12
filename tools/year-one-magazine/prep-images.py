#!/usr/bin/env python3
"""Web-resolution working copies: cache/web/<KEY>.jpg, longest side capped at 4200 px (never upsampled), q92.
Source = originals/<KEY>.* when present (Chris's full-size files), else cache/orig/<KEY>.<ext>. Writes cache/web-sizes.json with the SOURCE pixel size used for dpi math."""
import json, os
from PIL import Image
here = os.path.dirname(os.path.abspath(__file__))
cache = os.environ.get('YO_CACHE', os.path.join(here, 'cache'))
os.makedirs(cache + '/web', exist_ok=True)
photos = json.load(open(os.path.join(here, 'photos.json')))['photos']
sizes = {}
for k, v in photos.items():
    if v.get('hold'): continue
    ov = [f'{here}/originals/{k}.{e}' for e in ('jpg', 'jpeg', 'png', 'tif', 'tiff') if os.path.exists(f'{here}/originals/{k}.{e}')]
    if v.get('local') and os.path.exists(v['local']): ov = [v['local']]
    src = ov[0] if ov else f"{cache}/orig/{k}.{v['ext']}"
    im = Image.open(src); sizes[k] = list(im.size); im = im.convert('RGB')
    if max(im.size) > 4200:
        r = 4200 / max(im.size); im = im.resize((round(im.width * r), round(im.height * r)), Image.LANCZOS)
    im.save(f'{cache}/web/{k}.jpg', quality=92, optimize=True, subsampling=0)
json.dump(sizes, open(cache + '/web-sizes.json', 'w'))
print(len(sizes), 'web copies')
