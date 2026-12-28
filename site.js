/* Website version only: keeps a copy of the app on the device, so that it opens without a connection, and says when a newer version has arrived. */
// on a poor connection one of the scripts may not arrive, and the page would stay empty
addEventListener('load', () => {
  const t = document.getElementById('title'); if (!t || t.textContent) return;
  t.textContent = 'The app did not load fully';
  document.getElementById('idea').innerHTML = 'Check your internet connection, then try again. Your progress is safe. <button class="btn go">Try again</button>';
  document.querySelector('#idea button').addEventListener('click', () => location.reload());
});
if ('serviceWorker' in navigator) {
  const sw = navigator.serviceWorker, had = !!sw.controller; let last = Date.now();
  addEventListener('load', () => sw.register('sw.js').then(r => document.addEventListener('visibilitychange', () => {
    if (!document.hidden && Date.now() - last > 6e5) { last = Date.now(); r.update().catch(() => {}); }
  })).catch(() => {}));
  // the first visit also ends with this event, but then the page is already the newest one
  sw.addEventListener('controllerchange', () => {
    if (!had || document.getElementById('fresh')) return;
    const d = document.createElement('div'); d.id = 'fresh'; d.setAttribute('role', 'status');
    d.innerHTML = '<span>A new version is ready.</span><button class="btn go">Load it</button>';
    d.querySelector('button').addEventListener('click', () => location.reload()); document.body.append(d);
  });
}
