// The Caw service worker: keeps the app and this week's issue readable offline.
const CACHE = 'caw-20261204001928';
const FILES = ["./", "index.html", "i18n.js", "data.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "privacy.html", "radio/radio.js", "fonts/Caveat-cyrillic.woff2", "fonts/Caveat-latin-ext.woff2", "fonts/Caveat-latin.woff2", "fonts/GochiHand-0.woff2", "fonts/GolosText-cyrillic.woff2", "fonts/LibreFranklin-0.woff2", "fonts/LibreFranklin-1.woff2", "fonts/PlayfairDisplay-0.woff2", "fonts/PlayfairDisplay-1.woff2", "fonts/PlayfairDisplay-cyrillic.woff2", "fonts/UnifrakturMaguntia-0.woff2", "fonts/fonts.css", "issues/2026-W48/photos/s01.jpg", "issues/2026-W48/photos/s02.jpg", "issues/2026-W48/photos/s03.jpg", "issues/2026-W48/photos/s04.jpg", "issues/2026-W48/photos/s05.jpg", "issues/2026-W48/photos/s06.jpg", "issues/2026-W48/photos/s07.jpg", "issues/2026-W48/photos/s08.jpg", "issues/2026-W48/photos/art-app.jpg", "issues/2026-W48/photos/art-game.jpg", "issues/2026-W48/photos/art-movie.jpg", "issues/2026-W48/photos/f01.jpg", "issues/2026-W48/photos/f02.jpg", "issues/2026-W48/photos/f03.jpg", "issues/2026-W48/photos/f04.jpg", "issues/2026-W49/photos/s01.jpg", "issues/2026-W49/photos/s03.jpg", "issues/2026-W49/photos/s05.jpg", "issues/2026-W49/photos/s04.jpg", "issues/2026-W49/photos/s06.jpg", "issues/2026-W49/photos/s07.jpg", "issues/2026-W49/photos/s09.jpg", "issues/2026-W49/photos/s10.jpg", "issues/2026-W49/photos/art-album.jpg", "issues/2026-W49/photos/art-book.jpg", "issues/2026-W49/photos/art-app.jpg", "issues/2026-W49/photos/f01.jpg", "issues/2026-W49/photos/f05.jpg", "issues/2026-W49/photos/f03.jpg", "issues/2026-W49/photos/f04.jpg", "issues/2026-W50/photos/s01.jpg", "issues/2026-W50/photos/s02.jpg", "issues/2026-W50/photos/s03.jpg", "issues/2026-W50/photos/s05.jpg", "issues/2026-W50/photos/s06.jpg", "issues/2026-W50/photos/s12.jpg", "issues/2026-W50/photos/s07.jpg", "issues/2026-W50/photos/s10.jpg", "issues/2026-W50/photos/art-game.jpg", "issues/2026-W50/photos/art-movie.jpg", "issues/2026-W50/photos/art-album.jpg", "issues/2026-W50/photos/f02.jpg", "issues/2026-W50/photos/f05.jpg", "issues/2026-W50/photos/f06.jpg", "issues/2026-W50/photos/f04.jpg", "issues/2026-W51/photos/s01.jpg", "issues/2026-W51/photos/s02.jpg", "issues/2026-W51/photos/s03.jpg", "issues/2026-W51/photos/s04.jpg", "issues/2026-W51/photos/s05.jpg", "issues/2026-W51/photos/s06.jpg", "issues/2026-W51/photos/s07.jpg", "issues/2026-W51/photos/s08.jpg", "issues/2026-W51/photos/art-game.jpg", "issues/2026-W51/photos/art-book.jpg", "issues/2026-W51/photos/art-app.jpg", "issues/2026-W51/photos/f01.jpg", "issues/2026-W51/photos/f02.jpg", "issues/2026-W51/photos/f03.jpg", "issues/2026-W51/photos/f04.jpg"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  // Caw Radio songs stream straight from the network: iOS needs real Range responses, and mp3s are too big to cache
  if (u.origin === location.origin && u.pathname.includes('/radio/') && u.pathname.endsWith('.mp3')) return;
  if (u.origin === location.origin && u.pathname.endsWith('/radio/tracks.json')) { e.respondWith(fetch(e.request).catch(() => caches.match(e.request))); return; }
  // the page itself, data.js and i18n.js (the UI words): network first, so updates show up as soon as the phone is online
  if (u.origin === location.origin && (e.request.mode === 'navigate' || u.pathname.endsWith('/') || u.pathname.endsWith('.html') || u.pathname.endsWith('/data.js') || u.pathname.endsWith('/i18n.js') || u.pathname.endsWith('/radio/radio.js') || u.pathname.endsWith('/sw.js'))) {
    e.respondWith(fetch(e.request,{cache:'no-store'}).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
    if (res.ok && (u.origin === location.origin || u.hostname.endsWith('gstatic.com') || u.hostname.endsWith('googleapis.com'))) {
      const c = res.clone(); caches.open(CACHE).then(x => x.put(e.request, c));
    }
    return res;
  })));
});
