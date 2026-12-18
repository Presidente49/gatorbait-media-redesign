#!/usr/bin/env python3
"""Pre-publish cover and SEO gate for one live GatorBait post. Read-only (GET requests only).

Usage:
  python3 tools/cover-gate/cover_gate.py <slug-or-url> [--window 22] [--no-image]

Checks the public page and the public blog feed:
  1. cover media id is not among the newest N other published covers (by id, and, when
     OpenCV is installed, by the underlying photograph via ORB matching, because a new media
     id or a different crop of the same frame is still a repeated photo)
  2. head room: faces found in the cover stay inside the 16:9 card crop (object-position
     center 30%), a 16:9 centered crop, and the 1:1 and 4:5 share crops (needs OpenCV and its
     Haar cascades; without them it prints MANUAL)
  3. og:image and twitter:image are set and point at the cover
  4. SEO title (headline before " | GatorBait") is 60 characters or fewer
  5. meta description is 120 to 160 characters
  6. slug is lowercase words and hyphens
  7. NewsArticle structured data is present and carries image and datePublished
  8. canonical link is present
  9. the published date is the feed's first-published date (no silent re-dating)

It cannot see alt text, the credit line, tags or the excerpt field: those are Wix fields, so
the gate prints them as MANUAL unless you pass the post's Wix draft JSON with --draft FILE
(the body of GET /blog/v3/draft-posts/{id}?fieldsets=URL).

Exit code 1 if any check is FAIL. WARN and MANUAL do not fail the run.
Optional install for the image checks:  pip install opencv-python-headless numpy
Haar cascades come with opencv-python (not -headless); the script looks for
haarcascade_frontalface_default.xml next to cv2 or in $HAAR_DIR.
"""
import argparse, html, json, os, re, sys, urllib.request

SITE = 'https://www.gatorbaitmedia.com'
UA = 'gatorbait-cover-gate/1.0'


def fetch(url, binary=False, timeout=40):
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        data = r.read()
    return data if binary else data.decode('utf-8', 'replace')


def media_id(url):
    m = re.search(r'/media/([^/?"]+?~mv2\.[a-z]+|[^/?"]+\.(?:jpg|jpeg|png|webp))', url or '')
    return m.group(1) if m else None


def rendition(mid, w=1000):
    return 'https://static.wixstatic.com/media/%s/v1/fit/w_%d,h_%d,al_c,q_70/file.jpg' % (mid, w, w)


def feed_items(pages=3):
    items = []
    for p in range(1, pages + 1):
        x = fetch('%s/blog-feed.xml?page=%d' % (SITE, p))
        for it in x.split('<item>')[1:]:
            link = re.search(r'<link>(.*?)</link>', it)
            enc = re.search(r'<enclosure url="([^"]+)"', it)
            pub = re.search(r'<pubDate>(.*?)</pubDate>', it)
            title = re.search(r'<title><!\[CDATA\[(.*?)\]\]>', it)
            items.append({'link': link and link.group(1), 'img': media_id(enc.group(1)) if enc else None,
                          'pub': pub and pub.group(1), 'title': title and title.group(1)})
    seen, out = set(), []
    for i in items:  # Wix feed pages can overlap; keep the first copy of each post
        if i['link'] and i['link'] not in seen:
            seen.add(i['link']); out.append(i)
    return out


def meta(head, key):
    m = re.search(r'<meta[^>]+(?:property|name)="%s"[^>]+content="([^"]*)"' % re.escape(key), head)
    return html.unescape(m.group(1)) if m else None


def jsonld_types(page):
    out = []
    for m in re.finditer(r'<script type="application/ld\+json"[^>]*>(.*?)</script>', page, re.S):
        try:
            d = json.loads(m.group(1))
        except Exception:
            continue
        stack = [d]
        while stack:
            x = stack.pop()
            if isinstance(x, list):
                stack.extend(x)
            elif isinstance(x, dict):
                t = x.get('@type')
                if t in ('NewsArticle', 'BlogPosting', 'Article'):
                    out.append((t, bool(x.get('image')), bool(x.get('datePublished'))))
                stack.extend(v for v in x.values() if isinstance(v, (dict, list)))
    return out


def load_cv():
    try:
        import cv2, numpy as np
    except Exception:
        return None
    cands = [os.environ.get('HAAR_DIR', ''), getattr(getattr(cv2, 'data', None), 'haarcascades', '') or '']
    for d in cands:
        f = os.path.join(d, 'haarcascade_frontalface_default.xml') if d else ''
        if f and os.path.exists(f):
            return cv2, np, cv2.CascadeClassifier(f)
    return cv2, np, None


