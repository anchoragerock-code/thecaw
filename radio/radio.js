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
          callH: 'Do you make music?', call: 'Send it to us and it could play on our radio! If you’re a musician with instrumental pieces, we’d love to hear your music. Write to', more: 'How it works', air: 'On air' },
    ru: { title: 'Caw Radio', sub: 'Спокойная музыка без слов: классика, джаз и лёгкие биты. Включай и читай дальше!',
          on: 'Включить', off: 'Выключить', skip: 'Следующая мелодия', prev: 'Предыдущая мелодия', now: 'Сейчас играет', ready: 'Включай, когда захочешь',
          music: 'Музыка', from: 'Откуда это', official: 'Официальная страница', load: 'Настраиваемся…',
          err: 'Эта мелодия не загрузилась, включаем следующую!', net: 'Радио нужен интернет. Включи его снова, когда интернет появится.', pill: 'Радио', stop: 'Стоп', cont: 'Продолжить', paused: 'Остановились здесь',
          callH: 'Сочиняешь музыку?', call: 'Присылай её нам, и она может зазвучать на нашем радио! Если вы музыкант и у вас есть инструментальные композиции, мы ждём вашу музыку. Пишите на', more: 'Как это устроено', air: 'В эфире' },
    sr: { title: 'Caw Radio', sub: 'Mirna muzika bez reči: klasika, džez i opušteni ritmovi. Uključi je i čitaj dalje!',
          on: 'Uključi', off: 'Isključi', skip: 'Sledeća melodija', prev: 'Prethodna melodija', now: 'Sada svira', ready: 'Spremno kad god poželiš',
          music: 'Muzika', from: 'Odakle je', official: 'Zvanična stranica', load: 'Podešavamo…',
          err: 'Ova melodija se nije učitala, evo sledeće!', net: 'Radiju treba internet. Uključi ga ponovo kad internet proradi.', pill: 'Radio', stop: 'Stop', cont: 'Nastavi', paused: 'Stali smo ovde',
          callH: 'Praviš muziku?', call: 'Pošalji nam je i možda će zasvirati na našem radiju! Ako ste muzičar i imate instrumentalne kompozicije, rado ćemo čuti vašu muziku. Pišite na', more: 'Kako to funkcioniše', air: 'U etru' }
  };
  const CSS = `
.cr{padding:16px;max-width:720px;margin:0 auto}
.cr h2{font-family:'Pangolin','PT Serif',serif;font-size:30px;margin:4px 0 4px}
.cr .crsub{color:var(--muted);margin:0 0 14px;font-size:15px}
.cr .rwrap{position:relative;padding-top:112px;margin-top:10px}
.cr .rcrow{position:absolute;left:50%;margin-left:-64px;top:6px;width:128px;height:128px;transform-origin:50% 90%;z-index:2;pointer-events:none}
.cr .rcrow svg{width:100%;height:100%;display:block;overflow:visible}
.cr .rcrow.on{animation:rsway 2.6s ease-in-out infinite}
@keyframes rsway{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(1.6deg)}}
.cr .crnow{position:relative;z-index:3;border:3px solid var(--ink);border-radius:34px 34px 26px 26px;padding:12px 16px 16px;display:grid;gap:10px;
 background:linear-gradient(180deg,rgba(255,236,190,.34),rgba(255,236,190,0) 34%),repeating-linear-gradient(92deg,rgba(80,40,12,.10) 0 2px,transparent 2px 8px,rgba(255,226,170,.10) 8px 10px,transparent 10px 17px),linear-gradient(#CE8F52,#B47439);
 box-shadow:inset 0 -6px 10px rgba(70,35,10,.28),inset 0 3px 0 rgba(255,236,190,.35)}
.cr .rscrew{position:absolute;width:9px;height:9px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#F4EBD6,#A99E86 70%,#6F6652);box-shadow:0 1px 1px rgba(40,20,5,.5)}
.cr .rscrew::after{content:'';position:absolute;left:1.5px;right:1.5px;top:4px;height:1.2px;background:#4a4130;transform:rotate(-35deg)}
.cr .rtop{display:flex;justify-content:space-between;align-items:center;padding:0 8px;height:20px}
.cr .rplate{font:400 17px/1 'UnifrakturMaguntia',serif;color:#3A2210;text-shadow:0 1px 0 rgba(255,226,170,.6);letter-spacing:.03em}
.cr .rair{display:flex;align-items:center;gap:6px;font-weight:800;font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#4a2a10}
.cr .rlamp{width:12px;height:12px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#a8672a,#5e3210);box-shadow:inset 0 0 0 1.5px rgba(40,20,5,.55),0 1px 0 rgba(255,226,170,.4)}
.cr .crnow.on .rlamp{background:radial-gradient(circle at 35% 30%,#FFF1A8,#FFB300 60%,#E07B00);box-shadow:inset 0 0 0 1.5px rgba(120,60,0,.5),0 0 10px 3px rgba(255,179,0,.75)}
.cr .rmain{display:grid;grid-template-columns:1.25fr 1fr;gap:14px;align-items:stretch}
.cr .rgrille{min-height:150px;border-radius:22px;background:repeating-linear-gradient(45deg,rgba(90,52,20,.55) 0 1.4px,transparent 1.4px 5px),repeating-linear-gradient(-45deg,rgba(90,52,20,.55) 0 1.4px,transparent 1.4px 5px),#DDBC7C;
 box-shadow:inset 0 5px 10px rgba(50,25,5,.55),inset 0 -2px 4px rgba(50,25,5,.25),0 1px 0 rgba(255,232,180,.55)}
.cr .rright{display:grid;min-width:0}
.cr .rbezel{padding:5px;border-radius:20px;background:linear-gradient(145deg,#EDE3C8,#9C9278 55%,#D8CDB0);box-shadow:0 2px 4px rgba(50,25,5,.4)}
.cr .rbezel{display:grid}.cr .rdial{height:100%;box-sizing:border-box;border-radius:15px;padding:8px 8px 9px;text-align:center;display:grid;align-content:center;gap:3px;background:linear-gradient(#5A3A1C,#3A2410);color:#A18B63;box-shadow:inset 0 3px 8px rgba(0,0,0,.6);transition:background .6s,color .6s}
.cr .crnow.on .rdial{background:radial-gradient(ellipse at 50% 35%,#FFF0B0,#FFD560 70%,#F2B53A);color:var(--ink)}
.cr .rdial small{font-weight:800;text-transform:uppercase;letter-spacing:.06em;font-size:9px}
.cr .rnums{display:flex;justify-content:space-between;font:700 8px/1 'Pangolin','PT Serif',serif;padding:0 3px}
.cr .rscale{position:relative;height:12px;margin:0 3px 2px;background:repeating-linear-gradient(90deg,currentColor 0 1.4px,transparent 1.4px 8px) 0 100%/100% 6px no-repeat,repeating-linear-gradient(90deg,currentColor 0 1.4px,transparent 1.4px 32px) 0 100%/100% 10px no-repeat}
.cr .rscale b{position:absolute;top:-3px;left:calc(var(--n,.3) * 100%);width:3px;height:17px;margin-left:-1.5px;border-radius:2px;background:#D6261B;box-shadow:0 0 5px rgba(214,38,27,.7);transition:left .8s ease}
.cr .crt{font-family:'Pangolin','PT Serif',serif;font-size:15px;line-height:1.15;overflow-wrap:anywhere;color:inherit}
.cr .cra{font-weight:700;font-size:12px}
.cr .crwave{display:flex;gap:3px;justify-content:center;height:10px;align-items:flex-end}
.cr .crwave i{width:4px;border-radius:2px;background:currentColor;height:3px}
.cr .crwave.on i{animation:crw 1s ease-in-out infinite}
.cr .crwave i:nth-child(2){animation-delay:.2s}.cr .crwave i:nth-child(3){animation-delay:.4s}.cr .crwave i:nth-child(4){animation-delay:.6s}.cr .crwave i:nth-child(5){animation-delay:.8s}
@keyframes crw{0%,100%{height:3px}50%{height:10px}}
.cr .rkeys{display:grid;grid-template-columns:1fr 2.1fr 1fr;gap:8px;padding:7px;border-radius:22px;background:#4A2D16;box-shadow:inset 0 3px 7px rgba(0,0,0,.6),0 1px 0 rgba(255,232,180,.45)}
.cr .rkeys button{height:46px;border:0;border-radius:15px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;font:800 16px/1 'Pangolin','PT Serif',serif;color:#3A2210;white-space:nowrap;
 background:linear-gradient(#F7E8BC,#DDC283);box-shadow:0 4px 0 #8C6733,0 6px 7px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,255,255,.35);transition:transform .08s,box-shadow .08s}
.cr .rkeys button svg{width:20px;height:20px;fill:currentColor;flex:none}
.cr .rkeys .crbig{background:linear-gradient(#FFD84A,#F2AE00)}
.cr .crnow.on .rkeys .crbig{transform:translateY(3px);box-shadow:0 1px 0 #8C6733,inset 0 2px 5px rgba(120,60,0,.35)}
.cr .rkeys button:active{transform:translateY(3px);box-shadow:0 1px 0 #8C6733}
.cr .rkeys button:disabled{opacity:.5;cursor:default;transform:none;box-shadow:0 2px 0 #8C6733}
.cr .rkeys button:focus-visible{outline:3px solid #FFE9A8;outline-offset:2px}
.cr .rfeet{display:flex;justify-content:space-between;padding:0 11%;margin-top:-1px;position:relative;z-index:1}
.cr .rfeet i{width:46px;height:13px;border:3px solid var(--ink);border-top:0;border-radius:0 0 14px 14px;background:#7A4A22}
.cr .crinfo{margin-top:12px;text-align:center}
.cr .crmsg{font-size:13px;font-weight:700;min-height:1em}
.cr .crcred{font-size:13px;line-height:1.5}
.cr .crcred a{color:var(--ink);font-weight:700}
.cr .crcall{margin-top:18px;padding:14px 16px;border:2px dashed var(--ink);border-radius:16px;font-size:14px;line-height:1.4}.cr .crcall p{margin:6px 0}.cr .crcall a{color:var(--ink);font-weight:700}.cr .crmore{font-size:13px}
#crpill{position:fixed;right:12px;bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:50;display:flex;align-items:center;gap:8px;border:2px solid var(--ink);background:var(--sun);color:var(--ink);border-radius:999px;padding:6px 6px 6px 12px;font:700 13px/1 'Pangolin','PT Serif',serif}
#crpill[hidden]{display:none}
#crpill button{border:0;border-radius:999px;background:var(--ink);color:var(--paper);font:inherit;font-weight:800;padding:8px 12px;display:flex;align-items:center;gap:6px;cursor:pointer}
#crpill svg{width:12px;height:12px;fill:currentColor}
body.crp .screen{padding-bottom:64px}
/* radio redrawn by hand in Recraft: the picture is the body, live parts sit in its windows */
.cr .rwrap{padding-top:92px}
.cr .rcrow{width:150px;height:auto;margin-left:-75px;top:-2px}.cr .rcrow img{width:100%;height:auto;display:block}
.cr .crnow{position:static;border:0;border-radius:0;padding:0;background:none;box-shadow:none;display:block}
.cr .rscrew,.cr .rtop,.cr .rgrille,.cr .rfeet,.cr .rnums,.cr .rscale{display:none}
.cr .rmain{position:relative;display:block;aspect-ratio:800/474;background:url(img/radio.webp) center/100% 100% no-repeat}
.cr .rright{position:absolute;left:56.5%;top:21%;width:29%;height:21%}
.cr .rbezel{padding:0;background:none;box-shadow:none;height:100%}
.cr .rdial{background:none!important;color:var(--ink)!important;box-shadow:none;padding:2px 4px;border-radius:8px;gap:1px;align-content:center}
.cr .crnow.on .rdial{background:rgba(255,203,71,.5)!important}
.cr .rdial small,.cr .cra{display:none}.cr .crt{font-size:26px;line-height:1;text-align:center;transform:rotate(-6deg)}.cr .crsong{font-family:'Shantell Sans','PT Serif',serif;font-size:17px;line-height:1.25;margin:0 0 6px;text-align:center;transform:rotate(-.8deg);overflow-wrap:anywhere}.cr .crsong:empty{display:none}.cr .crsong small{display:block;font-size:13px;opacity:.75}
.cr .rkeys{margin-top:10px;background:none;box-shadow:none;padding:0}
.cr .rkeys button{background:var(--cream);border:3px solid var(--ink);box-shadow:none;border-radius:999px;color:var(--ink)}
.cr .rkeys .crbig{background:var(--sun)}
.cr .crnow.on .rkeys .crbig{box-shadow:none;transform:none}
.cr .rkeys button:active{transform:translateY(2px);box-shadow:none}

/* equalizer and player keys are pen drawings (Recraft), the window of the radio holds the bars, nothing is a CSS shape */
.cr .crt{display:none}
.cr .crnow.on .rdial,.cr .rdial{background:none!important}
.cr .rdial{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:5% 7% 4%}
.cr .crwave{position:relative;display:block;width:100%;height:100%}
.cr .crwave img{position:absolute;left:50%;bottom:0;height:100%;width:auto;max-width:100%;object-fit:contain;transform:translateX(-50%);transform-origin:50% 100%}
.cr .crwave img{filter:drop-shadow(0 0 .7px var(--ink)) drop-shadow(0 0 .7px var(--ink))}.cr .crwave .eqb{opacity:0}.cr .crwave .eqa{opacity:1}
.cr .crwave.on .eqa{animation:eqa .9s steps(1,end) infinite}.cr .crwave.on .eqb{animation:eqb .9s steps(1,end) infinite}
@keyframes eqa{0%{opacity:1;transform:translateX(-50%) scaleY(1)}33%{opacity:0}66%{opacity:1;transform:translateX(-50%) scaleY(.78)}}
@keyframes eqb{0%{opacity:0}33%{opacity:1;transform:translateX(-50%) scaleY(.92)}66%{opacity:0}}
.cr .rkeys{gap:10px;align-items:center}
.cr .rkeys button{height:62px;border:5px solid transparent;border-radius:0;box-shadow:none;background-size:100% 100%;background-repeat:no-repeat;background-origin:border-box;background-clip:border-box;color:var(--ink);font:400 18px/1 'Pangolin','PT Serif',serif}
.cr .rkeys .crprev{background-color:var(--cream);background-image:url(img/ui/pc3-o.webp);-webkit-mask:url(img/ui/pc3-m.webp) center/100% 100% no-repeat;mask:url(img/ui/pc3-m.webp) center/100% 100% no-repeat}
.cr .rkeys .crnext{background-color:var(--cream);background-image:url(img/ui/pc3-o.webp);-webkit-mask:url(img/ui/pc3-m.webp) center/100% 100% no-repeat;mask:url(img/ui/pc3-m.webp) center/100% 100% no-repeat}
.cr .rkeys .crbig{background-color:var(--sun);background-image:url(img/ui/pc3-o.webp);background-size:100% 100%;background-repeat:no-repeat;background-origin:border-box;background-clip:border-box;-webkit-mask:url(img/ui/pc3-m.webp) center/100% 100% no-repeat;mask:url(img/ui/pc3-m.webp) center/100% 100% no-repeat}
.cr .crnow.on .rkeys .crbig{background-color:var(--butter)}
.cr .rkeys button .ri{width:auto;height:24px;flex:none;display:block;pointer-events:none}
.cr .rkeys button:disabled{opacity:.7}

@media (prefers-reduced-motion:reduce){.cr .crwave.on .eqa,.cr .crwave.on .eqb{animation:none}.cr .rcrow.on{animation:none}.cr .rscale b{transition:none}.cr .rkeys button{transition:none}}
`;
  const ICON = {
    play: '<img class="ri" src="img/ui/rp-play.webp" alt="" draggable="false">',
    stop: '<img class="ri" src="img/ui/rp-stop.webp" alt="" draggable="false">',
    next: '<img class="ri" src="img/ui/rp-next.webp" alt="" draggable="false">',
    prev: '<img class="ri" src="img/ui/rp-prev.webp" alt="" draggable="false">'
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
  let audioBase = '', triedLocal = '';
  async function load() {
    if (tracks) return;
    /* audit 2026-12-04: a missing, broken or empty list must not crash the radio; it just says it can't play now and tries again next time */
    const r = await fetch('radio/tracks.json', { cache: 'no-cache' });
    if (!r.ok) throw new Error('tracks.json ' + r.status);
    const j = await r.json();
    const list = Array.isArray(j && j.tracks) ? j.tracks.filter(x => x && x.id && x.file) : [];
    if (!list.length) throw new Error('tracks.json is empty');
    tracks = list;
    audioBase = typeof j.audio_base === 'string' && /^https:\/\/[^/]+\/.*\/$/.test(j.audio_base) ? j.audio_base : '';  /* songs live in the separate thecaw-radio site so this repo stays small; if it is not reachable the copy on our own site is tried */
    /* If the phone unloaded the app while the radio played, come back to the same song and spot:
       browsers won't start sound by themselves, so we offer a "Continue" button instead. */
    const sv = saved(), i = sv ? tracks.findIndex(t => t.id === sv.id) : -1;
    if (i >= 0) { curI = i; hist = [i]; hpos = 0; slot = sv.slot || 1; resumeAt = sv.t || 0; resumable = !!sv.on; recent = [tracks[i].artist]; }
    else pick();
  }
  const KEY = 'caw-radio-1';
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
    audio = new Audio(); audio.preload = 'none';
    audio.addEventListener('ended', () => next());
    /* audit 2026-12-04: a broken song skips to the next one, but Stop cancels the skip, and after 3 failures in a row
       (no internet) the radio stops instead of trying forever; the Play button starts it again */
    audio.addEventListener('error', () => {
      if (!audio.src || userStop) return;
      const tr = cur();
      if (audioBase && tr && triedLocal !== tr.id && audio.src.indexOf(audioBase) === 0) {  /* remote song failed: try the copy on our own site once */
        triedLocal = tr.id; const at = audio.currentTime; audio.src = tr.file;
        if (at > 0) audio.addEventListener('loadedmetadata', () => { try { audio.currentTime = at; } catch (e) {} }, { once: true });
        audio.play().catch(() => {}); return;
      }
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
    triedLocal = '';
    a.src = audioBase ? audioBase + tr.file.split('/').pop() : tr.file;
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
    try { await load(); } catch (e) { msg(t('net')); return; }
    ensureAudio();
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
      pill.hidden = false; place(); return;
    }
    pill.innerHTML = `<span>♪ ${t('pill')}</span><button aria-label="${t('off')}">${ICON.stop}${t('stop')}</button>`;
    pill.hidden = !playing() || onRadio;
    place();
  }
  /* Sit just above the real bottom menu (its height differs per device); hide on full-screen views (quiz, Crow check, lock) where there is no menu. */
  function place() {
    if (!pill) return;
    const nav = document.querySelector('.nav'), ph = document.querySelector('.phone');
    const navOn = !!(nav && nav.offsetParent !== null);
    if (!pill.hidden && !navOn) pill.hidden = true;
    document.body.classList.toggle('crp', !pill.hidden);
    if (pill.hidden) return;
    const r = nav.getBoundingClientRect(), pr = ph ? ph.getBoundingClientRect() : null;
    pill.style.bottom = Math.max(8, Math.round(innerHeight - r.top + 10)) + 'px';
    if (pr && pr.width) pill.style.right = Math.max(8, Math.round(innerWidth - pr.right + 12)) + 'px';
  }
  addEventListener('resize', place); addEventListener('orientationchange', () => setTimeout(place, 200));
  if (window.visualViewport) visualViewport.addEventListener('resize', place);
  function paint() {
    paintPill();
    if (!root || !root.isConnected || !root.querySelector('.crnow') || !tracks) return;
    const on = playing(), started = !!(audio && audio.src && (on || audio.currentTime > 0));
    root.querySelector('.crlab').textContent = started ? t('now') : t('ready');
    root.querySelector('.crt').textContent = '♪';
    root.querySelector('.crsong').innerHTML = started ? esc(cur().title) + '<small>' + esc(cur().artist) + '</small>' : '';
    root.querySelector('.cra').textContent = started ? cur().artist : '';
    root.querySelector('.crwave').classList.toggle('on', on);
    const rc = root.querySelector('.rcrow'); if (rc) rc.classList.toggle('on', on);
    const cab = root.querySelector('.crnow'); if (cab) cab.classList.toggle('on', on);
    const nd = root.querySelector('.rdial'); if (nd && tracks.length > 1) nd.style.setProperty('--n', (0.06 + 0.88 * curI / (tracks.length - 1)).toFixed(3));
    const b = root.querySelector('.crbig'); b.innerHTML = (on ? ICON.stop : ICON.play) + (on ? t('off') : resumable ? t('cont') : t('on'));
    if (resumable && !on) { root.querySelector('.crlab').textContent = t('paused'); root.querySelector('.crsong').innerHTML = esc(cur().title) + '<small>' + esc(cur().artist) + '</small>'; }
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
    try { if (true) { crowSvg = '<img src="img/crow-sit.webp" alt="">'; } } catch (e) { crowSvg = ''; }
    el.innerHTML = `<div class="cr">${window.PEN&&PEN.title?PEN.title('radiot',t('title')):`<h2>${t('title')}</h2>`}<p class="crsub">${t('sub')}</p>
      <div class="rwrap">
        <div class="rcrow">${crowSvg}</div>
        <div class="crnow">
          <i class="rscrew" style="left:10px;top:10px"></i><i class="rscrew" style="right:10px;top:10px"></i><i class="rscrew" style="left:10px;bottom:10px"></i><i class="rscrew" style="right:10px;bottom:10px"></i>
          <div class="rtop"><span class="rplate">The Caw</span><span class="rair"><i class="rlamp"></i>${t('air')}</span></div>
          <div class="rmain"><div class="rgrille" aria-hidden="true"></div>
            <div class="rright"><div class="rbezel"><div class="rdial"><small class="crlab">${t('ready')}</small>
              <div class="rnums" aria-hidden="true"><span>88</span><span>92</span><span>96</span><span>100</span><span>104</span><span>108</span></div><div class="rscale" aria-hidden="true"><b></b></div>
              <div><div class="crt">♪</div><div class="cra"></div></div><div class="crwave" aria-hidden="true"><img class="eqa" src="img/ui/eq-1.webp" alt="" draggable="false"><img class="eqb" src="img/ui/eq-2.webp" alt="" draggable="false"></div></div></div>
            </div></div>
          <div class="rkeys"><button class="crprev" aria-label="${t('prev')}">${ICON.prev}</button><button class="crbig">${ICON.play}${t('on')}</button><button class="crnext" aria-label="${t('skip')}">${ICON.next}</button></div>
        </div>
        <div class="rfeet" aria-hidden="true"><i></i><i></i></div>
      </div>
      <div class="crinfo"><div class="crsong" aria-live="off"></div><div class="crmsg" aria-live="polite"></div><div class="crcred"></div></div>
      <div class="crcall">${window.PEN&&PEN.title?PEN.title('music',t('callH'),'b'):`<b>${t('callH')}</b>`}<p>${t('call')} <a href="mailto:hello@thecaw.app">hello@thecaw.app</a></p><a class="crmore" href="musicians.html" target="_blank" rel="noopener">${t('more')}</a></div></div>`;
    el.querySelector('.crbig').onclick = () => playing() ? stop() : start();
    el.querySelector('.crnext').onclick = () => { if (tracks) next(); };
    el.querySelector('.crprev').onclick = prev;
    try { await load(); } catch (e) { msg(t('net')); }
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
