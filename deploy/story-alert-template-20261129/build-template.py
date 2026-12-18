#!/usr/bin/env python3
"""Build the GatorBait automatic story-alert email (Wix automation e4ff0da9, email action 923601ea).

Source of truth for the Nov. 29, 2026 template. It starts from the exact live content saved in
rollback/content-before.json (Get Email Content response), keeps the WEB editor format, the subject,
preheader, placeholder defaults, skin, settings and the native footer region object byte for byte,
changes a few global styles and replaces the other regions with the new layout.

Outputs (next to this file):
  content-after.json      Set Email Content body ({"content": {...}}) for the new template.
  content-no-promo.json   The same content without the Cyber Weekend promo region (remove after Dec. 1).
  patch.json              Style patch + new regions, applied in the Wix sandbox to the live content
                          (the live footer object is re-used there), gated by the expected FNV hash.
  mock.html               Local approximation for design review only (not the provider render).

Run: python3 -I build-template.py      (exits non-zero if any gate fails)
"""
import html
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

HERE = Path(__file__).resolve().parent

# ---------------------------------------------------------------- palette and type
NAVY = "#08143A"          # sale band / cover navy
CREAM = "#F3ECDD"         # cover masthead cream, used on navy
PAPER = "#FBF7EE"         # email body ("cream paper")
ORANGE = "#FA4616"        # Florida orange: bands, buttons, accents on navy
ORANGE_TEXT = "#C94013"   # darker orange for small text on paper (AA contrast)
INK = "#2B3245"           # body copy
RULE = "#E3D8C4"
FONT = "Barlow,Arial,Helvetica,sans-serif"

# ---------------------------------------------------------------- links (exact, from the brief)
MAGAZINE_URL = "https://www.gatorbaitmedia.com/magazine?utm_source=email&utm_medium=story_alert&utm_campaign=magazine"
PRICING_URL = "https://www.gatorbaitmedia.com/pricing-plans?utm_source=email&utm_medium=story_alert&utm_campaign=cyber_weekend_2026"
SHOW_URL = "https://www.youtube.com/@TheBuddyMartinShow/live"
RECRUITING_URL = "https://www.gatorbaitmedia.com/recruiting"
HOME_URL = "https://www.gatorbaitmedia.com/"
COVER_CARD_URL = "https://static.wixstatic.com/media/d3cfa5_ec319961e6e744c2ac5b43d79446faf4~mv2.jpg"
COVER_CARD_URI = "d3cfa5_ec319961e6e744c2ac5b43d79446faf4~mv2.jpg"
# Alt text of the same card as set on post 4be515d7 (verified by the desk).
# Wix does not resolve placeholders inside image altText (provider preview, Nov. 29: alt="${title}" stayed literal),
# so the dynamic story photo gets a static alt that names the link's purpose. imageLink and url do resolve.
STORY_ALT = "Story photo: read the full story on GatorBaitMedia.com"
COVER_CARD_ALT = ("GatorBait Magazine cover, Flowers in Flight: J'Vari Flowers leaps for an interception "
                  "against Florida State. Photo illustration; photo by Chris Spears, GatorBait Media.")

# ---------------------------------------------------------------- approved copy (exact)
MAG_LINE = "Flowers in Flight: the Florida State postgame edition"
PROMO_HEAD = "All Access is $49. And it stays $49."
PROMO_BODY_1 = "Every column and story, all season. Use code "
PROMO_CODE = "GATOR49"
PROMO_BODY_2 = " at checkout. Ends Tuesday, Dec. 1."
PROMO_COPY = PROMO_HEAD + " " + PROMO_BODY_1 + PROMO_CODE + PROMO_BODY_2
PROMO_BUTTON = "Get All Access for $49"
SHOW_LINE = "Live Monday through Thursday at 9 p.m. ET."

