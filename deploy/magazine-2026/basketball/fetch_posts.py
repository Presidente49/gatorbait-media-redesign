#!/usr/bin/env python3
"""Read-only: fetch published GatorBait posts and freeze their bodies for the basketball issue.

Nothing here writes to Wix. It GETs the public post page, takes the server-rendered article body
(section[data-hook="post-description"]) and keeps only p, h3 (from h2/h3), blockquote, strong, em
and site links, in the writer's own words. Images, captions and the opening photo-credit line are
left out (the issue carries photo credits itself). Output: posts.json next to this file, or --out.

Usage: python3 fetch_posts.py [--out PATH]   (posts and slugs are listed in POSTS below)
"""
import html, json, re, sys, urllib.request
from html.parser import HTMLParser
from pathlib import Path

# slug, author, kicker, original date (AP style), wix post id. Dates are the posts' own firstPublishedDate in ET.
POSTS = [
    ('orlando-magic-no-9-gators-pull-away-from-georgia-tech-92-77', 'GatorBait Staff', 'Georgia Tech recap', 'Dec. 12, 2026', '132684db-af2f-4c70-8e55-dd425b738787'),
    ('eight-minute-barrage-shows-gators-how-good-they-can-be', 'Franz Beard', 'Franz Beard', 'Dec. 13, 2026', '5255b7f9-4db9-40d6-b492-38db56216e30'),
    ('golden-we-re-further-along-than-we-were-last-year', 'Franz Beard', 'Franz Beard', 'Dec. 10, 2026', 'd9ecfd2b-c348-4982-82b8-4fed13497d91'),
    ('florida-is-8-2-and-no-9-what-10-games-say-about-the-gators', 'GatorBait Staff', 'Season check', 'Dec. 8, 2026', '89dd4742-25c0-452c-8059-b2d77d4b4ecd'),
    ('let-s-hope-it-s-another-89-years-before-duke-comes-back-to-gainesville', 'Buddy Martin', 'Buddy Martin', 'Dec. 2, 2026', '94276efe-6e18-41f8-8a7d-30d1456c2a8f'),
]
BASE = 'https://www.gatorbaitmedia.com/post/'


class Body(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.out = []; self.depth_skip = 0; self.stack = []; self.cur = None; self.fmt = []
        self.in_section = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in ('figure', 'svg', 'button', 'script', 'style'):
            self.depth_skip += 1; return
        if self.depth_skip: return
        if tag in ('p', 'h2', 'h3', 'h4', 'blockquote'):
            self.cur = {'tag': 'h3' if tag in ('h2', 'h3', 'h4') else tag, 'buf': []}
        elif self.cur is not None:
            if tag in ('strong', 'b'): self.cur['buf'].append('<strong>')
            elif tag in ('em', 'i'): self.cur['buf'].append('<em>')
            elif tag == 'a':
                href = a.get('href', '')
                href = re.sub(r'^https?://(www\.)?gatorbaitmedia\.com', '', href)
                if href.startswith('/'): self.cur['buf'].append('<a href="%s">' % html.escape(href, quote=True)); self.stack.append('a')
                else: self.stack.append('x')
        if tag in ('strong', 'b', 'em', 'i') and self.cur is not None: self.stack.append(tag)

    def handle_endtag(self, tag):
        if tag in ('figure', 'svg', 'button', 'script', 'style'):
            self.depth_skip = max(0, self.depth_skip - 1); return
        if self.depth_skip: return
        if tag in ('p', 'h2', 'h3', 'h4', 'blockquote') and self.cur is not None:
            txt = ''.join(self.cur['buf']).strip()
            plain = re.sub(r'<[^>]+>', '', txt).strip()
            if plain: self.out.append((self.cur['tag'], txt))
            self.cur = None; self.stack = []
        elif self.cur is not None:
            if tag in ('strong', 'b'): self.cur['buf'].append('</strong>')
            elif tag in ('em', 'i'): self.cur['buf'].append('</em>')
            elif tag == 'a' and self.stack:
                k = self.stack.pop()
                if k == 'a': self.cur['buf'].append('</a>')

    def handle_data(self, data):
        if self.depth_skip or self.cur is None: return
        self.cur['buf'].append(html.escape(data, quote=False))


def fetch(slug):
    req = urllib.request.Request(BASE + slug, headers={'User-Agent': 'Mozilla/5.0'})
    return urllib.request.urlopen(req, timeout=60).read().decode('utf-8', 'ignore')


def straighten(s):
    # House style: straight quotes. Dashes are left exactly as the writer typed them (reported by the checker, never silently changed).
    return s.replace('‘', "'").replace('’', "'").replace('“', '"').replace('”', '"').replace(' ', ' ')


def main():
    out = Path(sys.argv[sys.argv.index('--out') + 1]) if '--out' in sys.argv else Path(__file__).with_name('posts.json')
    res = []
    for slug, author, kicker, date, pid in POSTS:
        page = fetch(slug)
        m = re.search(r'<section[^>]*data-hook="post-description"[^>]*>(.*?)</section>', page, re.S)
        if not m: raise SystemExit('no body for ' + slug)
        title = html.unescape(re.search(r'<meta property="og:title" content="([^"]*)"', page).group(1))
        paid = bool(re.search(r'data-hook="paywall|post-paywall|subscribers? only', m.group(1), re.I))
        p = Body(); p.feed(m.group(1))
        blocks = p.out
        # Drop the opening photo-credit line the posts carry as their first paragraph.
        if blocks and re.match(r'^<em>[^<]*Photo (by|courtesy|:)[^<]*</em>$', blocks[0][1]): blocks = blocks[1:]
        body = ''.join('<%s>%s</%s>' % (t, straighten(x), t) for t, x in blocks)
        res.append(dict(postId=pid, slug=slug, url='/post/' + slug, title=straighten(re.sub(r' \| GatorBait.*$', '', title)), author=author, kicker=kicker, date=date,
                        paid=paid, chars=len(re.sub(r'<[^>]+>', '', body)), html=body))
        print(slug, len(blocks), 'blocks', res[-1]['chars'], 'chars', 'PAID' if paid else '')
    out.write_text(json.dumps(res, ensure_ascii=False, indent=1))


if __name__ == '__main__':
    main()
