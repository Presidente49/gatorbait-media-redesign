#!/usr/bin/env python3
"""Builds sports-live/magazine-issue-basketball.json (GatorBait Magazine: Gators Basketball, Dec. 17, 2026).

Nothing here touches Wix, sends mail or posts. It only reads public pages and repo files and writes local files.

Link-first issue (owner direction, Dec. 17): no article text is in the issue. Stories are cards that link to the real posts.
Every number comes from ESPN (site.web.api.espn.com, sports.core.api.espn.com) and is checked against the official FloridaGators.com
box scores and schedule. FloridaGators.com blocks plain curl from this container (Incapsula), so those pages are read with the Firecrawl
scrape tool and frozen by freeze_fg.py into fg-boxscores.json and fg-schedule.json (each with its read time); this script reads the frozen
files. When ESPN and FloridaGators.com disagree, the official box score is used and the page says so. The recruiting and transfer-portal
sections are read from recruiting/recruits.json (basketball block) and recruiting/portal.json in this repo, with their own as-of dates.

Usage: python3 build_issue.py [--dir SNAPSHOT_DIR] [--save SNAPSHOT_DIR] [--out PATH] [--dry-run]
  --save writes every fetched ESPN file to a folder; --dir rebuilds from such a folder with no network.
"""
import datetime as dt, json, pathlib, re, subprocess, sys
from zoneinfo import ZoneInfo

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[2]
ET = ZoneInfo('America/New_York')
B = 'https://site.web.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball'
BW = 'https://site.web.api.espn.com/apis/site/v2/sports/basketball/womens-college-basketball'
STAND = 'https://site.api.espn.com/apis/v2/sports/basketball/mens-college-basketball/standings?group=23&season=2027'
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
DAYL = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']


def fetch(name, url):
    if snap:
        return json.loads((snap / name).read_text(errors='ignore'))
    last = None
    for _ in range(3):
        r = subprocess.run(['curl', '-s', '-m', '60', '-L', '-A', 'Mozilla/5.0', '-f', url], capture_output=True, text=True, errors='ignore')
        if r.returncode == 0 and r.stdout.strip():
            if save:
                save.mkdir(parents=True, exist_ok=True)
                (save / name).write_text(r.stdout)
            try:
                return json.loads(r.stdout)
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
fgbox = json.loads((HERE / 'fg-boxscores.json').read_text())
fgsch = json.loads((HERE / 'fg-schedule.json').read_text())
recruits = json.loads((ROOT / 'recruiting/recruits.json').read_text())
portal = json.loads((ROOT / 'recruiting/portal.json').read_text())
sched = fetch('schedule.json', B + '/teams/57/schedule')
roster = fetch('roster.json', B + '/teams/57/roster')
team = fetch('team.json', B + '/teams/57')['team']
leaders = fetch('leaders.json', CORE + '/leaders')
rankings = fetch('rankings.json', B + '/rankings')
standings = fetch('standings.json', STAND)
wsched = fetch('w_schedule.json', BW + '/teams/57/schedule')
wteam = fetch('w_team.json', BW + '/teams/57')['team']
read_stamp = stamp(NOW)
fg_stamp = fgbox['read'].replace(', 2026', '')

# ---------------------------------------------------------------- results (ESPN schedule), box score ids (FloridaGators.com)
FG_SLUG = {'401906769': 'miami', '401906770': 'jacksonville', '401906771': 'florida-state', '401906772': 'merrimack', '401906773': 'notre-dame', '401920514': 'houston',
           '401920517': 'west-virginia', '401906774': 'milwaukee', '401906775': 'duke', '401906776': 'vermont', '401920313': 'georgia-tech'}
FG_ID = {'miami': 28036, 'jacksonville': 28103, 'florida-state': 28104, 'merrimack': 28105, 'notre-dame': 28025, 'houston': 28032, 'west-virginia': 28033, 'milwaukee': 28106,
         'duke': 28040, 'vermont': 28107, 'georgia-tech': 28108}
