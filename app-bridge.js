/* Anil EduTech - native app layer (app copy of index.html lo matrame inject avthundi) */
(function () {
  window.IS_NATIVE_APP = true;
  document.documentElement.classList.add('is-app');

  // App lo service worker vaddu
  try {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistrations().then(function (rs) { rs.forEach(function (r) { r.unregister(); }); });
      navigator.serviceWorker.register = function () { return Promise.resolve({}); };
    }
  } catch (e) {}

  var CSS = '' +
  /* --- native feel basics --- */
  'html.is-app,html.is-app body{-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;overscroll-behavior-y:none}' +
  'html.is-app *{-webkit-user-select:none;user-select:none}' +
  'html.is-app input,html.is-app textarea,html.is-app [contenteditable]{-webkit-user-select:text;user-select:text}' +
  'html.is-app ::-webkit-scrollbar{display:none}' +
  'html.is-app img{-webkit-user-drag:none}' +
  'html.is-app button:active,html.is-app .cat-card:active,html.is-app .exam-card:active,html.is-app .vx-card:active{transform:scale(.97)!important;transition:transform .08s!important}' +
  /* --- website-only things hide --- */
  'html.is-app footer,html.is-app .hamburger,html.is-app .nav-links,html.is-app #promo-banner,html.is-app .ae-cta-fab,html.is-app .ae-top-btn,html.is-app .lang-toggle-wrap,html.is-app .ae-fest-bar,html.is-app #ae-fest-bar{display:none!important}' +
  'html.is-app .ae-float-wrap{bottom:84px!important}' +
  'html.is-app .ae-toast-wrap{bottom:90px!important}' +
  'html.is-app body:not(.exam-active):not(.app-noTab){padding-bottom:calc(64px + env(safe-area-inset-bottom,0px))!important}' +
  /* --- top app bar back arrow --- */
  '.app-back{display:none;align-items:center;justify-content:center;width:34px;height:34px;margin-right:2px;border:0;border-radius:50%;background:rgba(26,115,232,.1);color:#1a73e8;font-size:22px;font-weight:900;line-height:1;cursor:pointer;flex-shrink:0}' +
  'html.is-app.app-inner .app-back{display:inline-flex}' +
  /* --- bottom tab bar --- */
  '#app-tabbar{position:fixed;left:0;right:0;bottom:0;z-index:9990;display:flex;height:calc(60px + env(safe-area-inset-bottom,0px));padding-bottom:env(safe-area-inset-bottom,0px);background:var(--surface,#fff);border-top:1px solid var(--border,#e0e8ff);box-shadow:0 -4px 20px rgba(26,115,232,.1)}' +
  '#app-tabbar.hide,body.exam-active #app-tabbar{display:none!important}' +
  '#app-tabbar button{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border:0;background:transparent;color:var(--text3,#8892b0);font-family:inherit;font-size:10.5px;font-weight:800;position:relative;cursor:pointer;padding:0}' +
  '#app-tabbar button i{font-style:normal;font-size:21px;line-height:1;transition:transform .2s cubic-bezier(.34,1.56,.64,1)}' +
  '#app-tabbar button.on{color:var(--primary,#1a73e8)}' +
  '#app-tabbar button.on i{transform:translateY(-2px) scale(1.12)}' +
  '#app-tabbar button.on::before{content:"";position:absolute;top:0;left:30%;right:30%;height:3px;border-radius:0 0 4px 4px;background:var(--primary,#1a73e8)}' +
  '#app-tabbar button:active{background:var(--primary-soft,rgba(26,115,232,.08))}' +
  /* --- More sheet --- */
  '#app-sheet-bg{position:fixed;inset:0;z-index:9995;background:rgba(10,18,45,.5);opacity:0;pointer-events:none;transition:opacity .2s}' +
  '#app-sheet-bg.show{opacity:1;pointer-events:auto}' +
  '#app-sheet{position:fixed;left:0;right:0;bottom:0;z-index:9996;background:var(--surface,#fff);border-radius:22px 22px 0 0;padding:10px 14px calc(18px + env(safe-area-inset-bottom,0px));transform:translateY(105%);transition:transform .28s cubic-bezier(.2,.8,.2,1);box-shadow:0 -12px 40px rgba(0,0,0,.25);max-height:80vh;overflow-y:auto}' +
  '#app-sheet.show{transform:translateY(0)}' +
  '#app-sheet .grab{width:42px;height:4px;border-radius:4px;background:var(--border2,#c8d6ff);margin:0 auto 12px}' +
  '#app-sheet .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}' +
  '#app-sheet .it{display:flex;flex-direction:column;align-items:center;gap:6px;padding:14px 4px;border:1px solid var(--border,#e0e8ff);border-radius:16px;background:var(--card2,#f8faff);color:var(--text,#1a1a2e);font-family:inherit;font-size:12px;font-weight:800;cursor:pointer}' +
  '#app-sheet .it i{font-style:normal;font-size:24px}' +
  '#app-sheet .it:active{transform:scale(.95)}' +
  /* --- pull to refresh --- */
  '#app-ptr{position:fixed;left:50%;top:60px;z-index:9997;width:38px;height:38px;margin-left:-19px;border-radius:50%;background:var(--surface,#fff);box-shadow:0 6px 18px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;font-size:19px;opacity:0;transform:translateY(-50px);pointer-events:none}' +
  '#app-ptr.spin{animation:appSpin .7s linear infinite}@keyframes appSpin{to{rotate:360deg}}';

  function call(name) {
    try { if (typeof window[name] === 'function') { window[name](); return true; } } catch (e) {}
    return false;
  }

  var TABS = [
    { id: 'home',     icon: '🏠', label: 'హోమ్',     fn: 'goHome',      page: 'page-home' },
    { id: 'exams',    icon: '📝', label: 'పరీక్షలు',   fn: 'goExams',     page: 'page-exams' },
    { id: 'progress', icon: '📊', label: 'Progress', fn: 'goProgress',  page: 'page-progress' },
    { id: 'mistakes', icon: '🧠', label: 'Revise',   fn: 'goMistakes',  page: 'page-mistakes' },
    { id: 'videos',   icon: '🎥', label: 'Videos',   fn: 'goVideos',    page: 'page-videos' },
    { id: 'more',     icon: '☰',  label: 'More',     fn: null,          page: null }
  ];

  var MORE = [
    ['🧮', 'Score',        'goScoreCalc'],
    ['📚', 'Books',        'goBooks'],
    ['📤', 'Community PDFs','goCommunityPdfs'],
    ['🆘', 'Support',      'goSupport'],
    ['👑', 'Premium',      'openPricing'],
    ['🎁', 'Refer & Earn', 'goReferral'],
    ['▶️', 'YouTube',      'openYT'],
    ['👤', 'Profile',      'showProfile'],
    ['🌙', 'Dark mode',    'toggleDark'],
    ['🌐', 'తె / EN',      '__lang']
  ];

  var tabbar, sheet, sheetBg, ptr, toastTimer;

  function sheetOpen() { return sheet && sheet.classList.contains('show'); }
  function openSheet() { sheet.classList.add('show'); sheetBg.classList.add('show'); }
  function closeSheet() { if (sheet) { sheet.classList.remove('show'); sheetBg.classList.remove('show'); } }

  function toast(msg) {
    var t = document.createElement('div');
    t.textContent = msg;
    t.style.cssText = 'position:fixed;left:50%;bottom:96px;transform:translateX(-50%);background:rgba(0,0,0,.85);color:#fff;padding:10px 18px;border-radius:22px;font:14px sans-serif;z-index:2147483647;max-width:90vw;text-align:center';
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 1800);
  }

  function activePageId() {
    var p = document.querySelector('.page.active');
    return p ? p.id : '';
  }

  function refresh() {
    var pid = activePageId();
    var inExam = pid === 'page-exam' || pid === 'page-exam-ssc' || document.body.classList.contains('exam-active');
    tabbar.classList.toggle('hide', inExam);
    document.body.classList.toggle('app-noTab', inExam);
    document.documentElement.classList.toggle('app-inner', !!pid && pid !== 'page-home' && !inExam);
    var matched = false;
    Array.prototype.forEach.call(tabbar.children, function (b, i) {
      var t = TABS[i];
      var on = !!t.page && t.page === pid;
      if (on) matched = true;
      b.classList.toggle('on', on);
    });
    if (!matched && pid) tabbar.lastChild.classList.add('on');
  }

  function build() {
    var st = document.createElement('style');
    st.textContent = CSS;
    document.head.appendChild(st);

    // Tab bar
    tabbar = document.createElement('div');
    tabbar.id = 'app-tabbar';
    TABS.forEach(function (t) {
      var b = document.createElement('button');
      b.innerHTML = '<i>' + t.icon + '</i><span>' + t.label + '</span>';
      b.addEventListener('click', function () {
        if (!t.fn) { sheetOpen() ? closeSheet() : openSheet(); return; }
        closeSheet();
        var same = b.classList.contains('on');
        call(t.fn);
        if (same) window.scrollTo({ top: 0, behavior: 'smooth' });
        setTimeout(refresh, 60);
      });
      tabbar.appendChild(b);
    });
    document.body.appendChild(tabbar);

    // More sheet
    sheetBg = document.createElement('div');
    sheetBg.id = 'app-sheet-bg';
    sheetBg.addEventListener('click', closeSheet);
    sheet = document.createElement('div');
    sheet.id = 'app-sheet';
    var html = '<div class="grab"></div><div class="grid">';
    MORE.forEach(function (m, i) { html += '<button class="it" data-i="' + i + '"><i>' + m[0] + '</i><span>' + m[1] + '</span></button>'; });
    sheet.innerHTML = html + '</div>';
    sheet.addEventListener('click', function (e) {
      var b = e.target.closest('.it');
      if (!b) return;
      var m = MORE[+b.getAttribute('data-i')];
      closeSheet();
      setTimeout(function () {
        if (m[2] === '__lang') {
          try { window.setLang(typeof _uiLang !== 'undefined' && _uiLang === 'te' ? 'en' : 'te'); } catch (er) {}
        } else { call(m[2]); }
        setTimeout(refresh, 80);
      }, 60);
    });
    document.body.appendChild(sheetBg);
    document.body.appendChild(sheet);

    // Back arrow in top bar
    var logo = document.querySelector('nav .logo');
    if (logo) {
      var back = document.createElement('button');
      back.className = 'app-back';
      back.textContent = '‹';
      back.setAttribute('aria-label', 'Back');
      back.addEventListener('click', function (e) {
        e.stopPropagation();
        if (window.history.length > 1) window.history.back(); else call('goHome');
        setTimeout(refresh, 120);
      });
      logo.insertBefore(back, logo.firstChild);
    }

    // Pull to refresh
    ptr = document.createElement('div');
    ptr.id = 'app-ptr';
    ptr.textContent = '↻';
    document.body.appendChild(ptr);
    var sy = 0, pull = 0, active = false;
    var PTR_PAGES = ['page-home', 'page-exams', 'page-progress', 'page-videos', 'page-mistakes'];
    document.addEventListener('touchstart', function (e) {
      active = false; pull = 0;
      if (e.touches.length !== 1 || window.scrollY > 0 || sheetOpen()) return;
      if (PTR_PAGES.indexOf(activePageId()) < 0) return;
      if (document.querySelector('.pricing-overlay.show,.sub-overlay.show,.edit-overlay.show,.analytics-overlay.show')) return;
      sy = e.touches[0].clientY; active = true;
    }, { passive: true });
    document.addEventListener('touchmove', function (e) {
      if (!active) return;
      pull = e.touches[0].clientY - sy;
      if (pull > 0) {
        var d = Math.min(pull / 2, 70);
        ptr.style.opacity = Math.min(pull / 100, 1);
        ptr.style.transform = 'translateY(' + (d - 50) + 'px) rotate(' + (pull * 2) + 'deg)';
      }
    }, { passive: true });
    document.addEventListener('touchend', function () {
      if (!active) return;
      active = false;
      if (pull > 110) {
        ptr.style.opacity = 1;
        ptr.style.transform = 'translateY(14px)';
        ptr.classList.add('spin');
        setTimeout(function () { location.reload(); }, 350);
      } else {
        ptr.style.opacity = 0;
        ptr.style.transform = 'translateY(-50px)';
      }
    }, { passive: true });

    // Keep tab state in sync with page changes
    var pending = null;
    new MutationObserver(function () {
      if (pending) return;
      pending = setTimeout(function () { pending = null; refresh(); }, 50);
    }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'] });
    window.addEventListener('popstate', function () { setTimeout(refresh, 80); });
    refresh();
  }

  function native() {
    var C = window.Capacitor;
    if (!C || !C.Plugins) return;
    try {
      var m = document.querySelector('meta[name="theme-color"]');
      if (m && C.Plugins.StatusBar) C.Plugins.StatusBar.setBackgroundColor({ color: m.content });
    } catch (e) {}
    var last = 0;
    if (C.Plugins.App) {
      C.Plugins.App.addListener('backButton', function (e) {
        if (sheetOpen()) { closeSheet(); return; }
        if (e && e.canGoBack) { window.history.back(); return; }
        var now = Date.now();
        if (now - last < 2000) { C.Plugins.App.exitApp(); }
        else { last = now; toast('Exit cheyadaniki malli back nokkandi'); }
      });
    }
  }

  function init() {
    try { build(); } catch (e) { console.error('app layer', e); }
    native();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
