/* Ask the Recruiting Desk widget (prototype, not deployed). Mounts directly under the recruiting tracker
 * (#gbm-recruit) on /recruiting and the Gator Recruiting section page, in the same frame the tracker is drawn,
 * so nothing below it moves later. Fixed height in every state. Barlow only; navy #08143A, orange #FA4616.
 * Config: window.__GBM_ASKRD__ = {url, force, mock, anchor}. ?mock=1 answers from canned replies (QA, no backend).
 * Server data is written with textContent only; links must be https. */
(function () {
  'use strict';
  if (window.__GBM_ASKRD_LOADED__) return;
  window.__GBM_ASKRD_LOADED__ = 1;
  var CFG = window.__GBM_ASKRD__ || {};
  var ROUTE = /^\/(recruiting|gatorbait-media-blogs\/categories\/gator-recruiting)\/?$/;
  var MOCK = CFG.mock || /[?&]mock=1\b/.test(location.search);
  var URL_ = String(CFG.url || '').replace(/\/+$/, '');
  var TRACKER = 'https://www.gatorbaitmedia.com/recruiting';
  var SUGGEST = ['Who has Florida signed so far?', 'Where does the 2027 class rank?', 'Who has decommitted or flipped?'];
  var DISCLAIMER = 'Answers come from the GatorBait Recruiting Desk tracker and stories. Verify before you quote.';
  var FONTS = 'https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700;800&display=swap';
  var CSS = '#gbm-askrd{--n:#08143A;--o:#FA4616;--i:#fff;--m:#c9d1e6;--r:#24336b;--c:#0f1f55;box-sizing:border-box;height:452px;margin:0;padding:18px 16px 14px;background:var(--n);color:var(--i);font:400 15px/1.4 Barlow,sans-serif;border-top:5px solid var(--o);overflow:hidden;-webkit-font-smoothing:antialiased}' +
    '#gbm-askrd *{box-sizing:border-box;font-family:Barlow,sans-serif;margin:0}' +
    '#gbm-askrd .ard-in{max-width:980px;margin:0 auto;height:100%;display:flex;flex-direction:column;gap:10px}' +
    '#gbm-askrd .ard-k{font-weight:700;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--o);line-height:16px;height:16px}' +
    '#gbm-askrd .ard-h{font-weight:800;font-size:24px;line-height:28px;height:28px;text-transform:uppercase;letter-spacing:.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--i)}' +
    '#gbm-askrd .ard-f{display:flex;gap:8px;height:44px;flex:none}' +
    '#gbm-askrd .ard-q{flex:1;min-width:0;height:44px;padding:0 12px;border:2px solid var(--r);border-radius:6px;background:#fff;color:var(--n);font-size:16px;font-weight:500}' +
    '#gbm-askrd .ard-q:focus{outline:3px solid var(--o);outline-offset:1px;border-color:var(--o)}' +
    '#gbm-askrd .ard-b{flex:none;height:44px;min-width:76px;padding:0 16px;border:0;border-radius:6px;background:var(--o);color:var(--n);font-size:16px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;cursor:pointer}' +
    '#gbm-askrd .ard-b:focus-visible,#gbm-askrd .ard-c:focus-visible,#gbm-askrd a:focus-visible,#gbm-askrd .ard-a:focus-visible{outline:3px solid #fff;outline-offset:2px}' +
    '#gbm-askrd .ard-b[disabled]{opacity:.6;cursor:wait}' +
    '#gbm-askrd .ard-s{display:flex;gap:8px;height:34px;flex:none;overflow-x:auto;overflow-y:hidden;scrollbar-width:none}' +
    '#gbm-askrd .ard-s::-webkit-scrollbar{display:none}' +
    '#gbm-askrd .ard-c{flex:none;height:32px;padding:0 12px;border:1px solid var(--r);border-radius:16px;background:var(--c);color:var(--i);font-size:14px;font-weight:600;white-space:nowrap;cursor:pointer}' +
    '#gbm-askrd .ard-c:hover{border-color:var(--o)}' +
    '#gbm-askrd .ard-a{flex:1;min-height:0;overflow-y:auto;padding:12px;border:1px solid var(--r);border-radius:8px;background:var(--c);font-size:15px;line-height:1.45}' +
    '#gbm-askrd .ard-t{color:var(--i);overflow-wrap:anywhere}' +
    '#gbm-askrd .ard-x{color:var(--m)}' +
    '#gbm-askrd .ard-l{font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--o);margin:0 0 6px}' +
    '#gbm-askrd .ard-o{margin:10px 0 0;padding:0 0 0 22px;font-size:14px}' +
    '#gbm-askrd .ard-o li{margin:2px 0}' +
    '#gbm-askrd a{color:#ffd2c2;text-decoration:underline;overflow-wrap:anywhere}' +
    '#gbm-askrd .ard-d{flex:none;font-size:12px;line-height:16px;color:var(--m);height:32px;overflow:hidden}' +
    '#gbm-askrd .ard-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}' +
    '@media (min-width:900px){#gbm-askrd{height:400px;padding:22px 24px 16px}#gbm-askrd .ard-h{font-size:28px;line-height:32px;height:32px}#gbm-askrd .ard-d{height:16px}}';

  /* Canned replies for ?mock=1. Facts mirror recruiting/recruits.json as of Nov. 29, 2026. */
  var R = {
    tracker: { label: 'GatorBait Recruiting Desk tracker', url: TRACKER },
    comp: { label: '247Sports Composite: 2027 team rankings', url: 'https://247sports.com/season/2027-football/compositeteamrankings/' },
    own: { label: '247Sports: 2027 team rankings', url: 'https://247sports.com/season/2027-football/teamrankings/' },
    si1: { label: 'SI: report on ESPN 2027 team rankings', url: 'https://www.si.com/college/florida/football/gators-get-big-jump-in-recruiting-rankings-after-5-star-flip' },
    si2: { label: 'SI: Florida Gators lose longtime DL commit', url: 'https://www.si.com/college/florida/recruiting/florida-gators-lose-longtime-dl-commit' },
    si3: { label: 'SI: Gators lose 4-star OT Kennedee Jackson to SEC rival', url: 'https://www.si.com/college/florida/football/gators-lose-4-star-ot-kennedee-jackson-to-sec-rival' }
  };
  function mock(q) {
    var s = q.toLowerCase();
    if (/\b(will|predict|odds|chances?|think)\b/.test(s) && /\b(commit|flip|sign|land)/.test(s)) return { status: 'refused', answer: "The Recruiting Desk doesn't predict where a player will commit or sign. The tracker at /recruiting shows where things stand today.", sources: [] };
    if (/address|gpa|grades?|parents?|injur|health|phone/.test(s)) return { status: 'refused', answer: "We don't share private details about recruits, many of whom are minors. Ask about a player's recruitment, position, ranking or commitment instead.", sources: [] };
    if (/sign/.test(s)) return { status: 'answered', answer: 'No one is recorded as signed yet. The tracker lists 27 verbal commitments in the 2027 class and three in 2028, as of Nov. 29. A verbal commitment is not binding until a player signs [1].', sources: [R.tracker] };
    if (/rank/.test(s)) return { status: 'answered', answer: "Florida's 2027 class is No. 5 in the 247Sports Composite [1] and No. 10 in 247Sports' own ranking [2], both read Nov. 29, 2026. SI reported on Oct. 16 that ESPN had Florida No. 4; the ESPN page itself was not read [3].", sources: [R.comp, R.own, R.si1] };
    if (/decommit|flip/.test(s)) return { status: 'answered', answer: 'Two 2027 prospects left the class. DL Cain Van Norden decommitted Nov. 17, per SI [1]. OT Kennedee Jackson committed June 2 and flipped to Georgia on June 13, per SI [2].', sources: [R.si2, R.si3] };
    if (/\b(weather|recipe|stock|poem)\b/.test(s)) return { status: 'refused', answer: 'The Recruiting Desk only answers questions about Florida Gators recruiting and the transfer portal.', sources: [] };
    return { status: 'not_covered', answer: "The Recruiting Desk tracker doesn't cover that yet. The full tracker is at /recruiting.", sources: [R.tracker] };
  }

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  var root, input, btn, area, busy = false;

  function show(kind, text, sources, label) {
    area.textContent = '';
    if (label) area.appendChild(el('p', 'ard-l', label));
    area.appendChild(el('p', kind === 'msg' ? 'ard-x' : 'ard-t', text));
    var list = (sources || []).filter(function (s) { return s && /^https:\/\//.test(s.url || ''); });
    if (list.length) {
      var ol = el('ol', 'ard-o');
      list.forEach(function (s) {
        var li = el('li'), a = el('a', '', String(s.label || s.url));
        a.href = s.url; a.target = '_blank'; a.rel = 'noopener';
        li.appendChild(a); ol.appendChild(li);
      });
      area.appendChild(ol);
    }
    area.scrollTop = 0;
  }

  function finish(res) {
    busy = false; btn.disabled = false; root.setAttribute('aria-busy', 'false');
    var label = MOCK ? 'Sample answer (mock mode)' : res.asOf ? 'Tracker as of ' + res.asOf : '';
    show(res.status === 'answered' ? 'ans' : 'msg', String(res.answer || ''), res.sources, label);
  }

  function ask(q) {
    q = String(q || '').replace(/\s+/g, ' ').trim();
    if (busy) return;
    if (q.length < 3) { show('msg', 'Ask a question about Florida Gators recruiting or the transfer portal.'); input.focus(); return; }
    busy = true; btn.disabled = true; root.setAttribute('aria-busy', 'true');
    show('msg', 'Checking the tracker...');
    if (MOCK) { setTimeout(function () { finish(mock(q)); }, 350); return; }
    if (!URL_) { finish({ status: 'closed', answer: 'The Recruiting Desk is closed right now. The tracker at /recruiting has everything we know.', sources: [R.tracker] }); return; }
    var ctl = window.AbortController ? new AbortController() : null, t = setTimeout(function () { if (ctl) ctl.abort(); }, 30000);
    fetch(URL_ + '/ask', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question: q }), signal: ctl ? ctl.signal : undefined, credentials: 'omit' })
      .then(function (r) { return r.json().catch(function () { return {}; }); })
      .then(function (j) { clearTimeout(t); finish(j && j.answer ? j : { status: 'error', answer: 'Something went wrong. Try again, or browse the tracker at /recruiting.', sources: [R.tracker] }); })
      .catch(function () { clearTimeout(t); finish({ status: 'error', answer: 'The Recruiting Desk did not answer. Try again in a minute, or browse the tracker at /recruiting.', sources: [R.tracker] }); });
  }

  function build() {
    if (!document.getElementById('gbm-askrd-css')) {
      var st = el('style'); st.id = 'gbm-askrd-css'; st.textContent = CSS; document.head.appendChild(st);
    }
    if (!document.querySelector('link[href*="family=Barlow"]')) {
      var ln = el('link'); ln.id = 'gbm-askrd-fonts'; ln.rel = 'stylesheet'; ln.href = FONTS; document.head.appendChild(ln);
    }
    root = el('section'); root.id = 'gbm-askrd'; root.setAttribute('aria-labelledby', 'ard-h'); root.setAttribute('aria-busy', 'false');
    var inner = el('div', 'ard-in');
    inner.appendChild(el('p', 'ard-k', 'GatorBait Recruiting Desk'));
    var h = el('h2', 'ard-h', 'Ask the Recruiting Desk'); h.id = 'ard-h'; inner.appendChild(h);
    var f = el('form', 'ard-f'); f.setAttribute('role', 'search'); f.noValidate = true;
    var lb = el('label', 'ard-sr', 'Your recruiting question'); lb.htmlFor = 'ard-q';
    input = el('input', 'ard-q'); input.id = 'ard-q'; input.type = 'text'; input.maxLength = 300; input.autocomplete = 'off';
    input.placeholder = 'Ask about Florida recruiting or the portal';
    btn = el('button', 'ard-b', 'Ask'); btn.type = 'submit';
    f.appendChild(lb); f.appendChild(input); f.appendChild(btn);
    f.addEventListener('submit', function (e) { e.preventDefault(); ask(input.value); });
    inner.appendChild(f);
    var s = el('div', 'ard-s'); s.setAttribute('aria-label', 'Suggested questions');
    SUGGEST.forEach(function (q) {
      var c = el('button', 'ard-c', q); c.type = 'button';
      c.addEventListener('click', function () { input.value = q; ask(q); });
      s.appendChild(c);
    });
    inner.appendChild(s);
    area = el('div', 'ard-a'); area.setAttribute('aria-live', 'polite'); area.tabIndex = 0;
    inner.appendChild(area);
    inner.appendChild(el('p', 'ard-d', DISCLAIMER));
    root.appendChild(inner);
    show('msg', 'Pick a question above or ask your own. Every answer links to the tracker row or GatorBait story it comes from.');
    return root;
  }

  function place() {
    if (document.getElementById('gbm-askrd')) return true;
    var slot = CFG.anchor ? document.querySelector(CFG.anchor) : document.getElementById('gbm-ask-recruiting');
    if (slot) { slot.appendChild(build()); return true; }
    var rec = document.getElementById('gbm-recruit');
    if (rec && rec.parentNode) { rec.insertAdjacentElement('afterend', build()); return true; }
    return false;
  }

  var mo = null, timer = null;
  function sync() {
    var on = CFG.force || ROUTE.test(location.pathname || '');
    var mine = document.getElementById('gbm-askrd');
    if (!on) { if (mine && mine.parentNode) mine.parentNode.removeChild(mine); return; }
    if (place() || mo || !window.MutationObserver) return;
    /* Wait for the tracker; the observer callback runs before the next paint, so the widget and the tracker
       appear together and the story list below never shifts twice. Give up quietly after 10 seconds. */
    mo = new MutationObserver(function () { if (place()) stop(); });
    mo.observe(document.documentElement, { childList: true, subtree: true });
    timer = setTimeout(stop, 10000);
  }
  function stop() { if (mo) mo.disconnect(); mo = null; clearTimeout(timer); }
  sync();
  window.addEventListener('popstate', sync);
  window.addEventListener('gbmroutechange', sync);
  window.GBM_ASKRD = { ask: function (q) { if (input) { input.value = q; ask(q); } } };
})();
