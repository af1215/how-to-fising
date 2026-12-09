'use strict';
/* 저장소 계층. DATABASE_URL 이 있으면 Neon(Postgres), 없으면 메모리(개발/테스트용). */
const crypto = require('crypto');

const SCHEMA = `
create table if not exists players (
  id bigserial primary key,
  name text not null,
  name_lc text not null unique,
  pw_hash text not null,
  created_at timestamptz not null default now()
);
create table if not exists sessions (
  token_hash text primary key,
  player_id bigint not null references players(id) on delete cascade,
  created_at timestamptz not null default now()
);
create table if not exists saves (
  player_id bigint primary key references players(id) on delete cascade,
  data jsonb not null,
  version integer not null default 1,
  playtime integer not null default 0,
  updated_at timestamptz not null default now()
);`;

function makePg(url) {
  const { Pool } = require('pg');
  const pool = new Pool({ connectionString: url, max: 5, idleTimeoutMillis: 20000 });
  const q = (text, params) => pool.query(text, params);
  const meta = (r) => ({ version: r.version, playtime: r.playtime, updatedAt: new Date(r.updated_at).getTime() });
  return {
    kind: 'postgres',
    async init() { await q(SCHEMA); },
    async getPlayerByName(lc) {
      const r = await q('select id, name, pw_hash from players where name_lc = $1', [lc]);
      return r.rows[0] ? { id: Number(r.rows[0].id), name: r.rows[0].name, pwHash: r.rows[0].pw_hash } : null;
    },
    async createPlayer(name, lc, pwHash) {
      const r = await q('insert into players (name, name_lc, pw_hash) values ($1, $2, $3) on conflict (name_lc) do nothing returning id', [name, lc, pwHash]);
      return r.rows[0] ? { id: Number(r.rows[0].id), name } : null;
    },
    async createSession(tokenHash, playerId) {
      await q('insert into sessions (token_hash, player_id) values ($1, $2)', [tokenHash, playerId]);
      await q("delete from sessions where created_at < now() - interval '90 days'");
    },
    async getSessionPlayer(tokenHash, days) {
      const r = await q(`select p.id, p.name from sessions s join players p on p.id = s.player_id
        where s.token_hash = $1 and s.created_at > now() - ($2 || ' days')::interval`, [tokenHash, String(days)]);
      return r.rows[0] ? { id: Number(r.rows[0].id), name: r.rows[0].name } : null;
    },
    async deleteSession(tokenHash) { await q('delete from sessions where token_hash = $1', [tokenHash]); },
    async getSave(pid) {
      const r = await q('select data, version, playtime, updated_at from saves where player_id = $1', [pid]);
      return r.rows[0] ? Object.assign({ data: r.rows[0].data }, meta(r.rows[0])) : null;
    },
    /* expected: 0 = 첫 저장, n = 마지막으로 본 버전, null = 강제 덮어쓰기 */
    async putSave(pid, data, expected, playtime) {
      const json = JSON.stringify(data);
      if (expected === null) {
        const r = await q(`insert into saves (player_id, data, version, playtime, updated_at) values ($1, $2::jsonb, 1, $3, now())
          on conflict (player_id) do update set data = excluded.data, version = saves.version + 1, playtime = excluded.playtime, updated_at = now()
          returning version`, [pid, json, playtime]);
        return { ok: true, version: r.rows[0].version };
      }
      let r;
      if (expected === 0) {
        r = await q(`insert into saves (player_id, data, version, playtime, updated_at) values ($1, $2::jsonb, 1, $3, now())
          on conflict (player_id) do nothing returning version`, [pid, json, playtime]);
      } else {
        r = await q(`update saves set data = $2::jsonb, version = version + 1, playtime = $3, updated_at = now()
          where player_id = $1 and version = $4 returning version`, [pid, json, playtime, expected]);
      }
      if (r.rows[0]) return { ok: true, version: r.rows[0].version };
      const cur = await q('select version, playtime, updated_at from saves where player_id = $1', [pid]);
      return { ok: false, current: cur.rows[0] ? meta(cur.rows[0]) : null };
    },
    async close() { await pool.end(); }
  };
}

function makeMem() {
  const players = new Map(), sessions = new Map(), saves = new Map();
  let nextId = 1;
  const hash = (s) => s; // 메모리에서는 그대로
  return {
    kind: 'memory',
    async init() {},
    async getPlayerByName(lc) { const p = players.get(lc); return p ? { id: p.id, name: p.name, pwHash: p.pwHash } : null; },
    async createPlayer(name, lc, pwHash) {
      if (players.has(lc)) return null;
      const p = { id: nextId++, name, pwHash }; players.set(lc, p); return { id: p.id, name };
    },
    async createSession(th, pid) { sessions.set(hash(th), { pid, at: Date.now() }); },
    async getSessionPlayer(th, days) {
      const s = sessions.get(hash(th)); if (!s || Date.now() - s.at > days * 864e5) return null;
      for (const p of players.values()) if (p.id === s.pid) return { id: p.id, name: p.name };
      return null;
    },
    async deleteSession(th) { sessions.delete(hash(th)); },
    async getSave(pid) { const s = saves.get(pid); return s ? JSON.parse(JSON.stringify(s)) : null; },
    async putSave(pid, data, expected, playtime) {
      const cur = saves.get(pid);
      const ok = expected === null || (expected === 0 && !cur) || (cur && cur.version === expected);
      if (!ok) return { ok: false, current: cur ? { version: cur.version, playtime: cur.playtime, updatedAt: cur.updatedAt } : null };
      const version = cur ? cur.version + 1 : 1;
      saves.set(pid, { data: JSON.parse(JSON.stringify(data)), version, playtime, updatedAt: Date.now() });
      return { ok: true, version };
    },
    async close() {}
  };
}

async function makeDb(url) {
  const db = url ? makePg(url) : makeMem();
  await db.init();
  return db;
}
module.exports = { makeDb, makeMem, makePg, crypto };
