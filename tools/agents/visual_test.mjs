// Screenshots for the Visual tester agent (agent process, step 6).
//   node tools/agents/visual_test.mjs [outDir]      (run from the repo root; needs playwright + chromium)
// Takes every main screen on a phone (390x844) and a tablet (820x1180) in English, Russian and Serbian,
// plus the newest issue's review.html. Also runs two automatic checks per shot: no sideways scrolling
// (horizontal overflow) and no script errors. Writes PNGs and report.json to outDir (default /tmp/caw-visual).
// The tester agent then LOOKS at the PNGs (see tools/agents/visual-tester.md). This script fixes nothing.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const out = path.resolve(process.argv[2] || '/tmp/caw-visual');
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
const VIEWS = { phone: { width: 390, height: 844 }, tablet: { width: 820, height: 1180 } };
const LANGS = ['en', 'ru', 'sr'];
const seed = JSON.stringify({ read: {}, quiz: {}, seen: [], own: ['classic'], paid: { classic: 0 }, hi: 0, eq: {}, bonus: 120, early: false, t: Date.now() });
const browser = await chromium.launch();
const report = [];
// never let the radio or the network reach outside: audio is answered with nothing
const block = ctx => ctx.route(/thecaw-radio|youtube|googleapis|workers\.dev/, r => r.abort());

for (const [vname, vp] of Object.entries(VIEWS)) {
  for (const lang of LANGS) {
    // touch + mobile emulation, like a real phone or tablet: without it a wide window shows the desktop "phone in a frame" layout
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
    await block(ctx);
    const page = await ctx.newPage(); const errs = [];
    page.on('pageerror', e => errs.push(String(e)));
    await page.addInitScript(s => { if (!localStorage.getItem('__seeded')) { localStorage.setItem('caw-app-1', s); localStorage.setItem('__seeded', '1'); localStorage.setItem('caw-welcome-seen', '1'); } }, seed);
    await page.goto(BASE + '?lang=' + lang, { waitUntil: 'load' }); await page.waitForTimeout(1500);
    // the "Caw-caw!" welcome screen covers the app on every launch: shoot it, then press "Let's go!"
    if (await page.$('#welcome .wgo')) {
      const wf = `${vname}-${lang}-welcome.png`;
      await page.screenshot({ path: path.join(out, wf) });
      report.push({ file: wf, view: vname, lang, screen: 'welcome', horizontal_overflow_px: Math.max(0, await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)), script_errors: errs.length });
      await page.evaluate(() => document.querySelector('#welcome .wgo').click()); await page.waitForTimeout(800);
    }
    const tabs = await page.$$('.nav button');
    const shots = [['feed', null]];
    for (let i = 0; i < tabs.length; i++) shots.push(['tab' + (i + 1), i]);
    for (const [name, idx] of shots) {
      if (idx !== null) { const t = (await page.$$('.nav button'))[idx]; if (!t) continue; await t.click(); await page.waitForTimeout(700); }
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      const file = `${vname}-${lang}-${name}.png`;
      await page.screenshot({ path: path.join(out, file), fullPage: false });
      report.push({ file, view: vname, lang, screen: name, horizontal_overflow_px: Math.max(0, overflow), script_errors: errs.length });
    }
    await ctx.close();
  }
}
// the newest issue's review page (what Narek reads before approving)
const weeks = fs.readdirSync('issues').filter(w => fs.existsSync(path.join('issues', w, 'review.html'))).sort();
if (weeks.length) {
  const w = weeks[weeks.length - 1];
  for (const [vname, vp] of Object.entries(VIEWS)) {
    const ctx = await browser.newContext({ viewport: vp }); const page = await ctx.newPage();
    await page.goto(BASE + `issues/${w}/review.html`, { waitUntil: 'load' }); await page.waitForTimeout(800);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    const file = `${vname}-review-${w}.png`;
    await page.screenshot({ path: path.join(out, file) });
    report.push({ file, view: vname, lang: 'en', screen: 'review ' + w, horizontal_overflow_px: Math.max(0, overflow), script_errors: 0 });
    await ctx.close();
  }
}
await browser.close(); server.close();
fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify(report, null, 1));
const bad = report.filter(r => r.horizontal_overflow_px > 0 || r.script_errors > 0);
console.log(`${report.length} screenshots in ${out}; automatic problems: ${bad.length}`);
for (const b of bad) console.log('  ' + b.file + ': overflow ' + b.horizontal_overflow_px + 'px, script errors ' + b.script_errors);
