// Unit tests for the two Cloudflare Workers (no network, no secrets): node --test tests/workers.mjs
// The workers are ES modules without a package "type", so they are loaded from a data: URL.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const load = f => import('data:text/javascript;base64,' + Buffer.from(fs.readFileSync(f)).toString('base64')).then(m => m.default);
const oauth = await load('worker/oauth-worker.js');
const push = await load('worker/push-worker.js');

const SECRET = 'TOP-SECRET-VALUE-123';
const env = { GITHUB_CLIENT_ID: 'cid123', GITHUB_CLIENT_SECRET: SECRET, ALLOWED_ORIGIN: 'https://thecaw.app' };
const realFetch = globalThis.fetch;
const mockFetch = fn => { const calls = []; globalThis.fetch = async (u, o) => { calls.push({ u: String(u), o }); return fn(u, o); }; return calls; };
test.afterEach(() => { globalThis.fetch = realFetch; });
const jsonRes = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json' } });

/* ---------- sign-in worker ---------- */
test('oauth /auth redirects to GitHub with client id, scope and a state, and never the secret', async () => {
  const r = await oauth.fetch(new Request('https://w.example/auth'), env);
  assert.equal(r.status, 302);
  const u = new URL(r.headers.get('location'));
  assert.equal(u.origin + u.pathname, 'https://github.com/login/oauth/authorize');
  assert.equal(u.searchParams.get('client_id'), 'cid123');
  assert.equal(u.searchParams.get('scope'), 'public_repo');
  assert.ok(u.searchParams.get('state'));
  assert.ok(!r.headers.get('location').includes(SECRET));
});
test('oauth /auth gives a fresh state each time', async () => {
  const s = async () => new URL((await oauth.fetch(new Request('https://w.example/auth'), env)).headers.get('location')).searchParams.get('state');
  assert.notEqual(await s(), await s());
});
test('oauth /callback without code reports an error to the allowed origin and calls nothing', async () => {
  const calls = mockFetch(() => jsonRes({}));
  const r = await oauth.fetch(new Request('https://w.example/callback'), env);
  const t = await r.text();
  assert.match(t, /authorization:github:error:/);
  assert.match(t, /no code/);
  assert.ok(t.includes('"https://thecaw.app"'));
  assert.equal(calls.length, 0);
});
test('oauth /callback exchanges the code (mocked) and answers with the token for the right origin only', async () => {
  const calls = mockFetch(() => jsonRes({ access_token: 'gho_abc', token_type: 'bearer' }));
  const r = await oauth.fetch(new Request('https://w.example/callback?code=THECODE'), env);
  const t = await r.text();
  assert.equal(r.headers.get('content-type'), 'text/html;charset=utf-8');
  assert.equal(calls.length, 1);
  assert.equal(calls[0].u, 'https://github.com/login/oauth/access_token');
  assert.equal(calls[0].o.method, 'POST');
  const sent = JSON.parse(calls[0].o.body);
  assert.deepEqual(sent, { client_id: 'cid123', client_secret: SECRET, code: 'THECODE' });
  assert.match(t, /authorization:github:success:/);
  assert.ok(t.includes('gho_abc'));
  assert.ok(t.includes('var o="https://thecaw.app"'), 'postMessage target is the allowed origin, not *');
  assert.ok(!t.includes(SECRET), 'the client secret never reaches the page');
});
test('oauth /callback: GitHub error or missing token becomes an error page without the secret', async () => {
  for (const body of [{ error: 'bad_verification_code' }, {}]) {
    mockFetch(() => jsonRes(body));
    const t = await (await oauth.fetch(new Request('https://w.example/callback?code=x'), env)).text();
    assert.match(t, /authorization:github:error:/);
    assert.doesNotMatch(t, /success/);
    assert.ok(!t.includes(SECRET));
  }
});
test('oauth: other paths only show the banner', async () => {
  const r = await oauth.fetch(new Request('https://w.example/'), env);
  assert.equal(r.status, 200);
  assert.match(await r.text(), /sign-in helper/);
});

/* ---------- push worker (everything that needs no secret) ---------- */
const kv = () => { const m = new Map(); return { m, put: async (k, v) => { m.set(k, v); }, delete: async k => { m.delete(k); }, get: async (k, t) => (m.has(k) ? (t === 'json' ? JSON.parse(m.get(k)) : m.get(k)) : null), list: async () => ({ keys: [...m.keys()].map(name => ({ name })), list_complete: true }) }; };
const penv = (extra = {}) => ({ SUBS: kv(), ADMIN_KEY: 'adm', VAPID_PUBLIC: 'pub', ...extra });
const post = (path, body, headers = {}) => new Request('https://p.example' + path, { method: 'POST', headers, body: typeof body === 'string' ? body : JSON.stringify(body) });
const goodSub = { endpoint: 'https://fcm.googleapis.com/fcm/send/abc', keys: { p256dh: 'P'.repeat(87), auth: 'A'.repeat(22) } };

