/* Anil EduTech - native app bridge (injected into the app copy of index.html only) */
(function () {
  window.IS_NATIVE_APP = true;

  // App lo service worker vaddu (app files already phone lo untayi)
  try {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistrations().then(function (rs) { rs.forEach(function (r) { r.unregister(); }); });
      navigator.serviceWorker.register = function () { return Promise.resolve({}); };
    }
  } catch (e) {}

  function toast(msg) {
    var t = document.createElement('div');
    t.textContent = msg;
    t.style.cssText = 'position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:rgba(0,0,0,.85);color:#fff;padding:10px 18px;border-radius:22px;font:14px sans-serif;z-index:2147483647';
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 1800);
  }

  function init() {
    var C = window.Capacitor;
    if (!C || !C.Plugins) return;

    // Status bar colour = site theme-color
    try {
      var m = document.querySelector('meta[name="theme-color"]');
      if (m && C.Plugins.StatusBar) C.Plugins.StatusBar.setBackgroundColor({ color: m.content });
    } catch (e) {}

    // Android back button: back, leda double-tap to exit
    var last = 0;
    if (C.Plugins.App) {
      C.Plugins.App.addListener('backButton', function (e) {
        if (e && e.canGoBack) { window.history.back(); return; }
        var now = Date.now();
        if (now - last < 2000) { C.Plugins.App.exitApp(); }
        else { last = now; toast('Exit cheyadaniki malli back nokkandi'); }
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
