/* Pip World Trip — PASSPORT v4 (2026-11-29, Claude): one sentence per city.
   The 7th blank now has 16 pictures: the first 8 (times of day, v3) mean a VENICE sentence, the new 8 (k = 8..15) mean a KYOTO sentence.
   Both use the same 35-bit code (30 data + 5 check) with their own key, so the 7th picture tells which city it is.
   Kyoto data (japan_v1.js pack/unpack): areas 4, treats 7, castle 2, petals 6, dew 4, pots 7 (types of the 3 newest pots) = 30 bits.
   Loading a sentence replaces ONLY that city's record. Everything else on the device stays (other city, room, photos).
   Passport picture also carries the mini games' own saves (castle floors, dew run, pottery shelf ...), key "pip-boxes".
   ---- v3 notes below ----
   Pip World Trip — PASSPORT v3 (2026-11-08): 7-blank sentence. New 7th blank = time of day (3 bits).
   v3 data (Italy): masks 5, gold 3, stars 10, glassSet 12 (one bit per glass piece) = 30 bits + 5 check = 35 bits (BigInt).
   6-blank sentences (v2) still open: leave the 7th box empty.
   ---- v2 notes below ----
   Pip World Trip — PASSPORT v2 (2026-11-07): sentence code + passport picture.
   Loaded after engine_v1.js and the countries. Old letter codes (PIP-XXXX-...) still open.
   Sentence: [color] [animal] [verb] [number] [thing] [place]  = 4+6+5+6+6+5 = 32 bits
   32 bits = 27 data bits + 5 check bits, mixed so every word changes.  Data (Italy): masks 5, gold 3, stars 10, glass 9.
   A future version with more countries will use a longer sentence (7+ blanks), so the number of blanks tells the version.
   Passport picture: a PNG with the whole browser save inside (text chunk "pip-save"), plus the sentence printed on it. */
