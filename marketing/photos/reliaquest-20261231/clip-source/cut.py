import cv2,numpy as np,subprocess,sys,math
from PIL import Image,ImageDraw,ImageFont,ImageFilter
V='/root/.claude/uploads/dfa27d3f-a2ea-5ac2-bd04-3c6acd720261/6105dda2-IMG_2946.mp4'
W,H,FPS=1080,1920,30;SR=48000
# src start, src end, speed, [(u,cx,cy,zoom)], transition in, text id, text start, hits(sec)
S=[
 dict(a=4.0,b=5.1,s=.7,k=[(0,.44,.5,1.0),(1,.42,.52,1.12)],tr='',tx='open',ts=.05,hit=[.05,.45]),
 dict(a=5.1,b=8.5,s=1.25,k=[(0,.40,.5,1.0),(.2,.24,.52,1.0),(.4,.22,.55,1.15),(.62,.34,.57,1.25),(1,.42,.58,1.3)],tr='cut',tx='',ts=0,hit=[]),
 dict(a=8.7,b=10.3,s=.62,k=[(0,.44,.60,1.4),(.45,.43,.62,1.5),(1,.39,.66,1.65)],tr='punch',tx='c10',ts=.25,hit=[1.35]),
 dict(a=19.6,b=21.3,s=1.2,k=[(0,.46,.52,1.0),(1,.47,.55,1.2)],tr='whip',tx='',ts=0,hit=[]),
 dict(a=21.3,b=23.6,s=1,k=[(0,.5,.56,1.35),(.5,.5,.58,1.5),(1,.48,.61,1.6)],tr='punch',tx='c3',ts=.55,hit=[1.2]),
 dict(a=50.0,b=51.25,s=1,k=[(0,.36,.56,1.75),(1,.40,.56,1.4)],tr='whip',tx='goal',ts=.1,hit=[.1]),
 dict(a=51.25,b=53.5,s=1,k=[(0,.48,.5,1.0),(.45,.57,.52,1.05),(1,.60,.54,1.16)],tr='cut',tx='td',ts=.95,hit=[.95]),
 dict(a=51.6,b=53.1,s=.5,k=[(0,.49,.55,1.2),(.5,.59,.56,1.28),(1,.62,.57,1.36)],tr='flash',tx='rep',ts=0,hit=[]),
 dict(a=57.0,b=58.05,s=1,k=[(0,.25,.52,1.5),(1,.308,.514,2.0)],tr='whip',tx='',ts=0,hit=[]),
 dict(a=58.0,b=59.45,s=1,k=[],tr='flash',tx='frz',ts=0,hit=[.02]),
 dict(a=58.4,b=59.11,s=.1875,k=[],tr='flash',tx='end',ts=0,hit=[.45,.62]),
]
def F(n,s):return ImageFont.truetype(n+'.ttf',s)
I,N='900-italic','800-normal'
def lay(items):
    im=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(im)
    for t,fn,sz,y,col in items:
        parts=t if isinstance(t,list) else [(t,col)]
        while True:
            f=F(fn,sz);w=sum(d.textlength(p,font=f) for p,_ in parts)
            if w<=930:break
            sz-=4
        x=(W-w)/2
        for p,c in parts:d.text((x,y),p,font=f,fill=c,anchor='ls');x+=d.textlength(p,font=f)
    a=im.split()[3];sh=Image.new('RGBA',(W,H),(3,8,30,0));sh.putalpha(a.filter(ImageFilter.GaussianBlur(16)).point(lambda v:min(255,int(v*1.7))))
    h2=Image.new('RGBA',(W,H),(3,8,30,0));o=Image.new('L',(W,H),0);o.paste(a,(7,9));h2.putalpha(o)
    return np.array(Image.alpha_composite(Image.alpha_composite(sh,h2),im)).astype(np.float32)
