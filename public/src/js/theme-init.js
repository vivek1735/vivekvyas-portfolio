/* Anti-FOUC synchronous theme bootstrapper */
(() => {
  let t = null;
  try { t = localStorage.getItem('vv-theme'); } catch (_) {}
  document.documentElement.dataset.theme = t || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
})();
