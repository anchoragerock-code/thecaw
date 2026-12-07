// Browser checks (Playwright): node tests/e2e.mjs   (needs `playwright` + chromium)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((q, r) => {
  const p = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  const f = path.join(process.cwd(), p.endsWith('/') ? p + 'index.html' : p);
  if (!f.startsWith(process.cwd()) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end('no'); }
  r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});
await new Promise(ok => server.listen(0, ok));
const BASE = 'http://localhost:' + server.address().port + '/';
// the radio songs are served from the thecaw-radio site (see radio/tracks.json audio_base): answer those requests with a silent test mp3, never touch the network
const SILENCE = fs.readFileSync('tests/fixtures/silence.mp3');
const radioStub = ctx => ctx.route('https://anchoragerock-code.github.io/thecaw-radio/**', r => r.fulfill({ status: 200, headers: { 'content-type': 'audio/mpeg', 'accept-ranges': 'bytes', 'access-control-allow-origin': '*' }, body: SILENCE }));
const browser = await chromium.launch();
let bad = 0;
const check = (c, m) => { if (c) console.log('ok   ' + m); else { bad++; console.error('FAIL ' + m); } };
const seed = (extra = {}) => JSON.stringify(Object.assign({ read: {}, quiz: {}, seen: [], own: ['classic'], paid: { classic: 0 }, hi: 0, eq: {}, bonus: 777, early: false, t: Date.now() }, extra));
async function open(ctx, init) {
  await radioStub(ctx);
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', e => errs.push(String(e)));
  if (init) await page.addInitScript(init);
  await page.goto(BASE, { waitUntil: 'load' }); await page.waitForTimeout(1200);
  page.errs = errs; return page;
}
const ls = (page, k) => page.evaluate(k => localStorage.getItem(k), k);

