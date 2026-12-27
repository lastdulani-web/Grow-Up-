// Grow Up! offline cache
const CACHE = 'growup-v8';
const FILES = ["./", "index.html", "game.js", "portraits.js", "matter.min.js", "manifest.webmanifest", "assets/cfs.png", "assets/game.mp3", "assets/icon-180.png", "assets/icon-192.png", "assets/icon-512.png", "assets/ladn.png", "assets/logo.webp", "assets/menu.mp3", "assets/portraits/p01.webp", "assets/portraits/p02.webp", "assets/portraits/p03.webp", "assets/portraits/p04.webp", "assets/portraits/p05.webp", "assets/portraits/p06.webp", "assets/portraits/p07.webp", "assets/portraits/p08.webp", "assets/portraits/p09.webp", "assets/portraits/p10.webp", "assets/portraits/p11.webp", "assets/portraits/p12.webp", "assets/portraits/p13.webp", "assets/portraits/p14.webp", "assets/portraits/p15.webp", "assets/portraits/p16.webp", "assets/portraits/p17.webp", "assets/portraits/p18.webp", "assets/portraits/p19.webp", "assets/portraits/p20.webp", "assets/faces/f0.webp", "assets/faces/f1.webp", "assets/faces/f10.webp", "assets/faces/f2.webp", "assets/faces/f3.webp", "assets/faces/f4.webp", "assets/faces/f5.webp", "assets/faces/f6.webp", "assets/faces/f7.webp", "assets/faces/f8.webp", "assets/faces/f9.webp", "assets/faces/m0.webp", "assets/faces/m1.webp", "assets/faces/m10.webp", "assets/faces/m2.webp", "assets/faces/m3.webp", "assets/faces/m4.webp", "assets/faces/m5.webp", "assets/faces/m6.webp", "assets/faces/m7.webp", "assets/faces/m8.webp", "assets/faces/m9.webp"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
    const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res;
  }).catch(() => hit)));
});
