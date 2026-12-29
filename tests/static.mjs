// Static checks, no dependencies: node tests/static.mjs
import fs from 'node:fs';
import vm from 'node:vm';
let bad = 0;
const fail = m => { bad++; console.error('FAIL ' + m); };
const ok = m => console.log('ok   ' + m);

const sw = fs.readFileSync('sw.js', 'utf8');
const grab = name => { const m = new RegExp('const ' + name + ' = (\\[.*?\\]);').exec(sw); return m ? JSON.parse(m[1]) : null; };
const files = grab('FILES'), photos = grab('PHOTOS');
if (!files || !photos) fail('sw.js: FILES/PHOTOS not found');
else {
  const missing = [...files, ...photos].filter(f => f !== './' && !fs.existsSync(f));
  missing.length ? fail('sw.js lists missing files: ' + missing.join(', ')) : ok('every file in sw.js exists (' + (files.length + photos.length) + ')');
}

let tr;
try { tr = JSON.parse(fs.readFileSync('radio/tracks.json', 'utf8')).tracks; } catch (e) { fail('radio/tracks.json unreadable: ' + e.message); }
if (tr) {
  Array.isArray(tr) && tr.length ? ok('tracks.json has ' + tr.length + ' tracks') : fail('tracks.json is empty');
  // the mp3s live in the separate thecaw-radio repository (audio_base); here only the list itself is checked
  const base = JSON.parse(fs.readFileSync('radio/tracks.json', 'utf8')).audio_base;
  /^https:\/\/anchoragerock-code\.github\.io\/thecaw-radio\/$/.test(base || '') ? ok('tracks.json audio_base points to thecaw-radio') : fail('radio/tracks.json: audio_base must be https://anchoragerock-code.github.io/thecaw-radio/');
  const miss = tr.filter(t => !t.id || !t.title || !t.file || !/\.mp3$/.test(t.file));
  miss.length ? fail('tracks with missing fields: ' + miss.map(t => t.id).join(', ')) : ok('every track has id, title and an mp3 name');
  const names = tr.map(t => t.file.split('/').pop()), dup = names.filter((n, i) => names.indexOf(n) !== i);
  dup.length ? fail('two tracks share a file name: ' + dup.join(', ')) : ok('track file names are unique');
}

try { new vm.Script(fs.readFileSync('data.js', 'utf8')); ok('data.js parses'); } catch (e) { fail('data.js: ' + e.message); }
try { new vm.Script(fs.readFileSync('i18n.js', 'utf8')); ok('i18n.js parses'); } catch (e) { fail('i18n.js: ' + e.message); }
try { JSON.parse(fs.readFileSync('version.json', 'utf8')).v ? ok('version.json valid') : fail('version.json has no v'); } catch (e) { fail('version.json: ' + e.message); }

const html = fs.readFileSync('index.html', 'utf8');
const scripts = [...html.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*ld\+json)[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]);
// the app code was split out of index.html: every local script / stylesheet it links must exist, and the script files must parse
for (const m of html.matchAll(/<(?:script src|link rel="stylesheet" href)="((?:js|css)\/[^"]+)"/g)) {
  if (!fs.existsSync(m[1])) { fail('index.html links a missing file: ' + m[1]); continue; }
  if (m[1].endsWith('.js')) { try { new vm.Script(fs.readFileSync(m[1], 'utf8')); ok(m[1] + ' parses'); } catch (e) { fail(m[1] + ': ' + e.message); } }
}
/^const CAW_BUILD='[^']*';/m.test(fs.readFileSync('js/app.js', 'utf8')) ? ok('js/app.js has the CAW_BUILD stamp line') : fail('js/app.js: no const CAW_BUILD line (the pages workflow stamps it)');
scripts.forEach((s, i) => { try { new vm.Script(s); } catch (e) { fail('index.html inline script #' + i + ': ' + e.message); } });
ok('index.html inline scripts parse (' + scripts.length + ')');

// every localStorage / sessionStorage key used by the app should be mentioned in privacy.html (warning only, listed for the editor)
const priv = fs.readFileSync('privacy.html', 'utf8');
const keys = new Set([...(html + fs.readFileSync('js/app.js', 'utf8') + fs.readFileSync('radio/radio.js', 'utf8')).matchAll(/(?:localStorage|sessionStorage)\.(?:getItem|setItem|removeItem)\('([\w-]+)'/g)].map(m => m[1]));
console.log('info storage keys: ' + [...keys].join(', '));

// every page carries a Content-Security-Policy, and index.html allows no host except the push worker, YouTube and the radio songs site (github.io, media-src only) Since 2026-12-29 also our own site https://thecaw.app (the store apps fetch new issues and photos from it).
for (const f of ['index.html', 'privacy.html', 'musicians.html', 'en/index.html', 'ru/index.html', 'sr/index.html']) {
  const m = /<meta http-equiv="Content-Security-Policy" content="([^"]+)"/.exec(fs.readFileSync(f, 'utf8'));
  if (!m) { fail(f + ': no Content-Security-Policy'); continue; }
  const hosts = [...m[1].matchAll(/https?:\/\/[^\s;]+/g)].map(x => x[0]).filter(h => !['https://thecaw-push.thecaw.workers.dev', 'https://www.youtube-nocookie.com', 'https://anchoragerock-code.github.io', 'https://thecaw.app'].includes(h));
  if (m[1].includes('anchoragerock-code.github.io') && !/media-src [^;]*https:\/\/anchoragerock-code\.github\.io/.test(m[1])) fail(f + ': the radio host is allowed outside media-src');
  hosts.length ? fail(f + ': CSP allows unexpected hosts ' + hosts.join(', ')) : ok(f + ' has a Content-Security-Policy');
}

