// Crash reports for the CHOCO GAMES hub: when a game or the hub page hits an error, a short report goes to
// Saad's Sentry project, tagged with the game and its version. Errors only: no tracing, no session replay,
// and no player names, comments or ratings.
// To switch reports off, empty the DSN below (keep the quotes). If this file or sentry.min.js is missing
// or blocked, the games still load; there are just no reports.
// To send one test report, open a hub page with ?crashtest at the end of its address.
(function () {
  var DSN = 'https://6362717b6b9df0b0076ab04752ca184f@o4512648864661504.ingest.de.sentry.io/4512659676659792';

  var me = document.currentScript;
  if (!DSN || !me || window.ChocoCrash) return;
  window.ChocoCrash = true;
  var game = me.getAttribute('data-game') || 'unknown';
  var version = me.getAttribute('data-version') || '';
  var section = me.getAttribute('data-section') || '';
  try {
    var s = document.createElement('script');
    s.async = true;
    s.src = me.src.replace(/crash-report\.js(\?.*)?$/, 'sentry.min.js');
    s.onload = function () {
      try {
        var S = window.ChocoSentry;
        if (!S) return;
        S.init({
          dsn: DSN,
          release: game + '@' + (version || '0'),
          environment: 'hub',
          sendDefaultPii: false,
          maxBreadcrumbs: 30,
          // the default error integrations, minus session counting
          integrations: function (list) { return list.filter(function (i) { return i.name !== 'BrowserSession'; }); },
          initialScope: { tags: { game: game, version: version, section: section } },
          ignoreErrors: ['ResizeObserver loop'],
          beforeBreadcrumb: function (b) {
            if (b.category === 'ui.input') return null;  // typing in the rating box
            if ((b.category === 'fetch' || b.category === 'xhr') && /docs\.google\.com/.test((b.data && b.data.url) || '')) return null;
            return b;
          },
          beforeSend: function (e) {
            delete e.user;
            if (e.request) { delete e.request.cookies; delete e.request.data; }
            return e;
          }
        });
        // a test report on demand: open any hub page with ?crashtest at the end of its address
        if (/[?&]crashtest(&|=|$)/.test(location.search)) {
          setTimeout(function () { throw new Error('CHOCO crash test from ' + game + ' ' + version); }, 300);
        }
      } catch (x) {}
    };
    (document.head || document.documentElement).appendChild(s);
  } catch (x) {}
})();
