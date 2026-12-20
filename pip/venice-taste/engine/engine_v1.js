/* Pip World Trip — ENGINE v1 (2026-11-06)
   Shared by every country. Countries register scenes, boxes register mini games.
   Save record and passport code format are FIXED in v1. Do not change them. */
(function () {
'use strict';
const W = 1672, H = 941, ENGINE = 1;
const E = window.PipEngine = { W, H, ENGINE, scenes: {}, boxes: {}, countries: {}, IMG: {} };

/* ---------- assets ---------- */
const MAP = window.__ASSETS || {};               // bundled preview: path -> data URI
const url = p => MAP[p] || p;
E.url = url;
E.load = function (list, done, prog) {   /* v20d: prog(left) after each picture */
  let left = list.length; if (!left) return done();
  list.forEach(p => { const i = new Image(); i.onload = i.onerror = () => { --left; if (prog) prog(left); if (left === 0) done(); }; i.src = url(p); E.IMG[p] = i; });
};
const img = p => E.IMG[p];

/* ---------- canvas & loop ---------- */
let cv, ctx, scene = null, actors = [], fx = [], time = 0, busy = false, overlayDraw = null;
E.rnd = (a, b) => a + Math.random() * (b - a);
E.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
E.ease = t => t * t * (3 - 2 * t);

/* draw an image anchored at bottom-center */
E.spr = function (p, x, y, s = 1, o = {}) {
  const im = typeof p === 'string' ? img(p) : p; if (!im || !im.width) return null;
  const w = im.width * s, h = im.height * s;
  ctx.save(); ctx.globalAlpha = o.alpha ?? 1; ctx.translate(x, y);
  if (o.shadow !== false && (o.alpha ?? 1) > .9) { ctx.fillStyle = 'rgba(60,40,30,.16)'; ctx.beginPath(); ctx.ellipse(0, -2, w * .3, h * .03 + 3, 0, 0, 7); ctx.fill(); }
  if (o.rot) ctx.rotate(o.rot); if (o.flip) ctx.scale(-1, 1);
  const sy = o.sy || 1; ctx.drawImage(im, -w / 2, -h * sy, w, h * sy); ctx.restore();
  return { x: x - w / 2, y: y - h * (o.sy || 1), w, h: h * (o.sy || 1) };
};
E.hitBox = (b, x, y, pad = 0) => b && x > b.x - pad && x < b.x + b.w + pad && y > b.y - pad && y < b.y + b.h + pad;

/* glowing ring that tells a child "tap here" */
E.glow = function (x, y, rx, ry, strength = 1) {
  if (E.clean) return;   // v19: not in a 'just the view' photo
  const a = (.35 + .25 * Math.sin(time * 4)) * strength;
  ctx.save(); ctx.strokeStyle = `rgba(255,226,120,${a})`; ctx.lineWidth = 8; ctx.shadowColor = '#ffd36b'; ctx.shadowBlur = 24;
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.stroke(); ctx.restore();
  for (let i = 0; i < 3; i++) { const t = (time * .7 + i / 3) % 1, ang = i * 2.1 + time; E.star(x + Math.cos(ang) * rx * .9, y + Math.sin(ang) * ry * .9 - t * 30, 9 * (1 - t), `rgba(255,240,170,${1 - t})`); }
};
E.star = function (x, y, r, c = '#ffe27a') {
  ctx.save(); ctx.fillStyle = c; ctx.beginPath();
  for (let i = 0; i < 10; i++) { const rr = i % 2 ? r * .45 : r, a = -Math.PI / 2 + i * Math.PI / 5; ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
  ctx.fill(); ctx.restore();
};
/* little bursts and floating notes */
E.burst = function (x, y, n = 18, c = '#ffe27a') {
  for (let i = 0; i < n; i++) { const a = Math.random() * 7, v = E.rnd(80, 320); fx.push({ k: 'star', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 80, t: 0, life: E.rnd(.6, 1.2), r: E.rnd(6, 14), c }); }
};
E.float = function (txt, x, y, c = '#d9488a', size = 38) { fx.push({ k: 'txt', txt, x, y, t: 0, life: 2, p: Math.random() * 6, c, size }); };
function fxUpdate(dt) {
  fx.forEach(f => { f.t += dt; if (f.k === 'star') { f.x += f.vx * dt; f.y += f.vy * dt; f.vy += 300 * dt; } else { f.y -= 40 * dt; f.x += Math.sin(f.t * 4 + f.p) * 20 * dt; } });
  fx = fx.filter(f => f.t < f.life);
}
function fxDraw() {
  fx.forEach(f => { const a = 1 - f.t / f.life;
    if (f.k === 'star') E.star(f.x, f.y, f.r * a + 2, f.c);
    else { ctx.globalAlpha = a; ctx.fillStyle = f.c; ctx.font = `bold ${f.size}px sans-serif`; ctx.textAlign = 'center'; ctx.fillText(f.txt, f.x, f.y); ctx.globalAlpha = 1; } });
}

/* ---------- sound (synth only, no files) ---------- */
let AC;
E.audio = function () { if (!AC) try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} if (AC && AC.state === 'suspended') AC.resume(); };
E.ac = () => AC;   /* v20e: for the sound files (sound_v1.js) */
E.tone = function (f, t0, d, type = 'sine', v = .12, f2) {
  if (!AC || E.save.data.settings.mute) return; const o = AC.createOscillator(), g = AC.createGain(); o.type = type;
  o.frequency.setValueAtTime(f, AC.currentTime + t0); if (f2) o.frequency.exponentialRampToValueAtTime(f2, AC.currentTime + t0 + d);
  g.gain.setValueAtTime(v, AC.currentTime + t0); g.gain.exponentialRampToValueAtTime(.001, AC.currentTime + t0 + d);
  o.connect(g).connect(AC.destination); o.start(AC.currentTime + t0); o.stop(AC.currentTime + t0 + d + .05);
};
E.snd = {
  tap: () => E.tone(880, 0, .08, 'triangle', .08),
  bell: () => { E.tone(1320, 0, .8, 'sine', .12); E.tone(1980, 0, .5, 'sine', .05); },
  sparkle: () => [1568, 1760, 2093, 2637, 3136].forEach((f, i) => E.tone(f, i * .06, .35, 'sine', .06)),
  magic: () => { for (let i = 0; i < 12; i++) E.tone(600 + i * 120, i * .05, .3, 'sine', .05); E.tone(220, 0, 1.2, 'triangle', .05, 440); },
  pop: () => E.tone(500, 0, .12, 'square', .05, 1200),
  locked: () => { E.tone(180, 0, .12, 'square', .08); E.tone(150, .14, .16, 'square', .08); },
  horn: () => { E.tone(196, 0, .5, 'sawtooth', .05); E.tone(247, 0, .5, 'sawtooth', .04); },
  yay: () => [523, 659, 784, 1047].forEach((f, i) => E.tone(f, i * .1, .35, 'triangle', .08))
};

/* ---------- speech bubble ---------- */
let bubT = 0, talkQ = [], talkCb = null;
const $ = id => document.getElementById(id);
E.say = function (en, ko, opt = {}) {
  const b = $('bubble'); b.innerHTML = (opt.who ? `<span class="who">${opt.who}</span>` : '') + `<span>${en}</span><span class="ko">${ko || ''}</span>`;
  b.style.display = 'block'; bubT = opt.ms || Math.max(2600, en.length * 65 + (document.body.classList.contains('ko') ? 1500 : 0), E.voice && E.voice.on() ? en.length * 75 + 900 : 0);   // v16: longer while read aloud
};
/* talk: queue of [en, ko, opt] played one after another, cb at end */
E.talk = function (lines, cb) { talkQ = lines.slice(); talkCb = cb || null; nextLine(); };
function nextLine() {
  if (!talkQ.length) { const c = talkCb; talkCb = null; if (c) c(); return; }
  const L = talkQ.shift(); E.say(L[0], L[1], L[2] || {}); if (L[2] && L[2].act) L[2].act();
}
function bubUpdate(dt) { if (bubT > 0) { bubT -= dt * 1000; if (bubT <= 0) { $('bubble').style.display = 'none'; if (talkQ.length || talkCb) nextLine(); } } }
/* v11 (11/8): tap the bubble (or tap anywhere while a story is playing) to go to the next line */
E.skipLine = () => { if (bubT > 300 && (talkQ.length || talkCb)) bubT = 1; };
E.hush = () => { talkQ = []; talkCb = null; bubT = 0; $('bubble').style.display = 'none'; const lk = $('look'); if (lk) lk.style.display = 'none'; };

setTimeout(() => { const b = $('bubble'); if (b) b.addEventListener('pointerdown', e => { e.stopPropagation(); E.audio(); E.skipLine(); }); }, 0);
E.toast = function (txt, ms = 2600) { const t = $('toast'); t.textContent = txt; t.style.display = 'block'; clearTimeout(E._tt); E._tt = setTimeout(() => t.style.display = 'none', ms); };

/* ---------- menu (move buttons) ---------- */
/* v24n (Claude 11/28, Ttochi agreed): buttons that only move to another place fold into one "Look around" button.
   It opens picture cards (the place's own background, small); pick one and the cards close. Game buttons and the map stay outside.
   Folds when there are 2 or more places. The button sparkles for the first 3 opens, or when one of its places is waiting. */
const PLACE_RE = /^\(\)\s*=>\s*E\.go\('([a-z0-9_]+)'\)$/, NOT_PLACE = { map: 1, kmap: 1, room: 1 };
const placeOf = it => { if (!it || typeof it.go !== 'function') return null; const m = PLACE_RE.exec(String(it.go).trim()); return m && !NOT_PLACE[m[1]] && E.scenes[m[1]] ? m[1] : null; };
function menuBtn(it, hot, go) { const b = document.createElement('button'); b.className = 'mbtn' + (hot ? ' hot' : '');
  b.innerHTML = `<span class="ic">${it.icon || ''}</span><span>${it.en}</span><small>${it.ko || ''}</small>`;
  b.onclick = () => { if (busy) return; E.audio(); E.snd.tap(); go(); }; return b; }
const lookN = () => (E.save.data.settings.lookN | 0);
function lookClose() { const p = $('look'); if (p) p.style.display = 'none'; }
function lookOpen(places) { let p = $('look');
  if (!p) { p = document.createElement('div'); p.id = 'look'; $('stage').appendChild(p);
    p.addEventListener('pointerdown', e => { if (e.target === p) { e.preventDefault(); lookClose(); } }); }
  const n = places.length, cols = n <= 4 ? n : n <= 6 ? 3 : 4, w = n <= 3 ? 24 : n === 4 ? 19 : n <= 6 ? 22 : 18;
  p.innerHTML = `<div class="lk"><button class="x">✕</button><h2>Where shall we go?<small>어디로 가 볼까?</small></h2><div class="grid" style="--n:${cols};--w:${w}cqw"></div></div>`;
  const G = p.querySelector('.grid');
  places.forEach(it => { const sc = E.scenes[placeOf(it)], c = document.createElement('button'); c.className = 'lc' + (it.hot && it.hot() ? ' hot' : '');
    const im = sc && sc.bg && img(sc.bg); let pic;
    if (im && im.naturalWidth) { pic = document.createElement('canvas'); pic.width = 336; pic.height = 189; try { pic.getContext('2d').drawImage(im, 0, 0, 336, 189); } catch (e) {} }
    else { pic = document.createElement('img'); pic.alt = ''; if (sc && sc.bg) pic.src = url(sc.bg); }
    const lb = document.createElement('span'); lb.innerHTML = `${it.icon || ''} ${it.en}<small>${it.ko || ''}</small>`;
    c.append(pic, lb); c.onclick = () => { if (busy) return; lookClose(); E.audio(); E.snd.tap(); it.go(); }; G.appendChild(c); });
  p.querySelector('.x').onclick = () => { E.snd.tap(); lookClose(); };
  p.style.display = 'flex'; }
E.menu = function (items) {
  const m = $('menu'); m.innerHTML = ''; lookClose();
  const vis = (items || []).filter(it => !(it.show && !it.show())), places = vis.filter(placeOf), fold = places.length >= 2; let folded = false;
  vis.forEach(it => {
    if (fold && placeOf(it)) { if (folded) return; folded = true;
      const hot = lookN() < 3 || places.some(q => q.hot && q.hot());
      m.appendChild(menuBtn({ icon: '👀', en: 'Look around', ko: '둘러보기' }, hot, () => {
        const s = E.save.data.settings; s.lookN = lookN() + 1; E.save.store(); E.refreshMenu(); lookOpen(places); })); return; }
    m.appendChild(menuBtn(it, it.hot && it.hot(), () => it.go())); });
};
E._look = { placeOf, open: () => { const it = scene && scene.menu.filter(q => !(q.show && !q.show())).filter(placeOf); if (it && it.length) lookOpen(it); }, close: lookClose };   /* for tests */
E.refreshMenu = () => scene && E.menu(scene.menu);

/* ---------- scenes ---------- */
E.addScene = function (id, def) { E.scenes[id] = def; def.id = id; };
E.go = function (id, how = 'fade', arg) {
  if (busy) return; busy = true; E.hush(); $('menu').innerHTML = '';
  const f = $('fade'); f.style.background = how === 'flash' ? '#fff' : how === 'star' ? '#fff6d8' : '#000';
  f.style.opacity = 1;
  setTimeout(() => {
    if (scene && scene.leave) scene.leave();
    scene = E.scenes[id]; if (E.sfx) E.sfx.scene(id); actors = []; fx = []; overlayDraw = null; if ($('camAsk')) $('camAsk').style.display = 'none';
    scene.enter && scene.enter(arg); E.save.data.last = id; E.save.store();
    E.menu(scene.menu); $('tCam').style.display = scene.photo ? '' : 'none'; f.style.opacity = 0; setTimeout(() => { busy = false; scene.ready && scene.ready(arg); }, 420);
  }, how === 'none' ? 0 : 480);
};
E.actor = a => { actors.push(a); return a; };
E.actors = () => actors;
E.overlay = fn => { overlayDraw = fn; };
E.isBusy = () => busy;
E.setBusy = v => { busy = v; };
E.sceneId = () => scene && scene.id;

let menuChk = 0;
function frame(dt) {
  time += dt; bubUpdate(dt);
  if (!scene) return;
  /* v14: safety net. If nothing is locked and the menu box is empty, draw the scene's menu again */
  if ((menuChk += dt) > .6) { menuChk = 0; const m = $('menu'), host = $('boxhost');
    if (!busy && m && !m.children.length && scene.menu && scene.menu.length && !(host && host.style.display === 'block')) E.menu(scene.menu); }
  scene.update && scene.update(dt); actors.forEach(a => a.update && a.update(dt)); fxUpdate(dt);
  const bg = img(scene.bg); if (bg) ctx.drawImage(bg, 0, 0, W, H); else { ctx.fillStyle = '#334'; ctx.fillRect(0, 0, W, H); }
  scene.drawBack && scene.drawBack(time);
  actors.filter(a => !(E.clean && (a === scene.pip || a.noPhoto))).sort((a, b) => (a.z ?? a.y ?? 0) - (b.z ?? b.y ?? 0)).forEach(a => a.draw && a.draw(time));
  scene.drawFront && scene.drawFront(time);
  if (!E.clean) fxDraw();
  if (overlayDraw) overlayDraw(dt);
  camDraw(dt);
}
E.time = () => time;

function onTap(e) {
  E.audio(); if (busy) { E.skipLine(); return; }
  const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height;
  if (scene && scene.tapFirst && scene.tapFirst(x, y)) return;
  { const g = actors.find(a => a.grab && a.tap && a.grab()); if (g) { g.tap(x, y); return; } }   /* v20g: e.g. the fairy mist takes every tap until it is wiped */
  const hits = actors.filter(a => a.hit && a.tap && a.hit(x, y)).sort((a, b) => (b.z ?? b.y ?? 0) - (a.z ?? a.y ?? 0));
  if (hits.length) { hits[0].tap(x, y); return; }
  scene && scene.tap && scene.tap(x, y);
}

/* ---------- SAVE (format fixed in engine v1) ---------- */
const KEY = window.PIP_SAVE_KEY || 'pip-world-save';   /* v25: the taster keeps its own save */
const blank = () => ({ v: 1, countries: {}, room: { items: [] }, settings: { ko: false, easy: true, mute: false }, last: null, seen: {} });
E.save = {
  data: blank(), ok: true,
  load() { try { const s = localStorage.getItem(KEY); if (s) { const d = JSON.parse(s); if (d && d.v === 1) { this.data = Object.assign(blank(), d); this.data.settings = Object.assign(blank().settings, d.settings || {}); return true; } } } catch (e) { this.ok = false; } return false; },
  store() { try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch (e) { this.ok = false; } },
  reset() { this.data = blank(); this.store(); },
  country(id) { if (!this.data.countries[id]) this.data.countries[id] = E.countries[id].blank(); return this.data.countries[id]; },
  has() { return Object.keys(this.data.countries).length > 0; }
};

/* ---------- PASSPORT CODE (format fixed in engine v1) ----------
   alphabet: no 0, O, 1, I. bits: [version 4][for each country in ORDER: present 1 + block]
   then scrambled, padded, + 10-bit check. Shown as PIP-XXXX-XXXX(-XXXX...) */
const ALPHA = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
const ORDER = { 1: ['it'] };                                      // engine 1 knows Italy only
const BLOCKS = { it: [['masks', 5], ['gold', 3], ['stars', 6], ['glassHas', 1], ['shape', 2], ['color', 3], ['size', 2]] };
function stream(n) { let s = 0x5EED1, out = []; for (let i = 0; i < n; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; out.push((s >> 16) & 1); } return out; }
function check(bits) { let h = 0x2B7; for (let i = 0; i < bits.length; i++) h = ((h * 31) + bits[i] + i * 7) % 1021; return h; }
E.code = {
  make(data) {
    const bits = []; const put = (v, n) => { for (let i = n - 1; i >= 0; i--) bits.push((v >> i) & 1); };
    put(ENGINE, 4);
    ORDER[ENGINE].forEach(id => { const c = data.countries[id]; put(c ? 1 : 0, 1); if (c) { const p = E.countries[id].pack(c); BLOCKS[id].forEach(([k, n]) => put(E.clamp(p[k] | 0, 0, (1 << n) - 1), n)); } });
    while ((bits.length + 10) % 20) bits.push(0);
    const st = stream(bits.length), sc = bits.map((b, i) => b ^ st[i]);
    const ck = check(sc); const all = sc.slice(); for (let i = 9; i >= 0; i--) all.push((ck >> i) & 1);
    let s = ''; for (let i = 0; i < all.length; i += 5) s += ALPHA[(all[i] << 4) | (all[i + 1] << 3) | (all[i + 2] << 2) | (all[i + 3] << 1) | all[i + 4]];
    return 'PIP-' + s.match(/.{1,4}/g).join('-');
  },
  read(txt) {
    let s = String(txt || '').toUpperCase().replace(/^\s*PIP/, '').replace(/[^A-Z0-9]/g, '');
    if (s.length < 4 || s.length % 4) return null;
    const all = []; for (const ch of s) { const v = ALPHA.indexOf(ch); if (v < 0) return null; for (let i = 4; i >= 0; i--) all.push((v >> i) & 1); }
    const sc = all.slice(0, -10), ckb = all.slice(-10); let ck = 0; ckb.forEach(b => ck = ck * 2 + b);
    if (check(sc) !== ck) return null;
    const st = stream(sc.length), bits = sc.map((b, i) => b ^ st[i]); let p = 0;
    const get = n => { let v = 0; for (let i = 0; i < n; i++) v = v * 2 + (bits[p++] || 0); return v; };
    const ver = get(4); if (!ORDER[ver]) return null;
    const d = blank();
    for (const id of ORDER[ver]) { if (get(1)) { const o = {}; BLOCKS[id].forEach(([k, n]) => o[k] = get(n)); d.countries[id] = E.countries[id].unpack(o); } }
    return d;
  }
};

/* ---------- camera: snapshot of the scene goes into the passport album (browser save only, not in the code) ---------- */
let camT = -1, camShot = null;
E.photo = function (mode) {
  if (busy || !scene || !scene.photo) return;
  const view = mode === 'view', id0 = scene.id;   // v19: 'view' = just the place, no Pip
  if (view) E.say('Just the view. Click!', '풍경만 찰칵!', { ms: 1300 }); else scene.onPhoto && scene.onPhoto();
  setTimeout(() => {
    if (!scene || scene.id !== id0) return;
    const sm = document.createElement('canvas'); sm.width = 400; sm.height = 225;
    if (view) { E.clean = true; try { frame(0); } finally { E.clean = false; } }
    sm.getContext('2d').drawImage(cv, 0, 0, 400, 225);
    let url = ''; try { url = sm.toDataURL('image/jpeg', .72); } catch (e) {}
    const d = E.save.data; d.photos = d.photos || {}; const isNew = !d.photos[scene.id]; if (url) d.photos[scene.id] = url; E.save.store();
    (E.sfx ? E.sfx.or : (n, f) => f())('camera', () => { E.tone(2400, 0, .03, 'square', .06); E.tone(1200, .05, .05, 'square', .05); });
    const f = $('fade'); f.style.transition = 'none'; f.style.background = '#fff'; f.style.opacity = .85;
    requestAnimationFrame(() => { f.style.transition = ''; f.style.opacity = 0; });
    camShot = sm; camT = 0;
    const n = Object.keys(d.photos).length, all = Object.values(E.scenes).filter(q => q.photo).length;
    E.toast(isNew ? `Photo saved in your passport album! ${n}/${all} · 여권 앨범에 저장했어!` : 'New photo saved! · 새 사진으로 바꿨어!');
  }, 380);
};
function camDraw(dt) {
  if (camT < 0 || !camShot) return; camT += dt; const k = E.ease(Math.min(1, camT / 1.1));
  const w = 520 - 380 * k, h = w * 225 / 400, x = W / 2 - w / 2 + (-W / 2 + 160) * k, y = H / 2 - h / 2 + (-H / 2 + 90) * k;
  ctx.save(); ctx.globalAlpha = 1 - Math.max(0, camT - .9) * 3; ctx.translate(x + w / 2, y + h / 2); ctx.rotate(-.06 * (1 - k) + .05 * k);
  ctx.fillStyle = '#fff'; ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 18; ctx.fillRect(-w / 2 - 10, -h / 2 - 10, w + 20, h + 34); ctx.shadowBlur = 0;
  ctx.drawImage(camShot, -w / 2, -h / 2, w, h); ctx.restore(); if (camT > 1.25) camT = -1;
}

/* v19: photo choice. The album keeps one photo per place (the last one taken). */
function camAsk() {
  if (busy || !scene || !scene.photo) return; let pn = $('camAsk');
  if (!pn) { pn = document.createElement('div'); pn.id = 'camAsk'; pn.className = 'sideAsk'; $('stage').appendChild(pn); }
  if (pn.style.display === 'flex') { pn.style.display = 'none'; return; }
  pn.innerHTML = `<b>Take a photo<small>사진 찍기</small></b><button id="caPip">With Pip<small>핍과 함께</small></button><button id="caView">Just the view<small>풍경만</small></button><button class="soft" id="caNo">Not now<small>다음에</small></button>`;
  const close = () => { pn.style.display = 'none'; };
  pn.querySelector('#caPip').onclick = () => { close(); E.photo('pip'); };
  pn.querySelector('#caView').onclick = () => { close(); E.photo('view'); };
  pn.querySelector('#caNo').onclick = () => { close(); E.snd.tap(); };
  pn.style.display = 'flex';
}
E.camAsk = camAsk;

/* ---------- passport panel ---------- */
E.passport = function () {
  const P = $('passport'), st = $('stamps'); st.innerHTML = '';
  Object.keys(E.countries).forEach(id => { const c = E.save.data.countries[id]; if (c && c.visited) st.innerHTML += E.countries[id].stamp(c); });
  if (!st.innerHTML) st.innerHTML = '<p>No stamps yet. Step through the starry door!<span class="ko">아직 도장이 없어. 별빛 문을 지나가 봐!</span></p>';
  const al = $('album'), ph = E.save.data.photos || {}, ids = Object.keys(E.scenes).filter(k => E.scenes[k].photo && ph[k]);
  al.innerHTML = ids.length ? `<h2>Photo album ${ids.length}/${Object.values(E.scenes).filter(q => q.photo).length}<span class="ko">사진 앨범</span></h2>` +
    ids.map(k => { const t = E.scenes[k].title || [k, '']; return `<figure><img src="${ph[k]}" alt=""><figcaption>${t[0]}<span class="ko">${t[1]}</span></figcaption></figure>`; }).join('') : '';
  $('pcode').textContent = E.code.make(E.save.data); $('perr').textContent = ''; $('pin').value = '';
  P.style.display = 'flex';
};
function loadCode(inputId, errId, after) {
  const d = E.code.read($(inputId).value);
  if (!d) { $(errId).textContent = "Hmm, that code doesn't look right. Check each letter."; E.snd.locked(); return; }
  d.settings = E.save.data.settings; E.save.data = d; E.save.store(); E.snd.yay(); after && after();
}

/* ---------- boxes (mini games) ----------
   contract: box.start(api) ; box calls api.done({stars, souvenir...}) or api.cancel() */
E.addBox = (id, box) => { E.boxes[id] = box; };
E.playBox = function (id, opts, onDone, onCancel) {
  E.hush(); $('menu').innerHTML = ''; busy = true; if (window.PipBGM) PipBGM.push(id);   /* v24n: this game's tune (engine/pipbgm_v1.js) */
  const api = {
    opts, easy: E.save.data.settings.easy, ko: () => document.body.classList.contains('ko'),
    done(res) { busy = false; if (window.PipBGM) PipBGM.reset(); onDone && onDone(res || {}); },
    cancel() { busy = false; if (window.PipBGM) PipBGM.reset(); E.refreshMenu(); onCancel && onCancel(); }
  };
  E.boxes[id].start(api);
};
/* iframe box: a mini game living in its own html, talking by postMessage */
E.iframeBox = function (src, bo) {   /* v22: bo.full = the game gets the whole visible screen */
  return { start(api) {
    const host = $('boxhost'), full = !!(bo && bo.full), home = host.parentNode;
    if (full) { document.body.appendChild(host); host.classList.add('full'); host.classList.toggle('xwl', !!bo.xWideLeft); E.fitScreen(); } host.innerHTML = '<button class="x">✕ Stop</button>'; const f = document.createElement('iframe');
    f.setAttribute('allow', 'autoplay'); if (MAP[src] && MAP[src].startsWith('<')) f.srcdoc = MAP[src]; else f.src = src; host.appendChild(f); host.style.display = 'block'; if (E.sfx) E.sfx.box(true);
    f.addEventListener('load', () => { try { f.contentWindow.postMessage(Object.assign({ type: 'pip-box-init', ko: api.ko(), en: !!window.PIP_EN, demo: !!window.PIP_DEMO, voice: !!(E.voice && E.voice.on()) }, api.opts || {}), '*'); } catch (e) {} });
    const end = () => { removeEventListener('message', on); host.style.display = 'none'; host.innerHTML = '';
      if (full) { host.classList.remove('full', 'xwl', 'wide'); host.removeAttribute('style'); host.style.display = 'none'; home.appendChild(host); E.fitScreen(); } if (E.sfx) E.sfx.box(false); if (E.voice) E.voice.stop(); };
    const on = e => { const m = e.data; if (!m || m.type !== 'pip-box-done') return; end(); api.done(m); };
    addEventListener('message', on);
    host.querySelector('.x').onclick = () => { end(); api.cancel(); };
  } };
};

/* ---------- v22: fit the stage to the part of the screen you can really see ----------
   100vh counts the space under the phone address bar, so phones in landscape cut the top and bottom.
   visualViewport is the visible part. Small screens: words and buttons grow by --k (zoom). */
const canTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints || 0) > 0;
E.fitScreen = function () {
  const st = $('stage'); if (!st) return; const v = window.visualViewport;
  const vw = v ? v.width : innerWidth, vh = v ? v.height : innerHeight, ox = v ? v.offsetLeft : 0, oy = v ? v.offsetTop : 0;
  const w = Math.max(1, Math.min(vw, vh * W / H));
  st.style.width = w + 'px'; st.style.left = (ox + vw / 2) + 'px'; st.style.top = (oy + vh / 2) + 'px';
  const k = Math.max(1, Math.min(1.5, 1 + (1000 - w) / 900));
  document.body.style.setProperty('--k', k.toFixed(3)); document.body.classList.toggle('sm', k > 1.01);
  const host = $('boxhost'), full = host && host.classList.contains('full');
  if (full) { const hs = host.style; hs.left = ox + 'px'; hs.top = oy + 'px'; hs.width = vw + 'px'; hs.height = vh + 'px'; host.classList.toggle('wide', vw > vh); }
  let tp = $('turnPh');
  if (!tp) { tp = document.createElement('div'); tp.id = 'turnPh';
    tp.innerHTML = '<div class="tpIc">&#8635;</div><b>Please turn your phone sideways</b><span>휴대폰을 가로로 돌려 주세요</span><button id="tpOk" style="margin-top:10px;font-size:15px;padding:9px 16px;border-radius:12px;border:2px solid #ffe9a8;background:transparent;color:#ffe9a8">Play like this · 이대로 하기</button>'; document.body.appendChild(tp);
    tp.querySelector('#tpOk').onclick = () => { E._tpOk = 1; E.fitScreen(); }; }
  const coarse = window.matchMedia ? matchMedia('(pointer: coarse)').matches : canTouch;   /* v23: phones and tablets only, not a tall computer window */
  tp.style.display = coarse && !full && !E._tpOk && vh > vw * 1.05 ? 'flex' : 'none';
};
addEventListener('resize', () => { E.fitScreen(); setTimeout(E.fitScreen, 150); });
addEventListener('orientationchange', () => { setTimeout(E.fitScreen, 150); setTimeout(E.fitScreen, 500); });
if (window.visualViewport) { visualViewport.addEventListener('resize', E.fitScreen); visualViewport.addEventListener('scroll', E.fitScreen); }

/* ---------- boot ---------- */
E.boot = function (opt) {
  E.fitScreen();
  cv = $('c'); ctx = cv.getContext('2d'); E.ctx = ctx;
  cv.addEventListener('pointerdown', onTap);
  const had = E.save.load(); if (window.PIP_EN) { E.save.data.settings.ko = false; document.body.classList.add('en'); }   /* v25 (12/20): English only build */
  if (E.save.data.settings.ko && !window.PIP_EN) document.body.classList.add('ko');
  /* v25: English only build. Any Korean left in buttons, cards and notes is taken out of the page as it appears. */
  if (window.PIP_EN) { const HG = /[\s·:,]*[\u3131-\ud7a3][\u3131-\ud7a3\s0-9·:,!?.~()%★]*/g;
    const clean = root => { const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n; const L = []; while ((n = w.nextNode())) if (/[\u3131-\ud7a3]/.test(n.nodeValue)) L.push(n);
      L.forEach(t => { t.nodeValue = t.nodeValue.replace(HG, ' ').replace(/\s+$/, '').replace(/^\s+(?=\S)/, m => t.previousSibling ? ' ' : ''); }); };
    clean(document.body); new MutationObserver(ms => ms.forEach(m => { m.addedNodes.forEach(x => { if (x.nodeType === 1) clean(x); else if (x.nodeType === 3 && x.parentNode) clean(x.parentNode); });
      if (m.type === 'characterData' && m.target.parentNode && /[\u3131-\ud7a3]/.test(m.target.nodeValue)) clean(m.target.parentNode); })).observe(document.body, { childList: true, subtree: true, characterData: true }); }
  $('tKo').classList.toggle('on', !!E.save.data.settings.ko);
  $('tKo').onclick = () => { const on = document.body.classList.toggle('ko'); $('tKo').classList.toggle('on', on); E.save.data.settings.ko = on; E.save.store(); };
  $('tPass').onclick = () => { E.audio(); if (E.sfx) E.sfx.play('open'); E.passport(); };
  $('tCam').onclick = () => { E.audio(); E.snd.tap(); camAsk(); };
  $('pClose').onclick = () => { $('passport').style.display = 'none'; if (E.sfx) E.sfx.play('close'); };
  $('pPrint').onclick = () => window.print();
  $('pLoad').onclick = () => loadCode('pin', 'perr', () => { $('passport').style.display = 'none'; E.toast('Passport loaded! / 여권을 불러왔어!'); E.go(opt.home, 'star'); });
  // start card
  const startCard = $('start'); startCard.style.display = 'flex';
  $('sGo').textContent = had && E.save.has() ? 'Continue' : 'Start';
  $('sGo').onclick = () => { E.audio(); startCard.style.display = 'none'; E.go(opt.home, 'star'); };
  $('sCode').onclick = () => { $('sCodeBox').style.display = 'block'; };
  $('sLoad').onclick = () => loadCode('sin', 'serr', () => { startCard.style.display = 'none'; E.go(opt.home, 'star'); });
  if (!E.save.ok) $('serr').textContent = 'This browser cannot save progress. Your passport code still works.';
  /* v20d (11/12): load in two parts. First what the secret room needs (about 2MB), then the big pictures while the child plays in the room.
     Leaving the room before they have all arrived shows the loading card with its bar until they have. */
  const LD = $('loading'); LD.innerHTML = '<div class="ldBox"><div class="ldT">Packing our bags...<small>여행 가방 싸는 중...</small></div><div class="ldBar"><i></i></div><div class="ldP">0%</div></div>';
  const ldSet = k => { const b = LD.querySelector('.ldBar i'), q = LD.querySelector('.ldP'), n = Math.round(Math.max(0, Math.min(1, k)) * 100) + '%'; if (b) b.style.width = n; if (q) q.textContent = n; };
  const later = p => /\/italy\/([a-z0-9]+_bg|vap_[a-z]+)\.(jpg|webp)$/.test(p) || /* v20l: backgrounds are webp now */ /\/(toys|glassart|mask2|glass)\//.test(p) || /\/japan\//.test(p);   /* v21 */
  const all = opt.preload || [], first = all.filter(p => !later(p)), rest = all.filter(later);
  let restLeft = rest.length, waitGo = null; const goNow = E.go;
  E.go = function (id, how, arg) {
    if (restLeft > 0 && id !== opt.home) { if (!waitGo) { LD.style.display = 'flex'; ldSet(1 - restLeft / rest.length); } waitGo = () => goNow(id, how, arg); return; }
    return goNow(id, how, arg); };
  E._load = () => ({ first: first.length, rest: rest.length, restLeft, waiting: !!waitGo });   /* for tests only */
  E.load(first, () => { LD.style.display = 'none';
      E.load(rest, () => { restLeft = 0; if (waitGo) { const g = waitGo; waitGo = null; LD.style.display = 'none'; g(); } },
        left => { restLeft = left; if (waitGo) ldSet(1 - left / rest.length); }); },
    left => ldSet(1 - left / first.length));
  let last = performance.now();
  (function loop(t) { const dt = Math.min(.05, (t - last) / 1000); last = t; frame(dt); requestAnimationFrame(loop); })(last);
};
})();
