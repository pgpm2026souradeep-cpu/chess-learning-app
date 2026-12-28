/* Offline copy. VERSION and FILES are filled in by build.py and change whenever a file changes. */
const VERSION = 'chess-4022e347fd2f', FILES = ["./", "app.js", "bot.js", "chess.js", "cloud-sdk.js", "cloud.js", "coach.js", "course.js", "data.js", "engine.js", "facts.js", "font-ext.woff2", "font-license.txt", "font.woff2", "icon-192.png", "icon-512.png", "icon-apple.png", "icon-mask.png", "lessons2.js", "look.js", "manifest.webmanifest", "openings.json", "pieces.js", "puzzles.json", "site.js", "stockfish-license.txt", "stockfish.js", "stockfish.wasm", "sync.js", "teach.js"];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('chess-') && x !== VERSION).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;   // Lichess and Chess.com always go to the network
  const page = e.request.mode === 'navigate';
  e.respondWith(page
    ? fetch(e.request).catch(async () => await caches.match('./', {cacheName: VERSION}) || Response.error())
    : caches.match(e.request, {cacheName: VERSION, ignoreSearch: true}).then(r => r || fetch(e.request)));
});
