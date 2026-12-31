#!/usr/bin/env python3
"""Photo plates for the prototype. Each scene keeps its own photograph: subject cut from the same frame, background plate behind it, nothing moved between photos.
usage: plates.py HI_DIR CUT_DIR OUTDIR [cover|game|story]"""
import sys,os,numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G, minimum_filter
hi,cut,out=sys.argv[1:4];only=sys.argv[4:]
os.makedirs(out,exist_ok=True)
def load(k,b): return np.asarray(Image.open(f'{hi}/{k}.jpg').convert('RGB').crop(b)).astype('f4')/255
def mask(k,s): return np.asarray(Image.open(f'{cut}/{k}.png').resize(s,Image.LANCZOS)).astype('f4')/255
def sat(a,s): l=(a@np.array([.3,.59,.11],'f4'))[...,None];return l+(a-l)*s
def curve(a,c=1.15,p=.42): return np.clip((a-p)*c+p,0,1)
def bl(a,s): return np.stack([G(a[...,i],s) for i in range(a.shape[-1])],-1)
def fill(a,m,steps=(6,18,48,120)):
    """replace masked pixels from surrounding background only (normalised blur), so no ghost of the subject shows behind it"""
    k=(1-np.clip(m*1.6,0,1)); k=minimum_filter(k,9); res=np.zeros_like(a);w=np.zeros(k.shape,'f4')
    for s in steps:
        d=G(k,s);b=bl(a*k[...,None],s)/np.maximum(d,1e-4)[...,None];t=np.clip(d*8,0,1)*(1-w);res+=b*t[...,None];w+=t
    return a*k[...,None]+res/np.maximum(w,1e-4)[...,None]*(1-k[...,None])
def edge(a,m):
    """tighten the matte and bleed inner colour outwards so no bright rim of old background is left"""
    m2=np.clip((m-.22)/.7,0,1);core=(m>.95).astype('f4');d=G(core,2.2);b=bl(a*core[...,None],2.2)/np.maximum(d,1e-3)[...,None]
    t=np.clip((1-m)*1.6,0,1)[...,None]*np.clip(d*20,0,1)[...,None];return a*(1-t)+b*t,m2
def save(n,a,w,m=None,q=74):
    a=(np.clip(a,0,1)*255).astype('u1');im=Image.fromarray(a) if m is None else Image.fromarray(np.dstack([a,(np.clip(m,0,1)*255).astype('u1')]),'RGBA')
    im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS);im.save(f'{out}/{n}.webp',quality=q,method=6,alpha_quality=90);print(n,im.size,os.path.getsize(f'{out}/{n}.webp')//1024,'KB')
NAVY=np.array([.018,.045,.17],'f4')
def cover():
    b=(600,0,2600,2000);a=load('SC-12',b);m=mask('SC-12',(2000,2000));H,W=m.shape
    p=bl(fill(a,m),20);l=(p@np.array([.3,.59,.11],'f4'))[...,None]
    warm=np.clip((p[...,:1]-p[...,2:])*2.1-.12,0,1)         # keep the real orange of the tunnel, sink everything else to night blue
    n=NAVY+np.power(l,1.3)*np.array([.07,.15,.50],'f4')*.75;o=np.array([.86,.20,.015],'f4')*np.power(l,.9)*1.35;g=n*(1-warm*.92)+o*warm*.92
    y=np.linspace(0,1,H)[:,None,None];g=g*(.35+.65*np.clip(1.15-abs(y-.38)*1.5,0,1))
    save('cover-bg',g,900,q=62)
    s,m2=edge(a,m);s=sat(curve(s,1.32,.46)*np.array([1.0,.95,.86],'f4')*.93,.9)
    x=np.linspace(0,1,W)[None,:,None];s=s*(1-.55*np.clip((y-.62)/.38,0,1))*(1-.22*np.clip((x-.62)/.38,0,1))
    save('cover-man',s,1300,m2,80)
def game():
    a=load('FSU-53',(0,0,3000,1963));m=np.zeros((1963,3000),'f4');k=mask('FSU-53',(2300,1963));m[:,200:2500]=k
    p=fill(a,m,(5,14,40,100));l=(p@np.array([.3,.59,.11],'f4'))[...,None];y=np.linspace(0,1,1963)[:,None,None]
    t=np.clip((y-.40)/.06,0,1)                              # above the grass: crowd and ad boards go to night; the field keeps its green
    crowd=NAVY*.8+np.power(l,1.25)*np.array([.20,.27,.60],'f4')*.72+np.clip(p[...,:1]-p[...,1:2],0,1)*np.array([.28,.03,.05],'f4')
    field=sat(curve(p,1.12,.3),.72)*np.array([.52,.66,.74],'f4')
    g=bl(crowd,3)*(1-t)+field*t;g=g*(1-.75*np.clip((y-.72)/.28,0,1))+NAVY*.55*np.clip((y-.72)/.28,0,1)
    save('game-bg',g,1700,q=66)
    s,m2=edge(a,m);s=sat(curve(s,1.12,.42),1.03);x0,x1,y0,y1=0,2500,120,1963
    # two players: Flowers full strength, the defender a stop down so the eye lands on No. 6
    xx=np.linspace(0,3000,3000)[None,:,None];dim=1-.38*np.clip((1420-xx)/120,0,1);s=s*dim
    save('game-men',s[y0:y1,x0:x1],1700,m2[y0:y1,x0:x1],80)
def story():
    b=(0,0,2000,1333);a=load('TEX-sack',b);m=np.zeros((1333,2000),'f4');m[:,380:1480]=mask('TEX-sack',(1100,1333))
    p=fill(a,m,(5,14,40,90));l=(p@np.array([.3,.59,.11],'f4'))[...,None]
    g=np.array([.05,.012,.01],'f4')+np.power(l,1.5)*np.array([.86,.20,.03],'f4')*.8
    y=np.linspace(0,1,1333)[:,None,None];g=g*(1-.55*np.clip((y-.55)/.45,0,1))
    save('story-bg',bl(g,2),1100,q=60)
    s,m2=edge(a,m);s=sat(curve(s,1.2,.42),.95);save('story-men',s[:,380:1480],1000,m2[:,380:1480],78)
for f in (cover,game,story):
    if not only or f.__name__ in only: f()
