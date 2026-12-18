'use strict';
(() => {
  const $ = (id) => document.getElementById(id);
  const won = (n) => (n < 0 ? '−' : '') + Math.abs(Math.round(n)).toLocaleString('ko-KR');
  const man = (n) => (n < 0 ? '−' : '') + Math.round(Math.abs(n) / 10000).toLocaleString('ko-KR') + '만';
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const NS = 'http://www.w3.org/2000/svg';
  const sv = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
  const b64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const WD = '일월화수목금토';
  let D = null, period = 'week', idle = null, fails = 0, waitUntil = 0;
  const cardCat = {};
  const MULT = { day: 1, week: 7, month: 30 };

  const KEY = {'ㄱ':'r','ㄲ':'R','ㄴ':'s','ㄷ':'e','ㄸ':'E','ㄹ':'f','ㅁ':'a','ㅂ':'q','ㅃ':'Q','ㅅ':'t','ㅆ':'T','ㅇ':'d','ㅈ':'w','ㅉ':'W','ㅊ':'c','ㅋ':'z','ㅌ':'x','ㅍ':'v','ㅎ':'g',
    'ㅏ':'k','ㅐ':'o','ㅑ':'i','ㅒ':'O','ㅓ':'j','ㅔ':'p','ㅕ':'u','ㅖ':'P','ㅗ':'h','ㅘ':'hk','ㅙ':'ho','ㅚ':'hl','ㅛ':'y','ㅜ':'n','ㅝ':'nj','ㅞ':'np','ㅟ':'nl','ㅠ':'b','ㅡ':'m','ㅢ':'ml','ㅣ':'l',
    'ㄳ':'rt','ㄵ':'sw','ㄶ':'sg','ㄺ':'fr','ㄻ':'fa','ㄼ':'fq','ㄽ':'ft','ㄾ':'fx','ㄿ':'fv','ㅀ':'fg','ㅄ':'qt'};
  const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ', JUNG = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ', JONG = ['', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
  const JAMO = {'ᄀ':'ㄱ','ᄁ':'ㄲ','ᄂ':'ㄴ','ᄃ':'ㄷ','ᄄ':'ㄸ','ᄅ':'ㄹ','ᄆ':'ㅁ','ᄇ':'ㅂ','ᄈ':'ㅃ','ᄉ':'ㅅ','ᄊ':'ㅆ','ᄋ':'ㅇ','ᄌ':'ㅈ','ᄍ':'ㅉ','ᄎ':'ㅊ','ᄏ':'ㅋ','ᄐ':'ㅌ','ᄑ':'ㅍ','ᄒ':'ㅎ'};
  function canon(pw) {
    let out = '';
    for (const ch of pw.normalize('NFC')) {
      const c = ch.charCodeAt(0);
      if (c >= 0xAC00 && c <= 0xD7A3) { const o = c - 0xAC00; out += KEY[CHO[Math.floor(o / 588)]] + KEY[JUNG[Math.floor((o % 588) / 28)]] + (o % 28 ? KEY[JONG[o % 28]] : ''); }
      else if (KEY[ch]) out += KEY[ch];
      else if (KEY[JAMO[ch]]) out += KEY[JAMO[ch]];
      else out += ch;
    }
    return out;
  }
  const loadE = async () => { const r = await fetch('/money/data.json?t=' + Date.now(), { cache: 'no-store', credentials: 'omit' }); if (!r.ok) throw new Error('load'); return r.json(); };
  const open = async (key, E) => JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(E.i) }, key, b64(E.c))));
  async function decrypt(pw) {
    const E = await loadE();
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(canon(pw)), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b64(E.s), iterations: E.iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    const data = await open(key, E);
    saveKey(key, E.s);
    return data;
  }
  // 이 기기에만 열쇠를 보관 (꺼낼 수 없는 형태). 비밀번호는 저장하지 않음.
  const idb = () => new Promise((res, rej) => { const q = indexedDB.open('lumora-money', 1); q.onupgradeneeded = () => q.result.createObjectStore('k'); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); });
  async function saveKey(key, salt) { try { const db = await idb(); db.transaction('k', 'readwrite').objectStore('k').put({ key, salt }, 'main'); } catch (x) {} }
  async function loadKey() { try { const db = await idb(); return await new Promise((res) => { const q = db.transaction('k').objectStore('k').get('main'); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); }); } catch (x) { return null; } }
  async function dropKey() { try { const db = await idb(); await new Promise((res) => { const tx = db.transaction('k', 'readwrite'); tx.objectStore('k').delete('main'); tx.oncomplete = res; tx.onerror = res; }); } catch (x) {} }

  const ALL = ['wkList', 'weeks', 'cal', 'flowList', 'mchart', 'mlegend', 'months', 'assume', 'cardNow', 'cardChart', 'cardSched', 'instList', 'cardStat', 'kimTop', 'kimUse', 'kimChart', 'kimList', 'kimCheck', 'debtBars', 'debtList', 'schart', 'rentList'];
  function lock() {
    D = null; $('app').hidden = true; dropKey();
    ALL.forEach((i) => $(i) && $(i).replaceChildren());
    $('lock').hidden = false; $('pw').value = '';
  }
  function bump() {}
  (async () => {
    const k = await loadKey(); if (!k) return;
    try { const E = await loadE(); if (E.s !== k.salt) return; D = await open(k.key, E); $('lock').hidden = true; $('app').hidden = false; render(); } catch (x) { dropKey(); }
  })();

  $('lf').addEventListener('submit', async (e) => {
    e.preventDefault();
    const now = Date.now();
    if (now < waitUntil) { $('err').textContent = Math.ceil((waitUntil - now) / 1000) + '초 뒤에 다시 시도하세요'; return; }
    const pw = $('pw').value;
    if (!pw) { $('err').textContent = '비밀번호를 입력하세요'; return; }
    $('go').disabled = true; $('err').textContent = '여는 중…';
    try {
      D = await decrypt(pw);
      fails = 0; $('err').textContent = ''; $('pw').value = '';
      $('lock').hidden = true; $('app').hidden = false;
      render(); bump();
    } catch (x) {
      fails++; waitUntil = Date.now() + Math.min(60000, 2000 * 2 ** (fails - 1));
      $('err').textContent = x.message === 'load' ? '데이터를 불러오지 못했습니다' : '비밀번호가 맞지 않습니다';
    } finally { $('go').disabled = false; }
  });
  $('lockbtn').addEventListener('click', lock);
  document.querySelectorAll('.tabs button').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('.tabs button').forEach((x) => x.classList.toggle('on', x === b));
    document.querySelectorAll('[data-tab]').forEach((s) => { s.hidden = s.dataset.tab !== b.dataset.t; });
    window.scrollTo(0, 0);
  }));
  document.querySelectorAll('.seg button').forEach((b) => b.addEventListener('click', () => {
    period = b.dataset.p;
    document.querySelectorAll('.seg button').forEach((x) => x.classList.toggle('on', x === b));
    renderRate();
  }));

  const kst = () => new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
  const addDays = (iso, k) => new Date(Date.parse(iso + 'T00:00:00Z') + k * 864e5).toISOString().slice(0, 10);
  const wd = (iso) => WD[new Date(iso + 'T00:00:00Z').getUTCDay()];
  const md = (iso) => (+iso.slice(5, 7)) + '/' + (+iso.slice(8, 10));
  const sum = (L, k) => L.filter((e) => e.kind === k).reduce((a, e) => a + e.amount, 0);
  const nextFri = (iso) => addDays(iso, (5 - new Date(iso + 'T00:00:00Z').getUTCDay() + 7) % 7);

  function render() {
    const t = kst();
    $('asof').textContent = md(t) + ' (' + wd(t) + ') 기준 · 데이터 ' + D.asof;
    renderToday(t); renderCal(t); renderRate(); renderMonths(t); renderCards(); renderKim(); renderDebts(); renderSettle(); renderRent();
  }

  function evRow(e) {
    const r = el('div');
    r.append(el('span', null, e.item), el('span', e.kind === 'in' ? 'pos' : 'neg', (e.kind === 'in' ? '+' : '−') + e.amount.toLocaleString('ko-KR')));
    return r;
  }

  function weekSlide(f, t, P) {
    const th = addDays(f, 6), L = D.events.filter((e) => e.date >= f && e.date <= th);
    const i = sum(L, 'in'), o = sum(L, 'out'), n = i - o, S = el('div', 'slide');
    S.append(el('div', 'muted small', md(f) + ' 금 ~ ' + md(th) + ' 목'), el('div', 'big ' + (n < 0 ? 'neg' : 'pos'), won(n) + '원'));
    const two = el('div', 'two'), t1 = el('div', 'tile'), t2 = el('div', 'tile');
    t1.append(el('div', 'muted small', '들어올 돈'), el('div', 'mid pos', won(i)));
    t2.append(el('div', 'muted small', '나갈 돈'), el('div', 'mid neg', won(o)));
    two.append(t1, t2); S.append(two);
    const dy = el('div', 'wkday2');
    [['하루 평균 들어옴', i / 7, 'pos'], ['하루 평균 나감', o / 7, 'neg'], n < 0 ? ['맞추려면 하루 더 필요', -n / 7, 'neg'] : ['하루 평균 남음', n / 7, 'pos']]
      .forEach((r) => { const d = el('div', 'row'); d.append(el('span', 'muted', r[0]), el('span', r[2], won(r[1]) + '원')); dy.append(d); });
    S.append(dy);
    const W = el('div', 'list');
    if (P && P.length) { W.append(el('div', 'wkday', '금요일 전 (' + md(t) + ' ~ ' + md(addDays(f, -1)) + ')')); P.forEach((e) => W.append(evRow(e))); }
    if (!L.length) W.append(el('div', 'muted', '이 주에 잡힌 입출금이 없습니다'));
    let last = '';
    L.forEach((e) => { if (e.date !== last) { W.append(el('div', 'wkday', md(e.date) + ' (' + wd(e.date) + ')' + (e.date === t ? ' 오늘' : ''))); last = e.date; } W.append(evRow(e)); });
    S.append(W); return S;
  }

  let carInit = false;
  function renderToday(t) {
    const f = nextFri(t), P = D.events.filter((e) => e.date >= t && e.date < f);
    const last = D.events.reduce((a, e) => (e.date > a ? e.date : a), t);
    const C = $('wkCar'), Dt = $('wkDots'); C.replaceChildren(); Dt.replaceChildren();
    const N = Math.max(1, Math.min(26, Math.ceil((Date.parse(last) - Date.parse(f)) / 6048e5) + 1));
    for (let k = 0; k < N; k++) { C.append(weekSlide(addDays(f, 7 * k), t, k === 0 ? P : null)); Dt.append(el('i')); }
    const label = (k) => (k === 0 ? '이번 주' : k === 1 ? '다음 주' : k + '주 뒤');
    const upd = () => { const k = Math.round(C.scrollLeft / C.clientWidth); $('wkPos').textContent = label(k); [...Dt.children].forEach((d, x) => d.classList.toggle('on', x === k)); };
    upd();
    if (!carInit) {
      carInit = true;
      C.addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true });
      $('wkPrev').addEventListener('click', () => C.scrollBy({ left: -C.clientWidth, behavior: 'smooth' }));
      $('wkNext').addEventListener('click', () => C.scrollBy({ left: C.clientWidth, behavior: 'smooth' }));
    }
    const B = $('weeks'); B.replaceChildren();
    let start = f, cum = sum(P, 'in') - sum(P, 'out');
    for (let k = 0; k < 10; k++) {
      const end = addDays(start, 6);
      const S = D.events.filter((e) => e.date >= start && e.date <= end), si = sum(S, 'in'), so = sum(S, 'out'), n = si - so; cum += n;
      const Lf = el('div'), R = el('div'); R.style.textAlign = 'right';
      Lf.append(el('span', null, md(start) + ' 금 ~ ' + md(end) + ' 목'), el('span', 'sub', '들어옴 ' + man(si) + ' · 나감 ' + man(so)));
      R.append(el('span', n < 0 ? 'neg' : 'pos', man(n)), el('span', 'sub', '누적 ' + man(cum)));
      const row = el('div'); if (k === 0) row.className = 'cur'; row.append(Lf, R); B.append(row); start = addDays(end, 1);
    }
  }

  function renderCal(t) {
    const y = +t.slice(0, 4), m = +t.slice(5, 7) - 1, d0 = +t.slice(8, 10), ym = t.slice(0, 7);
    const ev = D.events.filter((e) => e.date.startsWith(ym));
    const byIn = {}, byOut = {};
    ev.forEach((e) => { const B = e.kind === 'in' ? byIn : byOut, d = +e.date.slice(8); B[d] = (B[d] || 0) + e.amount; });
    $('calTitle').textContent = (m + 1) + '월 입출금';
    $('calSum').textContent = '들어옴 ' + man(sum(ev, 'in')) + ' · 나감 ' + man(sum(ev, 'out'));
    const C = $('cal'); C.replaceChildren();
    [...WD].forEach((h) => C.append(el('div', 'h', h)));
    const first = new Date(Date.UTC(y, m, 1)).getUTCDay(), days = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    for (let i = 0; i < first; i++) C.append(el('div'));
    for (let d = 1; d <= days; d++) {
      const ii = byIn[d], oo = byOut[d];
      const c = el('div', 'd' + (ii && oo ? ' both' : ii ? ' in' : oo ? ' pay' : '') + (d === d0 ? ' today' : '') + (d < d0 ? ' past' : ''));
      c.append(el('span', null, String(d)));
      if (ii) c.append(el('span', 'amt p', '+' + man(ii)));
      if (oo) c.append(el('span', 'amt', '−' + man(oo)));
      C.append(c);
    }
  }

  function renderRate() {
    const m = MULT[period];
    const si = D.flow.filter((f) => f.kind === 'in').reduce((t, f) => t + f.day, 0) * m, so = D.flow.filter((f) => f.kind === 'out').reduce((t, f) => t + f.day, 0) * m;
    const sach = (D.flow.find((f) => f.item.startsWith('사채')) || { day: 0 }).day * m, net = si - so;
    $('heroLabel').textContent = '평균 ' + { day: '하루', week: '1주', month: '한 달(30일)' }[period] + ' 남는 돈 (리워드 들어온 뒤 기준)';
    $('heroNet').textContent = won(net) + '원'; $('heroNet').className = 'mid ' + (net < 0 ? 'neg' : 'pos');
    $('heroAfter').replaceChildren(el('span', 'muted', '사채 끝나면 '), el('span', net + sach < 0 ? 'neg' : 'pos', won(net + sach) + '원'));
    const L = $('flowList'); L.replaceChildren();
    D.flow.forEach((f) => { const r = el('div'); r.append(el('span', null, f.item), el('span', f.kind === 'in' ? 'pos' : 'neg', (f.kind === 'in' ? '+' : '−') + Math.round(f.day * m).toLocaleString('ko-KR'))); L.append(r); });
  }

  const CATS = ['렌탈료', '리워드', '수수료', '김대영', '사채', '기존 대출', '카드 할부'];
  function monthAgg(t) {
    const M = {};
    D.events.filter((e) => e.date >= t).forEach((e) => {
      const k = e.date.slice(0, 7), o = M[k] || (M[k] = { month: k, in: 0, out: 0, by: {} });
      o[e.kind] += e.amount; o.by[e.cat] = (o.by[e.cat] || 0) + e.amount;
    });
    return Object.values(M).sort((a, b) => a.month.localeCompare(b.month));
  }
  function renderMonths(t) {
    const rows = monthAgg(t), B = $('months'); B.replaceChildren();
    let cum = 0;
    rows.forEach((r, i) => {
      const n = r.in - r.out; cum += n;
      const tr = document.createElement('tr'); tr.className = 'clk' + (i === 0 ? ' cur' : '');
      tr.append(el('td', null, r.month.slice(2).replace('-', '.') + (i === 0 ? ' (오늘~)' : '')), el('td', null, man(r.in)), el('td', null, man(r.out)), el('td', n < 0 ? 'neg' : 'pos', man(n)), el('td', cum < 0 ? 'neg' : 'pos', man(cum)));
      const det = document.createElement('tr'); det.className = 'det'; det.hidden = true;
      const td = el('td'); td.colSpan = 5;
      td.textContent = CATS.filter((c) => r.by[c]).map((c) => c + ' ' + won(r.by[c])).join(' · ');
      det.append(td);
      tr.addEventListener('click', () => { det.hidden = !det.hidden; });
      B.append(tr, det);
    });
    const A = $('assume'); A.replaceChildren(); (D.assume_text || []).forEach((s) => A.append(el('li', null, s)));
    const box = $('mchart'); box.replaceChildren();
    const W = 360, H = 220, l = 40, r = 6, tp = 8, b = 22, R = rows.slice(0, 19);
    const mx = Math.max(...R.map((x) => Math.max(x.in, x.out))) * 1.08;
    const y = (v) => H - b - (v / mx) * (H - tp - b), step = (W - l - r) / R.length, bw = step * 0.34;
    const s = sv('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': '월별 수입과 지출 막대' });
    for (let k = 0; k <= 4; k++) { const v = (mx / 4) * k; s.append(sv('line', { x1: l, x2: W - r, y1: y(v), y2: y(v), stroke: 'var(--line)' })); const tx = sv('text', { x: l - 4, y: y(v) + 4, 'text-anchor': 'end' }); tx.textContent = Math.round(v / 1e4).toLocaleString('ko-KR'); s.append(tx); }
    R.forEach((m, i) => {
      const x = l + i * step + step * 0.14;
      s.append(sv('rect', { x, y: y(m.in), width: bw, height: H - b - y(m.in), fill: 'var(--green)' }));
      s.append(sv('rect', { x: x + bw, y: y(m.out), width: bw, height: H - b - y(m.out), fill: 'var(--red)' }));
      if (i % 3 === 0) { const tx = sv('text', { x: x + bw, y: H - 6, 'text-anchor': 'middle' }); tx.textContent = m.month.slice(2).replace('-', '.'); s.append(tx); }
    });
    box.append(s);
    const lg = $('mlegend'); lg.replaceChildren();
    [['var(--green)', '수입'], ['var(--red)', '지출']].forEach(([c, n]) => { const sp = el('span'), i = el('i'); i.style.background = c; sp.append(i, document.createTextNode(n)); lg.append(sp); });
  }

  function barChart(box, tip, labels, series, colors, fmt) {
    box.replaceChildren();
    const W = 520, H = 200, L = 36, B = 22, n = labels.length, bw = (W - L - 6) / n;
    const tot = labels.map((_, i) => series.reduce((a, s) => a + (s[i] || 0), 0));
    const mx = Math.max(1, ...tot), s = sv('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img' });
    [0, .5, 1].forEach((f) => { const y = H - B - (H - B - 8) * f; s.append(sv('line', { x1: L, x2: W, y1: y, y2: y, stroke: 'var(--line)' })); const t = sv('text', { x: L - 4, y: y + 4, 'text-anchor': 'end' }); t.textContent = man(mx * f).replace('만', ''); s.append(t); });
    labels.forEach((lb, i) => {
      let y = H - B;
      series.forEach((ser, k) => { const v = ser[i] || 0, h = (H - B - 8) * v / mx; y -= h; s.append(sv('rect', { x: L + i * bw + 2, y, width: Math.max(2, bw - 4), height: Math.max(0, h), fill: colors[k], rx: 2 })); });
      const hit = sv('rect', { x: L + i * bw, y: 0, width: bw, height: H - B, fill: 'transparent' });
      hit.addEventListener('click', () => { tip.textContent = fmt(i); }); s.append(hit);
      if (n <= 13 || i % 2 === 0) { const t = sv('text', { x: L + i * bw + bw / 2, y: H - 6, 'text-anchor': 'middle' }); t.textContent = lb; s.append(t); }
    });
    box.append(s); tip.textContent = fmt(0);
  }
  const ym = (k) => k.slice(2, 4) + '.' + k.slice(5, 7);
  let instCard = '전체', kimSrc = '전체', instAll = false;

  function renderCards() {
    const X = D.cardx; if (!X) return;
    const now = X.sched[0], nx = X.sched[1], N = $('cardNow'); N.replaceChildren();
    N.append(el('div', 'big neg', won(now.total) + '원'));
    const m = el('div', 'mini');
    [['삼성 (12/23 출금)', now.samsung, '실제 청구'], ['롯데 (할부)', now.lotte, '결제일 확인 필요'], ['다음 달 ' + ym(nx.m), nx.total, '삼성 결제예정 포함']].forEach(([a, v, c]) => { const t = el('div', 'tile'); t.append(el('span', null, a), el('b', null, won(v)), el('span', null, c)); m.append(t); });
    N.append(m);
    const S = X.sched;
    barChart($('cardChart'), $('cardTip'), S.map((r) => ym(r.m)), [S.map((r) => r.samsung), S.map((r) => r.lotte)], ['var(--c0)', 'var(--c1)'],
      (i) => `${ym(S[i].m)} · 삼성 ${won(S[i].samsung)} + 롯데 ${won(S[i].lotte)} = ${won(S[i].total)}원` + (S[i].note ? ` (${S[i].note})` : ''));
    const tb = $('cardSched'); tb.replaceChildren();
    S.forEach((r) => { const tr = el('tr'); [ym(r.m) + (r.note ? ' ●' : ''), won(r.samsung), won(r.lotte), won(r.total), man(r.total * 12 / 52)].forEach((v) => tr.append(el('td', null, v))); tb.append(tr); });
    const drawInst = () => {
      const L = X.inst.filter((i) => instCard === '전체' || i.card === instCard), box = $('instList'); box.replaceChildren();
      $('instSum').textContent = `${L.length}건 · 남은 원금 ${won(L.reduce((a, i) => a + i.left, 0))}원 · 앞으로 수수료 약 ${man(L.reduce((a, i) => a + i.futfee, 0))}`;
      (instAll ? L : L.slice(0, 12)).forEach((i) => {
        const it = el('div', 'it' + (i.fee ? ' fee' : '')), nm = el('span', null, i.m);
        nm.append(el('span', 'tag', i.card)); if (i.fee) nm.append(el('span', 'tag q', '유이자'));
        it.append(nm, el('span', 'r', won(i.left)), el('span', 's', `${i.d} · ${won(i.amt)} ${i.n}개월 · 월 ${won(i.per)} · ${i.end} 끝 (${i.left_n}회 남음)` + (i.futfee ? ` · 수수료 약 ${won(i.futfee)}` : '')), el('span', 's r', ''));
        box.append(it);
      });
      if (L.length > 12) { const b = el('button', 'ghost more', instAll ? '접기' : `나머지 ${L.length - 12}건 더 보기`); b.type = 'button'; b.onclick = () => { instAll = !instAll; drawInst(); }; box.append(b); }
    };
    document.querySelectorAll('#instSeg button').forEach((b) => b.onclick = () => { instCard = b.dataset.c; document.querySelectorAll('#instSeg button').forEach((x) => x.classList.toggle('on', x === b)); drawInst(); });
    drawInst();
    const st = $('cardStat'); st.replaceChildren(); const tot = X.stats.reduce((a, r) => a + r.amt, 0);
    X.stats.forEach((r) => { const w = el('div'), row = el('div', 'row'); row.append(el('span', null, `${r.cat} · ${r.cnt}건`), el('span', null, man(r.amt) + ' · ' + (r.amt / tot * 100).toFixed(1) + '%')); const bar = el('div', 'bar'), i = el('i'); i.style.width = (r.amt / X.stats[0].amt * 100) + '%'; bar.append(i); w.append(row, bar); st.append(w); });
    $('cardStatNote').textContent = `삼성 ${won(X.totals.samsung2026)}원 (전부 대표님) + 롯데 할부 ${won(X.totals.lotte2026)}원. 롯데 일시불 ${won(X.totals.lotte_kim)}원은 김대영 사용이라 뺐습니다.`;
  }

  function renderKim() {
    const K = D.kimx; if (!K) return;
    const T = $('kimTop'); T.replaceChildren();
    const P = K.pvsum, diff = P.sent - P.plan, cur = K.pv.find((r) => r.m === '2026-12');
    T.append(el('div', 'big ' + (diff >= 0 ? 'pos' : 'neg'), (diff >= 0 ? '+' : '−') + won(Math.abs(diff)) + '원'), el('div', 'muted small', diff >= 0 ? '카드값보다 더 보낸 돈 · 2025.1 ~ 2026.12' : '카드값보다 덜 보낸 돈'));
    const m = el('div', 'mini');
    [['보낼 돈 (카드값)', P.plan, '대표님 사용분'], ['보낸 돈', P.sent, '돌려받은 160만 뺌'], ['이번 달 12월', cur ? cur.sent - cur.plan : 0, cur ? `보낼 ${man(cur.plan)} · 보낸 ${man(cur.sent)}` : '']].forEach(([a, v, c], i) => { const t = el('div', 'tile'); t.append(el('span', null, a), el('b', i === 2 ? (v < 0 ? 'neg' : 'pos') : null, won(v)), el('span', null, c)); m.append(t); });
    T.append(m);
    const sub = el('div', 'muted small'); sub.style.marginTop = '8px';
    sub.textContent = `보낸 돈 내역: 통장·엑셀·토스로 확인된 ${K.list.length}건 ${won(K.total)}` + (K.lump.out ? ` + 날짜 미확인 ${won(K.lump.out)}` : '') + ` − 돌려받음 ${won(K.lump.back + (K.back2 ? K.back2.amt : 0))}` + (K.loan ? ` · 김대영에게 빌린 돈 ${won(K.loan.amt)}은 따로 (보낸 돈에서 안 뺌)` : ''); T.append(sub);
    let useMode = 'past';
    const drawUse = () => {
      const H = $('kimUseH'), U = $('kimUse'); H.replaceChildren(); U.replaceChildren();
      const hr = el('tr'); (useMode === 'past' ? ['월', '보낼 돈', '보낸 돈', '차이'] : ['월', '보낼 돈 (카드값)', '주당']).forEach((t) => hr.append(el('th', null, t))); H.append(hr);
      const rows = K.pv.filter((r) => useMode === 'past' ? r.sent != null : r.sent == null);
      rows.forEach((r) => {
        const tr = el('tr'), mm = el('td', null, ym(r.m)); if (r.note) mm.append(el('span', 'sub', r.note));
        tr.append(mm, el('td', null, man(r.plan)));
        if (useMode === 'past') { const d = r.sent - r.plan; tr.append(el('td', null, man(r.sent)), el('td', d < 0 ? 'neg' : 'pos', (d > 0 ? '+' : '') + man(d))); }
        else tr.append(el('td', null, man(r.plan * 12 / 52)));
        U.append(tr);
      });
      $('kimUseNote').textContent = useMode === 'past' ? '차이 + = 카드값보다 더 보냄 (보험·정비 등 다른 데 쓰임), − = 덜 보냄' : '이미 결제한 할부만. 새로 쓰는 카드값과 보험·정비는 더해집니다.';
    };
    document.querySelectorAll('#useSeg button').forEach((b) => b.onclick = () => { useMode = b.dataset.u; document.querySelectorAll('#useSeg button').forEach((x) => x.classList.toggle('on', x === b)); drawUse(); });
    drawUse();
    const M = K.monthly;
    barChart($('kimChart'), $('kimTip'), M.map((r) => ym(r.m)), [M.map((r) => r.amt)], ['var(--c2)'], (i) => `${ym(M[i].m)} · ${won(M[i].amt)}원` + (M[i].m >= '2026-03' && M[i].m <= '2026-05' ? ' (+ 개인통장 3~5월분 별도)' : ''));
    const drawList = () => {
      const box = $('kimList'); box.replaceChildren(); let cur = '';
      K.list.filter((x) => kimSrc === '전체' || x.src === kimSrc).forEach((x) => {
        const mk = x.d.slice(0, 7);
        if (mk !== cur) { cur = mk; const h = el('div', 'mh'); h.append(el('span', null, ym(mk)), el('span', null, won(K.list.filter((y) => y.d.startsWith(mk) && (kimSrc === '전체' || y.src === kimSrc)).reduce((a, y) => a + y.amt, 0)))); box.append(h);
          if (mk === '2026-06' && kimSrc === '전체' && K.lump.out) { const it = el('div', 'it'); it.append(el('span', null, K.lump.label), el('span', 'r', won(K.lump.out)), el('span', 's', '5/29 정리본' + (K.loan ? ' · 같은 기간 김대영에게서 3,000만 빌림 (따로)' : '')), el('span', 's r', '')); box.insertBefore(it, h); } }
        const unk = x.memo && x.memo.startsWith('날짜'); const it = el('div', 'it'), nm = el('span', null, (unk ? (x.d.startsWith('2025-06') ? '06/?? ' : (+x.d.slice(5, 7)) + '월 ') : md(x.d) + ' ') + x.src);
        nm.append(el('span', 'bk ' + ({ 은행: 'b', 엑셀: 'e', 카톡: 'k', 대표님: 'k', 본인: 'k', 토스: 'b' })[x.basis], x.basis));
        it.append(nm, el('span', 'r', won(x.amt))); if (x.memo) it.append(el('span', 's', x.memo), el('span', 's r', '')); box.append(it);
      });
    };
    document.querySelectorAll('#kimSeg button').forEach((b) => b.onclick = () => { kimSrc = b.dataset.s; document.querySelectorAll('#kimSeg button').forEach((x) => x.classList.toggle('on', x === b)); drawList(); });
    drawList();
    const C = $('kimCheck'); C.replaceChildren();
    K.checks.forEach((c) => { const r = el('div'), a = el('span', null, c.t); r.append(a, el('span', 'muted', c.d)); C.append(r); });
  }

  function renderDebts() {
    const PO = $('payOrder');
    if (PO && D.payorder) { PO.replaceChildren(); D.payorder.forEach((d, k) => {
      const L = el('div'), R = el('div'); R.style.textAlign = 'right';
      L.append(el('span', null, (k + 1) + '. ' + d.name), el('span', 'sub', '잔액 ' + man(d.bal) + (d.pay ? ' · 월 ' + man(d.pay) : '') + (d.note ? ' · ' + d.note : '')));
      R.append(el('span', null, d.per ? '월 ' + man(d.per) + ' 덜 나감' : '먼저'), el('span', 'sub', d.per ? '100만원 갚을 때마다' : ''));
      if (d.pay) L.append(el('span', 'sub', '다 갚으면 월 ' + man(d.pay) + ' 덜 나감'));
      const row = el('div'); if (k < 4) row.className = 'cur'; row.append(L, R); PO.append(row); }); }

    $('debtTotal').textContent = won(D.debts.reduce((a, d) => a + d.balance, 0)) + '원';
    const pos = monthAgg(kst()).find((m, i) => i > 0 && m.in - m.out > 0);
    $('turn').replaceChildren(el('span', 'muted', '월별로 흑자가 되는 첫 달: '), el('span', 'pos', pos ? pos.month.replace('-', '년 ') + '월' : '없음'));
    const DL = $('debtList'); DL.replaceChildren();
    (D.debtlist || []).forEach((d) => {
      const L = el('div'), R = el('div');
      L.append(el('span', null, d.name), el('span', 'sub', d.payday + (d.pay ? ' · 회당 ' + won(d.pay) : '')));
      R.style.textAlign = 'right';
      R.append(el('span', null, d.ends), el('span', 'sub', d.balance ? man(d.balance) + ' 남음' : '-'));
      const row = el('div'); row.append(L, R); DL.append(row);
    });
    const B = $('debtBars'); B.replaceChildren();
    [['사채', '사채'], ['카드', 'SSG카드 할부'], ['대출', '기존 대출 ' + D.debts.filter((d) => d.group === '대출' && d.debt !== '약관대출').length + '건']].forEach(([g, name]) => {
      const L = D.debts.filter((d) => d.group === g), st = L.reduce((a, d) => a + d.start, 0), bal = L.reduce((a, d) => a + d.balance, 0);
      const ends = L.map((d) => d.ends).filter((x) => /^\d/.test(x)).sort().pop() || '';
      const w = el('div'), row = el('div', 'row');
      row.append(el('span', null, name), el('span', 'muted small', man(bal) + ' 남음 · ' + ends.replace('-', '.') + ' 끝'));
      const bar = el('div', 'bar'), i = el('i'); i.style.width = Math.max(2, Math.round((1 - bal / st) * 100)) + '%'; bar.append(i);
      w.append(row, bar, el('div', 'muted small', Math.round((1 - bal / st) * 100) + '% 갚음')); B.append(w);
    });
  }

  function renderSettle() {
    const S = D.settle, box = $('schart'); box.replaceChildren();
    const W = 360, H = 200, l = 40, r = 6, t = 18, b = 22;
    const vals = S.map((s) => s.mine), mx = Math.max(0, ...vals), mn = Math.min(0, ...vals);
    const y = (v) => t + (mx - v) / (mx - mn) * (H - t - b), step = (W - l - r) / S.length, bw = step * 0.6;
    const s = sv('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': '주별 대표 몫 정산 수익' });
    s.append(sv('line', { x1: l, x2: W - r, y1: y(0), y2: y(0), stroke: 'var(--line)' }));
    S.forEach((w, i) => {
      const x = l + i * step + (step - bw) / 2;
      s.append(sv('rect', { x, y: Math.min(y(0), y(w.mine)), width: bw, height: Math.abs(y(w.mine) - y(0)), fill: w.mine < 0 ? 'var(--red)' : 'var(--c0)' }));
      const v = sv('text', { x: x + bw / 2, y: w.mine < 0 ? y(0) - 4 : y(w.mine) - 4, 'text-anchor': 'middle' }); v.textContent = man(w.mine); s.append(v);
      const k = sv('text', { x: x + bw / 2, y: H - 6, 'text-anchor': 'middle' }); k.textContent = w.week.split('~')[0]; s.append(k);
    });
    box.append(s);
  }

  function renderRent() {
    const L = $('rentList'); L.replaceChildren();
    const tot = D.rent.reduce((a, r) => a + r.day, 0), h = el('div');
    h.append(el('b', null, '하루 합계 (주 ' + won(tot * 7) + ')'), el('b', 'pos', won(tot))); L.append(h);
    D.rent.forEach((r) => { const row = el('div'), a = el('span', null, r.name); a.append(el('span', 'sub', r.plate + ' · ' + r.how)); row.append(a, el('span', null, won(r.day))); L.append(row); });
  }

  // 앱 설치 안내
  (() => {
    const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    if (standalone) return;
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent), boxes = [...document.querySelectorAll('[data-inst]')];
    let ev = null;
    const show = (help, btn) => boxes.forEach((b) => { b.hidden = false; b.querySelector('.instbtn').hidden = !btn; b.querySelector('.insthelp').textContent = help; });
    if (ios) show('아이폰: Safari 아래 가운데 공유 버튼(□↑)을 누르고 "홈 화면에 추가"를 누르세요.', false);
    else show('버튼이 안 되면 Chrome 오른쪽 위 ⋮ 메뉴에서 "홈 화면에 추가" 또는 "앱 설치"를 누르세요.', true);
    addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); ev = e; show('', true); });
    boxes.forEach((b) => b.querySelector('.instbtn').addEventListener('click', async () => {
      if (ev) { ev.prompt(); await ev.userChoice; ev = null; } else b.querySelector('.insthelp').textContent = 'Chrome 오른쪽 위 ⋮ 메뉴 → "홈 화면에 추가" 또는 "앱 설치"를 누르세요.';
    }));
    addEventListener('appinstalled', () => boxes.forEach((b) => { b.hidden = true; }));
  })();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/money/sw.js', { scope: '/money/' }).catch(() => {});
})();