# ---------------------------------------------------------------- region ids (fixed, recorded in README)
RID = {
    "masthead": "5b0f3c1e-8d2a-4c6e-9a41-2f7d6e0b1a01",
    "story_image": "5b0f3c1e-8d2a-4c6e-9a41-2f7d6e0b1a02",
    "story_text": "5b0f3c1e-8d2a-4c6e-9a41-2f7d6e0b1a03",
    "story_button": "5b0f3c1e-8d2a-4c6e-9a41-2f7d6e0b1a04",
    "mag_head": "5b0f3c1e-8d2a-4c6e-9a41-2f7d6e0b1a05",
    "mag_image": "5b0f3c1e-8d2a-4c6e-9a41-2f7d6e0b1a06",
    "mag_line": "5b0f3c1e-8d2a-4c6e-9a41-2f7d6e0b1a07",
    "promo": "5b0f3c1e-8d2a-4c6e-9a41-2f7d6e0b1a08",
    "show_text": "5b0f3c1e-8d2a-4c6e-9a41-2f7d6e0b1a09",
    "show_button": "5b0f3c1e-8d2a-4c6e-9a41-2f7d6e0b1a10",
    "more": "5b0f3c1e-8d2a-4c6e-9a41-2f7d6e0b1a11",
}
PROMO_REGION_IDS = [RID["promo"]]


def css(**kw):
    return ";".join(f"{k.replace('_', '-')}:{v}" for k, v in kw.items())


def band(bg, top, bottom):
    """Full-bleed colored text region (zero side margins; same shape Wix's editor stores)."""
    return {"backgroundColor": bg, "marginTop": "0px", "marginBottom": "0px", "marginLeft": "0px",
            "marginRight": "0px", "paddingTop": top, "paddingBottom": bottom,
            "paddingLeft": "32px", "paddingRight": "32px"}


def pad(top, bottom, side="32px"):
    return {"paddingTop": top, "paddingBottom": bottom, "paddingLeft": side, "paddingRight": side}


def single_quote_attrs(html_str):
    """Write attributes as name='value' (valid HTML; no JSON backslashes, so the patch can be carried exactly)."""
    attr = re.compile("(\\s[a-zA-Z-]+)=\"([^\"']*)\"")
    out = attr.sub(lambda m: m.group(1) + "='" + m.group(2) + "'", html_str)
    assert '"' not in out, "unconverted double quote in region HTML"
    return out


def text_region(rid, html_str, region_style):
    html_str = single_quote_attrs(html_str)
    return {"type": "text", "regionId": rid,
            "data": {"html": html_str, "fonts": [], "systemFontsOnly": True, "styles": {"region": region_style}},
            "fixed": False}


def label(text, color, mt="0"):
    return (f'<p style="{css(margin=f"{mt} 0 0", font_family=FONT, font_size="12px", line_height="1.5", letter_spacing="2px", font_weight="bold", color=color, text_align="left", text_transform="uppercase")}">'
            f'{text}</p>')


def arrow_link(href, text):
    return (f'<p style="{css(margin="0", padding="12px 0", border_bottom=f"1px solid {RULE}", font_family=FONT, font_size="17px", line_height="1.3", text_align="left")}">'
            f'<a href="{html.escape(href)}" style="{css(padding="13px 0", color=NAVY, font_weight="bold", text_decoration="none")}">'
            f'{text} <span style="color:{ORANGE}">&#8594;</span></a></p>')


