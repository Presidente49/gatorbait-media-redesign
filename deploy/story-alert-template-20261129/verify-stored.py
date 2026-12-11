#!/usr/bin/env python3
"""Compare the provider's stored content (content-after-stored.json) with the intended build (content-after.json).

The provider normalizes HTML (quote style, hex case, font-name quoting), so the check is semantic:
same subject, preheader, editor type, defaults, global styles, region ids/types/order, image and button
fields, region styles, visible text, link targets and every inline CSS property. Exit 1 on any difference.
Run: python3 -I verify-stored.py [stored.json] [intended.json]
"""
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

HERE = Path(__file__).resolve().parent
stored_path = Path(sys.argv[1]) if len(sys.argv) > 1 else HERE / "content-after-stored.json"
intended_path = Path(sys.argv[2]) if len(sys.argv) > 2 else HERE / "content-after.json"


class P(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.text, self.hrefs, self.styles = [], [], []

    def handle_starttag(self, tag, attrs):
        for k, v in attrs:
            if k == "href":
                self.hrefs.append(v)
            if k == "style":
                self.styles.append((tag, v))

    def handle_data(self, d):
        self.text.append(d)


def parse(h):
    p = P()
    p.feed(h)
    p.close()
    return re.sub(r"\s+", " ", "".join(p.text)).strip(), p.hrefs, p.styles


def props(style):
    out = {}
    for part in style.split(";"):
        if ":" not in part:
            continue
        k, v = part.split(":", 1)
        k, v = k.strip().lower(), v.strip().lower()
        if k == "font-family":
            v = ",".join(x.strip().strip("'\"") for x in v.split(","))
        out[k] = re.sub(r"\s+", " ", v)
    return out


a = json.loads(intended_path.read_text(encoding="utf-8"))["content"]
b = json.loads(stored_path.read_text(encoding="utf-8"))["content"]
ca, cb = json.loads(a["composer"]["composerDataJson"]), json.loads(b["composer"]["composerDataJson"])
issues = []
for k in ("emailSubject", "emailPreheader", "editorType"):
    if a.get(k) != b.get(k):
        issues.append(k)
if a["composer"].get("defaultValues") != b["composer"].get("defaultValues"):
    issues.append("defaultValues")
for k in ("skin", "templateId", "settings", "background", "states", "conditionalOverrides", "version"):
    if ca.get(k) != cb.get(k):
        issues.append("top-level " + k)
if ca["styles"]["css"] != cb["styles"]["css"]:
    issues.append("global css")
if [(r["type"], r["regionId"]) for r in ca["regions"]] != [(r["type"], r["regionId"]) for r in cb["regions"]]:
    issues.append("region order/ids/types")
for ra, rb in zip(ca["regions"], cb["regions"]):
    da, db = ra["data"], rb["data"]
    rid = ra["regionId"][-4:]
    if ra["type"] == "text":
        ta, ha, sa = parse(da["html"])
        tb, hb, sb = parse(db["html"])
        if ta != tb:
            issues.append(f"{rid} text")
        if ha != hb:
            issues.append(f"{rid} links")
        if [t for t, _ in sa] != [t for t, _ in sb]:
            issues.append(f"{rid} styled elements")
        for (t, s1), (_, s2) in zip(sa, sb):
            if props(s1) != props(s2):
                issues.append(f"{rid} <{t}> css {props(s1)} vs {props(s2)}")
        if da.get("styles") != db.get("styles"):
            issues.append(f"{rid} region styles")
    elif da != db:
        issues.append(f"{rid} {ra['type']} data")
print("stored vs intended:", "MATCH (normalization only)" if not issues else issues)
sys.exit(1 if issues else 0)
