"""Build local Wix edit candidates from exact December 16 public embed exports."""
import argparse
import hashlib
from pathlib import Path

DIGESTS = {
    "0bd08efeee39e39feb4497d2ee98bd7ac959957e8765ff3fd8eea567540e4e8d": 51,
    "dabd7e912758dc838cba2df42b059b0aa170b2a4edd92917a90d9944a2457606": 52,
    "40ed1b619f8a89006eea366f82681d343dbae30a472326b6c1dd456165d5f706": 59,
    "3f09163483cb8968eb7b071e6ae883472949f2b2a78b91e0e8e9d2a09eb741de": 65,
}


def update(number, html):
    if number == 51:
        # Retire the solicitation at all three placements owned by this embed.
        return '<!-- GatorBait donation campaign retired. -->\n'
    if number == 52:
        start = html.index('function home(){')
        end = html.index('function mag(){', start)
        return html[:start] + """function home(){
var old=document.getElementById('gbm-hol-home');
if(old)old.remove();
}
""" + html[end:]
    if number == 59:
        start = html.index('<div class="gs-card gs-support">')
        end = html.index('</div>', start) + len('</div>')
        return (html[:start] + html[end:]).replace(
            'Our story and support GatorBait', 'Our story'
        ).replace('grid-template-columns:1fr 1fr', 'grid-template-columns:1fr')
    return html.replace("return p==='/'||", "return ", 1).replace(
        'home and /post/* only', '/post/* only', 1
    )


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('exports', type=Path, help='directory with original .html exports')
    parser.add_argument('destination', type=Path, help='new directory for candidates')
    args = parser.parse_args()
    candidates = {}
    for file in args.exports.glob('*.html'):
        raw = file.read_bytes()
        number = DIGESTS.get(hashlib.sha256(raw).hexdigest())
        if number:
            candidates[number] = update(number, raw.decode())
    if set(candidates) != set(DIGESTS.values()):
        parser.error('Source mismatch. Compare fresh native exports before rebuilding.')
    args.destination.mkdir(parents=True, exist_ok=False)
    for number, content in candidates.items():
        (args.destination / f'placement-{number}.html').write_text(content)


if __name__ == '__main__':
    main()