test('push: CORS allows only the app origins, others fall back to thecaw.app', async () => {
  let r = await push.fetch(new Request('https://p.example/sub', { method: 'OPTIONS', headers: { Origin: 'https://www.thecaw.app' } }), penv());
  assert.equal(r.headers.get('Access-Control-Allow-Origin'), 'https://www.thecaw.app');
  r = await push.fetch(new Request('https://p.example/sub', { method: 'OPTIONS', headers: { Origin: 'https://evil.example' } }), penv());
  assert.equal(r.headers.get('Access-Control-Allow-Origin'), 'https://thecaw.app');
  assert.equal(r.headers.get('Access-Control-Allow-Methods'), 'POST, OPTIONS');
});
test('push: GET is a banner and does not touch storage', async () => {
  const e = penv(); const r = await push.fetch(new Request('https://p.example/send'), e);
  assert.equal(r.status, 200); assert.equal(e.SUBS.m.size, 0);
});
test('push: bad JSON is 400', async () => {
  assert.equal((await push.fetch(post('/sub', '{nope'), penv())).status, 400);
});
test('push /sub: valid subscription is stored hashed, trimmed to endpoint and keys only', async () => {
  const e = penv();
  const r = await push.fetch(post('/sub', { subscription: { ...goodSub, keys: { p256dh: 'P'.repeat(500), auth: 'A'.repeat(500) }, extra: 'who@me' } }), e);
  assert.equal(r.status, 200);
  const [[k, v]] = [...e.SUBS.m];
  assert.match(k, /^s:[A-Za-z0-9_-]+$/); assert.ok(!k.includes('fcm'));
  const s = JSON.parse(v);
  assert.deepEqual(Object.keys(s).sort(), ['endpoint', 'keys']);
  assert.equal(s.keys.p256dh.length, 200); assert.equal(s.keys.auth.length, 100);
});
test('push /sub: same endpoint is stored once', async () => {
  const e = penv();
  await push.fetch(post('/sub', { subscription: goodSub }), e); await push.fetch(post('/sub', { subscription: goodSub }), e);
  assert.equal(e.SUBS.m.size, 1);
});
test('push /sub: rejects non-https, overlong, missing or odd endpoints and missing keys', async () => {
  const bad = [
    { ...goodSub, endpoint: 'http://fcm.googleapis.com/x' },
    { ...goodSub, endpoint: 'https://x.example/' + 'a'.repeat(1000) },
    { ...goodSub, endpoint: 42 }, { ...goodSub, endpoint: 'javascript:alert(1)' }, { ...goodSub, endpoint: 'https://bad host/' },
    { keys: goodSub.keys }, { endpoint: goodSub.endpoint }, { endpoint: goodSub.endpoint, keys: { p256dh: 'x' } }, { endpoint: goodSub.endpoint, keys: { auth: 'x' } }
  ];
  for (const s of bad) { const e = penv(); const r = await push.fetch(post('/sub', { subscription: s }), e); assert.equal(r.status, 400, JSON.stringify(s).slice(0, 80)); assert.equal(e.SUBS.m.size, 0); }
  assert.equal((await push.fetch(post('/sub', {}), penv())).status, 400);
});
test('push /unsub: removes the subscription and validates the endpoint', async () => {
  const e = penv(); await push.fetch(post('/sub', { subscription: goodSub }), e); assert.equal(e.SUBS.m.size, 1);
  assert.equal((await push.fetch(post('/unsub', { endpoint: 'nope' }), e)).status, 400); assert.equal(e.SUBS.m.size, 1);
  assert.equal((await push.fetch(post('/unsub', { endpoint: goodSub.endpoint }), e)).status, 200); assert.equal(e.SUBS.m.size, 0);
});
test('push /send: needs the admin key; without it nothing is sent', async () => {
  const e = penv(); await push.fetch(post('/sub', { subscription: goodSub }), e);
  const calls = mockFetch(() => new Response(null, { status: 201 }));
  for (const body of [{}, { key: 'wrong' }, { key: '' }]) assert.equal((await push.fetch(post('/send', body), e)).status, 403);
  assert.equal((await push.fetch(post('/send', { key: 'x' }), penv({ ADMIN_KEY: undefined }))).status, 403);
  assert.equal((await push.fetch(post('/send', { key: undefined }), penv({ ADMIN_KEY: undefined }))).status, 403, 'an unset ADMIN_KEY must not match a missing key');
  assert.equal(calls.length, 0);
});
test('push /send with the key and no subscribers answers zero counts', async () => {
  const r = await push.fetch(post('/send', { key: 'adm' }), penv());
  assert.equal(r.status, 200); assert.deepEqual(await r.json(), { ok: 0, gone: 0, other: 0 });
});
test('push: unknown POST path is 404', async () => {
  assert.equal((await push.fetch(post('/nothing', {}), penv())).status, 404);
});
