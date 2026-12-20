/* Pip World Trip: HOW TO PLAY v1 (2026-11-09, engine part). Text by Jaechi (v15 request), small edits by Claude.
   Six cards before the secret room the very first time (Start on a new game). Skip any time. Open again with E.howto()
   (map menu "How to play"). Pip's lines are big (read aloud when Voice is on), parents' notes are small. */
(function () {
'use strict';
const E = PipEngine, $ = id => document.getElementById(id);
const CARDS = [
  { t: ['Pip and the secret room', '핍과 비밀의 방'], pip: [["Hi! I'm Pip, your secret fairy friend!", '안녕! 난 너의 비밀 요정 친구 핍이야!'], ['My starry door takes us around the world!', '내 별빛 문으로 세계 곳곳을 여행할 수 있어!']],
    note: [['Travel with Pip and explore new places together.', '핍과 함께 새로운 장소를 탐험하는 여행 게임입니다.']] },
  { t: ['The nameplate magic', '명패의 마법'], pip: [['The magic nameplate above our door powers our trips!', '문 위의 마법 명패가 우리 여행을 도와줘!'], ["When the magic runs out, let's rest in my room!", '마법이 다 떨어지면 내 방으로 돌아가 쉬자!']],
    note: [['Watch the magic bar at the top.', '화면 위쪽 마법 막대를 확인하세요.'], ['Ten stars and one fog drop can refill the magic.', '별 10개와 안개방울 1개로 마법을 보충할 수 있습니다.']] },
  { t: ['Look around', '장면 둘러보기'], pip: [['Tap around! You might find hidden treasures and surprises!', '여기저기 눌러 봐! 숨겨진 보물과 깜짝 선물이 있을지도 몰라!'], ['Tap me when you want to hear a story!', '이야기가 듣고 싶으면 나를 눌러 줘!']],
    note: [['Explore each scene to find fog drops, treasures, and surprises.', '장면을 탐색하면서 안개방울, 보물, 깜짝 선물을 발견할 수 있습니다.']] },
  { t: ['The tricky fairy', '장난꾸러기 요정'], pip: [['A tricky fairy loves playing tricks on our pictures!', '장난꾸러기 요정은 우리 그림에 장난치는 걸 좋아해!'], ['Fix her tricks, and you can earn a star!', '요정의 장난을 바로잡으면 별을 받을 수 있어!']],
    note: [['Find missing pieces, turn pictures, restore colors, pop bubbles, and more.', '사라진 조각 찾기, 그림 돌리기, 색 되찾기, 방울 터뜨리기 등의 놀이입니다.'], ['Sometimes the fairy just pops out to surprise you!', '때로는 요정이 숨어 있다가 깜짝 등장합니다.']] },
  { t: ['Games and souvenirs', '놀이와 기념품'], pip: [['Ride a gondola, solve puzzles, and explore winding alleys!', '곤돌라도 타고, 퍼즐도 풀고, 구불구불한 골목도 탐험하자!'], ["Let's bring our favorite souvenirs home!", '마음에 드는 기념품을 집으로 가져가자!']],
    note: [['Try shadow walls, mazes, glass art, and mask decorating.', '그림자 벽, 미로, 유리공예, 가면 꾸미기를 즐길 수 있습니다.'], ['Collected souvenirs can be displayed in the secret room cabinet.', '수집한 기념품은 비밀의 방 장식장에 보관할 수 있습니다.']] },
  { t: ['Passport and saving', '여권과 저장'], pip: [['Our travel passport keeps our adventures together!', '여행 여권이 우리의 모험을 간직해 줘!']],
    note: [['Progress is saved in this browser.', '진행 기록은 현재 브라우저에 저장됩니다.'], ['The passport sentence takes your stars, masks, golden souvenirs and glass art to another device.', '여권 문장으로 별, 가면, 황금 기념품, 유리 작품을 다른 기기로 가져갈 수 있습니다.'], ['Save the passport picture to take everything, even photos.', '여권 그림을 저장하면 사진까지 모든 기록을 가져갈 수 있습니다.'], ['Tap Voice to hear the words, or 한국어 for Korean.', 'Voice 버튼으로 읽어 주기를, 한국어 버튼으로 번역을 켜고 끌 수 있습니다.']] }];
let k = 0, after = null;
function panel() { let pn = $('howto'); if (!pn) { pn = document.createElement('div'); pn.id = 'howto'; pn.className = 'panel'; $('stage').appendChild(pn); } return pn; }
function show() {
  const c = CARDS[k], pn = panel(), last = k === CARDS.length - 1;
  pn.innerHTML = `<div class="card ht"><div class="ht-n">${k + 1} / ${CARDS.length}</div><h1>${c.t[0]}<span class="ko">${c.t[1]}</span></h1>
    <div class="ht-row"><img src="${E.url('img/italy/pip_1.webp')}" alt=""><div class="ht-pip">${c.pip.map(l => `<p>${l[0]}<span class="ko">${l[1]}</span></p>`).join('')}</div></div>
    <div class="ht-note"><b>For grown-ups · 부모님께</b>${c.note.map(l => `<p>${l[0]}<span class="ko">${l[1]}</span></p>`).join('')}</div>
    <div class="ht-btn"><button class="big soft" id="htSkip">Skip<small>건너뛰기</small></button>${k ? '<button class="big soft" id="htBack">Back<small>이전</small></button>' : ''}
    <button class="big" id="htNext">${last ? "Let's go!" : 'Next'}<small>${last ? '출발!' : '다음'}</small></button></div></div>`;
  pn.style.display = 'flex';
  pn.querySelector('#htSkip').onclick = () => close();
  if (k) pn.querySelector('#htBack').onclick = () => { k--; E.snd.tap(); show(); };
  pn.querySelector('#htNext').onclick = () => { E.snd.tap(); if (last) close(); else { k++; show(); } };
  if (E.voice && E.voice.on()) E.voice.speak(c.pip.map(l => l[0]).join(' '), 'pip');
}
function close() { const pn = $('howto'); if (pn) pn.style.display = 'none'; if (E.voice) E.voice.stop(); E.save.data.seen.howto = 1; E.save.store(); const f = after; after = null; if (f) f(); }
E.howto = function (then) { E.audio(); k = 0; after = then || null; show(); };
/* first Start on a new game: cards first, then the secret room */
function hook() { const b = $('sGo'); if (!b || b._ht) return; b._ht = 1; const go = b.onclick;
  b.onclick = e => { if (E.save.data.seen.howto || E.save.has() || window.PIP_DEMO) { go && go(e); return; } $('start').style.display = 'none'; E.howto(() => go && go(e)); }; }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hook); else setTimeout(hook, 0);
})();
