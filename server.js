'use strict';
/* 사슬 낚시 클라우드 세이브 서버 — 외부 의존성은 pg 하나뿐 */
const http = require('http');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { makeDb } = require('./db');

const MAX_BODY = 300 * 1024;
const SESSION_DAYS = 90;
const NAME_RE = /^[0-9A-Za-z_\-.ㄱ-ㆎ가-힣]{2,16}$/;

const sha256 = (s) => crypto.createHash('sha256').update(s).digest('hex');
const scrypt = (pw, salt) => new Promise((res, rej) => crypto.scrypt(pw, salt, 64, { N: 16384 }, (e, k) => (e ? rej(e) : res(k))));
async function hashPw(pw) {
  const salt = crypto.randomBytes(16);
  return salt.toString('hex') + ':' + (await scrypt(pw, salt)).toString('hex');
}
async function checkPw(pw, stored) {
  const [s, h] = stored.split(':');
  const k = await scrypt(pw, Buffer.from(s, 'hex'));
  const a = Buffer.from(h, 'hex');
  return a.length === k.length && crypto.timingSafeEqual(a, k);
}

function createApp(db, opts = {}) {
  const origins = (opts.origins || '').split(',').map((s) => s.trim()).filter(Boolean);
  const indexPath = opts.indexPath || path.join(__dirname, 'index.html');
  const hits = new Map(); // ip -> [timestamps]

  function limited(ip, max, windowMs) {
    const now = Date.now();
    const arr = (hits.get(ip) || []).filter((t) => now - t < windowMs);
    arr.push(now); hits.set(ip, arr);
    if (hits.size > 5000) for (const [k, v] of hits) if (!v.length || now - v[v.length - 1] > windowMs) hits.delete(k);
    return arr.length > max;
  }
  function send(res, code, obj, extra) {
    const body = JSON.stringify(obj);
    res.writeHead(code, Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, extra));
    res.end(body);
  }
  function readBody(req) {
    return new Promise((resolve, reject) => {
      if (Number(req.headers['content-length']) > MAX_BODY) { reject(Object.assign(new Error('too large'), { code: 413 })); return; }
      let size = 0; const chunks = [];
      req.on('data', (c) => {
        size += c.length;
        if (size > MAX_BODY) { reject(Object.assign(new Error('too large'), { code: 413 })); return; }
        chunks.push(c);
      });
      req.on('end', () => {
        try { resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {}); }
        catch (e) { reject(Object.assign(new Error('bad json'), { code: 400 })); }
      });
      req.on('error', reject);
    });
  }
  async function authed(req) {
    const m = /^Bearer ([0-9a-f]{64})$/.exec(req.headers.authorization || '');
    if (!m) return null;
    return db.getSessionPlayer(sha256(m[1]), SESSION_DAYS);
  }
  async function issue(player) {
    const token = crypto.randomBytes(32).toString('hex');
    await db.createSession(sha256(token), player.id);
    return { token, name: player.name };
  }
  const ipOf = (req) => ((req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket.remoteAddress || '');

  return http.createServer(async (req, res) => {
    const origin = req.headers.origin;
    const cors = {};
    if (origin && (origins.includes('*') || origins.includes(origin))) {
      cors['Access-Control-Allow-Origin'] = origin;
      cors['Vary'] = 'Origin';
      cors['Access-Control-Allow-Headers'] = 'Content-Type, Authorization';
      cors['Access-Control-Allow-Methods'] = 'GET, POST, PUT, OPTIONS';
    }
    const reply = (code, obj) => send(res, code, obj, code === 413 ? Object.assign({ Connection: 'close' }, cors) : cors);
    try {
      const url = new URL(req.url, 'http://x');
      const p = url.pathname;
      if (req.method === 'OPTIONS') { res.writeHead(204, cors); res.end(); return; }

      if (req.method === 'GET' && (p === '/' || p === '/index.html')) {
        fs.readFile(indexPath, (e, buf) => {
          if (e) { res.writeHead(404); res.end('index.html not found'); return; }
          res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
          res.end(buf);
        });
        return;
      }
      if (!p.startsWith('/api/')) { res.writeHead(404); res.end('not found'); return; }

      if (p === '/api/health' && req.method === 'GET') return reply(200, { ok: true, db: db.kind });

      if ((p === '/api/register' || p === '/api/login') && req.method === 'POST') {
        if (limited(ipOf(req) + p, 20, 10 * 60 * 1000)) return reply(429, { error: '시도가 너무 많아요. 잠시 후 다시 해주세요' });
        const b = await readBody(req);
        const name = typeof b.name === 'string' ? b.name.trim() : '', pw = typeof b.pw === 'string' ? b.pw : '';
        if (!NAME_RE.test(name)) return reply(400, { error: '닉네임은 2~16자(한글·영문·숫자·_-.)로 해주세요' });
        if (pw.length < 6 || pw.length > 100) return reply(400, { error: '비밀번호는 6자 이상으로 해주세요' });
        const lc = name.toLowerCase();
        if (p === '/api/register') {
          const player = await db.createPlayer(name, lc, await hashPw(pw));
          if (!player) return reply(409, { error: '이미 사용 중인 닉네임이에요' });
          return reply(200, await issue(player));
        }
        const row = await db.getPlayerByName(lc);
        // 존재하지 않는 계정이어도 같은 비용의 해시 계산을 하고 같은 오류를 돌려준다
        const good = row ? await checkPw(pw, row.pwHash) : (await hashPw(pw), false);
        if (!good) return reply(401, { error: '닉네임 또는 비밀번호가 맞지 않아요' });
        return reply(200, await issue(row));
      }

      if (p === '/api/logout' && req.method === 'POST') {
        const m = /^Bearer ([0-9a-f]{64})$/.exec(req.headers.authorization || '');
        if (m) await db.deleteSession(sha256(m[1]));
        return reply(200, { ok: true });
      }

      if (p === '/api/save') {
        const me = await authed(req);
        if (!me) return reply(401, { error: '로그인이 필요해요' });
        if (req.method === 'GET') {
          const s = await db.getSave(me.id);
          return s ? reply(200, s) : reply(404, { error: 'none' });
        }
        if (req.method === 'PUT') {
          if (limited(ipOf(req) + p, 120, 10 * 60 * 1000)) return reply(429, { error: '저장 요청이 너무 많아요' });
          const b = await readBody(req);
          if (!b.data || typeof b.data !== 'object' || Array.isArray(b.data)) return reply(400, { error: '잘못된 저장 데이터' });
          const force = b.force === true;
          const ver = Number.isInteger(b.version) && b.version >= 0 ? b.version : 0;
          const playtime = Math.max(0, Math.min(2e9, Math.round(Number(b.playtime) || 0)));
          const r = await db.putSave(me.id, b.data, force ? null : ver, playtime);
          if (r.ok) return reply(200, { version: r.version });
          return reply(409, Object.assign({ error: 'conflict' }, r.current || {}));
        }
      }
      return reply(404, { error: 'not found' });
    } catch (e) {
      if (e && (e.code === 413 || e.code === 400)) return reply(e.code, { error: e.code === 413 ? '데이터가 너무 커요' : '잘못된 요청' });
      console.error(e);
      return reply(500, { error: '서버 오류' });
    }
  });
}

module.exports = { createApp };

if (require.main === module) {
  (async () => {
    const url = process.env.DATABASE_URL;
    const db = await makeDb(url);
    if (!url) console.warn('[경고] DATABASE_URL 이 없어 메모리 저장소를 씁니다. 서버를 끄면 데이터가 사라져요.');
    const port = Number(process.env.PORT) || 3000;
    createApp(db, { origins: process.env.ALLOWED_ORIGIN }).listen(port, () => console.log(`사슬 낚시 서버 :${port} (${db.kind})`));
  })().catch((e) => { console.error(e); process.exit(1); });
}
