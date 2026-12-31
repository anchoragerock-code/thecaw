// Typesetter's walk (agent "typesetter"): opens EVERY issue, in EVERY language, on phone and tablet,
// opens EVERY card in the reader, and records layout problems it can measure.
//   node tools/agents/issue_walk.mjs [outDir] [--issue 2026-W52] [--lang ru] [--shots]
// Finds: sideways scrolling, script errors, text cut off in its box or past the right edge, images that failed to load
// or are stretched, empty cards, text of a card running past the screen. --shots saves a screenshot of each problem screen.
// Writes walk-report.json to outDir. Fixes nothing.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const out = path.resolve(process.argv.find((a, i) => i > 1 && !a.startsWith('--') && process.argv[i - 1] !== '--issue' && process.argv[i - 1] !== '--lang') || '/tmp/caw-walk');
fs.mkdirSync(out, { recursive: true });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((q, r) => {
  const p = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  const f = path.join(process.cwd(), p.endsWith('/') ? p + 'index.html' : p);
  if (!f.startsWith(process.cwd()) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end('no'); }
  r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});
await new Promise(ok => server.listen(0, ok));
const BASE = 'http://localhost:' + server.address().port + '/';
const ids = [...fs.readFileSync('data.js', 'utf8').matchAll(/"issue":"(\d{4}-W\d+)"/g)].map(m => m[1]);
const ISS = [...new Set(ids)].filter(i => !arg('--issue') || i === arg('--issue'));
const LANGS = (arg('--lang') ? [arg('--lang')] : ['en', 'ru', 'sr']);
const VIEWS = { phone: { width: 390, height: 844 }, tablet: { width: 820, height: 1180 } };
const seed = JSON.stringify({ read: {}, quiz: {}, seen: [], own: ['classic'], paid: { classic: 0 }, hi: 0, eq: {}, bonus: 120, early: false, t: Date.now() });
const PROBE = async () => {
  for (const i of document.querySelectorAll('img[loading=lazy]')) i.loading = 'eager';
  await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; setTimeout(r, 1500); })));
  const bad = [], vw = window.innerWidth, root = document.querySelector('#s-read:not([hidden])') || document.querySelector('#s-today') || document.body;
  if (document.documentElement.scrollWidth > vw + 1) bad.push('sideways scroll ' + (document.documentElement.scrollWidth - vw) + 'px');
  for (const img of root.querySelectorAll('img')) {
    const r = img.getBoundingClientRect(); if (!r.width || getComputedStyle(img).display === 'none') continue;
    if (!img.complete || img.naturalWidth === 0) bad.push('image not loaded: ' + (img.getAttribute('src') || '').slice(-50));
    else if (img.naturalWidth && r.height) { const a = (img.naturalWidth / img.naturalHeight) / (r.width / r.height); const fit = getComputedStyle(img).objectFit; if ((a > 1.25 || a < 0.8) && fit !== 'cover' && fit !== 'contain') bad.push('image stretched: ' + (img.getAttribute('src') || '').slice(-50)); }
  }
  for (const el of root.querySelectorAll('*')) {
    const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
    const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none') continue;
    if (!([...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 2))) continue;
    let skip = false;
    for (let p = el; p && p !== document.body; p = p.parentElement) { const o = getComputedStyle(p); if ((o.webkitLineClamp && o.webkitLineClamp !== 'none') || (/(auto|scroll)/.test(o.overflowX) && p.scrollWidth > p.clientWidth + 2)) { skip = true; break; } }
    if (skip) continue;
    const clipX = /(hidden|clip)/.test(cs.overflowX) && el.scrollWidth > el.clientWidth + 2;
    const clipY = /(hidden|clip)/.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 2 && cs.display !== 'inline';
    const outR = r.right > vw + 2 && r.left < vw, outL = r.left < -2 && r.right > 0;
    if (clipX || clipY || outR || outL) bad.push((el.className && typeof el.className === 'string' ? el.tagName.toLowerCase() + '.' + el.className.split(' ')[0] : el.tagName.toLowerCase()) + ' "' + el.textContent.trim().slice(0, 40) + '" ' + (outR ? 'past right edge' : outL ? 'past left edge' : clipY ? 'cut off at bottom' : 'cut off at side'));
    if (bad.length >= 8) break;
  }
  const rd = document.querySelector('#s-read:not([hidden])');
  if (rd && rd.innerText.trim().length < 80) bad.push('card looks empty');
  return bad;
};
const browser = await chromium.launch(); const report = []; let cards = 0;
for (const [vn, vp] of Object.entries(VIEWS)) for (const lang of LANGS) for (const iss of ISS) {
  const ctx = await browser.newContext({ viewport: vp, hasTouch: true, isMobile: true });
  await ctx.route(/thecaw-radio|youtube|googleapis|workers\.dev/, r => r.abort());
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 120)));
  await page.addInitScript(s => { if (!localStorage.getItem('__seeded')) { localStorage.setItem('caw-app-1', s); localStorage.setItem('__seeded', '1'); localStorage.setItem('caw-welcome-seen', '1'); } }, seed);
  await page.goto(BASE + '?lang=' + lang, { waitUntil: 'load' }); await page.waitForTimeout(1200);
  if (await page.$('#welcome .wgo')) { await page.evaluate(() => document.querySelector('#welcome .wgo').click()); await page.waitForTimeout(500); }
  // switch to this issue (the past-issues list at the end of the feed) unless it is already the current one
  await page.evaluate(i => { const c = document.querySelector('[data-issue="' + i + '"]'); if (c) c.click(); }, iss); await page.waitForTimeout(500);
  const keys = await page.evaluate(() => [...document.querySelectorAll('#feed [data-k]')].map(e => e.dataset.k));
  const feedBad = await page.evaluate(PROBE);
  if (feedBad.length || errs.length) report.push({ view: vn, lang, issue: iss, screen: 'feed', problems: feedBad, errors: errs.slice() });
  if (!keys.length) report.push({ view: vn, lang, issue: iss, screen: 'feed', problems: ['no cards found'] });
  for (const k of keys) {
    cards++;
    await page.evaluate(k => { const e = document.querySelector('#feed [data-k="' + k + '"]'); if (e) e.click(); }, k); await page.waitForTimeout(350);
    const bad = await page.evaluate(PROBE);
    if (bad.length) {
      const e = { view: vn, lang, issue: iss, screen: k, problems: bad };
      if (process.argv.includes('--shots')) { e.shot = `${vn}-${lang}-${iss}-${k}.png`; await page.screenshot({ path: path.join(out, e.shot) }); }
      report.push(e);
    }
    await page.evaluate(() => { const b = document.querySelector('#s-read [data-back], #s-read .back, #rback, #s-read .done'); if (b) b.click(); }).catch(() => {});
    await page.waitForTimeout(150);
    if (await page.evaluate(() => !document.querySelector('#s-read').hidden)) { await page.goBack().catch(() => {}); await page.waitForTimeout(250); }
  }
  await ctx.close();
}
await browser.close(); server.close();
fs.writeFileSync(path.join(out, 'walk-report.json'), JSON.stringify(report, null, 1));
console.log(`${ISS.length} issues x ${LANGS.length} langs x 2 views, ${cards} cards opened; screens with problems: ${report.length}`);
const agg = {}; for (const r of report) for (const p of r.problems) { const key = p.replace(/"[^"]*"/, '"..."').replace(/\d+px/, 'Npx'); (agg[key] ||= []).push(`${r.view}/${r.lang}/${r.issue}/${r.screen}`); }
for (const [p, w] of Object.entries(agg)) console.log(`  ${w.length}x ${p}  e.g. ${w.slice(0, 2).join(', ')}`);
for (const r of report) if (r.errors && r.errors.length) console.log('  script errors', r.view, r.lang, r.issue, r.errors[0]);
