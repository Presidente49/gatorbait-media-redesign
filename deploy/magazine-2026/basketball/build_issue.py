#!/usr/bin/env python3
"""Builds sports-live/magazine-issue-basketball.json (GatorBait Magazine: Gators Basketball, Dec. 13, 2026).

Nothing here touches Wix, sends mail or posts. It only reads public pages and writes local files.

Every number comes from ESPN (site.web.api.espn.com and sports.core.api.espn.com) and is checked against the official
FloridaGators.com box scores. The desk's words and photo picks are in copy.json; the writers' full columns are frozen by
fetch_posts.py into posts.json. When ESPN and FloridaGators.com disagree, the official box score is used and the page says so.

Usage: python3 build_issue.py [--dir SNAPSHOT_DIR] [--save SNAPSHOT_DIR] [--out PATH] [--dry-run]
  --save writes every fetched file to a folder; --dir rebuilds from such a folder with no network.
"""
import datetime as dt, html, json, pathlib, re, subprocess, sys
from zoneinfo import ZoneInfo

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[2]
ET = ZoneInfo('America/New_York')
B = 'https://site.web.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball'
CORE = 'https://sports.core.api.espn.com/v2/sports/basketball/leagues/mens-college-basketball/seasons/2027/types/2/teams/57'
FG = 'https://floridagators.com/sports/mens-basketball/stats/2026-27/%s/boxscore/%s'
FLA = '57'
args = sys.argv[1:]
snap = pathlib.Path(args[args.index('--dir') + 1]) if '--dir' in args else None
save = pathlib.Path(args[args.index('--save') + 1]) if '--save' in args else None
out = pathlib.Path(args[args.index('--out') + 1]) if '--out' in args else ROOT / 'sports-live/magazine-issue-basketball.json'
NOW = dt.datetime.now(ET)
warn = []
MON = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.']
DAY = ['Mon.', 'Tue.', 'Wed.', 'Thu.', 'Fri.', 'Sat.', 'Sun.']


def fetch(name, url, raw=False):
    if snap:
        t = (snap / name).read_text(errors='ignore')
        return t if raw else json.loads(t)
    last = None
    for _ in range(3):
        r = subprocess.run(['curl', '-s', '-m', '60', '-L', '-A', 'Mozilla/5.0', '-f', url], capture_output=True, text=True, errors='ignore')
        if r.returncode == 0 and r.stdout.strip():
            if save:
                save.mkdir(parents=True, exist_ok=True)
                (save / name).write_text(r.stdout)
            try:
                return r.stdout if raw else json.loads(r.stdout)
            except ValueError as e:
                last = e
        last = last or r.returncode
    sys.exit('ERROR: could not read %s (%s)' % (url, last))


def mon(t): return '%s %d' % (MON[t.month - 1], t.day)
def stamp(t):
    h = t.hour % 12 or 12
    return '%s %d, %d:%02d %s ET' % (MON[t.month - 1], t.day, h, t.minute, 'a.m.' if t.hour < 12 else 'p.m.')
def clock(t):
    h = t.hour % 12 or 12
    ap = 'a.m.' if t.hour < 12 else 'p.m.'
    return '%d:%02d %s' % (h, t.minute, ap) if t.minute else '%d %s' % (h, ap)


copy = json.loads((HERE / 'copy.json').read_text())
posts = {p['slug']: p for p in json.loads((HERE / 'posts.json').read_text())}
sched = fetch('schedule.json', B + '/teams/57/schedule')
roster = fetch('roster.json', B + '/teams/57/roster')
team = fetch('team.json', B + '/teams/57')['team']
leaders = fetch('leaders.json', CORE + '/leaders')
rankings = fetch('rankings.json', B + '/rankings')
read_stamp = stamp(NOW)

# ---------------------------------------------------------------- results (ESPN schedule), box score ids (FloridaGators.com)
FG_BOX = {'401906769': ('miami', 28036), '401906770': ('jacksonville', 28103), '401906771': ('florida-state', 28104), '401906772': ('merrimack', 28105),
          '401906773': ('notre-dame', 28025), '401920514': ('houston', 28032), '401920517': ('west-virginia', 28033), '401906774': ('milwaukee', 28106),
          '401906775': ('duke', 28040), '401906776': ('vermont', 28107), '401920313': ('georgia-tech', 28108)}
