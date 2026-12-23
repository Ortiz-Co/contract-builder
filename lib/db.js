import pg from 'pg';

let pool, ready;
function getPool() {
  pool ??= new pg.Pool({ connectionString: process.env.DATABASE_URL || process.env.POSTGRES_URL, max: 3, idleTimeoutMillis: 10000 });
  return pool;
}
const SCHEMA = `
create sequence if not exists doc_rev;
create table if not exists docs (
  path text primary key, collection text not null, id text not null,
  data jsonb, deleted boolean not null default false,
  rev bigint not null, updated_at timestamptz not null default now(), updated_by text);
create index if not exists docs_rev on docs (rev);
create table if not exists people (id text primary key, name text not null, email text, seen_at timestamptz);
create table if not exists doc_history (
  n bigserial primary key, path text not null, data jsonb, replaced_at timestamptz not null default now(), replaced_by text);`;

async function setup() {
  await tx(async (c) => { await c.query('select pg_advisory_xact_lock(727100)'); await c.query(SCHEMA); }, true);
}
export async function tx(fn, raw) {
  if (!raw) { ready ??= setup().catch((e) => { ready = undefined; throw e; }); await ready; }
  const c = await getPool().connect();
  try { await c.query('begin'); const r = await fn(c); await c.query('commit'); return r; }
  catch (e) { await c.query('rollback').catch(() => {}); throw e; }
  finally { c.release(); }
}
export const COLLECTIONS = ['settings', 'clauses', 'services', 'templates', 'contracts'];
// Same rules as the app had in Claude: everyone signed in works on contracts, admins own the library, settings and samples.
const ADMIN_CONTRACTS = new Set(['example-ortiz', 'master-draft', 'hh-sow-draft', 'expo-sample', 'example-av-sales', 'example-av-sow', 'master-av']);
export function parsePath(path) {
  const m = /^([a-z]+)\/([A-Za-z0-9_-]{1,100})$/.exec(String(path || ''));
  return m && COLLECTIONS.includes(m[1]) ? { path: m[0], collection: m[1], id: m[2] } : null;
}
export const canWrite = (who, p) => who.admin || (p.collection === 'contracts' && !ADMIN_CONTRACTS.has(p.id));
export const isDoc = (d) => !!d && typeof d === 'object' && !Array.isArray(d);

/** Write one document inside a transaction. The library, settings and anything deleted keep their earlier versions in doc_history. */
export async function put(c, p, data, by, { merge = false } = {}) {
  const old = (await c.query('select data, deleted from docs where path=$1 for update', [p.path])).rows[0];
  const live = old && !old.deleted;
  if (merge && !live) return false;
  const next = data === null ? null : merge ? { ...old.data, ...data } : data;
  if (live && (next === null || p.collection !== 'contracts')) await c.query('insert into doc_history(path,data,replaced_by) values($1,$2,$3)', [p.path, JSON.stringify(old.data), by]);
  if (next === null && !live) return true;
  await c.query(`insert into docs(path,collection,id,data,deleted,rev,updated_by) values($1,$2,$3,$4,$5,nextval('doc_rev'),$6)
    on conflict(path) do update set data=excluded.data, deleted=excluded.deleted, rev=excluded.rev, updated_at=now(), updated_by=excluded.updated_by`,
    [p.path, p.collection, p.id, next === null ? null : JSON.stringify(next), next === null, by]);
  return true;
}
