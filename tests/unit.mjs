// Unit tests for the app logic (feathers, quiz, nicknames, saved state, search, issue assembly) and for the issue data.
// No dependencies: node tests/unit.mjs
// The app is one script, js/app.js, so each piece of logic is cut out of the real source by name
// (never copied), and run in a sandbox. If someone renames or breaks a piece, these tests fail.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { test } from 'node:test';

const html = fs.readFileSync('js/app.js', 'utf8');  // the app's code (split out of index.html)
const lines = html.split('\n');

// Cut a top-level declaration out of js/app.js: start at the line that begins with `start`,
// then add lines until the text parses as JavaScript.
function cut(start) {
  const i = lines.findIndex(l => l.startsWith(start));
  assert.ok(i >= 0, 'js/app.js: "' + start + '" not found (renamed? update tests/unit.mjs)');
  let src = '';
  for (let j = i; j < Math.min(lines.length, i + 120); j++) {
    src += lines[j] + '\n';
    try { new vm.Script(src); return src; } catch (e) { /* keep adding lines */ }
  }
  throw new Error('js/app.js: could not cut a complete statement starting with "' + start + '"');
}

// Stubs for the browser parts the logic touches.
const store = new Map();
const sandbox = {
  window: {}, console,
  localStorage: { getItem: k => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: k => store.delete(k) },
  save() {}, idbPut() {},
  I18: { LANG: 'en', badge: (id, n, r) => [n, r], applyIssue: x => x, country: c => c },
};
sandbox.window.CAW_I18N = sandbox.I18;
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync('data.js', 'utf8'), sandbox);

const PIECES = [
  'const esc=', 'const T={', 'const OLDKIND=', 'const NEWS_TOPICS=', 'const EXPLORER_N=', 'const GEO=',
  'const DEFAULT_EQ=', 'const ITEMS=[', 'const OLD_P=', 'const QUIZ_F=', 'const KEY=',
  'const fresh=', 'const isObj=', 'function sane(', 'function mergeIn(',
  'const ISSUES=', 'const itemOf=', 'const isFull=', 'function quizQs(', 'function quizPassed(', 'function quizHeal(',
  'const PASS=', 'function derive(',
  'const NICK_A=', 'const NICK_B=', 'const rnd=', 'function newNick(',
  'function hasProgress(', 'const sNorm=', 'const sToks=', 'function sStem(', 'function sHit(', 'function sMark(',
  'const YTID=',
];
// `const` at the top level of a script is not visible as a property of the context, so every piece is
// wrapped into one function body that returns what the tests need.
const lib = vm.runInContext(`(function(){
  let st, IS;
  ${PIECES.map(cut).join('\n')}
  st = fresh(); IS = ISSUES.find(I => I.status !== 'draft') || ISSUES[0];
  return {
    get st() { return st; }, set st(v) { st = v; }, get IS() { return IS; }, set IS(v) { IS = v; },
    esc, ITEMS, OLD_P, QUIZ_F, fresh, sane, mergeIn, ISSUES, isFull, quizQs, quizPassed, quizHeal, PASS, derive,
    NICK_A, NICK_B, newNick, hasProgress, sNorm, sToks, sStem, sHit, sMark, YTID, DEFAULT_EQ, T, NEWS_TOPICS
  };
})()`, sandbox);
const J = x => JSON.parse(JSON.stringify(x)); // arrays made inside the sandbox are not the same realm

const reset = () => { lib.st = lib.fresh(); lib.IS = lib.ISSUES.find(I => I.status !== 'draft') || lib.ISSUES[0]; };
const readAllNews = I => { lib.st.read[I.id] = I.news.map(s => s.key); };

// ---------- saved state ----------
test('sane(): accepts a fresh state and rejects damaged ones', () => {
  assert.equal(lib.sane(lib.fresh()), true);
  for (const bad of [null, [], 'x', 5, { read: [] }, { read: { a: 'x' } }, { read: {}, bonus: '5' }, { read: {}, bonus: NaN },
    { read: {}, own: [1] }, { read: {}, quiz: [] }, { read: {}, seen: {} }, { read: {}, qa: 'x' }, { read: {}, t: 'now' }])
    assert.equal(lib.sane(bad), false, JSON.stringify(bad));
});

