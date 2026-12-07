/* The Caw push server (Cloudflare Worker).
   Stores only push subscriptions (the browser's push address + keys), nothing about the reader.
   Every Saturday at 08:00 UTC (09:00 Belgrade in winter) it sends an empty push to every subscriber;
   the app's service worker turns it into "A new issue of The Caw is out!" in the reader's language.

   Bindings (see wrangler.toml):
     SUBS               KV namespace with the subscriptions
     VAPID_PUBLIC       public key (base64url, also in the app)
     VAPID_PRIVATE_JWK  secret: private key as JWK JSON   (wrangler secret put VAPID_PRIVATE_JWK)
     ADMIN_KEY          secret: random string for a manual test send (wrangler secret put ADMIN_KEY)
*/
const ORIGINS = ['https://thecaw.app', 'https://www.thecaw.app'];
const SUBJECT = 'mailto:hello@thecaw.app';

const b64u = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const enc = s => new TextEncoder().encode(s);

async function hashKey(endpoint) {
  return 's:' + b64u(await crypto.subtle.digest('SHA-256', enc(endpoint)));
}

function cors(req) {
  const o = req.headers.get('Origin') || '';
  return {
    'Access-Control-Allow-Origin': ORIGINS.includes(o) ? o : ORIGINS[0],
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin'
  };
}

let keyCache = null;
async function vapidAuth(env, endpoint) {
  if (!keyCache) keyCache = await crypto.subtle.importKey('jwk', JSON.parse(env.VAPID_PRIVATE_JWK), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const aud = new URL(endpoint).origin;
  const head = b64u(enc(JSON.stringify({ typ: 'JWT', alg: 'ES256' })));
  const body = b64u(enc(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: SUBJECT })));
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, keyCache, enc(head + '.' + body));
  return `vapid t=${head}.${body}.${b64u(sig)}, k=${env.VAPID_PUBLIC}`;
}

/* Empty push: no payload, so no payload encryption is needed. */
async function sendOne(env, key, sub) {
  try {
    const r = await fetch(sub.endpoint, {
      method: 'POST',
      headers: { Authorization: await vapidAuth(env, sub.endpoint), TTL: '86400', Urgency: 'normal', 'Content-Length': '0' }
    });
    if (r.status === 404 || r.status === 410) { await env.SUBS.delete(key); return 'gone'; }
    return r.ok ? 'ok' : 'err' + r.status;
  } catch (e) { return 'fail'; }
}

async function sendAll(env) {
  const out = { ok: 0, gone: 0, other: 0 };
  let cursor;
  do {
    const page = await env.SUBS.list({ prefix: 's:', cursor });
    for (const k of page.keys) {
      const sub = await env.SUBS.get(k.name, 'json');
      if (!sub) continue;
      const r = await sendOne(env, k.name, sub);
      if (r === 'ok') out.ok++; else if (r === 'gone') out.gone++; else out.other++;
    }
    cursor = page.list_complete ? null : page.cursor;
  } while (cursor);
  return out;
}

const okEndpoint = e => typeof e === 'string' && e.length < 1000 && /^https:\/\/[a-z0-9.-]+(:\d+)?\//i.test(e);

export default {
  async fetch(req, env) {
    const url = new URL(req.url), h = cors(req);
    if (req.method === 'OPTIONS') return new Response(null, { headers: h });
    if (req.method !== 'POST') return new Response('The Caw push', { headers: h });
    let j = {};
    try { j = await req.json(); } catch (e) { return new Response('bad json', { status: 400, headers: h }); }

    if (url.pathname === '/sub') {
      const s = j.subscription || {};
      if (!okEndpoint(s.endpoint) || !s.keys || !s.keys.p256dh || !s.keys.auth) return new Response('bad subscription', { status: 400, headers: h });
      /* keep only what is needed to deliver a push */
      const clean = { endpoint: s.endpoint, keys: { p256dh: String(s.keys.p256dh).slice(0, 200), auth: String(s.keys.auth).slice(0, 100) } };
      await env.SUBS.put(await hashKey(s.endpoint), JSON.stringify(clean));
      return new Response('ok', { headers: h });
    }
    if (url.pathname === '/unsub') {
      if (!okEndpoint(j.endpoint)) return new Response('bad endpoint', { status: 400, headers: h });
      await env.SUBS.delete(await hashKey(j.endpoint));
      return new Response('ok', { headers: h });
    }
    if (url.pathname === '/send') {
      if (!env.ADMIN_KEY || j.key !== env.ADMIN_KEY) return new Response('no', { status: 403, headers: h });
      return new Response(JSON.stringify(await sendAll(env)), { headers: { ...h, 'Content-Type': 'application/json' } });
    }
    return new Response('not found', { status: 404, headers: h });
  },
  async scheduled(event, env, ctx) {
    ctx.waitUntil(sendAll(env));
  }
};