def build_regions():
    regions = []
    # (masthead) navy band, cream wordmark, small section line.
    regions.append(text_region(RID["masthead"],
        f'<div style="{css(background_color=NAVY, text_align="left")}">'
        f'<h1 style="{css(margin="0", font_family=FONT, font_size="46px", line_height="1", font_weight="900", letter_spacing="1px", color=CREAM, text_align="left")}">'
        f'<a href="{HOME_URL}" style="{css(padding="4px 0", color=CREAM, text_decoration="none")}">GATORBAIT</a></h1>'
        f'<p style="{css(margin="12px 0 0", padding_top="10px", border_top=f"2px solid {ORANGE}", font_family=FONT, font_size="11px", line_height="1.5", letter_spacing="1.5px", font_weight="bold", color=CREAM, text_align="left", text_transform="uppercase")}">'
        f'News <span style="color:{ORANGE}">&#183;</span> Magazine <span style="color:{ORANGE}">&#183;</span> Buddy Martin Show</p>'
        f'</div>',
        band(NAVY, "30px", "26px")))
    # (a) dynamic story: cover image, headline, excerpt, big orange button.
    regions.append({"type": "image", "regionId": RID["story_image"],
                    "data": {"url": "${coverImageUrl}", "relativeUri": "", "role": "", "placeholderPreviewType": "generic",
                             "altText": STORY_ALT, "imageLink": "${url}",
                             "styles": {"region": pad("0px", "0px", "0px")}},
                    "fixed": False})
    regions.append(text_region(RID["story_text"],
        label("New on GatorBait", ORANGE_TEXT)
        + f'<h2 style="{css(margin="8px 0 0", font_family=FONT, font_size="30px", line_height="1.15", font_weight="800", color=NAVY, text_align="left")}"><bdi>${{title}}</bdi></h2>'
        + f'<p style="{css(margin="14px 0 0", font_family=FONT, font_size="17px", line_height="1.6", color=INK, text_align="left")}"><bdi>${{description}}</bdi></p>',
        pad("28px", "4px")))
    regions.append({"type": "button", "regionId": RID["story_button"],
                    "data": {"url": "${url}", "label": "READ THE FULL STORY", "linkType": "dynamicLink", "buttonAlign": "left",
                             "styles": {"main": {"backgroundColor": ORANGE, "color": "#FFFFFF", "borderWidth": "0px",
                                                 "borderRadius": "2px", "fontWeight": "bold", "fontSize": "18px"},
                                        "region": pad("20px", "36px")}},
                    "fixed": False})
    # (b) This week's GatorBait Magazine: navy band, linked 16:9 cover card, edition line.
    regions.append(text_region(RID["mag_head"],
        f'<div style="{css(background_color=NAVY, text_align="left")}">'
        + f'<h2 style="{css(margin="0", font_family=FONT, font_size="24px", line_height="1.2", font_weight="800", color=CREAM, text_align="left")}">This week&#39;s GatorBait Magazine</h2>'
        + '</div>',
        band(NAVY, "28px", "20px")))
    regions.append({"type": "image", "regionId": RID["mag_image"],
                    "data": {"url": COVER_CARD_URL, "relativeUri": COVER_CARD_URI, "role": "", "thumbnailUrl": "",
                             "width": 1600, "height": 900, "altText": COVER_CARD_ALT, "imageLink": MAGAZINE_URL,
                             "styles": {"region": pad("0px", "0px", "0px")}},
                    "fixed": False})
    regions.append(text_region(RID["mag_line"],
        f'<div style="{css(background_color=NAVY, text_align="left")}">'
        f'<p style="{css(margin="0", font_family=FONT, font_size="20px", line_height="1.35", font_weight="bold", color=CREAM, text_align="left")}">'
        f'<a href="{html.escape(MAGAZINE_URL)}" style="{css(color=CREAM, text_decoration="none")}">{MAG_LINE}</a></p>'
        f'<p style="{css(margin="10px 0 0", font_family=FONT, font_size="15px", line_height="1.5", font_weight="bold", letter_spacing="1.5px", text_align="left", text_transform="uppercase")}">'
        f'<a href="{html.escape(MAGAZINE_URL)}" style="{css(padding="14px 0", color=ORANGE, text_decoration="none")}">Open the Magazine &#8594;</a></p>'
        f'</div>',
        band(NAVY, "20px", "26px")))
    # (c) Cyber Weekend promo: ONE region, removable by regionId after Tuesday, Dec. 1.
    regions.append(text_region(RID["promo"],
        f'<div style="{css(background_color=ORANGE, text_align="left")}">'
        + label("Cyber Weekend", NAVY)
        + f'<h2 style="{css(margin="6px 0 0", font_family=FONT, font_size="28px", line_height="1.15", font_weight="800", color=NAVY, text_align="left")}">{PROMO_HEAD}</h2>'
        + f'<p style="{css(margin="10px 0 0", font_family=FONT, font_size="17px", line_height="1.55", color=NAVY, text_align="left")}">'
          f'{PROMO_BODY_1}<strong>{PROMO_CODE}</strong>{PROMO_BODY_2}</p>'
        + f'<p style="{css(margin="22px 0 0", padding="0 0 16px", text_align="left")}">'
          f'<a href="{html.escape(PRICING_URL)}" style="{css(padding="15px 24px", background_color=NAVY, color="#FFFFFF", font_family=FONT, font_size="17px", line_height="1.2", font_weight="bold", text_decoration="none", border_radius="2px")}">{PROMO_BUTTON}</a></p>'
        + '</div>',
        band(ORANGE, "28px", "30px")))
    # (d) Watch The Buddy Martin Show.
    regions.append(text_region(RID["show_text"],
        f'<h2 style="{css(margin="0", font_family=FONT, font_size="24px", line_height="1.2", font_weight="800", color=NAVY, text_align="left")}">Watch The Buddy Martin Show</h2>'
        f'<p style="{css(margin="8px 0 0", font_family=FONT, font_size="17px", line_height="1.55", color=INK, text_align="left")}">'
        f'<span style="color:{ORANGE}">&#9679;</span> {SHOW_LINE}</p>',
        pad("34px", "4px")))
    regions.append({"type": "button", "regionId": RID["show_button"],
                    "data": {"url": SHOW_URL, "label": "Watch live on YouTube", "linkType": "web", "buttonAlign": "left",
                             "styles": {"main": {"backgroundColor": NAVY, "color": CREAM, "borderWidth": "0px",
                                                 "borderRadius": "2px", "fontWeight": "bold", "fontSize": "17px"},
                                        "region": pad("16px", "30px")}},
                    "fixed": False})
    # (e) More on GatorBait: text links.
    regions.append(text_region(RID["more"],
        f'<div style="{css(border_top=f"2px solid {NAVY}", padding_top="20px", text_align="left")}">'
        f'<h3 style="{css(margin="0 0 6px", font_family=FONT, font_size="20px", line_height="1.3", font_weight="800", color=NAVY, text_align="left")}">More on GatorBait</h3>'
        + arrow_link(MAGAZINE_URL, "Magazine")
        + arrow_link(RECRUITING_URL, "Recruiting")
        + arrow_link(HOME_URL, "Homepage")
        + '</div>',
        pad("4px", "26px")))
    return regions


