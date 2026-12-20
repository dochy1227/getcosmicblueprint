/* Pip's secret room — part of ENGINE v1 (shared by every country) */
(function () {
const E = PipEngine;
const IMGS = ['img/room/room_bg.webp', 'img/room/fairy_front.webp', 'img/room/fairy_side.webp', 'img/room/fairy_bag.webp', 'img/room/plate_it.webp', 'img/room/plate_blank.webp', 'img/room/tbox_closed.webp', 'img/room/tbox_open.webp', 'img/room/dorantri_off.webp', 'img/room/dorantri_on.webp'];
E.preload = (E.preload || []).concat(IMGS);

/* cabinet compartments (canvas px). Each country owns one row. */
const COLS_A = [[547, 700], [707, 953], [967, 1120]], COLS_B = [[547, 687], [700, 980], [993, 1120]], COLS_C = [[547, 727], [740, 940], [950, 1120]];
E.CABINET = [
  { bottom: 327, top: 215, cols: COLS_A },
  { bottom: 433, top: 340, cols: COLS_B },
  { bottom: 540, top: 446, cols: COLS_B },
  { bottom: 640, top: 553, cols: COLS_C }
];
const slots = () => E.CABINET.flatMap((r, ri) => r.cols.map(([a, b], ci) => ({ ri, ci, x: (a + b) / 2, w: b - a, bottom: r.bottom - 4, top: r.top })));
const DOOR_IN = { x: 73, y: 200, w: 267, h: 500 }, DOOR_OUT = { x: 1300, y: 230, w: 273, h: 470 }, PLATE = { x: 1436, y: 300 };
const inR = (r, x, y) => x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h;

let pip, glowSlots = [], firstTime = false, hasFreshItem = false;
const L = {
  hello: [["Welcome to my secret room! Shh... nobody knows where it is.", "내 비밀의 방에 온 걸 환영해! 쉿, 여기가 어딘지는 아무도 몰라."],
          ["See that starry door? It can take us all over the world. Tap it!", "저 별빛 문 보여? 세계 곳곳으로 데려다줘. 눌러 봐!"]],
  back: [["Home sweet secret room!", "비밀의 방에 돌아왔다!"]],
  newStuff: ["Look! Our new souvenirs are on the shelf.", "봐! 새 기념품이 장식장에 올라갔어."],
  again: ["Where to next? The starry door is ready when you are.", "다음엔 어디로 갈까? 별빛 문은 언제든 준비돼 있어."],
  locked: [["Not yet! This door stays shut... for now.", "아직은 열 수 없어. 지금은 꼭 닫혀 있어야 해."],
           ["That's the door we came in. It's a secret for another day.", "우리가 들어온 문이야. 그 비밀은 다음에 알려 줄게."]],
  empty: [["This shelf is empty. Where should we go to fill it?", "여긴 아직 비어 있어. 어디 가서 채워 볼까?"],
          ["Empty for now... I wonder what will go here someday.", "지금은 비었어. 언젠가 여기엔 뭐가 놓일까?"]],
  cabinet: ["This is our souvenir cabinet. Let's fill it up!", "우리 기념품 장식장이야. 같이 채워 보자!"],
  pip: [["Oh, that tickles!", "히히, 간지러워!"], ["I'm Pip! I live here... most of the time.", "나는 핍이야! 대부분 여기서 지내."],
        ["My bell jingles when I'm happy.", "기분 좋으면 내 방울이 딸랑거려."]],
  go: ["Here we go! Hold on tight!", "출발! 꽉 잡아!"]
};
let n = 0; const pickL = a => a[(n++) % a.length];

function fairy(x, y) {
  const p = { x, y, s: 1, img: 'img/room/fairy_front.webp', t: 0, hop: 0, flip: false, alpha: 1, box: null,
    update(dt) { this.t += dt; this.hop = Math.max(0, this.hop - dt); },
    draw() { const b = Math.abs(Math.sin(this.hop * 10)) * 18 * (this.hop > 0 ? 1 : 0), br = 1 + Math.sin(this.t * 2.4) * .012;
      this.box = E.spr(this.img, this.x, this.y - b, this.s, { flip: this.flip, alpha: this.alpha, sy: br }); },
    hit(x, y) { return E.hitBox(this.box, x, y, 10); },
    tap() { this.hop = .6; E.snd.bell(); const l = pickL(L.pip); E.say(l[0], l[1]); }
  };
  return p;
}

function plateFor() {
  /* v21 (11/16): the nameplate shows the country the door is set to (save: dest). Venice until Kyoto is picked. */
  const id = E.save.data.dest; return (id && E.countries[id]) || E.countries.it;
}
/* v21: with more than one country the door asks where to go first. One big card, a picture of each map. */
const DEST_LINE = ["Where shall we go?", "어디로 갈까?"];
function chooseDest(then) {
  const L = Object.values(E.countries).filter(c => c.door); if (L.length < 2) { then(); return; }
  let pn = document.getElementById('dest');
  if (!pn) { pn = document.createElement('div'); pn.id = 'dest'; pn.className = 'panel'; document.getElementById('stage').appendChild(pn); }
  pn.innerHTML = `<div class="card"><h1>${DEST_LINE[0]}<span class="ko">${DEST_LINE[1]}</span></h1>
    <div style="display:flex;gap:2cqw;justify-content:center;flex-wrap:wrap;margin:1.2cqw 0">${L.map(c => `<button class="big destB" data-c="${c.id}" style="display:flex;flex-direction:column;align-items:center;gap:.6cqw;padding:1cqw 1.2cqw">
      <img src="${E.url(c.door.img)}" alt="" style="width:22cqw;aspect-ratio:16/9;object-fit:cover;border-radius:1cqw;display:block">
      <span>${c.door.en}</span><small>${c.door.ko}</small></button>`).join('')}</div>
    <button class="big soft" id="destNo">Not now<small>다음에</small></button></div>`;
  /* v24o: the card opens under the finger that tapped the door; ignore that same tap (phones: it landed on Kyoto) */
  const t0 = performance.now(), early = () => performance.now() - t0 < 500;
  pn.querySelectorAll('.destB').forEach(b => b.onclick = () => { if (early()) return; pn.style.display = 'none'; E.audio(); E.snd.tap(); E.save.data.dest = b.dataset.c; E.save.store(); then(); });
  pn.querySelector('#destNo').onclick = () => { if (early()) return; pn.style.display = 'none'; E.snd.tap(); };
  pn.style.display = 'flex'; E.say(DEST_LINE[0], DEST_LINE[1]);
}


/* v20 (11/12): THE TREASURE BOX. One box for the whole world trip, on the floor in front of the cabinet (v20g: moved to the middle, a bit smaller).
   Each country adds itself to E.TBOX.list:
     { id, name: [en, ko], items: () => [{ k, en, ko, info: [en, ko], img, has }], unlocked: () => bool, keyImg, magic: (k, imgEl) => void }
   Locked until a country's key is found (Venice: the old brass key). Tap: the key flies in, the box opens, the panel shows
   one tab per country. Found treasures show their picture (tap = magic), missing ones a shadow. */
E.TBOX = E.TBOX || { list: [] };
const TB = { x: 870, bottom: 872, w: 200 };
let tbT = -1, tbOpen = false;
const tbLines = {
  locked: [["It's locked tight. We need a key to open it!", "꼭 잠겨 있어. 열려면 열쇠가 필요해!"],
           ["Our treasure box! Somewhere out there is a key for it.", "우리 보물 상자야! 어딘가에 이 상자 열쇠가 있을 거야."]],
  open: ["Click! Let's look inside our treasure box!", "찰칵! 보물 상자 안을 들여다보자!"]
};
const tbUnlocked = () => E.TBOX.list.some(c => c.unlocked && c.unlocked());
function tbRect() { const im = E.IMG['img/room/tbox_closed.webp'], s = im && im.width ? TB.w / im.width : 1, h = im && im.width ? im.height * s : 190;
  return { x: TB.x - TB.w / 2, y: TB.bottom - h, w: TB.w, h }; }
function drawTBox(t) {
  const ctx = E.ctx, k = tbT < 0 ? 0 : E.time() - tbT, opening = tbT >= 0 && k > .75, im = E.IMG['img/room/' + (tbOpen || opening ? 'tbox_open.webp' : 'tbox_closed.webp')];
  ctx.save(); ctx.fillStyle = 'rgba(60,30,20,.28)'; ctx.beginPath(); ctx.ellipse(TB.x, TB.bottom - 4, TB.w * .52, 16, 0, 0, 7); ctx.fill(); ctx.restore();
  if (im && im.width) { const s = TB.w / im.width, w = im.width * s * (opening && k < 1 ? 1 + (1 - (k - .75) * 4) * .04 : 1), h = im.height * s; ctx.drawImage(im, TB.x - w / 2, TB.bottom - h, w, h); }
  const un = tbUnlocked();
  if (un && !E.save.data.seen.tboxOpen && tbT < 0 && !tbOpen) E.glow(TB.x, TB.bottom - 90, 150, 105, .9);   // a key is ready: come and open me
  else if ((t * .35) % 4 < .6) E.star(TB.x + 70, TB.bottom - 170, 10 * Math.sin(((t * .35) % 4) / .6 * Math.PI), 'rgba(255,245,200,.95)');
  if (tbT >= 0 && k < .8) { const c = E.TBOX.list.find(q => q.unlocked && q.unlocked()), key = c && E.IMG[c.keyImg], u = E.ease(Math.min(1, k / .6));
    if (key && key.width) { const s = .2, x = TB.x + 150 * (1 - u), y = TB.bottom - 92 - 170 * (1 - u); ctx.save(); ctx.translate(x, y); ctx.rotate(-1.2 * (1 - u) + (k > .6 ? (k - .6) * 6 : 0));
      ctx.drawImage(key, -key.width * s / 2, -key.height * s / 2, key.width * s, key.height * s); ctx.restore(); } }
  if (tbT >= 0 && k > 1.6) tbT = -1;
}
function tapTBox() {
  if (!tbUnlocked()) { E.snd.locked(); const l = pickL(tbLines.locked); E.say(l[0], l[1]); return; }
  if (tbT >= 0 || tbOpen) return;
  tbT = E.time(); E.sfx.or('key', () => E.tone(900, 0, .1, 'square', .04)); setTimeout(() => E.sfx.or('chest', () => E.tone(700, 0, .12, 'square', .05)), 550);
  setTimeout(() => { E.snd.magic(); E.burst(TB.x, TB.bottom - 120, 26, '#ffd36b'); tbOpen = true; }, 760);
  E.say(tbLines.open[0], tbLines.open[1]);
  setTimeout(() => tboxPanel(), 1500);
  E.save.data.seen.tboxOpen = 1; E.save.store();
}
let tbTab = null;
function tboxPanel() {
  let pn = document.getElementById('tbox');
  if (!pn) { pn = document.createElement('div'); pn.id = 'tbox'; pn.className = 'panel'; document.getElementById('stage').appendChild(pn); }
  const L = E.TBOX.list; if (!L.length) return;
  const c = L.find(q => q.id === tbTab) || L[0]; tbTab = c.id;
  const items = c.items(), n = items.filter(q => q.has).length;
  const tabs = L.map(q => `<button class="tab${q === c ? ' on' : ''}" data-c="${q.id}">${q.name[0]}<small>${q.name[1]}</small></button>`).join('');
  const cells = items.map(q => q.has
    ? `<figure class="tr"><img src="${E.url(q.img)}" alt="" data-k="${q.k}" title="Tap for magic"><figcaption>${q.en}<span class="ko">${q.ko}</span><i>${q.info[0]}<span class="ko">${q.info[1]}</span></i></figcaption></figure>`
    : `<figure class="tr empty"><img src="${E.url(q.img)}" alt=""><figcaption>Still hiding<span class="ko">아직 숨어 있어</span></figcaption></figure>`).join('');
  pn.innerHTML = `<div class="card"><h1>Pip's Treasure Box<span class="ko">핍의 보물 상자</span></h1>
    <div class="tabs">${tabs}</div>
    <h2>${c.name[0]} ${n}/${items.length}<span class="ko">${c.name[1]} 보물</span></h2>
    <div class="grid">${cells}</div>
    <p class="say" id="tbSay">Tap a treasure to see its magic!<span class="ko">보물을 누르면 마법이 보여!</span></p>
    <button class="big soft" id="tbX">Close</button></div>`;
  pn.querySelectorAll('button.tab').forEach(b => b.onclick = () => { tbTab = b.dataset.c; E.snd.tap(); tboxPanel(); });
  pn.querySelectorAll('img[data-k]').forEach(im => im.onclick = () => { E.audio(); c.magic(im.dataset.k, im, document.getElementById('tbSay')); });
  pn.querySelector('#tbX').onclick = () => { pn.style.display = 'none'; E.sfx.or('close', E.snd.tap); tbOpen = false; E.voice && E.voice.stop(); };
  pn.style.display = 'flex';
}
E.tboxPanel = tboxPanel;

/* v20g (11/14): DORANTRI, the shared triangle puzzle. A stand on the floor between the mask bust and the treasure box.
   It shimmers now and then; tap: it lights up, Pip says one line, the game opens full screen (boxes/dorantri_v23.html). */
const DT = { x: 585, bottom: 885, w: 165 };
const dtLine = ["Let's play Dorantri!", "도란트리 하자!"];
let dtT = -1;
function dtRect() { const im = E.IMG['img/room/dorantri_off.webp'], h = im && im.width ? im.height * DT.w / im.width : 238;
  return { x: DT.x - DT.w / 2 + 8, y: DT.bottom - h + 6, w: DT.w - 16, h: h - 6 }; }
function drawDorantri(t) {
  const ctx = E.ctx, off = E.IMG['img/room/dorantri_off.webp'], on = E.IMG['img/room/dorantri_on.webp']; if (!off || !off.width) return;
  const w = DT.w, h = off.height * DT.w / off.width, x = DT.x - w / 2, y = DT.bottom - h;
  ctx.save(); ctx.fillStyle = 'rgba(60,30,20,.26)'; ctx.beginPath(); ctx.ellipse(DT.x, DT.bottom - 6, DT.w * .45, 13, 0, 0, 7); ctx.fill(); ctx.restore();
  ctx.drawImage(off, x, y, w, h);
  const a = dtT >= 0 ? Math.min(1, (E.time() - dtT) * 4) : .3 * Math.max(0, Math.sin(t * 1.3) * 1.6 - .6);
  if (on && on.width && a > .01) { ctx.save(); ctx.globalAlpha = Math.min(1, a); ctx.drawImage(on, x, y, w, h); ctx.restore(); }
}
function tapDorantri() {
  if (window.PIP_DEMO && !E.boxes.dorantri) { E.snd.tap(); E.say("Dorantri is waiting for you on the full trip!", "도란트리는 전체 여행에서 기다리고 있어!"); return; }   /* v25 demo */
  if (dtT >= 0 || !E.boxes.dorantri) return;
  dtT = E.time(); E.snd.magic(); E.burst(DT.x, DT.bottom - 160, 22, '#ffe08a'); E.say(dtLine[0], dtLine[1]); E.setBusy(true);
  const back = () => { dtT = -1; E.refreshMenu(); };
  setTimeout(() => { E.setBusy(false); E.playBox('dorantri', {}, back, back); }, 1700);
}
/* v20: little particle layer above panels (CSS px of the stage), for treasure magic in the box and the pouch. Shared by every country. */
E.pfx = (function () {
  let cv = null, cx = null, list = [], run = false, last = 0;
  function ensure() { const st = document.getElementById('stage'); if (!cv) { cv = document.createElement('canvas'); cv.id = 'pfx'; cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:12;pointer-events:none'; st.appendChild(cv); cx = cv.getContext('2d'); }
    const r = window.devicePixelRatio || 1, w = st.clientWidth, h = st.clientHeight; if (cv.width !== Math.round(w * r)) { cv.width = Math.round(w * r); cv.height = Math.round(h * r); } cx.setTransform(r, 0, 0, r, 0, 0); return st; }
  function at(el) { const st = ensure(), a = st.getBoundingClientRect(), b = el.getBoundingClientRect(); return { x: b.left - a.left + b.width / 2, y: b.top - a.top + b.height / 2, w: b.width, h: b.height }; }
  function loop(now) { const dt = Math.min(.05, (now - (last || now)) / 1000); last = now; const W = cv.width, H = cv.height; cx.save(); cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, W, H); cx.restore();
    list.forEach(p => { p.t += dt; p.x += (p.vx || 0) * dt; p.y += (p.vy || 0) * dt; p.vy = (p.vy || 0) + (p.g || 0) * dt; const k = p.t / p.life; if (k < 1 && p.t > 0) { cx.save(); p.draw(cx, k, p); cx.restore(); } });
    list = list.filter(p => p.t < p.life);
    if (list.length) requestAnimationFrame(loop); else { run = false; last = 0; } }
  function add(p) { ensure(); p.t = p.t || 0; list.push(p); if (!run) { run = true; requestAnimationFrame(loop); } }
  return { add, at };
})();

E.addScene('room', {
  bg: 'img/room/room_bg.webp',
  menu: [{ icon: '✨', en: 'Go traveling', ko: '여행 떠나기', hot: () => true, go: () => depart() }],
  enter(arg) {
    firstTime = !E.save.data.seen.room;
    pip = E.actor(fairy(arg === 'return' ? 1436 : 1180, arg === 'return' ? 700 : 900));
    if (arg === 'return') { pip.s = .4; pip.alpha = 0; }
    glowSlots = [];
    Object.values(E.countries).forEach(c => { const d = E.save.data.countries[c.id]; if (d && d.fresh && d.fresh.length) glowSlots.push(...d.fresh.map(ci => [c.row, ci])); });
    hasFreshItem = (E.save.data.room.items || []).some(q => q.fresh);
    // cabinet + doors as one actor drawn behind Pip
    E.actor({ z: -1, draw: drawRoomThings, hit: () => true, tap: tapRoom });
  },
  ready(arg) {
    if (arg === 'return') {
      E.snd.magic(); E.burst(1436, 520, 26, '#d8c8ff'); E.setBusy(true); let t = 0;
      E.overlay(dt => { t += dt; const k = E.ease(Math.min(1, t / 1.2)); pip.x = 1436 - 256 * k; pip.y = 700 + 200 * k; pip.s = .4 + .6 * k; pip.alpha = Math.min(1, t * 2);
        if (t >= 1.2) { E.overlay(null); E.setBusy(false); afterReturn(); } });
      return;
    }
    if (firstTime) { E.save.data.seen.room = 1; E.save.store(); E.talk(L.hello.concat([L.cabinet])); }
    else E.talk([L.again]);
  },
  leave() { Object.values(E.save.data.countries).forEach(d => { if (d.fresh) d.fresh = []; }); (E.save.data.room.items || []).forEach(q => delete q.fresh); E.save.store(); }
});

function afterReturn() {
  if (E.magic && E.magic.cameBackEmpty()) { E.talk([L.back[0]].concat(E.magic.restLines())); return; }
  if (glowSlots.length || hasFreshItem) { pip.img = 'img/room/fairy_bag.webp'; E.talk([L.back[0], L.newStuff, L.again], () => pip.img = 'img/room/fairy_front.webp'); }
  else E.talk([L.back[0], L.again]);
}

function drawRoomThings(t) {
  const ctx = E.ctx;
  // nameplate on the starry door
  const c = plateFor(); const pl = E.IMG['img/room/plate_it.webp'];
  const lv = E.magic ? E.magic.level() : 1;   // v14: the nameplate dims when its magic is used up and brightens as it rests
  if (pl) { E.spr(pl, PLATE.x, PLATE.y + 48, .78, { shadow: false, alpha: .35 + .65 * lv });
    ctx.save(); ctx.globalAlpha = .4 + .6 * lv; ctx.font = 'bold 30px Georgia, serif'; ctx.fillStyle = '#5a3414'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(c.plate, PLATE.x, PLATE.y + 2); ctx.restore(); }
  // starry door gently shimmers and glows to invite a tap
  E.glow(DOOR_OUT.x + DOOR_OUT.w / 2, DOOR_OUT.y + DOOR_OUT.h * .62, DOOR_OUT.w * .42, DOOR_OUT.h * .42, .8);
  // souvenirs
  const S = slots();
  Object.values(E.countries).forEach(cn => { const d = E.save.data.countries[cn.id]; if (!d) return;
    S.filter(s => s.ri === cn.row).forEach(s => cn.drawSlot(d, s.ci, s, t)); });
  // things placed in the room (save: room.items [{id, x, y, fresh}]); each country registers how to draw them in E.items
  (E.save.data.room.items || []).forEach(it => { const f = E.items && E.items[it.id]; if (!f) return; f.draw(ctx, it, t); if (it.fresh) E.glow(it.x, it.y, 100, 70, .9); });
  drawDorantri(t);   // v20g
  drawTBox(t);   // v20
  glowSlots.forEach(([ri, ci]) => { const s = S.find(q => q.ri === ri && q.ci === ci); if (s) E.glow(s.x, (s.top + s.bottom) / 2, s.w * .45, (s.bottom - s.top) * .5, .9); });
}

function tapRoom(x, y) {
  if (inR(DOOR_IN, x, y)) { E.snd.locked(); const l = pickL(L.locked); E.say(l[0], l[1]); return; }
  if (E.hitBox(tbRect(), x, y, 12)) { tapTBox(); return; }   // v20 treasure box
  if (E.hitBox(dtRect(), x, y, 6)) { tapDorantri(); return; }   // v20g Dorantri
  const it = (E.save.data.room.items || []).find(q => E.items && E.items[q.id] && Math.hypot(q.x - x, q.y - y) < 95);
  if (it) { E.snd.sparkle(); const l = E.items[it.id].line(it); E.say(l[0], l[1]); return; }
  if (inR(DOOR_OUT, x, y) || Math.hypot(x - PLATE.x, y - PLATE.y) < 90) { depart(); return; }
  const s = slots().find(s => x > s.x - s.w / 2 && x < s.x + s.w / 2 && y > s.top - 20 && y < s.bottom + 6);
  if (s) {
    const cn = Object.values(E.countries).find(c => c.row === s.ri), d = cn && E.save.data.countries[cn.id];
    const l = d && cn.slotLine(d, s.ci);
    if (l) { E.snd.sparkle(); E.say(l[0], l[1]); } else { E.snd.tap(); const e = pickL(L.empty); E.say(e[0], e[1]); }
  }
}

function depart() {
  if (E.isBusy()) return;
  if (E.magic && !E.magic.canGo()) { E.snd.locked(); E.talk(E.magic.restLines()); return; }   // v14: wait until the nameplate is half full
  chooseDest(departNow);
}
function departNow() {
  if (E.isBusy()) return;
  E.save.data.trip = (E.save.data.trip | 0) + 1; E.save.store();   // v14: a new trip (the fairy plays new tricks)
  const c = plateFor(); E.hush(); E.say(L.go[0], L.go[1]); E.setBusy(true); E.snd.magic();
  pip.img = 'img/room/fairy_side.webp'; const x0 = pip.x, y0 = pip.y; let t = 0;
  E.overlay(dt => { t += dt; const k = E.ease(Math.min(1, t / 1.6));
    pip.x = x0 + (1436 - x0) * k; pip.y = y0 + (690 - y0) * k; pip.s = 1 - .6 * k; if (t > 1.2) pip.alpha = Math.max(0, 1 - (t - 1.2) * 3);
    if (Math.random() < .5) E.burst(1436 + E.rnd(-80, 80), E.rnd(300, 650), 1, '#e6dcff');
    if (t >= 1.7) { E.overlay(null); E.setBusy(false); E.go(c.enterScene, 'flash', 'arrive'); } });
}
})();