SEC = {'Texas', 'Oklahoma', 'Vanderbilt', 'Mississippi State', 'Alabama', 'Texas A&M', 'Georgia', 'Tennessee', 'South Carolina', 'Auburn', 'Missouri', 'LSU', 'Ole Miss', 'Arkansas', 'Kentucky'}
CITY = {'FL': 'Fla.', 'NV': 'Nev.', 'TX': 'Texas', 'MS': 'Miss.', 'AL': 'Ala.', 'GA': 'Ga.', 'TN': 'Tenn.', 'SC': 'S.C.', 'LA': 'La.', 'AR': 'Ark.'}


def fg_box(eid):
    g = fgbox['games'][eid]
    return g['florida'], g['rows']


def last_name(n): return n.split(',')[0].strip()


results, played = [], []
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
    link = next((l['href'] for l in e.get('links', []) if 'summary' in l.get('rel', []) and 'desktop' in l.get('rel', [])), '')
    info = dict(id=e['id'], t=t, name=name, opp=op['team']['location'], oppid=op['team']['id'], site=site, tv=tv, note=note, venue=c['venue']['fullName'], city=city, timeValid=c.get('timeValid', True), neutral=bool(c.get('neutralSite')), link=link)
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
espn_rec = team['record']['items'][0]['summary']
if espn_rec != rec:
    sys.exit('ERROR: ESPN record %s does not match the %d results it lists (%s)' % (espn_rec, len(played), rec))
if fgsch['record']['overall'] != rec:
    sys.exit('ERROR: FloridaGators.com record %s does not match ESPN %s (refresh fg-schedule.json with freeze_fg.py)' % (fgsch['record']['overall'], rec))
stats = {s['name']: s['value'] for s in team['record']['items'][0]['stats']}
pf, pa = int(stats['pointsFor']), int(stats['pointsAgainst'])
if pf != sum(g['fs'] for g in played) or pa != sum(g['os'] for g in played):
    sys.exit('ERROR: ESPN points for/against disagree with the schedule scores')
home_w, home_l, road_w, road_l = int(stats['homeWins']), int(stats['homeLosses']), int(stats['roadWins']), int(stats['roadLosses'])
neu_w, neu_l = wins - home_w - road_w, losses - home_l - road_l
for k, v in (('home', '%d-%d' % (home_w, home_l)), ('away', '%d-%d' % (road_w, road_l)), ('neutral', '%d-%d' % (neu_w, neu_l))):
    if fgsch['record'][k] != v:
        sys.exit('ERROR: FloridaGators.com %s record %s does not match ESPN %s' % (k, fgsch['record'][k], v))
streak = 0
for g in reversed(played):
    if g['win'] != played[-1]['win']:
        break
    streak += 1
streak_s = '%s%d' % ('W' if played[-1]['win'] else 'L', streak)
if fgsch['record']['streak'] != streak_s:
    warn.append('streak: FloridaGators.com %s vs ESPN %s' % (fgsch['record']['streak'], streak_s))

# Official box scores: score check, top scorer per game, season totals.
tot = {}
for g in played:
    fl, rows = fg_box(g['id'])
    if fl != g['fs'] or sum(r['pts'] for r in rows) != g['fs']:
        sys.exit('ERROR: FloridaGators.com box score for %s does not total %d' % (g['opp'], g['fs']))
    top = max(r['pts'] for r in rows)
    tops = [r for r in rows if r['pts'] == top]
    g['top'] = ' and '.join('%s %d' % (last_name(r['name']), r['pts']) for r in tops)
    g['box'] = FG % (FG_SLUG[g['id']], FG_ID[FG_SLUG[g['id']]])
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


total_key_name = {'pts': 'points', 'reb': 'rebounds', 'ast': 'assists'}


def lead_card(label, unit, cname, total_key, photo_key, extra):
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


_mpg = next(c for c in leaders['categories'] if c['name'] == 'minutesPerGame')['leaders'][0]
_mpg_id = re.search(r'athletes/(\d+)', _mpg['athlete']['$ref']).group(1)


