"""Export the YouTube art from the rendered masters, write manifest.json and the per-channel QA contact sheets.

Usage (after render.mjs):  python3 deploy/yt-art-20261204/export.py
Reads masters from $YT_MASTERS (same default as render.mjs). Masters of 3,000,000 bytes or less are copied into out/;
bigger ones stay in the masters folder (render.mjs rebuilds them).
"""
import json, os, shutil, subprocess, sys
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
OUT, QA = os.path.join(HERE, 'out'), os.path.join(HERE, 'qa')
MASTERS = os.environ.get('YT_MASTERS', '/tmp/claude-0/-home-user-gatorbait-media-redesign/cd3b0a89-2678-5856-96f6-cbc2d6d437c6/scratchpad/yt-art-20261204/masters')
os.makedirs(OUT, exist_ok=True); os.makedirs(QA, exist_ok=True)
PIECES = json.loads(subprocess.check_output(['node', '-e', "process.stdout.write(JSON.stringify(require(process.argv[1])))", os.path.join(HERE, 'templates/pieces.js')]))
CAP = {'cover': 2 * 1024 * 1024, 'podcast': 2 * 1024 * 1024, 'banner': 6 * 1024 * 1024, 'icon': None}
CHANNEL = {'tbms': 'The Buddy Martin Show', 'gbmtv': 'GatorBait Media TV', 'gatorarchives': 'Florida Gators History | Gator Archives'}
LOGO = 'd3cfa5_db06a79d17c64cdc8613af61c86ce1ed~mv2.jpg'


def save_jpg(img, path, cap):
    for q in (92, 90, 88, 85, 82, 78):
        img.convert('RGB').save(path, 'JPEG', quality=q, optimize=True, progressive=True, subsampling=0 if q >= 88 else 2)
        if cap is None or os.path.getsize(path) < cap:
            return q
    raise SystemExit('cannot get %s under cap' % path)


manifest, problems = [], []
for p in PIECES:
    base = 'tbms_podcast' if p['kind'] == 'podcast' else p['id']
    mpath = os.path.join(MASTERS, base + '_master.png')
    m = Image.open(mpath)
    k = p['kind']
    expect = {'cover': (2560, 1440), 'banner': (2560, 1440), 'podcast': (2000, 2000), 'icon': (1600, 1600)}[k]
    if m.size != expect:
        problems.append('%s master is %s, expected %s' % (base, m.size, expect))
    if k == 'cover':
        ename = base + '_1280x720.jpg'; q = save_jpg(m.resize((1280, 720), Image.LANCZOS), os.path.join(OUT, ename), CAP[k])
    elif k == 'podcast':
        ename = 'tbms_podcast_1080x1080.jpg'; q = save_jpg(m.resize((1080, 1080), Image.LANCZOS), os.path.join(OUT, ename), CAP[k])
    elif k == 'banner':
        ename = p['channel'] + '_banner_2560x1440.jpg'; q = save_jpg(m, os.path.join(OUT, ename), CAP[k])
    else:
        ename = p['channel'] + '_icon_800x800.png'; q = None
        m.resize((800, 800), Image.LANCZOS).convert('RGB').save(os.path.join(OUT, ename), 'PNG', optimize=True)
    ebytes = os.path.getsize(os.path.join(OUT, ename))
    mbytes = os.path.getsize(mpath)
    mname = os.path.basename(mpath)
    committed = mbytes <= 3_000_000
    if committed:
        shutil.copyfile(mpath, os.path.join(OUT, mname))
    elif os.path.exists(os.path.join(OUT, mname)):
        os.remove(os.path.join(OUT, mname))
    eimg = Image.open(os.path.join(OUT, ename))
    if CAP[k] and ebytes >= CAP[k]:
        problems.append('%s is %d bytes, over cap' % (ename, ebytes))
    ph = p.get('photo')
    imagery = ('Chris Spears photo, "11.27.26 Florida football vs FSU (csp5) (%d of 88)", Wix media %s' % (ph['n'], ph['id'])) if ph else 'typography + texture'
    if p.get('subject') == 'logo':
        imagery = 'typography + texture + The Buddy Martin Show logo (Wix media %s)' % LOGO
    elif p['channel'] == 'tbms':
        imagery += '; show logo plate (Wix media %s)' % LOGO
    if k == 'icon':
        imagery = 'typography + texture (original %s mark)' % ('GB monogram' if p['channel'] == 'gbmtv' else 'archive "A" seal')
    manifest.append({
        'piece': p['id'], 'channel': p['channel'], 'channel_name': CHANNEL[p['channel']], 'kind': k,
        'words': p['words'], 'line_breaks': [' '.join(x) for x in p['lines']] if k != 'icon' else None,
        'small_line': p.get('small'), 'imagery': imagery, 'photo_id': ph['id'] if ph else None,
        'photo_credit': 'Chris Spears' if ph else None,
        'master': {'file': mname, 'size': list(m.size), 'bytes': mbytes, 'committed': committed,
                   'location': 'out/' + mname if committed else 'not committed (over 3,000,000 bytes); rebuild with render.mjs'},
        'export': {'file': ename, 'size': list(eimg.size), 'bytes': ebytes, 'format': 'JPEG q%d' % q if q else 'PNG'},
    })

