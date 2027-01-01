"""Contact sheet of one game's photos, numbered. Run: python tools/photo-editor/sheet.py fsu out-folder   (needs Pillow)"""
import json,os,sys,io,urllib.request
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw
g,out=sys.argv[1],sys.argv[2];os.makedirs(out,exist_ok=True)
F=json.load(open(os.path.join(os.path.dirname(__file__),'library-2026.json')))[g]['photos']
def get(p):
    b,e=p[0].rsplit('.',1)
    try:return Image.open(io.BytesIO(urllib.request.urlopen(f'https://static.wixstatic.com/media/{b}~mv2.{e}/v1/fit/w_480,h_480,q_70/a.jpg',timeout=20).read())).convert('RGB')
    except Exception:return None
with ThreadPoolExecutor(10) as x:I=list(x.map(get,F))
for s in range(0,len(I),42):
    c=Image.new('RGB',(1610,1010),'#222');d=ImageDraw.Draw(c)
    for n,i in enumerate(I[s:s+42]):
        if not i:continue
        i.thumbnail((226,164));x,y=n%7*230,n//7*168;c.paste(i,(x,y));d.rectangle([x,y,x+30,y+12],fill='black');d.text((x+2,y),f'{s+n:03d}',fill='yellow')
    c.save(f'{out}/{g}-{s//42}.png')
print(len(F),'photos')
