/* Caw Radio: one calm, endless stream of instrumental music, like a real radio station.
   No server: it plays mp3 files listed in radio/tracks.json from our own site,
   so nothing about the child ever leaves the device.
   The music keeps playing while the reader moves around the app, and a small
   "Stop" pill shows on every screen while it plays.
   Usage: CawRadio.render(containerElement, lang)  // lang: 'en' | 'ru' | 'sr' */
(function () {
  const T = {
    en: { title: 'Caw Radio', sub: 'Calm music with no words, from classical to jazz and chill beats. Switch it on and keep reading!',
          on: 'Play radio', off: 'Stop radio', skip: 'Next song', prev: 'Previous song', now: 'Now playing', ready: 'Ready when you are',
          music: 'Music', from: 'Where it comes from', official: 'Official page', load: 'Tuning in…',
          err: 'This song didn’t load, so here comes the next one!', net: 'The radio needs the internet. Turn it on again when you’re back online.', pill: 'Radio', stop: 'Stop', cont: 'Continue', paused: 'Paused here',
          musicians: 'Are you a grown-up musician? Send us your music', grown: 'For grown-ups', vol: 'Volume' },
    ru: { title: 'Caw Radio', sub: 'Спокойная музыка без слов: классика, джаз и лёгкие биты. Включай и читай дальше!',
          on: 'Включить', off: 'Выключить', skip: 'Следующая мелодия', prev: 'Предыдущая мелодия', now: 'Сейчас играет', ready: 'Включай, когда захочешь',
          music: 'Музыка', from: 'Откуда это', official: 'Официальная страница', load: 'Настраиваемся…',
          err: 'Эта мелодия не загрузилась, включаем следующую!', net: 'Радио нужен интернет. Включи его снова, когда интернет появится.', pill: 'Радио', stop: 'Стоп', cont: 'Продолжить', paused: 'Остановились здесь',
          musicians: 'Вы взрослый музыкант? Пришлите нам свою музыку', grown: 'Для взрослых', vol: 'Громкость' },
    sr: { title: 'Caw Radio', sub: 'Mirna muzika bez reči: klasika, džez i opušteni ritmovi. Uključi je i čitaj dalje!',
          on: 'Uključi', off: 'Isključi', skip: 'Sledeća melodija', prev: 'Prethodna melodija', now: 'Sada svira', ready: 'Spremno kad god poželiš',
          music: 'Muzika', from: 'Odakle je', official: 'Zvanična stranica', load: 'Podešavamo…',
          err: 'Ova melodija se nije učitala, evo sledeće!', net: 'Radiju treba internet. Uključi ga ponovo kad internet proradi.', pill: 'Radio', stop: 'Stop', cont: 'Nastavi', paused: 'Stali smo ovde',
          musicians: 'Da li ste odrasli muzičar? Pošaljite nam muziku', grown: 'Za odrasle', vol: 'Jačina zvuka' }
  };
  const CSS = `
.cr{padding:16px;max-width:720px;margin:0 auto}
.cr h2{font-family:'Playfair Display',Georgia,serif;font-size:30px;margin:4px 0 4px}
.cr .crsub{color:var(--muted);margin:0 0 14px;font-size:15px}
.cr .rwrap{position:relative;padding-top:112px;margin-top:22px}
.cr .rcrow{position:absolute;left:9%;top:5px;width:132px;height:132px;transform-origin:50% 88%;z-index:2;pointer-events:none}
.cr .rcrow svg{width:100%;height:100%;display:block;overflow:visible}
.cr .rcrow.on{animation:rsway 2.6s ease-in-out infinite}
@keyframes rsway{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(1.6deg)}}
.cr .rant{position:absolute;right:7%;top:-26px;width:96px;height:150px;z-index:1;pointer-events:none;overflow:visible}
.cr .crnow{position:relative;z-index:3;border:3px solid var(--ink);border-radius:30px;padding:14px 14px 16px;display:grid;gap:12px;
 background:repeating-linear-gradient(94deg,rgba(90,48,16,.10) 0 2px,transparent 2px 9px,rgba(255,226,170,.10) 9px 11px,transparent 11px 19px),linear-gradient(#D49456,#B97A3F)}
.cr .rplate{justify-self:center;margin-top:-4px;font:400 15px/1 'UnifrakturMaguntia',serif;color:#FFE8B0;letter-spacing:.04em;background:var(--ink);border-radius:999px;padding:5px 16px 6px}
.cr .rdial{position:relative;border:3px solid var(--ink);border-radius:20px;background:linear-gradient(#FFEFB8,#FFD968);padding:12px 12px 10px;text-align:center;display:grid;gap:4px;min-height:112px;align-content:center;box-shadow:inset 0 0 0 4px rgba(255,255,255,0)}
.cr .rdial small{font-weight:800;text-transform:uppercase;letter-spacing:.06em;font-size:11px}
.cr .rscale{position:relative;height:14px;margin:2px 4px 4px;background:repeating-linear-gradient(90deg,var(--ink) 0 2px,transparent 2px 12px) 0 100%/100% 8px no-repeat,repeating-linear-gradient(90deg,var(--ink) 0 2px,transparent 2px 60px) 0 100%/100% 14px no-repeat}
.cr .rscale b{position:absolute;top:-4px;left:calc(var(--n,.3) * 100%);width:6px;height:22px;margin-left:-3px;border-radius:3px;background:#D6261B;border:1.5px solid var(--ink);transition:left .8s ease}
.cr .crt{font-family:'Playfair Display',Georgia,serif;font-size:20px;line-height:1.15;overflow-wrap:anywhere}
.cr .cra{font-weight:700;font-size:14px}
.cr .crwave{display:flex;gap:4px;justify-content:center;height:14px;align-items:flex-end}
.cr .crwave i{width:5px;border-radius:3px;background:var(--ink);height:5px}
.cr .crwave.on i{animation:crw 1s ease-in-out infinite}
.cr .crwave i:nth-child(2){animation-delay:.2s}.cr .crwave i:nth-child(3){animation-delay:.4s}.cr .crwave i:nth-child(4){animation-delay:.6s}.cr .crwave i:nth-child(5){animation-delay:.8s}
@keyframes crw{0%,100%{height:5px}50%{height:14px}}
.cr .rmid{display:flex;gap:12px;align-items:stretch}
.cr .rgrille{flex:1;min-height:92px;border:3px solid var(--ink);border-radius:22px;background:radial-gradient(circle,#6B3F1B 1.5px,transparent 1.8px) 0 0/9px 9px,radial-gradient(circle,#6B3F1B 1.5px,transparent 1.8px) 4.5px 4.5px/9px 9px,#E9CD95}
.cr .rknobcol{display:grid;justify-items:center;align-content:center;gap:6px;width:84px;flex:none}
.cr .rknobcol span{font-weight:800;font-size:11px;text-transform:uppercase;letter-spacing:.05em;color:#FFE8B0;text-align:center;line-height:1.1}
.cr .crknob{width:64px;height:64px;border-radius:50%;border:3px solid var(--ink);cursor:grab;touch-action:none;position:relative;
 background:radial-gradient(circle at 50% 50%,#FFE9A8 0 38%,transparent 39%),repeating-conic-gradient(#3A2A1A 0 12deg,#6E5237 12deg 24deg);transform:rotate(var(--r,60deg))}
.cr .crknob::after{content:'';position:absolute;left:50%;top:7px;width:6px;height:18px;margin-left:-3px;border-radius:3px;background:var(--ink)}
.cr .crknob:focus-visible{outline:3px solid #fff;outline-offset:2px}
.cr .rctl{display:flex;align-items:center;justify-content:center;gap:12px}
.cr .crbig{border:3px solid var(--ink);background:var(--ink);color:var(--paper);border-radius:999px;padding:13px 18px;font:inherit;font-weight:800;font-size:17px;display:flex;align-items:center;gap:10px;cursor:pointer;white-space:nowrap}
.cr .crbig svg{width:22px;height:22px;fill:currentColor}
.cr .crside{width:52px;height:52px;flex:none;border:3px solid var(--ink);border-radius:50%;background:#FFE9A8;color:var(--ink);display:grid;place-items:center;cursor:pointer}
.cr .crside svg{width:22px;height:22px;fill:currentColor}
.cr .crside:disabled{opacity:.45;cursor:default}
.cr .rfeet{display:flex;justify-content:space-between;padding:0 12%;margin-top:-2px;position:relative;z-index:1}
.cr .rfeet i{width:44px;height:14px;border:3px solid var(--ink);border-top:0;border-radius:0 0 12px 12px;background:#8A5426}
.cr .crinfo{margin-top:12px;text-align:center}
.cr .crmsg{font-size:13px;font-weight:700;min-height:1em}
.cr .crcred{font-size:13px;line-height:1.5}
.cr .crcred a{color:var(--ink);font-weight:700}
.cr .crfoot{margin-top:18px;font-size:13px}.cr .crfoot a{color:var(--ink);font-weight:700}
#crpill{position:fixed;right:12px;bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:50;display:flex;align-items:center;gap:8px;border:2px solid var(--ink);background:var(--sun);color:var(--ink);border-radius:999px;padding:6px 6px 6px 12px;font:700 13px/1 'Libre Franklin',Arial,sans-serif}
#crpill[hidden]{display:none}
#crpill button{border:0;border-radius:999px;background:var(--ink);color:var(--paper);font:inherit;font-weight:800;padding:8px 12px;display:flex;align-items:center;gap:6px;cursor:pointer}
#crpill svg{width:12px;height:12px;fill:currentColor}
@media (prefers-reduced-motion:reduce){.cr .crwave.on i{animation:none;height:10px}.cr .rcrow.on{animation:none}.cr .rscale b{transition:none}}
`;
  const ICON = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
    stop: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h12v12H6z"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 6l9 6-9 6zM15 6h3v12h-3z"/></svg>',
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 6l-9 6 9 6zM6 6h3v12H6z"/></svg>'
  };
  /* Full shuffle without repeats. Tracks marked "feature" (DaVinci's Carousel) get every 5th slot,
     and the rest fill the other four, each pool reshuffling only when it runs out. */
  let tracks = null, curI = -1, slot = 0, recent = [], hist = [], hpos = -1, resumeAt = 0, resumable = false, userStop = false, pools = { f: [], r: [] }, audio = null, root = null, lang = (window.CAW_I18N && T[window.CAW_I18N.LANG]) ? window.CAW_I18N.LANG : 'en', pill = null;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const t = k => (T[lang] || T.en)[k];
  const playing = () => !!(audio && !audio.paused);
  let errT = 0, errN = 0;

  function css() { if (!document.getElementById('cr-css')) { const s = document.createElement('style'); s.id = 'cr-css'; s.textContent = CSS; document.head.appendChild(s); } }
  const rnd = n => { try { const u = new Uint32Array(1); crypto.getRandomValues(u); return u[0] % n; } catch (e) { return Math.floor(Math.random() * n); } };
  function shuffle(n) { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  async function load() {
    if (tracks) return;
    const r = await fetch('radio/tracks.json', { cache: 'no-cache' });
    tracks = (await r.json()).tracks;
    /* If the phone unloaded the app while the radio played, come back to the same song and spot:
       browsers won't start sound by themselves, so we offer a "Continue" button instead. */
    const sv = saved(), i = sv ? tracks.findIndex(t => t.id === sv.id) : -1;
    if (i >= 0) { curI = i; hist = [i]; hpos = 0; slot = sv.slot || 1; resumeAt = sv.t || 0; resumable = !!sv.on; recent = [tracks[i].artist]; }
    else pick();
  }
  const KEY = 'caw-radio-1', VKEY = 'caw-radio-vol';
  let vol = 0.8; try { const v = parseFloat(localStorage.getItem(VKEY)); if (v >= 0 && v <= 1) vol = v; } catch (e) {}
  function setVol(v) {
    vol = Math.max(0, Math.min(1, v)); if (audio) audio.volume = vol;
    try { localStorage.setItem(VKEY, String(vol)); } catch (e) {}
    const k = root && root.querySelector('.crknob'); if (k) { k.style.setProperty('--r', (-135 + vol * 270) + 'deg'); k.setAttribute('aria-valuenow', Math.round(vol * 100)); }
  }
  function saved() { try { const v = JSON.parse(localStorage.getItem(KEY) || 'null'); return v && Date.now() - v.at < 12 * 3600e3 ? v : null; } catch (e) { return null; } }
  function save() {
    if (!tracks || curI < 0) return;
    try { localStorage.setItem(KEY, JSON.stringify({ id: tracks[curI].id, t: audio ? Math.floor(audio.currentTime) : resumeAt, on: playing() || resumable, slot, at: Date.now() })); } catch (e) {}
  }
  setInterval(() => { if (playing()) save(); }, 5000);
  window.addEventListener('pagehide', save);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') save();
    else if (resumable && audio && audio.paused && !userStop) audio.play().catch(paint);
  });
  function pick() {
    const want = (slot % 5 === 4) ? 'f' : 'r';
    const has = k => tracks.some(t => !!t.feature === (k === 'f'));
    const k = has(want) ? want : (want === 'f' ? 'r' : 'f');
    if (!pools[k].length) {
      const ids = tracks.map((t, i) => i).filter(i => !!tracks[i].feature === (k === 'f'));
      pools[k] = shuffle(ids.length).map(j => ids[j]);
      if (pools[k].length > 1 && pools[k][0] === curI) pools[k].push(pools[k].shift());
    }
    /* hard shuffle: never the same artist twice in a row, and the same artist at most twice in any five songs */
    const prev = curI >= 0 ? tracks[curI].artist : null;
    let j = pools[k].findIndex(i => tracks[i].artist !== prev && recent.filter(a => a === tracks[i].artist).length < 2);
    if (j < 0) j = pools[k].findIndex(i => tracks[i].artist !== prev);
    if (j < 0) j = 0;
    curI = pools[k].splice(j, 1)[0]; slot++;
    hist.push(curI); if (hist.length > 100) hist.shift(); hpos = hist.length - 1; resumeAt = 0;
    recent.push(tracks[curI].artist); if (recent.length > 4) recent.shift();
  }
  const cur = () => tracks[curI];
  function ensureAudio() {
    if (audio) return audio;
    audio = new Audio(); audio.preload = 'none'; audio.volume = vol;
    audio.addEventListener('ended', () => next());
    /* audit 2026-12-04: a broken song skips to the next one, but Stop cancels the skip, and after 3 failures in a row
       (no internet) the radio stops instead of trying forever; the Play button starts it again */
    audio.addEventListener('error', () => {
      if (!audio.src || userStop) return;
      clearTimeout(errT);
      if (++errN >= 3) { errN = 0; userStop = true; resumable = false; audio.pause(); save(); paint(); msg(t('net')); return; }
      msg(t('err')); errT = setTimeout(() => { errT = 0; if (!userStop) next(); }, 1500);
    });
    audio.addEventListener('play', () => { userStop = false; resumable = false; paint(); });
    /* A pause nobody asked for (a call, Siri, iOS suspending the app) keeps the radio "on":
       the Continue button shows, and it tries to carry on when the app comes back. */
    audio.addEventListener('pause', () => { if (!userStop && !audio.ended && audio.src) { resumable = true; save(); } paint(); });
    audio.addEventListener('playing', () => { errN = 0; msg(''); });
    if ('mediaSession' in navigator) {
      const ms = navigator.mediaSession;
      ms.setActionHandler('play', () => audio.play());
      ms.setActionHandler('pause', () => { userStop = true; audio.pause(); });
      ms.setActionHandler('stop', stop);
      ms.setActionHandler('nexttrack', next);
      ms.setActionHandler('previoustrack', prev);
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
  /* Next walks forward through songs already heard after going back, then picks new ones;
     Previous walks back through what played, so the shuffle rules stay intact. */
  function next() {
    if (hpos < hist.length - 1) curI = hist[++hpos]; else pick();
    userStop = false; setSrc(); paint(); audio.play().catch(() => { resumable = true; paint(); });
  }
  function prev() {
    if (audio && audio.currentTime > 5) { audio.currentTime = 0; audio.play().catch(() => {}); return; }
    if (hpos <= 0) return;
    curI = hist[--hpos];
    setSrc(); paint(); audio.play().catch(() => {});
  }
  async function start() {
    await load(); ensureAudio();
    if (!audio.src || audio.error) { setSrc(); if (resumeAt > 0) { const at = resumeAt; audio.addEventListener('loadedmetadata', () => { try { audio.currentTime = at; } catch (e) {} }, { once: true }); } }
    resumeAt = 0; resumable = false;
    msg(t('load')); audio.play().then(() => msg('')).catch(() => msg(''));
  }
  function stop() { clearTimeout(errT); errT = 0; userStop = true; resumable = false; if (audio) audio.pause(); save(); }
  function msg(s) { const m = root && root.querySelector('.crmsg'); if (m) m.textContent = s; }
  function paintPill() {
    css();
    if (!pill) {
      pill = document.createElement('div'); pill.id = 'crpill'; pill.hidden = true; pill.setAttribute('role', 'region');
      document.body.appendChild(pill);
      pill.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.classList.contains('go')) start(); else stop(); });
    }
    pill.setAttribute('aria-label', t('title'));
    const onRadio = !!(root && root.isConnected && root.offsetParent !== null);
    if (!playing() && resumable && tracks && !onRadio) {
      pill.innerHTML = `<span>♪ ${t('pill')}</span><button class="go" aria-label="${t('cont')}">${ICON.play}${t('cont')}</button>`;
      pill.hidden = false; return;
    }
    pill.innerHTML = `<span>♪ ${t('pill')}</span><button aria-label="${t('off')}">${ICON.stop}${t('stop')}</button>`;
    pill.hidden = !playing() || onRadio;
  }
  function paint() {
    paintPill();
    if (!root || !root.isConnected || !root.querySelector('.crnow') || !tracks) return;
    const on = playing(), started = !!(audio && audio.src && (on || audio.currentTime > 0));
    root.querySelector('.crlab').textContent = started ? t('now') : t('ready');
    root.querySelector('.crt').textContent = started ? cur().title : '♪';
    root.querySelector('.cra').textContent = started ? cur().artist : '';
    root.querySelector('.crwave').classList.toggle('on', on);
    const rc = root.querySelector('.rcrow'); if (rc) rc.classList.toggle('on', on);
    const nd = root.querySelector('.rdial'); if (nd && tracks.length > 1) nd.style.setProperty('--n', (0.06 + 0.88 * curI / (tracks.length - 1)).toFixed(3));
    const b = root.querySelector('.crbig'); b.innerHTML = (on ? ICON.stop : ICON.play) + (on ? t('off') : resumable ? t('cont') : t('on'));
    if (resumable && !on) { root.querySelector('.crlab').textContent = t('paused'); root.querySelector('.crt').textContent = cur().title; root.querySelector('.cra').textContent = cur().artist; }
    root.querySelector('.crprev').disabled = !started || (hpos <= 0 && !(audio && audio.currentTime > 5));
    root.querySelector('.crnext').disabled = !started;
    const tr = cur();
    root.querySelector('.crcred').innerHTML = !started ? '' :
      `${t('music')}: ${esc(tr.artist)}${tr.license ? ', ' + (tr.license_url ? `<a href="${esc(tr.license_url)}" target="_blank" rel="noopener noreferrer">${esc(tr.license)}</a>` : esc(tr.license)) : ''}<br>` +
      [tr.source ? `<a href="${esc(tr.source)}" target="_blank" rel="noopener noreferrer">${t('from')}</a>` : '',
       tr.official ? `<a href="${esc(tr.official)}" target="_blank" rel="noopener noreferrer">${t('official')}</a>` : ''].filter(Boolean).join(' · ');
  }
  async function render(el, lng) {
    lang = lng || 'en'; root = el; css();
    let crowSvg = '';
    try { if (typeof window.crow === 'function') { crowSvg = window.crow(132, null, false, true); crowSvg = crowSvg.replace(/<ellipse cx="58" cy="120"[\s\S]*?<path d="M3\.4 5\.8 H25"[^>]*\/><\/g>/, ''); } } catch (e) { crowSvg = ''; }
    el.innerHTML = `<div class="cr"><h2>${t('title')}</h2><p class="crsub">${t('sub')}</p>
      <div class="rwrap">
        <svg class="rant" viewBox="0 0 96 150" aria-hidden="true"><g fill="none" stroke="#14132B" stroke-linecap="round"><path d="M10 150L36 96" stroke-width="9"/><path d="M34 100L58 50" stroke-width="7"/><path d="M56 54L76 14" stroke-width="5"/></g><g fill="none" stroke="#E9D9B0" stroke-linecap="round"><path d="M10 150L36 96" stroke-width="4"/><path d="M34 100L58 50" stroke-width="3"/><path d="M56 54L76 14" stroke-width="2"/></g><circle cx="77" cy="12" r="6" fill="#FFC400" stroke="#14132B" stroke-width="3"/></svg>
        <div class="rcrow">${crowSvg}</div>
        <div class="crnow">
          <div class="rplate">The Caw</div>
          <div class="rdial"><small class="crlab">${t('ready')}</small><div class="rscale" aria-hidden="true"><b></b></div>
            <div><div class="crt">♪</div><div class="cra"></div></div><div class="crwave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div></div>
          <div class="rmid"><div class="rgrille" aria-hidden="true"></div>
            <div class="rknobcol"><div class="crknob" role="slider" tabindex="0" aria-label="${t('vol')}" aria-valuemin="0" aria-valuemax="100"></div><span>${t('vol')}</span></div></div>
          <div class="rctl"><button class="crside crprev" aria-label="${t('prev')}">${ICON.prev}</button><button class="crbig">${ICON.play}${t('on')}</button><button class="crside crnext" aria-label="${t('skip')}">${ICON.next}</button></div>
        </div>
        <div class="rfeet" aria-hidden="true"><i></i><i></i></div>
      </div>
      <div class="crinfo"><div class="crmsg" aria-live="polite"></div><div class="crcred"></div></div>
      <p class="crfoot">${t('grown')}: <a href="musicians.html" target="_blank" rel="noopener">${t('musicians')}</a></p></div>`;
    const kn = el.querySelector('.crknob'); setVol(vol);
    kn.addEventListener('keydown', e => { const d = { ArrowUp: .1, ArrowRight: .1, ArrowDown: -.1, ArrowLeft: -.1, PageUp: .2, PageDown: -.2 }[e.key]; if (d) { e.preventDefault(); setVol(vol + d); } else if (e.key === 'Home') { e.preventDefault(); setVol(0); } else if (e.key === 'End') { e.preventDefault(); setVol(1); } });
    kn.addEventListener('pointerdown', e => { e.preventDefault(); kn.setPointerCapture(e.pointerId); const y0 = e.clientY, x0 = e.clientX, v0 = vol;
      const mv = m => setVol(v0 + ((y0 - m.clientY) + (m.clientX - x0)) / 140);
      const up = () => { kn.removeEventListener('pointermove', mv); kn.removeEventListener('pointerup', up); kn.removeEventListener('pointercancel', up); };
      kn.addEventListener('pointermove', mv); kn.addEventListener('pointerup', up); kn.addEventListener('pointercancel', up); });
    kn.addEventListener('wheel', e => { e.preventDefault(); setVol(vol + (e.deltaY < 0 ? .05 : -.05)); }, { passive: false });
    el.querySelector('.crbig').onclick = () => playing() ? stop() : start();
    el.querySelector('.crnext').onclick = () => { if (tracks) next(); };
    el.querySelector('.crprev').onclick = prev;
    await load();
    paint();
  }
  document.addEventListener('click', () => setTimeout(() => { if (pill) paintPill(); }, 50), true);
  /* After a language switch the page reloads: pick the music straight back up.
     If the browser blocks sound without a tap (iOS), resume on the first touch or key press. */
  let sw = 0; try { sw = +localStorage.getItem('caw-lang-switch') || 0; localStorage.removeItem('caw-lang-switch'); } catch (e) {}
  if (saved() && saved().on) load().then(() => {
    paint();
    if (Date.now() - sw > 15000) return;
    start().then(() => setTimeout(() => {
      if (playing()) return;
      resumable = true; const at = audio ? audio.currentTime : 0; paint();
      const go = e => { if (e.target && e.target.closest && e.target.closest('#crpill,.crbig')) return; document.removeEventListener('pointerdown', go, true); document.removeEventListener('keydown', go, true); if (!playing()) { if (audio && at) audio.currentTime = at; audio.play().then(() => { resumable = false; paint(); }).catch(() => {}); } };
      document.addEventListener('pointerdown', go, true); document.addEventListener('keydown', go, true);
    }, 600));
  }).catch(() => {});
  window.CawRadio = { playing, render, stop, setLang: l => { lang = l || 'en'; paint(); } };
})();