(function () {
'use strict';
const E = PipEngine, $ = id => document.getElementById(id);

/* ---------- word lists (index order is FIXED once published: only fix spelling, never reorder) ---------- */
const COLORS = [['Red', '빨간', '#d7263d'], ['Orange', '주황색', '#ff8c1a'], ['Yellow', '노란', '#ffd23f'], ['Green', '초록색', '#2bb673'], ['Blue', '파란', '#1f5fd1'], ['Purple', '보라색', '#8e44ad'],
  ['Pink', '분홍색', '#ff8fb8'], ['Brown', '갈색', '#8b5a2b'], ['Black', '까만', '#222'], ['White', '하얀', '#fff'], ['Gray', '회색', '#9a9a9a'], ['Gold', '금빛', 'linear-gradient(135deg,#fff3b0,#e6b422,#a8750c)'],
  ['Silver', '은빛', 'linear-gradient(135deg,#fff,#c0c6cc,#7d858c)'], ['Sky blue', '하늘색', '#7cc8f2'], ['Rainbow', '무지개', 'linear-gradient(90deg,#e53935,#fb8c00,#fdd835,#43a047,#1e88e5,#8e24aa)'],
  ['Spotty', '점박이', 'radial-gradient(circle at 30% 30%,#222 14%,transparent 15%),radial-gradient(circle at 70% 60%,#222 14%,transparent 15%),radial-gradient(circle at 35% 78%,#222 10%,transparent 11%),#fff']];
const ANIMALS = [['cat', '고양이', '🐱'], ['dog', '강아지', '🐶'], ['mouse', '생쥐', '🐭'], ['hamster', '햄스터', '🐹'], ['rabbit', '토끼', '🐰'], ['fox', '여우', '🦊'], ['bear', '곰', '🐻'], ['panda', '판다', '🐼'],
  ['koala', '코알라', '🐨'], ['tiger', '호랑이', '🐯'], ['lion', '사자', '🦁'], ['cow', '젖소', '🐮'], ['pig', '돼지', '🐷'], ['frog', '개구리', '🐸'], ['monkey', '원숭이', '🐵'], ['hen', '암탉', '🐔'],
  ['penguin', '펭귄', '🐧'], ['bluebird', '파랑새', '🐦'], ['chick', '병아리', '🐤'], ['duck', '오리', '🦆'], ['eagle', '독수리', '🦅'], ['owl', '부엉이', '🦉'], ['bat', '박쥐', '🦇'], ['wolf', '늑대', '🐺'],
  ['horse', '말', '🐴'], ['unicorn', '유니콘', '🦄'], ['bee', '꿀벌', '🐝'], ['caterpillar', '애벌레', '🐛'], ['butterfly', '나비', '🦋'], ['snail', '달팽이', '🐌'], ['ladybug', '무당벌레', '🐞'], ['ant', '개미', '🐜'],
  ['turtle', '거북이', '🐢'], ['snake', '뱀', '🐍'], ['lizard', '도마뱀', '🦎'], ['T. rex', '티라노', '🦖'], ['dinosaur', '공룡', '🦕'], ['octopus', '문어', '🐙'], ['squid', '오징어', '🦑'], ['crab', '게', '🦀'],
  ['pufferfish', '복어', '🐡'], ['goldfish', '금붕어', '🐠'], ['dolphin', '돌고래', '🐬'], ['whale', '고래', '🐳'], ['shark', '상어', '🦈'], ['crocodile', '악어', '🐊'], ['zebra', '얼룩말', '🦓'], ['gorilla', '고릴라', '🦍'],
  ['elephant', '코끼리', '🐘'], ['rhino', '코뿔소', '🦏'], ['hippo', '하마', '🦛'], ['camel', '낙타', '🐫'], ['giraffe', '기린', '🦒'], ['kangaroo', '캥거루', '🦘'], ['llama', '라마', '🦙'], ['sloth', '나무늘보', '🦥'],
  ['otter', '수달', '🦦'], ['raccoon', '너구리', '🦝'], ['hedgehog', '고슴도치', '🦔'], ['squirrel', '다람쥐', '🐿️'], ['swan', '백조', '🦢'], ['parrot', '앵무새', '🦜'], ['flamingo', '플라밍고', '🦩'], ['dragon', '용', '🐉']];
const VERBS = [['eats', '먹어요', '😋'], ['hugs', '안아요', '🤗'], ['paints', '색칠해요', '🎨'], ['counts', '세어요', '🔢'], ['tickles', '간지럽혀요', '😆'], ['kicks', '뻥 차요', '🦵'], ['throws', '던져요', '🥏'], ['catches', '받아요', '🥅'],
  ['carries', '날라요', '🎒'], ['hides', '숨겨요', '🙈'], ['finds', '찾아요', '🔍'], ['buys', '사요', '🛒'], ['sells', '팔아요', '💰'], ['washes', '씻어요', '🧼'], ['cooks', '요리해요', '🍳'], ['draws', '그려요', '✏️'],
  ['stacks', '쌓아요', '🧱'], ['wraps', '포장해요', '📦'], ['mails', '우편으로 부쳐요', '📮'], ['rolls', '굴려요', '🎳'], ['collects', '모아요', '🧺'], ['shares', '나눠 줘요', '🤝'], ['fixes', '고쳐요', '🔧'], ['polishes', '반짝반짝 닦아요', '✨'],
  ['photographs', '사진 찍어요', '📸'], ['plants', '심어요', '🌱'], ['ties up', '리본으로 묶어요', '🎀'], ['lifts', '번쩍 들어요', '🏋️'], ['waves', '흔들어요', '👋'], ['kisses', '뽀뽀해요', '😘'], ['licks', '핥아요', '👅'], ['juggles', '저글링해요', '🤹']];
const THINGS = [['pizza', '피자', '🍕'], ['apple', '사과', '🍎'], ['banana', '바나나', '🍌'], ['cookie', '쿠키', '🍪'], ['cake', '케이크', '🍰'], ['donut', '도넛', '🍩'], ['ice cream', '아이스크림', '🍦'], ['carrot', '당근', '🥕'],
  ['egg', '달걀', '🥚'], ['cheese', '치즈', '🧀', 'cheeses'], ['bread', '빵', '🍞', 'loaves of bread'], ['cupcake', '컵케이크', '🧁'], ['lollipop', '막대사탕', '🍭'], ['candy', '사탕', '🍬', 'candies'], ['strawberry', '딸기', '🍓', 'strawberries'], ['watermelon', '수박', '🍉'],
  ['lemon', '레몬', '🍋'], ['cherry', '체리', '🍒', 'cherries'], ['pear', '배', '🍐'], ['peach', '복숭아', '🍑', 'peaches'], ['pineapple', '파인애플', '🍍'], ['corn', '옥수수', '🌽', 'ears of corn'], ['mushroom', '버섯', '🍄'], ['tomato', '토마토', '🍅', 'tomatoes'],
  ['pretzel', '프레첼', '🥨'], ['hot dog', '핫도그', '🌭'], ['taco', '타코', '🌮'], ['pancake', '팬케이크', '🥞'], ['sandwich', '샌드위치', '🥪', 'sandwiches'], ['balloon', '풍선', '🎈'], ['soccer ball', '축구공', '⚽'], ['kite', '연', '🪁'],
  ['drum', '북', '🥁'], ['guitar', '기타', '🎸'], ['trumpet', '트럼펫', '🎺'], ['violin', '바이올린', '🎻'], ['bell', '종', '🔔'], ['book', '책', '📕'], ['crayon', '크레용', '🖍️'], ['umbrella', '우산', '☂️'],
  ['top hat', '모자', '🎩'], ['sock', '양말', '🧦'], ['crown', '왕관', '👑'], ['present', '선물', '🎁'], ['key', '열쇠', '🔑'], ['alarm clock', '자명종', '⏰'], ['rocket', '로켓', '🚀'], ['toy car', '장난감 자동차', '🚗'],
  ['robot', '로봇', '🤖'], ['teddy bear', '곰 인형', '🧸'], ['star', '별', '⭐'], ['snowman', '눈사람', '⛄'], ['flower', '꽃', '🌸'], ['leaf', '나뭇잎', '🍁', 'leaves'], ['seashell', '조개껍데기', '🐚'], ['diamond', '보석', '💎'],
  ['magnet', '자석', '🧲'], ['light bulb', '전구', '💡'], ['sneaker', '운동화', '👟'], ['trophy', '트로피', '🏆'], ['cactus', '선인장', '🌵', 'cactuses'], ['sunflower', '해바라기', '🌻'], ['teacup', '찻잔', '☕'], ['mitten', '벙어리장갑', '🧤']];
const PLACES = [['on the moon', '달에서', '🌙'], ['on the beach', '바닷가에서', '🏖️'], ['on a mountain', '산 위에서', '⛰️'], ['on a volcano', '화산 위에서', '🌋'], ['in the desert', '사막에서', '🏜️'], ['on an island', '섬에서', '🏝️'],
  ['in the forest', '숲에서', '🌲'], ['in the park', '공원에서', '🏞️'], ['in a castle', '성에서', '🏰'], ['at school', '학교에서', '🏫'], ['at home', '집에서', '🏠'], ['in a tent', '텐트 안에서', '⛺'], ['at the circus', '서커스에서', '🎪'],
  ['on a train', '기차에서', '🚆'], ['on a ship', '배 위에서', '🚢'], ['on a plane', '비행기에서', '✈️'], ['on a cloud', '구름 위에서', '☁️'], ['under a rainbow', '무지개 아래에서', '🌈'], ['in the sea', '바닷속에서', '🌊'], ['on a bridge', '다리 위에서', '🌉'],
  ['in a big city', '큰 도시에서', '🏙️'], ['on a farm', '농장에서', '🚜'], ['in the garden', '정원에서', '🌷'], ['in the kitchen', '부엌에서', '🍽️'], ['in the bathtub', '욕조에서', '🛁'], ['in bed', '침대에서', '🛏️'], ['at the library', '도서관에서', '📚'],
  ['at the museum', '박물관에서', '🏛️'], ['on a Ferris wheel', '대관람차에서', '🎡'], ['on a roller coaster', '롤러코스터에서', '🎢'], ['on a merry-go-round', '회전목마에서', '🎠'], ['in a gondola', '곤돌라에서', '🚣']];
const SLOTS = [{ n: 'color', list: COLORS, bits: 4 }, { n: 'animal', list: ANIMALS, bits: 6 }, { n: 'verb', list: VERBS, bits: 5 }, { n: 'number', list: null, bits: 6 }, { n: 'thing', list: THINGS, bits: 6 }, { n: 'place', list: PLACES, bits: 5 }];
SLOTS.forEach(s => { if (s.list && s.list.length !== 1 << s.bits) console.warn('word list size', s.n, s.list.length); });
const TIMES = [['in the morning', '아침에', '🌅'], ['at lunchtime', '점심때', '🍱'], ['in the afternoon', '오후에', '☀️'], ['at sunset', '해 질 녘에', '🌇'],
  ['at night', '밤에', '🌃'], ['at midnight', '한밤중에', '🕛'], ['on a rainy day', '비 오는 날', '☔'], ['on a snowy day', '눈 오는 날', '❄️']];   // v3, order FIXED
const KTIMES = [['on a starry night', '별이 빛나는 밤에', '🌌'], ['at teatime', '간식 시간에', '🍵'], ['on a windy day', '바람 부는 날', '🍃'], ['on a foggy day', '안개 낀 날', '🌫️'],
  ['at bedtime', '잘 시간에', '🛌'], ['on festival day', '축제 날', '🏮'], ['under a full moon', '보름달 아래에서', '🌕'], ['in autumn', '가을에', '🍂']];   /* v4 Kyoto, order FIXED */
const SLC = SLOTS.concat([{ n: 'time', list: TIMES, bits: 3 }]);              /* code: 35 bits */
const SL = SLOTS.concat([{ n: 'time', list: TIMES.concat(KTIMES), bits: 4 }]); /* pictures: 7th blank has 16 */

/* ---------- numbers ---------- */
const EN1 = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const EN10 = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty'];
const enNum = n => n < 20 ? EN1[n] : EN10[Math.floor(n / 10)] + (n % 10 ? '-' + EN1[n % 10] : '');
const KO1 = ['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉'], KO10 = ['', '열', '스물', '서른', '마흔', '쉰', '예순'];
const koNum = n => { const t = Math.floor(n / 10), o = n % 10; if (n === 20) return '스무'; return KO10[t] + KO1[o]; };
const josa = w => { const ch = w.charCodeAt(w.length - 1); return ch >= 0xAC00 && ch <= 0xD7A3 && (ch - 0xAC00) % 28 ? '이' : '가'; };

/* ---------- bits <-> words ---------- */
const DATA = [['masks', 5], ['gold', 3], ['stars', 10], ['glass9', 9]];
const MUL = 0x2C9E8B1D | 1, INV = (() => { let x = MUL; for (let i = 0; i < 5; i++) x = Math.imul(x, 2 - Math.imul(MUL, x)); return x >>> 0; })();
function chk(v) { let h = 0x15; for (let i = 0; i < 27; i++) h = (h * 7 + ((v >>> i) & 1) * (i + 3)) % 31; return h; }
function toIdx(data) {
  const c = data.countries.it || E.countries.it.blank(); const p = E.countries.it.pack(c);
  let v = 0; DATA.forEach(([k, n]) => { v = v * (1 << n) + E.clamp(p[k] | 0, 0, (1 << n) - 1); });     // 27 bits
  let w = ((v << 5) | chk(v)) >>> 0; w = (Math.imul(w ^ 0x5A17C3E9, MUL) >>> 0);
  const idx = []; for (let i = SLOTS.length - 1; i >= 0; i--) { idx[i] = w & ((1 << SLOTS[i].bits) - 1); w = w >>> SLOTS[i].bits; }
  return idx;
}
function fromIdx(idx) {
  if (idx && idx.length === 7) return fromIdx3(idx);
  if (!idx || idx.length !== SLOTS.length || idx.some((x, i) => x == null || x < 0 || x >= 1 << SLOTS[i].bits)) return null;
  let w = 0; idx.forEach((x, i) => { w = ((w * (1 << SLOTS[i].bits)) + x) >>> 0; });
  w = (Math.imul(w, INV) >>> 0) ^ 0x5A17C3E9; w >>>= 0;
  const v = w >>> 5; if (chk(v) !== (w & 31)) return null;
  const o = {}; let r = v; for (let i = DATA.length - 1; i >= 0; i--) { const n = DATA[i][1]; o[DATA[i][0]] = r & ((1 << n) - 1); r = Math.floor(r / (1 << n)); }
  const d = JSON.parse(JSON.stringify(E.save.data)); d.countries = d.countries || {}; d.countries.it = E.countries.it.unpack(o); d.city = 'it';   /* v4: keep the rest */
  return d;
}
/* v3: 7 blanks, 35 bits */
const DATA3 = [['masks', 5], ['gold', 3], ['stars', 10], ['glassSet', 12]], B35 = (1n << 35n) - 1n, MUL3 = 0x6B2C9E8B1n, KEY3 = 0x2A5A17C3En & B35;
const INV3 = (() => { let x = MUL3; for (let i = 0; i < 7; i++) x = (x * ((2n - MUL3 * x) & B35)) & B35; return x; })();
function chk3(v) { let h = 0x15; for (let i = 0; i < 30; i++) h = (h * 7 + Math.floor(v / 2 ** i) % 2 * (i + 3)) % 31; return h; }
function toIdx3(data) {
  const c = data.countries.it || E.countries.it.blank(); const p = E.countries.it.pack(c);
  let v = 0; DATA3.forEach(([k, n]) => { v = v * 2 ** n + E.clamp(p[k] | 0, 0, 2 ** n - 1); });          // 30 bits
  let w = ((BigInt(v) << 5n) | BigInt(chk3(v))) ^ KEY3; w = (w * MUL3) & B35;
  const idx = []; for (let i = SLC.length - 1; i >= 0; i--) { idx[i] = Number(w & BigInt((1 << SLC[i].bits) - 1)); w >>= BigInt(SLC[i].bits); }
  return idx;
}
function fromIdx3(idx) {
  if (idx[6] >= 8) return fromIdxK(idx);
  if (idx.some((x, i) => x == null || x < 0 || x >= 1 << SLC[i].bits)) return null;
  let w = 0n; idx.forEach((x, i) => { w = (w << BigInt(SLC[i].bits)) | BigInt(x); });
  w = ((w * INV3) & B35) ^ KEY3; const v = Number(w >> 5n); if (chk3(v) !== Number(w & 31n)) return null;
  const o = {}; let r = v; for (let i = DATA3.length - 1; i >= 0; i--) { const n = DATA3[i][1]; o[DATA3[i][0]] = r % 2 ** n; r = Math.floor(r / 2 ** n); }
  const d = JSON.parse(JSON.stringify(E.save.data)); d.countries = d.countries || {}; d.countries.it = E.countries.it.unpack(o); d.city = 'it';   /* v4: keep the rest */
  return d;
}
/* v4: Kyoto sentence */
const MULK = 0x5D3A71C93n, KEYK = 0x1C6B2E5F4n & B35;
const INVK = (() => { let x = MULK; for (let i = 0; i < 7; i++) x = (x * ((2n - MULK * x) & B35)) & B35; return x; })();
function chkK(v) { let h = 0x0B; for (let i = 0; i < 30; i++) h = (h * 11 + Math.floor(v / 2 ** i) % 2 * (i + 5)) % 31; return h; }
const kyotoOn = data => !!(data.countries.jp && data.countries.jp.visited), veniceOn = data => !!(data.countries.it && data.countries.it.visited);
function toIdxK(data) {
  const jc = E.countries.jp, c = data.countries.jp || jc.blank(), p = jc.pack(c);
  let v = 0; jc.BITS.forEach(([k, n]) => { v = v * 2 ** n + E.clamp(p[k] | 0, 0, 2 ** n - 1); });          // 30 bits
  let w = ((BigInt(v) << 5n) | BigInt(chkK(v))) ^ KEYK; w = (w * MULK) & B35;
  const idx = []; for (let i = SLC.length - 1; i >= 0; i--) { idx[i] = Number(w & BigInt((1 << SLC[i].bits) - 1)); w >>= BigInt(SLC[i].bits); }
  idx[6] += 8; return idx;
}
function fromIdxK(idx) {
  const q = idx.slice(); q[6] -= 8;
  if (q.some((x, i) => x == null || x < 0 || x >= 1 << SLC[i].bits)) return null;
  let w = 0n; q.forEach((x, i) => { w = (w << BigInt(SLC[i].bits)) | BigInt(x); });
  w = ((w * INVK) & B35) ^ KEYK; const v = Number(w >> 5n); if (chkK(v) !== Number(w & 31n)) return null;
  const jc = E.countries.jp, B = jc.BITS, o = {}; let r = v; for (let i = B.length - 1; i >= 0; i--) { const n = B[i][1]; o[B[i][0]] = r % 2 ** n; r = Math.floor(r / 2 ** n); }
  const d = JSON.parse(JSON.stringify(E.save.data)); d.countries = d.countries || {}; d.countries.jp = jc.unpack(o, d.countries.jp); d.city = 'jp';
  return d;
}
function sentences(data) { const L = [];
  if (veniceOn(data) || !kyotoOn(data)) L.push(['Venice', '베네치아', toIdx3(data)]);
  if (kyotoOn(data)) L.push(['Kyoto', '교토', toIdxK(data)]);
  return L; }
function words(idx, ko) {
  const tm = idx.length > 6 && idx[6] != null ? SL[6].list[idx[6]] : null;
  const s6 = words6(idx, ko); if (!tm) return s6;
  return ko ? `${tm[1]} ${s6}` : s6.replace(/\.$/, ` ${tm[0]}.`);
}
function words6(idx, ko) {
  const n = idx[3] + 1, col = COLORS[idx[0]], an = ANIMALS[idx[1]], vb = VERBS[idx[2]], th = THINGS[idx[4]], pl = PLACES[idx[5]];
  if (ko) return `${col[1]} ${an[1]}${josa(an[1])} ${pl[1]} ${th[1]} ${koNum(n)} 개를 ${vb[1]}.`;
  const thing = n === 1 ? (/^[aeiou]/.test(th[0]) ? 'an ' : 'a ') + th[0] : enNum(n) + ' ' + (th[3] || th[0] + 's');
  return `${col[0]} ${an[0]} ${vb[0]} ${thing} ${pl[0]}.`;
}
function tileHTML(si, x, small) {
  const s = SL[si]; let pic, en, ko;
  if (s.n === 'number') { pic = `<b class="num">${x + 1}</b>`; en = enNum(x + 1); ko = koNum(x + 1) === '스무' ? '스물' : (koNum(x + 1).replace(/한$/, '하나').replace(/두$/, '둘').replace(/세$/, '셋').replace(/네$/, '넷')); }
  else if (s.n === 'color') { pic = `<i class="sw" style="background:${COLORS[x][2]}"></i>`; en = COLORS[x][0]; ko = COLORS[x][1]; }
  else { const w = s.list[x]; pic = `<span class="em">${w[2]}</span>`; en = w[0]; ko = w[1]; }
  return `${pic}<small>${en}<span class="ko">${ko}</span></small>`;
}
E.code.sentence = data => toIdx3(data);
E.code.kyotoSentence = data => toIdxK(data);
E.code.fromSentence = fromIdx;
E.code.words = words;

/* ---------- PNG text chunk (passport picture) ---------- */
const CRC = (() => { const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = b => { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
function addText(png, key, text) {
  const enc = new TextEncoder(), body = enc.encode(key + '\0' + text), chunk = new Uint8Array(12 + body.length), dv = new DataView(chunk.buffer);
  dv.setUint32(0, body.length); chunk.set(enc.encode('tEXt'), 4); chunk.set(body, 8); dv.setUint32(8 + body.length, crc32(chunk.subarray(4, 8 + body.length)));
  const end = png.length - 12, out = new Uint8Array(png.length + chunk.length); out.set(png.subarray(0, end)); out.set(chunk, end); out.set(png.subarray(end), end + chunk.length); return out;
}
function readText(png, key) {
  const dv = new DataView(png.buffer, png.byteOffset, png.byteLength), dec = new TextDecoder(); let p = 8;
  while (p + 12 <= png.length) { const len = dv.getUint32(p), type = dec.decode(png.subarray(p + 4, p + 8));
    if (type === 'tEXt') { const s = dec.decode(png.subarray(p + 8, p + 8 + len)), z = s.indexOf('\0'); if (s.slice(0, z) === key) return s.slice(z + 1); }
    if (type === 'IEND') break; p += 12 + len; }
  return null;
}
const b64e = s => btoa(unescape(encodeURIComponent(s))), b64d = s => decodeURIComponent(escape(atob(s)));

/* ---------- UI ---------- */
let HOME = 'room';
const css = document.createElement('style');
css.textContent = `
.ptiles{display:flex;gap:.6cqw;justify-content:center;flex-wrap:nowrap;margin:.6cqw 0}
.ptile{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.2cqw;min-width:7.2cqw;min-height:9cqw;padding:.5cqw;border-radius:1.2cqw;background:#eef5fb;border:.25cqw solid #b9d3ea;font:inherit;cursor:default;color:#1f4f7a}
button.ptile{cursor:pointer;background:#fff7e3;border-color:#e2b866;color:#5a3a2a}
button.ptile.empty .q{font-size:4cqw;font-weight:700;color:#d8a957}
.ptile .em{font-size:4.2cqw;line-height:1}
.ptile .sw{display:block;width:4.2cqw;height:4.2cqw;border-radius:50%;border:.2cqw solid #0003}
.ptile .num{font-size:3.4cqw;line-height:1.2;color:#7a3b6b}
.ptile small{font-size:1.2cqw;font-weight:700;line-height:1.15}
.ptile small .ko{display:none;font-size:1.1cqw;font-weight:400}
body.ko .ptile small .ko{display:block}
.pcity{font-size:1.5cqw;font-weight:700;color:#7a3b6b;margin:1.2cqw 0 0}
.psent{font-size:2cqw;font-weight:700;color:#1f4f7a;margin:.4cqw 0}
.psent.kos{display:none;color:#7a5a3a;font-size:1.7cqw}
body.ko .psent.kos{display:block}
#pickgrid{display:grid;grid-template-columns:repeat(8,1fr);gap:.6cqw;margin:.8cqw 0}
#pickgrid .ptile{min-width:0;min-height:6.6cqw;padding:.3cqw}
#pickgrid .ptile .em{font-size:3.2cqw}#pickgrid .ptile .sw{width:3.4cqw;height:3.4cqw}#pickgrid .ptile .num{font-size:2.6cqw}
#picker .card{max-width:86cqw}
.pbtns{display:flex;gap:.6cqw;justify-content:center;flex-wrap:wrap}
`;
document.head.appendChild(css);
const picker = document.createElement('div'); picker.id = 'picker'; picker.className = 'panel'; picker.style.zIndex = 15;
picker.innerHTML = `<div class="card"><h1>Passport sentence</h1><p>Tap each box and pick the same picture as your passport.</p><p class="ko">상자를 하나씩 눌러서 여권에 있는 그림과 같은 그림을 골라 봐.</p><p style="font-size:1.25cqw">Venice and Kyoto each have their own sentence. Open one at a time. Old passport with 6 pictures? Leave the last box empty.<span class="ko">베네치아와 교토는 문장이 따로 있어. 하나씩 불러와. 그림이 6개인 예전 여권이면 마지막 상자는 비워 두면 돼.</span></p>
  <div class="ptiles" id="pickslots"></div><div id="pickgrid"></div><p class="psent" id="pickread"></p><p class="err" id="pickerr"></p>
  <button class="big" id="pickgo">Open passport</button><button class="big soft" id="pickno">Close</button></div>`;
$('stage').appendChild(picker);
let pick = [null, null, null, null, null, null, null], open = -1, after = null;
function drawPicker() {
  const sl = $('pickslots'); sl.innerHTML = '';
  SL.forEach((s, i) => { const b = document.createElement('button'); b.className = 'ptile' + (pick[i] == null ? ' empty' : ''); if (i === open) b.style.borderColor = '#7a3b6b';
    b.innerHTML = pick[i] == null ? `<span class="q">?</span><small>${i + 1}</small>` : tileHTML(i, pick[i]); b.onclick = () => { E.snd.tap(); open = i; drawPicker(); }; sl.appendChild(b); });
  const g = $('pickgrid'); g.innerHTML = '';
  if (open >= 0) { const n = 1 << SL[open].bits; for (let x = 0; x < n; x++) { const b = document.createElement('button'); b.className = 'ptile'; b.innerHTML = tileHTML(open, x);
    b.onclick = () => { E.snd.pop(); pick[open] = x; const nx = pick.findIndex(q => q == null); open = nx; drawPicker(); }; g.appendChild(b); } }
  const p6 = pick.slice(0, 6).every(q => q != null);
  $('pickread').textContent = p6 ? words(pick[6] == null ? pick.slice(0, 6) : pick, document.body.classList.contains('ko')) : '';
}
function openPicker(done) { pick = [null, null, null, null, null, null, null]; open = 0; after = done; $('pickerr').textContent = ''; drawPicker(); picker.style.display = 'flex'; }
$('pickno').onclick = () => { picker.style.display = 'none'; };
$('pickgo').onclick = () => {
  if (pick.slice(0, 6).some(q => q == null)) { $('pickerr').textContent = 'Fill every box first. · 빈칸을 모두 채워 줘.'; E.snd.locked(); return; }
  const d = fromIdx(pick[6] == null ? pick.slice(0, 6) : pick); if (!d) { $('pickerr').textContent = "Hmm, that sentence doesn't match. Check each picture. · 문장이 맞지 않아. 그림을 하나씩 다시 확인해 봐."; E.snd.locked(); return; }
  picker.style.display = 'none'; const city = d.city; delete d.city; apply(d, after); E.toast(city === 'jp' ? 'Kyoto passport loaded! · 교토 여권을 불러왔어!' : 'Venice passport loaded! · 베네치아 여권을 불러왔어!');
};
function apply(d, then) { d.settings = E.save.data.settings; E.save.data = d; E.save.store(); E.snd.yay(); then && then(); }

/* passport picture: download / upload */
function passportPicture() {
  const SS = sentences(E.save.data), H = 200 + SS.length * 400 + 200, cv = document.createElement('canvas'); cv.width = 1200; cv.height = H; const c = cv.getContext('2d');
  c.fillStyle = '#fffaf0'; c.fillRect(0, 0, 1200, H); c.strokeStyle = '#e2b866'; c.lineWidth = 10; c.strokeRect(14, 14, 1172, H - 28);
  c.fillStyle = '#7a3b6b'; c.font = 'bold 54px Georgia, serif'; c.textAlign = 'center'; c.fillText("Pip's Travel Passport", 600, 96);
  c.fillStyle = '#7a5a3a'; c.font = '30px sans-serif'; c.fillText('핍의 여행 여권', 600, 142);
  SS.forEach(([cen, cko, idx], si) => { const y0 = 180 + si * 400;
  c.fillStyle = '#7a3b6b'; c.font = 'bold 30px Georgia, serif'; c.textAlign = 'center'; c.fillText(`${cen} sentence · ${cko} 문장`, 600, y0 + 30);
  idx.forEach((x, i) => { const cx = 105 + i * 165, cy = y0 + 160; c.fillStyle = '#eef5fb'; c.strokeStyle = '#b9d3ea'; c.lineWidth = 4; c.beginPath(); c.roundRect ? c.roundRect(cx - 76, cy - 100, 152, 200, 22) : c.rect(cx - 76, cy - 100, 152, 200); c.fill(); c.stroke();
    const s = SL[i]; c.textAlign = 'center';
    if (s.n === 'color') { const col = COLORS[x][2]; c.fillStyle = col.startsWith('#') ? col : (x === 11 ? '#e6b422' : x === 12 ? '#c0c6cc' : x === 14 ? '#e53935' : '#fff'); c.beginPath(); c.arc(cx, cy - 25, 46, 0, 7); c.fill(); c.strokeStyle = '#0004'; c.stroke();
      if (x === 14) { ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#8e24aa'].forEach((q, k) => { c.strokeStyle = q; c.lineWidth = 7; c.beginPath(); c.arc(cx, cy - 10, 44 - k * 7, Math.PI, 0); c.stroke(); }); }
      if (x === 15) { c.fillStyle = '#222'; [[-16, -40], [18, -20], [-10, -2]].forEach(([a, b2]) => { c.beginPath(); c.arc(cx + a, cy + b2 - 10, 9, 0, 7); c.fill(); }); } }
    else if (s.n === 'number') { c.fillStyle = '#7a3b6b'; c.font = 'bold 76px sans-serif'; c.fillText(String(x + 1), cx, cy + 2); }
    else { c.font = '78px sans-serif'; c.fillStyle = '#000'; c.fillText(s.list[x][2], cx, cy + 2); }
    const en = s.n === 'color' ? COLORS[x][0] : s.n === 'number' ? enNum(x + 1) : s.list[x][0];
    c.fillStyle = '#1f4f7a'; c.font = 'bold 22px sans-serif'; c.fillText(en.length > 13 ? en.slice(0, 12) + '…' : en, cx, cy + 62);
    if (s.n !== 'number') { c.fillStyle = '#7a5a3a'; c.font = '19px sans-serif'; const ko = s.n === 'color' ? COLORS[x][1] : s.list[x][1]; c.fillText(ko.length > 8 ? ko.slice(0, 7) + '…' : ko, cx, cy + 88); } });
  c.fillStyle = '#1f4f7a'; c.font = 'bold 34px sans-serif'; c.textAlign = 'center'; c.fillText(words(idx, false), 600, y0 + 320, 1120);
  c.fillStyle = '#7a5a3a'; c.font = '30px sans-serif'; c.fillText(words(idx, true), 600, y0 + 365, 1120); });
  const yb = 180 + SS.length * 400, it = E.save.data.countries.it, jp = E.save.data.countries.jp; c.fillStyle = '#3a2a1a'; c.font = '26px sans-serif'; c.textAlign = 'center';
  if (it && it.visited) c.fillText(`Venice  ·  masks ${it.masks.filter(Boolean).length}/5  ·  stars ${it.stars | 0}  ·  glass ${(it.glasses || []).length + (it.glass && it.glass.p === undefined ? 1 : 0)}/12  ·  fog drops ${(it.fog || []).length}  ·  treasures ${(it.bag || []).length}`, 600, yb + 20, 1120);
  if (jp && jp.visited) c.fillText(`Kyoto  ·  places ${(jp.been || []).length}  ·  treats ${(jp.tasted || []).length}/7  ·  cherry blossom petals ${jp.petals | 0}  ·  bamboo dew ${jp.dew | 0}  ·  pottery ${(jp.pots || []).length}`, 600, yb + 60, 1120);
  c.fillStyle = '#9a7a5a'; c.font = '22px sans-serif'; c.fillText('Open this picture in the game to bring back everything, even the photos.', 600, yb + 120, 1120);
  c.fillText('게임에서 이 그림을 열면 사진까지 모든 기록이 돌아와요.', 600, yb + 152, 1120);
  return cv;
}
async function download() {
  try {
    const cv = passportPicture(); const blob = await new Promise(r => cv.toBlob(r, 'image/png'));
    let png = new Uint8Array(await blob.arrayBuffer()); png = addText(png, 'pip-save', b64e(JSON.stringify(E.save.data))); png = addText(png, 'pip-boxes', b64e(JSON.stringify(boxSaves())));
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([png], { type: 'image/png' })); a.download = 'pip-passport.png';
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
    E.toast('Passport picture saved! · 여권 그림을 저장했어!');
  } catch (e) { E.toast("Sorry, this browser can't save the picture. · 이 브라우저에서는 그림을 저장할 수 없어."); }
}
/* v4: the mini games keep some saves of their own (castle floors, dew run, pottery shelf ...). The picture carries them too. */
const BOXKEY = /^(pip|kamoCastle|dewrun|dorantri|market-race)/;
function boxSaves() { const o = {}; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k !== 'pip-world-save' && BOXKEY.test(k)) o[k] = localStorage.getItem(k); } } catch (e) {} return o; }
function putBoxSaves(o) { try { Object.keys(o || {}).forEach(k => { if (BOXKEY.test(k) && k !== 'pip-world-save' && typeof o[k] === 'string') localStorage.setItem(k, o[k]); }); } catch (e) {} }
function upload(errId, then) {
  const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/png';
  inp.onchange = async () => { const f = inp.files && inp.files[0]; if (!f) return;
    try { const png = new Uint8Array(await f.arrayBuffer()), t = readText(png, 'pip-save'); const d = t && JSON.parse(b64d(t));
      if (!d || d.v !== 1 || !d.countries) throw 0; try { const bx = readText(png, 'pip-boxes'); if (bx) putBoxSaves(JSON.parse(b64d(bx))); } catch (e) {} apply(Object.assign({ room: { items: [] }, seen: {}, last: null }, d), then);
    } catch (e) { $(errId).textContent = "That picture has no passport inside. Try the sentence instead. · 이 그림에는 여권 기록이 없어. 문장으로 불러와 봐."; E.snd.locked(); } };
  inp.click();
}

/* passport panel: show the sentence instead of the letter code */
const oldPassport = E.passport;
E.passport = function () {
  oldPassport();
  const SS = sentences(E.save.data), pc = $('pcode');
  pc.className = 'v2'; pc.style.cssText = 'display:block;font:inherit;background:none;padding:0;letter-spacing:0';
  pc.innerHTML = SS.map(([cen, cko, idx]) => `<p class="pcity">${cen} sentence<span class="ko">${cko} 문장</span></p><div class="ptiles">${idx.map((x, i) => `<div class="ptile">${tileHTML(i, x)}</div>`).join('')}</div>
    <p class="psent">${words(idx, false)}</p><p class="psent kos">${words(idx, true)}</p>`).join('');
};

/* hook into boot: extra buttons on the start card and the passport */
const oldBoot = E.boot;
E.boot = function (opt) {
  HOME = opt.home; oldBoot(opt);
  const go = () => { $('start').style.display = 'none'; $('passport').style.display = 'none'; E.toast('Passport loaded! / 여권을 불러왔어!'); E.go(HOME, 'star'); };
  const box = $('sCodeBox');
  box.insertAdjacentHTML('afterbegin', `<div class="pbtns"><button class="big" id="sPick">Pick my passport sentence<span class="ko">여권 문장 고르기</span></button><button class="big soft" id="sPic">Open passport picture<span class="ko">여권 그림 열기</span></button></div><p style="font-size:1.3cqw">Old letter code? Type it here. <span class="ko">예전 글자 코드는 여기에 입력해.</span></p>`);
  $('sPick').onclick = () => openPicker(go); $('sPic').onclick = () => upload('serr', go);
  const pl = $('pLoad').parentNode;
  pl.insertAdjacentHTML('beforebegin', `<div class="pbtns"><button class="big soft" id="pSave">Save passport picture<span class="ko">여권 그림 저장</span></button><button class="big soft" id="pPick">Open with a sentence<span class="ko">문장으로 불러오기</span></button><button class="big soft" id="pPic">Open a passport picture<span class="ko">여권 그림 열기</span></button></div>`);
  $('pSave').onclick = download; $('pPick').onclick = () => openPicker(go); $('pPic').onclick = () => upload('perr', go);
  pl.firstChild.textContent = 'Old letter code? ';
};
})();
