import sys, os, urllib.request, concurrent.futures as cf
from PIL import Image, ImageDraw
cache = sys.argv[1]; game = sys.argv[2]; out = sys.argv[3]
lines = [l.split() for l in open(os.path.join(os.path.dirname(__file__), 'catalog.txt'))]
items = [t.split(':') for l in lines if l[0] == game for t in l[1:]]
os.makedirs(cache + '/thumb', exist_ok=True)
def get(it):
    n, h = it
    p = f'{cache}/thumb/{game}_{n}.jpg'
    if not os.path.exists(p):
        u = f'https://static.wixstatic.com/media/16b519_{h}~mv2.jpg/v1/fit/w_420,h_420,q_70/x.jpg'
        urllib.request.urlretrieve(u, p)
    return n, p
with cf.ThreadPoolExecutor(8) as ex: res = list(ex.map(get, items))
cols = 5; W = 420; H = 290
rows = (len(res) + cols - 1) // cols
sheet = Image.new('RGB', (cols * W, rows * H), 'white')
d = ImageDraw.Draw(sheet)
for i, (n, p) in enumerate(res):
    im = Image.open(p); im.thumbnail((W - 6, H - 6)); x = (i % cols) * W; y = (i // cols) * H
    sheet.paste(im, (x + 3, y + 3)); d.rectangle((x + 3, y + 3, x + 70, y + 26), fill='black'); d.text((x + 8, y + 8), game + ' ' + n, fill='yellow')
sheet.save(out, quality=72)
print(out, len(res))
