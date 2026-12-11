#!/usr/bin/env python3
"""Refresh sports-live/buddy-videos.json from The Buddy Martin Show's public YouTube RSS feeds.

The show page and the front-page "Latest from The Buddy Martin Show" row read this file because YouTube's feed
sends no CORS header. Keeps the last good file when YouTube is unreachable or returns fewer than three full shows.

Dec. 11, 2026 fix: the channel feed is flooded with Shorts (vertical clips), which the pages were listing as
"recent shows". Full shows now come from the show's full-episode playlists (Podcast episodes, Florida Gator Lowdown)
plus any non-Short channel upload. YouTube serves /shorts/<id> with 200 for a Short and a 303 redirect for a regular
video; Shorts are dropped from `videos` and kept in a separate `shorts` list.
"""
import html
import json
import re
import sys
import urllib.error
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

CHANNEL = "UCtR8b1sKFuwaRjKy5BiXRvA"
CHANNEL_FEED = f"https://www.youtube.com/feeds/videos.xml?channel_id={CHANNEL}"
FULL_PLAYLISTS = ["PL1twZqsaZwxneDPF2RojFUTMXgr-OK41I", "PLIekxRlp1omM"]
OUT = Path(__file__).resolve().parent.parent / "sports-live" / "buddy-videos.json"
KEEP = 15
UA = {"User-Agent": "GatorBait feed refresh"}


def get(url: str) -> str:
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
        return r.read().decode("utf-8")


def parse(xml: str):
    vids = []
    for m in re.finditer(r"<entry>(.*?)</entry>", xml, re.S):
        e = m.group(1)
        vid = re.search(r"<yt:videoId>(.*?)</yt:videoId>", e)
        title = re.search(r"<title>(.*?)</title>", e, re.S)
        pub = re.search(r"<published>(.*?)</published>", e)
        if vid and title and pub:
            vids.append({"id": vid.group(1).strip(), "title": html.unescape(title.group(1)).strip(), "published": pub.group(1).strip()})
    return vids


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k):
        return None


def is_short(vid: str):
    """True for a Short, False for a regular video, None when YouTube can't say."""
    opener = urllib.request.build_opener(NoRedirect)
    try:
        r = opener.open(urllib.request.Request(f"https://www.youtube.com/shorts/{vid}", headers=UA, method="HEAD"), timeout=20)
        return r.status == 200
    except urllib.error.HTTPError as exc:
        return False if exc.code in (301, 302, 303, 307, 308) else None
    except Exception:
        return None


def collect():
    full = {}
    for pl in FULL_PLAYLISTS:
        try:
            for v in parse(get(f"https://www.youtube.com/feeds/videos.xml?playlist_id={pl}")):
                full[v["id"]] = v
        except Exception as exc:
            print(f"playlist {pl} unavailable: {exc}")
    shorts = []
    for v in parse(get(CHANNEL_FEED)):
        if v["id"] in full:
            continue
        s = is_short(v["id"])
        if s is True:
            shorts.append(v)
        elif s is False:
            full[v["id"]] = v
    videos = [v for v in full.values() if is_short(v["id"]) is not True]
    videos.sort(key=lambda v: v["published"], reverse=True)
    shorts.sort(key=lambda v: v["published"], reverse=True)
    return videos[:KEEP], shorts[:12]


def main() -> int:
    try:
        vids, shorts = collect()
    except Exception as exc:  # keep last good file
        print(f"feed unavailable, keeping existing file: {exc}")
        return 0
    if len(vids) < 3:
        print("fewer than three full shows found, keeping existing file")
        return 0
    old = json.loads(OUT.read_text()) if OUT.exists() else {}
    if [v["id"] for v in old.get("videos", [])] == [v["id"] for v in vids] and [v["id"] for v in old.get("shorts", [])] == [v["id"] for v in shorts]:
        print("no new videos")
        return 0
    data = {"channelId": CHANNEL, "fetchedAt": datetime.now(timezone.utc).isoformat(timespec="milliseconds").replace("+00:00", "Z"), "videos": vids, "shorts": shorts}
    OUT.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n")
    print(f"wrote {len(vids)} full shows, {len(shorts)} shorts, newest {vids[0]['published']}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
