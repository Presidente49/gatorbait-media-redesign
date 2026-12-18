#!/usr/bin/env python3
"""Build the Thoughts of the Day cover card (HTML) from a game photo.

House look (docs/START-HERE.md, "Brand look: gator scales on everything"): the brand
gator-scale background, chrome and hot-orange display type, an orange kicker tag and a
glass photo panel. Barlow Condensed and Barlow only.

Usage:
  python3 make.py --photo /path/to/game-photo.jpg --date "Dec. 16, 2026" \
      --credit "Photos by Chris Spears, GatorBait Media" --out /tmp/totd/card.html \
      [--px 0 --py -10 --pw 1017]

--px/--py/--pw place the sharp game photo on the 1600x900 canvas (left, top, width in
canvas pixels). Pick them so the main player's head sits between y=165 and y=590 and
between x=250 and x=900, which keeps it whole in every front-page box (see ../README.md).
Then run render.cjs on the HTML and boxes_sim.py on the JPEG.
"""
import argparse
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]

ap = argparse.ArgumentParser()
ap.add_argument("--photo", required=True)
ap.add_argument("--date", required=True, help='AP style, e.g. "Dec. 16, 2026"')
ap.add_argument("--credit", required=True)
ap.add_argument("--out", default=str(HERE / "build" / "card.html"))
ap.add_argument("--px", type=float, default=0)
ap.add_argument("--py", type=float, default=-10)
ap.add_argument("--pw", type=float, default=1017)
a = ap.parse_args()

photo = Path(a.photo).resolve().as_uri()
portrait = (HERE / "franz-portrait-1400.jpg").as_uri()
bg = (ROOT / "assets" / "brand" / "gatorbait-background-gator-scales-1920x1080.jpg").as_uri()
fonts = (HERE / "fonts").as_uri()

