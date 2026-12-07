// Sign-in helper for the editor page (Cloudflare Worker, free plan). It only swaps the one-time code that GitHub
// gives after "Sign in with GitHub" for an access key, so the secret never sits in the web page.
// Settings (Worker -> Settings -> Variables): GITHUB_CLIENT_ID (text), GITHUB_CLIENT_SECRET (secret), ALLOWED_ORIGIN = https://thecaw.app
// GitHub OAuth App callback URL: https://<this worker>/callback        (same protocol as the open-source "decap-proxy")
const authorize = 'https://github.com/login/oauth/authorize';
const exchange = 'https://github.com/login/oauth/access_token';

function page(origin, status, payload) {
  const msg = 'authorization:github:' + status + ':' + JSON.stringify(payload);
  return new Response(
    '<!doctype html><meta charset="utf-8"><body><script>(function(){var m=' + JSON.stringify(msg) +
    ';var o=' + JSON.stringify(origin) + ';window.addEventListener("message",function(){window.opener.postMessage(m,o);window.close()});' +
    'window.opener.postMessage("authorizing:github","*")})()</script>',
    { headers: { 'content-type': 'text/html;charset=utf-8' } });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/auth') {
      const p = new URLSearchParams({ client_id: env.GITHUB_CLIENT_ID, scope: 'public_repo', state: crypto.randomUUID() });
      return Response.redirect(authorize + '?' + p, 302);
    }
    if (url.pathname === '/callback') {
      const code = url.searchParams.get('code');
      if (!code) return page(env.ALLOWED_ORIGIN, 'error', { error: 'no code' });
      const r = await fetch(exchange, {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json', 'user-agent': 'caw-editor' },
        body: JSON.stringify({ client_id: env.GITHUB_CLIENT_ID, client_secret: env.GITHUB_CLIENT_SECRET, code })
      });
      const j = await r.json();
      if (j.error || !j.access_token) return page(env.ALLOWED_ORIGIN, 'error', { error: j.error || 'failed' });
      return page(env.ALLOWED_ORIGIN, 'success', { token: j.access_token, provider: 'github' });
    }
    return new Response('The Caw editor sign-in helper', { status: 200 });
  }
};