SEC = {'Texas', 'Oklahoma', 'Vanderbilt', 'Mississippi State', 'Alabama', 'Texas A&M', 'Georgia', 'Tennessee', 'South Carolina', 'Auburn', 'Missouri', 'LSU', 'Ole Miss', 'Arkansas', 'Kentucky'}
CITY = {'FL': 'Fla.', 'NV': 'Nev.', 'TX': 'Texas', 'MS': 'Miss.', 'AL': 'Ala.', 'GA': 'Ga.', 'TN': 'Tenn.', 'SC': 'S.C.', 'LA': 'La.', 'AR': 'Ark.'}

ROW = re.compile(r'\|(\d+)\|([^|]+?, [^|]+?)\|(?:\*\|)?(\d+)\|(\d+) - (\d+)\|(\d+) - (\d+)\|(\d+) - (\d+)\|(\d+) - (\d+)\|(\d+)\|(\d+)\|(\d+)\|(\d+)\|(\d+)\|(\d+)\|(\d+)')


def fg_box(eid):
    """Florida's player lines from the official FloridaGators.com box score."""
    slug, bid = FG_BOX[eid]
    h = fetch('fg_%s.html' % slug, FG % (slug, bid), raw=True)
    t = re.sub(r'<script.*?</script>', '', h, flags=re.S)
    t = re.sub(r'<style.*?</style>', '', t, flags=re.S)
    t = re.sub(r'<!--.*?-->', '', t)
    t = re.sub(r'<[^>]+>', '|', t)
    t = html.unescape(re.sub(r'\s+', ' ', t))
    t = re.sub(r'(\| ?)+', '|', t)
    m = re.search(r'\|Florida - (\d+)\|', t)
    if not m:
        sys.exit('ERROR: no Florida box in FloridaGators.com page for %s' % slug)
    sec = t[m.start():]
    sec = sec[:sec.find('Totals')]
    rows = []
    for r in ROW.finditer(sec):
        g = r.groups()
        rows.append(dict(no=g[0], name=g[1], tpm=int(g[5]), reb=int(g[11]), ast=int(g[13]), blk=int(g[15]), stl=int(g[16]), pts=int(g[17])))
    return int(m.group(1)), rows


def last_name(n): return n.split(',')[0].strip()


results, boxes, played = [], {}, []
for e in sched['events']:
    c = e['competitions'][0]
    me = [x for x in c['competitors'] if x['team']['id'] == FLA][0]
    op = [x for x in c['competitors'] if x['team']['id'] != FLA][0]
    t = dt.datetime.fromisoformat(e['date'].replace('Z', '+00:00')).astimezone(ET)
    done = c['status']['type']['completed']
    note = ((c.get('notes') or [{}])[0]).get('headline', '')
    tv = c['broadcasts'][0]['media']['shortName'] if c.get('broadcasts') else ''
    rk = (op.get('curatedRank') or {}).get('current')
    name = ('No. %d ' % rk if rk and rk < 26 else '') + op['team']['location']
    addr = c['venue'].get('address') or {}
    city = '%s, %s' % (addr.get('city', ''), CITY.get(addr.get('state'), addr.get('state', '')))
    site = 'vs.' if c.get('neutralSite') else ('at' if me['homeAway'] == 'away' else '')
    info = dict(id=e['id'], t=t, name=name, opp=op['team']['location'], site=site, tv=tv, note=note, venue=c['venue']['fullName'], city=city, timeValid=c.get('timeValid', True), neutral=bool(c.get('neutralSite')))
    if done:
        sc = lambda x: int(float(x['score']['displayValue'] if isinstance(x['score'], dict) else x['score']))
        fs, os_ = sc(me), sc(op)
        win = bool(me.get('winner'))
        if win != (fs > os_):
            sys.exit('ERROR: ESPN winner flag disagrees with the score in event %s' % e['id'])
        info.update(done=True, win=win, fs=fs, os=os_)
        played.append(info)
    else:
        info.update(done=False)
    results.append(info)

