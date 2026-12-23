// Save, change or delete one document.
import { tx, put, parsePath, canWrite, isDoc } from '../lib/db.js';
import { guard, send, fail } from '../lib/http.js';

export default async function handler(req, res) {
  const who = await guard(req, res, { write: true }); if (!who) return;
  try {
    const { op, path, data } = req.body || {}; const p = parsePath(path);
    if (!p || !['set', 'update', 'delete'].includes(op) || (op !== 'delete' && !isDoc(data))) return send(res, 400, { code: 'bad_request' });
    if (!canWrite(who, p)) return send(res, 403, { code: 'invalid_argument' });
    if (JSON.stringify(data ?? null).length > 1500000) return send(res, 413, { code: 'too_large' });
    const ok = await tx((c) => put(c, p, op === 'delete' ? null : data, who.id, { merge: op === 'update' }));
    send(res, ok ? 200 : 404, ok ? { ok: true } : { code: 'not_found' });
  } catch (e) { fail(res, e); }
}
