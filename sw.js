// The Caw service worker: keeps the app and this week's issue readable offline.
const CACHE = 'caw-20261230082824';
const FILES = ["./", "index.html", "i18n.js", "css/base.css", "css/extras.css", "css/welcome.css", "js/relang.js", "js/native.js", "js/hand.js", "js/app.js", "data.js", "manifest.webmanifest", "img/crow-head.webp", "img/crow-head-santa.webp", "img/crow-sit.webp", "img/crow-big.webp", "img/crow-big-santa.webp", "img/crow-big-b.webp", "img/crow-big-m.webp", "img/crow-big-p.webp", "img/crow-big-santa-b.webp", "img/crow-big-santa-m.webp", "img/crow-big-santa-p.webp", "img/crow-big-santa-t.webp", "img/crow-big-santa-w.webp", "img/crow-big-t.webp", "img/crow-big-w.webp", "img/crow-sit-b.webp", "img/crow-sit-m.webp", "img/crow-sit-p.webp", "img/crow-sit-santa-b.webp", "img/crow-sit-santa-m.webp", "img/crow-sit-santa-p.webp", "img/crow-sit-santa-t.webp", "img/crow-sit-santa-w.webp", "img/crow-sit-santa.webp", "img/crow-sit-t.webp", "img/crow-sit-w.webp", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png", "privacy.html", "radio/radio.js", "fonts/PTSerif-400-cyrillic.woff2", "fonts/PTSerif-400-latin-ext.woff2", "fonts/PTSerif-400-latin.woff2", "fonts/PTSerif-700-cyrillic.woff2", "fonts/PTSerif-700-latin-ext.woff2", "fonts/PTSerif-700-latin.woff2", "fonts/ShantellSans-600-cyrillic.woff2", "fonts/ShantellSans-600-latin-ext.woff2", "fonts/ShantellSans-600-latin.woff2", "fonts/UnifrakturMaguntia-0.woff2", "fonts/fonts.css"];
const PHOTOS = ["issues/2026-W51/photos/s01.jpg", "issues/2026-W51/photos/s02.jpg", "issues/2026-W51/photos/s03.jpg", "issues/2026-W51/photos/s04.jpg", "issues/2026-W51/photos/s05.jpg", "issues/2026-W51/photos/s06.jpg", "issues/2026-W51/photos/s07.jpg", "issues/2026-W51/photos/s08.jpg", "issues/2026-W51/photos/art-game.jpg", "issues/2026-W51/photos/art-book.jpg", "issues/2026-W51/photos/art-app.jpg", "issues/2026-W51/photos/f01.jpg", "issues/2026-W51/photos/f02.jpg", "issues/2026-W51/photos/f03.jpg", "issues/2026-W51/photos/f04.jpg", "issues/2026-W52/photos/s01.jpg", "issues/2026-W52/photos/s02.jpg", "issues/2026-W52/photos/s03.jpg", "issues/2026-W52/photos/s04.jpg", "issues/2026-W52/photos/s05.jpg", "issues/2026-W52/photos/s06.jpg", "issues/2026-W52/photos/s07.jpg", "issues/2026-W52/photos/s08.jpg", "issues/2026-W52/photos/art-movie.jpg", "issues/2026-W52/photos/art-album.jpg", "issues/2026-W52/photos/art-book.jpg", "issues/2026-W52/photos/f01.jpg", "issues/2026-W52/photos/f02.jpg", "issues/2026-W52/photos/f03.jpg", "issues/2026-W52/photos/f04.jpg"]; // photos of the two newest issues; older ones are saved when opened
self.addEventListener('install', e => {
  // audit 2026-12-04: the app files are required; photos are a bonus, so one missing photo can't stop an update
  // audit 2026-12-04: ask the network itself (cache:'reload'), never the browser's own HTTP cache, so a new build is never made of old copies of its files
  const fresh = u => new Request(u, { cache: 'reload' });
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(u => fetch(fresh(u)).then(r => { if (!r.ok) throw new Error(u + ' ' + r.status); return c.put(u, r); }))).then(() => Promise.all((PHOTOS || []).map(u => c.add(u).catch(() => {}))))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== 'caw-prefs').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  // Caw Radio songs stream straight from the network: iOS needs real Range responses, and mp3s are too big to cache
  if (u.origin === location.origin && u.pathname.includes('/radio/') && u.pathname.endsWith('.mp3')) return;
  // the version question is never cached: the browser asks the network directly (audit 2026-12-04)
  if (u.origin === location.origin && u.pathname.endsWith('/version.json')) return;
  if (u.origin === location.origin && u.pathname.endsWith('/radio/tracks.json')) { e.respondWith(fetch(e.request).catch(() => caches.match(e.request))); return; }
  // Auto-update (2026-12-04): everything of ours is network-first and revalidated, so a new build can never be hidden behind an old cached copy; the cache is only the offline fallback.
  if (u.origin === location.origin) {
    // audit 2026-12-04: a link like /?fbclid=... must still open offline (the cache is keyed by exact URL, so for pages we ignore the query),
    // and on a bad connection ("lie-fi") a page waits at most 5 seconds for the network before the saved copy is used
    const nav = e.request.mode === 'navigate';
    const saved = () => caches.match(e.request, { ignoreSearch: nav }).then(m => m || (nav && /(\/|\.html)$/.test(u.pathname) ? caches.match('./') : undefined));
    const net = fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(nav ? new Request(u.origin + u.pathname) : e.request, c)); return r; } return saved().then(m => m || r); });
    const slow = nav ? new Promise(ok => setTimeout(() => saved().then(ok), 5000)).then(m => m || net) : null;
    e.respondWith((slow ? Promise.race([net.catch(() => saved()), slow]) : net).catch(() => saved()).then(r => r || Response.error()));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
    if (res.ok && (u.origin === location.origin || u.hostname.endsWith('gstatic.com') || u.hostname.endsWith('googleapis.com'))) {
      const c = res.clone(); caches.open(CACHE).then(x => x.put(e.request, c));
    }
    return res;
  })));
});

// Push (2026-12-04): the server sends an empty push on release day; we show the note in the reader's language.
const PUSH_TEXT = {
  en: ['A new issue of The Caw is out!', 'Fresh stories are waiting for you. Come and read!'],
  ru: ['Вышел новый выпуск The Caw!', 'Свежие истории уже ждут. Заходи почитать!'],
  sr: ['Stigao je novi broj The Caw!', 'Nove priče te već čekaju. Svrati da čitaš!']
};
self.addEventListener('push', e => {
  e.waitUntil((async () => {
    let lang = 'en';
    try { const r = await (await caches.open('caw-prefs')).match('./__lang'); if (r) lang = (await r.text()).trim(); } catch (x) {}
    const [title, body] = PUSH_TEXT[lang] || PUSH_TEXT.en;
    try { if (self.navigator && self.navigator.setAppBadge) await self.navigator.setAppBadge(1); } catch (x) {}
    await self.registration.showNotification(title, { body, icon: 'icon-192.png', badge: 'icon-192.png', tag: 'caw-issue', renotify: true, data: { url: './' } });
  })());
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of all) { if ('focus' in c) return c.focus(); }
    return self.clients.openWindow('./');
  })());
});
