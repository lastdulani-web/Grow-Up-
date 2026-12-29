// Grow Up! offline cache
// Several apps share this web address, so this file only ever touches Grow Up!'s own caches and folder.
const PREFIX = 'growup-';
const VERSION = PREFIX + 'v10';
const SCOPE = self.registration.scope;   // this app's folder
const FILES = ["./", "index.html", "game.js", "backgrounds.js", "matter.min.js", "manifest.webmanifest", "assets/fredoka.woff2", "assets/cfs.png", "assets/game.mp3", "assets/icon-180.png", "assets/icon-192.png", "assets/icon-512.png", "assets/ladn.png", "assets/logo.webp", "assets/menu.mp3", "assets/faces/f0.webp", "assets/faces/f1.webp", "assets/faces/f10.webp", "assets/faces/f2.webp", "assets/faces/f3.webp", "assets/faces/f4.webp", "assets/faces/f5.webp", "assets/faces/f6.webp", "assets/faces/f7.webp", "assets/faces/f8.webp", "assets/faces/f9.webp", "assets/faces/m0.webp", "assets/faces/m1.webp", "assets/faces/m10.webp", "assets/faces/m2.webp", "assets/faces/m3.webp", "assets/faces/m4.webp", "assets/faces/m5.webp", "assets/faces/m6.webp", "assets/faces/m7.webp", "assets/faces/m8.webp", "assets/faces/m9.webp"];

self.addEventListener('install', e => e.waitUntil(
  caches.open(VERSION).then(c => c.addAll(FILES.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())
));

// Delete only this app's old versions, never another app's cache.
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())
));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(SCOPE)) return;   // outside this app's folder: leave it alone
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const hit = await cache.match(req, { ignoreSearch: req.mode === 'navigate' });
    if (hit) return hit;
    const res = await fetch(req);
    if (res.status === 200) e.waitUntil(cache.put(req, res.clone()));
    return res;
  })());
});
