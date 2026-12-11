/* Theme: the system preference by default, an explicit choice wins, and the
   choice sticks across pages. External file so the site needs no inline script. */
(function () {
  var KEY = 'cozy-blog-theme';
  var root = document.documentElement;
  var btn = null;

  function stored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function system() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function apply(theme, save) {
    root.dataset.theme = theme;
    if (save) { try { localStorage.setItem(KEY, theme); } catch (e) {} }
    if (btn) {
      var dark = theme === 'dark';
      btn.textContent = dark ? 'Light' : 'Dark';
      btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
      btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }

  apply(stored() || system(), false);

  document.addEventListener('DOMContentLoaded', function () {
    btn = document.getElementById('themeToggle');
    if (!btn) return;
    apply(root.dataset.theme, false);
    btn.addEventListener('click', function () {
      apply(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
    });
  });
})();
