#!/usr/bin/env python3
"""Preflight report for the print PDF. Usage: preflight.py <out dir>   (needs out/gatorbait-year-one-print.pdf, preflight-dom.json from render.mjs, prev/png from preview.py)
Checks: page count, page size incl. bleed, fonts embedded (pdffonts), per-image dpi at printed size, text overflow / safe zone (DOM), blank-paper dead space (pixels)."""
import json, subprocess, sys, os, glob, re
out = sys.argv[1]
pdf = out + '/gatorbait-year-one-print.pdf'
dom = json.load(open(out + '/preflight-dom.json'))
info = subprocess.run(['pdfinfo', pdf], capture_output=True, text=True).stdout
fonts = subprocess.run(['pdffonts', pdf], capture_output=True, text=True).stdout.splitlines()[2:]
pages = int(re.search(r'Pages:\s+(\d+)', info).group(1)); size = re.search(r'Page size:\s+(.*)', info).group(1)
emb = [l for l in fonts if l.split()[-5] == 'no'] if fonts else []
sizemb = os.path.getsize(pdf) / 1e6
low = sorted([d for d in dom['dpi'] if d['dpi'] < 300], key=lambda d: d['dpi'])
dead = subprocess.run([sys.executable, os.path.join(os.path.dirname(__file__), 'deadspace.py'), out + '/prev/png'], capture_output=True, text=True).stdout.strip().splitlines()
L = []
L.append('# Preflight: GatorBait: Year One\n')
L.append(f'- Pages: **{pages}** (required: 48, multiple of 4 for saddle stitch): {"PASS" if pages == 48 else "FAIL"}')
L.append(f'- Page size: **{size}** = 8.5 x 11 in (MagCloud PDF size = 8.25 x 10.75 in trim + bleed): {"PASS" if "612 x 792" in size else "FAIL"}')
L.append(f'- File size: **{sizemb:.0f} MB** (MagCloud limit 300 MB): {"PASS" if sizemb < 300 else "FAIL"}')
L.append(f'- Fonts: {len(fonts)} font objects, not embedded: **{len(emb)}**: {"PASS" if not emb else "FAIL"}')
L.append(f'- Broken images: **{len(dom["broken"])}**; failed requests: **{len(dom["requestErrors"])}**')
L.append(f'- Text overflow (DOM measurement of every story container, text nodes included): **{len(dom["overflow"])}** {"PASS" if not dom["overflow"] else dom["overflow"]}')
L.append(f'- Text inside the 0.25 in safe zone (MagCloud safe zone 7.75 x 10.25 in): violations **{len(dom["unsafe"])}** {"PASS" if not dom["unsafe"] else dom["unsafe"]}')
L.append(f'- Images placed: **{len(dom["dpi"])}**; under 300 dpi at printed size: **{len(low)}**')
L.append('\n## Images under 300 dpi at printed size (swap in full-size originals: see README)\n')
L.append('| Page | Photo key | Source px | Effective dpi | Printed size (in) |\n|---|---|---|---|---|')
for d in low: L.append(f'| {d["p"]} | {d["key"]} | {d["src"]} | {d["dpi"]} | {d["wIn"]} x {d["hIn"]} |')
L.append('\n## Blank-paper check (rendered pages)\n')
L.append('Windows of flat light paper at least 1 x 1 in (designed margins and rules count; review by eye). ' + (dead[-1] if dead else ''))
L.append('\n```\n' + '\n'.join(dead) + '\n```')
L.append('\n## Fonts (pdffonts)\n\n```\n' + '\n'.join(fonts) + '\n```')
open(out + '/PREFLIGHT.md', 'w').write('\n'.join(L) + '\n')
print('\n'.join(L[:12]))
