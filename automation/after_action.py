#!/usr/bin/env python3
"""After-action SEO and page check for one live GatorBait post. No model calls.

Given a post slug, fetch the public page and the sitemap and print:
title, word count, focus keyword in first paragraph, meta description length,
JSON-LD types, internal links in the body, and whether the post is in /sitemap.xml.

Usage:
  python3 automation/after_action.py <slug> [--keyword "florida state"] [--json]

With no --keyword the slug's content words are used: the check passes when every
one of them appears in the first paragraph. Read-only: GET requests only.
See docs/LEARNING-LOOP.md and skills/gatorbait-writer/references/SEO-ROUTINE.md.
"""
import argparse, html as htmllib, json, re, sys, urllib.request

SITE = 'https://www.gatorbaitmedia.com'
UA = 'gatorbait-after-action/1.0'
STOP = {'a', 'an', 'and', 'at', 'by', 'for', 'from', 'in', 'is', 'it', 'of', 'on', 'or',
        'the', 'to', 'vs', 'with', 'was', 'as'}
META_MIN, META_MAX = 120, 160
TARGETS = {'recruiting': '/recruiting', 'stats': ('/groups', '/florida-football-stats'),
           'magazine': '/magazine'}


def fetch(url, timeout=30):
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read().decode('utf-8', 'replace')


def text(fragment):
    t = re.sub(r'<[^>]+>', ' ', fragment)
    return re.sub(r'\s+', ' ', htmllib.unescape(t)).strip()


def body_region(page):
    """The Wix rich-content body: rcv-block1 (or -first) up to rcv-block-last."""
    start = page.find('data-hook="rcv-block1"')
    if start < 0:
        start = page.find('data-hook="rcv-block-first"')
    end = page.find('data-hook="rcv-block-last"', start)
    if start < 0 or end < 0:
        return ''
    return page[start:end]


def jsonld_types(page):
    types = []

    def walk(x):
        if isinstance(x, dict):
            t = x.get('@type')
            if isinstance(t, str):
                types.append(t)
            elif isinstance(t, list):
                types.extend(str(i) for i in t)
            for k in ('@graph',):
                if k in x:
                    walk(x[k])
        elif isinstance(x, list):
            for i in x:
                walk(i)

    for m in re.finditer(r'<script[^>]*type="application/ld\+json"[^>]*>(.*?)</script>', page, re.S):
        try:
            walk(json.loads(m.group(1)))
        except ValueError:
            types.append('INVALID')
    return types


def keyword_terms(slug, keyword=None):
    if keyword:
        return [keyword.lower()], True
    return list(dict.fromkeys(w for w in slug.lower().split('-') if w and w not in STOP)), False


def parse_post(page, slug, keyword=None):
    title_m = re.search(r'<title[^>]*>(.*?)</title>', page, re.S)
    meta_m = re.search(r'<meta\s+name="description"\s+content="([^"]*)"', page)
    body = body_region(page)
    paras = [text(p) for p in re.findall(r'<p\b[^>]*data-ricos-paragraph[^>]*>(.*?)</p>', body, re.S)]
    paras = [p for p in paras if p]
    blocks = re.findall(r'<(p|h[1-6]|li)\b[^>]*>(.*?)</\1>', body, re.S)
    words = sum(1 for _, b in blocks for w in text(b).split() if re.search(r'\w', w))
    first = paras[0] if paras else ''
    terms, exact = keyword_terms(slug, keyword)
    low = first.lower()
    hits = [t for t in terms if (t in low if exact else re.search(r'\b%s\b' % re.escape(t), low))]
    links = re.findall(r'<a\b[^>]*href="([^"]+)"', body)
    internal = sorted({l.split('?')[0].split('#')[0] for l in links
                       if l.startswith('/') or l.startswith(SITE)})
    paths = [l.replace(SITE, '') or '/' for l in internal]
    to = {}
    for name, pref in TARGETS.items():
        prefs = pref if isinstance(pref, tuple) else (pref,)
        to[name] = any(p.startswith(x) for p in paths for x in prefs)
    meta = htmllib.unescape(meta_m.group(1)) if meta_m else None
    return {
        'title': text(title_m.group(1)) if title_m else None,
        'word_count': words,
        'first_paragraph': first[:200],
        'keyword': keyword or ' '.join(terms),
        'keyword_in_first_paragraph': bool(terms) and len(hits) == len(terms),
        'keyword_terms_matched': '%d/%d' % (len(hits), len(terms)),
        'meta_description_length': len(meta) if meta is not None else None,
        'meta_description_ok': meta is not None and META_MIN <= len(meta) <= META_MAX,
        'jsonld_types': sorted(set(jsonld_types(page))),
        'internal_links': len(paths),
        'internal_links_to': to,
    }


def sitemap_locs(xml):
    return re.findall(r'<loc>\s*([^<\s]+)\s*</loc>', xml)


def in_sitemap(post_url, get=fetch, root=SITE + '/sitemap.xml'):
    """Walk the sitemap index (blog sitemaps first) and report where the URL appears."""
    top = get(root)
    if '<sitemapindex' not in top:
        return post_url in sitemap_locs(top), root
    subs = sitemap_locs(top)
    subs.sort(key=lambda u: 0 if 'blog-posts' in u else 1)
    for sub in subs:
        if post_url in sitemap_locs(get(sub)):
            return True, sub
    return False, None


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument('slug')
    ap.add_argument('--keyword')
    ap.add_argument('--json', action='store_true')
    a = ap.parse_args(argv)
    slug = a.slug.strip('/').split('/')[-1]
    url = '%s/post/%s' % (SITE, slug)
    r = parse_post(fetch(url), slug, a.keyword)
    found, where = in_sitemap(url)
    r.update(url=url, in_sitemap=found, sitemap_file=where)
    if a.json:
        print(json.dumps(r, indent=2))
        return 0
    yn = lambda b: 'yes' if b else 'NO'
    print('url:                 %s' % url)
    print('title:               %s (%s chars)' % (r['title'], len(r['title'] or '')))
    print('word count:          %d' % r['word_count'])
    print('keyword:             "%s" in first paragraph: %s (%s terms)' % (
        r['keyword'], yn(r['keyword_in_first_paragraph']), r['keyword_terms_matched']))
    print('meta description:    %s chars (%s; target %d-%d)' % (
        r['meta_description_length'], 'ok' if r['meta_description_ok'] else 'CHECK', META_MIN, META_MAX))
    print('JSON-LD types:       %s' % ', '.join(r['jsonld_types']))
    print('internal links:      %d (recruiting %s, stats %s, magazine %s)' % (
        r['internal_links'], *(yn(r['internal_links_to'][k]) for k in ('recruiting', 'stats', 'magazine'))))
    print('in /sitemap.xml:     %s%s' % (yn(found), ' (%s)' % where.replace(SITE, '') if where else ''))
    return 0


if __name__ == '__main__':
    sys.exit(main())
