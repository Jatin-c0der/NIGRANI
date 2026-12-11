// NIGRANI — shared theme handling (light / dark).
// Same storage key and behaviour as index.html ("nigrani-theme").
(() => {
  const toggle = document.getElementById('themeToggle');
  const meta = document.querySelector('meta[name="theme-color"]');

  let saved = null;
  try { saved = localStorage.getItem('nigrani-theme'); } catch (_) {}

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.body.dataset.theme = isDark ? 'dark' : 'light';
    if (meta) meta.setAttribute('content', isDark ? '#080d16' : '#f7f7f4');
    if (toggle) {
      toggle.setAttribute('aria-pressed', String(isDark));
      toggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    }
    try { localStorage.setItem('nigrani-theme', isDark ? 'dark' : 'light'); } catch (_) {}
    document.dispatchEvent(new CustomEvent('nigrani:theme', { detail: { theme: isDark ? 'dark' : 'light' } }));
  }

  applyTheme(saved === 'dark' ? 'dark' : 'light');
  toggle?.addEventListener('click', () => {
    applyTheme(document.body.dataset.theme === 'dark' ? 'light' : 'dark');
  });
})();