def extra_pts(a, b): return '%.1f minutes a game, the most on the team.' % _mpg['value'] if a['id'] == _mpg_id else ''
def extra_reb(a, b): return '%.1f points a game and %d double-doubles.' % (b['pts'] / b['g'], b['dd'])
def extra_ast(a, b): return '%.1f points and %.1f rebounds a game, %d double-doubles.' % (b['pts'] / b['g'], b['reb'] / b['g'], b['dd'])


cards = [lead_card('Points', 'per game', 'pointsPerGame', 'pts', 'points', extra_pts),
         lead_card('Rebounds', 'per game', 'reboundsPerGame', 'reb', 'rebounds', extra_reb),
         lead_card('Assists', 'per game', 'assistsPerGame', 'ast', 'assists', extra_ast)]
dd_espn = {l['athlete']['$ref'].split('athletes/')[1].split('?')[0]: int(l['value']) for l in next(c for c in leaders['categories'] if c['name'] == 'doubleDouble')['leaders']}
for c in cards:
    a, b = c.pop('_a'), c.pop('_b')
    if a['id'] in dd_espn and dd_espn[a['id']] != b['dd']:
        warn.append('double-doubles: %s ESPN %d vs box scores %d' % (a['displayName'], dd_espn[a['id']], b['dd']))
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

# FloridaGators.com upcoming rows, keyed by 'Mon D' ("Jan. 2" -> 'Jan 02').
fg_up = {}
for r in fgsch['upcoming']:
    fg_up.setdefault(r['date'].split(', ')[1], r)


def fg_row(t): return fg_up.get('%s %02d' % (MON[t.month - 1].rstrip('.')[:3], t.day))


def fg_time(s):
    m = re.fullmatch(r'(\d{1,2})(?::(\d\d))? (AM|PM)', s)
    return (int(m.group(1)) % 12 + (12 if m.group(3) == 'PM' else 0), int(m.group(2) or 0)) if m else None


def fg_time_text(s):
    m = re.fullmatch(r'(\d{1,2})(?::(\d\d))? or (\d{1,2}(?::\d\d)?) (AM|PM)', s)
    if m:
        return '%s or %s %s ET' % (m.group(1) + (':' + m.group(2) if m.group(2) else ''), m.group(3), 'a.m.' if m.group(4) == 'AM' else 'p.m.')
    return ''


def when_tv(g):
    """Time text and network for an upcoming game: ESPN first, FloridaGators.com fills what ESPN has not set; both disagreeing is a warning."""
    f = fg_row(g['t'])
    tvv = g['tv']
    src = []
    if g['timeValid']:
        when = '%s ET' % clock(g['t'])
        ft = fg_time(f['time']) if f else None
        if ft and ft != (g['t'].hour, g['t'].minute):
            warn.append('time conflict %s: ESPN %s vs FloridaGators.com %s' % (mon(g['t']), clock(g['t']), f['time']))
    else:
        when = (fg_time_text(f['time']) if f else '') or 'Time to be announced'
        if f and fg_time_text(f['time']):
            src.append('time per FloridaGators.com')
    if not tvv and f and f['tv']:
        tvv = f['tv']
        src.append('network per FloridaGators.com')
    return when, tvv or 'TV to be announced', src


ahead_rows = []
for g in results:
    if g['done']:
        continue
    when, tvv, src = when_tv(g)
    g['_when'], g['_tv'] = when, tvv
    kind = 'sec' if g['opp'] in SEC else 'nc'
    place = (g['venue'] + ', ' + g['city']) if g['neutral'] else ''
    ahead_rows.append([DAY[g['t'].weekday()] + ', ' + mon(g['t']), g['site'], g['name'], when, tvv, place, kind, g['note']])
nc = [r for r in ahead_rows if r[6] == 'nc']
sec = [r for r in ahead_rows if r[6] == 'sec']
if len(nc) != 3 or len(sec) != 18:
    warn.append('schedule split is %d nonconference and %d SEC games; expected 3 and 18 (check the SEC set in build_issue.py)' % (len(nc), len(sec)))
nxt = [g for g in results if not g['done']][0]

