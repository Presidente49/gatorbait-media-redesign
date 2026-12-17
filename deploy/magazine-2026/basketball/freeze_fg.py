#!/usr/bin/env python3
"""Freezes FloridaGators.com reads into the kit. Usage: freeze_fg.py SNAPSHOT_DIR 'Dec. 17, 12:09 p.m. ET'
SNAPSHOT_DIR holds fg_<slug>.html (box scores, Firecrawl rawHtml) and fg_sched.md (schedule, Firecrawl markdown)."""
import json, pathlib, sys
from fgparse import parse_box, parse_schedule
HERE = pathlib.Path(__file__).resolve().parent
snap = pathlib.Path(sys.argv[1]); stamp = sys.argv[2]
FG_BOX = {'401906769': 'miami', '401906770': 'jacksonville', '401906771': 'florida-state', '401906772': 'merrimack', '401906773': 'notre-dame', '401920514': 'houston',
          '401920517': 'west-virginia', '401906774': 'milwaukee', '401906775': 'duke', '401906776': 'vermont', '401920313': 'georgia-tech'}
out = {'read': stamp, 'source': 'floridagators.com/sports/mens-basketball/stats/2026-27/<slug>/boxscore/<id> (Firecrawl rawHtml)', 'games': {}}
for eid, slug in FG_BOX.items():
    fl, rows = parse_box((snap / ('fg_%s.html' % slug)).read_text(errors='ignore'), slug)
    out['games'][eid] = {'slug': slug, 'florida': fl, 'rows': rows}
(HERE / 'fg-boxscores.json').write_text(json.dumps(out, indent=1) + '\n')
rec, rows = parse_schedule((snap / 'fg_sched.md').read_text())
(HERE / 'fg-schedule.json').write_text(json.dumps({'read': stamp, 'source': 'floridagators.com/sports/mens-basketball/schedule (Firecrawl markdown)', 'record': rec, 'upcoming': rows}, indent=1) + '\n')
print(len(out['games']), 'box scores;', rec, len(rows), 'upcoming rows')
