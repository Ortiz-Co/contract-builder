import { missingSettings, person } from './session.js';

export function send(res, status, body) {
  res.statusCode = status; res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}
/** Checks setup, sign-in and, for writes, that the request came from this site. */
export async function guard(req, res, { write = false, admin = false } = {}) {
  if (missingSettings().length) { send(res, 503, { code: 'not_configured' }); return null; }
  const who = await person(req.headers.cookie);
  if (!who) { send(res, 401, { code: 'signed_out' }); return null; }
  if (write) {
    let host = ''; try { host = new URL(req.headers.origin || '').host; } catch {}
    if (req.method !== 'POST' || host !== req.headers.host || !/^application\/json/.test(req.headers['content-type'] || '')) { send(res, 400, { code: 'bad_request' }); return null; }
  }
  if (admin && !who.admin) { send(res, 403, { code: 'invalid_argument' }); return null; }
  return who;
}
export function fail(res, e) { console.error(e); send(res, 500, { code: 'unavailable' }); }