# ---------------------------------------------------------------- rankings and SEC standings
ap = co = None
ap_rank = {}
for r in rankings['rankings']:
    for x in r['ranks']:
        if r['name'].startswith('AP'):
            ap_rank[x['team']['id']] = x['current']
        if x['team'].get('abbreviation') == 'FLA' or x['team'].get('location') == 'Florida':
            if r['name'].startswith('AP'):
                ap = (x['current'], x['previous'], r['occurrence']['displayValue'], r['lastUpdated'])
            elif r['name'].startswith('Coaches'):
                co = (x['current'], r['occurrence']['displayValue'], r['lastUpdated'])
if not ap or not co:
    sys.exit('ERROR: Florida is not in the ESPN AP and Coaches polls')
ap_t = dt.datetime.fromisoformat(ap[3].replace('Z', '+00:00')).astimezone(ET)
if ap[0] != 7:
    warn.append('AP rank is now %s; the cover art (Dec. 15) says No. 7 and 9-2' % ap[0])
if rec != '9-2':
    warn.append('Record is now %s; the cover art (Dec. 15) says 9-2. The art is stale: ask for a new cover or pull the issue' % rec)
ents = standings['standings']['entries']
st_rows = []
for e in ents:
    sv = {s['name']: s.get('displayValue') for s in e['stats']}
    nm = e['team']['location'] if e['team']['location'] != 'Mississippi State' else 'Mississippi State'
    st_rows.append([nm, sv['overall'], sv['vs. Conf.'], str(ap_rank[e['team']['id']]) if e['team']['id'] in ap_rank else ''])
if len(st_rows) != 16:
    warn.append('SEC standings has %d teams (expected 16)' % len(st_rows))
sec_ap = sum(1 for r in st_rows if r[3])
if any(r[2] != '0-0' for r in st_rows):
    warn.append('SEC play has started: standings now carry conference records; rewrite the standings note')

# ---------------------------------------------------------------- opponent, women's team
gcu = fetch('gcu_team.json', B + '/teams/%s' % nxt['oppid'])['team']
gcu_rec = gcu['record']['items'][0]['summary']
wrec = wteam['record']['items'][0]['summary']
wev = []
for e in wsched['events']:
    c = e['competitions'][0]
    me = [x for x in c['competitors'] if x['team']['id'] == FLA][0]
    op = [x for x in c['competitors'] if x['team']['id'] != FLA][0]
    t = dt.datetime.fromisoformat(e['date'].replace('Z', '+00:00')).astimezone(ET)
    sc = lambda x: int(float(x['score']['displayValue'] if isinstance(x['score'], dict) else x['score'])) if x.get('score') else None
    wev.append(dict(t=t, opp=op['team']['location'], home=me['homeAway'] == 'home', done=c['status']['type']['completed'], fs=sc(me), os=sc(op), win=bool(me.get('winner')), tv=(c.get('broadcasts') or [{}])[0].get('media', {}).get('shortName', ''), tvalid=c.get('timeValid', True), neutral=bool(c.get('neutralSite'))))
wplayed = [g for g in wev if g['done']]
if '%d-%d' % (sum(g['win'] for g in wplayed), sum(not g['win'] for g in wplayed)) != wrec:
    sys.exit("ERROR: ESPN women's record %s does not match the results it lists" % wrec)
wlast = wplayed[-1]
wnext = [g for g in wev if not g['done']][:2]

# ---------------------------------------------------------------- recruiting and portal (repo data)
STATE = {'NJ': 'N.J.', 'DC': 'D.C.', 'FL': 'Fla.', 'GA': 'Ga.', 'MA': 'Mass.', 'VT': 'Vt.', 'NH': 'N.H.'}
bb = recruits['basketball']
if not re.fullmatch(r'\d{4}-\d\d-\d\d', bb['asOf']):
    sys.exit('ERROR: basketball asOf is not a date')


def dstr(iso):
    y, m, d = (int(x) for x in iso.split('-'))
    return '%s %d' % (MON[m - 1], d)


