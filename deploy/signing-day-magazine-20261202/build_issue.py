#!/usr/bin/env python3
"""Write sports-live/magazine-issue-signing.json, the National Signing Day Magazine issue (Dec. 2, 2026).

It joins four things and types no number of its own:
  copy.json                              the desk's words (this folder)
  covers.json                            the cover photo of every story, read from the live post (this folder): id, size, alt text, credit.
                                         No story carries a type plate or a typed image; each card is its post's own cover, found by slug
  recruiting/recruits.json               the class: cut down to what the page shows and stored as issue.data, the built-in
                                         list the page draws first and keeps if the live feed cannot be read
  sports-live/magazine-issue-duke.json   the story cards the brief said to reuse as they are (title, URL, kicker, excerpt)

Run from anywhere:  python3 deploy/signing-day-magazine-20261202/build_issue.py [--check]
then:               MAG_VARIANT=signing node sports-live/build-magazine.mjs
--check writes nothing and fails when the committed issue no longer matches recruits.json (a newer built-in list is ready).
The page itself reads recruits.json from GitHub Pages, so a rebuild is only needed to refresh the built-in list.
This script only reads and writes files in the repository. It never touches Wix."""
import json, pathlib, re, sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parents[1]
OUT = REPO / 'sports-live' / 'magazine-issue-signing.json'
BANNED = re.compile(r'gator\s*country|gatorcountry', re.I)
GC_MARKS = re.compile(r'pm-cover|pm-capb|pm-wrap')
# Flat text-on-color cards are never a cover here (owner rule, Dec. 2). The first is the "Recruiting Notebook" series card the desk replaced on the live posts; its id must not appear anywhere in the issue.
FLAT_IDS = ('d3cfa5_58efa2e815034435a4f11f4cb838469b',)
ID_RE = re.compile(r'[0-9a-f]+_[0-9a-f]{32}')


def load(p): return json.loads(pathlib.Path(p).read_text(encoding='utf-8'))


copy = load(HERE / 'copy.json')
covers = load(HERE / 'covers.json')
recruits = load(REPO / 'recruiting' / 'recruits.json')
duke = load(REPO / 'sports-live' / 'magazine-issue-duke.json')
year = copy['feed']['year']

# ---- the class, cut down to the fields the page shows. Same shape as recruits.json, so one reader serves both. ----
rows = []
for r in recruits['recruits']:
    if r.get('classYear') != year or r.get('status') not in ('Signed', 'Committed'): continue
    rate = [a for a in r.get('ratings', []) if a.get('service') == '247Sports' and isinstance(a.get('rating'), (int, float))]
    if r['status'] == 'Signed' and not r.get('signedDate'): sys.exit('STOP: %s is Signed with no signedDate' % r['name'])
    rows.append({'name': r['name'], 'position': r['position'], 'highSchool': r['highSchool'], 'city': r['city'], 'state': r['state'], 'classYear': year, 'status': r['status'],
                 'ratings': [{'service': '247Sports', 'rating': rate[0]['rating'], 'readDate': rate[0]['readDate']}] if rate else []})
signed = [r for r in rows if r['status'] == 'Signed']
if not rows: sys.exit('STOP: recruits.json has no %d Signed or Committed rows' % year)
counts = recruits['meta'].get('counts', {})
for status in ('Signed', 'Committed'):
    have, want = sum(1 for r in rows if r['status'] == status), counts.get('%d:%s' % (year, status))
    if want is not None and have != want: sys.exit('STOP: %d %s rows, but meta.counts says %s' % (have, status, want))
ranks = []
for x in recruits['meta'].get('classRanks', []):
    if x.get('classYear') != year or not isinstance(x.get('rank'), int) or not x.get('readDate'): continue
    k = {'service': x['service'], 'rank': x['rank'], 'readDate': x['readDate'], 'classYear': year}
    if x.get('secondhand'): k['secondhand'] = {'by': x['secondhand']['by'], 'date': x['secondhand']['date']}
    ranks.append(k)
data = {'meta': {'asOf': recruits['meta']['asOf'], 'classRanks': ranks}, 'recruits': rows}

# ---- story cards: {"from": url} takes the Duke issue's card whole; copy.json may replace only its excerpt and set its crop focal point (fp). ----
# The Duke card's own image is not kept: every story's photo is its post's cover from covers.json (below).
pool = {c['url']: c for c in [duke['lead']] + duke['cards']['items'] + duke['more']['items']}


def card(c):
    if 'from' not in c: return c
    src = pool.get(c['from'])
    if not src: sys.exit('STOP: %s is not a card in magazine-issue-duke.json' % c['from'])
    out = dict(src)
    for k in ('excerpt', 'fp'):
        if k in c: out[k] = c[k]
    return out


