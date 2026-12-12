// Setzt das Farbschema vor dem ersten Rendern, damit es kein Aufblitzen gibt.
(function () {
  try {
    var raw = localStorage.getItem('ap1:settings');
    var theme = raw ? (JSON.parse(raw).state || {}).theme : 'system';
    var dark =
      theme === 'dark' ||
      ((!theme || theme === 'system') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    var root = document.documentElement;
    if (dark) root.classList.add('dark');
    root.style.colorScheme = dark ? 'dark' : 'light';
  } catch (e) {
    /* noop */
  }
})();