def recruit_rows(team):
    rows = []
    for p in team['recruits']:
        where = ', '.join(x for x in [p.get('highSchool'), ((p.get('city') or '') + (', ' + STATE.get(p.get('state'), p.get('state') or '') if p.get('city') else '')) or None] if x)
        line = ' · '.join(x for x in [p['position'], (p.get('height') or '') + (', %d' % p['weight'] if p.get('weight') else ''), where] if x)
        dates = ' · '.join(x for x in [('Signed ' + dstr(p['signedDate'])) if p.get('signedDate') else '', ('Committed ' + dstr(p['commitDate'])) if p.get('commitDate') else ''] if x)
        rt = []
        for r in p['ratings']:
            bit = []
            if r.get('rating') is not None:
                bit.append(('%.4f' % r['rating']) if isinstance(r['rating'], float) and r['rating'] < 1 else str(r['rating']))
            if r.get('nationalRank'):
                bit.append('No. %d nationally' % r['nationalRank'])
            if bit:
                rt.append([r['service'], ' · '.join(bit)])
        rows.append(dict(name=p['name'], line=line, status=p['status'], date=dates, ratings=rt, note=p.get('publicNote', '')))
    return rows


rteams = []
for t in bb['teams']:
    ranks = [[('%s class rank' % r['service']) + (' (per SI)' if r.get('secondhand') else ''), 'No. %d' % r['rank']] for r in t['classRanks']]
    rteams.append(dict(name="%s, %d class" % (t['label'], t['classYear']), ranks=ranks, rows=recruit_rows(t),
                       note='Ratings read %s.' % ', '.join(sorted({dstr(r['readDate']) for p in t['recruits'] for r in p['ratings']} | {dstr(r['readDate']) for r in t['classRanks']}))))
recruiting = {'label': 'Recruiting tracker', 'note': 'Basketball commits and signees from the Recruiting Desk tracker, as of %s (basketball block). Ratings are the services\' own; only 247Sports, 247Sports Composite and ESPN are shown, as the tracker does.' % dstr(bb['asOf']),
              'teams': rteams, 'targets': "The tracker lists signees only for basketball. No uncommitted men's or women's basketball targets are tracked yet.",
              'cta': 'Open the full tracker', 'url': '/gatorbait-media-blogs/categories/gator-recruiting',
              'source': 'Source: recruiting/recruits.json (basketball block, as of %s; ratings read Nov. 30) with each row sourced to 247Sports, ESPN, FloridaGators.com and local outlets in the tracker.' % dstr(bb['asOf'])}
wins_ = {w['sport']: w for w in portal['meta']['windows']}
pstat = {(s['group'], s['sport']): s for s in portal['meta']['status']}
if portal['meta']['asOf'] < '2026-12-16':
    warn.append('portal.json asOf is %s' % portal['meta']['asOf'])
prow = []
for sp, label in (('mens-basketball', "Men's basketball"), ('womens-basketball', "Women's basketball")):
    w = wins_[sp]
    lv = pstat[('leaving', sp)]
    cm = pstat.get(('coming', sp))
    prow.append(dict(team=label, open=dstr(w['start']), close=dstr(w['end']), leaving='Leaving', leavingText=lv['text'],
                     coming='Coming in', comingText=cm['text'] if cm else 'No incoming basketball transfer is listed in the tracker.'))
portal_sec = {'label': 'Transfer portal tracker', 'note': 'NCAA basketball windows are in April. The tracker was read %s.' % dstr(portal['meta']['asOf']), 'rows': prow,
              'cta': 'Open the portal tracker', 'url': '/transfer-portal',
              'source': 'Source: recruiting/portal.json (as of %s): NCAA transfer windows (ncaa.org) and the team-news reads logged there. Window dates are 2027.' % dstr(portal['meta']['asOf'])}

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
    if p['chars'] < 1200:
        sys.exit('ERROR: %s body looks truncated (%d characters)' % (s['slug'], p['chars']))
    stories.append(dict(postId=p['postId'], kicker=s['kicker'], title=s['title'], dek=s['dek'], author=p['author'], date=p['date'].replace(', 2026', ''), url=p['url'], image=img(s['photo']), note=s.get('note', ''), cta=s['cta'], original=p['title']))

lead_cards = []
for c in cards:
    c['image'] = img(c.pop('photo'))
    lead_cards.append(c)