test('mergeIn(): two tabs join read lists, quizzes, items and keep the larger feather totals', () => {
  reset();
  const a = lib.st; a.read.w1 = ['n1']; a.bonus = 10; a.hi = 50; a.own = ['classic', 'hat']; a.paid.hat = 20;
  lib.mergeIn(a, Object.assign(lib.fresh(), { read: { w1: ['n2'], w2: ['n0'] }, bonus: 30, hi: 40, own: ['classic', 'cap'], paid: { classic: 0, cap: 15 }, quiz: { w1: true } }));
  assert.deepEqual(J(a.read.w1).sort(), ['n1', 'n2']); assert.deepEqual(J(a.read.w2), ['n0']);
  assert.equal(a.bonus, 30); assert.equal(a.hi, 50);
  assert.deepEqual(J(a.own).sort(), ['cap', 'classic', 'hat']); assert.equal(a.paid.cap, 15); assert.equal(a.paid.hat, 20);
  assert.equal(a.quiz.w1, true);
});

test('mergeIn(): ignores a damaged note', () => {
  reset(); lib.st.bonus = 5;
  lib.mergeIn(lib.st, { read: 'oops' }); lib.mergeIn(lib.st, null);
  assert.equal(lib.st.bonus, 5);
});

test('mergeIn(): "Start over" (later rst stamp) wins as a whole, an older one never brings progress back', () => {
  reset(); lib.st.rst = 100; lib.st.bonus = 0;
  lib.mergeIn(lib.st, Object.assign(lib.fresh(), { rst: 50, bonus: 999, read: { w1: ['n1'] } }));
  assert.equal(lib.st.bonus, 0); assert.deepEqual(J(lib.st.read), {});
  reset(); lib.st.bonus = 500; lib.st.rst = 0;
  lib.mergeIn(lib.st, Object.assign(lib.fresh(), { rst: 200, bonus: 0 }));
  assert.equal(lib.st.bonus, 0); assert.equal(lib.st.rst, 200);
});

test('mergeIn(): keeps own nickname, takes the other one only when there is none', () => {
  reset(); lib.mergeIn(lib.st, Object.assign(lib.fresh(), { nick: 'HappyOwl12' })); assert.equal(lib.st.nick, 'HappyOwl12');
  lib.mergeIn(lib.st, Object.assign(lib.fresh(), { nick: 'SillyFern99' })); assert.equal(lib.st.nick, 'HappyOwl12');
});

test('hasProgress(): fresh is false, any reading, feathers, purchase or quiz is true', () => {
  reset(); assert.equal(lib.hasProgress(), false);
  lib.st.read.w = ['n0']; assert.equal(lib.hasProgress(), true);
  reset(); lib.st.bonus = 5; assert.equal(lib.hasProgress(), true);
  reset(); lib.st.own.push('cap'); assert.equal(lib.hasProgress(), true);
  reset(); lib.st.quiz.w = true; assert.equal(lib.hasProgress(), true);
});

// ---------- feathers, badges ----------
test('derive(): a fresh reader has 0 feathers and no badges', () => {
  reset(); const D = lib.derive(); assert.equal(D.earned, 0); assert.equal(D.bal, 0); assert.equal(D.got, 0);
});

test('derive(): first story = "First Caw" badge (+5) plus 5 for the story', () => {
  reset(); lib.st.read[lib.IS.id] = [lib.IS.news[0].key];
  const D = lib.derive(); assert.equal(D.B.find(b => b.id === 'first').on, true); assert.equal(D.earned, 5 + 5);
});

test('derive(): reading every news story of an issue gives Full Nest', () => {
  reset(); readAllNews(lib.IS); const D = lib.derive();
  assert.equal(D.issues, 1); assert.equal(D.B.find(b => b.id === 'nest').on, true);
  assert.equal(D.earned, 5 + 10 + 5 * lib.IS.news.length);
});

test('derive(): a passed quiz gives +50 and the Quiz Crow badge', () => {
  reset(); lib.st.quiz[lib.IS.id] = true; const D = lib.derive();
  assert.equal(D.earned, lib.QUIZ_F + 10); assert.equal(lib.QUIZ_F, 50);
});

test('derive(): a story that was answered wrong first earns no +5 (st.miss)', () => {
  reset(); const I = lib.IS, k = I.news[0].key; lib.st.read[I.id] = [k]; lib.st.miss = { [I.id]: [k] };
  assert.equal(lib.derive().earned, 5);
});

test('derive(): feathers never go down (hi), and purchases are subtracted from the balance', () => {
  reset(); lib.st.bonus = 100; lib.derive(); assert.equal(lib.st.hi, 100);
  lib.st.bonus = 0; assert.equal(lib.derive().earned, 100);
  const it = lib.ITEMS.find(i => i.p > 0); lib.st.own.push(it.id); lib.st.paid[it.id] = it.p;
  assert.equal(lib.derive().bal, 100 - it.p);
});

test('derive(): items bought before the price rise are counted at the old price', () => {
  reset(); lib.st.bonus = 500; lib.st.own.push('detective'); delete lib.st.paid.detective;
  assert.equal(lib.derive().spent, lib.OLD_P.detective);
});

