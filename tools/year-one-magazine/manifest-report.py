#!/usr/bin/env python3
"""Writes PHOTO-MANIFEST.md from photos.json + the last render's preflight-dom.json (pages, dpi). Usage: manifest-report.py <out dir>"""
import json, os, sys
here = os.path.dirname(os.path.abspath(__file__))
out = sys.argv[1]
ph = json.load(open(here + '/photos.json'))['photos']
dom = json.load(open(out + '/preflight-dom.json'))
sizes = json.load(open(os.environ.get('YO_CACHE', here + '/cache') + '/web-sizes.json'))
pages = {}
for d in dom['dpi']: pages.setdefault(d['key'].replace(' (cutout)', ''), []).append((d['p'], d['dpi'], 'cutout' if 'cutout' in d['key'] else 'photo'))
L = ['# Photo manifest: GatorBait: Year One\n', 'Source of truth: `photos.json`. Every photo is downloaded from the production Wix media bin as the original served at `static.wixstatic.com/media/<id>`; swap in a larger original by dropping `originals/<KEY>.jpg` (or setting `"local"`) and re-running the build. `hold: true` keeps a photo out of the book.\n',
     '| Key | Wix media id | Source px | Credit printed | Pages (dpi at printed size) | Note |', '|---|---|---|---|---|---|']
for k, v in ph.items():
    sz = 'x'.join(map(str, sizes.get(k, []))) or 'not downloaded'
    pg = ', '.join(f'p{p} ({dpi}{" cutout" if t == "cutout" else ""})' for p, dpi, t in sorted(pages.get(k, []))) or ('HELD' if v.get('hold') else 'spare (not placed)')
    L.append(f"| {k} | `{v['wix']}` | {sz} | {v['credit']} | {pg} | {v.get('note', '')} |")
open(here + '/PHOTO-MANIFEST.md', 'w').write('\n'.join(L) + '\n')
print(len(ph), 'rows')