WH,OR=(255,255,255,255),(255,96,28,255)
T=dict(open=lay([('14 YARDS.',I,250,540,WH),('3 SNAPS.',I,250,760,WH)]),
 c10=lay([('DUKE CLARK',I,130,440,WH),('+10',I,400,760,WH)]),c3=lay([('DUKE CLARK',I,130,440,WH),('+3',I,400,760,WH)]),
 goal=lay([('2ND & GOAL',I,230,540,WH),('AT THE 1',I,230,740,WH)]),td=lay([('AARON PHILO',I,130,440,WH),('TOUCHDOWN',I,300,690,WH)]),
 rep=lay([('ONE MORE TIME',I,130,440,WH)]),
 end=lay([('RELIAQUEST BOWL, 3RD QUARTER',N,66,560,WH),('GATORS 15',I,270,860,WH),('HUSKERS 8',I,170,1050,(214,222,240,255)),([('GATOR',WH),('BAIT',OR)],N,110,1330,WH),('gatorbaitmedia.com',N,58,1410,WH)]))
bug=lay([([('GATOR',WH),('BAIT',OR)],N,62,1530,WH)])
def over(img,L,sc=1,al=1):
    if sc!=1:
        M=cv2.getRotationMatrix2D((W/2,600),0,sc);L=cv2.warpAffine(L,M,(W,H))
    a=L[...,3:]/255*al;return img*(1-a)+L[...,:3]*a