recent = played[-1]
opp_line = '%s is %s this season (ESPN).' % (nxt['opp'], gcu_rec)
def lng(g): return '%s, %s' % (DAYL[g['t'].weekday()], mon(g['t']))
next_card = dict(copy['next'], when=lng(nxt), site=nxt['site'] or 'vs.', opp=nxt['opp'], time=nxt['_when'].replace(' ET', '') + ' ET', tv=nxt['_tv'],
                 where=((nxt['note'] + ' · ') if nxt['note'] else '') + nxt['venue'] + ', ' + nxt['city'] + (' (neutral site)' if nxt['neutral'] else ''), opp_line=opp_line, url=nxt['link'],
                 then=[[DAY[g['t'].weekday()] + ', ' + mon(g['t']), ('%s %s' % (g['site'] or 'vs.', g['opp'])), '%s · %s' % (g['_when'], g['_tv'])] for g in [x for x in results if not x['done']][1:4]],
                 source='Source: ESPN schedule and team record, read %s; time, venue and network match FloridaGators.com (read %s) except where noted. Times Eastern.' % (read_stamp, fg_stamp))
issue = {
    'id': '2026-12-17-gators-basketball',
    'layout': 'pregame',
    'edition': 'basketball',
    'liveFeed': False,
    'issue': copy['issue'],
    'asOf': 'Records, scores, schedule, leaders, standings and roster: ESPN, read %s. Results, player lines and the schedule checked against FloridaGators.com (read %s). AP and Coaches polls: ESPN rankings, %s (updated %s). Recruiting and transfer portal: the GatorBait Recruiting Desk trackers, as dated in each section. Times Eastern. Stories are on gatorbaitmedia.com; this issue links to them.' % (read_stamp, fg_stamp, ap[2], stamp(ap_t)),
    'cover': dict(copy['cover'], url='/magazine',
                  chips=[['Record', rec, 'Home %d-%d · Road %d-%d · Neutral %d-%d' % (home_w, home_l, road_w, road_l, neu_w, neu_l)], ['AP poll', 'No. %d' % ap[0], ('Up %d from No. %d' % (ap[1] - ap[0], ap[1])) if ap[1] > ap[0] else ('Was No. %d' % ap[1])],
                         ['Streak', streak_s, 'Last: %s %d-%d vs. %s' % ('W' if recent['win'] else 'L', recent['fs'], recent['os'], recent['opp'])],
                         ['Next game', '%s, %s' % (DAY[nxt['t'].weekday()] + ', ' + mon(nxt['t']), nxt['_when']), '%s %s · %s' % (nxt['site'] or 'vs.', nxt['opp'], nxt['_tv'])]]),
    'next': next_card,
    'record': {'label': 'The season so far', 'note': 'Florida is %s after %d games. SEC play opens Jan. 2 at Texas.' % (rec, len(played)),
               'tiles': [[rec, 'Overall record'], ['%d-%d' % (home_w, home_l), 'At home'], ['%d-%d' % (road_w, road_l), 'On the road'], ['%d-%d' % (neu_w, neu_l), 'Neutral sites'],
                         ['%.1f' % (pf / len(played)), 'Points scored per game'], ['%.1f' % (pa / len(played)), 'Points allowed per game'], ['+%.1f' % ((pf - pa) / len(played)), 'Average margin']],
               'lines': ['ESPN lists Florida No. %d in the AP poll and No. %d in the Coaches Poll (%s, Dec. 14).' % (ap[0], co[0], ap[2]), 'ESPN\'s standings line reads "%s". No SEC game has been played, so it is a placeholder until Jan. 2.' % team['standingSummary'], 'Home, road and neutral records match FloridaGators.com.'],
               'source': 'Source: ESPN team record and schedule, read %s; every score matches the FloridaGators.com box score. Per-game averages are computed from the scores in the table below.' % read_stamp},
    'results': {'label': 'Every result', 'note': 'All %d games, in order. High scorer is from the official FloridaGators.com box score.' % len(played), 'cols': ['Date', 'Opponent', 'Result'],
                'rows': [[mon(g['t']), g['site'], g['name'], 'W' if g['win'] else 'L', '%d-%d' % ((g['fs'], g['os']) if g['win'] else (g['os'], g['fs'])), g['top'], g['tv'], g['note'], g['city'] if g['neutral'] else '', g['box']] for g in played],
                'source': 'Source: ESPN schedule (scores, networks, event names), read %s; high scorers and score checks from the official FloridaGators.com box scores (read %s). Opponent ranks are the AP rank ESPN shows for that game. Regular-season games only; the Oct. 18 exhibition against Baylor is not in the record.' % (read_stamp, fg_stamp)},
    'stories': {'label': 'The columns', 'note': 'Franz Beard, Buddy Martin and the GatorBait staff. Every card links to the full story.', 'items': stories},
    'more': {'label': copy['moreLabel'], 'items': [dict(author=a, title=t, date=d, url=u) for a, t, d, u in copy['more']]},
    'leaders': {'label': 'Team leaders', 'note': 'Points, rebounds and assists per game through %d games.' % len(played), 'cards': lead_cards, 'more': more,
                'source': 'Source: ESPN season leaders (sports.core.api.espn.com), read %s, checked player by player against the official FloridaGators.com box scores. Where they differ, the box score is shown and the card says so.' % read_stamp},
    'recruiting': recruiting,
    'portal': portal_sec,
    'standings': {'label': 'SEC standings', 'note': 'No SEC game has been played, so every team is 0-0 in the league. Overall records and the Dec. 14 AP poll show the field: %d SEC teams are ranked.' % sec_ap, 'rows': st_rows,
                  'source': 'Source: ESPN SEC standings (overall and conference records), read %s; AP rank from ESPN rankings, %s (Dec. 14). Listed in ESPN\'s order.' % (read_stamp, ap[2])},
    'ahead': {'label': 'Schedule ahead', 'note': '%d games remain: %d before SEC play and %d in the SEC.' % (len(ahead_rows), len(nc), len(sec)),
              'groups': [{'name': 'Before SEC play', 'rows': nc}, {'name': 'SEC schedule', 'rows': sec}],
              'source': 'Source: ESPN team schedule, read %s, checked against FloridaGators.com (read %s). Times Eastern. Where ESPN had not set a network or a time, the FloridaGators.com listing is used ("ESPN or ESPN2" means the network is not final). Marked "to be announced" means neither site had it. Opponent ranks are the AP rank ESPN shows today.' % (read_stamp, fg_stamp)},
    'teamRosters': {'label': 'The roster', 'note': 'Every player ESPN lists, with head coach %s. A roster listing does not establish game-day availability.' % coach, 'navLabel': 'In this issue', 'cols': ['No.', 'Name', 'Pos.', 'Cl.', 'Ht.', 'Wt.', 'Hometown'],
                    'teams': [{'name': 'Florida', 'jump': 'Roster', 'groups': groups}],
                    'source': 'Source: ESPN team roster, read %s. Heights, weights and classes as ESPN lists them.' % read_stamp},
    'gallery': {'label': copy['gallery']['label'], 'note': copy['gallery']['note'], 'credit': 'Photos: Chris Spears, GatorBait Media', 'items': [dict(img(k), caption=photos[k]['alt']) for k in copy['gallery']['items']]},
    'women': {'label': "Women's team", 'note': "Florida women's basketball, from ESPN. Read %s." % read_stamp, 'record': wrec, 'lastResult': 'W' if wlast['win'] else 'L',
              'last': '%s %d-%d vs. %s, %s' % ('W' if wlast['win'] else 'L', wlast['fs'], wlast['os'], wlast['opp'], mon(wlast['t'])),
              'next': [[DAY[g['t'].weekday()] + ', ' + mon(g['t']), '%s %s' % ('vs.' if g['home'] else 'at', g['opp']), '%s · %s' % (('%s ET' % clock(g['t'])) if g['tvalid'] else 'Time to be announced', g['tv'] or 'TV to be announced')] for g in wnext],
              'cta': 'Read the Bethune-Cookman recap', 'url': '/post/florida-gators-women-s-basketball-dominates-bethune-cookman-in-77-52-victory',
              'source': "Source: ESPN women's team record and schedule, read %s. Times Eastern." % read_stamp},
    'promo': copy['promo'],
    'join': copy['join'],
    'reference': dict(copy['reference'], next='Next: %s %s, %s, %s, %s.' % (nxt['site'] or 'vs.', nxt['opp'], DAY[nxt['t'].weekday()] + ', ' + mon(nxt['t']), nxt['_when'], nxt['_tv'])),
}

