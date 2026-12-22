from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops, ImageEnhance
import math
K=2; W,H=1600*K,900*K
F="deploy/swamp-night-20261017/cover/BarlowCondensed-800.ttf"
OR=(250,70,22); NV=(8,22,84); WH=(255,255,255)
def font(s): return ImageFont.truetype(F,int(s*K))
def cover(img,side_x0,side_x1,pos):
    w,h=img.size; ar=(side_x1-side_x0)/H
    cw=int(h*ar) if h*ar<=w else w; ch=int(cw/ar)
    cx=int(w*pos); x0=max(0,min(w-cw,cx-cw//2)); y0=0
    return img.crop((x0,y0,x0+cw,y0+ch)).resize((side_x1-side_x0,H),Image.LANCZOS)
def build(left,right,lpos,rpos,title,kicker,sub,credit_l,credit_r,out,lbl=(("MEN'S BASKETBALL","10-2","NO. 8 AP"),("WOMEN'S BASKETBALL","9-4","W 98-47"))):
    L=Image.open(left).convert("RGB"); R=Image.open(right).convert("RGB")
    cx=W//2; slant=int(110*K)
    base=Image.new("RGB",(W,H))
    base.paste(cover(L,0,cx+slant,lpos),(0,0))
    r=cover(R,cx-slant,W,rpos); base.paste(r,(cx-slant,0))
    # mask: left polygon
    m=Image.new("L",(W,H),0); d=ImageDraw.Draw(m)
    d.polygon([(0,0),(cx+slant,0),(cx-slant,H),(0,H)],fill=255)
    lp=Image.new("RGB",(W,H)); lp.paste(cover(L,0,cx+slant,lpos),(0,0))
    rp=Image.new("RGB",(W,H)); rp.paste(r,(cx-slant,0))
    img=Image.composite(lp,rp,m)
    # grade: contrast + blue push
    img=ImageEnhance.Contrast(img).enhance(1.18); img=ImageEnhance.Color(img).enhance(1.12)
    tint=Image.new("RGB",(W,H),(10,30,110)); img=Image.blend(img,tint,0.12)
    # vignette
    vg=Image.new("L",(W,H),0); vd=ImageDraw.Draw(vg); vd.ellipse([-W*0.15,-H*0.25,W*1.15,H*1.2],fill=255); vg=vg.filter(ImageFilter.GaussianBlur(160*K))
    img=Image.composite(img,Image.new("RGB",(W,H),(2,6,30)),ImageChops.add(vg,Image.new("L",(W,H),70)))
    img=img.convert("RGBA")
    # bottom navy panel with angled top and brand texture
    pan=Image.new("RGBA",(W,H),(0,0,0,0)); pd=ImageDraw.Draw(pan)
    top=int(H*0.575)
    pd.polygon([(0,top+int(60*K)),(W,top-int(30*K)),(W,H),(0,H)],fill=NV+(238,))
    try:
        tex=Image.open("assets/brand/gatorbait-background-gator-scales-1920x1080.jpg").convert("RGB").resize((W,H))
        tl=Image.new("RGBA",(W,H),(0,0,0,0)); tl.paste(tex.convert("RGBA"),(0,0)); tl.putalpha(ImageChops.multiply(pan.split()[3],Image.new("L",(W,H),150)))
        pan=Image.alpha_composite(pan,tl)
    except Exception as e: pass
    # panel top edge: orange line + white line
    ed=Image.new("RGBA",(W,H),(0,0,0,0)); e=ImageDraw.Draw(ed)
    e.line([(0,top+int(60*K)),(W,top-int(30*K))],fill=OR+(255,),width=int(12*K))
    e.line([(0,top+int(60*K)-int(14*K)),(W,top-int(30*K)-int(14*K))],fill=WH+(230,),width=int(3*K))
    glow=ed.filter(ImageFilter.GaussianBlur(10*K))
    img=Image.alpha_composite(img,pan); img=Image.alpha_composite(img,glow); img=Image.alpha_composite(img,ed)
    # center slash: shadow, orange bar, white bar, glow
    sl=Image.new("RGBA",(W,H),(0,0,0,0)); s=ImageDraw.Draw(sl)
    def bar(off,wd,col):
        s.polygon([(cx+slant+off-wd,0),(cx+slant+off+wd,0),(cx-slant+off+wd,H),(cx-slant+off-wd,H)],fill=col)
    bar(0,int(34*K),(0,0,20,150)); bar(0,int(20*K),OR+(255,)); bar(int(-3*K),int(4*K),WH+(255,))
    sg=sl.filter(ImageFilter.GaussianBlur(16*K)); img=Image.alpha_composite(img,sg); img=Image.alpha_composite(img,sl)
    # light flare at top of slash and streaks
    fl=Image.new("RGBA",(W,H),(0,0,0,0)); f=ImageDraw.Draw(fl)
    fx,fy=cx+slant,int(20*K)
    for rr,al in [(300,40),(180,70),(90,120),(40,200)]:
        f.ellipse([fx-rr*K,fy-rr*K,fx+rr*K,fy+rr*K],fill=(255,190,120,al))
    fl=fl.filter(ImageFilter.GaussianBlur(40*K))
    st=Image.new("RGBA",(W,H),(0,0,0,0)); sd=ImageDraw.Draw(st)
    for i,(a,wd) in enumerate([(0,8),(18,4),(-22,3)]):
        sd.line([(fx-700*K,fy+a*K*3),(fx+700*K,fy-a*K*3)],fill=(255,255,255,70),width=wd*K)
    st=st.filter(ImageFilter.GaussianBlur(3*K))
    img=Image.alpha_composite(img,fl); img=Image.alpha_composite(img,st)
    # title: skewed, layered extrude
    def text_layer(t,fs,fill,y,x=None,stroke=0,strokefill=None):
        ly=Image.new("RGBA",(W,H),(0,0,0,0)); dd=ImageDraw.Draw(ly); ft=font(fs); tw=ft.getlength(t)
        xx=(W-tw)/2 if x is None else x
        dd.text((xx,y),t,font=ft,fill=fill,stroke_width=stroke*K,stroke_fill=strokefill)
        return ly,tw
    def skew(ly,sh=-0.14):
        return ly.transform(ly.size,Image.AFFINE,(1,sh*-1,sh*H*0.62,0,1,0),Image.BICUBIC)
    ty=int(top+int(62*K))
    fs=190
    shadow,_=text_layer(title,fs,(0,0,10,200),ty+14*K)
    img=Image.alpha_composite(img,skew(shadow.filter(ImageFilter.GaussianBlur(10*K))))
    for i in range(14,0,-1):
        ex,_=text_layer(title,fs,OR+(255,),ty+i*K*0.9,stroke=2,strokefill=(120,28,5,255)); ex=ImageChops.offset(ex,int(i*K*0.9),0) if False else ex
        img=Image.alpha_composite(img,skew(ex))
    main,tw=text_layer(title,fs,WH+(255,),ty,stroke=3,strokefill=NV+(255,))
    # vertical gradient fill on main text (white -> pale blue)
    grad=Image.new("RGBA",(W,H),(0,0,0,0)); gd=ImageDraw.Draw(grad)
    for yy in range(H):
        t=min(1,max(0,(yy-ty)/(fs*K*0.95))); c=(int(255-60*t),int(255-40*t),255,255); gd.line([(0,yy),(W,yy)],fill=c)
    mm=main.split()[3]; gtxt=Image.new("RGBA",(W,H),(0,0,0,0)); gtxt.paste(grad,(0,0),mm)
    # keep dark stroke: composite stroke layer then gradient fill region
    stroke_only=main
    img=Image.alpha_composite(img,skew(stroke_only)); img=Image.alpha_composite(img,skew(gtxt))
    # top highlight bevel line
    hl,_=text_layer(title,fs,(255,255,255,0),ty)
    # kicker badge (top-left parallelogram)
    bd=Image.new("RGBA",(W,H),(0,0,0,0)); b=ImageDraw.Draw(bd)
    kf=font(46); kw=kf.getlength(kicker)
    bx,by=int(40*K),int(40*K); bw=int(kw+70*K); bh=int(78*K)
    b.polygon([(bx+int(24*K),by),(bx+bw+int(24*K),by),(bx+bw,by+bh),(bx,by+bh)],fill=OR+(255,))
    b.polygon([(bx+int(24*K),by),(bx+int(60*K),by),(bx+int(36*K),by+bh),(bx,by+bh)],fill=NV+(255,))
    b.text((bx+int(82*K),by+int(12*K)),kicker,font=kf,fill=WH)
    bsh=bd.filter(ImageFilter.GaussianBlur(8*K)); 
    img=Image.alpha_composite(img,ImageChops.offset(bsh,0,int(8*K)).point(lambda p:p//2) if False else bsh.point(lambda p:int(p*0.0)))
    img=Image.alpha_composite(img,bd)
    # side badges: layered score-bug cards
    def badge(x0,y0,bw,bh,col,small,big,tag,flip=False):
        sh=Image.new("RGBA",(W,H),(0,0,0,0)); sd=ImageDraw.Draw(sh); sk=int(26*K)
        poly=[(x0+sk,y0),(x0+bw+sk,y0),(x0+bw,y0+bh),(x0,y0+bh)]
        sd.polygon([(px+int(8*K),py+int(12*K)) for px,py in poly],fill=(0,0,0,170))
        sh=sh.filter(ImageFilter.GaussianBlur(9*K)); out=Image.alpha_composite(Image.new("RGBA",(W,H),(0,0,0,0)),sh)
        fillm=Image.new("L",(W,H),0); ImageDraw.Draw(fillm).polygon(poly,fill=255)
        g=Image.new("RGBA",(W,H),(0,0,0,0)); gd=ImageDraw.Draw(g)
        for yy in range(y0,y0+bh):
            t=(yy-y0)/bh; c=tuple(int(col[i]*(1.15-0.45*t)) if int(col[i]*(1.15-0.45*t))<255 else 255 for i in range(3)); gd.line([(0,yy),(W,yy)],fill=c+(255,))
        card=Image.new("RGBA",(W,H),(0,0,0,0)); card.paste(g,(0,0),fillm); out=Image.alpha_composite(out,card)
        ed=Image.new("RGBA",(W,H),(0,0,0,0)); e=ImageDraw.Draw(ed)
        e.line(poly+[poly[0]],fill=(255,255,255,235),width=int(3*K)); e.line([(x0+sk+int(6*K),y0+int(7*K)),(x0+bw+sk-int(4*K),y0+int(7*K))],fill=(255,255,255,120),width=int(2*K))
        out=Image.alpha_composite(out,ed)
        # side accent block
        ac=Image.new("RGBA",(W,H),(0,0,0,0)); ad=ImageDraw.Draw(ac)
        ad.polygon([(x0+sk,y0),(x0+sk+int(16*K),y0),(x0+int(16*K),y0+bh),(x0,y0+bh)],fill=(255,255,255,255))
        out=Image.alpha_composite(out,ac)
        t=ImageDraw.Draw(out)
        t.text((x0+int(46*K),y0+int(10*K)),small,font=font(30),fill=(255,255,255,235))
        t.text((x0+int(46*K),y0+int(36*K)),big,font=font(84),fill=WH,stroke_width=2*K,stroke_fill=(0,0,0,110))
        tf=font(30); tw3=tf.getlength(tag)
        t.text((x0+bw-int(20*K)-tw3,y0+bh-int(52*K)),tag,font=tf,fill=(255,255,255,235))
        return out
    img=Image.alpha_composite(img,badge(int(40*K),int(150*K),int(330*K),int(130*K),OR,lbl[0][0],lbl[0][1],lbl[0][2]))
    img=Image.alpha_composite(img,badge(W-int(40*K)-int(330*K)-int(26*K),int(150*K),int(330*K),int(130*K),(20,50,170),lbl[1][0],lbl[1][1],lbl[1][2]))
    # --- texture pass: halftone, hatch, gloss/bevel, grain ---
    pm=Image.new("L",(W,H),0); pmd=ImageDraw.Draw(pm)
    pmd.polygon([(0,top+int(60*K)),(W,top-int(30*K)),(W,H),(0,H)],fill=255)
    ht=Image.new("RGBA",(W,H),(0,0,0,0)); hd=ImageDraw.Draw(ht); step=int(16*K)
    for gy in range(top-int(40*K),H,step):
        t=min(1,max(0,(gy-(top-40*K))/(H-top+40*K)))
        for gx in range(0,W,step):
            off=(step//2 if ((gy//step)%2) else 0)
            rr=(1-t)*5.5*K*(0.35+0.65*abs(math.sin(gx/(W/6.0))))
            if rr>0.8*K: hd.ellipse([gx+off-rr,gy-rr,gx+off+rr,gy+rr],fill=(250,90,30,95))
    ht.putalpha(ImageChops.multiply(ht.split()[3],pm)); img=Image.alpha_composite(img,ht)
    hc=Image.new("RGBA",(W,H),(0,0,0,0)); hcd=ImageDraw.Draw(hc)
    for xx in range(-H,W,int(11*K)): hcd.line([(xx,H),(xx+H,0)],fill=(255,255,255,16),width=int(2*K))
    hc.putalpha(ImageChops.multiply(hc.split()[3],pm)); img=Image.alpha_composite(img,hc)
    # title bevel + gloss
    tm=skew(main).split()[3]
    hi=ImageChops.subtract(tm,ImageChops.offset(tm,int(4*K),int(4*K))); lo=ImageChops.subtract(tm,ImageChops.offset(tm,-int(4*K),-int(4*K)))
    bev=Image.new("RGBA",(W,H),(0,0,0,0)); bev.paste(Image.new("RGBA",(W,H),(255,255,255,255)),(0,0),hi.point(lambda v:min(255,v*2)))
    bev.paste(Image.new("RGBA",(W,H),(20,40,140,255)),(0,0),lo.point(lambda v:min(255,v)))
    img=Image.alpha_composite(img,bev)
    gl=Image.new("L",(W,H),0); gld=ImageDraw.Draw(gl); gld.rectangle([0,ty,W,ty+int(75*K)],fill=120)
    gloss=Image.new("RGBA",(W,H),(255,255,255,0)); gloss.putalpha(ImageChops.multiply(tm,gl)); img=Image.alpha_composite(img,gloss)
    # grain
    n=Image.effect_noise((W,H),38).convert("RGB"); ov=ImageChops.overlay(img.convert("RGB"),n)
    img=Image.blend(img.convert("RGB"),ov,0.35).convert("RGBA")
    # subtitle and credits
    sd2=ImageDraw.Draw(img); sf=font(39); sw=sf.getlength(sub)
    lt,rt=sub.split("|"); lw=sf.getlength(lt); rw=sf.getlength(rt)
    for txt,xx in [(lt,W*0.235-lw/2),(rt,W*0.765-rw/2)]:
        sd2.text((xx+3*K,int(782*K)+3*K),txt,font=sf,fill=(0,0,0,255)); sd2.text((xx,int(782*K)),txt,font=sf,fill=OR)
    cf=font(28); sd2.text((int(40*K),H-int(58*K)),credit_l,font=cf,fill=WH); sd2.text((W-int(40*K)-cf.getlength(credit_r),H-int(58*K)),credit_r,font=cf,fill=WH)
    # film grain / final frame
    fr=ImageDraw.Draw(img); fr.rectangle([0,0,W,int(12*K)],fill=OR); fr.rectangle([0,H-int(12*K),W,H],fill=OR)
    img.convert("RGB").resize((1600,900),Image.LANCZOS).save(out,quality=92)
if __name__=="__main__":
    S="/tmp/claude-0/-home-user-gatorbait-media-redesign/cd3b0a89-2678-5856-96f6-cbc2d6d437c6/scratchpad/"
    build(S+"spears-bb1.jpg",S+"owen.jpg",0.60,0.28,"BEHIND THE ARC","GATORBAIT BASKETBALL NOTEBOOK","VS. FLORIDA A&M  •  TONIGHT 7 P.M. ET|VS. FLORIDA A&M  •  TUE. 1 P.M. ET","Photo: Chris Spears, GatorBait Media","Photo: Florida Athletics",S+"bta-espn.jpg")