json.dump({'job': 'GatorBait YouTube art, ordered by Brenden Dec. 3, 2026; built Dec. 4, 2026',
           'made_with': 'HTML/CSS/inline SVG rendered in Playwright Chromium (render.mjs), exported with Pillow (export.py). No AI image generators or third-party design tools.',
           'fonts': 'Barlow Condensed 800/900 and Barlow 500/600 from Google Fonts; document.fonts.check and loaded-face checks pass before every screenshot.',
           'palette': ['#0A1633', '#0021A5', '#FA4616', '#FFFFFF'],
           'pieces': manifest}, open(os.path.join(HERE, 'manifest.json'), 'w'), indent=2)

# ---- contact sheets ----
try:
    FONT = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 22)
except Exception:
    FONT = ImageFont.load_default()


def circle(img, d):
    im = img.resize((d, d), Image.LANCZOS).convert('RGBA')
    mask = Image.new('L', (d * 4, d * 4), 0); ImageDraw.Draw(mask).ellipse((0, 0, d * 4 - 1, d * 4 - 1), fill=255)
    im.putalpha(mask.resize((d, d), Image.LANCZOS)); return im


for ch in CHANNEL:
    rows = []
    for e in [x for x in manifest if x['channel'] == ch]:
        full = Image.open(os.path.join(OUT, e['export']['file'])).convert('RGB')
        k = e['kind']
        if k == 'cover':
            phones = [('phone 320x180', full.resize((320, 180), Image.LANCZOS))]
        elif k == 'podcast':
            phones = [('phone 180x180', full.resize((180, 180), Image.LANCZOS))]
        elif k == 'banner':
            cx, cy = (2560 - 1546) // 2, (1440 - 423) // 2
            phones = [('mobile 1546x423 crop @390w', full.crop((cx, cy, cx + 1546, cy + 423)).resize((390, 107), Image.LANCZOS)),
                      ('TV/desktop safe area 1235x338 @390w', full.crop(((2560 - 1235) // 2, (1440 - 338) // 2, (2560 + 1235) // 2, (1440 + 338) // 2)).resize((390, 107), Image.LANCZOS))]
        else:
            phones = [('98px circle on navy', circle(full, 98)), ('98px circle on white', circle(full, 98)), ('48px circle', circle(full, 48))]
        rows.append((e, full, phones))
    W = max(r[1].width for r in rows) + 460
    H = sum(r[1].height + 70 for r in rows) + 40
    sheet = Image.new('RGB', (W, H), (34, 34, 38)); dr = ImageDraw.Draw(sheet); y = 20
    for e, full, phones in rows:
        dr.text((20, y), '%s  |  %s  |  %s  |  %d bytes' % (e['export']['file'], 'x'.join(map(str, e['export']['size'])), e['imagery'][:70], e['export']['bytes']), fill=(235, 235, 235), font=FONT)
        y += 40; sheet.paste(full, (20, y))
        if e['kind'] == 'banner':  # outline the safe area on the full-size view
            sx, sy = 20 + (2560 - 1235) // 2, y + (1440 - 338) // 2
            dr.rectangle((sx, sy, sx + 1235, sy + 338), outline=(0, 255, 120), width=3)
            mx, my = 20 + (2560 - 1546) // 2, y + (1440 - 423) // 2
            dr.rectangle((mx, my, mx + 1546, my + 423), outline=(255, 230, 0), width=2)
        px, py = full.width + 50, y
        for label, im in phones:
            dr.text((px, py), label, fill=(200, 200, 200), font=FONT); py += 30
            if 'white' in label:
                dr.rectangle((px - 6, py - 6, px + im.width + 6, py + im.height + 6), fill=(255, 255, 255))
            sheet.paste(im, (px, py), im if im.mode == 'RGBA' else None); py += im.height + 24
        y += full.height + 30
    sheet.save(os.path.join(QA, ch + '_sheet.png'), optimize=True)

print(json.dumps([(x['export']['file'], x['export']['bytes'], x['master']['bytes'], x['master']['committed']) for x in manifest], indent=0))
if problems:
    print('PROBLEMS:', problems); sys.exit(1)