def css_patch(css_map):
    """Complete replacement objects for the global styles that change (keys already exist)."""
    p = {}
    body = dict(css_map["so-global-body"])
    body.update({"backgroundColor": PAPER, "paddingTop": "0px", "maxWidth": "600px",
                 "borderWidth": "1px", "borderStyle": "solid", "borderColor": RULE})
    p["so-global-body"] = body
    region = dict(css_map["so-global-region"])
    region.update({"marginTop": "0px", "marginBottom": "0px", "marginLeft": "0px", "marginRight": "0px",
                   "paddingLeft": "32px", "paddingRight": "32px"})
    p["so-global-region"] = region
    rtext = dict(css_map["so-global-region-text"])
    rtext.update({"marginTop": "0px", "marginBottom": "0px"})
    p["so-global-region-text"] = rtext
    p1 = dict(css_map["so-global-p1"])
    p1.update({"color": INK, "fontFamily": FONT, "lineHeight": "1.6", "fontSize": "17px"})
    p["so-global-p1"] = p1
    for key in ("so-global-h1", "so-global-title"):
        v = dict(css_map[key])
        v.update({"color": NAVY})
        p[key] = v
    link = dict(css_map["so-global-text a"])
    link.update({"color": NAVY, "textDecoration": "underline"})
    p["so-global-text a"] = link
    b1 = dict(css_map["so-global-b1"])
    b1.update({"backgroundColor": ORANGE, "borderRadius": "2px", "fontSize": "18px"})
    p["so-global-b1"] = b1
    return p


