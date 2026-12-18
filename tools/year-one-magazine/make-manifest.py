#!/usr/bin/env python3
"""Writes photos.json (the one place photos are swapped). Run once; edit photos.json by hand afterwards.
To swap in a full-size original: drop the file into originals/<KEY>.jpg (same key) or set "local" on the entry, then re-run build.mjs."""
import json, os
here = os.path.dirname(os.path.abspath(__file__))
cat = {}
for l in open(os.path.join(here, 'catalog.txt')):
    p = l.split(); 
    for t in p[1:]:
        n, h = t.split(':'); cat[f'{p[0]}-{n}'] = f'16b519_{h}~mv2.jpg'
for l in open(os.path.join(here, 'extras.txt')):
    k, f = l.split(); cat[k] = f
CHRIS = 'Photo by Chris Spears'
UAA = 'Photo: Florida Gators / floridagators.com'
used = {
 'FSU-69': (CHRIS, 'Cover cutout: Jon Sumrall (assigned 69/88)'),
 'FSU-68': (CHRIS, 'Cover night backdrop (assigned 68/88)'),
 'FSU-50': (CHRIS, 'assigned'), 'FSU-71': (CHRIS, 'assigned'),
 'FSU-43': (CHRIS, ''), 'FSU-7': (CHRIS, ''), 'FSU-10': (CHRIS, ''), 'FAU-7': (CHRIS, ''), 'FSU-53': (CHRIS, ''), 'FSU-6': (CHRIS, ''), 'FSU-11': (CHRIS, ''), 'FSU-24': (CHRIS, ''),
 'FAU-16': (CHRIS, 'assigned b7051dbf'), 'FAU-12': (CHRIS, 'assigned e89130b5'), 'FAU-17': (CHRIS, ''), 'FAU-1': (CHRIS, ''), 'FAU-26': (CHRIS, ''),
 'AUB-80': (CHRIS, 'assigned 48dff344'), 'AUB-101': (CHRIS, ''), 'AUB-86': (CHRIS, ''), 'AUB-85': (CHRIS, ''), 'AUB-89': (CHRIS, ''),
 'SC-27': (CHRIS, 'assigned 642f6f4c'), 'SC-9': (CHRIS, 'assigned 57bf6b10'), 'SC-24': (CHRIS, ''), 'SC-22': (CHRIS, ''),
 'UGA-39': (CHRIS, 'assigned d1f3b387'), 'UGA-34': (CHRIS, ''), 'UGA-38': (CHRIS, ''), 'UGA-47': (CHRIS, ''),
 'VAN-63': (CHRIS, 'assigned ed9f7f98'), 'VAN-38': (CHRIS, ''), 'VAN-48': (CHRIS, ''), 'VAN-35': (CHRIS, ''), 'VAN-12': (CHRIS, ''), 'VAN-80': (CHRIS, ''),
 'CAM-chris': (CHRIS, 'Only Chris Spears Campbell frame in the bin: 960x640'),
 'CAM-caruso': (UAA + ' (Ethan Caruso, UAA Communications)', 'No hi-res Chris frame for Campbell; UAA photo, credited'),
 'CAM-djuricich': (UAA + ' (Audrey Djuricich)', ''),
 'TEX-sack': (UAA + ' (Hannah White)', 'No Chris frames for Texas in the bin'),
 'TEX-gang': (UAA + ' (Hannah White)', ''), 'TEX-locker': (UAA + ' (Hannah White)', ''),
 'OKL-run': (UAA + ' (Emma Brugna)', 'No Chris frames for Oklahoma in the bin'),
 'OKL-tackle': (UAA + ' (Cassie Baker)', ''), 'OKL-pile': (UAA + ' (Victoria Riccobono)', ''),
 'UK-philo': (UAA, 'No Chris frames for Kentucky in the bin; credit per the story'),
 'UK-cel': (UAA, ''),
}
held = {
 'OLE-19': 'HELD: standing rule (Brenden, Nov. 8): no photos from the Sept. 26 Ole Miss game. Assigned 4d80d39e; flip hold to false only on his OK.',
 'OLE-34': 'HELD: same rule. Assigned 8bdb00bf.',
}
out = {'_readme': 'Swap photos here. Each key resolves to cache/orig/<KEY>.<ext>. Put a larger original at originals/<KEY>.<ext> (or set "local") and re-run build.mjs; dpi is recomputed. hold:true keeps a photo out of the book.', 'photos': {}}
for k, (credit, note) in used.items():
    f = cat[k]; ext = f.rsplit('.', 1)[1]
    out['photos'][k] = {'wix': f, 'ext': ext, 'credit': credit, 'note': note}
for k, note in held.items():
    f = cat[k]; out['photos'][k] = {'wix': f, 'ext': 'jpg', 'credit': CHRIS, 'hold': True, 'note': note}
json.dump(out, open(os.path.join(here, 'photos.json'), 'w'), indent=1)
print(len(out['photos']), 'photos')
