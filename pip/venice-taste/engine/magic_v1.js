/* Pip World Trip: NAMEPLATE MAGIC v1 (2026-11-09, engine part, shared by every country)
   The starry door's nameplate carries Pip and the child to a country. While they stay there, the magic slowly runs down.
   Bar at the top middle of every screen. At half, Pip asks for 10 stars + 1 fog drop to refill (+10 min).
   Empty: when no mini game is running, back to the secret room. The nameplate rests and fills up again by itself
   (in the secret room and while the game is closed). Can travel again from half full.
   Saved in the browser only (E.save.data.magic). NOT in the passport code.
   A country gives the costs through E.countries[id].magicPay = { stars(), fog(), pay(), where() }. */
(function () {
'use strict';
const E = PipEngine;
const M = E.magic = { FULL: 20 * 60, ADD: 10 * 60, REST: 5 * 60, MIN_GO: .5, STARS: 10, FOG: 1, LOW: 120 };   // seconds; REST = empty to full while resting
const $ = id => document.getElementById(id);
const d = () => { const s = E.save.data; if (!s.magic || typeof s.magic.left !== 'number') s.magic = { left: M.FULL, t: Date.now() }; return s.magic; };
M.level = () => E.clamp(d().left / M.FULL, 0, 1);
const inTrip = () => { const id = E.sceneId(); return !!id && id !== 'room'; };
const frozen = () => { const sc = E.scenes[E.sceneId()]; return !!(sc && sc.country === 'jp'); };   /* v21: Kyoto has no stars or fog drops yet, so the magic waits */
const country = () => E.countries.it;          // engine 1: Italy only
const boxOpen = () => { const h = $('boxhost'); return (h && h.style.display === 'block') || [...document.querySelectorAll('.boxui')].some(b => b.style.display && b.style.display !== 'none'); };
const quiet = () => !E.isBusy() && !boxOpen() && $('bubble').style.display === 'none' && ![...document.querySelectorAll('.panel')].some(p => p.style.display === 'flex');

const T = {
  first: [["The nameplate's magic brought us to Venice!", "이 명패의 마법 덕분에 베네치아에 온 거야!"], ["See the magic bar up top? It slowly runs down here!", "위에 있는 마법 막대를 봐! 여기 있는 동안 조금씩 줄어들어."]],
  half: [["Our magic is fading! We need ten stars and one fog drop!", "마법이 줄고 있어! 별 열 개와 안개방울 하나가 필요해!"], ["Give them to me, and I can refill our magic!", "그걸 나에게 주면 마법을 다시 채울 수 있어!"]],
  thanks: ["Thank you! Look, the nameplate's magic is filling up!", "고마워! 와아, 명패에 마법이 다시 차오른다!"],
  noStars: [["We need more stars! Try the gondola or the fairy wall game!", "별이 부족해! 곤돌라와 요정 벽 놀이에서 모아 보자!"], ["You can earn stars by fixing the fairy's tricks, too!", "요정의 장난을 바로잡아도 별을 받을 수 있어!"]],
  noFog: [["We need a fog drop! Look around for hidden ones!", "안개방울이 부족해! 장면 곳곳을 살펴보자!"]],
  low: [["Our magic is almost gone! We'll have to go back to our secret room soon!", "마법이 거의 없어! 곧 비밀의 방으로 돌아가야 해!"]],
  rest: [["The nameplate is resting and gathering more magic!", "명패가 쉬면서 마법을 다시 모으고 있어!"], ["When it's full, let's go back to Venice!", "마법이 차면 다시 베네치아로 모험을 떠나자!"]]
};

/* ---------- bar ---------- */
function makeBar() {
  if ($('magic')) return;
  const b = document.createElement('div'); b.id = 'magic'; b.className = 'ui';
  b.innerHTML = '<span class="ic">✦</span><div class="track"><div class="fill"></div></div><span class="lb"></span>';
  b.addEventListener('pointerdown', e => { e.stopPropagation(); E.audio(); E.snd.tap(); openGive(); });
  $('stage').appendChild(b);
}
function drawBar() {
  const b = $('magic'); if (!b) return; const id = E.sceneId();
  if (!id || frozen()) { b.style.display = 'none'; return; } b.style.display = 'flex';
  const lv = M.level(); b.querySelector('.fill').style.width = (lv * 100).toFixed(1) + '%';
  b.classList.toggle('low', inTrip() && lv < .25); b.classList.toggle('rest', !inTrip());
  b.querySelector('.lb').textContent = inTrip() ? '' : lv >= M.MIN_GO ? 'Ready!' : 'Resting…';
}

/* ---------- give panel: 10 stars + 1 fog drop = +10 min ---------- */
function openGive() {
  if (!inTrip()) { if (M.level() < M.MIN_GO) E.talk(T.rest); else E.say("The nameplate has enough magic. Let's go!", "명패에 마법이 충분해. 출발하자!"); return; }
  if (E.isBusy() || boxOpen()) return;
  const c = country(), p = c && c.magicPay; if (!p) return;
  let pn = $('magicGive');
  if (!pn) { pn = document.createElement('div'); pn.id = 'magicGive'; pn.className = 'panel'; $('stage').appendChild(pn); }
  const st = p.stars(), fg = p.fog(), okS = st >= M.STARS, okF = fg >= M.FOG, full = d().left >= M.FULL - 5;
  pn.innerHTML = `<div class="card"><h1>Nameplate magic<span class="ko">명패의 마법</span></h1>
    <div class="mg-bar"><div style="width:${(M.level() * 100).toFixed(0)}%"></div></div>
    <p class="note">Give Pip 10 stars and 1 fog drop to add more magic time.<span class="ko">별 10개와 안개방울 1개를 핍에게 주면 마법 시간이 늘어나요.</span></p>
    <div class="mg-cost"><div class="${okS ? 'ok' : 'no'}"><b>★ ${st} / ${M.STARS}</b><span class="ko">별</span></div>
      <div class="${okF ? 'ok' : 'no'}"><b>☁ ${fg} / ${M.FOG}</b><span class="ko">안개방울</span></div></div>
    <div style="display:flex;gap:16px;justify-content:center;flex-wrap:wrap">
    <button class="big soft" id="mgNo">Not now<small>나중에</small></button>
    <button class="big" id="mgYes" ${okS && okF && !full ? '' : 'disabled style="opacity:.45"'}>Give<small>건네기</small></button></div>
    ${full ? '<p class="note">The magic is full right now!<span class="ko">지금은 마법이 가득 차 있어!</span></p>' : ''}</div>`;
  pn.querySelector('#mgNo').onclick = () => { pn.style.display = 'none'; E.snd.tap(); if (!full) missing(okS, okF); };
  pn.querySelector('#mgYes').onclick = () => { if (!(okS && okF) || full) return; pn.style.display = 'none'; give(); };
  pn.style.display = 'flex';
}
function missing(okS, okF) { const L = []; if (!okS) L.push(...T.noStars); if (!okF) L.push(...T.noFog); if (L.length) E.talk(L); }
function give() {
  const p = country().magicPay; p.pay(M.STARS, M.FOG);
  const m = d(); m.left = Math.min(M.FULL, m.left + M.ADD); m.half = m.left <= M.FULL / 2 ? 1 : 0; m.low = 0; E.save.store();
  E.snd.magic(); E.burst(836, 30, 30, '#e6dcff'); E.talk([T.thanks]); drawBar();
}

/* ---------- clock ---------- */
let last = Date.now(), saveT = 0, firstWait = 0;
function tick() {
  const now = Date.now(), dt = Math.min(5, (now - last) / 1000); last = now; if (!E.save || !E.sceneId()) return;
  const m = d();
  if (document.hidden) { m.t = now; return; }
  if (frozen()) { m.t = now; drawBar(); return; }
  if (inTrip()) {
    m.left = Math.max(0, m.left - dt); m.t = now;
    const sd = E.save.data.seen;
    if (!sd.magic) { if (quiet() && (firstWait += dt) > 4) { sd.magic = 1; E.save.store(); E.talk(T.first); } }
    else if (!m.half && m.left <= M.FULL / 2 && quiet()) { m.half = 1; E.talk(T.half); }
    else if (!m.low && m.left <= M.LOW && m.left > 0 && quiet()) { m.low = 1; E.talk(T.low); }
    if (m.left <= 0 && !E.isBusy() && !boxOpen()) { m.out = 1; E.save.store(); E.hush(); E.go('room', 'star', 'return'); }
  } else rest(m, now);
  if ((saveT += dt) > 5) { saveT = 0; E.save.store(); }
  drawBar();
}
function rest(m, now) { const dt = Math.max(0, (now - (m.t || now)) / 1000); m.t = now; m.left = Math.min(M.FULL, m.left + dt * M.FULL / M.REST); if (m.left > M.FULL / 2) m.half = 0; if (m.left > M.LOW) m.low = 0; }
/* time passed while the game was closed counts as resting */
M.wake = () => { const m = d(); rest(m, Date.now()); E.save.store(); };

/* hooks for the secret room */
M.canGo = () => M.level() >= M.MIN_GO;
M.restLines = () => T.rest;
M.cameBackEmpty = () => { const m = d(); if (m.out) { m.out = 0; E.save.store(); return true; } return false; };

const boot = () => { makeBar(); M.wake(); setInterval(tick, 1000); };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else setTimeout(boot, 0);
})();
