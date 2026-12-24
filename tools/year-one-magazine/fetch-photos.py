#!/usr/bin/env python3
"""Download every non-held manifest photo (full original from static.wixstatic.com) into cache/orig/<KEY>.<ext>. Reads pixel sizes into cache/sizes.json."""
import json, os, sys, urllib.request, concurrent.futures as cf
from PIL import Image
here = os.path.dirname(os.path.abspath(__file__))
cache = os.environ.get('YO_CACHE', os.path.join(here, 'cache'))
os.makedirs(cache + '/orig', exist_ok=True)
m = json.load(open(os.path.join(here, 'photos.json')))['photos']
def get(kv):
    k, v = kv
    if v.get('hold'): return k, None
    dst = f"{cache}/orig/{k}.{v['ext']}"
    if not os.path.exists(dst):
        urllib.request.urlretrieve('https://static.wixstatic.com/media/' + v['wix'], dst)
    return k, dst
with cf.ThreadPoolExecutor(8) as ex: res = list(ex.map(get, m.items()))
sizes = {}
for k, p in res:
    if p: sizes[k] = Image.open(p).size
json.dump(sizes, open(cache + '/sizes.json', 'w'))
print(len(sizes), 'photos cached in', cache)
