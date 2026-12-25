// 루모라 중앙 실시간 서버 (12/24 대표 "총 서버 → 가지치기")
// 모든 앱이 여기로 올리고, 여기서 연결된 앱 전부로 바로 내려보낸다.
// 1단계: 렌탈 배정 (관리자 앱 ↔ 비앤씨 정비관리 ↔ Claude 대화창)
// 로그인 확인은 기존 저장창구(Apps Script)가 한다 → 비밀번호를 여기 두지 않는다.
const SIG_OK = ['q', 'cf', 'ct', 'ac', 'ap', 'sms', 'fine', 'km', 'cu'];   // 저장창구 시트 신호 이름 (문의·커피문의·계약·계좌변경·지원·문자함·과태료·주행거리)
const GAS = 'https://script.google.com/macros/s/AKfycbwFVa9Vhkvy9W0alAbiCgUI3pTQrYkNzUs65E6aNA8Q1puRayl6XN0qNqJtBvtnlyv4/exec';
const ORIGINS = ['https://lumora.ai.kr', 'https://www.lumora.ai.kr', 'https://lumora.pages.dev'];
const okOrigin = o => !o || ORIGINS.includes(o) || /^https:\/\/[a-z0-9-]+\.lumora\.pages\.dev$/.test(o);
const cors = o => ({ 'Access-Control-Allow-Origin': okOrigin(o) && o ? o : ORIGINS[0], 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Vary': 'Origin' });

async function gas(body) {
  const r = await fetch(GAS, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), redirect: 'follow' });
  try { return await r.json(); } catch (e) { return { ok: false, err: 'gas ' + r.status }; }
}
const clean = s => String(s == null ? '' : s).slice(0, 60);
const keyOf = p => String(p || '').replace(/\s/g, '');
const enc = new TextEncoder();
const b64 = a => btoa(String.fromCharCode(...new Uint8Array(a))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const sha = async t => b64(await crypto.subtle.digest('SHA-256', enc.encode(t)));
// 로그인 정보의 지문 (같은 사람·같은 비밀번호일 때만 열쇠가 맞음)
const credOf = m => m.app === 'admin' ? 'a|' + (m.adm || '') : 'b|' + clean(m.name) + '|' + String(m.pin || '').slice(0, 80);
const TOK_DAYS = 3;
const CH = 60000;   // 저장 칸 하나에 6만 자씩 나눠 담음
// 받는 파일: 저장소의 데이터 파일(.json)만. 큰 고정 자료(정비 사전·공부·옛 문자 보관)는 뺌
const REPO = 'davidy0508-source/lumora-settle';
const ADM_FILES = ['admin/edits.json'];   // 관리자 앱이 직접 서버에 넣는 파일 (진짜 관리자 로그인만)
const gitSha = async t => { const u = enc.encode(t), hd = enc.encode('blob ' + u.length + '\0'), x = new Uint8Array(hd.length + u.length); x.set(hd); x.set(u, hd.length); return [...new Uint8Array(await crypto.subtle.digest('SHA-1', x))].map(v => v.toString(16).padStart(2, '0')).join(''); };
const FILE_OK = p => /^[a-z0-9_\-\/.]{1,120}\.json$/i.test(p) && !p.includes('..') && !/^(m\/tb\/|study\/|manual\/|money\/sms\/|news\/en\/|android\/|\.)/.test(p);

export default {
  async fetch(req, env) {
    const u = new URL(req.url), o = req.headers.get('Origin');
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors(o) });
    if (u.pathname === '/' ) return new Response('lumora hub', { headers: { 'content-type': 'text/plain' } });
    if (!okOrigin(o)) return new Response('forbidden', { status: 403 });
    const room = env.HUB.get(env.HUB.idFromName('rent'));
    // 12/24 모든 데이터: 저장소(lumora-settle)에 올라간 데이터 파일을 그대로(암호 그대로) 보관하고 바로 내려줌
    if (u.pathname.startsWith('/f/') || u.pathname === '/files') {
      if (req.method !== 'GET') return new Response('GET only', { status: 405 });
      const r = await room.fetch(req); const h = new Headers(r.headers); for (const [k, v] of Object.entries(cors(o))) h.set(k, v); h.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      return new Response(r.body, { status: r.status, headers: h });
    }
    if (u.pathname === '/put') {
      if (req.method !== 'POST' || !env.HUB_WRITE) return new Response('no', { status: 403 });
      return room.fetch(req);
    }
    // 12/24 채팅이 저장소에 올린 직후 "이 커밋 받아 가" 신호 → 서버가 깃허브에서 직접 받아 옴 (열쇠 없음: 지금 main 맨 위 커밋일 때만, 내용은 공개 저장소 그대로)
    if (u.pathname === '/pull') { if (req.method !== 'POST') return new Response('POST only', { status: 405 }); return room.fetch(req); }
    // 12/24 저장창구(구글 시트)가 바뀌면 "새로 받아라" 신호만 (내용·개인정보는 안 받음)
    if (u.pathname === '/sig') { if (req.method !== 'POST') return new Response('POST only', { status: 405 }); return room.fetch(req); }
    // 12/25 대표 "중앙서버 활용": 바이크노트 손님 묶음(내 차·정비 기록·요청·렌탈)을 한 번에. 렌탈은 서버의 관리자 렌탈 배정 그대로(바로 반영)
    if (u.pathname === '/cu') {
      if (req.method !== 'POST') return new Response('POST only', { status: 405 });
      const r = await room.fetch(req); const h = new Headers(r.headers); for (const [k, v] of Object.entries(cors(o))) h.set(k, v);
      return new Response(r.body, { status: r.status, headers: h });
    }
    // 12/25 정비소 후기·별점: 읽기는 누구나(GET), 쓰기·신고는 바이크노트 로그인 손님만(POST)
    if (u.pathname === '/rv') {
      if (req.method !== 'GET' && req.method !== 'POST') return new Response('no', { status: 405 });
      const r = await room.fetch(req); const h = new Headers(r.headers); for (const [k, v] of Object.entries(cors(o))) h.set(k, v); h.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      return new Response(r.body, { status: r.status, headers: h });
    }
    if (u.pathname === '/ws' || u.pathname === '/api') {
      const r = await room.fetch(req);
      if (u.pathname === '/api') { const h = new Headers(r.headers); for (const [k, v] of Object.entries(cors(o))) h.set(k, v); return new Response(r.body, { status: r.status, headers: h }); }
      return r;
    }
    return new Response('not found', { status: 404 });
  }
};

