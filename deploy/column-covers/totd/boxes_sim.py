#!/usr/bin/env python3
"""Show a finished cover in each front-page box, as measured live on Dec. 17, 2026.
Usage: python3 boxes_sim.py cover.jpg boxes.jpg"""
import sys
from PIL import Image, ImageDraw
src=sys.argv[1]; out=sys.argv[2]
im=Image.open(src).convert('RGB'); W,H=im.size
def cover(bw,bh,posy=0.5,posx=0.5):
    s=max(bw/W,bh/H); nw,nh=round(W*s),round(H*s)
    r=im.resize((nw,nh),Image.LANCZOS)
    x=round((nw-bw)*posx); y=round((nh-bh)*posy)
    return r.crop((x,y,x+bw,y+bh))
tiles=[('phone lead 367x206 @36%',cover(367,206,0.36),2),('desktop lead 792x364 @36%',cover(792,364,0.36),1),('desktop From the desk 362x134',cover(362,134),2),('phone From the desk 88x72',cover(88,72),4),('desktop thumb 128x72',cover(128,72),3),('phone thumb 92x52',cover(92,52),4),('row card 280x157',cover(280,157),2),('fb/og 1.91:1',cover(600,314),1)]
sheet=Image.new('RGB',(1640,1260),(24,24,24)); d=ImageDraw.Draw(sheet)
x=10;y=10;rowh=0
for name,t,z in tiles:
    t2=t.resize((t.width*z,t.height*z),Image.NEAREST if z>2 else Image.LANCZOS)
    if x+t2.width>1630: x=10; y+=rowh+34; rowh=0
    d.text((x,y),name,fill=(255,230,0)); sheet.paste(t2,(x,y+16)); x+=t2.width+16; rowh=max(rowh,t2.height+16)
sheet.crop((0,0,1640,y+rowh+20)).save(out,quality=88)
