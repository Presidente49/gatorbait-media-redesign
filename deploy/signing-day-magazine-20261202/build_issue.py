#!/usr/bin/env python3
"""Write sports-live/magazine-issue-signing.json, the National Signing Day Magazine issue (Dec. 2, 2026).

It joins three things and types no number of its own:
  copy.json                              the desk's words (this folder)
  recruiting/recruits.json               the class: cut down to what the page shows and stored as issue.data, the built-in
                                         list the page draws first and keeps if the live feed cannot be read
  sports-live/magazine-issue-duke.json   the story cards the brief said to reuse as they are (title, URL, image, credit)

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


def load(p): return json.loads(pathlib.Path(p).read_text(encoding='utf-8'))


copy = load(HERE / 'copy.json')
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

# ---- story cards: {"from": url} takes the Duke issue's card whole; copy.json may replace only its excerpt. ----
pool = {c['url']: c for c in [duke['lead']] + duke['cards']['items'] + duke['more']['items']}


def card(c):
    if 'from' not in c: return c
    src = pool.get(c['from'])
    if not src: sys.exit('STOP: %s is not a card in magazine-issue-duke.json' % c['from'])
    out = dict(src)
    if 'excerpt' in c: out['excerpt'] = c['excerpt']
    return out


issue = {k: v for k, v in copy.items() if k != '$comment'}
issue['$comment'] = 'Written by deploy/signing-day-magazine-20261202/build_issue.py from copy.json, recruiting/recruits.json and magazine-issue-duke.json. Edit those, not this file.'
for band in ('cards', 'more'): issue[band] = dict(copy[band], items=[card(c) for c in copy[band]['items']])
issue['data'] = data

# ---- checks ----
flat = json.dumps(issue, ensure_ascii=False)
if BANNED.search(flat): sys.exit('STOP: banned outlet name in the issue')
if GC_MARKS.search(flat): sys.exit('STOP: a Game Center mount point is named in the issue')
stories = [issue['lead']] + issue['cards']['items'] + issue['more']['items']
urls = [s['url'] for s in stories]
if len(set(urls)) != len(urls) or not all(re.fullmatch(r'/post/[a-z0-9-]+', u) for u in urls): sys.exit('STOP: story URLs must be unique /post/ paths')
for s in stories:
    if not (s.get('image') or s.get('plate') or s.get('photo')): sys.exit('STOP: %s has neither a photo nor a type plate' % s['url'])
    if s.get('image') and not s['image'].get('credit'): sys.exit('STOP: %s photo has no credit' % s['url'])
    # A repository photo (not yet in Wix media): a 16:9 file at a pinned commit of this repository, with alt text and a credit.
    p = s.get('photo')
    if p:
        if s.get('image'): sys.exit('STOP: %s has both a Wix image and a repository photo' % s['url'])
        if not re.fullmatch(r'https://(cdn|fastly)\.jsdelivr\.net/gh/Presidente49/gatorbait-media-redesign@[0-9a-f]{40}/assets/[A-Za-z0-9._/-]+\.jpg', p.get('src', '')): sys.exit('STOP: %s photo is not a pinned repository file' % s['url'])
        if not (p.get('alt') and p.get('credit')): sys.exit('STOP: %s photo needs alt text and a credit' % s['url'])
        if abs(p['width'] / p['height'] - 16 / 9) > 0.02: sys.exit('STOP: %s photo is not 16:9' % s['url'])
        if not (REPO / p['src'].split('@', 1)[1].split('/', 1)[1]).exists(): sys.exit('STOP: %s photo file is not in the repository' % s['url'])
images = [s['image']['id'] for s in stories if s.get('image')] + [s['photo']['src'] for s in stories if s.get('photo')]
if len(set(images)) != len(images): sys.exit('STOP: one photo is used on two cards')

text = json.dumps(issue, indent=1) + '\n'
if '--check' in sys.argv[1:]:
    if not OUT.exists() or OUT.read_text(encoding='utf-8') != text: sys.exit('Out of date: run build_issue.py, then MAG_VARIANT=signing node sports-live/build-magazine.mjs')
    print('Signing Day issue is current: %d of %d signed, as of %s.' % (len(signed), len(rows), data['meta']['asOf']))
else:
    OUT.write_text(text, encoding='utf-8')
    print('Wrote %s: %d of %d signed, as of %s; class ranks: %s' % (OUT.relative_to(REPO), len(signed), len(rows), data['meta']['asOf'], ', '.join('%s No. %d' % (k['service'], k['rank']) for k in ranks) or 'none'))
