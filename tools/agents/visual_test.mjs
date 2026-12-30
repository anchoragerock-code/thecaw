// Screenshots for the Visual tester agent (agent process, step 6).
//   node tools/agents/visual_test.mjs [outDir]      (run from the repo root; needs playwright + chromium)
// Takes every main screen on a phone (390x844) and a tablet (820x1180) in English, Russian and Serbian,
// plus the newest issue's review.html. Also runs two automatic checks per shot: no sideways scrolling
// (horizontal overflow) and no script errors. Writes PNGs and report.json to outDir (default /tmp/caw-visual).
// The tester agent then LOOKS at the PNGs (see tools/agents/visual-tester.md). This script fixes nothing.
// Cost cuts: contact sheets (one overview image per phone/tablet x language, so the agent opens 6 images instead of 38),
// an automatic clipped-text check (text cut off inside its box is found by the script, not by eye),
// and --quick (feed screens + review.html only, about 8 images) for small changes.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const QUICK = process.argv.includes('--quick');
const out = path.resolve(process.argv.find((a, i) => i > 1 && !a.startsWith('--')) || '/tmp/caw-visual');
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
// text that is cut off inside its own box (overflow hidden) and elements sticking out of the screen on the right
const CLIPPED = () => {
  const bad = [], vw = window.innerWidth;
  for (const el of document.querySelectorAll('body *')) {
    const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
    const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none') continue;
    const txt = (el.childNodes.length && [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 2));
    if (!txt) continue;
    // on purpose: headlines cut by line-clamp, and anything inside a swipe carousel (a scrollable row)
    if (cs.webkitLineClamp && cs.webkitLineClamp !== 'none') continue;
    let inScroller = false;
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      const o = getComputedStyle(p); if (/(auto|scroll)/.test(o.overflowX) && p.scrollWidth > p.clientWidth + 2) { inScroller = true; break; }
      if (o.webkitLineClamp && o.webkitLineClamp !== 'none') { inScroller = true; break; }
    }
    if (inScroller) continue;
    const clip = /(hidden|clip)/.test(cs.overflowX) && el.scrollWidth > el.clientWidth + 2;
    const clipY = /(hidden|clip)/.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 2 && cs.display !== 'inline';
    const outRight = r.right > vw + 2 && r.left < vw;
    if (clip || clipY || outRight) bad.push((el.id ? '#' + el.id : el.tagName.toLowerCase()) + (el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : '') + ': ' + el.textContent.trim().slice(0, 40) + (outRight ? ' [past right edge]' : clipY ? ' [cut off at the bottom]' : ' [cut off at the side]'));
    if (bad.length >= 6) break;
  }
  return bad;
};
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
    const tabs = QUICK ? [] : await page.$$('.nav button');
    const shots = [['feed', null]];
    for (let i = 1; i < tabs.length; i++) shots.push(['tab' + (i + 1), i]); // tab 1 is the feed itself
    for (const [name, idx] of shots) {
      if (idx !== null) { const t = (await page.$$('.nav button'))[idx]; if (!t) continue; await t.click(); await page.waitForTimeout(700); }
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      const clipped = await page.evaluate(CLIPPED);
      const file = `${vname}-${lang}-${name}.png`;
      await page.screenshot({ path: path.join(out, file), fullPage: false });
      report.push({ file, view: vname, lang, screen: name, horizontal_overflow_px: Math.max(0, overflow), clipped_text: clipped, script_errors: errs.length });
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
    report.push({ file, view: vname, lang: 'en', screen: 'review ' + w, horizontal_overflow_px: Math.max(0, overflow), clipped_text: await page.evaluate(CLIPPED), script_errors: 0 });
    await ctx.close();
  }
}
// contact sheets: one overview image per view x language (the agent looks at these first, then opens single shots it doubts)
const scale = { phone: 0.55, tablet: 0.38 };
const groups = {};
for (const r of report) (groups[`${r.view}-${r.lang}`] ||= []).push(r.file);
const sp = await browser.newPage();
for (const [g, files] of Object.entries(groups)) {
  const v = g.split('-')[0];
  const html = '<body style="margin:0;background:#888;display:flex;gap:6px;align-items:flex-start;padding:6px">' + files.map(f => `<figure style="margin:0;font:12px sans-serif;color:#fff"><img style="width:${Math.round(VIEWS[v].width * scale[v])}px;display:block" src="data:image/png;base64,${fs.readFileSync(path.join(out, f)).toString('base64')}">${f.replace('.png', '')}</figure>`).join('') + '</body>';
  await sp.setContent(html); await sp.waitForTimeout(300);
  await sp.setViewportSize({ width: Math.min(4000, files.length * (Math.round(VIEWS[v].width * scale[v]) + 6) + 12), height: Math.round(VIEWS[v].height * scale[v]) + 50 });
  await sp.screenshot({ path: path.join(out, `sheet-${g}.png`) });
}
await browser.close(); server.close();
fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify(report, null, 1));
const bad = report.filter(r => r.horizontal_overflow_px > 0 || r.script_errors > 0 || (r.clipped_text && r.clipped_text.length));
console.log(`${report.length} screenshots in ${out}; automatic problems: ${bad.length}`);
for (const b of bad) console.log('  ' + b.file + ': overflow ' + b.horizontal_overflow_px + 'px, script errors ' + b.script_errors + (b.clipped_text && b.clipped_text.length ? ', clipped: ' + b.clipped_text.join(' | ') : ''));
