// Microsoft 365 sign-in (OpenID Connect with PKCE).
import { createRemoteJWKSet, jwtVerify } from 'jose';
import { tx } from '../lib/db.js';
import { COOKIE, FLOW, cookie, missingSettings, open, readCookie, safeReturn, sign } from '../lib/session.js';

const env = process.env;
const LOGIN = () => env.TEST_LOGIN_BASE || 'https://login.microsoftonline.com';
const authority = () => `${LOGIN()}/${encodeURIComponent(env.ENTRA_TENANT_ID.trim())}`;
const rand = () => Buffer.from(crypto.getRandomValues(new Uint8Array(32))).toString('base64url');
const scheme = (req) => (/^(localhost|127\.0\.0\.1)(:|$)/.test(req.headers.host) ? 'http' : 'https');
const callback = (req) => `${scheme(req)}://${req.headers.host}/api/auth/callback`;
let jwks;

function go(res, to, cookies = []) { res.statusCode = 302; res.setHeader('Cache-Control', 'no-store'); res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive'); if (cookies.length) res.setHeader('Set-Cookie', cookies); res.setHeader('Location', to); res.end(); }
function page(res, status, title, text, link = '<a href="/api/auth/login">Try again</a>') {
  res.statusCode = status; res.setHeader('Content-Type', 'text/html; charset=utf-8'); res.setHeader('Cache-Control', 'no-store'); res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
  res.end(`<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><link rel="icon" type="image/png" href="/favicon.png"><title>${title}</title><style>body{font:16px/1.5 system-ui,sans-serif;max-width:32rem;margin:15vh auto;padding:0 20px;color:#111110}h1{font-size:24px}a{color:#000000}</style><h1>${title}</h1><p>${text}</p><p>${link}</p></html>`);
}
export default async function handler(req, res) {
  if (missingSettings().length) return page(res, 503, 'Contract Builder is not set up yet', 'An administrator still needs to finish the settings.', '');
  const url = new URL(req.url, 'http://x'); const step = url.searchParams.get('step') || url.pathname.split('/').pop();
  if (step === 'login') {
    const flow = { state: rand(), nonce: rand(), verifier: rand(), to: safeReturn(url.searchParams.get('return')) };
    const challenge = Buffer.from(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(flow.verifier))).toString('base64url');
    const q = new URLSearchParams({ client_id: env.ENTRA_CLIENT_ID.trim(), response_type: 'code', response_mode: 'query', redirect_uri: callback(req), scope: 'openid profile email', state: flow.state, nonce: flow.nonce, code_challenge: challenge, code_challenge_method: 'S256' });
    return go(res, `${authority()}/oauth2/v2.0/authorize?${q}`, [cookie(FLOW, await sign(flow, 'flow', '10m'), 600)]);
  }
  if (step === 'logout') return page((res.setHeader('Set-Cookie', cookie(COOKIE, '', 0)), res), 200, 'You are signed out', 'Close this tab, or sign in again.', '<a href="/api/auth/login">Sign in</a>');
  if (step !== 'callback') return page(res, 404, 'Page not found', 'That address does not exist.', '<a href="/">Go to Contract Builder</a>');
  try {
    const flow = await open(readCookie(req.headers.cookie, FLOW), 'flow');
    if (url.searchParams.get('error')) return page(res, 403, 'Sign-in did not finish', 'Microsoft did not approve the sign-in. If this keeps happening, ask your administrator for access.');
    if (!flow || !url.searchParams.get('code') || url.searchParams.get('state') !== flow.state) return page(res, 400, 'That sign-in link has expired', 'Please start again.');
    const r = await fetch(`${authority()}/oauth2/v2.0/token`, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ client_id: env.ENTRA_CLIENT_ID.trim(), client_secret: env.ENTRA_CLIENT_SECRET, grant_type: 'authorization_code', code: url.searchParams.get('code'), redirect_uri: callback(req), code_verifier: flow.verifier }) });
    const tokens = await r.json();
    if (!r.ok || !tokens.id_token) { console.error('token exchange failed', tokens.error, String(tokens.error_description || '').slice(0, 200)); return page(res, 502, 'Sign-in did not finish', 'Microsoft refused the request. An administrator should check the client ID and secret.'); }
    jwks ??= createRemoteJWKSet(new URL(`${authority()}/discovery/v2.0/keys`));
    const tid = env.ENTRA_TENANT_ID.trim();
    const { payload } = await jwtVerify(tokens.id_token, jwks, { audience: env.ENTRA_CLIENT_ID.trim(), issuer: `${LOGIN()}/${tid}/v2.0`, algorithms: ['RS256'] });
    if (payload.nonce !== flow.nonce || payload.tid !== tid || !payload.oid) return page(res, 403, 'Sign-in did not finish', 'That account is not part of this organization.');
    // preferred_username is the work sign-in name the organization assigns; the email claim can be edited, so it is not used for admin access
    const who = { sub: payload.oid, name: String(payload.name || payload.preferred_username || ''), email: String(payload.preferred_username || '').toLowerCase() };
    await tx((c) => c.query('insert into people(id,name,email,seen_at) values($1,$2,$3,now()) on conflict(id) do update set name=excluded.name, email=excluded.email, seen_at=now()', [who.sub, who.name, who.email]));
    return go(res, safeReturn(flow.to), [cookie(COOKIE, await sign(who, 'session', '12h'), 43200), cookie(FLOW, '', 0)]);
  } catch (e) { console.error('sign-in failed', e.code || e.message); return page(res, 500, 'Sign-in did not finish', 'Something went wrong on our side. Please try again in a minute.'); }
}
