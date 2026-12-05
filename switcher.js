/*
 * Power One: app list + app switcher.
 *
 * This one file is the single list of apps in the suite. The launcher page uses it,
 * and any app can show the "9-dot" switcher button by adding one line to its HTML:
 *
 *   <script src="https://YOUR-LAUNCHER-ADDRESS/switcher.js" defer></script>
 *
 * To add or change an app, edit POWER_ONE_APPS below. Nothing else needs to change.
 */
(function () {
  var APPS = [
    {
      id: 'budget',
      name: 'Power Budget',
      was: 'Power',
      blurb: 'Your personal budget companion',
      color: '#e9954a', color2: '#9c4f1f',
      glyph: 'paw',
      url: 'https://givendavelayos-sudo.github.io/',
      where: 'Phone & web'
    },
    {
      id: 'thesis',
      name: 'Power Thesis',
      was: 'ThesisOS',
      blurb: 'Manuscript, evidence and reviews in one place',
      color: '#4a5768', color2: '#2a313b',
      glyph: 'thesis',
      // Put your Railway address here once ThesisOS is online, e.g. https://thesisos-production.up.railway.app
      url: '',
      where: 'Web (Google sign-in)'
    },
    {
      id: 'slides',
      name: 'Power Slides',
      was: 'SlideStudy',
      blurb: 'Lecture slides and pen notes on your tablet',
      color: '#3aa9a0', color2: '#1d625d',
      glyph: 'slides',
      // Opens the installed app on Android (Chrome). Works only on the tablet that has SlideStudy.
      url: 'intent://#Intent;package=app.slidestudy;end',
      where: 'Tablet app (offline)',
      tabletOnly: true
    },
    {
      id: 'decks',
      name: 'Power Decks',
      was: 'Deck Library',
      blurb: 'Your library of slide decks',
      color: '#3f9a55', color2: '#1d4a28',
      glyph: 'decks',
      url: 'https://deck-library-6ge.pages.dev/',
      where: 'Web (password)'
    }
  ];

  var GLYPHS = {
    paw: '<path fill="#fff8ef" d="M50 54c-11 0-22 10-22 20 0 7 5 10 11 9 4-1 7-3 11-3s7 2 11 3c6 1 11-2 11-9 0-10-11-20-22-20z"/>' +
         '<g fill="#fff8ef"><ellipse cx="29" cy="47" rx="7.5" ry="9.5" transform="rotate(-18 29 47)"/><ellipse cx="41" cy="31" rx="8" ry="10.5" transform="rotate(-6 41 31)"/>' +
         '<ellipse cx="59" cy="31" rx="8" ry="10.5" transform="rotate(6 59 31)"/><ellipse cx="71" cy="47" rx="7.5" ry="9.5" transform="rotate(18 71 47)"/></g>',
    thesis: '<path d="M28 28h44M50 28v46" stroke="#f1eee4" stroke-width="7" stroke-linecap="round" fill="none"/>' +
            '<path d="M32 70q18 11 36 0" fill="none" stroke="#c4cfdb" stroke-width="4" stroke-linecap="round"/>',
    slides: '<rect x="24" y="28" width="52" height="34" rx="5" fill="none" stroke="#f1fbfa" stroke-width="6"/>' +
            '<path d="M50 62v10M38 76h24" stroke="#f1fbfa" stroke-width="6" stroke-linecap="round"/>' +
            '<path d="M36 52l10-10 7 6 11-12" fill="none" stroke="#bff0eb" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
    decks: '<rect x="30" y="22" width="40" height="28" rx="4" fill="#9fd8ac" opacity=".55"/>' +
           '<rect x="26" y="32" width="48" height="32" rx="5" fill="#cdeed4" opacity=".8"/>' +
           '<rect x="22" y="44" width="56" height="34" rx="6" fill="#f2fbf4"/>' +
           '<path d="M32 56h24M32 66h16" stroke="#3f9a55" stroke-width="5" stroke-linecap="round"/>'
  };

  // Same rounded-square shape for every app: this is what makes them look like one family.
  function icon(app, size) {
    var gid = 'p1g-' + app.id + '-' + size;
    return '<svg class="p1-icon" width="' + size + '" height="' + size + '" viewBox="0 0 100 100" aria-hidden="true">' +
      '<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + app.color + '"/>' +
      '<stop offset="1" stop-color="' + app.color2 + '"/></linearGradient></defs>' +
      '<rect width="100" height="100" rx="24" fill="url(#' + gid + ')"/>' + (GLYPHS[app.glyph] || '') + '</svg>';
  }

  window.POWER_ONE = { apps: APPS, icon: icon };

  // The launcher page draws its own grid; it sets data-no-switcher on <html>.
  if (document.documentElement.hasAttribute('data-no-switcher')) return;

  function mount() {
    var css = '' +
      '.p1-btn{position:fixed;top:12px;right:12px;z-index:2147483000;width:42px;height:42px;border-radius:50%;border:0;' +
      'background:rgba(20,24,22,.82);backdrop-filter:blur(8px);cursor:pointer;display:grid;place-items:center;box-shadow:0 2px 10px rgba(0,0,0,.25)}' +
      '.p1-btn:focus-visible{outline:2px solid #e9954a;outline-offset:2px}' +
      '.p1-panel{position:fixed;top:62px;right:12px;z-index:2147483000;width:280px;padding:14px;border-radius:18px;background:#171c1a;color:#f3efe7;' +
      'font:14px/1.3 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;box-shadow:0 12px 40px rgba(0,0,0,.45);display:none}' +
      '.p1-panel.open{display:block}' +
      '.p1-panel h2{margin:2px 4px 10px;font-size:13px;font-weight:600;letter-spacing:.04em;color:#b9b2a6;text-transform:uppercase}' +
      '.p1-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}' +
      '.p1-app{display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 4px;border-radius:12px;color:inherit;text-decoration:none;text-align:center;font-size:12px}' +
      '.p1-app:hover,.p1-app:focus-visible{background:#232a27;outline:none}' +
      '.p1-app.off{opacity:.45;pointer-events:none}' +
      '.p1-home{display:block;margin-top:10px;padding:9px;border-radius:10px;text-align:center;color:#f0b47c;text-decoration:none;background:#1f2522}';
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

    var btn = document.createElement('button');
    btn.className = 'p1-btn'; btn.type = 'button';
    btn.setAttribute('aria-label', 'Power One apps'); btn.setAttribute('aria-expanded', 'false');
    var dots = '';
    for (var r = 0; r < 3; r++) for (var c = 0; c < 3; c++) dots += '<circle cx="' + (5 + c * 7) + '" cy="' + (5 + r * 7) + '" r="2.2"/>';
    btn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="#f3efe7">' + dots + '</svg>';

    var home = (document.currentScript && document.currentScript.src) ? new URL('./', document.currentScript.src).href : null;
    var panel = document.createElement('div');
    panel.className = 'p1-panel'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Power One apps');
    var isAndroid = /Android/i.test(navigator.userAgent);
    panel.innerHTML = '<h2>Power One</h2><div class="p1-grid">' + APPS.map(function (a) {
      var ok = a.url && (!a.tabletOnly || isAndroid);
      return '<a class="p1-app' + (ok ? '' : ' off') + '" href="' + (ok ? a.url : '#') + '">' + icon(a, 44) + '<span>' + a.name.replace('Power ', '') + '</span></a>';
    }).join('') + '</div>' + (home ? '<a class="p1-home" href="' + home + '">All apps</a>' : '');

    function setOpen(o) { panel.classList.toggle('open', o); btn.setAttribute('aria-expanded', String(o)); }
    btn.addEventListener('click', function (e) { e.stopPropagation(); setOpen(!panel.classList.contains('open')); });
    document.addEventListener('click', function (e) { if (!panel.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });

    document.body.appendChild(btn); document.body.appendChild(panel);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
