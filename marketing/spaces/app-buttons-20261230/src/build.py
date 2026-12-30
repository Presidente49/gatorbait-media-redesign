"""Centered, clean app buttons: full photo, one frosted bar edge to edge, words dead center."""
import re, pathlib
here = pathlib.Path(__file__).parent
# name, photo, crop (x, y, width) in source pixels, main words, small second line
B = [
    ('show', 'src/senior.jpg', (0, 106, 2048), 'THE BUDDY MARTIN SHOW', ''),
    ('portal', '../work/team2.jpg', (0, 0, 1600), 'TRANSFER PORTAL', 'TRACKER'),
    ('recruiting', 'src/carolina25.jpg', (330, 56, 2000), 'RECRUITING', 'TRACKER'),
    ('magazine', 'src/mag-dec23.jpg', None, 'GATORBAIT MAGAZINE', ''),
    ('rosters', 'slices', None, 'ROSTERS', ''),
    ('schedule', 'src/fsu36.jpg', (180, 230, 2700), 'FOOTBALL SCHEDULE', ''),
    ('access', 'src/vandy94.jpg', (210, 320, 2580), 'ALL ACCESS', ''),
]
css = """<!doctype html><meta charset=utf-8><style>
@font-face{font-family:BC;font-weight:800;src:url(bc800.woff2)}
*{box-sizing:border-box;margin:0;padding:0}body{width:1600px;background:#333}
.a{width:1600px;height:900px;position:relative;overflow:hidden;background:#060a18;font-family:BC;font-weight:800;color:#fff;margin-bottom:20px}
.a img{position:absolute;max-width:none;display:block}
.bar{position:absolute;left:56px;right:56px;bottom:44px;height:196px;border-radius:999px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;
 background:linear-gradient(180deg,rgba(20,28,56,.62),rgba(6,10,24,.74));backdrop-filter:blur(34px) saturate(1.7);box-shadow:inset 0 2px 0 #ffffff59,inset 0 0 0 2px #ffffff1f,0 18px 50px #0209}
.bar b{font-size:140px;line-height:1;font-weight:800;letter-spacing:.012em;white-space:nowrap}
.bar.two{height:248px;border-radius:124px}.bar.two b{font-size:140px;line-height:.96}
.bar i{font-style:normal;font-size:58px;line-height:1;letter-spacing:.5em;padding-left:.5em;color:#fff;margin-top:14px}
.play{position:absolute;left:710px;top:250px;width:180px;height:180px;border-radius:50%;display:grid;place-items:center;background:rgba(250,70,22,.94);box-shadow:0 0 0 14px #ffffff2e,0 20px 60px #000a}
.sl{position:absolute;top:0;width:400px;height:900px;overflow:hidden}
</style><body>"""
out = [css]
for name, src, crop, main, sub in B:
    bar = f'<div class="bar{" two" if sub else ""}"><b>{main}</b>{f"<i>{sub}</i>" if sub else ""}</div>'
    if name == 'show':
        body = (f'<img data-c="{",".join(map(str, crop))}" src="{src}">'
                '<div class=play><svg width=96 height=96 viewBox="0 0 24 24"><path d="M8 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 8 4.5z" fill="#fff"/></svg></div>')
    elif name == 'magazine':
        body = ('<div style="position:absolute;inset:0;background:radial-gradient(760px 560px at 50% 40%,#17306f,#0b1433 55%,#060a18 85%)"></div>'
                '<img src="src/mag-dec23.jpg" style="width:480px;left:560px;top:34px;border-radius:14px;box-shadow:0 30px 80px #000c">')
    elif name == 'rosters':
        body = ''.join(f'<div class=sl style="left:{x}px"><img data-s="{d}" src="src/{d.split(",")[0]}.jpg"></div>' for x, d in
                       [(0, 'vandy90,1195,15,1500'), (400, 'fsu16,665,230,1420'), (800, 'carolina32,1170,200,1474'), (1200, 'carolina11,1330,190,1330')])
    else:
        body = f'<img data-c="{",".join(map(str, crop))}" src="{src}">'
    out.append(f'<div class=a id={name}>{body}{bar}</div>')
out.append("""<script>
for(const i of document.querySelectorAll('img[data-c]')){const[x,y,w]=i.dataset.c.split(',').map(Number),s=1600/w,f=()=>{i.style.width=i.naturalWidth*s+'px';i.style.left=-x*s+'px';i.style.top=-y*s+'px'};i.complete?f():i.onload=f}
for(const i of document.querySelectorAll('img[data-s]')){const a=i.dataset.s.split(','),x=+a[1],y=+a[2],h=+a[3],s=900/h,f=()=>{i.style.width=i.naturalWidth*s+'px';i.style.left=-x*s+'px';i.style.top=-y*s+'px'};i.complete?f():i.onload=f}
</script>""")
(here / 'v2.html').write_text(''.join(out))
(here / 'v2.cjs').write_text("""const {chromium}=require('/opt/node22/lib/node_modules/playwright');(async()=>{const b=await chromium.launch();const D=__dirname;require('fs').mkdirSync(D+'/v2',{recursive:true});
let p=await b.newPage({viewport:{width:1600,height:1000}});await p.goto('file://'+D+'/v2.html',{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
const ids=await p.$$eval('.a',e=>e.map(x=>x.id));for(const i of ids)await p.locator('#'+i).screenshot({path:D+'/v2/'+i+'.png'});
require('fs').writeFileSync(D+'/v2/sheet.html','<body style="margin:0;background:#060a18;width:760px;padding:10px;box-sizing:border-box;display:grid;grid-template-columns:1fr 1fr;gap:10px">'+ids.map(i=>'<img style="width:365px;border-radius:14px" src="'+i+'.png">').join(''));
p=await b.newPage({viewport:{width:760,height:200},deviceScaleFactor:2});await p.goto('file://'+D+'/v2/sheet.html',{waitUntil:'load'});await p.screenshot({path:D+'/v2/sheet.png',fullPage:true});await b.close()})()""")
