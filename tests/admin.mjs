// Browser checks for the editor page (admin/): node tests/admin.mjs   (needs `playwright` + chromium)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json' };
const server = http.createServer((q, r) => {
  const p = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  const f = path.join(process.cwd(), p.endsWith('/') ? p + 'index.html' : p);
  if (!f.startsWith(process.cwd()) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end('no'); }
  r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});
await new Promise(ok => server.listen(0, ok));
const BASE = 'http://localhost:' + server.address().port + '/admin/';
const browser = await chromium.launch();
let bad = 0;
const check = (c, m) => { if (c) console.log('ok   ' + m); else { bad++; console.error('FAIL ' + m); } };

// every request to GitHub or the sign-in helper is counted and refused: the page must never reach them in these tests
async function newPage() {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, acceptDownloads: true });
  const page = await ctx.newPage(); page.external = []; page.errs = [];
  await ctx.route(/^https:\/\/(api\.github\.com|github\.com|caw-editor\.thecaw\.workers\.dev)\//, r => { page.external.push(r.request().method() + ' ' + r.request().url()); r.abort(); });
  page.on('pageerror', e => page.errs.push(String(e)));
  return page;
}
// open the demo, pick the first issue and the first story, edit the first English field, go to review
async function toReview(page, edit) {
  await page.goto(BASE + '?demo'); await page.waitForSelector('[data-w]');
  await page.click('[data-w]'); await page.waitForSelector('[data-g]');
  await page.click('[data-g][data-i="0"]'); await page.waitForSelector('textarea');
  const ta = page.locator('textarea[data-l="en"]').first();
  const old = await ta.inputValue();
  await ta.fill(edit(old));
  await page.click('#ok'); await page.waitForSelector('#review:not([disabled])');
  await page.click('#review'); await page.waitForSelector('#send');
}

try {
  // 1. without signing in nothing is sent anywhere, and the sign-in button is offered
  { const p = await newPage(); await p.goto(BASE); await p.waitForTimeout(500);
    check(await p.locator('#login').count() === 1, 'home: "Sign in with GitHub" button is shown');
    check(await p.locator('#demo').count() === 1, 'home: demo button is shown');
    check(p.external.length === 0 && p.errs.length === 0, 'home: no request to GitHub or the helper, no script errors ' + p.external + p.errs); await p.context().close(); }

  // 2. /admin/?demo opens the issue list straight away
  { const p = await newPage(); await p.goto(BASE + '?demo'); await p.waitForSelector('[data-w]');
    check(await p.locator('[data-w]').count() >= 1, 'demo: issue list is shown without signing in');
    check(/попробовать|ничего не публикуется/i.test(await p.textContent('#who')), 'demo: header says nothing is published');
    check(p.external.length === 0 && p.errs.length === 0, 'demo: no request to GitHub, no script errors ' + p.external + p.errs); await p.context().close(); }

  // 3. a link outside the whitelist blocks sending
  { const p = await newPage(); await toReview(p, t => t + ' http://evil.example/x');
    check(await p.locator('.msg.bad').count() === 1, 'review: link outside the whitelist is reported');
    check(await p.locator('#send').isDisabled(), 'review: sending is disabled for a non-whitelisted link');
    check(p.external.length === 0, 'review: nothing sent'); await p.context().close(); }
  // 3b. https link on a listed site is fine, http on a listed site is not
  { const p = await newPage(); await toReview(p, t => t + ' https://www.bbc.co.uk/news');
    check(await p.locator('.msg.bad').count() === 0 && !(await p.locator('#send').isDisabled()), 'review: https link to a whitelisted site is allowed'); await p.context().close(); }
  { const p = await newPage(); await toReview(p, t => t + ' http://www.bbc.co.uk/news');
    check(await p.locator('#send').isDisabled(), 'review: plain http even to a whitelisted site is blocked'); await p.context().close(); }
  { const p = await newPage(); await toReview(p, t => t + ' www.evil.example/path');
    check(await p.locator('#send').isDisabled(), 'review: a www. link without a scheme is checked too'); await p.context().close(); }

  // 4. English changed, translations left alone -> warning (but sending still possible)
  { const p = await newPage(); await toReview(p, t => t + ' (edited)');
    check(await p.locator('.msg.warn').count() === 1, 'review: warning that the translation is behind');
    check(!(await p.locator('#send').isDisabled()), 'review: the warning does not block sending'); await p.context().close(); }

  // 5. demo send downloads files and never talks to GitHub
  { const p = await newPage(); await toReview(p, t => t + ' (edited)');
    await p.fill('#whoin', 'Test Editor');
    const dl = p.waitForEvent('download'); await p.click('#send'); const d = await dl;
    check(d.suggestedFilename() === 'issue.json', 'demo send: the changed file is downloaded (' + d.suggestedFilename() + ')');
    await p.waitForSelector('.msg.ok');
    check(/пробн/i.test(await p.textContent('#app')), 'demo send: page says it is only a trial');
    check(p.external.length === 0, 'demo send: no request to GitHub ' + p.external); await p.context().close(); }
  // 5b. name is required
  { const p = await newPage(); await toReview(p, t => t + ' (edited)'); await p.fill('#whoin', ''); await p.click('#send');
    check(await p.locator('#err .msg.bad').count() === 1 && p.external.length === 0, 'send: empty name is refused'); await p.context().close(); }
} finally { await browser.close(); server.close(); }
process.exit(bad ? 1 : 0);
