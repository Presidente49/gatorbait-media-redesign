#!/usr/bin/env python3
"""Season-dial photos: one hard portrait crop per game, one grade. usage: season.py HI_DIR OUTDIR. Tuple = key, crop centre x, centre y, crop height (fractions of the frame)."""
import sys,os,numpy as np
from PIL import Image
hi,out=sys.argv[1:3]
C=[('01','FAU-1',.45,.5,1),('02','CAM-caruso',.5,.5,1),('03','AUB-101',.46,.5,1),('06','SC-27',.5,.55,.9),('07','TEX-sack',.52,.5,1),('08','UGA-34',.56,.55,.9),('09','OKL-run',.5,.5,1),('10','UK-philo',.5,.5,1),('11','VAN-48',.45,.5,1),('12','FSU-43',.5,.42,.8)]
for n,k,cx,cy,h in C:
    im=Image.open(f'{hi}/{k}.jpg').convert('RGB');W,H=im.size;ch=int(H*h);cw=min(W,int(ch*1.0));x=int(min(max(cx*W-cw/2,0),W-cw));y=int(min(max(cy*H-ch/2,0),H-ch))
    a=np.asarray(im.crop((x,y,x+cw,y+ch)).resize((1000,1000),Image.LANCZOS)).astype('f4')/255
    l=(a@np.array([.3,.59,.11],'f4'))[...,None];a=l+(a-l)*.86;a=np.clip((a-.42)*1.16+.40,0,1)*np.array([.97,.96,1.0],'f4')
    Image.fromarray((a*255).astype('u1')).save(f'{out}/s-{n}.webp',quality=68,method=6);print(n,k,(cw,ch),os.path.getsize(f'{out}/s-{n}.webp')//1024,'KB')
