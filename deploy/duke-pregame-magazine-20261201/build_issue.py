#!/usr/bin/env python3
"""Build sports-live/magazine-issue-duke.json (Florida vs. Duke pregame, Dec. 1, 2026, ESPN event 401906775).

ESPN supplies every number: both rosters, records, ranks, polls, season averages, team leaders, both schedules and the SEC-ACC Challenge slate.
copy.json holds the words the desk writes (display headlines and deks, the availability notes with their sources, the cover text). Nothing here
touches Wix, sends mail or posts: it only writes the issue file and receipt.json.

Usage (from the repository root):
  python3 deploy/duke-pregame-magazine-20261201/build_issue.py            # reads ESPN now, writes the issue and receipt.json
  python3 deploy/duke-pregame-magazine-20261201/build_issue.py --dry-run  # prints the log, writes nothing
  python3 deploy/duke-pregame-magazine-20261201/build_issue.py --dir SNAP # read saved ESPN files from SNAP instead of the network
The script stops (nothing written) if the game has started, a roster changed size, a starter is missing from a roster, or a derived claim in
copy.json (three 7-footers, no Florida player taller than 6-11, seven seniors, six freshmen) no longer matches the rosters.
"""
import json, re, sys, subprocess, pathlib, datetime as dt
from zoneinfo import ZoneInfo

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parents[1]
OUT = REPO / 'sports-live' / 'magazine-issue-duke.json'
B = 'https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball'
EVENT, FLA, DUKE = '401906775', 57, 150
ET = ZoneInfo('America/New_York')
args = sys.argv[1:]
dry = '--dry-run' in args
snap = pathlib.Path(args[args.index('--dir') + 1]) if '--dir' in args else None
NOW = dt.datetime.now(ET)
warn = []


def get(name, url):
    if snap:
        return json.loads((snap / name).read_text())
    last = None
    for _ in range(3):
        r = subprocess.run(['curl', '-s', '-m', '40', '-f', url], capture_output=True, text=True)
        if r.returncode == 0 and r.stdout.strip():
            try:
                return json.loads(r.stdout)
            except ValueError as e:
                last = e
        last = last or r.returncode
    sys.exit('ERROR: could not read %s (%s)' % (url, last))


def stamp(t):  # AP style: "Dec. 1, 7:12 a.m. ET"
    h = t.hour % 12 or 12
    return '%s %d, %d:%02d %s ET' % (['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'][t.month - 1], t.day, h, t.minute, 'a.m.' if t.hour < 12 else 'p.m.')


def clock(t):
    h = t.hour % 12 or 12
    return '%d:%02d %s' % (h, t.minute, 'a.m.' if t.hour < 12 else 'p.m.') if t.minute else '%d %s' % (h, 'a.m.' if t.hour < 12 else 'p.m.')


def mon(t):
    return ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'][t.month - 1] + ' %d' % t.day


copy = json.loads((HERE / 'copy.json').read_text())
summary = get('summary.json', '%s/summary?event=%s' % (B, EVENT))
roster = {FLA: get('roster57.json', '%s/teams/57/roster' % B), DUKE: get('roster150.json', '%s/teams/150/roster' % B)}
sched = {FLA: get('sched57.json', '%s/teams/57/schedule' % B), DUKE: get('sched150.json', '%s/teams/150/schedule' % B)}
stats = {FLA: get('stats57.json', '%s/teams/57/statistics' % B), DUKE: get('stats150.json', '%s/teams/150/statistics' % B)}
inj = {FLA: get('inj57.json', '%s/teams/57/injuries' % B), DUKE: get('inj150.json', '%s/teams/150/injuries' % B)}
rankings = get('rankings.json', '%s/rankings' % B)
sb = {d: get('sb%s.json' % d, '%s/scoreboard?dates=%s&groups=50&limit=200' % (B, d)) for d in ('20261201', '20261202')}

# ---- the game
comp = summary['header']['competitions'][0]
if comp['status']['type']['state'] != 'pre':
    sys.exit('ERROR: ESPN says the game is not pre-game (%s). This is the pregame issue; the Game Center handles live data.' % comp['status']['type']['name'])
