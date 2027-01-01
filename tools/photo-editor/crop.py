"""Wix link for a tight crop of a full-size original. No upload needed.
Run: python tools/photo-editor/crop.py fsu 36 0.56 0.43 0.48 1   (game, number, centre x, centre y, width, shape: 1 square, 1.78 wide, 0.8 tall)"""
import json,os,sys
g,n,cx,cy,w,r=sys.argv[1],int(sys.argv[2]),*map(float,sys.argv[3:7])
i,W,H=json.load(open(os.path.join(os.path.dirname(__file__),'library-2026.json')))[g]['photos'][n]
q=int(min(w*W,W,H*r));h=int(q/r);x=int(min(max(cx*W-q/2,0),W-q));y=int(min(max(cy*H-h/2,0),H-h));o=min(q,1500);b,e=i.rsplit('.',1)
if q<1000:print('WARNING: only',q,'pixels wide. Pick a closer photo.',file=sys.stderr)
print(f'https://static.wixstatic.com/media/{b}~mv2.{e}/v1/crop/x_{x},y_{y},w_{q},h_{h}/fill/w_{o},h_{int(o/r)},q_80/p.webp')
