#!/usr/bin/env python3
"""Writes the new HTML for embed 1dd74333 (the Magazine loader) by changing only the Signing Day pin and bundle in a saved copy of the live HTML.
Usage: make-release-html.py <40-hex commit that contains sports-live/magazine-basketball.js> [--live FILE] [--drop-dec16-card] [--host HOST] [--no-git-check] [--preload-cover]
  --live FILE          the live HTML to edit (default rollback/1dd74333-rev204.html; pass the fresh GET string you saved right before release)
  --drop-dec16-card    also remove everything before the GBM_MAGAZINE_2026_V1 marker (the Dec. 16 See Spot Run card, its CSS and its title rule)
  --preload-cover      add a high-priority image preload of the cover (src/srcset/sizes read from sports-live/magazine-issue-basketball.json at that commit) to the loader, so the phone starts the cover download at head time instead of after the bundle runs. Re-run for every new cover.
  --host HOST          cdn.jsdelivr.net (default), fastly.jsdelivr.net, gcore.jsdelivr.net or rawcdn.githack.com
Prints the embed HTML on stdout (at most 15,000 characters); length, fingerprints and the bundle's size and sha256 at that commit go to stderr.
This script only prints text: it never touches Wix. Jarvis patches the embed himself."""
import hashlib, pathlib, re, subprocess, sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parents[2]
BUNDLE = 'sports-live/magazine-basketball.js'
argv = sys.argv[1:]


def take(flag, default=None):
    global argv
    if flag in argv:
        k = argv.index(flag)
        v = argv[k + 1] if k + 1 < len(argv) else ''
        del argv[k:k + 2]
        return v
    return default


live = pathlib.Path(take('--live', str(HERE / 'rollback/1dd74333-rev204.html')))
host = take('--host', 'cdn.jsdelivr.net')
drop = '--drop-dec16-card' in argv
nogit = '--no-git-check' in argv
preload = '--preload-cover' in argv
args = [a for a in argv if not a.startswith('--')]
if len(args) != 1 or host not in ('cdn.jsdelivr.net', 'fastly.jsdelivr.net', 'gcore.jsdelivr.net', 'rawcdn.githack.com'):
    sys.exit(__doc__)
sha = args[0]
if not re.fullmatch(r'[0-9a-f]{40}', sha) or sha == '0' * 40:
    sys.exit('ERROR: need the full 40-hex commit sha (git rev-parse HEAD); the all-zero pin is the QA fixture')
data = None
if not nogit:
    r = subprocess.run(['git', '-C', str(REPO), 'show', '%s:%s' % (sha, BUNDLE)], capture_output=True)
    if r.returncode:
        sys.exit('ERROR: commit %s does not contain %s (the pin would 404). Land the work first.' % (sha, BUNDLE))
    data = r.stdout
h = live.read_text()
marker = re.search(r'<!-- GBM_MAGAZINE_2026_V1 [^>]*-->', h)
if not marker:
    sys.exit('ERROR: no GBM_MAGAZINE_2026_V1 marker in %s' % live)
new_marker = '<!-- GBM_MAGAZINE_2026_V1 gators-basketball 2026-12-17 src=%s immutable=1 bundle=%s -->' % (sha, BUNDLE)
h = h.replace(marker.group(0), new_marker)
base = 'https://cdn.jsdelivr.net/gh/Presidente49/gatorbait-media-redesign@'
src_re = re.compile(r'https://(?:cdn|fastly|gcore)\.jsdelivr\.net/gh/Presidente49/gatorbait-media-redesign@' + r'[0-9a-f]{40}/sports-live/magazine-[a-z0-9-]+\.js')
if len(src_re.findall(h)) != 1:
    sys.exit('ERROR: expected exactly one loader script URL')
path = '/gh/Presidente49/gatorbait-media-redesign@%s/%s' % (sha, BUNDLE)
newurl = ('https://%s%s' % (host, path)) if host != 'rawcdn.githack.com' else 'https://rawcdn.githack.com/Presidente49/gatorbait-media-redesign/%s/%s' % (sha, BUNDLE)
h = src_re.sub(newurl, h)
if preload:
    import json
    r = subprocess.run(['git', '-C', str(REPO), 'show', '%s:sports-live/magazine-issue-basketball.json' % sha], capture_output=True)
    if r.returncode:
        sys.exit('ERROR: cannot read the issue JSON at %s' % sha)
    im = json.loads(r.stdout)['cover']['image']
    srcset = ', '.join('%s %dw' % (u, w) for u, w in im['srcset'])
    code = ("try{var l=document.createElement('link');l.rel='preload';l.as='image';l.href=%s;l.setAttribute('imagesrcset',%s);l.setAttribute('imagesizes','(max-width: 560px) 100vw, 520px');l.setAttribute('fetchpriority','high');document.head.appendChild(l)}catch(e){}\n"
            % (json.dumps(im['src']), json.dumps(srcset)))
    anchor = "var s=document.createElement('script');s.id='gbm-mag26-bundle'"
    if h.count(anchor) != 1:
        sys.exit('ERROR: loader anchor not found exactly once')
    h = h.replace(anchor, code + anchor)
if drop:
    i = h.index('<!-- GBM_MAGAZINE_2026_V1')
    h = h[i:]
if len(h) > 15000:
    sys.exit('ERROR: %d characters; the embed cap is 15,000' % len(h))
sys.stdout.write(h)
sys.stderr.write('chars %d (cap 15000)\nhtml sha256 %s\nloader URL %s\n' % (len(h), hashlib.sha256(h.encode()).hexdigest(), newurl))
if data is not None:
    sys.stderr.write('bundle at that commit: %d bytes, sha256 %s\n' % (len(data), hashlib.sha256(data).hexdigest()))
sys.stderr.write('Next: curl -sS %s | sha256sum must equal the bundle sha256 above.\n' % newurl)
