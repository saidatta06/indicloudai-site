/* IndiCloudAI site behaviour. Everything here responds to something the visitor does; nothing animates on its own
   except the one marked-up example on the home page, which plays once (and not at all with reduced motion). */
(function () {
  var root = document.documentElement;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return [].slice.call((el || document).querySelectorAll(s)); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  var y = $('#y'); if (y) y.textContent = String(new Date().getFullYear());

  /* light / dark switch (the saved choice is applied early by theme.js) */
  var tb = $('#theme');
  if (tb) {
    var label = function () { tb.setAttribute('aria-pressed', root.dataset.theme === 'dark' ? 'true' : 'false'); };
    tb.addEventListener('click', function () {
      var cur = root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      root.dataset.theme = cur === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
      label();
    });
    label();
  }

  /* menu button on narrow screens */
  var mb = $('.menu'), nav = $('#nav');
  if (mb && nav) {
    var close = function () { mb.setAttribute('aria-expanded', 'false'); root.classList.remove('nav-open'); };
    mb.addEventListener('click', function () {
      var open = mb.getAttribute('aria-expanded') !== 'true';
      mb.setAttribute('aria-expanded', open ? 'true' : 'false');
      root.classList.toggle('nav-open', open);
      if (open) { var first = $('a', nav); if (first) first.focus(); }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('nav-open')) { close(); mb.focus(); } });
    var wide = matchMedia('(min-width: 861px)');
    if (wide.addEventListener) wide.addEventListener('change', function (m) { if (m.matches) close(); });
  }

  /* back to top on long pages */
  var up = $('#totop');
  if (up) {
    var sc = function () { up.classList.toggle('show', scrollY > 900); };
    addEventListener('scroll', sc, { passive: true }); sc();
    up.addEventListener('click', function () { scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); var m = $('#main'); if (m) { m.setAttribute('tabindex', '-1'); m.focus({ preventScroll: true }); } });
  }

  /* copy e-mail address */
  var toast = $('#toast');
  $$('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var done = function (ok) { if (!toast) return; toast.textContent = ok ? 'Email address copied' : 'Could not copy. Select the address instead.'; toast.classList.add('show'); setTimeout(function () { toast.classList.remove('show'); }, 2000); };
      if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.copy).then(function () { done(true); }, function () { done(false); }); else done(false);
    });
  });

  /* home page: the marked-up example message, in three languages */
  var spec = $('.spec');
  if (spec) {
    $$('.spec-tabs button', spec).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('.spec-tabs button', spec).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        $$('.body', spec).forEach(function (p) { p.hidden = p.dataset.lang !== b.dataset.lang; });
        if (!reduce) { spec.classList.remove('play'); void spec.offsetWidth; spec.classList.add('play'); }
      });
    });
  }
})();

/* company address from config.js, if one is set */
(function () {
  var A = (window.IC_COMPANY && window.IC_COMPANY.address) || ''; if (!A) return;
  document.querySelectorAll('[data-addr]').forEach(function (e) { e.textContent = A; e.hidden = false; });
})();
