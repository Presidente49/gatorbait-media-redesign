#!/usr/bin/env python3
"""Turn outbound links in a GatorBait public JS bundle into plain text (Brenden's Dec. 17, 2026 order:
never link outside gatorbaitmedia.com).

  python3 tools/no-outbound-links/patch_bundle.py <in.js> <out.js>

What it does, in order (every step is a no-op when its pattern is absent, so it can run on any bundle):
  1. Literal anchors to outside hosts, written inside the bundle's own code, become their text.
  2. Known helper functions that let a source link through (roster safeUrl, basketball okUrl,
     magazine pgReferenceUrl, tracker link, home scoreboard Gamecast) are narrowed to our own site.
  3. The run-time backstop (see BACKSTOP) is appended once: any anchor that still points outside
     the keep list is turned into a span with the same classes, so layout is unchanged.
Sources stay credited as text. Data fields that hold source URLs are kept (they are no longer rendered).
"""
import re
import sys

MARK = '/*GBM-NO-OUTBOUND*/'

# Keep list: ours, or the business. Same list as tools/check-no-outbound-links.mjs (KEEP_RULES).
BACKSTOP = MARK + r"""
(function () {
  if (window.__GBM_NOOUT__) return; window.__GBM_NOOUT__ = 1;
  var OWN = /^(?:[a-z0-9-]+\.)*(?:gatorbaitmedia\.com|wix\.com|wixapps\.net|wixsite\.com|itemorder\.com|wixforms\.com|paypal\.com)$/i;
  function keep(href) {
    var u;
    try { u = new URL(href, location.href); } catch (e) { return true; }
    if (u.protocol === 'mailto:' || u.protocol === 'tel:' || u.protocol === 'sms:') return true;
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return true;
    var h = u.hostname.toLowerCase(), p = u.pathname.toLowerCase();
    if (OWN.test(h)) return true;
    if (h === 'www.youtube.com' || h === 'youtube.com' || h === 'm.youtube.com' || h === 'youtu.be' || h === 'music.youtube.com') return true;
    if (/^(?:www\.)?(?:facebook|instagram|x|twitter)\.com$/.test(h)) return /^\/(?:gatorbaitmedia|thebuddymartinshow|buddymartinshow|sharer|intent|share|dialog)/.test(p);
    if (h === 'podcasts.apple.com') return p.indexOf('1321645302') > -1 || p.indexOf('buddy-martin') > -1;
    if (h === 'soundcloud.com') return p.indexOf('the_buddy_martin_show') > -1;
    if (h === 'venmo.com') return p.indexOf('/u/buddyshow') === 0;
    return false;
  }
  function fix(root) {
    var a = (root || document).querySelectorAll('a[href]'), i, n, s, k, c;
    for (i = 0; i < a.length; i++) {
      n = a[i];
      if (keep(n.getAttribute('href'))) continue;
      s = document.createElement('span');
      if (n.className) s.className = n.className;
      if (n.id) s.id = n.id;
      if (n.getAttribute('style')) s.setAttribute('style', n.getAttribute('style'));
      if (n.getAttribute('aria-label')) s.setAttribute('aria-label', n.getAttribute('aria-label'));
      s.setAttribute('data-gbm-unlinked', '1');
      while ((c = n.firstChild)) s.appendChild(c);
      if (n.parentNode) n.parentNode.replaceChild(s, n);
    }
  }
  var t = 0;
  function later() { if (t) return; t = setTimeout(function () { t = 0; fix(document); }, 30); }
  fix(document);
  try { new MutationObserver(later).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) { }
  document.addEventListener('click', function (ev) {
    var n = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
    if (n && !keep(n.getAttribute('href'))) { ev.preventDefault(); ev.stopPropagation(); }
  }, true);
})();
"""

# A literal outside anchor wholly inside one string literal: <a href="https://host/..." ...>text</a>
LIT_ANCHOR = re.compile(
    r"""<a\b[^<>]*?\bhref=\\?(["'])https?://(?!(?:[a-z0-9-]+\.)*(?:gatorbaitmedia\.com|youtube\.com|facebook\.com/gatorbaitmedia)\b)[^"'<>]*?\\?\1[^<>]*>([^<>]*)</a>""",
    re.I)


