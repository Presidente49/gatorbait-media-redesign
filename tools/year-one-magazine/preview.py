#!/usr/bin/env python3
"""Render the PDF to PNGs (pdftoppm) and build montages. Usage: preview.py <pdf> <outdir> [dpi]"""
import subprocess, sys, os, glob
from PIL import Image
pdf, out = sys.argv[1], sys.argv[2]; dpi = sys.argv[3] if len(sys.argv) > 3 else '70'
os.makedirs(out + '/png', exist_ok=True)
subprocess.run(['pdftoppm', '-r', dpi, '-png', pdf, out + '/png/p'], check=True)
files = sorted(glob.glob(out + '/png/p-*.png'))
print(len(files), 'pages', Image.open(files[0]).size)
def sheet(idx, name, cols):
    ims = [Image.open(files[i - 1]) for i in idx]
    w, h = ims[0].size; rows = (len(ims) + cols - 1) // cols
    s = Image.new('RGB', (cols * (w + 8) + 8, rows * (h + 8) + 8), (60, 60, 60))
    for k, im in enumerate(ims): s.paste(im, (8 + (k % cols) * (w + 8), 8 + (k // cols) * (h + 8)))
    s.save(f'{out}/{name}.jpg', quality=82); return s.size
if __name__ == '__main__':
    for a in range(1, 49, 8):
        print(sheet(list(range(a, min(a + 8, 49))), f'sheet_{a:02d}', 4))