test('shop: every item has a unique id, a slot and a positive price (except the free default)', () => {
  const ids = new Set();
  for (const it of lib.ITEMS) { assert.ok(!ids.has(it.id), 'duplicate item ' + it.id); ids.add(it.id); assert.ok(it.slot, it.id + ' has no slot'); assert.ok(it.n, it.id + ' has no name'); assert.ok(typeof it.p === 'number' && it.p >= 0, it.id + ' price'); }
  for (const id of Object.keys(lib.OLD_P)) assert.ok(ids.has(id), 'OLD_P mentions unknown item ' + id);
  for (const it of lib.ITEMS) if (/^(costume)$/.test(it.slot) && lib.OLD_P[it.id] !== undefined) assert.ok(it.p >= lib.OLD_P[it.id], it.id + ' got cheaper than before');
});

// ---------- quiz ----------
test('quizQs(): up to 5 questions, each with options and a valid answer index, spread over the issue', () => {
  for (const I of lib.ISSUES) {
    const Q = lib.quizQs(I); assert.ok(Q.length > 0 && Q.length <= 5, I.id + ' has ' + Q.length + ' questions');
    for (const q of Q) { assert.ok(q.q && q.a.length >= 2, I.id); assert.ok(Number.isInteger(q.r) && q.r >= 0 && q.r < q.a.length, I.id + ' answer index'); }
    assert.equal(new Set(Q.map(q => q.s)).size, Q.length, I.id + ' repeats a story');
  }
});

test('quizPassed(): needs every question answered and 60% right, whatever the last answer was', () => {
  reset(); const I = lib.IS, Q = lib.quizQs(I), pass = Math.ceil(Q.length * 0.6);
  const answer = nRight => { const a = {}; Q.forEach((q, i) => { a[i] = i < nRight ? q.r : (q.r + 1) % q.a.length; }); lib.st.qa = { [I.id]: { a, need: [], p: {} } }; };
  assert.equal(lib.PASS(), pass);
  answer(pass); assert.equal(lib.quizPassed(I.id), true);
  answer(pass - 1); assert.equal(lib.quizPassed(I.id), false);
  answer(Q.length); assert.equal(lib.quizPassed(I.id), true);
  // last question wrong but the score is enough: still passed (bug found in the 2026-12-04 audit)
  const a = {}; Q.forEach((q, i) => { a[i] = i < Q.length - 1 ? q.r : (q.r + 1) % q.a.length; }); lib.st.qa = { [I.id]: { a, need: [], p: {} } };
  assert.equal(lib.quizPassed(I.id), true);
  delete a[0]; assert.equal(lib.quizPassed(I.id), false, 'an unanswered question');
  assert.equal(lib.quizPassed('no-such-issue'), false);
});

test('quizHeal(): marks a passed quiz that was not stored, once', () => {
  reset(); const I = lib.IS, Q = lib.quizQs(I), a = {}; Q.forEach((q, i) => { a[i] = q.r; });
  lib.st.qa = { [I.id]: { a, need: [], p: {} } };
  assert.equal(lib.quizHeal(), 1); assert.equal(lib.st.quiz[I.id], true); assert.equal(lib.quizHeal(), 0);
});

// ---------- nicknames ----------
test('nicknames: built from the ready-made words, no duplicates in the lists, shape Word+Word+number', () => {
  assert.equal(new Set(lib.NICK_A).size, lib.NICK_A.length); assert.equal(new Set(lib.NICK_B).size, lib.NICK_B.length);
  for (const w of [...lib.NICK_A, ...lib.NICK_B]) assert.match(w, /^[A-Z][a-z]+$/, w);
  for (let i = 0; i < 300; i++) {
    const n = lib.newNick(), m = /^([A-Z][a-z]+)([A-Z][a-z]+)(\d{2})$/.exec(n);
    assert.ok(m, n); assert.ok(lib.NICK_A.includes(m[1]) && lib.NICK_B.includes(m[2]), n);
  }
});

// ---------- search ----------
test('search helpers: normalise accents/ё/đ, tokenise, stem, never break the markup', () => {
  assert.equal(lib.sNorm('Čačak Đorđe Ёлка'), 'cacak dorde елка');
  assert.deepEqual(J(lib.sToks('Hello, world! 3D-printer')), ['hello', 'world', '3d', 'printer']);
  assert.equal(lib.sStem('crows'), 'crow'); assert.equal(lib.sStem('bus'), 'bus');
  assert.equal(lib.sHit(['crows', 'fly'], 'crow'), true); assert.equal(lib.sHit(['fly'], 'crow'), false);
  assert.equal(lib.sMark('A crow flew', ['crow']), 'A <mark>crow</mark> flew');
  assert.ok(!/<(?!\/?mark>)/.test(lib.sMark('<b>x</b> <img src=x onerror=1> crow', ['b', 'img', 'crow'])), 'text is escaped before marking: only <mark> tags survive');
  assert.equal(lib.esc('<a href="x">&\'</a>'), '&lt;a href=&quot;x&quot;&gt;&amp;&#39;&lt;/a&gt;');
});

