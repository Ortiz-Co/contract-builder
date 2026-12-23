// Admins only: bring documents in from an export, or download a full backup.
import { tx, put, parsePath, isDoc } from '../lib/db.js';
import { guard, send, fail } from '../lib/http.js';

export default async function handler(req, res) {
  const get = req.method === 'GET';
  const who = await guard(req, res, { admin: true, write: !get }); if (!who) return;
  try {
    if (get) {
      const out = await tx(async (c) => ({
        docs: (await c.query('select path, data from docs where not deleted order by path')).rows,
        people: (await c.query('select id, name from people order by id')).rows }));
      res.setHeader('Content-Disposition', `attachment; filename="contract-builder-data-${new Date().toISOString().slice(0, 10)}.json"`);
      return send(res, 200, { format: 'contract-builder-data', version: 1, ...out });
    }
    const { docs = [], people = [], replace = false } = req.body || {};
    if (!Array.isArray(docs) || !Array.isArray(people) || docs.length > 1000) return send(res, 400, { code: 'bad_request' });
    const items = docs.map((d) => ({ p: parsePath(d && d.path), data: d && d.data }));
    if (items.some((x) => !x.p || !isDoc(x.data))) return send(res, 400, { code: 'bad_request' });
    const result = await tx(async (c) => {
      let added = 0, kept = 0;
      for (const { p, data } of items) {
        const have = (await c.query('select 1 from docs where path=$1 and not deleted', [p.path])).rowCount;
        if (have && replace !== true) { kept++; continue; }
        await put(c, p, data, who.id); added++;
      }
      for (const x of people) if (x && typeof x.id === 'string' && typeof x.name === 'string') await c.query('insert into people(id,name) values($1,$2) on conflict(id) do nothing', [x.id.slice(0, 200), x.name.slice(0, 200)]);
      return { added, kept };
    });
    send(res, 200, result);
  } catch (e) { fail(res, e); }
}
