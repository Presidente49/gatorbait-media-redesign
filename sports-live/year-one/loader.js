/* GatorBait: Year One. Opens the film over the page at /?book=sumrall-year-one (short address: /sumrall-year-one). Built by year-one/build.js. */
(function () {
  if (window.__GBM_Y1__) return; var D = document, R = D.documentElement;
  var src = (D.currentScript && D.currentScript.src) || '', base = src.replace(/[^/]*$/, ''), HTML = __HTML__, FONTS = __FONTS__, CSS = __CSS__;
  var API = 'https://www.wixapis.com', CID = '1565816d-bbbc-45c1-b82a-31f10d3e2c71', FORM = '6babfee8-147f-428a-9e14-6b72f6225835', TK = 'gbm-capture-token';
  function get(a, k) { try { return window[a].getItem(k); } catch (e) { return null; } }
  function set(a, k, v) { try { window[a].setItem(k, v); } catch (e) { } }
  function signedIn() { var b = D.querySelector('.wixui-login-social-bar'); if (!b) return false; var t = (b.textContent || '').trim(); return !/log ?in|sign ?in|sign ?up/i.test(t) && (!!t || !!b.querySelector('[data-testid="handle-button"]')); }
  function token() {
    try { var t = JSON.parse(get('sessionStorage', TK) || 'null'); if (t && t.t && t.x > Date.now() + 6e4) return Promise.resolve(t.t); } catch (e) { }
    return fetch(API + '/oauth2/token', { method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ clientId: CID, grantType: 'anonymous' }) }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) { if (!j.access_token) throw 0; set('sessionStorage', TK, JSON.stringify({ t: j.access_token, x: Date.now() + (+j.expires_in || 14400) * 1e3 })); return j.access_token; });
  }
  var api = window.__GBM_Y1__ = {
    open: function () { return signedIn() || !!get('localStorage', 'gbm-y1-in') || !!get('localStorage', 'gbm-capture-joined'); },
    join: function (m) { return token().then(function (t) { return fetch(API + '/form-submission-service/v4/submissions', { method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'application/json', Authorization: t }, body: JSON.stringify({ submission: { formId: FORM, submissions: { email_gatorbait: m, subscribe_gatorbait: true } } }) }); }).then(function (r) { if (r.status === 401) set('sessionStorage', TK, ''); if (!r.ok) throw 0; set('localStorage', 'gbm-y1-in', '1'); set('localStorage', 'gbm-capture-joined', String(Date.now())); }); },
    login: function (done) { var a = window.wixEmbedsAPI, f = function () { location.href = '/?signin=1'; }; if (!a || !a.promptLogin) return f(); set('sessionStorage', 'gbm-y1-start', '1'); R.classList.add('gbm-y1-login'); try { a.promptLogin({ mode: 'login', modal: true, onSuccess: function () { R.classList.remove('gbm-y1-login'); done(); }, onError: f }); } catch (e) { return f(); }
      var n = 0, seen = 0, t = setInterval(function () { var d = [].some.call(D.querySelectorAll('[data-testid^="siteMembersDialog"],input[type="password"],input[type="email"]'), function (x) { return x.getClientRects().length && getComputedStyle(x).visibility !== 'hidden' && (x.tagName !== 'INPUT' || x.closest('[role="dialog"],[aria-modal="true"],[data-testid*="ialog"]')); }); if (d) seen = 1; if ((seen && !d) || ++n > 1200) { clearInterval(t); R.classList.remove('gbm-y1-login'); if (signedIn()) done(); } }, 500); },
    log: function (o, x) { try { if (typeof window.gtag === 'function') window.gtag('event', 'year_one', { outcome: o, page_name: x || '' }); } catch (e) { } },
    resume: function () { var s = get('sessionStorage', 'gbm-y1-start'); set('sessionStorage', 'gbm-y1-start', ''); return !!s; },
    close: function () { location.assign('/'); }
  };
  var css = D.createElement('style'); css.textContent = FONTS.split('__BASE__').join(base) + 'html.gbm-y1,html.gbm-y1 body{overflow:hidden!important;background:#040b2b!important}#gbm-y1{position:fixed!important;left:0;right:0;top:0;bottom:var(--y1b,0px);display:block!important;overflow:hidden;z-index:2147482000;background:#040b2b;overscroll-behavior:none}html.gbm-y1-login #gbm-y1{transform:translateY(-200vh)}'; R.appendChild(css);
  R.classList.add('gbm-y1'); D.title = 'Year One: Jon Sumrall\u2019s first season at Florida | GatorBait';
  function film() {
    __FILM__
  }
  function put() {
    var h = D.createElement('div'); h.id = 'gbm-y1'; h.setAttribute('role', 'dialog'); h.setAttribute('aria-label', 'Year One, a GatorBait film'); var s = h.attachShadow({ mode: 'open' }); s.innerHTML = '<style>' + CSS + '</style>' + HTML; D.body.appendChild(h); window.__GBM_Y1_ROOT__ = s; film();
    // the cookie notice sits below the film, never over its buttons
    var t = setInterval(room, 400); setTimeout(function () { clearInterval(t); setInterval(room, 2000); }, 15000); function room() { var b = D.querySelector('[data-hook="consent-banner-root"]'), k = b && (b.firstElementChild || b), n = k ? Math.max(0, Math.round(innerHeight - k.getBoundingClientRect().top)) : 0; if (!k || !k.getClientRects().length || n > innerHeight * .5) n = 0; h.style.setProperty('--y1b', n + 'px'); h.classList.toggle('low', innerWidth < 900 && n > 0); h.classList.toggle('tight', innerWidth < 900 && innerHeight - n < 590); } room();
  }
  if (D.body) put(); else D.addEventListener('DOMContentLoaded', put);
})();
