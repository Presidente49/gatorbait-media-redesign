#!/usr/bin/env python3
"""Writes the release copies of the two /magazine loaders by changing only pins in the saved live HTML. Prints nothing to Wix.
Usage: release.py <40-hex commit that holds sports-live/magazine-rulebook.js and magazine-latest.js>"""
import json, pathlib, re, subprocess, sys
H = pathlib.Path(__file__).resolve().parent; sha = sys.argv[1]; assert re.fullmatch('[0-9a-f]{40}', sha)
git = lambda p: subprocess.run(['git', '-C', str(H.parents[1]), 'show', sha + ':' + p], capture_output=True, text=True, check=True).stdout
git('sports-live/magazine-rulebook.js'); git('sports-live/magazine-latest.js'); im = json.loads(git('sports-live/magazine-issue-rulebook.json'))['cover']['image']
def once(s, pat, new):
    out, n = re.subn(pat, lambda m: new, s); assert n == 1, (pat, n); return out
s = (H / 'rollback/1dd74333-rev210.html').read_text(); R = 'https://fastly.jsdelivr.net/gh/Presidente49/gatorbait-media-redesign@' + sha + '/sports-live/magazine-rulebook.js'
s = once(s, r'<!-- GBM_MAGAZINE_2026_V1 [^>]*-->', '<!-- GBM_MAGAZINE_2026_V1 new-rules 2026-12-23 src=' + sha + ' immutable=1 bundle=sports-live/magazine-rulebook.js -->')
s = once(s, r"https://fastly\.jsdelivr\.net/gh/[^']*magazine-basketball\.js", R)
s = once(s, r'l\.href="[^"]*"', 'l.href="' + im['src'] + '"')
s = once(s, r'"imagesrcset",\s*"[^"]*"|\'imagesrcset\',"[^"]*"', "'imagesrcset',\"" + ', '.join('%s %dw' % (u, w) for u, w in im['srcset']) + '"')
s = once(s, r"'imagesizes','[^']*'", "'imagesizes','(max-width: 899px) min(100vw, 620px), 520px'")
assert 'basketball' not in s; (H / '1dd74333-new.html').write_text(s)
t = (H / 'rollback/d205ddd1-rev3.html').read_text(); assert t.count('96af6e85c1b69e755fa72a00d5e51ab359482895') == 2
(H / 'd205ddd1-new.html').write_text(t.replace('96af6e85c1b69e755fa72a00d5e51ab359482895', sha)); print(len(s), len(t))