wins = sum(1 for g in played if g['win'])
losses = len(played) - wins
rec = '%d-%d' % (wins, losses)
espn_rec = team['recordSummary'] if 'recordSummary' in team else (team.get('record', {}).get('items') or [{}])[0].get('summary')
if espn_rec != rec:
    sys.exit('ERROR: ESPN record %s does not match the %d results it lists (%s)' % (espn_rec, len(played), rec))
stats = {s['name']: s['value'] for s in team['record']['items'][0]['stats']}
pf, pa = int(stats['pointsFor']), int(stats['pointsAgainst'])
if pf != sum(g['fs'] for g in played) or pa != sum(g['os'] for g in played):
    sys.exit('ERROR: ESPN points for/against disagree with the schedule scores')
home_w, home_l, road_w, road_l = int(stats['homeWins']), int(stats['homeLosses']), int(stats['roadWins']), int(stats['roadLosses'])
neu_w, neu_l = wins - home_w - road_w, losses - home_l - road_l
streak = 0
for g in reversed(played):
    if g['win'] != played[-1]['win']:
        break
    streak += 1
streak_s = '%s%d' % ('W' if played[-1]['win'] else 'L', streak)

# Official box scores: score check, top scorer per game, season totals.
tot = {}
for g in played:
    fl, rows = fg_box(g['id'])
    if fl != g['fs'] or sum(r['pts'] for r in rows) != g['fs']:
        sys.exit('ERROR: FloridaGators.com box score for %s does not total %d' % (g['opp'], g['fs']))
    top = max(r['pts'] for r in rows)
    tops = [r for r in rows if r['pts'] == top]
    g['top'] = ' and '.join('%s %d' % (last_name(r['name']), r['pts']) for r in tops)
    g['box'] = FG % FG_BOX[g['id']]
    for r in rows:
        a = tot.setdefault(r['name'], dict(g=0, pts=0, reb=0, ast=0, tpm=0, stl=0, blk=0, dd=0))
        a['g'] += 1
        for k in ('pts', 'reb', 'ast', 'tpm', 'stl', 'blk'):
            a[k] += r[k]
        a['dd'] += 1 if sum(1 for k in ('pts', 'reb', 'ast', 'stl', 'blk') if r[k] >= 10) >= 2 else 0

# ---------------------------------------------------------------- leaders (ESPN core leaders, checked against box scores)
rost = {a['id']: a for a in roster['athletes']}
CLS = {'FR': 'Fr.', 'SO': 'So.', 'JR': 'Jr.', 'SR': 'Sr.'}
POSN = {'G': 'Guard', 'F': 'Forward', 'C': 'Center'}


def ht(a):
    m = re.match(r"(\d+)' (\d+)\"", a['displayHeight'])
    return '%s-%s' % (m.group(1), m.group(2))


def cat(name):
    for c in leaders['categories']:
        if c['name'] == name:
            l = c['leaders'][0]
            aid = re.search(r'athletes/(\d+)', l['athlete']['$ref']).group(1)
            return rost[aid], l['value'], l['displayValue']
    sys.exit('ERROR: ESPN leaders has no %s' % name)


def box_for(a):
    k = [n for n in tot if last_name(n) == a['lastName'] and n.split(', ')[1].startswith(a['firstName'][:3])]
    if len(k) != 1:
        sys.exit('ERROR: cannot match %s to one box-score name: %s' % (a['displayName'], k))
    return tot[k[0]]


