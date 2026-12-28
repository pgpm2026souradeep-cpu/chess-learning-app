/* Offline copy. VERSION and FILES are filled in by build.py and change whenever a file changes. */
const VERSION = 'chess-bad364b25afa', FILES = ["./", "app.js", "bot.js", "chess.js", "cloud-sdk.js", "cloud.css", "cloud.js", "coach.js", "course.js", "data.js", "engine.js", "facts.js", "font-ext.woff2", "font-license.txt", "font.woff2", "icon-192.png", "icon-512.png", "icon-apple.png", "icon-mask.png", "lessons2.js", "look.js", "manifest.webmanifest", "openings.json", "pieces.js", "puzzles.json", "site.js", "stockfish-license.txt", "stockfish.js", "stockfish.wasm", "sync.js", "teach.js"];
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