away = [c for c in comp['competitors'] if c['homeAway'] == 'away'][0]
home = [c for c in comp['competitors'] if c['homeAway'] == 'home'][0]
assert away['team']['id'] == str(DUKE) and home['team']['id'] == str(FLA), 'teams changed'
tip = dt.datetime.fromisoformat(comp['date'].replace('Z', '+00:00'))
assert tip.astimezone(ET).strftime('%Y-%m-%d %H:%M') == '2026-12-01 21:30', 'tip time changed: %s' % comp['date']
tv = comp['broadcasts'][0]['media']['shortName']
venue = summary['gameInfo']['venue']['fullName']
rank = {FLA: home['rank'], DUKE: away['rank']}
rec = {FLA: home['record'][0]['displayValue'], DUKE: away['record'][0]['displayValue']}
event = (comp.get('notes') or [{}])[0].get('headline') or "SEC/ACC Men's Challenge"
print('game: No. %s Florida (%s) vs. No. %s Duke (%s), %s, %s, %s' % (rank[FLA], rec[FLA], rank[DUKE], rec[DUKE], tip.astimezone(ET), tv, venue))

# ---- rosters (ESPN lists); standards table columns: No., Name, Pos., Cl., Ht., Wt., Hometown
CLS = {'FR': 'Fr.', 'SO': 'So.', 'JR': 'Jr.', 'SR': 'Sr.'}
GROUP = {'G': 'Guards', 'F': 'Forwards', 'C': 'Centers'}


def ht(a):
    m = re.match(r"(\d+)' (\d+)\"", a['displayHeight'])
    return '%s-%s' % (m.group(1), m.group(2))


def inches(h):
    f, i = h.split('-')
    return int(f) * 12 + int(i)


def town(a):
    b = a.get('birthPlace') or {}
    t = b.get('displayText') or ''
    st = {'NY': 'N.Y.', 'FL': 'Fla.', 'NC': 'N.C.', 'PA': 'Pa.', 'IL': 'Ill.', 'MI': 'Mich.', 'VA': 'Va.', 'MA': 'Mass.', 'TX': 'Texas', 'AZ': 'Ariz.', 'DC': '', 'WA': '', 'ON': ''}
    if b.get('state') in ('WA', 'ON') and b.get('country') in ('Australia', 'Canada'):
        return '%s, %s' % (b['city'], b['country'])
    if b.get('country') == 'USA':
        s = st.get(b.get('state'), b.get('state'))
        return '%s, %s' % (b['city'], s) if s else b['city']
    return t


players = {}
for tid in (FLA, DUKE):
    rows = []
    for a in roster[tid]['athletes']:
        rows.append(dict(n=a['jersey'], name=a['displayName'], pos=a['position']['abbreviation'], cl=CLS[a['experience']['abbreviation']], ht=ht(a), wt=int(a['weight']), town=town(a)))
    rows.sort(key=lambda r: int(r['n']))
    if len(rows) != 15:
        sys.exit('ERROR: %s roster has %d players, expected 15; re-check before shipping' % (tid, len(rows)))
    players[tid] = rows
coach = {tid: roster[tid]['coach'][0]['firstName'] + ' ' + roster[tid]['coach'][0]['lastName'] for tid in (FLA, DUKE)}


def table(tid):
    groups = []
    for key in ('G', 'F', 'C'):
        g = [[r['n'], r['name'], r['pos'], r['cl'], r['ht'], r['wt'], r['town']] for r in players[tid] if r['pos'] == key]
        if g:
            groups.append([GROUP[key], g])
    return groups


# ---- derived claims, checked against the roster
def tally(tid):
    ps = players[tid]
    return dict(seven=sum(1 for p in ps if inches(p['ht']) >= 84), tallest=max(inches(p['ht']) for p in ps), sr=sum(1 for p in ps if p['cl'] == 'Sr.'), fr=sum(1 for p in ps if p['cl'] == 'Fr.'))
tf, td = tally(FLA), tally(DUKE)
claims = copy['claims']
for k, got in (('florida_seven_footers', tf['seven']), ('duke_seven_footers', td['seven']), ('florida_tallest_in', tf['tallest']), ('florida_seniors', tf['sr']), ('duke_freshmen', td['fr'])):
    if claims[k] != got:
        sys.exit('ERROR: claim %s says %s but the rosters give %s' % (k, claims[k], got))
print('derived: Florida %s, Duke %s (claims match)' % (tf, td))

# ---- starters (Franz Beard's anticipated lineups) with ESPN team leaders
lead = {}
for tl in summary['leaders']:
    tid = int(tl['team']['id'])
    for c in tl['leaders']:
        l = c['leaders'][0]
        lead.setdefault(tid, {})[c['name']] = (l['athlete']['displayName'], l['displayValue'])
print('leaders:', lead)
chips = {FLA: {}, DUKE: {}}
for tid in (FLA, DUKE):
    for key, label in (('pointsPerGame', 'ppg'), ('reboundsPerGame', 'rpg'), ('assistsPerGame', 'apg')):
        if key in lead[tid]:
            chips[tid].setdefault(lead[tid][key][0], []).append('%s %s' % (lead[tid][key][1], label))
