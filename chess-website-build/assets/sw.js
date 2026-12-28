/* Offline copy. VERSION and FILES are filled in by build.py and change whenever a file changes. */
const VERSION = '%VERSION%', FILES = %FILES%;
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('chess-') && x !== VERSION).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;   // Lichess and Chess.com always go to the network
  const page = e.request.mode === 'navigate', root = new URL('./', location).pathname;
  // the page comes from the same saved version as its scripts, so the two always fit together; a new version is used from the next visit
  if (page && u.pathname !== root && u.pathname !== root + 'index.html') return;
  e.respondWith(caches.match(page ? './' : e.request, {cacheName: VERSION, ignoreSearch: true}).then(r => r || fetch(e.request)));
});
