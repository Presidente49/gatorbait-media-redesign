"""Daily growth log: public YouTube views for the show channel, plus whether the site's roundup ran.

Reads two public feeds, appends one line per video to youtube.jsonl and rewrites README.md.
No keys, no private numbers. Usage: python3 tools/growth/youtube_log.py <output folder>
"""
import datetime as dt
import gzip
import json
import pathlib
import statistics
import sys
import time
import urllib.request
import xml.etree.ElementTree as ET
from zoneinfo import ZoneInfo

CHANNEL = "UCtR8b1sKFuwaRjKy5BiXRvA"
YT = f"https://www.youtube.com/feeds/videos.xml?channel_id={CHANNEL}"
SITE = "https://www.gatorbaitmedia.com/blog-feed.xml"
NS = {"a": "http://www.w3.org/2005/Atom", "y": "http://www.youtube.com/xml/schemas/2015",
      "m": "http://search.yahoo.com/mrss/"}


def fetch(url):
    for n in range(5):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
            raw = urllib.request.urlopen(req, timeout=30).read()
            return gzip.decompress(raw) if raw[:2] == b"\x1f\x8b" else raw
        except Exception:
            if n == 4:
                raise
            time.sleep(10 * (n + 1))


def videos(xml):
    for e in ET.fromstring(xml).findall("a:entry", NS):
        g = e.find("m:group", NS)
        desc = (g.findtext("m:description", "", NS) or "").strip()
        stats = g.find("m:community/m:statistics", NS)
        yield {"id": e.findtext("y:videoId", "", NS), "published": e.findtext("a:published", "", NS),
               "title": e.findtext("a:title", "", NS),
               "views": int(stats.get("views")) if stats is not None else None,
               "link_first": "gatorbaitmedia.com" in (desc.splitlines() or [""])[0].lower(),
               "link_any": "gatorbaitmedia.com" in desc.lower()}


def main(out):
    out = pathlib.Path(out)
    out.mkdir(parents=True, exist_ok=True)
    log = out / "youtube.jsonl"
    old = [json.loads(x) for x in log.read_text().splitlines()] if log.exists() else []
    last = {r["id"]: r for r in old}
    now = dt.datetime.now(dt.timezone.utc)
    rows = list(videos(fetch(YT)))
    if not rows:
        sys.exit("The YouTube feed had no videos; nothing saved.")
    for r in rows:
        r["read"] = now.isoformat(timespec="seconds")
        prev = last.get(r["id"])
        r["gained"] = r["views"] - prev["views"] if prev and None not in (r["views"], prev["views"]) else None
        age = (now - dt.datetime.fromisoformat(r["published"])).total_seconds() / 86400
        r["per_day"] = round(r["views"] / max(age, 1)) if r["views"] is not None else None
    with log.open("a") as f:
        for r in rows:
            f.write(json.dumps({k: r[k] for k in ("read", "id", "published", "title", "views", "link_first", "link_any")}) + "\n")
    day = now.astimezone(ZoneInfo("America/New_York"))
    stamp = f"{day:%b}. {day.day}".replace("May.", "May")
    titles = [i.findtext("title", "") for i in ET.fromstring(fetch(SITE)).iter("item")]
    ran = any(t.startswith("GatorBait News") and f"{stamp}:" in t for t in titles)
    rates = [r["per_day"] for r in rows if r["per_day"] is not None]
    med = statistics.median(rates) if rates else 0
    md = [f"# Growth log, {stamp}, {day:%-I:%M %p} ET", "",
          "Written by `tools/growth/youtube_log.py` every day. Public numbers only.", "",
          f"- Today's GatorBait News roundup in the site feed: **{'yes' if ran else 'NO'}**",
          f"- Newest 15 videos with our link on the FIRST line: **{sum(r['link_first'] for r in rows)}**; anywhere: {sum(r['link_any'] for r in rows)}",
          f"- Middle video: {med:.0f} views a day", "",
          "| Video | Views | Since last read | Views a day | Link first |", "| --- | ---: | ---: | ---: | --- |"]
    for r in sorted(rows, key=lambda r: -(r["per_day"] or 0)):
        t = r["title"].replace("|", "/")
        gain = "new" if r["gained"] is None else f"{r['gained']:+d}"
        md.append(f"| {t} | {r['views']} | {gain} | {r['per_day']} | {'yes' if r['link_first'] else 'no'} |")
    (out / "README.md").write_text("\n".join(md) + "\n")
    print("\n".join(md))


if __name__ == "__main__":
    main(sys.argv[1])