issue = {k: v for k, v in copy.items() if k != '$comment'}
issue['$comment'] = 'Written by deploy/signing-day-magazine-20261202/build_issue.py from copy.json, covers.json, recruiting/recruits.json and magazine-issue-duke.json. Edit those, not this file.'
for band in ('cards', 'more'): issue[band] = dict(copy[band], items=[card(c) for c in copy[band]['items']])
issue['data'] = data

# ---- every story gets its post's cover from covers.json ----
stories = [issue['lead']] + issue['cards']['items'] + issue['more']['items']
urls = [s['url'] for s in stories]
if len(set(urls)) != len(urls) or not all(re.fullmatch(r'/post/[a-z0-9-]+', u) for u in urls): sys.exit('STOP: story URLs must be unique /post/ paths')
for s in stories:
    if s.get('plate') or s.get('photo'): sys.exit('STOP: %s carries a type plate or a repository photo; every story shows its post\'s own cover photo (covers.json)' % s['url'])
    slug = s['url'].split('/post/', 1)[1]
    post = covers['posts'].get(slug)
    if not post: sys.exit('STOP: covers.json has no cover for %s: query the live post (Wix Blog v3 Query Posts, filter slug) and add it' % slug)
    v = post['cover']
    img = {k: v[k] for k in ('id', 'ext', 'width', 'height', 'alt', 'credit')}
    if not ID_RE.fullmatch(img['id']) or img['id'] in FLAT_IDS: sys.exit('STOP: %s cover id %s is not a usable Wix photo id' % (slug, img['id']))
    if img['ext'] not in ('jpg', 'jpeg', 'png', 'webp', 'avif') or not (isinstance(img['width'], int) and isinstance(img['height'], int) and img['width'] > 0 and img['height'] > 0): sys.exit('STOP: %s cover has no usable type or size' % slug)
    if not (10 <= len(img['alt']) <= 200): sys.exit('STOP: %s cover alt text must be 10 to 200 characters (the page cuts it at 200); it is %d' % (slug, len(img['alt'])))
    if not img['credit']: sys.exit('STOP: %s cover has no credit' % slug)
    fp = s.pop('fp', None)
    if fp is not None:
        if not (isinstance(fp, list) and len(fp) == 2 and all(isinstance(n, (int, float)) and not isinstance(n, bool) and 0 <= n <= 1 for n in fp)): sys.exit('STOP: %s fp must be [x, y] with each from 0 to 1' % slug)
        img['fp'] = fp
    s['image'] = img

# ---- rank notes: a dated class rank the page shows when it is newer than the file's own reading ----
for n in issue.get('rankNotes', []):
    if not (isinstance(n.get('rank'), int) and n.get('service') and re.fullmatch(r'\d{4}-\d{2}-\d{2}', n.get('readDate', '')) and 0 < len(n.get('line', '')) <= 80): sys.exit('STOP: a rank note needs service, an integer rank, a readDate and a line of up to 80 characters')

# ---- checks ----
flat = json.dumps(issue, ensure_ascii=False)
if BANNED.search(flat): sys.exit('STOP: banned outlet name in the issue')
if GC_MARKS.search(flat): sys.exit('STOP: a Game Center mount point is named in the issue')
if any(i[len('d3cfa5_'):len('d3cfa5_') + 16] in flat for i in FLAT_IDS): sys.exit('STOP: a flat text card id is in the issue')
images = [s['image']['id'] for s in stories]
if len(set(images)) != len(images): sys.exit('STOP: one photo is used on two cards')

text = json.dumps(issue, indent=1) + '\n'
if '--check' in sys.argv[1:]:
    if not OUT.exists() or OUT.read_text(encoding='utf-8') != text: sys.exit('Out of date: run build_issue.py, then MAG_VARIANT=signing node sports-live/build-magazine.mjs')
    print('Signing Day issue is current: %d of %d signed, as of %s.' % (len(signed), len(rows), data['meta']['asOf']))
else:
    OUT.write_text(text, encoding='utf-8')
    print('Wrote %s: %d of %d signed, as of %s; class ranks in recruits.json: %s; rank notes shown when newer: %s; covers: %d stories, none a type plate' % (OUT.relative_to(REPO), len(signed), len(rows), data['meta']['asOf'], ', '.join('%s No. %d' % (k['service'], k['rank']) for k in ranks) or 'none', ', '.join('%s No. %d (%s)' % (n['service'], n['rank'], n['readDate']) for n in issue.get('rankNotes', [])) or 'none', len(stories)))
