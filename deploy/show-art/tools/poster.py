"""Layered basketball poster: texture, light, huge type, player cutouts (rembg), score plate.
usage: python3 -I poster.py men_cut.png women_cut.png out.jpg   (run from repo root)"""
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops, ImageEnhance
W,H=3200,1800
OR=(250,100,20); BL=(0,60,200)
FONT="deploy/swamp-night-20261017/cover/BarlowCondensed-800.ttf"
F=lambda s: ImageFont.truetype(FONT,s)
def layer(): return Image.new("RGBA",(W,H),(0,0,0,0))
def grad(size,stops):
    w,h=size; g=Image.new("RGB",(1,h))
    for y in range(h):
        t=y/max(h-1,1)
        for (a,ca),(b,cb) in zip(stops,stops[1:]):
            if a<=t<=b:
                k=(t-a)/max(b-a,1e-6); g.putpixel((0,y),tuple(int(ca[i]+(cb[i]-ca[i])*k) for i in range(3))); break
    return g.resize((w,h))
def glow(c,xy,r,col,alpha):
    l=layer(); ImageDraw.Draw(l).ellipse([xy[0]-r,xy[1]-r,xy[0]+r,xy[1]+r],fill=col+(alpha,))
    return Image.alpha_composite(c,l.filter(ImageFilter.GaussianBlur(r*0.55)))
def poly(c,pts,col,blur=0):
    l=layer(); ImageDraw.Draw(l).polygon(pts,fill=col)
    return Image.alpha_composite(c,l.filter(ImageFilter.GaussianBlur(blur)) if blur else l)
def text(c,s,size,cx,y,fill=(255,255,255),shadow=14,stroke=0,sc=(0,0,0),metal=None,maxw=None):
    f=F(size)
    while maxw and f.getlength(s)>maxw: size-=4; f=F(size)
    x=cx-f.getlength(s)/2
    if shadow:
        l=layer(); ImageDraw.Draw(l).text((x+shadow,y+shadow),s,font=f,fill=(0,0,0,220),stroke_width=stroke,stroke_fill=(0,0,0,220))
        c=Image.alpha_composite(c,l.filter(ImageFilter.GaussianBlur(shadow*0.6)))
    m=Image.new("L",(W,H),0); ImageDraw.Draw(m).text((x,y),s,font=f,fill=255)
    if stroke:
        o=Image.new("L",(W,H),0); ImageDraw.Draw(o).text((x,y),s,font=f,fill=255,stroke_width=stroke,stroke_fill=255)
        c.paste(Image.new("RGB",(W,H),sc),(0,0),o)
    if metal:
        bb=f.getbbox(s); top=int(y+bb[1]); h=int(bb[3]-bb[1])+2
        g=Image.new("RGB",(W,H),fill); g.paste(grad((W,h),metal),(0,top)); c.paste(g,(0,0),m)
        # bevel: light top edge, dark bottom edge
        hi=ImageChops.subtract(m,ImageChops.offset(m,0,6)); lo=ImageChops.subtract(m,ImageChops.offset(m,0,-7))
        c.paste(Image.new("RGB",(W,H),(255,255,255)),(0,0),hi); c.paste(Image.new("RGB",(W,H),(90,30,0)),(0,0),lo)
    else: c.paste(Image.new("RGB",(W,H),fill),(0,0),m)
    return c