def lead_card(key, label, unit, cname, per, total_key, photo_key, extra):
    a, val, disp = cat(cname)
    b = box_for(a)
    fg_val = round(b[total_key] / b['g'], 1)
    espn_val = round(val, 1)
    note = ''
    if abs(fg_val - espn_val) > 0.05:
        warn.append('SOURCE CONFLICT: %s %s ESPN %.1f vs FloridaGators.com box scores %.1f (%d in %d games)' % (a['displayName'], label, espn_val, fg_val, b[total_key], b['g']))
        note = 'FloridaGators.com box scores total %d in %d games (%.1f). ESPN lists %.1f. The official box score is used.' % (b[total_key], b['g'], fg_val, espn_val)
    return dict(k=label, value='%.1f' % fg_val, unit=unit, name=a['displayName'], meta='%s · %s · %s · No. %s' % (POSN[a['position']['abbreviation']], CLS[a['experience']['abbreviation']], ht(a), a['jersey']),
                line='%d %s in %d games.%s' % (b[total_key], total_key_name[total_key], b['g'], (' ' + extra(a, b)) if extra else ''), note=note, photo=copy['leaders'][photo_key]['photo'], _a=a, _b=b)


total_key_name = {'pts': 'points', 'reb': 'rebounds', 'ast': 'assists'}
_mpg = next(c for c in leaders['categories'] if c['name'] == 'minutesPerGame')['leaders'][0]
_mpg_id = re.search(r'athletes/(\d+)', _mpg['athlete']['$ref']).group(1)


def extra_pts(a, b): return '%.1f minutes a game, the most on the team.' % _mpg['value'] if a['id'] == _mpg_id else ''
def extra_reb(a, b): return '%.1f points a game and %d double-doubles.' % (b['pts'] / b['g'], b['dd'])
def extra_ast(a, b): return '%.1f points and %.1f rebounds a game, %d double-doubles.' % (b['pts'] / b['g'], b['reb'] / b['g'], b['dd'])


cards = [lead_card('points', 'Points', 'per game', 'pointsPerGame', 1, 'pts', 'points', extra_pts),
         lead_card('rebounds', 'Rebounds', 'per game', 'reboundsPerGame', 1, 'reb', 'rebounds', extra_reb),
         lead_card('assists', 'Assists', 'per game', 'assistsPerGame', 1, 'ast', 'assists', extra_ast)]
# Double-double counts are compared with ESPN's leaders list.
dd_espn = {l['athlete']['$ref'].split('athletes/')[1].split('?')[0]: int(l['value']) for l in next(c for c in leaders['categories'] if c['name'] == 'doubleDouble')['leaders']}
for c in cards:
    a, b = c.pop('_a'), c.pop('_b')
    if a['id'] in dd_espn and dd_espn[a['id']] != b['dd']:
        warn.append('double-doubles: %s ESPN %d vs box scores %d' % (a['displayName'], dd_espn[a['id']], b['dd']))
# Smaller lines: only where ESPN and the box scores agree.
more = []
for cname, label, tk, unit in (('3PointMadePerGame', '3-pointers made', 'tpm', 'per game'), ('blocksPerGame', 'Blocks', 'blk', 'per game'), ('stealsPerGame', 'Steals', 'stl', 'per game')):
    a, val, disp = cat(cname)
    b = box_for(a)
    fgv = round(b[tk] / b['g'], 1)
    if abs(fgv - round(val, 1)) > 0.05:
        warn.append('left out %s: ESPN %.1f vs box scores %.1f' % (label, val, fgv))
        continue
    more.append([label, a['displayName'], '%.1f' % fgv, unit])

# ---------------------------------------------------------------- rosters, schedule ahead
def town(a):
    b = a.get('birthPlace') or {}
    st = {'NY': 'N.Y.', 'FL': 'Fla.', 'NC': 'N.C.', 'PA': 'Pa.', 'IL': 'Ill.', 'MI': 'Mich.', 'VA': 'Va.', 'MA': 'Mass.', 'TX': 'Texas', 'AZ': 'Ariz.', 'GA': 'Ga.', 'CA': 'Calif.', 'OH': 'Ohio', 'TN': 'Tenn.', 'AL': 'Ala.', 'NJ': 'N.J.', 'MD': 'Md.', 'SC': 'S.C.', 'IN': 'Ind.', 'KY': 'Ky.', 'LA': 'La.', 'MS': 'Miss.', 'MO': 'Mo.'}
    if b.get('country') == 'USA':
        s = st.get(b.get('state'), b.get('state'))
        return '%s, %s' % (b['city'], s) if s else b['city']
    return b.get('displayText') or (b.get('city', '') + (', ' + b['country'] if b.get('country') else ''))