starters = []
for tid, names in ((FLA, copy['starters']['Florida']), (DUKE, copy['starters']['Duke'])):
    ps = []
    for nm in names:
        m = [p for p in players[tid] if p['name'] == nm]
        if len(m) != 1:
            sys.exit('ERROR: starter %s is not on the %s roster' % (nm, tid))
        p = m[0]
        ps.append([p['n'], p['name'], p['pos'], p['ht'], p['cl'], ' · '.join(chips[tid].get(nm, []))])
    avg = sum(inches([p for p in players[tid] if p['name'] == n][0]['ht']) for n in names) / 5.0
    starters.append(dict(name='Florida' if tid == FLA else 'Duke', rec=rec[tid], players=ps, avg='%d-%d' % (int(avg) // 12, round(avg - 12 * (int(avg) // 12)))))
exp = copy['expected_leaders']
for tid, key in ((FLA, 'florida'), (DUKE, 'duke')):
    got = {k: v for k, v in lead[tid].items()}
    if {k: list(v) for k, v in got.items()} != exp[key]:
        warn.append('ESPN team leaders changed from the copy file notes (%s): %s' % (key, got))

# ---- injuries: only what ESPN reports (both feeds empty when read) plus the named, sourced notes in copy.json
espn_inj = {t: inj[t].get('injuries') or inj[t].get('items') or [] for t in (FLA, DUKE)}
if any(espn_inj.values()) or summary.get('injuries'):
    warn.append('ESPN now lists injuries: %s %s. Review copy.json injuries before shipping.' % (espn_inj, summary.get('injuries')))
read_stamp = stamp(NOW)

# ---- tape (season averages, per game)
def avg(tid):
    d = {}
    for c in stats[tid]['results']['stats']['categories']:
        for s in c['stats']:
            d[s['name']] = s['value']
    return d
sa = {FLA: avg(FLA), DUKE: avg(DUKE)}
TAPE = [('Points', 'avgPoints', 0), ('Field goal %', 'fieldGoalPct', 0), ('3-point %', 'threePointFieldGoalPct', 0), ('Free throw %', 'freeThrowPct', 0), ('Rebounds', 'avgRebounds', 0), ('Assists', 'avgAssists', 0), ('Steals', 'avgSteals', 0), ('Blocks', 'avgBlocks', 0), ('Turnovers', 'avgTurnovers', 1), ('Fouls', 'avgFouls', 1)]
tape = [[l, round(sa[FLA][k], 1), round(sa[DUKE][k], 1), lo] for l, k, lo in TAPE]

# ---- polls (ESPN rankings feed: AP Top 25 and Coaches Poll, week 5, Nov. 30)
polls = []
for rk in rankings['rankings']:
    if rk['name'] not in ('AP Top 25', 'Coaches Poll'):
        continue
    rows, prev = [], None
    for x in rk['ranks']:
        r = x['current']
        rows.append([r, x['team']['location'], x['recordSummary'], 1 if prev == r else 0])
        prev = r
    for i in range(len(rows) - 1):  # mark both teams of a tie
        if rows[i + 1][0] == rows[i][0]:
            rows[i][3] = 1
    polls.append(dict(name=rk['name'], when=rk['headline'].split(' - ')[-1], rows=rows, upd=rk['lastUpdated']))
assert [p['name'] for p in polls] == ['AP Top 25', 'Coaches Poll']
for p in polls:
    d = {r[1]: r[0] for r in p['rows']}
    assert d['Florida'] == rank[FLA] and d['Duke'] == rank[DUKE], 'poll ranks disagree with the game header'

# ---- the SEC-ACC Challenge slate (ESPN scoreboards)
TEAM = {'NC State': 'N.C. State', 'USC': 'Southern Cal'}
def side(c):
    r = (c.get('curatedRank') or {}).get('current')
    nm = c['team']['location']
    return [r if r and r < 26 else 0, TEAM.get(nm, nm), c['records'][0]['summary'] if c.get('records') else '']
days = []
for key, label in (('20261201', 'Tuesday, Dec. 1'), ('20261202', 'Wednesday, Dec. 2')):
    games = []
    for e in sb[key]['events']:
        c = e['competitions'][0]
        if "Challenge" not in ((c.get('notes') or [{}])[0].get('headline') or ''):
            continue
        t = dt.datetime.fromisoformat(e['date'].replace('Z', '+00:00')).astimezone(ET)
        if t.strftime('%Y%m%d') != key:
            continue
        a = [x for x in c['competitors'] if x['homeAway'] == 'away'][0]
        h = [x for x in c['competitors'] if x['homeAway'] == 'home'][0]
        games.append([t.isoformat(), clock(t), c['broadcasts'][0]['names'][0] if c.get('broadcasts') else '', side(a), side(h), 1 if e['id'] == EVENT else 0])
    games.sort(key=lambda g: g[0])
    for g in games:
        g[0] = g[0][11:16]
    days.append(dict(d=label, games=games))
assert [len(d['games']) for d in days] == [11, 5], 'SEC-ACC Challenge slate changed: %s' % [len(d['games']) for d in days]

# ---- schedules
def schedule(tid):
    me = str(tid)
    rows = []
    for e in sched[tid]['events']:
        c = e['competitions'][0]
        a = [x for x in c['competitors'] if x['team']['id'] == me][0]
        o = [x for x in c['competitors'] if x['team']['id'] != me][0]
        t = dt.datetime.fromisoformat(e['date'].replace('Z', '+00:00')).astimezone(ET)
        done = c['status']['type']['completed']
        r = (o.get('curatedRank') or {}).get('current')
        name = ('No. %d ' % r if r and r < 26 else '') + o['team']['location']
        site = 'vs.' if c.get('neutralSite') else ('at' if a['homeAway'] == 'away' else '')
        if done:
            sc = lambda x: int(float(x['score']['displayValue'] if isinstance(x['score'], dict) else x['score']))
            res, line, sub = ('W' if a.get('winner') else 'L'), '%d-%d' % (sc(a), sc(o)) if a.get('winner') else '%d-%d' % (sc(o), sc(a)), c['venue']['fullName'] if c.get('neutralSite') else ''
            rows.append([mon(t), site, name, res, line, '', 0])
        else:
            tvn = c['broadcasts'][0]['media']['shortName'] if c.get('broadcasts') else ''
            now = 1 if e['id'] == EVENT else 0
            rows.append([mon(t), site, name, '', clock(t) if c.get('timeValid', True) else 'TBA', tvn, now])
    return rows
sch = {t: schedule(t) for t in (FLA, DUKE)}
for tid in (FLA, DUKE):
    played = [r for r in sch[tid] if r[3]]
    nxt = [r for r in sch[tid] if not r[3]][:copy['schedule_ahead'] + 1]
    sch[tid] = played + nxt
    assert len(sch[tid]) <= 16, 'standards table shows at most 16 rows'
w = lambda tid: sum(1 for r in sch[tid] if r[3] == 'W'); l = lambda tid: sum(1 for r in sch[tid] if r[3] == 'L')
assert '%d-%d' % (w(FLA), l(FLA)) == rec[FLA] and '%d-%d' % (w(DUKE), l(DUKE)) == rec[DUKE], 'schedule results disagree with the records'

# ---- assemble
S = copy['strings']
issue = {
    'id': '2026-12-01-duke-at-florida', 'layout': 'pregame', 'edition': 'duke', 'liveFeed': False,
    'issue': copy['issue'], 'asOf': S['asOf'].replace('{read}', read_stamp),
    'tip': {'iso': tip.strftime('%Y-%m-%dT%H:%M:%SZ'), 'label': '9:30 p.m. ET', 'tv': tv, 'venue': venue + ', Gainesville, Fla.', 'event': event.replace('SEC/ACC', 'SEC-ACC').replace("Men's Challenge", 'Challenge')},
    'cover': dict(copy['cover'], teams=[
        {'n': 'Florida', 'r': rank[FLA], 'rec': rec[FLA], 'logo': FLA},
        {'n': 'Duke', 'r': rank[DUKE], 'rec': rec[DUKE], 'logo': DUKE}]),
    'gc': copy['gc'],
    'info': {'label': 'Game info', 'note': 'As of ' + read_stamp, 'items': [],
             'source': 'Source: ESPN game page and AP and Coaches polls (read %s); FloridaGators.com for the venue. Last meeting per Franz Beard.' % read_stamp},
    'injuries': dict(copy['injuries'], asOf=copy['injuries']['asOf'].replace('{read}', read_stamp), source=copy['injuries']['source'].replace('{read}', read_stamp)),
    'stakes': copy['stakes'],
    'starters': {'label': 'Projected starters', 'note': copy['starters']['note'], 'teams': starters, 'source': copy['starters']['source'].replace('{read}', read_stamp)},
    'size': dict(copy['size'], source=copy['size']['source'].replace('{read}', read_stamp)),
    'tape': {'label': 'Tale of the tape', 'note': 'Season averages per game, through 8 games for Florida and 7 for Duke.', 'rows': tape, 'source': 'Source: ESPN team statistics, read %s. Lower is better for turnovers and fouls.' % read_stamp},
    'polls': {'label': 'The top 25', 'note': 'AP and Coaches polls, released Nov. 30.', 'lists': polls, 'source': 'Source: ESPN rankings feed, AP Top 25 week 5 (updated Nov. 30, 4:11 p.m. ET) and Coaches Poll week 5 (updated Nov. 30, 3:54 p.m. ET), read %s. The AP poll page itself was not reachable. Matches Franz Beard’s Dec. 1 column.' % read_stamp},
    'challenge': {'label': 'SEC-ACC Challenge', 'note': 'Tuesday and Wednesday, all times ET.', 'days': days, 'source': 'Source: ESPN scoreboard, read %s. Rankings are the AP poll of Nov. 30. Records are before tonight’s games.' % read_stamp},
    'teamSchedules': {'label': 'The schedules', 'note': 'Every result so far and the next %d games for each team. Heavy lines are tonight.' % copy['schedule_ahead'], 'cols': ['Date', 'Opponent', 'Result'], 'source': 'Source: ESPN team schedules, read %s. Opponent ranks are the AP rank ESPN shows for that game. Times ET.' % read_stamp,
                      'teams': [{'name': 'Florida', 'record': '%s' % rec[FLA], 'games': sch[FLA]}, {'name': 'Duke', 'record': '%s' % rec[DUKE], 'games': sch[DUKE]}]},
    'teamRosters': {'label': 'The rosters', 'note': 'Every player ESPN lists for both teams. A roster listing does not establish game-day availability.', 'cols': ['No.', 'Name', 'Pos.', 'Cl.', 'Ht.', 'Wt.', 'Hometown'], 'source': 'Source: ESPN team rosters, read %s (matches the earlier roster file). Heights and classes as ESPN lists them.' % read_stamp,
                    'teams': [{'name': 'Florida', 'note': '15 players · Coach %s' % coach[FLA], 'groups': table(FLA)}, {'name': 'Duke', 'note': '15 players · Coach %s' % coach[DUKE], 'groups': table(DUKE)}]},
    'lead': copy['lead'], 'cards': copy['cards'], 'more': copy['more'], 'reference': copy['reference'],
}
coach_rank = {r[1]: r[0] for r in polls[1]['rows']}
issue['info']['items'] = [[k, v.replace('{venue}', issue['tip']['venue']).replace('{rf}', str(rank[FLA])).replace('{rd}', str(rank[DUKE])).replace('{cf}', str(coach_rank['Florida'])).replace('{cd}', str(coach_rank['Duke'])).replace('{recf}', rec[FLA]).replace('{recd}', rec[DUKE])] for k, v in copy['info']]
for t_ in issue['injuries']['teams']:
    t_['none'] = t_['none'].replace('{read}', read_stamp)
text = json.dumps(issue, ensure_ascii=False, separators=(',', ':'))
# House style: no em or en dashes, no curly quotes except the apostrophe (the kit already uses it), no Gator Country.
bad = [m for m in re.findall(r'[–—“”]|Gator Country', text)]
if bad:
    sys.exit('ERROR: house style (no em or en dashes, no curly double quotes, never Gator Country): %s' % bad[:5])
for w_ in warn:
    print('WARNING:', w_)
print('issue json: %d bytes' % len(text.encode()))
if not dry:
    OUT.write_text(json.dumps(issue, ensure_ascii=False, indent=1) + '\n')
    (HERE / 'receipt.json').write_text(json.dumps({'read': read_stamp, 'readISO': NOW.isoformat(), 'espnEvent': EVENT, 'urls': ['%s/summary?event=%s' % (B, EVENT), '%s/teams/57/roster' % B, '%s/teams/150/roster' % B, '%s/teams/57/schedule' % B, '%s/teams/150/schedule' % B, '%s/teams/57/statistics' % B, '%s/teams/150/statistics' % B, '%s/teams/57/injuries' % B, '%s/teams/150/injuries' % B, '%s/rankings' % B, '%s/scoreboard?dates=20261201&groups=50&limit=200' % B, '%s/scoreboard?dates=20261202&groups=50&limit=200' % B], 'injuryFeeds': {'florida': espn_inj[FLA], 'duke': espn_inj[DUKE], 'summary': summary.get('injuries')}, 'leaders': lead, 'derived': {'florida': tf, 'duke': td}}, indent=1) + '\n')
    print('wrote', OUT.relative_to(REPO))
