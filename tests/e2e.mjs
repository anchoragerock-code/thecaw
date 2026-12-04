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
const browser = await chromium.launch();
let bad = 0;
const check = (c, m) => { if (c) console.log('ok   ' + m); else { bad++; console.error('FAIL ' + m); } };
const seed = (extra = {}) => JSON.stringify(Object.assign({ read: {}, quiz: {}, seen: [], own: ['classic'], paid: { classic: 0 }, hi: 0, eq: {}, bonus: 777, early: false, t: Date.now() }, extra));
async function open(ctx, init) {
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

  // 4. radio: empty tracks.json must not break the app
  { const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.route('**/radio/tracks.json', r => r.fulfill({ contentType: 'application/json', body: '{"tracks":[]}' }));
    const p = await open(ctx); check(p.errs.length === 0, 'empty tracks.json: no script errors ' + p.errs.join('|')); await ctx.close(); }
} finally { await browser.close(); server.close(); }
process.exit(bad ? 1 : 0);
