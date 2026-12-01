/* Runs in <head> before the page is drawn (no inline scripts, so the Content-Security-Policy can forbid them).
   1. Applies the saved light/dark choice.  2. Home page only: shows the intro once per visit, and never lets it
   block the page if the animation script fails to load.  3. Refuses to be shown inside another site's frame. */
(function () {
  var root = document.documentElement;
  try { var t = localStorage.getItem('theme'); if (t === 'light' || t === 'dark') root.dataset.theme = t; } catch (e) {}
  if (root.hasAttribute('data-splash')) {
    try {
      if (!sessionStorage.getItem('splash') && !matchMedia('(prefers-reduced-motion:reduce)').matches && !location.hash) {
        root.classList.add('has-splash');
        setTimeout(function () {                      // safety net: brand-anim.js normally removes it within a few seconds
          if (root.classList.contains('has-splash')) {
            root.classList.remove('has-splash');
            var s = document.getElementById('splash'); if (s) s.remove();
          }
        }, 7000);
      }
    } catch (e) {}
  }
  if (window.top !== window.self) {                   // clickjacking guard (GitHub Pages cannot send X-Frame-Options):
    root.style.display = 'none';                      // never show the page inside another site's frame,
    try { window.top.location = window.self.location.href; } catch (e) {}   // and break out where the browser allows it
  }
})();
