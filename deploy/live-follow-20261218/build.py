#!/usr/bin/env python3
"""Builds candidate/embed.html from embed.tpl.html. usage: python3 build.py <commit_sha>   (bundle must be committed at that sha)
   python3 build.py --local  -> uses working-tree bytes with a fake sha (fixture tests only)"""
import sys, pathlib, subprocess, hashlib, base64
D = pathlib.Path(__file__).parent
R = D.parent.parent
if sys.argv[1] == '--local':
    SHA = 'f' * 40; blob = (R / 'sports-live/live-follow.js').read_bytes(); out = D / 'candidate/embed-local.html'
else:
    SHA = sys.argv[1]; blob = subprocess.check_output(['git', 'show', SHA + ':sports-live/live-follow.js'], cwd=R); out = D / 'candidate/embed.html'
SRI = 'sha256-' + base64.b64encode(hashlib.sha256(blob).digest()).decode()
s = (D / 'embed.tpl.html').read_text(encoding='utf8').replace('__SHA__', SHA).replace('__SRI__', SRI)
assert '__' not in s.replace('__GBMLF_LOADER__', '').replace('__GBM_LF__', '').replace('__GBM_LF_PENDING__', '')
(D / 'candidate').mkdir(exist_ok=True); out.write_text(s, encoding='utf8')
print(out.name, len(s), 'chars', SRI)