def compact(o):
    return json.dumps(o, ensure_ascii=False, separators=(",", ":"))


def fnv(s):
    h = 0x811C9DC5
    for b in s.encode("utf-8"):
        h ^= b
        h = (h * 0x01000193) & 0xFFFFFFFF
    return format(h, "08x")


class Balance(HTMLParser):
    VOID = {"br", "img", "hr", "meta", "link", "input"}

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack, self.errors, self.text, self.hrefs = [], [], [], []

    def handle_starttag(self, tag, attrs):
        if tag not in self.VOID:
            self.stack.append(tag)
        for k, v in attrs:
            if k == "href":
                self.hrefs.append(v)

    def handle_endtag(self, tag):
        if not self.stack or self.stack[-1] != tag:
            self.errors.append(f"unbalanced </{tag}> (open: {self.stack[-3:]})")
        else:
            self.stack.pop()

    def handle_data(self, data):
        self.text.append(data)


def visible(html_str):
    b = Balance()
    b.feed(html_str)
    b.close()
    return re.sub(r"\s+", " ", "".join(b.text)).strip(), b


def main():
    before = json.loads((HERE / "rollback" / "content-before.json").read_text(encoding="utf-8"))
    assert fnv(compact(before)) == "f7f14422", "rollback/content-before.json is not the verified live copy"
    content_before = before["content"]
    comp = json.loads(content_before["composer"]["composerDataJson"])
    footer = [r for r in comp["regions"] if r["type"] == "footer"]
    assert len(footer) == 1, "expected exactly one footer region"
    footer = footer[0]

    patch = css_patch(comp["styles"]["css"])
    new_regions = build_regions()

    # Apply exactly as the sandbox does: replace style objects in place, replace regions, re-use footer.
    comp_after = json.loads(content_before["composer"]["composerDataJson"])
    for k, v in patch.items():
        assert k in comp_after["styles"]["css"], k
        comp_after["styles"]["css"][k] = v
    comp_after["regions"] = new_regions + [footer]
    composer_after = compact(comp_after)

    content_after = {
        "emailSubject": content_before["emailSubject"],
        "emailPreheader": content_before["emailPreheader"],
        "composer": {"composerDataJson": composer_after, "defaultValues": content_before["composer"]["defaultValues"]},
        "editorType": content_before["editorType"],
    }
    comp_np = json.loads(composer_after)
    comp_np["regions"] = [r for r in comp_np["regions"] if r["regionId"] not in PROMO_REGION_IDS]
    composer_np = compact(comp_np)
    content_np = dict(content_after, composer={"composerDataJson": composer_np,
                                                "defaultValues": content_before["composer"]["defaultValues"]})

    # ------------------------------------------------------------ gates
    problems = []
    tokens = re.findall(r"\$\{([^}]*)\}", composer_after)
    allowed = {"title", "coverImageUrl", "description", "url"}
    if set(tokens) != allowed:
        problems.append(f"placeholders {sorted(set(tokens))} != {sorted(allowed)}")
    for k in allowed:
        if ("${" + k + "}") not in composer_after:
            problems.append(f"missing ${{{k}}}")
    if re.search(r"\$\{(?![a-zA-Z]+\})", composer_after):
        problems.append("malformed ${ token")
    if compact(footer) != compact([r for r in json.loads(composer_after)["regions"] if r["type"] == "footer"][0]):
        problems.append("footer region changed")
    for key in ("emailSubject", "emailPreheader", "editorType"):
        if content_after[key] != content_before[key]:
            problems.append(f"{key} changed")
    if content_after["composer"]["defaultValues"] != content_before["composer"]["defaultValues"]:
        problems.append("defaultValues changed")
    ids = [r["regionId"] for r in comp_after["regions"]]
    if len(ids) != len(set(ids)):
        problems.append("duplicate regionId")
    uuid_re = re.compile(r"^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$")
    for r in new_regions:
        if not uuid_re.match(r["regionId"]):
            problems.append("bad regionId " + r["regionId"])
        if r["type"] not in {"text", "image", "button"}:
            problems.append("unexpected region type " + r["type"])
        d = r["data"]
        need = {"text": ["html"], "image": ["url", "altText"], "button": ["url", "label", "linkType"]}[r["type"]]
        if r["type"] == "image" and "${" in d.get("altText", ""):
            problems.append(f"{r['regionId']}: placeholder in altText (Wix leaves it unresolved)")
        for k in need:
            if not d.get(k):
                problems.append(f"{r['regionId']} missing {k}")
    all_text, links = [], []
    for r in new_regions:
        d = r["data"]
        if r["type"] == "text":
            t, b = visible(d["html"])
            all_text.append(t)
            links += b.hrefs
            problems += [f"{r['regionId']}: {e}" for e in b.errors]
            if b.stack:
                problems.append(f"{r['regionId']}: unclosed {b.stack}")
        elif r["type"] == "image":
            links.append(d.get("imageLink", ""))
        elif r["type"] == "button":
            links.append(d["url"])
            all_text.append(d["label"])
    text = " | ".join(all_text)
    allowed_links = {"${url}", MAGAZINE_URL, PRICING_URL, SHOW_URL, RECRUITING_URL, HOME_URL}
    for h in links:
        if h not in allowed_links:
            problems.append("unexpected link " + h)
    for must in (PROMO_HEAD, PROMO_BODY_1 + PROMO_CODE + PROMO_BODY_2, PROMO_BUTTON, MAG_LINE, SHOW_LINE,
                 "READ THE FULL STORY", "Watch The Buddy Martin Show", "More on GatorBait",
                 "This week's GatorBait Magazine", "News · Magazine · Buddy Martin Show", "GATORBAIT"):
        if must not in text:
            problems.append("missing copy: " + must)
    if PRICING_URL not in links or SHOW_URL not in links or RECRUITING_URL not in links or HOME_URL not in links:
        problems.append("a required link is missing")
    if links.count(MAGAZINE_URL) < 3:
        problems.append("magazine links missing")
    if re.search("[‘’“”—]", text + COVER_CARD_ALT):
        problems.append("curly quote or em dash in copy")
    if "Monday" in text.replace("Monday through Thursday", ""):
        problems.append("unexpected Monday reference")
    size = len(composer_after.encode("utf-8"))
    if size >= 2_000_000:
        problems.append("composer too large")
    np_ids = [r["regionId"] for r in comp_np["regions"]]
    if [i for i in ids if i not in PROMO_REGION_IDS] != np_ids:
        problems.append("no-promo variant differs beyond the promo region")
    if any(PROMO_CODE in r["data"].get("html", "") for r in comp_np["regions"] if r["type"] == "text"):
        problems.append("no-promo variant still mentions the code")

    # ------------------------------------------------------------ outputs
    (HERE / "content-after.json").write_text(compact({"content": content_after}) + "\n", encoding="utf-8")
    (HERE / "content-no-promo.json").write_text(compact({"content": content_np}) + "\n", encoding="utf-8")
    sandbox_patch = {"cssPatch": patch, "regionsBeforeFooter": new_regions,
                     "expect": {"composerFnv": fnv(composer_after), "composerLen": len(composer_after)}}
    (HERE / "patch.json").write_text(compact(sandbox_patch) + "\n", encoding="utf-8")
    report = {
        "composerFnv": fnv(composer_after), "composerChars": len(composer_after), "composerBytes": size,
        "noPromoComposerFnv": fnv(composer_np), "noPromoComposerChars": len(composer_np),
        "patchFileFnv": fnv(compact(sandbox_patch)), "regions": [r["type"] for r in comp_after["regions"]],
        "placeholders": sorted(set(tokens)), "links": sorted(set(links)), "promoRegionIds": PROMO_REGION_IDS,
        "problems": problems,
    }
    print(json.dumps(report, indent=2, ensure_ascii=False))
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
