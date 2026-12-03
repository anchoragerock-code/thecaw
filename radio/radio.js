/* Caw Radio: a tiny no-server radio. Plays mp3 files listed in radio/tracks.json
   from our own site, so nothing about the child ever leaves the device.
   Usage: CawRadio.render(containerElement, lang)  // lang: 'en' | 'ru' | 'sr' */
(function () {
  const T = {
    en: { title: 'Caw Radio', sub: 'Happy tunes from real independent musicians, free for everyone to share.',
          play: 'Play', pause: 'Pause', next: 'Next song', prev: 'Previous song', now: 'Now playing',
          music: 'Music', from: 'Where it comes from', official: 'Official page', list: 'On the playlist',
          load: 'Tuning in…', err: 'This song didn’t load. Let’s try the next one!',
          musicians: 'Are you a grown-up musician? Send us your song', grown: 'For grown-ups' },
    ru: { title: 'Caw Radio', sub: 'Весёлые мелодии от настоящих независимых музыкантов, которыми можно делиться свободно.',
          play: 'Играть', pause: 'Пауза', next: 'Следующая', prev: 'Предыдущая', now: 'Сейчас играет',
          music: 'Музыка', from: 'Откуда это', official: 'Официальная страница', list: 'В плейлисте',
          load: 'Настраиваемся…', err: 'Эта песня не загрузилась, давай включим следующую!',
          musicians: 'Вы взрослый музыкант? Пришлите нам свою песню', grown: 'Для взрослых' },
    sr: { title: 'Caw Radio', sub: 'Vesele melodije pravih nezavisnih muzičara, slobodne za deljenje.',
          play: 'Pusti', pause: 'Pauza', next: 'Sledeća', prev: 'Prethodna', now: 'Sada svira',
          music: 'Muzika', from: 'Odakle je', official: 'Zvanična stranica', list: 'Na listi',
          load: 'Podešavamo…', err: 'Ova pesma se nije učitala, hajde da pustimo sledeću!',
          musicians: 'Da li ste odrasli muzičar? Pošaljite nam pesmu', grown: 'Za odrasle' }
  };
  const CSS = `
.cr{padding:16px;max-width:720px;margin:0 auto}
.cr h2{font-family:'Playfair Display',Georgia,serif;font-size:30px;margin:4px 0 4px}
.cr .crsub{color:var(--muted);margin:0 0 14px;font-size:15px}
.cr .crnow{border:2px solid var(--ink);border-radius:18px;background:var(--sun);padding:16px;display:grid;gap:10px}
.cr .crnow small{font-weight:800;text-transform:uppercase;letter-spacing:.06em;font-size:11px}
.cr .crt{font-family:'Playfair Display',Georgia,serif;font-size:24px;line-height:1.15}
.cr .cra{font-weight:700}
.cr .crbar{height:8px;border:2px solid var(--ink);border-radius:8px;background:var(--paper);overflow:hidden}
.cr .crbar i{display:block;height:100%;width:0;background:var(--ink)}
.cr .crbtns{display:flex;gap:12px;justify-content:center;align-items:center}
.cr .crbtns button{border:2px solid var(--ink);background:var(--paper);color:var(--ink);border-radius:999px;width:52px;height:52px;display:grid;place-items:center;cursor:pointer}
.cr .crbtns .crp{width:72px;height:72px;background:var(--ink);color:var(--paper)}
.cr .crbtns svg{width:24px;height:24px;fill:currentColor}.cr .crbtns .crp svg{width:32px;height:32px}
.cr .crcred{font-size:13px;line-height:1.5}
.cr .crcred a{color:var(--ink);font-weight:700}
.cr .crmsg{font-size:13px;font-weight:700;min-height:1em}
.cr h3{font-family:'Playfair Display',Georgia,serif;font-size:20px;margin:20px 0 8px}
.cr ol{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.cr li button{width:100%;text-align:left;border:2px solid var(--ink);border-radius:14px;background:var(--card);color:var(--ink);padding:10px 12px;font:inherit;cursor:pointer;display:flex;justify-content:space-between;gap:8px}
.cr li button[aria-current="true"]{background:var(--sun);font-weight:800}
.cr li small{color:var(--muted);white-space:nowrap}
.cr .crfoot{margin-top:18px;font-size:13px}.cr .crfoot a{color:var(--ink);font-weight:700}
`;
  const ICON = {
    play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
    pause: '<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>',
    next: '<svg viewBox="0 0 24 24"><path d="M6 6l9 6-9 6zM16 6h2v12h-2z"/></svg>',
    prev: '<svg viewBox="0 0 24 24"><path d="M18 6l-9 6 9 6zM6 6h2v12H6z"/></svg>'
  };
  let tracks = null, order = [], pos = 0, audio = null, root = null, lang = 'en';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const t = k => (T[lang] || T.en)[k];

  function shuffle(n) { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  async function load() {
    if (tracks) return;
    const r = await fetch('radio/tracks.json', { cache: 'no-cache' });
    tracks = (await r.json()).tracks;
    order = shuffle(tracks.length);
  }
  function cur() { return tracks[order[pos]]; }
  function ensureAudio() {
    if (audio) return audio;
    audio = new Audio(); audio.preload = 'none';
    audio.addEventListener('ended', () => go(1, true));
    audio.addEventListener('error', () => { msg(t('err')); setTimeout(() => go(1, true), 1500); });
    audio.addEventListener('timeupdate', bar);
    audio.addEventListener('play', paint); audio.addEventListener('pause', paint);
    audio.addEventListener('playing', () => msg(''));
    if ('mediaSession' in navigator) {
      const ms = navigator.mediaSession;
      ms.setActionHandler('play', () => audio.play());
      ms.setActionHandler('pause', () => audio.pause());
      ms.setActionHandler('nexttrack', () => go(1, true));
      ms.setActionHandler('previoustrack', () => go(-1, true));
    }
    return audio;
  }
  function setSrc() {
    const a = ensureAudio(), tr = cur();
    a.src = tr.file;
    if ('mediaSession' in navigator && window.MediaMetadata) {
      navigator.mediaSession.metadata = new MediaMetadata({ title: tr.title, artist: tr.artist, album: 'Caw Radio',
        artwork: [{ src: 'icon-512.png', sizes: '512x512', type: 'image/png' }] });
    }
  }
  function go(d, autoplay) { pos = (pos + d + order.length) % order.length; setSrc(); paint(); if (autoplay) audio.play().catch(() => {}); }
  function toggle() {
    const a = ensureAudio();
    if (!a.src) setSrc();
    if (a.paused) { msg(t('load')); a.play().then(() => msg('')).catch(() => msg('')); } else a.pause();
  }
  function msg(s) { const m = root && root.querySelector('.crmsg'); if (m) m.textContent = s; }
  function bar() { const i = root && root.querySelector('.crbar i'); if (i && audio && audio.duration) i.style.width = (100 * audio.currentTime / audio.duration) + '%'; }
  function paint() {
    if (!root || !tracks) return;
    const tr = cur(), playing = audio && !audio.paused;
    root.querySelector('.crt').textContent = tr.title;
    root.querySelector('.cra').textContent = tr.artist;
    const p = root.querySelector('.crp'); p.innerHTML = playing ? ICON.pause : ICON.play; p.setAttribute('aria-label', playing ? t('pause') : t('play'));
    root.querySelector('.crcred').innerHTML =
      `${t('music')}: ${esc(tr.artist)}, <a href="${esc(tr.license_url)}" target="_blank" rel="noopener noreferrer">${esc(tr.license)}</a><br>` +
      `<a href="${esc(tr.source)}" target="_blank" rel="noopener noreferrer">${t('from')}</a> · ` +
      `<a href="${esc(tr.official)}" target="_blank" rel="noopener noreferrer">${t('official')}</a>`;
    root.querySelectorAll('li button').forEach((b, i) => b.setAttribute('aria-current', String(order[pos] === i)));
    bar();
  }
  async function render(el, lng) {
    lang = lng || 'en'; root = el;
    if (!document.getElementById('cr-css')) { const s = document.createElement('style'); s.id = 'cr-css'; s.textContent = CSS; document.head.appendChild(s); }
    el.innerHTML = `<div class="cr"><h2>${t('title')}</h2><p class="crsub">${t('sub')}</p>
      <div class="crnow"><small>${t('now')}</small><div><div class="crt">${t('load')}</div><div class="cra"></div></div>
      <div class="crbar"><i></i></div>
      <div class="crbtns"><button class="crprev" aria-label="${t('prev')}">${ICON.prev}</button><button class="crp" aria-label="${t('play')}">${ICON.play}</button><button class="crnext" aria-label="${t('next')}">${ICON.next}</button></div>
      <div class="crmsg" aria-live="polite"></div><div class="crcred"></div></div>
      <h3>${t('list')}</h3><ol></ol>
      <p class="crfoot">${t('grown')}: <a href="musicians.html" target="_blank" rel="noopener">${t('musicians')}</a></p></div>`;
    await load();
    el.querySelector('ol').innerHTML = tracks.map((tr, i) => `<li><button data-i="${i}"><span>${esc(tr.title)}</span><small>${esc(tr.artist)}</small></button></li>`).join('');
    el.querySelector('.crp').onclick = toggle;
    el.querySelector('.crnext').onclick = () => go(1, audio && !audio.paused);
    el.querySelector('.crprev').onclick = () => go(-1, audio && !audio.paused);
    el.querySelectorAll('li button').forEach(b => b.onclick = () => { pos = order.indexOf(+b.dataset.i); setSrc(); paint(); audio.play().catch(() => {}); });
    if (!audio || !audio.src) setSrc();
    paint();
  }
  window.CawRadio = { render, pause: () => audio && audio.pause() };
})();