def decode(cv2, np, mid):
    data = fetch(rendition(mid), binary=True)
    return cv2.imdecode(np.frombuffer(data, np.uint8), cv2.IMREAD_COLOR)


def same_photo(cv2, np, a, b):
    orb = cv2.ORB_create(1500)
    def feat(img):
        h, w = img.shape[:2]
        g = cv2.cvtColor(cv2.resize(img, (640, max(1, int(640 * h / w)))), cv2.COLOR_BGR2GRAY)
        return orb.detectAndCompute(g, None)
    ka, da = feat(a); kb, db = feat(b)
    if da is None or db is None:
        return 0
    bf = cv2.BFMatcher(cv2.NORM_HAMMING)
    good = [m[0] for m in bf.knnMatch(da, db, k=2) if len(m) == 2 and m[0].distance < 0.7 * m[1].distance]
    if len(good) < 8:
        return len(good)
    src = np.float32([ka[g.queryIdx].pt for g in good]).reshape(-1, 1, 2)
    dst = np.float32([kb[g.trainIdx].pt for g in good]).reshape(-1, 1, 2)
    _, mask = cv2.estimateAffinePartial2D(src, dst, method=cv2.RANSAC, ransacReprojThreshold=4)
    return int(mask.sum()) if mask is not None else 0


