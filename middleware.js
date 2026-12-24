// Nothing on this site is served to anyone who is not signed in, including the page itself, which holds default pricing.
// The exceptions are the sign-in screen and the icon and two fonts it uses.
import { next } from '@vercel/functions';
import { missingSettings, person } from './lib/session.js';

export const config = { matcher: '/((?!api/auth|favicon\\.png$|fonts/CrimsonPro-Variable\\.woff2$|fonts/Inter-Variable\\.woff2$).*)' };

// keeps every reply out of search engines, including the ones sent to people who are not signed in
const hidden = { 'X-Robots-Tag': 'noindex, nofollow, noarchive' };

export default async function middleware(request) {
  const url = new URL(request.url);
  const missing = missingSettings();
  if (missing.length) return new Response(`<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><link rel="icon" type="image/png" href="/favicon.png"><title>Contract Builder setup</title><style>body{font:16px/1.5 system-ui,sans-serif;max-width:34rem;margin:15vh auto;padding:0 20px;color:#111110}h1{font-size:24px}</style><h1>Contract Builder is not set up yet</h1><p>These settings still need to be added in Vercel, followed by a redeploy:</p><ul>${missing.map((m) => `<li><code>${m}</code></li>`).join('')}</ul></html>`, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', ...hidden } });
  if (await person(request.headers.get('cookie'))) return next();
  const wantsPage = request.method === 'GET' && (request.headers.get('accept') || '').includes('text/html');
  if (!wantsPage) return new Response('{"code":"signed_out"}', { status: 401, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...hidden } });
  return new Response(null, { status: 302, headers: { Location: `/api/auth/welcome?return=${encodeURIComponent(url.pathname)}`, 'Cache-Control': 'no-store', ...hidden } });
}
