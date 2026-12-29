#!/usr/bin/env python3
"""Stadium light bank, film grain and the brush-stroke page wipe. usage: extras.py OUTDIR"""
import sys,numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G
o=sys.argv[1]
r=np.random.default_rng(4);n=r.standard_normal((128,128));Image.fromarray(np.dstack([np.where(n>0,255,0),np.clip(np.abs(n)*13,0,40)]).astype('u1'),'LA').save(f'{o}/grain.png',optimize=True)
H,W=520,900;a=np.zeros((H,W),'f4');yy,xx=np.mgrid[:H,:W]
for q in range(3):
    for c in range(7):
        x=230+c*66+q*10;y=170+q*60-c*13;a=np.maximum(a,np.clip(1.25-np.hypot((xx-x)/22,(yy-y)/19),0,1))
core=np.clip(a*1.6,0,1);b=G(core,9)*1.1+G(core,34)*1.3+G(core,90)*1.3;w=np.clip(np.minimum(np.minimum(xx,W-xx)/150,np.minimum(yy,H-yy)/130),0,1);w=w*w*(3-2*w)
al=np.clip(core+b*w+r.normal(0,.006,(H,W))*(w>.02),0,1);m=np.clip(core*1.2,0,1)[...,None];col=np.array([150,190,255])*(1-m)+255*m
Image.fromarray(np.dstack([col,al*255]).clip(0,255).astype('u1'),'RGBA').save(f'{o}/rig.webp',quality=70,method=6,alpha_quality=96)
r=np.random.default_rng(9);H,W=1000,620;yy,xx=np.mgrid[:H,:W].astype('f4')
j=lambda s,a:(lambda q:q/q.std()*a)(G(r.standard_normal(H),s))
L=95+j(9,9)+j(3.2,5)+j(45,14);R=W-95+j(9,10)+j(3.2,6)+j(45,15)
st=G(r.standard_normal((H,W)),(2.2,110));st/=st.std();d=np.minimum(xx-L[:,None],R[:,None]-xx)
al=np.clip(d/3,0,1)*(1-np.clip((st-.55)*2,0,1)*np.clip(1-d/130,0,1));c=np.array([240,70,14])*(1+.09*st[...,None])*(1-.2*(yy/H)[...,None])
Image.fromarray(np.dstack([c,al*255]).clip(0,255).astype('u1'),'RGBA').save(f'{o}/slab.webp',quality=60,method=6)
