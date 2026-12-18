"""Parsers for FloridaGators.com pages (box score HTML, schedule markdown). FloridaGators.com blocks plain curl (Incapsula) from this
container, so the pages are read with the Firecrawl scrape tool and frozen by freeze_fg.py into fg-boxscores.json and fg-schedule.json
(each with its read time). build_issue.py reads those frozen files; it never calls Firecrawl."""
import html, re

ROW = re.compile(r'\|(\d+)\|([^|]+?, [^|]+?)\|(?:\*\|)?(\d+)\|(\d+) - (\d+)\|(\d+) - (\d+)\|(\d+) - (\d+)\|(\d+) - (\d+)\|(\d+)\|(\d+)\|(\d+)\|(\d+)\|(\d+)\|(\d+)\|(\d+)')


def parse_box(h, slug='?'):
    t = re.sub(r'<script.*?</script>', '', h, flags=re.S)
    t = re.sub(r'<style.*?</style>', '', t, flags=re.S)
    t = re.sub(r'<!--.*?-->', '', t)
    t = re.sub(r'<[^>]+>', '|', t)
    t = html.unescape(re.sub(r'\s+', ' ', t))
    t = re.sub(r'(\| ?)+', '|', t)
    m = re.search(r'\|Florida - (\d+)\|', t)
    if not m:
        raise SystemExit('ERROR: no Florida box in FloridaGators.com page for %s' % slug)
    sec = t[m.start():]
    sec = sec[:sec.find('Totals')]
    rows = []
    for r in ROW.finditer(sec):
        g = r.groups()
        rows.append(dict(no=g[0], name=g[1], tpm=int(g[5]), reb=int(g[11]), ast=int(g[13]), blk=int(g[15]), stl=int(g[16]), pts=int(g[17])))
    return int(m.group(1)), rows


def parse_schedule(md):
    """Returns (record dict, upcoming rows [{date:'Fri, Dec 18', time:'6 PM', opp:'vs Grand Canyon', place:'Jacksonville, FL', tv:'ESPN or ESPN2'}])."""
    md = re.sub(r'!\[[^\]]*\]\([^)]*\)', '', md)
    md = re.sub(r'\[([^\]]*)\]\([^)]*\)', r'\1', md)
    L = [l.strip() for l in md.split('\n') if l.strip()]
    flat = ' '.join(L[:40])
    rec = {}
    for k, pat in (('overall', r'OverallWins(\d+)Losses(\d+)'), ('conf', r'ConfWins(\d+)Losses(\d+)'), ('home', r'HomeWins(\d+)Losses(\d+)'), ('away', r'AwayWins(\d+)Losses(\d+)'), ('neutral', r'NeutralWins(\d+)Losses(\d+)')):
        m = re.search(pat, ' '.join(l for l in L[:60]))
        if m:
            rec[k] = '%s-%s' % m.groups()
    m = re.search(r'Streak\s+([WL]\d+)', ' '.join(L[:60]))
    rec['streak'] = m.group(1) if m else ''
    rows = []
    i = 0
    while i < len(L):
        m = re.fullmatch(r'(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), \w{3} \d\d?', L[i])
        if m and i + 2 < len(L) and L[i + 1] == '/':
            b = L[i:i + 12]
            tv = ''
            for x in b[5:9]:
                if re.search(r'ESPN|SEC Network|ABC|CBS|FOX|ACC', x):
                    tv = x
                    break
            rows.append(dict(date=b[0], time=b[2], opp=b[3], place=b[4], tv=tv))
        i += 1
    return rec, rows
