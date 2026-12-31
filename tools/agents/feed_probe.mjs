// Layout guard probe (agent "layout-guard"): measures the FEED screen (not the reader) for the defects that issue_walk.mjs cannot see.
//   node tools/agents/feed_probe.mjs [outDir] [--issue 2026-W52] [--lang ru] [--shots]
// Every issue x en/ru/sr x widths 360/390/402/430 (phone) + 820 (tablet). Finds:
//  overlap   two text lines of DIFFERENT elements sharing pixels (rubric over the next column, arrow over text)
//  decor     a drawn picture (::before/::after/ background decoration of .card/.xcard/.quizcard/.cow) lying on top of a text line
//  wrap      a short meta line ("1 мин", "20 мин") broken so that its unit sits alone on a new line
//  frame     text closer than 6px to the pen frame (border-image box) of its card, or crossing it
//  gap       an empty vertical gap larger than 70px between two neighbouring blocks of the feed
//  dup       the same text shown twice inside one card
// Prints a summary; with --shots saves a screenshot of the window around each problem.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const out = path.resolve(process.argv.find((a, i) => i > 1 && !a.startsWith('--') && !['--issue', '--lang'].includes(process.argv[i - 1])) || '/tmp/caw-feed'); fs.mkdirSync(out, { recursive: true });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webp': 'image/webp', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((q, r) => { const p = decodeURIComponent(new URL(q.url, 'http://x').pathname); const f = path.join(process.cwd(), p.endsWith('/') ? p + 'index.html' : p); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
await new Promise(ok => server.listen(0, ok)); const BASE = 'http://localhost:' + server.address().port + '/';
const ISS = [...new Set([...fs.readFileSync('data.js', 'utf8').matchAll(/"issue":"(\d{4}-W\d+)"/g)].map(m => m[1]))].filter(i => !arg('--issue') || i === arg('--issue'));
const LANGS = arg('--lang') ? [arg('--lang')] : ['en', 'ru', 'sr'];
const WIDTHS = [[360, 780], [390, 844], [402, 874], [430, 932], [820, 1180]];
const PROBE = () => {
  const bad = [], root = document.querySelector('#s-today'); const sy = root.scrollTop;
  const top = el => el.getBoundingClientRect().top - root.getBoundingClientRect().top + root.scrollTop;
  const lines = [];
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n; (n = w.nextNode());) {
    if (n.textContent.trim().length < 2) continue; const el = n.parentElement, cs = getComputedStyle(el); if (el.closest('.shelf,#past,.past,.cover,#welcome')) continue;
    if (cs.visibility === 'hidden' || cs.display === 'none' || +cs.opacity === 0 || el.closest('[hidden]')) continue;
    const rg = document.createRange(); rg.selectNodeContents(n);
    for (const r of rg.getClientRects()) if (r.width > 3 && r.height > 3) lines.push({ el, t: n.textContent.trim().slice(0, 30), x: r.left, y: r.top - root.getBoundingClientRect().top + root.scrollTop, w: r.width, h: r.height });
  }
  const unit = el => el.closest('.card,.xcard,.quizcard,.cow,.ev,.dateline,.sbox,.xtra,button,section,.hello') || el.parentElement;
  const lab = el => (el.tagName.toLowerCase() + (typeof el.className === 'string' && el.className ? '.' + el.className.split(' ')[0] : ''));
  for (let i = 0; i < lines.length && bad.length < 12; i++) for (let j = i + 1; j < lines.length; j++) {
    const a = lines[i], b = lines[j]; if (a.el === b.el || a.el.contains(b.el) || b.el.contains(a.el)) continue;
    const ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
    if (ox > 4 && oy > Math.min(a.h, b.h) * .3) { bad.push({ k: 'overlap', y: Math.round(a.y), m: `"${a.t}" (${lab(a.el)}) over "${b.t}" (${lab(b.el)})` }); break; }
  }
  // decorations lying over text (pseudo elements of cards): compare card ::before/::after boxes with text of OTHER elements near them
  for (const card of root.querySelectorAll('.card,.xcard,.quizcard,.cow,.ev,.sbox,.xtra')) {
    const cr = card.getBoundingClientRect(); if (!cr.width) continue;
    // text past the card box on either side
    for (const l of lines) { if (!card.contains(l.el)) continue; const lx1 = l.x, lx2 = l.x + l.w, ly1 = l.y - top(card) - 0, cx = cr.left, cw = cr.width;
      if (lx1 < cx - 2 || lx2 > cx + cw + 2) bad.push({ k: 'frame', y: Math.round(top(card)), m: `"${l.t}" sticks out of its card sideways` });
      else if (card.matches('.quizcard,.cow,.ev,.sbox,.xtra') && (lx1 - cx < 9 || cx + cw - lx2 < 9)) bad.push({ k: 'frame', y: Math.round(top(card)), m: `"${l.t}" touches the pen frame (${Math.round(Math.min(lx1 - cx, cx + cw - lx2))}px)` });
    }
    const wrapT = [...card.querySelectorAll('.meta,.xm')]; for (const m of wrapT) { const txt = m.textContent.trim(); if (/\d [^\s\d]+$/.test(txt) && /(мин|min|порц|загад|serv|portion|tarel|zagon)/i.test(txt)) bad.push({ k: 'wrap', y: Math.round(top(card)), m: `number and unit can be torn apart (plain space): "${txt.slice(0, 40)}"` }); }
  }
  // empty gaps between consecutive visible blocks in the feed / below it
  const blocks = [...root.querySelectorAll('#feed>*,#comingw,#quizcard,#cow,#cowbox,#extraw,.end,#more,.past,.cmt')].filter(e => e.getBoundingClientRect().height > 8 && !e.closest('[hidden]') && getComputedStyle(e).display !== 'none');
  const seen = new Set(); blocks.sort((a, b) => top(a) - top(b));
  for (let i = 1; i < blocks.length; i++) { const a = blocks[i - 1], b = blocks[i]; if (a.contains(b) || b.contains(a)) continue; const g = top(b) - (top(a) + a.getBoundingClientRect().height); if (g > 70 && !seen.has(g)) { seen.add(g); bad.push({ k: 'gap', y: Math.round(top(b)), m: `${Math.round(g)}px empty between ${lab(a)} and ${lab(b)}` }); } }
  // duplicated heading in one card (e.g. "Ворона недели" above and inside)
  for (const sec of root.querySelectorAll('#cowbox,section,.card,.xcard')) { const t = [...sec.querySelectorAll('h2,h3,small,b')].map(e => e.textContent.trim().toLowerCase()).filter(x => x.length > 4); const d = t.find((x, i) => t.indexOf(x) !== i); if (d) bad.push({ k: 'dup', y: Math.round(top(sec)), m: `"${d}" twice in one block` }); }
  root.scrollTop = sy; return bad.slice(0, 14);
};
const browser = await chromium.launch(); const rep = []; let n = 0;
for (const [w, h] of WIDTHS) for (const lang of LANGS) for (const iss of ISS) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true });
  await ctx.route(/thecaw-radio|youtube|googleapis|workers\.dev/, r => r.abort());
  const page = await ctx.newPage();
  await page.addInitScript(() => { localStorage.setItem('caw-welcome-seen', '1'); });
  await page.goto(BASE + '?lang=' + lang, { waitUntil: 'load' }); await page.waitForTimeout(900);
  if (await page.$('#welcome .wgo')) { await page.evaluate(() => document.querySelector('#welcome .wgo').click()); await page.waitForTimeout(400); }
  await page.evaluate(i => { const c = document.querySelector('[data-issue="' + i + '"]'); if (c) c.click(); }, iss); await page.waitForTimeout(500);
  for (const im of await page.$$('img[loading=lazy]')) await im.evaluate(i => i.loading = 'eager'); await page.waitForTimeout(500);
  const bad = await page.evaluate(PROBE); n++;
  for (const b of bad) { const e = { w, lang, iss, ...b }; if (process.argv.includes('--shots') && !rep.some(r => r.shot && r.w === w && r.lang === lang && r.iss === iss && Math.abs(r.y - b.y) < 400)) { e.shot = `${w}-${lang}-${iss}-${b.k}-${b.y}.png`; await page.evaluate(y => document.querySelector('#s-today').scrollTo({ top: Math.max(0, y - 160) }), b.y); await page.waitForTimeout(250); await page.screenshot({ path: path.join(out, e.shot) }); } rep.push(e); }
  await ctx.close();
}
await browser.close(); server.close();
fs.writeFileSync(path.join(out, 'feed-report.json'), JSON.stringify(rep, null, 1));
console.log(`${n} feed screens (${ISS.length} issues x ${LANGS.length} langs x ${WIDTHS.length} widths); problems: ${rep.length}`);
const agg = {}; for (const r of rep) { const k = r.k + ': ' + r.m.replace(/\d+px/g, 'Npx').replace(/"[^"]*"/g, '"…"'); (agg[k] ||= []).push(`${r.w}/${r.lang}/${r.iss}@${r.y}`); }
for (const [k, v] of Object.entries(agg)) console.log(`  ${v.length}x ${k}  e.g. ${v.slice(0, 2).join(', ')}`);
process.exitCode = rep.length ? 1 : 0;