try {
  // 1. app starts without script errors
  { const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } }); const p = await open(ctx);
    check(p.errs.length === 0, 'starts without script errors ' + p.errs.join('|')); await ctx.close(); }

  const seedOnce = j => `if(!localStorage.getItem('__seeded')){localStorage.setItem('caw-app-1',${JSON.stringify(j)});localStorage.setItem('__seeded','1')}`;
  // 2. saved progress survives a reload
  { const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const p = await open(ctx, seedOnce(seed())); await p.reload(); await p.waitForTimeout(1200);
    const v = JSON.parse(await ls(p, 'caw-app-1')); check(v && v.bonus === 777, 'progress (bonus 777) kept after reload'); await ctx.close(); }

  // 3. IndexedDB backup restores progress when localStorage is wiped
  { const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const p = await open(ctx, seedOnce(seed({ bonus: 4242 }))); await p.waitForTimeout(1500);
    await p.evaluate(() => dispatchEvent(new Event('pagehide'))); await p.waitForTimeout(800); await p.close();
    const w = await ctx.newPage(); await w.goto(BASE + 'privacy.html'); await w.evaluate(() => localStorage.clear()); await w.close();
    const p2 = await ctx.newPage(); await p2.goto(BASE, { waitUntil: 'load' }); await p2.waitForTimeout(2500);
    const v = JSON.parse(await ls(p2, 'caw-app-1') || 'null'); check(v && v.bonus === 4242, 'IndexedDB backup restores progress, got ' + (v && v.bonus)); await ctx.close(); }

  // 4. radio: empty / broken / missing tracks.json must not throw, and Play says why
  for (const [name, fulfil] of [['empty', r => r.fulfill({ contentType: 'application/json', body: '{"tracks":[]}' })], ['broken', r => r.fulfill({ contentType: 'application/json', body: '{nope' })], ['missing', r => r.fulfill({ status: 404, body: 'no' })]]) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.route('**/radio/tracks.json', fulfil);
    const p = await open(ctx, seedOnce(seed()));
    await p.evaluate(() => { const b = [...document.querySelectorAll('.nav button,.nav [data-tab]')].find(x => /radio|радио/i.test(x.textContent)); if (b) b.click(); });
    await p.waitForTimeout(600);
    await p.evaluate(() => { const b = document.querySelector('.crbig'); if (b) b.click(); }); await p.waitForTimeout(600);
    check(p.errs.length === 0, name + ' tracks.json: no script errors ' + p.errs.join('|'));
    await ctx.close();
  }

  // 5. damaged saved data: wrong shape in localStorage must not blank the app
  { const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const p = await open(ctx, seedOnce('{"read":"oops","own":5,"bonus":"x"}'));
    const shown = await p.evaluate(() => !!document.querySelector('.nav') && document.body.innerText.length > 100);
    check(p.errs.length === 0 && shown, 'damaged localStorage: app still starts ' + p.errs.join('|')); await ctx.close(); }
  // 5b. ... and the IndexedDB copy takes over
  { const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const p = await open(ctx, seedOnce(seed({ bonus: 3131 }))); await p.waitForTimeout(1500);
    await p.evaluate(() => dispatchEvent(new Event('pagehide'))); await p.waitForTimeout(800); await p.close();
    const w = await ctx.newPage(); await w.goto(BASE + 'privacy.html'); await w.evaluate(() => localStorage.setItem('caw-app-1', '{"read":[1],"own":"x"}')); await w.close();
    const p2 = await ctx.newPage(); await p2.goto(BASE, { waitUntil: 'load' }); await p2.waitForTimeout(2500);
    const v = JSON.parse(await ls(p2, 'caw-app-1') || 'null'); check(v && v.bonus === 3131, 'damaged localStorage: IndexedDB copy restored, got ' + (v && v.bonus)); await ctx.close(); }

  // 6. self-heal never deletes the saved offline copy (offline = nothing happens; online = files are replaced, not deleted)
  for (const offline of [true, false]) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const p = await open(ctx);
    await p.evaluate(async () => { const c = await caches.open('caw-test'); await c.put('index.html', new Response('OLD')); });
    if (offline) await ctx.setOffline(true);
    await p.evaluate(() => window.dispatchEvent(new ErrorEvent('error', { message: 'boom' })));
    await p.waitForTimeout(1500);
    const keys = await p.evaluate(async () => (await caches.keys()).includes('caw-test'));
    check(keys, 'self-heal keeps the cache (' + (offline ? 'offline' : 'online') + ')');
    if (!offline) { const t = await p.evaluate(async () => { const r = await (await caches.open('caw-test')).match('index.html'); return r ? (await r.text()).length : 0 }); check(t > 1000, 'self-heal refreshed index.html in the cache'); }
    await ctx.close();
  }
  // 7. two tabs: progress from both is joined, never overwritten
  { const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const A = await open(ctx, seedOnce(seed({ read: { '2026-W50': ['n2'] }, bonus: 100 })));
    const B = await ctx.newPage(); await B.goto(BASE + 'privacy.html');
    await B.evaluate(j => localStorage.setItem('caw-app-1', j), seed({ read: { '2026-W50': ['n1'] }, bonus: 500, own: ['classic', 'cap'], paid: { classic: 0, cap: 15 }, t: Date.now() + 5 }));
    await A.waitForTimeout(500); await A.evaluate(() => dispatchEvent(new Event('pagehide')));
    const v = JSON.parse(await ls(A, 'caw-app-1'));
    const r = (v.read['2026-W50'] || []).slice().sort().join(',');
    check(r === 'n1,n2', 'two tabs: read lists joined, got ' + r);
    check(v.bonus === 500 && v.own.includes('cap') && v.paid.cap === 15, 'two tabs: feathers and bought items kept');
    check(A.errs.length === 0, 'two tabs: no script errors ' + A.errs.join('|')); await ctx.close(); }
  // 8. "Start over" in one tab is not undone by an old tab
  { const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const A = await open(ctx, seedOnce(seed({ read: { '2026-W50': ['n2'] }, bonus: 100 })));
    const B = await ctx.newPage(); await B.goto(BASE + 'privacy.html');
    await B.evaluate(j => localStorage.setItem('caw-app-1', j), seed({ read: {}, bonus: 0, rst: Date.now() + 1000 }));
    await A.waitForTimeout(500); await A.evaluate(() => dispatchEvent(new Event('pagehide')));
    const v = JSON.parse(await ls(A, 'caw-app-1'));
    check(Object.keys(v.read).length === 0 && v.bonus === 0, 'start over wins over an older tab'); await ctx.close(); }
  // 9. auto-update: a page that is older than version.json reloads (twice at most per newer version); a newer version gets new tries; version.json is asked without a time stamp
  { const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    let ver = 'b2', hits = 0, urls = [];
    await ctx.route(u => /\/(index\.html)?$/.test(new URL(u).pathname), async r => { hits++; const res = await r.fetch(); r.fulfill({ response: res, body: (await res.text()).replace(/const CAW_BUILD='[^']*';/, "const CAW_BUILD='b1';") }); });
    await ctx.route('**/version.json*', r => { urls.push(r.request().url()); r.fulfill({ contentType: 'application/json', body: JSON.stringify({ v: ver }) }); });
    const p = await open(ctx, seedOnce(seed()));
    const dismiss = async () => { await p.evaluate(() => { const b = document.querySelector('#welcome .wgo'); if (b) b.click(); }).catch(() => {}); };
    const poke = async () => { await dismiss(); await p.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))).catch(() => {}); await p.waitForTimeout(1800); };
    for (let i = 0; i < 5; i++) await poke();
    check(hits === 3, 'auto-update reloads exactly twice for one newer version, page loads: ' + hits);
    ver = 'b3'; for (let i = 0; i < 3; i++) await poke();
    check(hits >= 4, 'a still newer version is picked up after the limit was used, page loads: ' + hits);
    check(urls.length > 0 && urls.every(u => !u.includes('?')), 'version.json is asked without a time stamp');
    await p.evaluate(() => { const b = [...document.querySelectorAll('.nav button')][2]; b && b.click(); }); await p.waitForTimeout(800);
    const label = await p.evaluate(() => (document.getElementById('cawver') || {}).textContent);
    check(/b1/.test(label || ''), 'About shows the build this page is, got ' + label);
    await ctx.close(); }
  { const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } }); let hits = 0;
    await ctx.route(u => /\/(index\.html)?$/.test(new URL(u).pathname), async r => { hits++; const res = await r.fetch(); r.fulfill({ response: res, body: (await res.text()).replace(/const CAW_BUILD='[^']*';/, "const CAW_BUILD='b1';") }); });
    await ctx.route('**/version.json*', r => r.fulfill({ contentType: 'application/json', body: '{"v":"b1"}' }));
    const p = await open(ctx, seedOnce(seed())); for (let i = 0; i < 3; i++) { await p.evaluate(() => { const b = document.querySelector('#welcome .wgo'); if (b) b.click(); document.dispatchEvent(new Event('visibilitychange')); }); await p.waitForTimeout(1200); }
    check(hits === 1, 'no reload when the page is already the newest build, page loads: ' + hits); await ctx.close(); }
  // 10. language switch: no reload, radio keeps playing, no errors from old timers, the latest backup still reaches IndexedDB
  { const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const p = await open(ctx, seedOnce(seed({ bonus: 321 })));
    await p.evaluate(() => { window.__marker = 1; const b = document.querySelector('#welcome .wgo'); if (b) b.click(); }); await p.waitForTimeout(800);
    await p.evaluate(() => { const b = [...document.querySelectorAll('.nav button')][3]; b && b.click(); }); await p.waitForTimeout(500);
    await p.evaluate(() => document.querySelector('.crbig').click()); await p.waitForTimeout(1500);
    const playing1 = await p.evaluate(() => window.CawRadio.playing());
    await p.evaluate(() => { const b = document.querySelector('[data-lang="ru"]'); b && b.click(); }); await p.waitForTimeout(2500);
    const st2 = await p.evaluate(() => ({ marker: window.__marker, playing: window.CawRadio.playing(), lang: window.CAW_I18N.LANG }));
    check(playing1 && st2.marker === 1 && st2.playing && st2.lang === 'ru', 'language switch: no reload, radio still playing ' + JSON.stringify(st2));
    await p.waitForTimeout(3000);
    check(p.errs.length === 0, 'language switch: no script errors ' + p.errs.join('|'));
    await p.evaluate(() => dispatchEvent(new Event('pagehide'))); await p.waitForTimeout(500); await p.close();
    const w = await ctx.newPage(); await w.goto(BASE + 'privacy.html'); await w.evaluate(() => localStorage.removeItem('caw-app-1')); await w.close();
    const p2 = await ctx.newPage(); await p2.goto(BASE, { waitUntil: 'load' }); await p2.waitForTimeout(2500);
    const v = JSON.parse(await ls(p2, 'caw-app-1') || 'null'); check(v && v.bonus === 321, 'language switch: backup in IndexedDB is intact, got ' + (v && v.bonus));
    await ctx.close(); }
  // 11. push: an "unsubscribe" the server did not get is kept and retried at the next start, then forgotten
  { const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } }); let status = 500, hits = 0;
    await ctx.route('https://thecaw-push.thecaw.workers.dev/**', r => { hits++; r.fulfill({ status, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'Content-Type' }, body: 'x' }); });
    const p = await open(ctx, "if(!localStorage.getItem('__s')){localStorage.setItem('__s','1');localStorage.setItem('caw-push-unsub','https://push.example/abc')}");
    check(hits >= 1 && (await ls(p, 'caw-push-unsub')) === 'https://push.example/abc', 'push: failed unsubscribe is kept for a retry (calls: ' + hits + ')');
    status = 200; await p.reload(); await p.waitForTimeout(1500);
    check((await ls(p, 'caw-push-unsub')) === null, 'push: the retry succeeded and the note is gone'); await ctx.close(); }
  // 12. Content-Security-Policy: nothing the app needs is blocked (en, ru, sr), and a stranger's script or host is
  for (const lang of ['en', 'ru', 'sr']) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } }); const bad2 = [];
    await ctx.route('https://thecaw-push.thecaw.workers.dev/**', r => r.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*' }, body: '{}' }));
    await ctx.route(/youtube/, r => r.fulfill({ status: 200, contentType: 'text/html', body: '<html></html>' }));
    const p = await ctx.newPage();
    p.on('console', m => { if (/Content Security Policy|violates the following/i.test(m.text())) bad2.push(m.text().slice(0, 140)); });
    p.on('pageerror', e => bad2.push(String(e)));
    await p.addInitScript(l => { if (!localStorage.getItem('__s')) { localStorage.setItem('__s', '1'); localStorage.setItem('caw-lang', l); } }, lang);
    await p.goto(BASE, { waitUntil: 'load' }); await p.waitForTimeout(1500);
    await p.evaluate(() => { const b = document.querySelector('#welcome .wgo'); if (b) b.click(); }); await p.waitForTimeout(500);
    for (let i = 0; i < 4; i++) { await p.evaluate(i => { const b = [...document.querySelectorAll('.nav button')][i]; b && b.click(); }, i); await p.waitForTimeout(500); }
    await p.evaluate(() => document.querySelector('.crbig') && document.querySelector('.crbig').click()); await p.waitForTimeout(1200);
    await p.evaluate(() => { const b = document.querySelector('.vid .vbtn, .vid button, .vid'); b && b.click(); }); await p.waitForTimeout(500);
    await p.evaluate(() => { const f = document.createElement('iframe'); f.src = 'https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ'; document.body.appendChild(f); }); await p.waitForTimeout(600);  // what the tap-to-play video does
    check(await p.evaluate(() => CAW_I18N.LANG) === lang, 'CSP ' + lang + ': language applied');
    check(bad2.length === 0, 'CSP ' + lang + ': no violations or errors in the console ' + bad2.join(' | '));
    await ctx.close(); }
  { const ctx = await browser.newContext(); const p = await ctx.newPage(); const viol = [];
    p.on('console', m => { if (/Content Security Policy/i.test(m.text())) viol.push(1); });
    await p.goto(BASE, { waitUntil: 'load' });
    await p.evaluate(() => { const s = document.createElement('script'); s.src = 'https://evil.example/x.js'; document.head.appendChild(s); const i = document.createElement('iframe'); i.src = 'https://evil.example/'; document.body.appendChild(i); fetch('https://evil.example/').catch(() => {}); });
    await p.waitForTimeout(800); check(viol.length >= 3, 'CSP blocks an unknown script, frame and request (' + viol.length + ')'); await ctx.close(); }
} finally { await browser.close(); server.close(); }
process.exit(bad ? 1 : 0);