players = sorted(roster['athletes'], key=lambda a: int(a['jersey']))
groups = []
for key, label in (('G', 'Guards'), ('F', 'Forwards'), ('C', 'Centers')):
    g = [[a['jersey'], a['displayName'], a['position']['abbreviation'], CLS[a['experience']['abbreviation']], ht(a), int(a['weight']), town(a)] for a in players if a['position']['abbreviation'] == key]
    if g:
        groups.append([label, g])
if sum(len(g[1]) for g in groups) != len(players):
    sys.exit('ERROR: a roster position was not grouped')
coach = roster['coach'][0]['firstName'] + ' ' + roster['coach'][0]['lastName']

ahead_rows = []
for g in results:
    if g['done']:
        continue
    tvv = g['tv'] or 'TV to be announced'
    when = ('%s ET' % clock(g['t'])) if g['timeValid'] else 'Time to be announced'
    kind = 'sec' if g['opp'] in SEC else 'nc'
    place = (g['venue'] + ', ' + g['city']) if g['neutral'] else ''
    ahead_rows.append([DAY[g['t'].weekday()] + ', ' + mon(g['t']), g['site'], g['name'], when, tvv, place, kind, g['note']])
nc = [r for r in ahead_rows if r[6] == 'nc']
sec = [r for r in ahead_rows if r[6] == 'sec']
if len(nc) != 3 or len(sec) != 18:
    warn.append('schedule split is %d nonconference and %d SEC games; expected 3 and 18 (check the SEC set in build_issue.py)' % (len(nc), len(sec)))
nxt = [g for g in results if not g['done']][0]

# ---------------------------------------------------------------- rankings
ap = co = None
for r in rankings['rankings']:
    for x in r['ranks']:
        if x['team'].get('abbreviation') == 'FLA' or x['team'].get('location') == 'Florida':
            if r['name'].startswith('AP'):
                ap = (x['current'], r['occurrence']['displayValue'], r['lastUpdated'])
            elif r['name'].startswith('Coaches'):
                co = (x['current'], r['occurrence']['displayValue'], r['lastUpdated'])
if not ap or not co:
    sys.exit('ERROR: Florida is not in the ESPN AP and Coaches polls')
ap_t = dt.datetime.fromisoformat(ap[2].replace('Z', '+00:00')).astimezone(ET)
if ap[0] != 9:
    warn.append('AP rank is now %s; the cover copy and the issue week line say No. 9' % ap[0])

# ---------------------------------------------------------------- copy and photos
photos = copy['photos']
used = {}
for k, p in photos.items():
    if p['id'] in used:
        sys.exit('ERROR: photo %s used twice (%s and %s)' % (p['id'], used[p['id']], k))
    used[p['id']] = k
    if not re.fullmatch(r'(?:16b519|d3cfa5|ae876a)_[0-9a-f]{32}', p['id']):
        sys.exit('ERROR: bad Wix id for photo %s' % k)


def img(k, **kw):
    p = {x: y for x, y in photos[k].items() if x not in ('frame',)}
    p.update(kw)
    return p


stories = []
for s in copy['stories']:
    p = posts[s['slug']]
    if p.get('paid'):
        sys.exit('ERROR: %s is subscriber-only; it must run as an excerpt and link' % s['slug'])
    if p['chars'] < 1200:
        sys.exit('ERROR: %s body looks truncated (%d characters)' % (s['slug'], p['chars']))
    stories.append(dict(postId=p['postId'], kicker=p['kicker'], title=p['title'], dek=s['dek'], author=p['author'], date=p['date'], html=p['html'], url=p['url'],
                        image=img(s['photo']), caption=s['caption'], note=s.get('note', ''), continue_='Read the original article'))
for s in stories:
    s['continue'] = s.pop('continue_')

