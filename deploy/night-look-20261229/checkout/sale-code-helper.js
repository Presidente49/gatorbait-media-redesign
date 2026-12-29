(function () {
  'use strict';
  /* GBM sale code helper. On /checkout for ALL ACCESS ANNUAL ($99 per year) with no promo code
     applied, opens "Enter a promo code", fills MEMBER49 and presses Apply once per checkout.
     Works when the order summary is folded (phones). Never touches customer or payment fields
     and never submits the order. Off after Dec. 31, 2026, 11:59 p.m. ET. Rollback: disable this embed. */
  try {
    if (window.__GBM_SALE_CODE__) { window.__GBM_SALE_CODE__.connect(); return; }
    var CODE = 'MEMBER49';
    var END = Date.UTC(2027, 0, 1, 4, 59, 59);
    /* Same key as the older desktop helper, so only one of the two ever acts on a checkout. */
    var PREFIX = 'gbm-member49-2026:';
    var tried = {};
    var observer = null, frame = 0, stopTimer = 0, busy = false;
    var hook = function (name) { return '[data-hook="' + name + '"]'; };
    var SECTION = hook('SummaryDataHooks.couponSectionInput');
    var norm = function (node) { return node ? String(node.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase() : ''; };
    var wait = function (ms) { return new Promise(function (done) { setTimeout(done, ms); }); };
    var checkoutKey = function () {
      var url = new URL(location.href);
      var id = url.searchParams.get('checkoutId') || '';
      if (url.pathname.replace(/\/$/, '') !== '/checkout' || !/^[0-9a-f-]{36}$/i.test(id)) return '';
      return PREFIX + id;
    };
    var stop = function () {
      if (observer) observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
      clearTimeout(stopTimer);
      frame = 0;
    };
    var lineOk = function (root) {
      var lines = root.querySelectorAll(hook('LineItemDataHooks.LineItemWrapper'));
      if (lines.length !== 1) return lines.length ? false : null;
      var field = function (name) { return norm(lines[0].querySelector(hook(name))); };
      return field('LineItemDataHooks.Name') === 'all access annual' &&
        field('LineItemDataHooks.SubscriptionFrequency') === 'per year' &&
        /^\$99(?:\.00)?$/.test(field('LineItemDataHooks.Price'));
    };
    var edited = function (root) {
      var box = root.querySelector(SECTION);
      return !box || !!box.dataset.gbmBuyerEdited;
    };
    var apply = async function () {
      var key = checkoutKey();
      if (!key || busy || tried[key] || Date.now() > END) return;
      var root = document.querySelector(hook('CheckoutAppPageDataHook.root'));
      if (!root) return;
      var box = root.querySelector(SECTION);
      var toggle = box && box.querySelector(hook('CodeInputSection.EnterACodeButton'));
      var total = root.querySelector(hook('TotalsSectionDataHooks.TotalRowValue'));
      if (!box || !toggle || toggle.disabled || !total) return;
      /* The page is ready: from here this checkout gets one attempt, whatever happens. */
      tried[key] = 1;
      stop();
      try { if (localStorage.getItem(key)) return; } catch (_) { return; }
      if (box.dataset.gbmBuyerEdited || box.querySelector('input') || /remove|applied|saved/i.test(box.textContent)) return;
      if (norm(total) !== '$99.00') return;
      busy = true;
      try {
        var ok = lineOk(root);
        if (ok === null) {
          /* Phone layout: the item list is folded. Open it only to read the item name. */
          var fold = root.querySelector('button' + hook('BottomFoldableSummarySectionDataHooks.root')) ||
            root.querySelector('button' + hook('FoldableSummarySectionDataHooks.root'));
          if (!fold || fold.getAttribute('aria-expanded') !== 'false') return;
          try { localStorage.setItem(key, '1'); } catch (_) { return; }
          fold.click();
          for (var i = 0; i < 30 && ok === null; i++) { await wait(100); ok = lineOk(root); }
          if (fold.isConnected && fold.getAttribute('aria-expanded') === 'true') fold.click();
          await wait(150);
        } else {
          try { localStorage.setItem(key, '1'); } catch (_) { return; }
        }
        if (ok !== true || checkoutKey() !== key || edited(root)) return;
        box = root.querySelector(SECTION);
        toggle = box.querySelector(hook('CodeInputSection.EnterACodeButton'));
        if (!toggle || toggle.disabled || box.querySelector('input') || norm(root.querySelector(hook('TotalsSectionDataHooks.TotalRowValue'))) !== '$99.00') return;
        toggle.click();
        var input = null;
        for (var j = 0; j < 30 && !input; j++) {
          await wait(100);
          if (checkoutKey() !== key || edited(root)) return;
          input = root.querySelector(SECTION + ' input' + hook('CodesInput.TextInput'));
        }
        if (!input || input.value) return;
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, CODE);
        input.dispatchEvent(new Event('input', { bubbles: true }));
        var button = null;
        for (var k = 0; k < 30; k++) {
          await wait(100);
          if (checkoutKey() !== key || edited(root) || !input.isConnected || input.value !== CODE) return;
          button = root.querySelector(SECTION + ' button' + hook('CodesInput.Button'));
          if (button && !button.disabled) break;
          button = null;
        }
        if (!button) return;
        button.click();
        if (document.activeElement === input) input.blur();
      } finally {
        busy = false;
      }
    };
    var schedule = function () {
      if (frame) return;
      frame = requestAnimationFrame(function () { frame = 0; apply().catch(function () {}); });
    };
    var connect = function () {
      try {
        stop();
        var key = checkoutKey();
        if (!key || tried[key] || Date.now() > END || !document.body) return;
        observer = observer || new MutationObserver(schedule);
        observer.observe(document.body, { childList: true, subtree: true });
        stopTimer = setTimeout(stop, 45000);
        schedule();
      } catch (_) {}
    };
    var keepChoice = function (event) {
      try {
        var box = event.target && event.target.closest && event.target.closest(SECTION);
        var key = checkoutKey();
        if (!event.isTrusted || !box || !key) return;
        box.dataset.gbmBuyerEdited = '1';
        tried[key] = 1;
        try { localStorage.setItem(key, '1'); } catch (_) {}
      } catch (_) {}
    };
    window.__GBM_SALE_CODE__ = { connect: connect };
    document.addEventListener('pointerdown', keepChoice, true);
    document.addEventListener('keydown', keepChoice, true);
    window.addEventListener('popstate', connect);
    window.addEventListener('gbmroutechange', connect);
    window.addEventListener('pageshow', connect);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', connect, { once: true });
    else connect();
  } catch (_) {}
})();
