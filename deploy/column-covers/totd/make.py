#!/usr/bin/env python3
"""Build the Thoughts of the Day cover card (HTML) from a game photo.

Usage:
  python3 make.py --photo /path/to/game-photo.jpg --date "Dec. 16, 2026" \
      --credit "Game photo by Chris Spears, GatorBait Media" --out build/card.html \
      [--px 0 --py -10 --pw 1017]

--px/--py/--pw place the sharp game photo on the 1600x900 canvas (left, top, width in
canvas pixels). Pick them so the main player's head sits between y=165 and y=590 and
between x=250 and x=900, which keeps it whole in every front-page box (see ../README.md).
Then run render.cjs on the HTML and boxes_sim.py on the JPEG.
"""
import argparse
from pathlib import Path

HERE = Path(__file__).resolve().parent

ap = argparse.ArgumentParser()
ap.add_argument("--photo", required=True)
ap.add_argument("--date", required=True, help='AP style, e.g. "Dec. 16, 2026"')
ap.add_argument("--credit", required=True)
ap.add_argument("--out", default=str(HERE / "build" / "card.html"))
ap.add_argument("--px", type=float, default=0)
ap.add_argument("--py", type=float, default=-10)
ap.add_argument("--pw", type=float, default=1017)
ap.add_argument("--bgpos", default="40% 12%", help="focus of the blurred backdrop copy")
a = ap.parse_args()

photo = Path(a.photo).resolve().as_uri()
tile = (HERE / "franz-tile.jpg").as_uri()
fonts = (HERE / "fonts").as_uri()

html = f"""<!doctype html><html><head><meta charset="utf-8">
<style>
@font-face{{font-family:"Barlow Condensed";font-weight:900;font-style:normal;src:url("{fonts}/bc-900-normal.woff2") format("woff2")}}
@font-face{{font-family:"Barlow Condensed";font-weight:800;font-style:normal;src:url("{fonts}/bc-800-normal.woff2") format("woff2")}}
@font-face{{font-family:"Barlow Condensed";font-weight:700;font-style:normal;src:url("{fonts}/bc-700-normal.woff2") format("woff2")}}
@font-face{{font-family:"Barlow";font-weight:600;font-style:normal;src:url("{fonts}/b-600-normal.woff2") format("woff2")}}
@font-face{{font-family:"Barlow";font-weight:500;font-style:normal;src:url("{fonts}/b-500-normal.woff2") format("woff2")}}
*{{box-sizing:border-box;margin:0;padding:0}}
html,body{{background:#08143a}}
#card{{position:relative;width:1600px;height:900px;overflow:hidden;background:#08143a;font-family:"Barlow",sans-serif;color:#fff}}
/* backdrop: a blurred, darkened copy of the same game photo fills what the sharp copy does not */
.bgblur{{position:absolute;inset:-70px;background:url("{photo}") {a.bgpos}/cover no-repeat;filter:blur(34px) brightness(.46) saturate(1.1)}}
.photo{{position:absolute;left:{a.px}px;top:{a.py}px;width:{a.pw}px;height:auto;-webkit-mask-image:linear-gradient(90deg,#000 0,#000 70%,transparent 100%);mask-image:linear-gradient(90deg,#000 0,#000 70%,transparent 100%)}}
.shade-top{{position:absolute;left:0;top:0;right:0;height:220px;background:linear-gradient(180deg,rgba(8,20,58,.70) 0,rgba(8,20,58,0) 100%)}}
.shade-bot{{position:absolute;left:0;right:0;bottom:0;height:420px;background:linear-gradient(0deg,rgba(8,20,58,.99) 0,rgba(8,20,58,.97) 34%,rgba(8,20,58,.86) 52%,rgba(8,20,58,.40) 72%,rgba(8,20,58,0) 100%)}}
.edge{{position:absolute;left:0;top:0;bottom:0;width:10px;background:#fa4616}}
/* wordmark: y 86-144, inside the desktop lead box (y 59-794), cut whole by the 2.70:1 strip (y 154-746) */
.logo{{position:absolute;left:72px;top:86px;font:900 58px/1 "Barlow Condensed",sans-serif;letter-spacing:.03em;text-shadow:0 3px 14px rgba(0,0,0,.6)}}
.logo b{{color:#fa4616;font-weight:900}}
/* label: chip row y 592-638, title baseline y 735, date row y 754-785 */
.label{{position:absolute;left:72px;bottom:115px;width:850px}}
.row1{{display:flex;align-items:center;gap:18px;margin-bottom:12px}}
.chip{{background:#fa4616;color:#fff;font:800 30px/1 "Barlow Condensed",sans-serif;letter-spacing:.2em;padding:8px 11px 8px 17px}}
.who{{font:700 38px/1 "Barlow Condensed",sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.6)}}
.title{{font:900 99px/.92 "Barlow Condensed",sans-serif;text-transform:uppercase;letter-spacing:.005em;white-space:nowrap;text-shadow:0 4px 22px rgba(0,0,0,.55)}}
.title span{{color:#fa4616}}
.row3{{display:flex;align-items:center;gap:16px;margin-top:13px;font:600 31px/1 "Barlow",sans-serif;color:rgba(255,255,255,.95)}}
.row3 i{{display:block;width:74px;height:5px;background:#fa4616}}
/* Franz's picture: 598x646, 85% of the 703x760 frame on the column graphic */
.tile{{position:absolute;right:57px;top:100px;width:598px;height:646px;border-radius:22px;overflow:hidden;border:2px solid rgba(255,255,255,.62);box-shadow:0 22px 60px rgba(0,0,0,.6),0 0 0 6px rgba(0,33,165,.35)}}
.tile img{{display:block;width:100%;height:100%;object-fit:cover}}
.site{{position:absolute;left:72px;top:822px;font:600 25px/1 "Barlow",sans-serif;color:rgba(255,255,255,.9);letter-spacing:.02em;padding-bottom:9px;border-bottom:3px solid #fa4616}}
.credit{{position:absolute;right:59px;top:762px;font:500 18px/1 "Barlow",sans-serif;color:rgba(255,255,255,.82);letter-spacing:.02em;text-shadow:0 1px 6px rgba(0,0,0,.7)}}
</style></head><body>
<div id="card">
  <div class="bgblur"></div>
  <img class="photo" src="{photo}" alt="">
  <div class="shade-top"></div><div class="shade-bot"></div><div class="edge"></div>
  <div class="logo">GATOR<b>BAIT</b></div>
  <div class="tile"><img src="{tile}" alt=""></div>
  <div class="label">
    <div class="row1"><span class="chip">COLUMN</span><span class="who">Franz Beard</span></div>
    <div class="title" id="title">Thoughts of the <span>Day</span></div>
    <div class="row3" id="row3"><i></i><span>{a.date}</span></div>
  </div>
  <div class="site">gatorbaitmedia.com</div>
  <div class="credit" id="credit">{a.credit}</div>
</div></body></html>"""
out = Path(a.out)
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(html, encoding="utf-8")
print("wrote", out)