lead_cards = []
for c in cards:
    c['image'] = img(c.pop('photo'))
    lead_cards.append(c)

recent = played[-1]
issue = {
    'id': '2026-12-13-gators-basketball',
    'layout': 'pregame',
    'edition': 'basketball',
    'liveFeed': False,
    'issue': copy['issue'],
    'asOf': 'Records, scores, schedule, leaders and roster: ESPN, read %s. Results and player lines checked against the official FloridaGators.com box scores. AP and Coaches polls: ESPN rankings, week 6 (updated %s). Times Eastern. Columns are published on gatorbaitmedia.com and run here in full with their original bylines and dates.' % (read_stamp, stamp(ap_t)),
    'cover': dict(copy['cover'], url='/magazine', image=img('cover'),
                  chips=[['Record', rec], ['AP poll', 'No. %d' % ap[0]], ['Last game', '%s %d-%d vs. %s' % ('W' if recent['win'] else 'L', recent['fs'], recent['os'], recent['opp'])],
                         ['Next game', '%s, %s ET, %s' % (DAY[nxt['t'].weekday()] + ', ' + mon(nxt['t']), clock(nxt['t']), nxt['tv'] or 'TV to be announced')]]),
    'record': {'label': 'The season so far', 'note': 'Florida is %s after %d games. SEC play opens Jan. 2 at Texas.' % (rec, len(played)),
               'tiles': [[rec, 'Overall record'], ['%d-%d' % (home_w, home_l), 'At home'], ['%d-%d' % (road_w, road_l), 'On the road'], ['%d-%d' % (neu_w, neu_l), 'Neutral sites'],
                         ['%.1f' % (pf / len(played)), 'Points scored per game'], ['%.1f' % (pa / len(played)), 'Points allowed per game'], ['+%.1f' % ((pf - pa) / len(played)), 'Average margin'], [streak_s, 'Current streak']],
               'lines': ['ESPN lists Florida No. %d in the AP poll and No. %d in the Coaches Poll (week 6, Dec. 7).' % (ap[0], co[0]), 'ESPN\'s standings line reads "%s". No SEC game has been played, so it is a placeholder until Jan. 2.' % team['standingSummary'], 'Home and road records are ESPN\'s; neutral-site games are the rest of the record.'],
               'source': 'Source: ESPN team record and schedule, read %s; every score matches the FloridaGators.com box score. Per-game averages are computed from the scores in the table below.' % read_stamp},
    'results': {'label': 'Every result', 'note': 'All %d games, in order. High scorer is from the official FloridaGators.com box score.' % len(played), 'cols': ['Date', 'Opponent', 'Result'],
                'rows': [[mon(g['t']), g['site'], g['name'], 'W' if g['win'] else 'L', '%d-%d' % ((g['fs'], g['os']) if g['win'] else (g['os'], g['fs'])), g['top'], g['tv'], g['note'], g['city'] if g['neutral'] else '', g['box']] for g in played],
                'photo': img(copy['resultsPhoto']),
                'source': 'Source: ESPN schedule (scores, networks, event names), read %s; high scorers and score checks from the official FloridaGators.com box scores. Opponent ranks are the AP rank ESPN shows for that game. Regular-season games only; the Oct. 18 exhibition against Baylor is not in the record.' % read_stamp},
    'stories': {'label': 'The columns', 'note': 'Full text, as published. Franz Beard, Buddy Martin and the GatorBait staff, newest game coverage first.', 'jump': 'Columns', 'items': stories},
    'more': {'label': 'More from Franz Beard and Buddy Martin', 'note': 'Recent basketball columns, one link each.', 'items': [dict(author=a, title=t, date=d, url=u, excerpt=x) for a, t, d, u, x in copy['more']]},
    'leaders': {'label': 'Team leaders', 'note': 'Points, rebounds and assists per game through %d games.' % len(played), 'cards': lead_cards,
                'more': more,
                'source': 'Source: ESPN season leaders (sports.core.api.espn.com), read %s, checked player by player against the official FloridaGators.com box scores. Where they differ, the box score is shown and the card says so.' % read_stamp},
    'ahead': {'label': 'Schedule ahead', 'note': '%d games remain: %d before SEC play and %d in the SEC, as ESPN lists them.' % (len(ahead_rows), len(nc), len(sec)),
              'groups': [{'name': 'Before SEC play', 'rows': nc}, {'name': 'SEC schedule', 'rows': sec}],
              'source': 'Source: ESPN team schedule, read %s. Times Eastern. A time or network marked to be announced was not set when ESPN was read. Opponent ranks are the AP rank ESPN shows today.' % read_stamp},
    'teamRosters': {'label': 'The roster', 'note': 'Every player ESPN lists, with head coach %s. A roster listing does not establish game-day availability.' % coach, 'navLabel': 'In this issue', 'cols': ['No.', 'Name', 'Pos.', 'Cl.', 'Ht.', 'Wt.', 'Hometown'],
                    'teams': [{'name': 'Florida', 'jump': 'Roster', 'groups': groups}],
                    'source': 'Source: ESPN team roster, read %s. Heights, weights and classes as ESPN lists them.' % read_stamp},
    'promo': copy['promo'],
    'reference': dict(copy['reference'], next='Next: %s %s, %s, %s ET, %s.' % (nxt['site'] or 'vs.', nxt['opp'], DAY[nxt['t'].weekday()] + ', ' + mon(nxt['t']), clock(nxt['t']), nxt['tv'] or 'TV to be announced')),
}