// the CSP must not block what the page loads: a linked stylesheet needs style-src 'self', fonts need font-src 'self', images need img-src 'self';
// and no page may ask for the fonts that were removed (Libre Franklin, Playfair Display)
for (const f of ['index.html', 'privacy.html', 'musicians.html', 'en/index.html', 'ru/index.html', 'sr/index.html']) {
  const h = fs.readFileSync(f, 'utf8');
  const csp = (/<meta http-equiv="Content-Security-Policy" content="([^"]+)"/.exec(h) || [])[1] || '';
  const dir = (n) => ((csp.split(';').map(x => x.trim()).find(x => x.startsWith(n + ' ')) || '')).split(/\s+/).slice(1);
  const ok_ = (n) => { const d = dir(n); const dflt = csp.split(';').map(x => x.trim()).find(x => x.startsWith('default-src ')) || ''; return d.length ? d.includes("'self'") : dflt.includes("'self'"); };
  const problems = [];
  if (/<link[^>]+rel="stylesheet"[^>]+href="(?!https?:)/.test(h) && !ok_('style-src')) problems.push("a local stylesheet is linked but style-src lacks 'self'");
  if (/<link[^>]+rel="stylesheet"[^>]+href="[^"]*fonts\.css/.test(h) && !ok_('font-src')) problems.push("fonts.css is linked but font-src lacks 'self'");
  if (/<img[^>]+src="(?!https?:|data:)/.test(h) && !ok_('img-src')) problems.push("a local image is used but img-src lacks 'self'");
  if (/Libre Franklin|Playfair/.test(h)) problems.push('uses a removed font (Libre Franklin or Playfair Display)');
  problems.length ? fail(f + ': ' + problems.join('; ')) : ok(f + ': CSP does not block its styles, fonts or images');
}
for (const f of ['en/index.html', 'ru/index.html', 'sr/index.html']) {
  const h = fs.readFileSync(f, 'utf8');
  /fonts\/fonts\.css/.test(h) && /UnifrakturMaguntia/.test(h) && /crow-head\.svg/.test(h) && fs.existsSync('crow-head.svg') ? ok(f + ' has the brand fonts, logo and crow') : fail(f + ': missing brand fonts, logo or crow');
}

// search engines: every indexable page has a title, description and canonical; sitemap and robots point at the live domain
for (const f of ['index.html', 'en/index.html', 'ru/index.html', 'sr/index.html']) {
  const h = fs.readFileSync(f, 'utf8');
  /<title>[^<]{10,}<\/title>/.test(h) && /<meta name="description" content="[^"]{50,}"/.test(h) && /<link rel="canonical" href="https:\/\/thecaw\.app\//.test(h) && /property="og:image" content="https:\/\/thecaw\.app\/og-image\.png"/.test(h)
    ? ok(f + ' has title, description, canonical and share image') : fail(f + ': missing title, description, canonical or og:image');
}
for (const f of ['og-image.png', 'robots.txt', 'sitemap.xml']) fs.existsSync(f) ? ok(f + ' exists') : fail(f + ' is missing');
if (fs.existsSync('sitemap.xml')) {
  const locs = [...fs.readFileSync('sitemap.xml', 'utf8').matchAll(/<loc>https:\/\/thecaw\.app\/([^<]*)<\/loc>/g)].map(m => m[1]);
  const gone = locs.filter(p => !fs.existsSync(p === '' ? 'index.html' : p.endsWith('/') ? p + 'index.html' : p));
  gone.length ? fail('sitemap.xml lists pages that do not exist: ' + gone.join(', ')) : ok('every page in sitemap.xml exists (' + locs.length + ')');
}

// colours: the interface palette lives in :root of index.html; no raw hex colours in css/*.css outside the palette
{
  const blocks = ['css/base.css', 'css/extras.css', 'css/welcome.css'].map(f => fs.readFileSync(f, 'utf8')).join('\n');
  const rest = blocks.split('\n').filter(l => !/^:root\{color-scheme|^--|^\/\*/.test(l)).join('\n');
  const raw = [...new Set(rest.match(/#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g) || [])];
  raw.length ? fail('css/*.css: raw hex colours in CSS, add them to the :root palette: ' + raw.join(', ')) : ok('css/*.css use palette variables only');
}

// js/native.js must do nothing outside the store apps: running it with no Capacitor must not throw and must not create window.CawNative
try {
  const win = {}; const ctx = vm.createContext({ window: win, document: { readyState: 'complete', addEventListener() {} }, console });
  vm.runInContext(fs.readFileSync('js/native.js', 'utf8'), ctx);
  win.CawNative ? fail('js/native.js created CawNative outside the app') : ok('js/native.js is a no-op in a browser');
} catch (e) { fail('js/native.js in a browser: ' + e.message); }

process.exit(bad ? 1 : 0);
