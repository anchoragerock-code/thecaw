// Copies the site into native/www (the folder Capacitor packs into the app). Run from anywhere: node native/build-www.mjs
// Run `python3 tools/build.py --out .` first if issues changed, so data.js and sw.js are current.
// The app opens from its own copy (works offline, and is not "just a website" for the store reviewers);
// NOTE: a bundled copy only knows the issues that existed at build time, see docs/native/README.md ("Weekly content").
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const out = path.join(here, 'www');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
const copy = (rel) => { const s = path.join(root, rel); if (!fs.existsSync(s)) throw new Error('missing ' + rel); fs.cpSync(s, path.join(out, rel), { recursive: true }); };
for (const f of ['index.html', 'i18n.js', 'data.js', 'privacy.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'crow-head.svg']) copy(f);
for (const d of ['css', 'js', 'fonts', 'about', 'img']) copy(d);
copy('radio/radio.js'); copy('radio/tracks.json');
// issues: the text of every issue is inside data.js; only the photos are copied (issue.json, translations and review pages stay out).
// The service worker is not shipped: the app itself is the offline copy.
const weeks = fs.readdirSync(path.join(root, 'issues')).filter(n => /^\d{4}-W\d\d$/.test(n)).sort();
for (const w of weeks) if (fs.existsSync(path.join(root, 'issues', w, 'photos'))) copy('issues/' + w + '/photos');
console.log('native/www ready:', fs.readdirSync(out).length, 'entries; issues', weeks.length);