html = f"""<!doctype html><html><head><meta charset="utf-8">
<style>
@font-face{{font-family:"Barlow Condensed";font-weight:800;font-style:normal;src:url("{fonts}/bc-800-normal.woff2") format("woff2")}}
@font-face{{font-family:"Barlow Condensed";font-weight:700;font-style:normal;src:url("{fonts}/bc-700-normal.woff2") format("woff2")}}
@font-face{{font-family:"Barlow";font-weight:700;font-style:normal;src:url("{fonts}/b-700-normal.woff2") format("woff2")}}
@font-face{{font-family:"Barlow";font-weight:600;font-style:normal;src:url("{fonts}/b-600-normal.woff2") format("woff2")}}
/* chrome, hot orange and the blue extrusion are the ones on deploy/category-cards-20261205/card.html */
:root{{--or:#fa4616;--ground:#061e4d;
 --chrome:repeating-linear-gradient(90deg,#ffffff00 0 3px,#5d6b8524 3px 4px),linear-gradient(180deg,#ffffff 0%,#f1f4f9 36%,#b4bfcf 49%,#76839b 52%,#c9d2df 68%,#f6f8fb 88%,#dfe5ee 100%);
 --hot:linear-gradient(180deg,#ffe3cc 0%,#ffa56b 20%,#ff6a2b 42%,#fa4616 62%,#ea3c0d 100%);
 --ext:drop-shadow(0 2px 0 #1a3a8c) drop-shadow(0 4px 0 #13306f) drop-shadow(0 6px 0 #0f2a63) drop-shadow(0 14px 18px #00103caa);
 --exthot:drop-shadow(0 2px 0 #13306f) drop-shadow(0 4px 0 #0f2a63) drop-shadow(0 0 30px #fa461690);
 --cond:"Barlow Condensed","Barlow",Arial,sans-serif;--sans:"Barlow",Arial,sans-serif}}
*{{box-sizing:border-box;margin:0;padding:0}}
html,body{{width:1600px;height:900px;background:var(--ground)}}
#card{{position:relative;width:1600px;height:900px;overflow:hidden;color:#eef3ff;font-family:var(--sans);background:var(--ground)}}
.bg{{position:absolute;inset:0;background:url("{bg}") center/cover no-repeat}}
/* the game photo is sharp on the left and fades into the scales on its right and bottom edges */
.photo{{position:absolute;left:{a.px}px;top:{a.py}px;width:{a.pw}px;height:auto;
 -webkit-mask-image:linear-gradient(90deg,#000 0,#000 68%,transparent 100%),linear-gradient(180deg,#000 0,#000 41.5%,transparent 55%);-webkit-mask-composite:source-in;
 mask-image:linear-gradient(90deg,#000 0,#000 68%,transparent 100%),linear-gradient(180deg,#000 0,#000 41.5%,transparent 55%);mask-composite:intersect}}
.shade-top{{position:absolute;left:0;top:0;width:1017px;height:230px;background:linear-gradient(180deg,rgba(6,30,77,.72) 0,rgba(6,30,77,0) 100%);-webkit-mask-image:linear-gradient(90deg,#000 0,#000 62%,transparent 100%);mask-image:linear-gradient(90deg,#000 0,#000 62%,transparent 100%)}}
.shade-bot{{position:absolute;left:0;width:1000px;top:540px;height:280px;background:linear-gradient(180deg,rgba(6,30,77,0) 0,rgba(6,30,77,.30) 26%,rgba(6,30,77,.84) 42%,rgba(6,30,77,.84) 76%,rgba(6,30,77,0) 100%);-webkit-mask-image:linear-gradient(90deg,#000 0,#000 70%,transparent 100%);mask-image:linear-gradient(90deg,#000 0,#000 70%,transparent 100%)}}
.chrome{{color:#eef2f7;background:var(--chrome);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:var(--ext)}}
.hot{{color:var(--or);background:var(--hot);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:var(--exthot)}}
/* wordmark: y 84-144, inside the desktop lead box (y 59-794), cut whole by the 2.70:1 strip (y 154-746) */
.mark{{position:absolute;left:72px;top:84px;font:800 60px/1 var(--cond);letter-spacing:.02em}}
/* label: kicker row y 593-637, title baseline y 733, date row y 754-785 */
.label{{position:absolute;left:72px;bottom:115px;width:860px;display:flex;flex-direction:column;align-items:flex-start}}
.row1{{display:flex;align-items:center;gap:18px;margin-bottom:10px}}
.kick{{font:800 30px/1.2 var(--cond);letter-spacing:.18em;text-transform:uppercase;color:#fff;padding:5px 14px 3px 18px;background:linear-gradient(180deg,#ff7a3d,#fa4616);box-shadow:0 0 22px #fa461677}}
.who{{font:700 38px/1 var(--cond);letter-spacing:.16em;text-transform:uppercase;color:#fff;text-shadow:0 2px 10px #00103ccc}}
.title{{font:800 100px/.92 var(--cond);letter-spacing:.004em;text-transform:uppercase;white-space:nowrap}}
.row3{{display:flex;align-items:center;gap:16px;margin-top:15px;font:700 31px/1 var(--sans);color:#eef3ff;text-shadow:0 2px 8px #00103c99}}
.row3 i{{display:block;width:74px;height:5px;background:var(--or);box-shadow:0 0 14px #fa461688}}
/* Franz's picture: the glass panel from his column graphic at 85% of its 704x760 size there, same framing (50% 30%) */
.panel{{position:absolute;right:57px;top:100px;width:598px;height:646px;border-radius:22px;overflow:hidden;isolation:isolate;border:2px solid #ffffff55;box-shadow:0 26px 60px #00103c99,0 0 0 6px #0a2a6e66,inset 0 2px 0 #ffffff40;background:#0b1f55}}
.panel img{{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%}}
.panel:after{{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#061e4d66,#061e4d00 28%),linear-gradient(0deg,#061e4daa,#061e4d00 30%);pointer-events:none}}
.site{{position:absolute;left:72px;top:820px;font:700 26px/1 var(--sans);color:#fff;padding-bottom:9px;border-bottom:4px solid var(--or);text-shadow:0 2px 8px #00103c99}}
.credit{{position:absolute;right:59px;top:764px;font:600 18px/1 var(--sans);color:#ffffffd0;letter-spacing:.03em;text-shadow:0 1px 4px #000a}}
</style></head><body>
<div id="card">
  <div class="bg"></div>
  <img class="photo" src="{photo}" alt="">
  <div class="shade-top"></div><div class="shade-bot"></div>
  <div class="mark"><span class="chrome">GATOR</span><span class="hot">BAIT</span></div>
  <div class="panel"><img src="{portrait}" alt=""></div>
  <div class="label">
    <div class="row1"><span class="kick">Column</span><span class="who">Franz Beard</span></div>
    <div class="title" id="title"><span class="chrome">Thoughts of the</span> <span class="hot">Day</span></div>
    <div class="row3" id="row3"><i></i><span>{a.date}</span></div>
  </div>
  <div class="site">gatorbaitmedia.com</div>
  <div class="credit" id="credit">{a.credit}</div>
</div></body></html>"""
out = Path(a.out)
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(html, encoding="utf-8")
print("wrote", out)