if copy['pdf'].get('url'):
    if not re.fullmatch(r'(?:https://www\.gatorbaitmedia\.com)?/[A-Za-z0-9_./-]+\.pdf', copy['pdf']['url']):
        sys.exit('ERROR: pdf.url must be a gatorbaitmedia.com PDF address')
    issue['pdf'] = {k: v for k, v in copy['pdf'].items() if not k.startswith('_')}

# ---------------------------------------------------------------- house style and safety checks
blob = json.dumps(issue, ensure_ascii=False)
if re.search(r'gator\s*country|gatorcountry', blob, re.I):
    sys.exit('ERROR: Gator Country appears in the issue')
if re.search(r'football', blob, re.I):
    sys.exit('ERROR: the word football appears in the issue')
if re.search(r'keep gatorbait alive|keep us alive|help us survive|desperate', blob, re.I):
    sys.exit('ERROR: banned support wording (owner direction, Dec. 17)')
if re.search(r'HOLIDAY49', blob):
    sys.exit('ERROR: HOLIDAY49 is retired; the live code is MEMBER49')
if re.search(r'[–—‘’“”]', blob):
    sys.exit('ERROR: house style: dashes or curly quotes in the issue')
if '2026.9.26' in blob or re.search(r'ole miss.{0,40}sept', blob, re.I):
    sys.exit('ERROR: Ole Miss game photo reference')