test('YTID accepts only real 11-character video ids', () => {
  assert.ok(lib.YTID.test('dQw4w9WgXcQ')); for (const b of ['', 'short', 'dQw4w9WgXcQ1', 'dQw4w9WgXc"', '<script>aaa']) assert.ok(!lib.YTID.test(b), b);
});

// ---------- assembling an issue in the app ----------
test('issues are assembled: 8 news, 3 reviews, fun cards, every card ordered exactly once, newest first', () => {
  const ids = lib.ISSUES.map(I => I.id); assert.deepEqual(J([...ids].sort().reverse()), J(ids));
  for (const I of lib.ISSUES) {
    assert.equal(I.news.length, 8, I.id + ' news'); assert.equal(I.reviews.length, 3, I.id + ' reviews');
    const all = [...I.news, ...I.reviews, ...I.fun].map(s => s.key);
    assert.equal(new Set(all).size, all.length, I.id + ' duplicate keys');
    assert.deepEqual(J(I.order).sort(), [...all].sort(), I.id + ' order must list every card once');
    assert.ok(I.coming.length <= 3, I.id + ' coming up');
    assert.ok(I.news.some(s => s.t === 'kid_heroes'), I.id + ' needs at least one kid-hero story');
  }
});

// ---------- issue data (same rules as the build validator) ----------
const D = sandbox.CAW_ISSUES || sandbox.window.CAW_ISSUES;
const csp = /Content-Security-Policy/.test(html);
const LINK_KEYS = /^(url|link|official_url|page_url|source_url|site)$/;
const ALLOWED_HOSTS = fs.existsSync('tests/allowed-hosts.json') ? JSON.parse(fs.readFileSync('tests/allowed-hosts.json', 'utf8')) : null;

function* walk(node, path = '') {
  if (Array.isArray(node)) for (let i = 0; i < node.length; i++) yield* walk(node[i], path + '/' + i);
  else if (node && typeof node === 'object') for (const [k, v] of Object.entries(node)) yield* walk(v, path + '/' + k);
  else yield [path, node];
}

test('issue data: every link is https and on the host whitelist', () => {
  for (const I of D) for (const [p, v] of walk(I)) {
    if (typeof v !== 'string' || !v || !LINK_KEYS.test(p.split('/').pop())) continue;
    let u; try { u = new URL(v); } catch (e) { assert.fail(I.issue + ' ' + p + ' is not a URL: ' + v); }
    assert.equal(u.protocol, 'https:', I.issue + ' ' + p + ' is not https: ' + v);
    if (ALLOWED_HOSTS) assert.ok(ALLOWED_HOSTS.some(h => u.hostname === h || u.hostname.endsWith('.' + h)), I.issue + ' ' + p + ' links to ' + u.hostname + ' which is not on the whitelist');
  }
  void csp;
});

test('issue data: headlines, bodies, answer indexes and photos are all in place', () => {
  for (const I of D) {
    assert.ok(I.date && /^\d{4}-\d{2}-\d{2}$/.test(I.date), I.issue + ' date');
    for (const grp of ['stories', 'reviews', 'fun', 'extra']) (I[grp] || []).forEach((s, i) => {
      const tag = I.issue + ' ' + grp + '[' + i + ']';
      assert.ok(s.headline || s.title, tag + ' has no headline');
      if (grp !== 'fun') assert.ok(Array.isArray(s.body) && s.body.length, tag + ' has no body');
      for (const k of ['quiz', 'crow_check']) if (s[k]) assert.ok(Number.isInteger(s[k].answer) && s[k].answer >= 0 && s[k].answer < (s[k].options || []).length, tag + ' ' + k + ' answer index out of range');
      if (grp === 'stories') { assert.ok(s.photo && s.photo.local, tag + ' no photo'); assert.ok(fs.existsSync('issues/' + I.issue.replace(/^(\d{4})-W(\d+)$/, '$1-W$2') + '/' + s.photo.local) || fs.existsSync(String(I._dir || '') + '/' + s.photo.local), tag + ' photo file missing: ' + s.photo.local); }
    });
  }
});

test('issue data: no raw HTML in any text', () => {
  for (const I of D) for (const [p, v] of walk(I)) if (typeof v === 'string' && /<\s*\/?\s*(script|iframe|img|style|object|embed)\b/i.test(v)) assert.fail(I.issue + ' ' + p + ' contains markup');
});