def player(c,path,height,cx,top,rim):
    im=Image.open(path).convert("RGBA"); im=im.crop(im.split()[3].getbbox())
    im=im.resize((int(im.width*height/im.height),height),Image.LANCZOS)
    a=im.split()[3].filter(ImageFilter.MinFilter(5)).filter(ImageFilter.GaussianBlur(1.2))
    rgb=ImageEnhance.Contrast(ImageEnhance.Color(ImageEnhance.Brightness(im.convert("RGB")).enhance(1.12)).enhance(1.15)).enhance(1.12)
    im=rgb.convert("RGBA"); im.putalpha(a)
    x=cx-im.width//2
    full=Image.new("L",(W,H),0); full.paste(a,(x,top))
    big=full.resize((W//4,H//4)).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(9)).resize((W,H))
    g=Image.new("RGBA",(W,H),rim+(0,)); g.putalpha(big.point(lambda v:int(v*0.95))); c=Image.alpha_composite(c,g)
    sh=Image.new("RGBA",(W,H),(0,0,0,0)); sh.putalpha(ImageChops.offset(full,38,24).filter(ImageFilter.GaussianBlur(22)).point(lambda v:int(v*0.7))); c=Image.alpha_composite(c,sh)
    l=layer(); l.paste(im,(x,top),im); return Image.alpha_composite(c,l)
def main(men,women,out):
    c=grad((W,H),[(0,(2,8,40)),(0.55,(4,30,105)),(1,(1,5,28))]).convert("RGBA")
    tex=Image.open("assets/brand/gatorbait-background-gator-scales-1920x1080.jpg").convert("L").resize((W,H))
    c=Image.blend(c.convert("RGB"),ImageChops.overlay(c.convert("RGB"),Image.merge("RGB",[tex]*3)),0.75).convert("RGBA")
    c=glow(c,(700,620),760,(255,110,20),150); c=glow(c,(2500,620),760,(40,120,255),170)
    # slashes
    c=poly(c,[(1520,0),(1900,0),(1180,H),(800,H)],OR+(70,))
    c=poly(c,[(1960,0),(2060,0),(1340,H),(1240,H)],OR+(150,))
    c=poly(c,[(1420,0),(1460,0),(740,H),(700,H)],(255,255,255,60))
    # light beams
    for x,top in [(250,-120),(1600,-200),(2950,-120)]:
        c=poly(c,[(x-30,top),(x+30,top),(x+420,1400),(x-420,1400)],(200,220,255,34),40)
    # halftone
    d=layer(); dd=ImageDraw.Draw(d)
    for j,y in enumerate(range(0,H,30)):
        for x in range((j%2)*15,W,30):
            k=abs(x-W/2)/(W/2); r=6*max(0,k-0.45)/0.55*(1-y/H)
            if r>0.8: dd.ellipse([x-r,y-r,x+r,y+r],fill=(255,255,255,80))
    c=Image.alpha_composite(c,d)
    c=player(c,men,1780,790,150,(255,110,20))
    c=player(c,women,1330,2350,250,(50,140,255))
    # floor fade
    fade=Image.new("L",(1,H),0)
    for y in range(1050,H): fade.putpixel((0,y),min(245,int((y-1050)/360*245)))
    k=Image.new("RGBA",(W,H),(1,4,22,0)); k.putalpha(fade.resize((W,H))); c=Image.alpha_composite(c,k)
    c=c.convert("RGBA")
    c=poly(c,[(930,1085),(2310,1085),(2270,1185),(890,1185)],OR+(255,))
    c=text(c,"GATORBAIT BASKETBALL NOTEBOOK",82,1600,1086,shadow=0)
    c=text(c,"BEHIND THE ARC",470,W//2,1148,metal=[(0,(255,255,255)),(0.45,(225,232,245)),(0.55,(150,170,205)),(1,(255,255,255))],stroke=14,sc=(8,20,70),shadow=26,maxw=2900)
    # score plate
    c=poly(c,[(150,1625),(1585,1625),(1545,1745),(110,1745)],(0,48,170,255))
    c=poly(c,[(1615,1625),(3090,1625),(3050,1745),(1575,1745)],(230,85,10,255))
    c=text(c,"CHINYELU 23 PTS, 10 REB  |  FLORIDA 109, FAMU 48",76,848,1633,shadow=4,maxw=1350)
    c=text(c,"WOMEN VS. FLORIDA A&M  |  TUESDAY 1 P.M. ET",76,2332,1633,shadow=4,maxw=1350)
    c=text(c,"PHOTOS: FLORIDA ATHLETICS",36,W-280,30,shadow=4)
    fr=ImageDraw.Draw(c); fr.rectangle([0,0,W,14],fill=OR); fr.rectangle([0,H-22,W,H],fill=OR)
    n=Image.effect_noise((W,H),30).convert("RGB")
    c=Image.blend(c.convert("RGB"),ImageChops.overlay(c.convert("RGB"),n),0.3)
    c.resize((1600,900),Image.LANCZOS).save(out,quality=93)
if __name__=="__main__": main(*sys.argv[1:4])