# ---------------------------------------------------------------- house style and safety checks
blob = json.dumps({k: v for k, v in issue.items() if k not in ('stories',)}, ensure_ascii=False)
if re.search(r'gator\s*country|gatorcountry', json.dumps(issue, ensure_ascii=False), re.I):
    sys.exit('ERROR: Gator Country appears in the issue')
if re.search(r'football', blob, re.I):
    sys.exit('ERROR: the word football appears outside the writers\' columns')
if re.search(r'[–—‘’“”]', blob):
    sys.exit('ERROR: house style: dashes or curly quotes in the desk\'s copy')
if '2026.9.26' in json.dumps(issue) or re.search(r'ole miss.{0,40}sept', blob, re.I):
    sys.exit('ERROR: Ole Miss game photo reference')
ids = [x['image']['id'] for x in stories] + [c['image']['id'] for c in lead_cards] + [issue['cover']['image']['id'], issue['results']['photo']['id']]
if len(ids) != len(set(ids)):
    sys.exit('ERROR: a photo repeats')
for p in (x['postId'] for x in stories):
    pass
urls = [s['url'] for s in stories] + [m['url'] for m in issue['more']['items']]
if len(urls) != len(set(urls)):
    sys.exit('ERROR: a post URL appears twice')

for w in warn:
    print('WARNING:', w)
print('record %s, %d played, %d ahead, PF %d PA %d, streak %s, AP %s Coaches %s' % (rec, len(played), len(ahead_rows), pf, pa, streak_s, ap[0], co[0]))
print('leaders:', [(c['k'], c['name'], c['value']) for c in lead_cards], more)
print('stories:', [(s['author'], s['title'][:40]) for s in stories])
if '--dry-run' in args:
    sys.exit(0)
out.write_text(json.dumps(issue, ensure_ascii=False, indent=2) + '\n')
(HERE / 'receipt.json').write_text(json.dumps({
    'read': read_stamp, 'readISO': NOW.isoformat(), 'warnings': warn,
    'espn': [B + '/teams/57/schedule', B + '/teams/57/roster', B + '/teams/57', B + '/rankings', CORE + '/leaders'],
    'floridagators': [FG % FG_BOX[g['id']] for g in played],
    'posts': [{'slug': p['slug'], 'postId': p['postId'], 'author': p['author'], 'date': p['date'], 'chars': p['chars'], 'paid': p['paid']} for p in posts.values()],
    'photos': {k: {'id': p['id'], 'frame': p['frame']} for k, p in photos.items()},
}, indent=1, ensure_ascii=False) + '\n')
print('wrote', out)