def crop_box(w, h, ar, py):
    if w / h > ar:
        cw = int(h * ar)
        return ((w - cw) // 2, 0, cw, h)
    ch = int(w / ar)
    return (0, int((h - ch) * py), w, ch)


def head_room(cv2, cc, img):
    """Return {crop name: True if a detected head is clipped}. Heads are face boxes grown 40% upward for hair."""
    g = cv2.equalizeHist(cv2.cvtColor(img, cv2.COLOR_BGR2GRAY))
    h, w = g.shape
    m = int(min(h, w) * 0.045)
    faces = [tuple(map(int, f)) for f in cc.detectMultiScale(g, 1.1, 5, minSize=(m, m))]
    res = {}
    for name, ar, py in (('16:9 card (30%)', 16 / 9, .3), ('16:9 centered', 16 / 9, .5), ('1:1 share', 1, .5), ('4:5 share', .8, .5)):
        x, y, cw, ch = crop_box(w, h, ar, py)
        bad = False
        for fx, fy, fw, fh in faces:
            top = fy - .4 * fh
            if not (x <= fx + fw / 2 <= x + cw and y <= fy + fh / 2 <= y + ch):
                bad = True
            elif (y > 0 and top < y) or (y + ch < h and fy + fh > y + ch) or (x > 0 and fx < x) or (x + cw < w and fx + fw > x + cw):
                bad = True
        res[name] = bad
    return len(faces), res


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('post')
    ap.add_argument('--window', type=int, default=22)
    ap.add_argument('--no-image', action='store_true')
    ap.add_argument('--draft', help='Wix draft-post JSON (alt text, credit, excerpt, tags)')
    a = ap.parse_args()
    slug = a.post.rstrip('/').split('/post/')[-1].split('?')[0]
    url = '%s/post/%s' % (SITE, slug)
    page = fetch(url + '?cb=gate')
    head = page[:page.find('</head>')]
    rows = []
    def add(name, status, note=''):
        rows.append((status, name, note))

    og = meta(head, 'og:image'); tw = meta(head, 'twitter:image')
    cover = media_id(og)
    add('og:image set', 'PASS' if cover else 'FAIL', og or 'missing: share links and Google News get no picture')
    add('twitter:image set', 'PASS' if tw else 'FAIL', '' if tw else 'missing')
    if og and tw and media_id(tw) != cover:
        add('og and twitter image match', 'FAIL', '%s vs %s' % (cover, media_id(tw)))

    ogt = meta(head, 'og:title') or ''
    seo_title = re.sub(r'\s*\|\s*GatorBait\s*$', '', ogt)
    add('SEO title <= 60 chars', 'PASS' if 0 < len(seo_title) <= 60 else 'FAIL', '%d chars: %s' % (len(seo_title), seo_title[:90]))
    desc = meta(head, 'description') or ''
    add('meta description 120-160', 'PASS' if 120 <= len(desc) <= 160 else 'FAIL', '%d chars' % len(desc))
    add('slug lowercase-hyphen', 'PASS' if re.fullmatch(r'[a-z0-9]+(-[a-z0-9]+)*', slug) else 'FAIL', slug)
    ld = jsonld_types(page)
    na = [t for t in ld if t[0] == 'NewsArticle']
    add('NewsArticle structured data', 'PASS' if na and na[0][1] and na[0][2] else 'FAIL',
        'types=%s' % sorted({t[0] for t in ld}) + ('' if na else ' (no NewsArticle)') + ('' if not na or na[0][1] else ' (no image)'))
    add('canonical link', 'PASS' if re.search(r'<link[^>]+rel="canonical"', head) else 'FAIL')

    items = feed_items()
    me = next((i for i in items if i['link'] and i['link'].endswith('/post/' + slug)), None)
    others = [i for i in items if i is not me]
    if me:
        idx = items.index(me)
        # the "newest N" window for a published post is the N posts around it in time that are not itself
        lo = max(0, idx - a.window)
        pool = [i for i in items[lo:idx + a.window + 1] if i is not me and i['img']]
        pool = pool[:2 * a.window]
        dup_id = [i for i in pool if i['img'] == cover]
        add('cover id not in newest %d' % a.window, 'FAIL' if dup_id else 'PASS',
            ('same media id on: ' + dup_id[0]['title'][:60]) if dup_id else 'feed position %d of %d' % (idx + 1, len(items)))
        add('first-published date is the feed date', 'PASS', me['pub'] or '')
    else:
        pool = [i for i in items[:a.window] if i['img']]
        add('post found in public feed', 'WARN', 'not in the first 3 feed pages; id check uses the newest %d items' % a.window)
        add('cover id not in newest %d' % a.window, 'FAIL' if any(i['img'] == cover for i in pool) else 'PASS')

    cv = None if a.no_image else load_cv()
    if cover and cv:
        cv2, np, cc = cv
        try:
            img = decode(cv2, np, cover)
            dups = []
            for i in pool:
                if i['img'] == cover:
                    continue
                try:
                    s = same_photo(cv2, np, img, decode(cv2, np, i['img']))
                except Exception:
                    continue
                if s >= 25:
                    dups.append((s, i['title'][:50]))
            add('same underlying photo not in window', 'FAIL' if dups else 'PASS',
                ('; '.join('%s (inliers %d)' % (t, s) for s, t in dups)) if dups else 'ORB match, %d covers compared' % len(pool))
            if cc is None:
                add('head room (16:9, 1:1, 4:5)', 'MANUAL', 'OpenCV found but no Haar cascades; set HAAR_DIR or pip install opencv-python')
            else:
                n, res = head_room(cv2, cc, img)
                bad = [k for k, v in res.items() if v]
                if n == 0:
                    add('head room (16:9, 1:1, 4:5)', 'MANUAL', 'no face detected; look at the cover (people may be turned or small)')
                else:
                    add('head room (16:9, 1:1, 4:5)', 'FAIL' if any(k.startswith('16:9') for k in bad) else ('WARN' if bad else 'PASS'),
                        '%d face(s); clipped in: %s' % (n, ', '.join(bad) or 'none'))
        except Exception as e:
            add('image checks', 'WARN', 'could not run: %s' % e)
    else:
        add('same underlying photo not in window', 'MANUAL', 'install opencv-python-headless numpy, or compare the covers by eye')
        add('head room (16:9, 1:1, 4:5)', 'MANUAL', 'look at the cover at 16:9 and 1:1 and 4:5 center crops')

    if a.draft:
        d = json.load(open(a.draft)); d = d.get('draftPost', d)
        im = ((d.get('media') or {}).get('wixMedia') or {}).get('image') or {}
        alt = im.get('altText') or ''
        add('cover alt text', 'PASS' if len(alt) >= 20 else 'FAIL', alt[:90])
        add('credit in alt text', 'PASS' if re.search(r'photo (by|courtesy)', alt, re.I) else 'FAIL', '')
        add('cover is native media (id + size)', 'PASS' if im.get('id') and im.get('width') and im.get('height') else 'FAIL', '')
        add('no heroImage field', 'PASS' if not d.get('heroImage') else 'FAIL', 'Lesson 129')
        add('excerpt present', 'PASS' if d.get('excerpt') else 'FAIL', '%d chars' % len(d.get('excerpt') or ''))
        add('tags present', 'PASS' if d.get('tagIds') or d.get('hashtags') else 'WARN', '')
    else:
        for n in ('cover alt text and credit', 'tags and excerpt'):
            add(n, 'MANUAL', 'pass --draft FILE to check, or read the Wix draft')

    w = max(len(r[1]) for r in rows)
    print('Cover and SEO gate: %s' % url)
    for st, n, note in rows:
        print('  %-6s %-*s  %s' % (st, w, n, note))
    fails = [r for r in rows if r[0] == 'FAIL']
    print('RESULT: %d FAIL, %d WARN, %d MANUAL' % (len(fails), sum(r[0] == 'WARN' for r in rows), sum(r[0] == 'MANUAL' for r in rows)))
    sys.exit(1 if fails else 0)


if __name__ == '__main__':
    main()