def frames(a,b):
    p=subprocess.run(['ffmpeg','-v','error','-ss',str(a),'-t',str(b-a+.1),'-i',V,'-an','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    return np.frombuffer(p,np.uint8).reshape(-1,720,1280,3)
yy,xx=np.mgrid[0:H,0:W].astype(np.float32);vig=(1-.38*(((xx/W-.5)*1.5)**2+((yy/H-.5)*1.25)**2))[...,None]
top=np.clip(1-yy/950,0,1)[...,None]*.55
dur=[(x['b']-x['a'])/x['s'] for x in S];cnt=[round(d*FPS) for d in dur]
def ease(u):return u*u*(3-2*u)
def kf(k,u):
    for p,q in zip(k,k[1:]):
        if u<=q[0]:
            e=ease((u-p[0])/(q[0]-p[0]));return [p[i]+(q[i]-p[i])*e for i in (1,2,3)]
    return k[-1][1:]
def render(i):
    s=S[i]
    if s['tx']=='frz':return freeze(i)
    if s['tx']=='end':return endcard(i)
    fr=frames(s['a'],s['b']);n=cnt[i];nxt=S[i+1]['tr'] if i+1<len(S) else ''
    out=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','14','-threads','1','-pix_fmt','yuv420p',f'seg{i}.mp4'],stdin=subprocess.PIPE)
    cv2.setNumThreads(1);rng=np.random.default_rng(i)
    for j in range(n):
        t=j/FPS;u=j/max(1,n-1);pos=t*s['s']*60;p0=min(len(fr)-1,int(pos));p1=min(len(fr)-1,p0+1);w=pos-int(pos)
        src=fr[p0] if s['s']>=1 or w<.05 else cv2.addWeighted(fr[p0],1-w,fr[p1],w,0)
        cx,cy,z=kf(s['k'],u);amp=sum(math.exp(-(t-h)/.12) for h in s['hit'] if t>=h)
        if s['tr'] in('punch','flash','cut'):z*=1+(.16 if s['tr']!='cut' else .05)*math.exp(-t/.09)
        z*=1+.05*amp;cw,ch=405/z,720/z;ox,oy=rng.normal(0,1,2)*amp*5
        x=min(max(cx*1280-cw/2+ox,0),1280-cw);y=min(max(cy*720-ch/2+oy,0),720-ch)
        M=np.float32([[W/cw,0,-x*W/cw],[0,H/ch,-y*H/ch]])
        g=cv2.warpAffine(src,M,(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
        g+=.55*(g-cv2.GaussianBlur(g,(0,0),2.4))
        m=g.mean(2,keepdims=True);g=m+(g-m)*1.16;g=(g-118)*1.12+116;g*=vig
        k=0
        if s['tr']=='whip' and j<5:k=[300,220,130,60,20][j]
        if nxt=='whip' and j>=n-5:k=[20,60,130,220,300][j-(n-5)]
        if k:
            g=cv2.blur(g,(k,1))
        sp=int(round(9*amp+(14*math.exp(-t/.08) if s['tr'] in('punch','flash') else 0)))
        if sp:g[...,0]=np.roll(g[...,0],sp,1);g[...,2]=np.roll(g[...,2],-sp,1)
        if s['tx']=='end':g=cv2.GaussianBlur(g,(0,0),9)*.42+np.array([2,14,62],np.float32)*.8
        elif s['tx'] and t>=s['ts']-.1 and (s['tx'] not in('c10','c3','rep') or t<s['ts']+1):g=g*(1-top)+np.array([3,10,40],np.float32)*top
        if s['tx']!='end':g=over(g,bug,1,.92)
        if s['tx'] and t>=s['ts']:
            v=t-s['ts'];hold={'c10':1.0,'c3':1.0,'rep':1.0,'td':9,'end':9,'goal':9,'open':9}[s['tx']];al=min(1,v/.07+.35)*min(1,max(0,(hold-v)/.15))
            if al>0:g=over(g,ovf(s['tx'],v),1,min(1,al*2) if v<.5 else al)
        if s['tr']=='flash':g+=(255-g)*.85*math.exp(-t/.07)
        out.stdin.write(np.clip(g,0,255).astype(np.uint8).tobytes())
    out.stdin.close();out.wait()
import glob
C={}
def ovf(n,v):
    L=C.setdefault('n'+n,sorted(glob.glob(f'ov/{n}-*.png')));q=L[min(len(L)-1,int(v*FPS))]
    if q not in C:C[q]=np.array(Image.open(q).convert('RGBA')).astype(np.float32)
    return C[q]
def endcard(i):
    out=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','14','-pix_fmt','yuv420p',f'seg{i}.mp4'],stdin=subprocess.PIPE)
    for j in range(cnt[i]):
        g=np.array(Image.open(f'ov/end-{min(95,j):03d}.png').convert('RGB')).astype(np.float32);g+=(255-g)*.85*math.exp(-j/FPS/.07);out.stdin.write(g.astype(np.uint8).tobytes())
    out.stdin.close();out.wait()
def freeze(i):
    n=cnt[i];f=frames(57.0,58.4)[64];P=np.array([(128,35),(112,40),(108,75),(112,120),(125,150),(130,175),(146,185),(143,210),(148,240),(155,285),(148,330),(152,390),(162,420),(158,460),(165,500),(152,520),(155,540),(185,540),(190,482),(205,490),(219,480),(225,430),(232,395),(240,340),(240,290),(232,250),(232,185),(226,160),(232,110),(231,85),(214,68),(190,68),(172,84),(168,110),(163,124),(142,112),(135,80),(136,40)],np.float32)*2
    x0=int(1280*.308)-105;sm=np.load('sam64.npy');poly=np.zeros((1080,840),np.uint8);cv2.fillPoly(poly,[P.astype(np.int32)],255)
    k=lambda q:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(q,q));m=np.maximum(np.minimum(sm,cv2.dilate(poly,k(13))),cv2.erode(poly,k(9)));m=cv2.morphologyEx(cv2.morphologyEx(m,cv2.MORPH_CLOSE,k(17)),cv2.MORPH_OPEN,k(9));m=cv2.GaussianBlur(m,(0,0),2.2)
    full=np.zeros((2880,5120),np.uint8);full[262*4:532*4,x0*4:x0*4+840]=m
    big=cv2.resize(f,(5120,2880),interpolation=cv2.INTER_CUBIC)
    im=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(im);sz=500
    while d.textlength('GATORS',font=F(I,sz))>1000:sz-=6
    d.text((W/2,690),'GATORS',font=F(I,sz),fill=OR,anchor='ms');word=np.array(im).astype(np.float32)
    out=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','14','-pix_fmt','yuv420p',f'seg{i}.mp4'],stdin=subprocess.PIPE)
    def crop(src,z):
        cw,ch=1620/z,2880/z;x=(x0+94)*4-cw/2;y=370*4-ch/2;return cv2.warpAffine(src,np.float32([[W/cw,0,-x*W/cw],[0,H/ch,-y*H/ch]]),(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
    for j in range(n):
        t=j/FPS;e=1-math.exp(-t/.25)
        bg=crop(big,2.0+.03*t);g=cv2.GaussianBlur(bg,(0,0),1+7*e);y=g.mean(2,keepdims=True);b=y*np.array([.16,.27,.78],np.float32)+np.array([0,10,44],np.float32);g=bg*(1-e)+b*e
        v=max(0,t-.06);g=over(g,word,1+.6*math.exp(-v/.06)+.03*t,min(1,v/.08))
        z=2.0+.14*e+.05*t;a=crop(full,z)/255;fg=crop(big,z);fg+=.5*(fg-cv2.GaussianBlur(fg,(0,0),3));l=fg.mean(2,keepdims=True);fg=np.clip((l+(fg-l)*1.18-118)*1.1+122,0,255)
        ed=np.clip(cv2.GaussianBlur(cv2.dilate(a,k(15)),(0,0),1.5),0,1)[...,None]*e;a=a[...,None]
        g=g*(1-ed)+248*ed;g=g*(1-a)+fg*a;g=over(g,bug,1,.92);g+=(255-g)*.8*math.exp(-t/.06)
        out.stdin.write(np.clip(g,0,255).astype(np.uint8).tobytes())
    out.stdin.close();out.wait()
def audio():
    raw=subprocess.run(['ffmpeg','-v','error','-i',V,'-vn','-ac','1','-ar',str(SR),'-af','highpass=f=90','-f','f32le','-'],capture_output=True).stdout
    A=np.frombuffer(raw,np.float32);tot=int(sum(cnt)/FPS*SR)+SR;o=np.zeros(tot,np.float32);t=0;r=np.random.default_rng(3);fx=np.zeros(tot,np.float32)
    def put(b,at,x):
        i=max(0,int(at*SR));x=x[:len(b)-i];b[i:i+len(x)]+=x
    def boom(g):
        q=np.arange(int(.7*SR))/SR;return (g*np.sin(2*np.pi*(38*q+9*(1-np.exp(-q*14))))*np.exp(-q*6)+g*.25*r.normal(0,1,len(q))*np.exp(-q*60)).astype(np.float32)
    def whoosh(g):
        q=np.arange(int(.42*SR))/SR;n=r.normal(0,1,len(q));n=np.convolve(n,np.ones(14)/14,'same')-np.convolve(n,np.ones(90)/90,'same');return (g*n*np.sin(np.pi*q/.42)**2.5).astype(np.float32)
    for i,s in enumerate(S):
        d=cnt[i]/FPS;a={7:53.4,10:59.4}.get(i,s['a']);x=A[int(a*SR):int((a+d+.06)*SR)].copy();f=int(.05*SR);x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f)
        x*=.16/max(.02,np.sqrt((x**2).mean()));put(o,t,x)
        if s['tr']=='whip':put(fx,t-.21,whoosh(1.1))
        if s['tr'] in('punch','flash'):put(fx,t,boom(.4))
        for h in s['hit']:put(fx,t+h,boom(.62))
        t+=d
    y=o*.9+fx;y=np.tanh(y*1.15)*.85;e=int(t*SR);y=y[:e];y[-int(.5*SR):]*=np.linspace(1,0,int(.5*SR));y.astype(np.float32).tofile('a.f32')
if __name__=='__main__':
    from multiprocessing import Pool
    audio();order=sorted(range(len(S)),key=lambda i:-cnt[i])
    with Pool(4) as p:list(p.imap_unordered(render,order))
    open('l.txt','w').write(''.join(f"file 'seg{i}.mp4'\n" for i in range(len(S))))
    subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','l.txt','-f','f32le','-ar',str(SR),'-ac','1','-i','a.f32','-c:v','libx264','-preset','fast','-crf','18','-maxrate','9M','-bufsize','20M','-pix_fmt','yuv420p','-af','loudnorm=I=-14:TP=-1.5','-ar','48000','-ac','2','-c:a','aac','-b:a','160k','-movflags','+faststart','-shortest','out.mp4'])
    print('sec',sum(cnt)/FPS,[round(sum(cnt[:i])/FPS,2) for i in range(len(S))])
