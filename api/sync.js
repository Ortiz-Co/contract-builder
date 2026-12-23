// Everything that changed since the browser last asked.
import { tx } from '../lib/db.js';
import { guard, send, fail } from '../lib/http.js';

export default async function handler(req, res) {
  const who = await guard(req, res); if (!who) return;
  try {
    const since = Math.max(0, parseInt(new URL(req.url, 'http://x').searchParams.get('since') || '0', 10) || 0);
    const out = await tx(async (c) => {
      const docs = (await c.query('select path, data, deleted, rev from docs where rev > $1 and ($1 > 0 or not deleted) order by rev', [since])).rows;
      const people = Object.fromEntries((await c.query('select id, name from people')).rows.map((p) => [p.id, { name: p.name }]));
      return { docs: docs.map((d) => ({ path: d.path, rev: Number(d.rev), data: d.deleted ? null : d.data })), people };
    });
    send(res, 200, { ...out, me: { id: who.id, name: who.name, admin: who.admin } });
  } catch (e) { fail(res, e); }
}