export class Hub {
  constructor(ctx, env) { this.ctx = ctx; this.env = env; this.cache = null; try { ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('{"t":"ping"}', '{"t":"pong"}')); } catch (e) {} }

  async load() {
    if (!this.cache) {
      const g = await this.ctx.storage.get(['list', 'free', 'pend', 'ver', 'at']);
      this.cache = { list: g.get('list') || [], free: g.get('free') || [], pend: g.get('pend') || {}, ver: g.get('ver') || 0, at: g.get('at') || 0 };
    }
    return this.cache;
  }
  async save(c) { c.ver++; c.at = Date.now(); await this.ctx.storage.put({ list: c.list, free: c.free, pend: c.pend, ver: c.ver, at: c.at }); }
  view(c) { return { t: 'state', list: c.list, pend: Object.values(c.pend), ver: c.ver, at: c.at }; }
  broadcast(c) {
    const sg = JSON.stringify({ t: 'f', c: [{ p: 'sig/rent', h: String(c.at || Date.now()) }] });
    for (const ws of this.ctx.getWebSockets()) { const a = ws.deserializeAttachment() || {}; if (a.watch && !a.role) { try { ws.send(sg); } catch (e) {} } }
    const msg = JSON.stringify(this.view(c));
    for (const ws of this.ctx.getWebSockets()) { const a = ws.deserializeAttachment() || {}; if (a.role) { try { ws.send(msg); } catch (e) {} } }
  }

  // 로그인 확인 (저장창구가 판정). 관리자 = 관리자 비밀번호 해시, 비앤씨 = 이름 + 개인 비밀번호
  async key() {
    if (!this.hk) {
      let raw = await this.ctx.storage.get('sk');
      if (!raw) { raw = b64(crypto.getRandomValues(new Uint8Array(32))); await this.ctx.storage.put('sk', raw); }
      this.hk = await crypto.subtle.importKey('raw', enc.encode(raw), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
    }
    return this.hk;
  }
  async sign(body) { return b64(await crypto.subtle.sign('HMAC', await this.key(), enc.encode(body))); }
  async makeTok(r, m) {
    const body = b64(enc.encode(JSON.stringify({ r: r.role, w: r.who, a: r.admin ? 1 : 0, c: await sha(credOf(m)), e: Date.now() + TOK_DAYS * 864e5 })));
    return body + '.' + await this.sign(body);
  }
  async checkTok(m) {
    const [body, sig] = String(m.tok || '').split('.');
    if (!body || !sig || sig !== await this.sign(body)) return null;
    let p; try { p = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(body.replace(/-/g, '+').replace(/_/g, '/')), ch => ch.charCodeAt(0)))); } catch (e) { return null; }
    if (!p || p.e < Date.now() || p.c !== await sha(credOf(m))) return null;
    if ((m.app === 'admin') !== (p.r === 'admin')) return null;
    return { role: p.r, who: p.w, admin: !!p.a };
  }

  async auth(m) {
    if (m.tok) { const r = await this.checkTok(m); if (r) return { ...r, fast: true }; if (m.app === 'admin' && (!Array.isArray(m.list) || !m.list.length)) return null; }
    if (m.app === 'admin' && /^[0-9a-f]{64}$/.test(m.adm || '')) {
      // 확인은 저장창구 rentpush 로 함 → 반드시 지금 목록·빈 차를 같이 보냄 (빈 값으로 덮어쓰기 방지)
      if (!Array.isArray(m.list) || !m.list.length || !Array.isArray(m.free)) return null;
      const j = await gas({ act: 'rentpush', adm: m.adm, list: this.normList(m.list).map(({ t, ...x }) => x), free: m.free.slice(0, 100) });
      return j && j.ok ? { role: 'admin', who: '관리자' } : null;
    }
    if (m.app === 'bnc' && m.name && m.pin) {
      const j = await gas({ act: 'login', name: clean(m.name), pin: String(m.pin).slice(0, 80) });
      return j && j.ok ? { role: 'bnc', who: clean(m.name), admin: !!j.admin } : null;
    }
    return null;
  }

  normList(L) {
    return (Array.isArray(L) ? L : []).slice(0, 200).map(x => ({ k: keyOf(x.k || x.p), p: clean(x.p), u: clean(x.u), ph: String(x.ph || '').replace(/\D/g, '').slice(0, 11), s: String(x.s || '').slice(0, 10), m: clean(x.m), y: clean(x.y), t: +x.t || 0 })).filter(x => x.k);
  }

  // 메시지 처리 (웹소켓·HTTP 공통). a = 로그인된 사람
  async handle(a, m) {
    const c = await this.load();
    if (m.t === 'get') return this.view(c);
    if (m.t === 'list' && a.role === 'admin') {
      c.list = this.normList(m.list); if (Array.isArray(m.free)) c.free = m.free.slice(0, 100);
      // 관리자 값이 비앤씨 대기 수정과 같아졌거나 더 새로우면 대기 수정 정리
      for (const [id, p] of Object.entries(c.pend)) { const x = c.list.find(y => y.k === p.k); if (x && ((x.u === p.u && x.ph === p.ph && x.s === p.s) || x.t >= p.at)) delete c.pend[id]; }
      await this.save(c);
      if (!m.skipGas && m.adm) this.ctx.waitUntil(gas({ act: 'rentpush', adm: m.adm, list: c.list, free: c.free }));
      this.broadcast(c); return { t: 'ok', ver: c.ver };
    }
    if (m.t === 'edit' && (a.role === 'admin' || (a.role === 'bnc' && a.admin))) {
      const k = keyOf(m.k); if (!k) return { t: 'err', err: '번호판 없음' };
      const id = k + ':' + (+m.at || Date.now());
      c.pend[id] = { id, k, u: clean(m.u), ph: String(m.ph || '').replace(/\D/g, '').slice(0, 11), s: String(m.s || '').slice(0, 10), at: +m.at || Date.now(), by: a.who + (m.src ? ' · ' + clean(m.src) : ''), pu: clean(m.pu), pph: String(m.pph || '').replace(/\D/g, '').slice(0, 11), ps: String(m.ps || '').slice(0, 10) };   // pu·pph·ps = 비앤씨가 바꾸기 전에 본 값 (충돌 확인용, 12/24)
      // 같은 차의 옛 대기 수정은 지움 (마지막 저장 우선)
      for (const [j, p] of Object.entries(c.pend)) if (j !== id && p.k === k && p.at <= c.pend[id].at) delete c.pend[j];
      await this.save(c); this.broadcast(c); return { t: 'ok', id, ver: c.ver };
    }
    // 12/24 20:1x 관리자 앱 수정(edits.json)을 깃허브 저장이 끝나자마자 바로 서버로 (예전: 깃허브 → 1분 뒤 워크플로). 해시는 git 방식이라 나중 워크플로는 같은 파일로 보고 건너뜀
    if (m.t === 'file' && a.role === 'admin') {
      const p = String(m.p || ''), d = String(m.d == null ? '' : m.d);
      if (!ADM_FILES.includes(p) || !d || d.length > 8e6) return { t: 'err', err: '파일' };
      const h = await gitSha(d); if (m.h && m.h !== h) return { t: 'err', err: '해시' };
      const r = await this.putFiles({ files: [{ p, h, d }] }); return { ...r, h };
    }
    if (m.t === 'stats' && a.role === 'admin') return this.stSum();
    if (m.t === 'ston' && a.role === 'admin') { this.sOn = !!m.on; await this.ctx.storage.put('ston', this.sOn ? 1 : 0); return { t: 'ok', on: this.sOn }; }
    if (m.t === 'ack' && a.role === 'admin') {
      for (const id of (m.ids || [])) delete c.pend[id];
      await this.save(c); this.broadcast(c); return { t: 'ok', ver: c.ver };
    }
    return { t: 'err', err: '권한 없음' };
  }

  // ── 데이터 파일 (모든 앱 공통) ──
  // 12/25 요청 횟수 제한 (IP별, 서버 메모리). 우리 자동화가 쓰는 양보다 훨씬 넉넉하게 — 이상하게 많은 요청만 막음
  lim(ip, k, max, win) {
    const now = Date.now(); this.rl = this.rl || new Map(); const key = k + '|' + ip;
    let x = this.rl.get(key); if (!x || now - x.t > win) { x = { t: now, n: 0 }; this.rl.set(key, x); }
    x.n++;
    if (this.rl.size > 5000) for (const [kk, v] of this.rl) if (now - v.t > 600000) this.rl.delete(kk);
    return x.n > max;
  }
  isBad(ip) { const x = this.rl && this.rl.get('bad|' + ip); return !!x && Date.now() - x.t <= 600000 && x.n >= 20; }
  bad(ip) { this.lim(ip, 'bad', 20, 600000); }
  async fidx() { if (!this.fi) this.fi = (await this.ctx.storage.get('fidx')) || {}; return this.fi; }
  async putFiles(m) {
    const idx = await this.fidx(), ch = [];
    for (const f of (Array.isArray(m.files) ? m.files : []).slice(0, 80)) {
      const p = String(f.p || ''); if (!FILE_OK(p)) continue;
      if (f.del) { const o = idx[p]; if (o) { const ks = []; for (let i = 0; i < o.n; i++) ks.push('f:' + p + ':' + i); await this.ctx.storage.delete(ks); delete idx[p]; ch.push({ p, h: '' }); } continue; }
      const d = String(f.d == null ? '' : f.d); if (d.length > 8e6) continue;
      const h = String(f.h || '').slice(0, 64); if (idx[p] && idx[p].h === h) continue;
      const n = Math.max(1, Math.ceil(d.length / CH)), put = {};
      for (let i = 0; i < n; i++) put['f:' + p + ':' + i] = d.slice(i * CH, (i + 1) * CH);
      const old = idx[p];
      await this.ctx.storage.put(put);
      if (old && old.n > n) { const ks = []; for (let i = n; i < old.n; i++) ks.push('f:' + p + ':' + i); await this.ctx.storage.delete(ks); }
      idx[p] = { h, n, at: Date.now(), z: d.length }; ch.push({ p, h });
    }
    if (ch.length) { await this.ctx.storage.put('fidx', idx); this.fcache = {}; const msg = JSON.stringify({ t: 'f', c: ch });
      for (const ws of this.ctx.getWebSockets()) { const a = ws.deserializeAttachment() || {}; if (a.watch || a.role) { try { ws.send(msg); } catch (e) {} } } }
    return { t: 'ok', changed: ch.length };
  }
  // 저장소 main 맨 위 커밋의 파일만 받음 (옛 커밋·다른 갈래로 되돌리기 막음). 깃허브 조회가 막히면 그냥 건너뜀 → 워크플로(약 20초)가 넣음
  // 올린 커밋이 지금 main 맨 위일 때만 넣음 (옛 커밋으로 되돌리기 막음). 다르거나 못 받으면 건너뜀 → 워크플로(약 20초)가 넣음
  async pull(m) {
    const sha = String(m && m.sha || ''); if (!/^[0-9a-f]{40}$/.test(sha)) return { t: 'err', err: 'sha' };
    const paths = [...new Set((Array.isArray(m.paths) ? m.paths : []).map(String))].filter(p => FILE_OK(p)).slice(0, 20); if (!paths.length) return { t: 'ok', changed: 0 };
    const now = Date.now(); if (now - (this.pullAt || 0) < 1500) return { t: 'skip', why: 'busy' }; this.pullAt = now;
    let head = '';  // 지금 main 맨 위 커밋 (git 주소로 확인: 캐시 없음)
    try { const r = await fetch('https://github.com/' + REPO + '.git/info/refs?service=git-upload-pack', { headers: { 'User-Agent': 'git/2.40 lumora-hub' }, cf: { cacheTtl: 0 } });
      const x = r.ok ? (await r.text()).match(/([0-9a-f]{40}) refs\/heads\/main/) : null; head = x ? x[1] : ''; } catch (e) {}
    if (!head) return { t: 'skip', skip: paths.length, why: 'head' };
    if (head !== sha) return { t: 'skip', skip: paths.length, why: 'old' };
    const raw = async p => { try { const r = await fetch('https://raw.githubusercontent.com/' + REPO + '/' + sha + '/' + p.split('/').map(encodeURIComponent).join('/'), { headers: { 'User-Agent': 'lumora-hub' } }); return r.ok ? await r.text() : null; } catch (e) { return null; } };
    const files = [], skip = [];
    await Promise.all(paths.map(async p => { const a = await raw(p);
      if (a == null || a.length > 8e6) { skip.push(a == null ? 'x' : 'big'); return; } files.push({ p, d: a, h: await gitSha(a) }); }));
    const r = files.length ? await this.putFiles({ files }) : { t: 'ok', changed: 0 };
    return { ...r, skip: skip.length, why: skip.join('') };
  }
  // ── 바이크노트 손님 묶음 (12/25) ──
  // 열쇠 확인은 저장창구(cu_all)가 한다. 확인된 묶음은 손님 열쇠(tok)+서버 비밀로 만든 열쇠로 암호화해서 보관 → 열쇠 없이는 찾지도 읽지도 못함
  async cuKey(phone, tok) {
    let raw = await this.ctx.storage.get('sk'); if (!raw) { await this.key(); raw = await this.ctx.storage.get('sk'); }
    const d = await crypto.subtle.digest('SHA-256', enc.encode('cuk|' + phone + '|' + tok + '|' + raw));
    return crypto.subtle.importKey('raw', d, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
  }
  async cuGen() { if (this.cuG == null) this.cuG = (await this.ctx.storage.get('cugen')) || 0; return this.cuG; }
  async cuFetch(phone, tok, name, id, k, bg) {
    const j = await gas({ act: 'cu_all', phone, cname: name, tok, bg: bg ? 1 : 0 });   // bg = 손님이 연 게 아님(최근 접속 안 바꿈)
    if (!j || !j.ok) return j || { ok: false, err: '연결' };
    const b = { hs: String(j.hs || ''), nm: clean(j.nm), bike: String(j.bike || ''), jobs: Array.isArray(j.jobs) ? j.jobs : [], reqs: Array.isArray(j.reqs) ? j.reqs : [], rent: Array.isArray(j.rent) ? j.rent : [] };
    const iv = crypto.getRandomValues(new Uint8Array(12)), at = Date.now();
    const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, enc.encode(JSON.stringify(b)));
    const d = b64(ct); if (d.length < 1.2e5) await this.ctx.storage.put('cu:' + id, { iv: b64(iv), d, at });
    try { await this.stPut(b); } catch (e) {}
    return { ok: true, b, at };
  }
  rentFor(list, phone, nm, sup) {
    const kp = s => String(s || '').replace(/\s/g, ''), n = kp(nm), tel = /^01\d{8,9}$/.test(phone), byP = {};
    (sup || []).forEach(o => { if (o && o.plate) byP[kp(o.plate)] = o; });
    if (!list || !list.length) return sup || [];
    return list.filter(x => x.u && ((x.ph && x.ph === phone) || (tel && !x.ph && n.length >= 2 && kp(x.u) === n)))
      .map(x => { const o = byP[x.k] || {}; return Object.assign({}, o, { plate: x.p || o.plate || '', model: x.m || o.model || '', year: x.y || o.year || '', start: x.s || o.start || '' }); });
  }
  async cu(m, ip) {
    const phone = String(m && m.phone || '').replace(/\D/g, ''), tok = String(m && m.tok || ''), name = clean(m && m.cname).slice(0, 20);
    if (!/^(01\d{8,9}|00\d{12})$/.test(phone) || !/^[0-9a-f]{32}$/.test(tok)) { this.bad(ip); return { ok: false, err: '다시 로그인해 주세요', relogin: true }; }
    const id = await sha('cu|' + phone + '|' + tok), k = await this.cuKey(phone, tok), gen = await this.cuGen();
    let e = await this.ctx.storage.get('cu:' + id), b = null, at = 0;
    if (e) { try { const iv = Uint8Array.from(atob(e.iv.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)), ct = Uint8Array.from(atob(e.d.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
      b = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, k, ct))); at = e.at; } catch (x) { b = null; } }
    let src = 'hub';
    let stale = 0;
    if (b && at <= gen && !m.fresh) stale = 1;   // 12/25 대표 "내 렌탈정보 불러오기가 늦다": 'cu' 신호는 손님 누구든 저장하면 올라감 → 보관본을 바로 주고, 앱이 뒤에서 fresh 로 다시 받음 (보관본이 풀렸다 = 열쇠 맞음)
    else if (!b || at <= gen) {   // 처음이거나 손님 쪽이 바뀐 뒤 → 저장창구에서 새로
      const r = await this.cuFetch(phone, tok, name, id, k, !!m.bg);
      if (r.ok) { b = r.b; at = r.at; src = 'gas'; }
      else if (!b) { if (r.relogin) this.bad(ip); return r; }
    } else if (Date.now() - at > 6e5) this.ctx.waitUntil(this.cuFetch(phone, tok, name, id, k, 1).catch(() => {}));   // 10분 넘으면 뒤에서 새로
    if (m.st === 'off' || m.st === 'on') await this.stOpt(b.hs, m.st === 'off');
    const okh = /^[0-9a-f]{16}$/.test(b.hs || ''), st = okh && (await this.ctx.storage.get('sto:' + await this.stPid(b.hs))) ? 0 : 1;
    // 홍보 연락 선택 동의 (제22조①7호·⑤, 12/25 대표 "구글 로그인 때 동의") — 손님 지문(hs)별 동의 여부·시각 기록
    let mk = null; if (okh) { if (m.mk === 0 || m.mk === 1) { mk = { v: m.mk, at: Date.now() }; await this.ctx.storage.put('mk:' + b.hs, mk); } else mk = (await this.ctx.storage.get('mk:' + b.hs)) || null; }
    const c = await this.load();
    return { ok: true, st, mk: mk ? mk.v : -1, hs: b.hs, bike: b.bike, jobs: b.jobs, reqs: b.reqs, rent: this.rentFor(c.list, phone, b.nm, b.rent), at, src, stale };
  }

  // ── 정비소 후기·별점 (12/25 대표 승인 시안) ──
  // 이 앱에 그 정비소 정비 기록이 있는 로그인 손님만 · 정비소마다 1명 1개(다시 쓰면 바뀜) · 이름·전화 없이 "기종 타는 손님" · 글 속 전화번호·링크는 가림 · 신고 3번이면 숨김
  async rvAll() { if (!this.rvS) this.rvS = (await this.ctx.storage.get('rvsum')) || {}; return this.rvS; }
  rvSum(L) { const v = L.filter(r => !r.h); if (!v.length) return null; const t = {}; v.forEach(r => (r.tg || []).forEach(g => { t[g] = (t[g] || 0) + 1; }));
    const q = v.filter(r => r.qj === 'ok' || r.qj === 'hi'); return { n: v.length, s: Math.round(v.reduce((a, r) => a + r.s, 0) / v.length * 10) / 10, t, q: q.length, qo: q.filter(r => r.qj === 'ok').length }; }
  async rvOne(n) { const sk = keyOf(n).slice(0, 40); if (!sk) return { ok: false }; const L = (await this.ctx.storage.get('rv:' + sk)) || [];
    return { ok: true, sum: this.rvSum(L), list: L.filter(r => !r.h).sort((a, b) => b.at - a.at).slice(0, 60).map(r => ({ id: r.id, s: r.s, tg: r.tg, tx: r.tx, md: r.md, it: r.it, d: r.d, qj: r.qj || '', at: r.at })) }; }
  async rvSave(sk, L) { L = L.slice(-300); await this.ctx.storage.put('rv:' + sk, L); const S = await this.rvAll(), x = this.rvSum(L); if (x) S[sk] = x; else delete S[sk]; await this.ctx.storage.put('rvsum', S); }
  async rvBundle(m, ip, need) {
    const phone = String(m && m.phone || '').replace(/\D/g, ''), tok = String(m && m.tok || ''), name = clean(m && m.cname).slice(0, 20);
    if (!/^(01\d{8,9}|00\d{12})$/.test(phone) || !/^[0-9a-f]{32}$/.test(tok)) { this.bad(ip); return { r: { ok: false, err: '다시 로그인해 주세요', relogin: true } }; }
    const id = await sha('cu|' + phone + '|' + tok), k = await this.cuKey(phone, tok); let b = null; const e = await this.ctx.storage.get('cu:' + id);
    if (e) { try { const dc = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)); b = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: dc(e.iv) }, k, dc(e.d)))); } catch (x) { b = null; } }
    if (!b || (need && !need(b))) { const r = await this.cuFetch(phone, tok, name, id, k, 1); if (!r.ok) { if (r.relogin) this.bad(ip); return { r }; } b = r.b; }
    if (!/^[0-9a-f]{16}$/.test(b.hs || '')) return { r: { ok: false, err: '다시 로그인해 주세요', relogin: true } };
    return { b, pid: (await this.stPid(b.hs)).slice(0, 14) };
  }
  async rvPost(m, ip) {
    const op = String(m && m.op || ''), sk = keyOf(m && m.shop).slice(0, 40);
    if (op === 'adel') { if (!this.env.HUB_WRITE || m.w !== this.env.HUB_WRITE) { this.bad(ip); return { ok: false }; } const L = (await this.ctx.storage.get('rv:' + sk)) || []; const r = L.find(x => x.id === m.id); if (!r) return { ok: false, err: '없음' }; r.h = 1; await this.rvSave(sk, L); return { ok: true }; }
    if (!sk) return { ok: false, err: '정비소를 확인해 주세요' };
    const bk = b => { try { return JSON.parse(b.bike || '{}') || {}; } catch (e) { return {}; } };
    const mine = b => (Array.isArray(bk(b).hist) ? bk(b).hist : []).filter(h => h && keyOf(h.shop) === sk);
    const A = await this.rvBundle(m, ip, op === 'add' ? b => mine(b).length > 0 : null); if (A.r) return A.r;
    const L = (await this.ctx.storage.get('rv:' + sk)) || [];
    if (op === 'my') { const r = L.find(x => x.p === A.pid && !x.h); return { ok: true, can: mine(A.b).length > 0, my: r ? { s: r.s, tg: r.tg, tx: r.tx } : null }; }
    if (op === 'del') { const n = L.filter(x => x.p !== A.pid); if (n.length !== L.length) await this.rvSave(sk, n); return { ok: true }; }
    if (op === 'rp') { const r = L.find(x => x.id === m.id); if (!r) return { ok: false, err: '없는 후기예요' }; if (r.p === A.pid) return { ok: false, err: '내 후기예요' };
      r.rp = r.rp || []; if (!r.rp.includes(A.pid)) r.rp.push(A.pid); if (r.rp.length >= 3) r.h = 1; await this.rvSave(sk, L); return { ok: true }; }
    if (op !== 'add') return { ok: false, err: '형식' };
    const H = mine(A.b); if (!H.length) return { ok: false, err: '이 정비소 정비 기록을 먼저 저장해 주세요', need: 1 };
    const s = Math.round(+m.s); if (!(s >= 1 && s <= 5)) return { ok: false, err: '별점을 골라 주세요' };
    const TG = ['ok', 'ex', 'fa', 'ki', 're', 'hi', 'sl'], tg = [...new Set((Array.isArray(m.tg) ? m.tg : []).map(String).filter(g => TG.includes(g)))];
    const tx = String(m.tx || '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 300)
      .replace(/https?:\/\/\S+|www\.\S+/gi, '(링크 가림)').replace(/(?:\+?\d[\d\s\-.]{6,}\d)/g, '(번호 가림)').replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '(메일 가림)').slice(0, 200);
    const h = H.find(x => x.id === m.hid) || H.slice().sort((a, b) => String(b.d || '').localeCompare(String(a.d || '')))[0];
    const it = (Array.isArray(h.items) ? h.items : []).slice(0, 4).map(x => clean(x).slice(0, 24)).filter(Boolean);
    const old = L.find(x => x.p === A.pid), rest = L.filter(x => x.p !== A.pid);
    const rid = old && old.id || b64(crypto.getRandomValues(new Uint8Array(6)));
    rest.push({ id: rid, p: A.pid, s, tg, tx, md: clean(bk(A.b).model).slice(0, 20), it, d: /^\d{4}-\d{2}/.test(String(h.d || '')) ? String(h.d).slice(0, 7) : '', qj: ['ok', 'hi'].includes(h.qj) ? h.qj : '', at: Date.now(), rp: old && old.rp || [], h: old && old.h || 0 });
    await this.rvSave(sk, rest); return { ok: true, sum: this.rvSum(rest) };
  }

  // ── 손님 통계 장부 (12/25 대표 "손님데이터를 쌓고 싶은거지") ──
  // 이름·전화·번호판·메모 없이 기종·연식·km·교체·정비 항목·가격·정비소만. 가명 번호(pid)는 저장창구 손님 지문(hs)+서버 비밀로 만듦 → 서버 비밀 없이는 사람을 못 찾음(개인정보 보호법 제28조의2·28조의4)
  async stKey() { if (!this.sK) { let raw = await this.ctx.storage.get('sk'); if (!raw) { await this.key(); raw = await this.ctx.storage.get('sk'); } this.sK = await crypto.subtle.importKey('raw', await crypto.subtle.digest('SHA-256', enc.encode('stk|' + raw)), { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']); this.sR = raw; } return this.sK; }
  async stPid(hs) { await this.stKey(); return (await sha('pid|' + hs + '|' + this.sR)).slice(0, 22); }
  async stOn() { if (this.sOn == null) { const v = await this.ctx.storage.get('ston'); this.sOn = v == null ? true : !!v; } return this.sOn; }   // 12/25 처리방침 고친 뒤 기본 켬, 관리자 t:'ston' 으로 끌 수 있음
  async stGet(pid) { const e = await this.ctx.storage.get('st:' + pid); if (!e) return null; try { const k = await this.stKey(), u = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)); return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: u(e.iv) }, k, u(e.d)))); } catch (x) { return null; } }
  stRec(b, prev) {
    let bk = {}; try { bk = JSON.parse(b.bike || '{}') || {}; } catch (e) { bk = {}; }
    const mon = d => { const s = String(d || ''); return /^\d{4}-\d{2}/.test(s) ? s.slice(0, 7) : ''; }, num = v => { const n = +v; return isFinite(n) && n >= 0 && n < 1e7 ? Math.round(n) : 0; };
    const it = a => (Array.isArray(a) ? a : []).slice(0, 30).map(x => clean(x && typeof x === 'object' ? (x.n || x.name || x.t || '') : x).slice(0, 30)).filter(Boolean);
    const now = Date.now(), m0 = new Date(now + 324e5).toISOString().slice(0, 7);
    const last = {}; for (const [k, v] of Object.entries(bk.last && typeof bk.last === 'object' ? bk.last : {}).slice(0, 60)) last[clean(k).slice(0, 30)] = num(v);
    const kml = Object.assign({}, prev && prev.kml || {}); if (num(bk.km)) kml[m0] = num(bk.km);
    const ks = Object.keys(kml).sort(); while (ks.length > 120) delete kml[ks.shift()];
    return { v: 1, model: clean(bk.model).slice(0, 40), year: clean(bk.year).slice(0, 10), use: clean(bk.use).slice(0, 10), km: num(bk.km), last, kml,
      hist: (Array.isArray(bk.hist) ? bk.hist : []).slice(-200).map(h => ({ d: mon(h && h.d), km: num(h && h.km), shop: clean(h && h.shop).slice(0, 40), items: it(h && h.items), cost: num(h && h.cost) })),
      bn: (Array.isArray(b.jobs) ? b.jobs : []).slice(0, 10).map(x => ({ model: clean(x && x.model).slice(0, 40), year: clean(x && x.year).slice(0, 10), jobs: (Array.isArray(x && x.jobs) ? x.jobs : []).slice(-100).map(j => ({ d: mon(j && j.d), km: num(j && j.km), items: it(j && (j.it || j.items)), cost: num(j && j.cost) })) })),
      first: prev && prev.first || m0, at: now };
  }
  async stPut(b) {
    if (!b || !/^[0-9a-f]{16}$/.test(b.hs || '') || !(await this.stOn())) return;
    const pid = await this.stPid(b.hs); if (await this.ctx.storage.get('sto:' + pid)) return;
    const r = this.stRec(b, await this.stGet(pid)), k = await this.stKey(), iv = crypto.getRandomValues(new Uint8Array(12));
    const d = b64(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, enc.encode(JSON.stringify(r)))); if (d.length > 1.2e5) return;
    await this.ctx.storage.put('st:' + pid, { iv: b64(iv), d });
    const ix = (await this.ctx.storage.get('stidx')) || []; if (!ix.includes(pid)) { ix.push(pid); await this.ctx.storage.put('stidx', ix); }
  }
  async stOpt(hs, off) {
    if (!/^[0-9a-f]{16}$/.test(hs || '')) return;
    const pid = await this.stPid(hs);
    if (off) { await this.ctx.storage.put('sto:' + pid, 1); await this.ctx.storage.delete('st:' + pid); const ix = ((await this.ctx.storage.get('stidx')) || []).filter(x => x !== pid); await this.ctx.storage.put('stidx', ix); }
    else await this.ctx.storage.delete('sto:' + pid);
  }
  // 관리자용 묶음 통계 (사람 단위 기록은 내보내지 않음)
  async stSum() {
    const ix = (await this.ctx.storage.get('stidx')) || [], M = {}, I = {}, S = {};
    const add = (o, k, v) => { const x = o[k] || (o[k] = { n: 0, s: 0 }); x.n++; x.s += v; };
    for (const pid of ix) {
      const r = await this.stGet(pid); if (!r) continue;
      const md = r.model || (r.bn[0] && r.bn[0].model) || '모름', m = M[md] || (M[md] = { n: 0, km: 0, kmN: 0 }); m.n++; if (r.km) { m.km += r.km; m.kmN++; }
      const ev = [...r.hist.map(h => ({ ...h, shop: h.shop || '기타' })), ...r.bn.flatMap(x => x.jobs.map(j => ({ ...j, shop: '비앤씨모터스' })))].filter(e => e.items.length).sort((a, b) => a.km - b.km), lastKm = {};
      for (const e of ev) { S[e.shop] = (S[e.shop] || 0) + 1; for (const t of e.items) { const key = md + '|' + t; if (e.cost && e.items.length === 1) add(I, key + '|원', e.cost); if (lastKm[t] != null && e.km > lastKm[t]) add(I, key + '|km', e.km - lastKm[t]); if (e.km) lastKm[t] = e.km; } }
    }
    const items = {}; for (const [k, x] of Object.entries(I)) { const [md, t, u] = k.split('|'); const o = items[md + '|' + t] || (items[md + '|' + t] = { model: md, item: t }); o[u === 'km' ? 'gapKm' : 'cost'] = Math.round(x.s / x.n); o[u === 'km' ? 'gapN' : 'costN'] = x.n; }
    return { t: 'ok', on: await this.stOn(), people: ix.length, models: Object.entries(M).map(([k, m]) => ({ model: k, n: m.n, avgKm: m.kmN ? Math.round(m.km / m.kmN) : 0 })).sort((a, b) => b.n - a.n), items: Object.values(items), shops: S };
  }

  fmap(idx) { const o = {}; for (const [p, x] of Object.entries(idx)) o[p] = x.h; return o; }
  async getFile(p) {
    const idx = await this.fidx(), x = idx[p]; if (!x) return null;
    this.fcache = this.fcache || {}; const ck = p + '|' + x.h; if (this.fcache[ck]) return this.fcache[ck];
    const ks = []; for (let i = 0; i < x.n; i++) ks.push('f:' + p + ':' + i);
    const g = await this.ctx.storage.get(ks); let d = ''; for (const k of ks) { const v = g.get(k); if (v == null) return null; d += v; }
    const sz = Object.values(this.fcache).reduce((a, v) => a + v.length, 0); if (sz + d.length > 2e7) this.fcache = {};
    this.fcache[ck] = d; return d;
  }

  async fetch(req) {
    const u = new URL(req.url), ip = req.headers.get('CF-Connecting-IP') || 'x';
    const tooMany = () => new Response('too many', { status: 429, headers: { 'retry-after': '60' } });
    if ((u.pathname === '/files' || u.pathname.startsWith('/f/')) && this.lim(ip, 'get', 3000, 60000)) return tooMany();
    if (u.pathname === '/sig' && this.lim(ip, 'sig', 600, 60000)) return tooMany();
    if (u.pathname === '/pull' && this.lim(ip, 'pull', 60, 60000)) return tooMany();
    if ((u.pathname === '/put' || u.pathname === '/api') && (this.isBad(ip) || this.lim(ip, u.pathname, 300, 60000))) return tooMany();
    if (u.pathname === '/files') return Response.json(this.fmap(await this.fidx()), { headers: { 'cache-control': 'no-store' } });
    if (u.pathname.startsWith('/f/')) {
      const p = decodeURIComponent(u.pathname.slice(3)); if (!FILE_OK(p)) return new Response('not found', { status: 404 });
      const d = await this.getFile(p); if (d == null) return new Response('not found', { status: 404 });
      return new Response(d, { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': u.searchParams.get('h') ? 'public, max-age=31536000, immutable' : 'no-store' } });
    }
    if (u.pathname === '/cu') {
      if (this.lim(ip, 'cu', 240, 60000) || this.isBad(ip)) return tooMany();
      let m; try { m = await req.json(); } catch (e) { return Response.json({ ok: false, err: '형식' }, { status: 400 }); }
      return Response.json(await this.cu(m, ip), { headers: { 'cache-control': 'no-store' } });
    }
    if (u.pathname === '/rv') {
      if (req.method === 'GET') { if (this.lim(ip, 'rvg', 600, 60000)) return tooMany(); const n = u.searchParams.get('n');
        return Response.json(n ? await this.rvOne(n) : { ok: true, s: await this.rvAll() }, { headers: { 'cache-control': n ? 'no-store' : 'public, max-age=30' } }); }
      if (this.lim(ip, 'rvp', 30, 60000) || this.isBad(ip)) return tooMany();
      let m; try { m = await req.json(); } catch (e) { return Response.json({ ok: false, err: '형식' }, { status: 400 }); }
      return Response.json(await this.rvPost(m, ip), { headers: { 'cache-control': 'no-store' } });
    }
    if (u.pathname === '/sig') {
      let m; try { m = await req.json(); } catch (e) { return Response.json({ t: 'err' }, { status: 400 }); }
      const k = String(m && m.k || ''); if (!SIG_OK.includes(k)) return Response.json({ t: 'err' }, { status: 400 });
      this.sigAt = this.sigAt || {}; const now = Date.now(); if (now - (this.sigAt[k] || 0) < 300) return Response.json({ t: 'ok', skip: 1 });
      if (k === 'cu') { this.cuG = now; await this.ctx.storage.put('cugen', now); }
      this.sigAt[k] = now; const msg = JSON.stringify({ t: 'f', c: [{ p: 'sig/' + k, h: String(now) }] });
      for (const ws of this.ctx.getWebSockets()) { const a = ws.deserializeAttachment() || {}; if (a.watch || a.role) { try { ws.send(msg); } catch (e) {} } }
      return Response.json({ t: 'ok' });
    }
    if (u.pathname === '/pull') {
      let m; try { m = await req.json(); } catch (e) { return Response.json({ t: 'err' }, { status: 400 }); }
      return Response.json(await this.pull(m));
    }
    if (u.pathname === '/put') {
      let m; try { m = await req.json(); } catch (e) { return Response.json({ t: 'err' }, { status: 400 }); }
      if (!m || typeof m.w !== 'string' || m.w !== this.env.HUB_WRITE) { this.bad(ip); return Response.json({ t: 'err', err: '열쇠' }, { status: 403 }); }
      return Response.json(await this.putFiles(m));
    }
    if (u.pathname === '/api') {
      if (req.method !== 'POST') return new Response('POST only', { status: 405 });
      let m; try { m = await req.json(); } catch (e) { return Response.json({ t: 'err', err: '형식' }, { status: 400 }); }
      const a = await this.auth(m); if (!a) { if (!m.tok || m.adm || m.pin) this.bad(ip); return Response.json({ t: 'err', err: '로그인 실패' }, { status: 401 }); }
      return Response.json(await this.handle(a, m));
    }
    if (req.headers.get('Upgrade') !== 'websocket') return new Response('websocket only', { status: 426 });
    if (this.lim(ip, 'ws', 300, 60000)) return tooMany();
    const [client, server] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({ role: '', t0: Date.now(), ip });
    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(ws, data) {
    let m; try { m = JSON.parse(data); } catch (e) { return; }
    let a = ws.deserializeAttachment() || {};
    if (m.t === 'ping') { try { ws.send('{"t":"pong"}'); } catch (e) {} return; }
    if (m.t === 'watch') { a.watch = 1; ws.serializeAttachment(a); try { ws.send(JSON.stringify({ t: 'fl', f: this.fmap(await this.fidx()) })); } catch (e) {} return; }
    if (m.t === 'auth') {
      if (this.isBad(a.ip || 'x')) { try { ws.send(JSON.stringify({ t: 'err', err: '잠시 후 다시' })); ws.close(4029, 'many'); } catch (e) {} return; }
      const r = await this.auth(m);
      if (!r && (m.adm || m.pin)) this.bad(a.ip || 'x');
      if (!r) { try { ws.send(JSON.stringify({ t: 'err', err: '로그인 실패' })); ws.close(4001, 'auth'); } catch (e) {} return; }
      const tok = r.fast ? '' : await this.makeTok(r, m);
      a = { ...a, role: r.role, who: r.who, admin: !!r.admin, adm: m.app === 'admin' ? m.adm : '' }; ws.serializeAttachment(a);
      if (m.app === 'admin' && Array.isArray(m.list) && m.list.length) await this.handle(a, { t: 'list', list: m.list, free: m.free, skipGas: true });
      try { ws.send(JSON.stringify({ ...this.view(await this.load()), me: a.who, role: a.role, ...(tok ? { tok } : {}) })); } catch (e) {}
      return;
    }
    if (!a.role) { try { ws.send(JSON.stringify({ t: 'err', err: '먼저 로그인' })); } catch (e) {} return; }
    if (this.lim((a.ip || 'x') + '|' + a.who, 'msg', 600, 60000)) { try { ws.send(JSON.stringify({ t: 'err', err: '잠시 후 다시', rid: m.rid })); } catch (e) {} return; }
    const r = await this.handle(a, { ...m, adm: a.adm });
    if (r && r.t !== 'state') { try { ws.send(JSON.stringify({ ...r, rid: m.rid })); } catch (e) {} }
  }
  async webSocketClose(ws, code) { try { ws.close(code, 'bye'); } catch (e) {} }
  async webSocketError(ws) { try { ws.close(1011, 'err'); } catch (e) {} }
}
