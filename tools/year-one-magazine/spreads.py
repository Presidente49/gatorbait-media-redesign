#!/usr/bin/env python3
"""Low-res reader spreads from the print PDF: cover alone, pp. 2-3 ... 46-47, back cover alone (bleed cropped to trim).
Writes <out>/gatorbait-year-one-spreads-preview.pdf and <out>/contact-sheet.jpg (all spreads, small).  Usage: spreads.py <print.pdf> <out dir>"""
import sys, os, subprocess, glob
from PIL import Image
pdf, out = sys.argv[1], sys.argv[2]
tmp = out + '/spread-png'; os.makedirs(tmp, exist_ok=True)
dpi = 72
subprocess.run(['pdftoppm', '-r', str(dpi), '-jpeg', '-jpegopt', 'quality=82', pdf, tmp + '/p'], check=True)
files = sorted(glob.glob(tmp + '/p-*.jpg'))
def trim(i):  # i is 1-based page; verso (even) has the extra .25in bleed on the left, recto on the right
    im = Image.open(files[i - 1]).convert('RGB'); s = dpi
    x0 = 0 if i % 2 else round(.25 * s); y0 = round(.125 * s)
    return im.crop((x0, y0, x0 + round(8.25 * s), y0 + round(10.75 * s)))
W, H = round(8.25 * dpi), round(10.75 * dpi)
spreads = []
spreads.append(trim(1))
for a in range(2, 48, 2):
    s = Image.new('RGB', (W * 2, H), (255, 255, 255)); s.paste(trim(a), (0, 0)); s.paste(trim(a + 1), (W, 0)); spreads.append(s)
spreads.append(trim(48))
spreads[0].save(out + '/gatorbait-year-one-spreads-preview.pdf', save_all=True, append_images=spreads[1:], resolution=dpi, quality=80)
# contact sheet: 5 columns of spreads, cover/back as single pages
th = 250; cols = 6
cells = [im.resize((round(im.width * th / im.height), th), Image.LANCZOS) for im in spreads]
rows = []; row = []; wsum = 0; maxw = 2600
for c in cells:
    if wsum + c.width > maxw and row: rows.append(row); row = []; wsum = 0
    row.append(c); wsum += c.width + 6
rows.append(row)
sheet = Image.new('RGB', (maxw + 6, len(rows) * (th + 6) + 6), (40, 40, 40))
for r, row in enumerate(rows):
    x = 6
    for c in row: sheet.paste(c, (x, 6 + r * (th + 6))); x += c.width + 6
sheet.save(out + '/contact-sheet.jpg', quality=78, optimize=True)
print(len(spreads), 'spreads;', sheet.size, os.path.getsize(out + '/contact-sheet.jpg') // 1024, 'KB sheet;', os.path.getsize(out + '/gatorbait-year-one-spreads-preview.pdf') // 1024, 'KB pdf')