def narrow_helpers(text):
    n = 0
    # roster-widget: safeUrl let floridagators.com and secsports.com through
    new = re.sub(
        r"function safeUrl\(u\) \{ return /\^https:\\/\\/\(floridagators[^\n]*?\? u : ''; \}",
        "function safeUrl(u) { return /^https:\\/\\/(?:www\\.)?gatorbaitmedia\\.com\\//.test(u || '') ? u : ''; }", text)
    n += new != text; text = new
    # basketball-widget: okUrl let floridagators.com through
    new = text.replace("okUrl = function (u) { return /^https:\\/\\/floridagators\\.com\\//.test(u || ''); }",
                       "okUrl = function (u) { return /^https:\\/\\/(?:www\\.)?gatorbaitmedia\\.com\\//.test(u || ''); }")
    n += new != text; text = new
    # magazine bundles: reference desk and box-score links
    new = text.replace("return safeUrl(u) || (/^https:\\/\\/(?:floridagators\\.com|seminoles\\.com)\\//.test(u || '') ? u : '');",
                       "return safeUrl(u);")
    n += new != text; text = new
    # recruiting tracker: link() is the one door every source link goes through
    new = text.replace(
        "function link(u, label) { u = url(u); return u ? '<a href=\"' + esc(u) + '\"' + (/gatorbaitmedia\\.com/.test(u) ? '' : ' target=\"_blank\" rel=\"noopener\"') + '>' + esc(label) + '</a>' : esc(label); }",
        "function link(u, label) { u = url(u); return u && /^https:\\/\\/(?:www\\.)?gatorbaitmedia\\.com(?:[\\/?#]|$)/.test(u) ? '<a href=\"' + esc(u) + '\">' + esc(label) + '</a>' : esc(label); }")
    n += new != text; text = new
    # magazine basketball: bkExt allow-list (ESPN, FloridaGators.com, 247, NCAA) keeps only our YouTube and checkout
    new = text.replace("(?:espn\\.com|floridagators\\.com|youtube\\.com|gatorbait2026\\.itemorder\\.com|247sports\\.com|ncaa\\.org)",
                       "(?:youtube\\.com|gatorbait2026\\.itemorder\\.com)")
    n += new != text; text = new
    # Ask GatorBait link allow-list (fan-modules, src/ask-gatorbait): our own site only
    new = text.replace("(gatorbaitmedia\\.com|floridagators\\.com|ncaa\\.com|heisman\\.com|secsports\\.com|ufl\\.edu)", "(gatorbaitmedia\\.com)")
    n += new != text; text = new
    # home scoreboard: Gamecast on ESPN
    new = re.sub(
        r"\n    if \(/\^https:\\/\\/www\\\.espn\\\.com\\//\.test\(e\.link \|\| ''\)\) links \+= '<a href=\"' \+ esc\(e\.link\) \+ '\" target=\"_blank\" rel=\"noopener\">Gamecast on ESPN</a>';",
        "", text)
    n += new != text; text = new
    return text, n


# Hosts that are fetched as data or images, never shown as a link: API reads, image CDNs, fonts, namespaces.
DATA_HOSTS = ('site.web.api.espn.com', 'site.api.espn.com', 'a.espncdn.com', 'dxbhsrqyrr690.cloudfront.net',
              'purl.org', 'fonts.googleapis.com', 'fonts.gstatic.com', 'api.weather.gov', 'radar.weather.gov',
              'www.w3.org', 'schema.org')
KEEP_HOST = re.compile(r'(?:^|\.)(?:gatorbaitmedia\.com|wix\.com|wixstatic\.com|wixapis\.com|wixforms\.com|itemorder\.com|jsdelivr\.net|github\.io|workers\.dev|youtube\.com|youtube-nocookie\.com|ytimg\.com|youtu\.be|facebook\.com|instagram\.com|x\.com|twitter\.com|googletagmanager\.com|google-analytics\.com|paypal\.com|venmo\.com|soundcloud\.com|apple\.com|usrfiles\.com)$')


def has_outbound(text):
    for m in re.finditer(r'https?://([^/\s"\'<>\\)`,;\]}]+)', text):
        h = m.group(1).lower()
        if h in DATA_HOSTS or KEEP_HOST.search(h):
            continue
        return True
    return False


def patch(text, backstop=True):
    steps = {}
    new, k = LIT_ANCHOR.subn(lambda m: m.group(2), text)
    steps['literal_anchors'] = k
    new, h = narrow_helpers(new)
    steps['helpers'] = h
    if backstop and MARK not in new and (steps['literal_anchors'] or steps['helpers'] or has_outbound(new)):
        new = new.rstrip('\n') + '\n' + BACKSTOP
        steps['backstop'] = 1
    return new, steps


if __name__ == '__main__':
    src, dst = sys.argv[1], sys.argv[2]
    import os
    # Magazine bundles and their src fragments only ever render our own links once the helper is narrowed:
    # no run-time backstop there (the fragments are also run in a bare vm by the topic-guard test).
    nb = bool(re.search(r'magazine|news-paper|homepage\.js|recruiting-board|ask-gatorbait|fan-modules', os.path.basename(src)))
    out, steps = patch(open(src, encoding='utf-8').read(), backstop=not nb)
    open(dst, 'w', encoding='utf-8').write(out)
    print(dst, steps)