ids = [x['image']['id'] for x in stories] + [c['image']['id'] for c in lead_cards] + [g['id'] for g in issue['gallery']['items']]
if len(ids) != len(set(ids)):
    sys.exit('ERROR: a photo repeats')
urls = [s['url'] for s in stories] + [m['url'] for m in issue['more']['items']]
if len(urls) != len(set(urls)):
    sys.exit('ERROR: a post URL appears twice')
for s in issue['stories']['items']:
    if len(s['dek']) > 260:
        sys.exit('ERROR: dek too long for %s' % s['title'])

for w in warn:
    print('WARNING:', w)
print('record %s, %d played, %d ahead, PF %d PA %d, streak %s, AP %s Coaches %s, SEC rows %d, women %s' % (rec, len(played), len(ahead_rows), pf, pa, streak_s, ap[0], co[0], len(st_rows), wrec))
print('next:', nxt['opp'], next_card['when'], next_card['time'], next_card['tv'], '|', next_card['where'])
print('leaders:', [(c['k'], c['name'], c['value']) for c in lead_cards], more)
if '--dry-run' in args:
    sys.exit(0)
out.write_text(json.dumps(issue, ensure_ascii=False, indent=2) + '\n')
(HERE / 'receipt.json').write_text(json.dumps({
    'read': read_stamp, 'readISO': NOW.isoformat(), 'floridagatorsRead': fgbox['read'], 'warnings': warn,
    'espn': [B + '/teams/57/schedule', B + '/teams/57/roster', B + '/teams/57', B + '/rankings', CORE + '/leaders', STAND, B + '/teams/%s' % nxt['oppid'], BW + '/teams/57', BW + '/teams/57/schedule'],
    'floridagators': ['https://floridagators.com/sports/mens-basketball/schedule'] + [g['box'] for g in played],
    'recruitingData': {'recruits.json basketball asOf': bb['asOf'], 'portal.json asOf': portal['meta']['asOf']},
    'posts': [{'slug': p['slug'], 'postId': p['postId'], 'author': p['author'], 'date': p['date'], 'paid': p['paid']} for p in posts.values()],
    'photos': {k: {'id': p['id'], 'frame': p['frame']} for k, p in photos.items()},
}, indent=1, ensure_ascii=False) + '\n')
print('wrote', out)
