# Copies the headshots we do not hold yet and writes photos.json (player name -> our own file). Run from the repo root.
import json,io,re,subprocess,unicodedata,os
from PIL import Image
D='deploy/roster-photos-20261223'
SRC={'football':'deploy/football-hub-20261223/sport-hub-football.js','womens-basketball':'deploy/no-outbound-links-20261218/bundles/sport-hub-womens-basketball.js','gymnastics':'deploy/no-outbound-links-20261218/bundles/sport-hub-gymnastics.js'}
out={}
for s,f in SRC.items():
    t=open(f).read();ro=json.JSONDecoder().raw_decode(t[t.find('/*SNAP*/')+8:])[0]['roster']
    m='sports-live/rosters/img/%s/manifest.json'%s;inv={v:k for k,v in json.load(open(m)).items()} if os.path.exists(m) else {}
    assert len({p['name'] for p in ro})==len(ro)
    o=out[s]={}
    for p in ro:
        if p['img'] in inv: o[p['name']]='sports-live/rosters/img/%s/%s'%(s,inv[p['img']]);continue
        n=re.sub('[^a-z0-9]+','-',unicodedata.normalize('NFKD',p['name']).encode('ascii','ignore').decode().lower().replace("'",'')).strip('-')
        dst='%s/img/%s-%s.webp'%(D,s,n)
        if not os.path.exists(dst):
            im=Image.open(io.BytesIO(subprocess.check_output(['curl','-sf','-m','25',p['img']]))).convert('RGB');w,h=im.size;c=min(w,h);x=(w-c)//2
            im.crop((x,0,x+c,c)).resize((128,128),Image.LANCZOS).save(dst,quality=82,method=6)
        o[p['name']]=dst
    print(s,len(ro),sum(v.startswith('sports-live') for v in o.values()))
json.dump(out,open(D+'/build/photos.json','w'),ensure_ascii=False,indent=0)
