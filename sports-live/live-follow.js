/* GatorBait live-follow player. Draws ONLY while a stream on our own YouTube channel is live (the loader decides).
   Loader: deploy/live-follow-20261218/embed.html. Worker: deploy/live-follow-20261218/worker/live-now.js.
   Contract: window.__GBM_LF__.update(payload|null). payload = {live:true, videoId, title}. null removes everything.
   Not live = zero nodes: the root and the <style> are created on show and removed on hide. */
(function () {
  'use strict';
  if (window.__GBM_LF__ && window.__GBM_LF__.ready) return;
  var PROMO = 'All Access Annual is $49 with code MEMBER49 at GatorBaitMedia.com through Dec. 31.';
  var HIDE = /^\/(checkout|cart|thank-you-page|payment|account|my-account|members?|members-area|login|signup|sign-up)(\/|$)|^\/pricing-plans\/.+/i;
  var ID = /^[\w-]{11}$/;
  var root = null, styleEl = null, cur = null, tick = 0, playing = false, open = false;

  function store(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }
  function dismissed(id) { return store('gbmlf:x:' + id) === '1'; }
  function promoOn() { // through Dec. 31, 2026, Eastern time
    try { return new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', year: 'numeric' }).format(new Date()) === '2026'; } catch (e) { return false; }
  }
  function phone() { return window.innerWidth < 720; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function hiddenRoute() { return HIDE.test(location.pathname || ''); }

  var CSS = '' +
    '#gbm-lf,#gbm-lf *{box-sizing:border-box;font-family:Barlow,sans-serif;-webkit-text-size-adjust:100%}' +
    '#gbm-lf{position:fixed;color:#fff;z-index:2147481000;right:16px;bottom:16px;translate:0 calc(-1 * var(--lf-b,0px));width:340px;max-width:calc(100vw - 32px);background:#0a1a3f;color:#fff;border-top:4px solid #fa4616;border-radius:10px;box-shadow:0 10px 32px rgba(0,0,0,.4);overflow:hidden;transform:translateY(12px);opacity:0;transition:transform .2s ease,opacity .2s ease}' +
    '#gbm-lf.lf-on{transform:none;opacity:1}' +
    '#gbm-lf .lf-row{display:flex;align-items:center;gap:8px;min-height:52px;padding:0 4px 0 12px}' +
    '#gbm-lf .lf-dot{flex:0 0 auto;width:10px;height:10px;border-radius:50%;background:#fa4616;box-shadow:0 0 0 0 rgba(250,70,22,.7);animation:lfp 1.6s infinite}' +
    '@keyframes lfp{70%{box-shadow:0 0 0 8px rgba(250,70,22,0)}100%{box-shadow:0 0 0 0 rgba(250,70,22,0)}}' +
    '#gbm-lf .lf-t{flex:1 1 auto;min-width:0;margin:0;font:700 16px/1.2 Barlow,sans-serif;color:#fff!important;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '#gbm-lf .lf-t b{color:#ff8a5c!important;font-weight:800;letter-spacing:.06em;text-transform:uppercase}' +
    '#gbm-lf button,#gbm-lf a.lf-yt{font:700 16px/1 Barlow,sans-serif;cursor:pointer}' +
    '#gbm-lf .lf-x{flex:0 0 auto;width:44px;height:44px;border:0;border-radius:8px;background:transparent;color:#fff!important;font-size:26px;line-height:1;display:flex;align-items:center;justify-content:center}' +
    '#gbm-lf .lf-go{flex:0 0 auto;min-width:64px;height:44px;padding:0 14px;border:0;border-radius:8px;background:#fa4616;color:#0a1a3f!important}' +
    '#gbm-lf .lf-body{padding:0 12px 12px}' +
    '#gbm-lf .lf-v{position:relative;display:block;width:100%;aspect-ratio:16/9;background:#000 center/cover no-repeat;border:0;border-radius:6px;overflow:hidden;padding:0}' +
    '#gbm-lf .lf-pb{position:absolute;inset:0;width:100%;height:100%;margin:0;padding:0;border:0;background:transparent}' +
    '#gbm-lf .lf-v iframe{position:absolute;inset:0;width:100%;height:100%;border:0}' +
    '#gbm-lf .lf-play{position:absolute;left:50%;top:50%;width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;background:rgba(250,70,22,.95);display:flex;align-items:center;justify-content:center}' +
    '#gbm-lf .lf-play:after{content:"";margin-left:5px;border-style:solid;border-width:11px 0 11px 18px;border-color:transparent transparent transparent #fff}' +
    '#gbm-lf .lf-sub{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px}' +
    '#gbm-lf a.lf-yt{display:inline-flex;align-items:center;min-height:44px;color:#fff!important;text-decoration:underline;text-underline-offset:3px}' +
    '#gbm-lf .lf-p{margin:0;padding:10px 12px;background:#06122e;color:#e6ecff!important;font:500 15px/1.35 Barlow,sans-serif;border-top:1px solid rgba(255,255,255,.12)}' +
    '#gbm-lf :focus-visible{outline:3px solid #fff;outline-offset:2px}' +
    '#gbm-lf .lf-sr{font-size:16px;position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}' +
    '#gbm-lf.lf-pill .lf-body,#gbm-lf.lf-pill .lf-p{display:none}' +
    '@media(max-width:719px){#gbm-lf{left:8px;right:8px;width:auto;max-width:none;bottom:calc(8px + env(safe-area-inset-bottom,0px))}}' +
    '@media(prefers-reduced-motion:reduce){#gbm-lf{transition:none;transform:none}#gbm-lf .lf-dot{animation:none}}';

  function thumb(id) { return 'https://i.ytimg.com/vi/' + id + '/mqdefault.jpg'; }
  function title(p) { return String(p.title || 'The Buddy Martin Show').replace(/\s+/g, ' ').slice(0, 120); }

  function build(p) {
    styleEl = document.createElement('style'); styleEl.id = 'gbm-lf-css'; styleEl.textContent = CSS; document.head.appendChild(styleEl);
    root = document.createElement('aside'); root.id = 'gbm-lf'; root.setAttribute('aria-label', 'Live now');
    var t = title(p);
    root.innerHTML =
      '<div class="lf-sr" role="status" aria-live="polite"></div>' +
      '<div class="lf-row"><span class="lf-dot" aria-hidden="true"></span><div class="lf-t"><b>Live now</b>: ' + esc(t) + '</div>' +
      '<button type="button" class="lf-go" aria-expanded="false" aria-controls="gbm-lf-body">Watch</button>' +
      '<button type="button" class="lf-x" aria-label="Close live player">\u00d7</button></div>' +
      '<div class="lf-body" id="gbm-lf-body"><div class="lf-v" style="background-image:url(' + thumb(p.videoId) + ')"><button type="button" class="lf-pb" aria-label="Play live stream: ' + esc(t) + '"><span class="lf-play" aria-hidden="true"></span></button></div>' +
      '<div class="lf-sub"><a class="lf-yt" href="https://www.youtube.com/watch?v=' + p.videoId + '" target="_blank" rel="noopener">Open on YouTube</a></div></div>' +
      (promoOn() ? '<div class="lf-p">' + esc(PROMO) + '</div>' : '');
    document.body.appendChild(root);
    open = !phone() || store('gbmlf:open') === '1'; playing = false;
    layout();
    root.querySelector('.lf-x').addEventListener('click', close);
    root.querySelector('.lf-go').addEventListener('click', function () { if (phone() && !open) { open = true; store('gbmlf:open', '1'); layout(); return; } play(); });
    root.querySelector('.lf-pb').addEventListener('click', play);
    root.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    window.requestAnimationFrame(function () { if (root) root.classList.add('lf-on'); });
    setTimeout(function () { var s = root && root.querySelector('.lf-sr'); if (s) s.textContent = 'Live now: ' + t + '. The Buddy Martin Show is live.'; }, 400);
  }

  function layout() {
    if (!root) return;
    var pill = phone() && !open;
    root.classList.toggle('lf-pill', pill);
    var go = root.querySelector('.lf-go'); if (go) go.setAttribute('aria-expanded', pill ? 'false' : 'true');
    avoid();
  }

  function play() {
    if (playing || !root || !cur) return; playing = true;
    var v = root.querySelector('.lf-v');
    var f = document.createElement('iframe');   // every attribute before src, or the player starts without them
    f.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture; fullscreen'); f.setAttribute('allowfullscreen', '');
    f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin'); f.title = 'Live: ' + title(cur);
    f.src = 'https://www.youtube-nocookie.com/embed/' + cur.videoId + '?autoplay=1&playsinline=1&rel=0&modestbranding=1';
    v.style.backgroundImage = 'none'; v.style.background = '#000'; v.innerHTML = ''; v.appendChild(f);
  }

  // Stack above anything fixed to the bottom of the screen (sale bar, cookie banner, sign-up sheet).
  var AVOID = '#gbm-hbar,.consent-banner-root,[data-hook="consent-banner-root"],#consent-banner-container,#gbm-msub .ms-card,#gbm-breaking-bar';
  function avoid() {
    if (!root) return;
    var vh = window.innerHeight, vw = window.innerWidth, off = 0, mine = root.getBoundingClientRect(), nodes;
    try { nodes = document.querySelectorAll(AVOID); } catch (e) { nodes = []; }
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i]; if (root.contains(n)) continue;
      var cs = getComputedStyle(n); if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      var r = n.getBoundingClientRect();
      if (r.height < 4 || r.width < 40 || r.bottom < vh - 8 || r.top >= vh) continue;
      if (!phone() && (r.right < vw - 16 - mine.width - 8)) continue; // desktop corner card: ignore bars that stop short of it
      off = Math.max(off, vh - r.top);
    }
    root.style.setProperty('--lf-b', off + 'px');
  }

  function destroy() {
    window.removeEventListener('resize', onResize);
    if (root && root.parentNode) root.parentNode.removeChild(root);
    if (styleEl && styleEl.parentNode) styleEl.parentNode.removeChild(styleEl);
    root = styleEl = null; playing = false;
  }
  function close() { if (cur) store('gbmlf:x:' + cur.videoId, '1'); destroy(); }
  function onResize() { if (!phone()) open = true; layout(); }

  function sync() {
    var want = !!(cur && ID.test(cur.videoId || '') && !dismissed(cur.videoId) && !hiddenRoute() && document.body);
    if (!want) { if (root) destroy(); return; }
    if (!root) { build(cur); window.addEventListener('resize', onResize); }
    else avoid();
  }

  function update(p) {
    if (p && p.live === true && ID.test(String(p.videoId || ''))) {
      var changed = cur && cur.videoId !== p.videoId; cur = { videoId: p.videoId, title: p.title || '', preview: !!p.preview };
      if (changed && root) destroy();
      if (!tick) tick = setInterval(sync, 800);   // follows Wix route changes and bottom bars; runs only while live
    } else { cur = null; if (tick) { clearInterval(tick); tick = 0; } }
    sync();
  }
  window.__GBM_LF__ = { ready: true, update: update, destroy: function () { update(null); } };
  if (window.__GBM_LF_PENDING__) { var q = window.__GBM_LF_PENDING__; window.__GBM_LF_PENDING__ = null; update(q); }
})();
