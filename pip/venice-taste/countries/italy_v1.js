/* Country data: ITALY (Venice) — works with ENGINE v1   (v08c: market, alley, bookshop, little square, surprise magic, shuffled hiding spots; v08 2026-11-07: wooden bust mask maker, glass techniques, stars add up, sentence passport; v07: start over, short water bus, canal front layer, brighter fog/treasure, new mask parts, glass pictures)
   Scenes: map (hub) / sanmarco / orseolo (gondola dock) / rio (festival canal) / rialto / cafe / murano / workshop / burano / burano2 / boat (water bus transition) */
(function () {
const E = PipEngine, R = E.rnd;
const P = n => 'img/italy/' + n;
const FRAMES = { acc: 4, cat: 3, pf: 2, pip: 6, pp: 2, pw: 3 };
const IMGS = ['pip_blow.webp', 'sanmarco_bg.webp', 'orseolo_bg.webp', 'rio_bg.webp', 'murano_bg.webp', 'rio_front.webp', 'gond_front.webp', 'gondolier.webp',
  'pip_gondola.webp', 'pip_mask.webp', 'pip_rail.webp', 'mask1.webp', 'mask2.webp', 'mask3.webp', 'mask4.webp', 'mask5.webp',
  'workshop_bg.webp', 'vap_stop.webp', 'vap_sea.webp', 'vap_mur.webp', 'rialto_bg.webp', 'cafe_bg.webp', 'burano_bg.webp', 'burano2_bg.webp',
  'master_0.webp', 'master_1.webp', 'map_bg.webp', 'fog1.webp', 'fog2.webp', 'fog3.webp', 'fog4.webp', 'fog5.webp', 'fog6.webp',
  'tr_marble.webp', 'tr_lace.webp', 'tr_feather.webp', 'tr_key.webp', 'tr_postcard.webp', 'tr_button.webp', 'tr_shell.webp', 'tr_bell.webp', 'bust.webp', 'market_bg.webp', 'calle_bg.webp', 'bookshop_bg.webp', 'campo_bg.webp'].map(P);
const MAGIC_PARTS = ['bal_r', 'bal_y', 'bal_b', 'bf_o', 'bf_b', 'bf_y', 'gull', 'boat', 'feather'];
MAGIC_PARTS.forEach(k => IMGS.push(P(`magic/${k}.webp`)));
['peek', 'wink', 'wow', 'side'].forEach(k => IMGS.push(P(`fairy_${k}.webp`)));   // v09 star fairy (Jaechi)
/* v09 (11/8): the glass master's 12 pieces (Jaechi's pictures). Index order is SAVED (glass.p and the passport): only ever ADD to the end. */
const GLASS_ART = [
  ['g_paperweight', 'Millefiori paperweight', '밀레피오리 문진', 'Tiny glass flower slices are sealed inside a clear glass dome.', '작은 유리 꽃 조각들을 투명한 유리 속에 가둬 만들었어.'],
  ['g_millevase', 'Millefiori vase', '밀레피오리 꽃병', 'Millefiori means "a thousand flowers." They slice patterned glass rods and fuse the pieces together!', '밀레피오리는 "천 송이 꽃"이라는 뜻이야. 무늬 있는 유리 막대를 얇게 잘라 뜨거운 유리와 하나로 합쳐!'],
  ['g_reticello', 'Reticello goblet', '레티첼로 잔', 'Reticello means "little net." Thin white glass threads cross each other like a net.', '레티첼로는 "작은 그물"이라는 뜻이야. 가는 하얀 유리실이 그물처럼 엇갈려.'],
  ['g_filigrana', 'Filigrana vase', '필리그라나 꽃병', 'Filigrana hides thin glass threads inside clear glass, like lace.', '필리그라나는 투명한 유리 속에 가는 유리실을 레이스처럼 숨겨 넣는 기술이야.'],
  ['g_aventurina', 'Aventurina bowl', '아벤투리나 그릇', 'Aventurine glass sparkles because of tiny copper crystals inside.', '아벤투리나 유리는 속에 아주 작은 구리 알갱이가 있어서 반짝반짝 빛나.'],
  ['g_sommerso', 'Sommerso vase', '소메르소 꽃병', 'Sommerso means "underwater." One color sits inside another, like something under the sea.', '소메르소는 "물속에 잠긴"이라는 뜻이야. 한 색이 다른 색 속에 잠겨 있어.'],
  ['g_calcedonio', 'Calcedonio bottle', '칼체도니오 병', 'Calcedonio glass swirls like a colorful stone called chalcedony.', '칼체도니오 유리는 옥수라는 돌처럼 알록달록한 소용돌이 무늬가 있어.'],
  ['g_goldleaf', 'Gold leaf goblet', '금박 잔', 'They add thin real gold leaf to hot glass to make it sparkle!', '아주 얇은 진짜 금박을 뜨거운 유리에 붙여서 반짝이게 해!'],
  ['g_incalmo', 'Incalmo vase', '인칼모 꽃병', 'Incalmo joins glass pieces of different colors while they are still hot.', '인칼모는 색이 다른 유리 조각을 뜨거울 때 이어 붙이는 기술이야.'],
  ['g_fish', 'Glass fish', '유리 물고기', 'Glassmakers pull and pinch hot glass with tongs to shape little animals.', '유리 장인은 뜨거운 유리를 집게로 당기고 집어서 작은 동물을 만들어.'],
  ['g_bird', 'Glass bird', '유리 새', 'Hot glass turns soft like honey, so it can even become a bird.', '뜨거운 유리는 꿀처럼 말랑해져서 새 모양도 만들 수 있어.'],
  ['g_beads', 'Glass bead necklace', '유리구슬 목걸이', 'Venice has made glass beads for hundreds of years and sent them all over the world.', '베네치아는 수백 년 동안 유리구슬을 만들어 온 세상에 보냈어.']];
GLASS_ART.forEach(a => IMGS.push(P(`glassart/${a[0]}.webp`)));
['gold_gondola', 'gold_hat', 'gold_mask', 'lantern/lan_on', 'lantern/lan_off'].forEach(k => IMGS.push(P(k + '.webp')));
/* draw a saved glass: new (p = picture number) or old v08 glass made in code. Bottom-centered at x, y, fits in maxH x maxW */
function drawGlassRec(c, x, y, g, sc, maxH, maxW) {
  if (g.p !== undefined) { const im = E.IMG[P(`glassart/${GLASS_ART[g.p][0]}.webp`)]; if (!im || !im.width) return;
    const f = Math.min(maxH / im.height, (maxW || maxH) / im.width); c.drawImage(im, x - im.width * f / 2, y - im.height * f, im.width * f, im.height * f); return; }
  GLASS.draw(c, x, y, g.s, g.c, g.z, sc, GLASS.vOf(g), g.t);
}
E.GLASS_ART = GLASS_ART;
/* mask maker parts v2 (11/7: Jaechi's new set). Index order is saved: only ever ADD to the end. Old v1 masks are dropped. */
const MP = ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'fe1', 'fe2', 'fe3', 'fe4', 'fe5', 'fl1', 'fl2', 'fl3', 'fl4', 'cr1', 'sc1', 'sc2', 'or1', 'sc3',
  'ge1', 'ge2', 'ge3', 'la1', 'la2', 'la3', 'ha1', 'ha2', 'ha3', 'ha4', 'ha5', 'ha6'], NBASE = 8;
MP.forEach(k => IMGS.push(P(`mask2/${k}.webp`)));
for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) IMGS.push(P(`glass/g${a}${b}.webp`));
Object.entries(FRAMES).forEach(([k, n]) => { for (let i = 0; i < n; i++) IMGS.push(P(`${k}_${i}.webp`)); });
["bookshop", "calle", "orseolo", "sanmarco", "campo", "cafe", "market", "workshop", "burano", "burano2", "rialto", "rio", "murano"].forEach(k => IMGS.push(P(`toys/${k}.webp`)));   // v19 tap toys
E.preload = (E.preload || []).concat(IMGS);
const F = (k, i) => P(`${k}_${i}.webp`);
let pn = 0; const pick = a => a[(pn++) % a.length];
const S = { mission: null };
const PH = { photo: true, onPhoto() { if (this.pip) this.pip.react('happy'); E.say('Say cheese!', '치즈~!', { ms: 1300 }); } };
const scene = (id, def) => E.addScene(id, Object.assign({}, PH, def));                              // in-memory: mask we are carrying (index 0..4)

/* ---------- glass drawing (shared by the glass box and the cabinet) ---------- */
const GLASS = {
  COLORS: ['#d7263d', '#ff8c1a', '#ffd23f', '#2bb673', '#2ec4d6', '#1f5fd1', '#8e44ad', '#f1ece0'],
  CNAME: [['ruby red', '루비 빨강'], ['amber', '호박색'], ['sunny gold', '햇살 금빛'], ['emerald', '에메랄드'], ['sea blue', '바다 파랑'], ['cobalt', '코발트 파랑'], ['violet', '보라'], ['milk white', '우윳빛 하양']],
  SHAPES: [['vase', '꽃병'], ['bowl', '그릇'], ['goblet', '유리잔'], ['animal', '동물 장식']],
  ANIMALS: [['fish', '물고기'], ['swan', '백조'], ['cat', '고양이'], ['horse', '말']],
  /* 11/7: Jaechi's clear glass pictures, 4 kinds x 4 shapes (glass/g{kind}{variant}.webp). Color is painted on in code.
     The variant is picked at random when the child picks a kind; the passport code keeps only the kind, so v falls back to (c + z) % 4. */
  vOf: g => (g && g.v !== undefined ? g.v : ((g.c + g.z) % 4)),
  name(g) { const v = this.vOf(g); return g.s === 3 ? this.ANIMALS[v] : this.SHAPES[g.s]; },
  /* v08 (11/7): Murano techniques, drawn in code inside the glass outline. t is saved (0 = plain for older glass). */
  TECH: [['plain', '한 가지 색', 'clear'], ['millefiori', '밀레피오리', 'a thousand little flowers'], ['filigrana', '필리그라나', 'thin white threads'],
    ['aventurine', '아벤투리나', 'tiny sparkles'], ['sommerso', '소메르소', 'one color inside another']],
  PARTNER: [2, 5, 0, 2, 7, 2, 2, 5],                // second color used by millefiori and sommerso
  techName(g) { const t = (g && g.t) | 0; return t ? this.TECH[t] : null; },
  cache: {},
  /* paint the clear glass picture: fill the whole outline with color (+ pattern), then put the picture's light and shade back on top */
  tinted(shape, v, color, hot, tech) {
    tech = tech | 0; const key = shape + '-' + v + '-' + color + '-' + tech + (hot ? 'h' : ''); if (this.cache[key]) return this.cache[key];
    const im = E.IMG[P(`glass/g${shape}${v}.webp`)]; if (!im || !im.width) return null;
    const cv = document.createElement('canvas'), w = cv.width = im.width, h = cv.height = im.height, x = cv.getContext('2d');
    x.drawImage(im, 0, 0);
    if (hot) { x.globalCompositeOperation = 'source-in'; x.fillStyle = '#ff8a2a'; x.fillRect(0, 0, w, h); return (this.cache[key] = cv); }
    let d; try { d = x.getImageData(0, 0, w, h); } catch (e) { d = null; }
    if (!d) { x.globalCompositeOperation = 'source-atop'; x.fillStyle = this.COLORS[color]; x.globalAlpha = .6; x.fillRect(0, 0, w, h); return (this.cache[key] = cv); }
    const px = d.data, n = w * h, inside = new Uint8Array(n);
    // 1. outline: everything not reachable from the picture edge through see-through pixels
    const out = new Uint8Array(n), st = []; const seeThru = i => px[i * 4 + 3] < 60;
    for (let i = 0; i < w; i++) { st.push(i, (h - 1) * w + i); } for (let j = 0; j < h; j++) { st.push(j * w, j * w + w - 1); }
    while (st.length) { const i = st.pop(); if (out[i] || !seeThru(i)) continue; out[i] = 1; const xx = i % w, yy = (i / w) | 0;
      if (xx > 0) st.push(i - 1); if (xx < w - 1) st.push(i + 1); if (yy > 0) st.push(i - w); if (yy < h - 1) st.push(i + w); }
    for (let i = 0; i < n; i++) inside[i] = out[i] ? 0 : 1;
    // depth inside the outline (for sommerso): blurred outline
    let deep = null; if (tech === 4) { deep = new Float32Array(n); for (let i = 0; i < n; i++) deep[i] = inside[i]; const r = Math.max(6, Math.round(w * .11));
      const blur = (src, horiz) => { const o = new Float32Array(n); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let sum = 0, c2 = 0;
        for (let k = -r; k <= r; k++) { const a = horiz ? i + k : i, b = horiz ? j : j + k; if (a < 0 || b < 0 || a >= w || b >= h) { c2++; continue; } sum += src[b * w + a]; c2++; } o[j * w + i] = sum / c2; } return o; };
      deep = blur(blur(deep, true), false); }
    const rgb = hex => { const q = parseInt(hex.slice(1), 16); return [q >> 16, (q >> 8) & 255, q & 255]; };
    const C1 = rgb(this.COLORS[color]), C2 = rgb(this.COLORS[this.PARTNER[color]]), W = [250, 248, 240], GOLD = [255, 214, 110];
    const hash = (a, b) => { let q = (a * 374761393 + b * 668265263) | 0; q = (q ^ (q >>> 13)) * 1274126177 | 0; return ((q ^ (q >>> 16)) >>> 0) / 4294967296; };
    const cell = Math.max(10, Math.round(w * .13));
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const p = j * w + i, o = p * 4; if (!inside[p]) continue;
      const a0 = px[o + 3] / 255, lum = (px[o] + px[o + 1] + px[o + 2]) / 765, shade = .8 + (lum - .8) * a0;
      let col = C1;
      if (tech === 1) {                 // millefiori: little flower canes on a jittered grid
        const gx = Math.floor(i / cell), gy = Math.floor(j / cell); let best = 9, bx = 0, by = 0;
        for (let u = -1; u <= 1; u++) for (let vv = -1; vv <= 1; vv++) { const cx = (gx + u + .5 + (hash(gx + u, gy + vv) - .5) * .5) * cell, cy = (gy + vv + .5 + (hash(gy + vv, gx + u + 7) - .5) * .5) * cell;
          const dd = Math.hypot(i - cx, j - cy) / cell; if (dd < best) { best = dd; bx = i - cx; by = j - cy; } }
        const R = .3, ang = Math.atan2(by, bx), pet = R * (.62 + .2 * Math.cos(ang * 6));
        if (best < .06) col = GOLD; else if (best < pet * .55) col = C2; else if (best < pet) col = W; else if (best < R) col = C2; else if (best < R + .04) col = W; }
      else if (tech === 2) {            // filigrana: thin white threads twisted around
        const q = (i + j * .55 + Math.sin(j / h * 6.3) * w * .05) / (w * .075); if (q - Math.floor(q) < .2) col = W; }
      else if (tech === 3) {            // aventurine: tiny sparkles
        const r = hash(Math.floor(i / 3), Math.floor(j / 3)), r2 = hash(i, j + 99); if (r > .9) col = r2 > .5 ? [255, 236, 150] : GOLD; else if (r > .86) col = [C1[0] * .5 + 128, C1[1] * .5 + 110, C1[2] * .5 + 60]; }
      else if (tech === 4) {            // sommerso: a second color glows inside
        const k = Math.min(1, Math.max(0, (deep[p] - .72) / .2)), O = [C2[0] * .7 + 75, C2[1] * .7 + 75, C2[2] * .7 + 75]; col = [O[0] * (1 - k) + C1[0] * k, O[1] * (1 - k) + C1[1] * k, O[2] * (1 - k) + C1[2] * k]; }
      const f = .5 + .62 * shade, hl = Math.max(0, (shade - .8) / .2) * .85;
      for (let ch = 0; ch < 3; ch++) { const vv = Math.min(255, col[ch] * f); px[o + ch] = vv + (255 - vv) * hl; }
      px[o + 3] = Math.max(px[o + 3], 230); }
    x.putImageData(d, 0, 0);
    return (this.cache[key] = cv);
  },
  pic(c, x, y, shape, color, size, scale, v, hot, alpha, tech) {      // returns false if the picture is not loaded (then the old drawing is used)
    const cv = this.tinted(shape, v, color, hot, tech); if (!cv) return false;
    const h = [100, 130, 160][size] * scale * 1.25, w = Math.min(h * cv.width / cv.height, h * 1.5), hh = w * cv.height / cv.width;
    c.save(); if (alpha !== undefined) c.globalAlpha = alpha; if (hot) { c.shadowColor = '#ff9a3d'; c.shadowBlur = 50 * (alpha || 1); }
    c.drawImage(cv, x - w / 2, y - hh, w, hh); c.restore(); return true;
  },
  SIZES: [['small', '작은'], ['medium', '중간'], ['big', '큰']],
  path(c, shape, h) {             // outline with bottom at y=0, height h
    const w = h; c.beginPath();
    if (shape === 0) { c.moveTo(-w * .16, 0); c.bezierCurveTo(-w * .42, -h * .25, -w * .34, -h * .62, -w * .12, -h * .8); c.lineTo(-w * .16, -h); c.lineTo(w * .16, -h); c.lineTo(w * .12, -h * .8);
      c.bezierCurveTo(w * .34, -h * .62, w * .42, -h * .25, w * .16, 0); }
    else if (shape === 1) { const r = h * .62; c.moveTo(-r, -h * .55); c.quadraticCurveTo(-r * .95, 0, 0, 0); c.quadraticCurveTo(r * .95, 0, r, -h * .55); c.closePath(); }
    else if (shape === 2) { c.moveTo(-w * .07, -h); c.lineTo(w * .07, -h); c.lineTo(w * .07, -h * .62); c.bezierCurveTo(w * .4, -h * .55, w * .38, 0, 0, 0); c.bezierCurveTo(-w * .38, 0, -w * .4, -h * .55, -w * .07, -h * .62); c.closePath(); }
    else { c.arc(0, -h * .42, h * .38, 0, 7); c.moveTo(-h * .05, -h * .8); c.arc(0, -h * .86, h * .07, 0, 7); }
  },
  draw(c, x, y, shape, color, size, scale = 1, v, tech) {
    if (v === undefined) v = (color + size) % 4;
    if (this.pic(c, x, y, shape, color, size, scale, v, false, undefined, tech)) return;
    const h = [100, 130, 160][size] * scale, col = this.COLORS[color];
    c.save(); c.translate(x, y); this.path(c, shape, h);
    const g = c.createLinearGradient(-h * .4, -h, h * .4, 0); g.addColorStop(0, '#ffffff'); g.addColorStop(.25, col); g.addColorStop(1, shade(col, -.35));
    c.fillStyle = g; c.globalAlpha = .93; c.fill(); c.globalAlpha = 1; c.lineWidth = 2.5 * scale; c.strokeStyle = shade(col, -.5); c.stroke();
    c.clip(); c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 5 * scale;
    for (let i = -3; i < 4; i++) { c.beginPath(); c.moveTo(i * h * .18 - h * .2, 0); c.quadraticCurveTo(i * h * .18, -h * .5, i * h * .18 + h * .2, -h); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.ellipse(-h * .14, -h * .55, h * .04, h * .16, .2, 0, 7); c.fill(); c.restore();
  }
};
function shade(hex, k) { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const f = v => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k); return `rgb(${f(r)},${f(g)},${f(b)})`; }
E.glass = GLASS;

/* golden souvenirs from the three gondola ways (L stars, S big canal, R music) */
function goldIcon(c, kind, x, y, s) {
  { const im = E.IMG[P({ L: 'gold_gondola', S: 'gold_hat', R: 'gold_mask' }[kind] + '.webp')];      // v09: Jaechi's golden pictures (bottom-centered)
    if (im && im.width) { const w = 92 * s, h = w * im.height / im.width; c.drawImage(im, x - w / 2, y - h, w, h); return; } }
  c.save(); c.translate(x, y); c.scale(s, s);
  const g = c.createLinearGradient(-30, -50, 30, 0); g.addColorStop(0, '#fff3b0'); g.addColorStop(.5, '#e6b422'); g.addColorStop(1, '#a8750c');
  c.fillStyle = g; c.strokeStyle = '#8a5a08'; c.lineWidth = 2;
  if (kind === 'L') { c.beginPath(); c.moveTo(-42, -30); c.quadraticCurveTo(-30, 0, 0, 0); c.quadraticCurveTo(30, 0, 40, -24); c.lineTo(46, -50); c.lineTo(36, -46); c.lineTo(32, -26); c.quadraticCurveTo(0, -18, -36, -26); c.closePath(); c.fill(); c.stroke(); }
  else if (kind === 'S') { c.beginPath(); c.ellipse(0, -10, 36, 10, 0, 0, 7); c.fill(); c.stroke(); c.fillRect(-20, -34, 40, 24); c.strokeRect(-20, -34, 40, 24); c.fillStyle = '#c0392b'; c.fillRect(-20, -18, 40, 6); }
  else { const m = E.IMG[P('mask2.webp')]; if (m) c.drawImage(m, -40, -46, 80, 80 * m.height / m.width); }
  c.restore();
}
const GOLD_NAME = { L: ['a tiny golden gondola', '작은 황금 곤돌라'], S: ['a golden gondolier hat', '황금 사공 모자'], R: ['a golden carnival mask', '황금 축제 가면'] };
const MASK_NAME = [['a half-purple mask', '반쪽 보라 가면'], ['a shiny gold mask', '반짝이는 금빛 가면'], ['a feather mask', '깃털 가면'], ['a full-face mask', '얼굴 전체 가면'], ['a music mask', '악보 무늬 가면']];

/* v11 (11/8): many glass pieces. r.glasses = piece numbers in the order we got them. r.glass is only an old v08 glass made in code. */
function normGlass(r) { if (!r.glasses) r.glasses = []; if (r.glass && r.glass.p !== undefined) { if (!r.glasses.includes(r.glass.p)) r.glasses.push(r.glass.p); r.glass = null; } return r; }
const glassList = r => { normGlass(r); return (r.glass ? [r.glass] : []).concat(r.glasses.map(p => ({ p }))); };
const lastGlass = r => { const L = glassList(r); return L.length ? L[L.length - 1] : null; };
const glassLeft = () => rec().glasses.length < GLASS_ART.length;
/* ---------- country record (fields are fixed by the passport code) ---------- */
E.countries.it = {
  id: 'it', row: 0, plate: 'ITALIA', enterScene: 'map', door: { img: 'img/italy/map_bg.webp', en: 'Venice', ko: '베네치아' },   /* v21: door card */
  blank: () => ({ visited: 0, masks: [0, 0, 0, 0, 0], gold: { L: 0, S: 0, R: 0 }, stars: 0, glass: null, glasses: [], fresh: [], fog: [], bag: [], myMask: null }),
  pack(c) { normGlass(c); return { glassSet: c.glasses.reduce((a, p) => a | (1 << p), 0),   // v3 sentence: 12 bits, one per piece
 masks: c.masks.reduce((a, v, i) => a | (v ? 1 << i : 0), 0), gold: (c.gold.L ? 1 : 0) | (c.gold.S ? 2 : 0) | (c.gold.R ? 4 : 0), stars: c.stars,
    glassHas: c.glass ? 1 : 0, shape: c.glass ? c.glass.s : 0, color: c.glass ? c.glass.c : 0, size: c.glass ? c.glass.z : 0,
    glass9: c.glass ? (c.glass.p !== undefined ? 481 + c.glass.p : 1 + c.glass.s * 120 + c.glass.c * 15 + c.glass.z * 5 + ((c.glass.t | 0) % 5)) : 0 }; },   // v09: 481+ = picked piece        // glass9: one number for the sentence code (v08)
  unpack(o) { const c = this.blank(); c.visited = 1; c.masks = [0, 1, 2, 3, 4].map(i => (o.masks >> i) & 1); c.gold = { L: o.gold & 1, S: (o.gold >> 1) & 1, R: (o.gold >> 2) & 1 };
    c.stars = o.stars; c.glass = o.glassHas ? { s: o.shape & 3, c: o.color & 7, z: Math.min(2, o.size) } : null;
    if (o.glass9 !== undefined) { const g = o.glass9 - 1; c.glass = g >= 0 && g < 480 ? { s: Math.floor(g / 120), c: Math.floor(g % 120 / 15), z: Math.min(2, Math.floor(g % 15 / 5)), t: g % 5 } : g >= 480 && g < 480 + GLASS_ART.length ? { p: g - 480 } : null; }
    if (o.glassSet !== undefined) { c.glass = null; c.glasses = GLASS_ART.map((a, i) => i).filter(i => (o.glassSet >> i) & 1); }
    return normGlass(c); },
  stamp(c) {
    const n = c.masks.filter(Boolean).length;
    return `<svg viewBox="0 0 120 120"><g transform="rotate(-8 60 60)" fill="none" stroke="#6b3f8f" stroke-width="3"><circle cx="60" cy="60" r="54"/><circle cx="60" cy="60" r="44" stroke-width="1.5"/>
      <text x="60" y="42" fill="#6b3f8f" stroke="none" font-size="15" font-weight="700" text-anchor="middle" font-family="Georgia">VENEZIA</text>
      <text x="60" y="68" fill="#6b3f8f" stroke="none" font-size="22" text-anchor="middle">★</text>
      <text x="60" y="90" fill="#6b3f8f" stroke="none" font-size="12" font-weight="700" text-anchor="middle" font-family="Georgia">ITALIA</text></g></svg>
      ${allTreasure(c) ? `<div class="badge"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="27" fill="#fff4d6" stroke="#c58a00" stroke-width="3"/><path d="M14 30h32v16H14z" fill="#b5651d" stroke="#7a3b10" stroke-width="2"/><path d="M14 30c0-10 32-10 32 0" fill="#d08a3a" stroke="#7a3b10" stroke-width="2"/><rect x="27" y="32" width="6" height="7" fill="#f2c14e"/><text x="30" y="20" font-size="10" text-anchor="middle" fill="#c58a00">★</text></svg><b>Treasure Hunter</b><span class="ko">보물 사냥꾼</span></div>` : ''}
      <div style="font-size:1.3cqw">masks ${n}/5 · gold ${['L', 'S', 'R'].filter(k => c.gold[k]).length}/3 · glass ${glassList(c).length}/${GLASS_ART.length} · fog drops ${(c.fog || []).length}/${FOG_ALL()} · treasures ${(c.bag || []).length}/${TREASURE.length}</div>`;
  },
  drawSlot(d, ci, s, t) {
    const c = E.ctx;
    if (ci === 0) { const ks = ['L', 'S', 'R'].filter(k => d.gold[k]); ks.forEach((k, i) => goldIcon(c, k, s.x + (i - (ks.length - 1) / 2) * 40, s.bottom - 6 - (i % 2) * 6, .78)); }
    if (ci === 1) { const ms = d.masks.map((v, i) => v ? i : -1).filter(i => i >= 0);
      ms.forEach((m, i) => { const im = E.IMG[P(`mask${m + 1}.webp`)]; if (!im) return; const k = .45, w = im.width * k, h = im.height * k, sp = ms.length > 1 ? Math.min(46, (s.w - 110) / (ms.length - 1)) : 0, x = s.x + (i - (ms.length - 1) / 2) * sp;
        c.save(); c.translate(x, s.bottom - 6); c.rotate((i - (ms.length - 1) / 2) * .08); c.drawImage(im, -w / 2, -h, w, h); c.restore(); }); }
    if (ci === 2) { const L = glassList(d), n = L.length; if (!n) return;            // v11: every glass piece on the shelf, smaller when there are many
      const sp = n > 1 ? Math.min(s.w * .42, (s.w * .95) / n) : 0, mw = n > 1 ? Math.max(s.w * .16, Math.min(s.w * .5, sp * 1.25)) : s.w * .9, mh = (s.bottom - s.top + 6) * (n > 6 ? .62 : n > 3 ? .78 : 1);
      L.forEach((g, i) => drawGlassRec(c, s.x + (i - (n - 1) / 2) * sp, s.bottom - 2, g, .66 * Math.min(1, mw / (s.w * .9)), mh, mw)); }
  },
  slotLine(d, ci) {
    if (ci === 0) { const ks = ['L', 'S', 'R'].filter(k => d.gold[k]); if (!ks.length) return null;
      return [`Golden treasures from the gondola ride: ${ks.length} of 3. Can you find them all?`, `곤돌라 길에서 찾은 황금 보물이야. 3개 중 ${ks.length}개! 다 찾을 수 있을까?`]; }
    if (ci === 1) { const n = d.masks.filter(Boolean).length; if (!n) return null;
      return [`Carnival masks from Venice: ${n} of 5. Each delivery brings a new one!`, `베네치아 축제 가면이야. 5개 중 ${n}개! 배달할 때마다 하나씩 생겨.`]; }
    if (ci === 2 && glassList(d).length > 1) { const n = glassList(d).length, a = GLASS_ART[d.glasses[d.glasses.length - 1]];
      return n >= GLASS_ART.length ? [`All ${n} glass treasures from Murano! What a collection!`, `무라노 유리 작품 ${n}점을 다 모았어! 멋진 수집품이야!`]
        : [`Glass treasures from Murano! The newest one is our ${a[1].toLowerCase()}.`, `무라노 유리 작품 ${GLASS_ART.length}점 중 ${n}점! 제일 새로 온 건 ${a[2]}야.`]; }
    const g1 = lastGlass(d);
    if (ci === 2 && g1 && g1.p !== undefined) { const a = GLASS_ART[g1.p]; return [`Our ${a[1].toLowerCase()} from Murano! ${a[3]}`, `무라노에서 가져온 ${a[2]}야! ${a[4]}`]; }
    if (ci === 2 && g1) { const g = g1, tn = GLASS.techName(g);
      return [`A glass treasure we made ourselves on Murano!`, `무라노에서 만든 ${GLASS.SIZES[g.z][1]} ${GLASS.CNAME[g.c][1]} ${tn ? tn[1] + ' ' : ''}${GLASS.name(g)[1]}이야!`]; }
    return null;
  }
};
const rec = () => { const r = normGlass(E.save.country('it')); if (!r.fog) r.fog = []; if (!r.bag) r.bag = []; if (r.myMask === undefined || (r.myMask && r.myMask.v !== 2)) r.myMask = null; return r; };
const addFresh = ci => { const r = rec(); if (!r.fresh.includes(ci)) r.fresh.push(ci); };

/* ---------- shared actor helpers ---------- */
function humanPip(x, y, s = 1) {
  return { x, y, s, f: 0, st: 'idle', t: 0, carry: false, box: null, lines: null, intro: null, k: 0,
    update(dt) { this.t += dt; if (this.st !== 'idle' && this.t > 1.8) { this.st = 'idle'; this.t = 0; } },
    draw() { const f = { idle: 0, happy: 2, think: 3, wink: 5, wow: 4 }[this.st];
      const hop = this.st === 'happy' ? Math.abs(Math.sin(this.t * 8)) * 14 * Math.max(0, 1 - this.t / 1.2) : 0;
      this.box = E.spr(this.carry && this.st === 'idle' ? P('pip_mask.webp') : F('pip', f), this.x, this.y - hop, this.s); },
    hit(x, y) { return E.hitBox(this.box, x, y, 8); },
    tap() { this.react(pick(['happy', 'think', 'wink'])); E.snd.bell();
      const n = (this.lines ? this.lines.length : 0) + (this.intro ? 1 : 0); if (!n) return; const i = this.k++ % n;
      if (this.intro && i === 0) { E.talk(this.intro.slice()); return; }
      const l = this.lines[i - (this.intro ? 1 : 0)]; E.say(l[0], l[1]); },
    react(st) { this.st = st; this.t = 0; }
  };
}
function hotspot(r, onTap, glowIf) {
  return { z: -1, r, draw() { if (glowIf && glowIf()) E.glow(r.x + r.w / 2, r.y + r.h / 2, r.w * .55, r.h * .5); },
    hit: (x, y) => x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h, tap: onTap };
}
/* sparkles on water: inside(x,y) says whether a point is water */
function glints(n, box, inside) {
  const g = []; while (g.length < n) { const x = R(box[0], box[2]), y = R(box[1], box[3]); if (inside(x, y)) g.push({ x, y, p: R(0, 6), sp: R(1.2, 2.4) }); }
  return { z: -2, draw(t) { const c = E.ctx; c.save(); g.forEach(q => { const a = Math.max(0, Math.sin(t * q.sp + q.p)); if (a < .2) return;
    c.globalAlpha = a * .7; c.fillStyle = '#fff'; c.beginPath(); c.ellipse(q.x + Math.sin(t + q.p) * 6, q.y, 9 * a, 2.2, 0, 0, 7); c.fill(); }); c.restore(); } };
}

/* ---------- SAN MARCO (center) ---------- */
const PIG = [[330, 840], [522, 795], [757, 725], [842, 748], [940, 780], [1090, 755]];
function pigeons() {
  const ps = PIG.map(([x, y]) => ({ hx: x, hy: y, x, y, s: .78 + (y - 720) / 900, st: 'idle', t: R(0, 3), f: 0, flip: Math.random() < .5, vx: 0, vy: 0, a: 1, box: null, mode: 'pw' }));
  return ps.map(p => ({ get y() { return p.st === 'idle' ? p.y : 2000; }, p,
    update(dt) { p.t += dt;
      if (p.st === 'idle') { const ph = p.t % 5; if (ph < 1.5) { p.f = Math.floor(p.t * 4) % 3; p.x += (p.flip ? -1 : 1) * 6 * dt; if (Math.abs(p.x - p.hx) > 40) p.flip = p.x > p.hx; p.mode = 'pw'; } else { p.mode = 'pp'; p.f = Math.floor(p.t * 2) % 2; } }
      else if (p.st === 'fly') { p.mode = 'pf'; p.f = Math.floor(p.t * 7) % 2; p.x += p.vx * .65 * dt; p.y += p.vy * .65 * dt; p.vy -= 26 * dt; p.s *= (1 - .15 * dt);
        if (p.t > 3) p.a = Math.max(0, p.a - dt * 1.2); if (p.t > 7) { p.st = 'back'; p.t = 0; p.a = 1; p.s = .78 + (p.hy - 720) / 900; p.x = p.hx + (p.flip ? 220 : -220); p.y = p.hy - 260; } }
      else { p.mode = 'pf'; p.f = Math.floor(p.t * 6) % 2; const k = Math.min(1, dt * 1.5); p.x += (p.hx - p.x) * k; p.y += (p.hy - p.y) * k;
        if (Math.hypot(p.hx - p.x, p.hy - p.y) < 6) { p.st = 'idle'; p.t = 0; p.x = p.hx; p.y = p.hy; } } },
    draw() { p.box = E.spr(F(p.mode, p.f), p.x, p.y, p.s, { flip: p.flip, alpha: p.a, shadow: p.mode !== 'pf' }); },
    hit(x, y) { return p.st === 'idle' && (E.hitBox(p.box, x, y) || Math.hypot(p.x - x, p.y - 30 - y) < 70); },
    tap(x, y) { E.tone && [0, 1, 2, 3, 4, 5, 6, 7].forEach(i => E.tone(900 + Math.random() * 500, i * .04, .05, 'square', .025));
      ps.filter(q => q.st === 'idle' && Math.hypot(q.x - x, q.y - y) < 260).forEach(q => { q.st = 'fly'; q.t = 0; q.vx = (q.x >= x ? 1 : -1) * R(80, 180); q.flip = q.vx < 0; q.vy = R(-260, -180); }); }
  }));
}
function cat() {
  const c = { x: 760, y: 905, s: 1.05, st: 'wait', t: 0, box: null,
    update(dt) { c.t += dt; if (c.st === 'stretch' && c.t > 1.1) { c.st = 'walk'; c.t = 0; } if (c.st === 'walk') { c.x += 80 * dt; if (c.t > 5) { c.st = 'gone'; c.t = 0; } } if (c.st === 'gone' && c.t > 3) { c.st = 'wait'; c.x = 760; c.t = 0; } },
    draw() { if (c.st === 'gone') { c.box = null; return; } const bob = c.st === 'walk' ? Math.abs(Math.sin(c.t * 9)) * 6 : 0, f = { wait: 0, stretch: 1, walk: 2 }[c.st];
      const br = c.st === 'wait' ? 1 + Math.sin(c.t * 2.2) * .02 : 1, st = c.st === 'stretch' ? Math.min(1, c.t * 2) : 0;
      c.box = E.spr(F('cat', f), c.x, c.y - bob, c.s, { rot: c.st === 'walk' ? Math.sin(c.t * 9) * .04 : -st * .03, sy: br }); },
    hit(x, y) { return c.st === 'wait' && (E.hitBox(c.box, x, y) || Math.hypot(c.x - x, c.y - 50 - y) < 110); },
    tap() { c.st = 'stretch'; c.t = 0; E.tone(700, 0, .5, 'triangle', .1, 450); }
  }; return c;
}
// accordion: TEMPORARY short melody (synth). To be replaced with a real public-domain traditional tune.
const TUNE = [[392, .3], [523, .3], [523, .3], [494, .3], [523, .3], [587, .6], [523, .3], [494, .3], [440, .3], [392, .9]];
function accordion() {
  const a = { x: 1420, y: 800, s: .95, t: 0, burst: 0, box: null,
    update(dt) { a.t += dt; if (Math.floor(a.t * 1.2) !== Math.floor((a.t - dt) * 1.2)) E.float('♪', a.x + 40, a.y - 180); },
    draw() { a.box = E.spr(F('acc', Math.floor(a.t * (a.burst > a.t ? 6 : 3)) % 4), a.x, a.y, a.s); },
    hit(x, y) { return E.hitBox(a.box, x, y); },
    tap() { a.burst = a.t + 3.5; let t = 0; TUNE.forEach(([f, d]) => { E.tone(f, t, d, 'sawtooth', .035); E.tone(f / 2, t, d, 'square', .018); t += d; });
      for (let i = 0; i < 5; i++) E.float(i % 2 ? '♫' : '♪', a.x + R(-60, 80), a.y - 160 - i * 25); }
  }; return a;
}

scene('sanmarco', { title: ["St. Mark's Square", '산마르코 광장'],
  bg: P('sanmarco_bg.webp'),
  menu: [
    { icon: '🛶', en: 'Gondola dock', ko: '곤돌라 정박지', hot: () => !rec().masks.some(Boolean), go: () => E.go('orseolo') },
    { icon: '🚶', en: 'Little alley', ko: '좁은 골목길', go: () => E.go('calle') },
    { icon: '🗺', en: 'Map', ko: '지도', go: () => E.go('map') }
  ],
  enter() { this.pip = E.actor(humanPip(440, 925)); this.pip.intro = INTRO.sanmarco; hideStuff('sanmarco');
    this.pip.lines = [["That tall brick tower is the bell tower. Venetians call it the Campanile.", "저 높은 벽돌 탑은 종탑이야. 베네치아 사람들은 캄파닐레라고 불러."],
      ["The big church with round domes is St. Mark's Basilica.", "둥근 지붕이 있는 큰 성당은 산마르코 대성당이야."],
      ["These pigeons are not shy at all!", "여기 비둘기들은 하나도 안 수줍어해!"]];
    pigeons().forEach(E.actor); E.actor(cat()); E.actor(accordion()); },
  ready() {
    const sd = E.save.data.seen, first = !sd.sanmarco; sd.sanmarco = 1; E.save.store();
    if (first) E.talk(INTRO.sanmarco.concat([["When you're ready, let's visit the gondolas!", "준비되면 곤돌라 보러 가자!"]]).concat(hintLine('sanmarco')));
    else E.talk([pick([["Back in the square! Where next?", "광장으로 돌아왔어! 다음은 어디로 갈까?"], ["Listen, the accordion is still playing.", "들어 봐, 아코디언 소리가 아직 들려."]])]);
  }
});

/* v20: slow gondola tour (pictures + Pip talking, no game). Nothing to win, just a ride. */
function rideTour() { E.playBox('ride', {}, () => { E.refreshMenu(); E.talk([["What a lovely ride! Venice looks so different from the water.", "정말 멋진 유람이었어! 물 위에서 보니 베네치아가 또 다르게 보여."]]); }, () => E.refreshMenu()); }
/* ---------- ORSEOLO gondola dock ---------- */
const SHOP = { x: 33, y: 173, w: 280, h: 454 }, GONDOLA = { x: 1253, y: 573, w: 400, h: 187 };
scene('orseolo', { title: ['Gondola dock', '곤돌라 정박지'],
  bg: P('orseolo_bg.webp'),
  menu: [
    { icon: '🛶', en: 'Ride the gondola', ko: '곤돌라 타기', hot: () => S.mission !== null, go: () => rideGondola() },
    { icon: '🚣', en: 'Slow gondola tour', ko: '곤돌라 유람', go: () => rideTour() },   // v20
    { icon: '🎭', en: 'Make my own mask', ko: '나만의 가면 만들기', hot: () => !rec().myMask && rec().masks.some(Boolean), go: () => makeMask() },
    { icon: '🏛', en: "St. Mark's Square", ko: '산마르코 광장', go: () => E.go('sanmarco') },
    { icon: '🗺', en: 'Map', ko: '지도', go: () => E.go('map') }
  ],
  enter() {
    WATERR.orseolo = [450, 540, 1672, 790]; E.actor(glints(26, [450, 540, 1672, 790], () => true));
    this.pip = E.actor(humanPip(560, 915)); this.pip.carry = S.mission !== null; this.pip.intro = INTRO.orseolo; hideStuff('orseolo');
    this.pip.lines = [["These gondolas are parked right behind St. Mark's Square.", "이 곤돌라들은 산마르코 광장 바로 뒤에 모여 있어."], ["Gondolas are painted black. Shiny!", "곤돌라는 까만색으로 칠해져 있어. 반들반들!"]];
    const gd = this.gd = E.actor({ x: 1060, y: 872, t: 0, box: null, update(dt) { this.t += dt; },
      draw() { this.box = E.spr(P('gondolier.webp'), this.x, this.y, 1, { rot: Math.sin(this.t * 1.3) * .012 }); },
      hit(x, y) { return E.hitBox(this.box, x, y, 6); },
      tap() { E.snd.tap(); E.say(S.mission !== null ? 'Ciao! Hop in whenever you are ready.' : 'Ciao, little traveler! Need a ride?', S.mission !== null ? '차오! 준비되면 언제든 타렴.' : '차오, 꼬마 여행자! 곤돌라 타 볼래?', { who: 'Gondolier · 곤돌라 사공' }); } });
    E.actor(hotspot(SHOP, tapShop, () => S.mission === null));
    E.actor(hotspot(GONDOLA, () => rideGondola(), () => S.mission !== null));
    this.flyMask = null;
  },
  drawFront() { const m = this.flyMask; if (!m) return; const k = E.ease(Math.min(1, m.t / 1.1));
    E.spr(P(`mask${m.i + 1}.webp`), 175 + (520 - 175) * k, 420 + (760 - 420) * k - Math.sin(k * Math.PI) * 160, .7 - .3 * k, { shadow: false }); },
  update(dt) { if (this.flyMask) { this.flyMask.t += dt; if (this.flyMask.t > 1.1) { this.flyMask = null; this.pip.carry = true; E.snd.pop(); E.burst(560, 760, 12); } } },
  ready() {
    const first = !E.save.data.seen.orseolo; E.save.data.seen.orseolo = 1; E.save.store();
    if (S.mission !== null) E.talk([["We've got the mask! Tap the gondola with the red seat.", "가면 챙겼어! 빨간 의자 곤돌라를 눌러 봐."]]);
    else if (first) E.talk(INTRO.orseolo.concat(hintLine('orseolo')));
    else E.talk([["The mask shop might need our help again. Let's peek!", "가면 가게에서 또 도움이 필요할지 몰라. 들여다보자!"]]);
  }
});
function tapShop() {
  const sc = E.scenes.orseolo;
  if (S.mission !== null) { E.say("We already have a mask to deliver. To the gondola!", "배달할 가면은 이미 있어. 곤돌라로 가자!"); return; }
  const r = rec(), miss = r.masks.map((v, i) => v ? -1 : i).filter(i => i >= 0);
  S.mission = miss.length ? miss[0] : Math.floor(Math.random() * 5);
  E.snd.bell(); sc.flyMask = { i: S.mission, t: 0 }; sc.pip.react('wow');
  E.talk([["The shop needs this mask delivered for tonight's festival!", "가게에서 오늘 밤 축제에 쓸 이 가면을 배달해 달래!"],
          ["Let's take it by gondola. Tap the one with the red seat!", "곤돌라로 가져가자. 빨간 의자 곤돌라를 눌러 봐!"]]);
  E.refreshMenu();
}
function rideGondola() {
  if (S.mission === null) { E.say("Let's pick up a mask to deliver first. The mask shop is right there!", "먼저 배달할 가면부터 받아 오자. 가면 가게가 바로 저기 있어!"); return; }
  E.snd.horn();
  let mask = ''; try { const im = E.IMG[P(`mask${S.mission + 1}.webp`)], k = document.createElement('canvas'); k.width = im.width; k.height = im.height; k.getContext('2d').drawImage(im, 0, 0); mask = k.toDataURL(); } catch (e) {}
  E.playBox('gondola', { mask, gold: Object.assign({}, rec().gold) }, res => E.go('rio', 'fade', { stars: res.stars | 0, way: res.way || 'S', souv: !!res.souv, mask: S.mission }),
    () => E.say('No rush. The gondola will wait for us.', '천천히 해도 돼. 곤돌라는 기다려 줄 거야.'));
}

/* ---------- RIO: the festival canal (delivery arrives here) ---------- */
const LAN = Array.from({ length: 12 }, (_, i) => { const k = i / 11, x = 720 + k * 560, y = 250 + Math.sin(k * Math.PI) * 60; return { x, y, lit: 0, col: ['#ff5a4e', '#ffc83d', '#4cc26a'][i % 3] }; });
const waterRio = (x, y) => y > 545 && x > 790 && x < 1672 && (y < 747 ? x < 1190 + (y - 545) * .4 : x > 800 + (y - 747) * 5.04);
scene('rio', { title: ['Festival canal', '축제 운하'],
  bg: P('rio_bg.webp'),
  menu: [
    { icon: '🛶', en: 'Deliver another mask', ko: '가면 또 배달하기', show: () => !E.isBusy(), go: () => E.go('orseolo') },
    { icon: '🗺', en: 'Map', ko: '지도', go: () => E.go('map') }
  ],
  enter() {
    LAN.forEach(l => l.lit = 0); this.mask = null; this.lineT = 0; hideStuff('rio');
    WATERR.rio = [790, 545, 1672, 941]; WATERF.rio = waterRio; E.actor(glints(30, [790, 545, 1672, 941], waterRio));
    E.actor({ z: -3, draw: drawLanterns });
    // one passing gondola at a time: from under the bridge it follows the canal and leaves at the right edge,
    // staying in the water BEHIND the stone bollard and the pavement (rio_front.webp is drawn over it)
    E.actor({ t: 4, z: 500, update(dt) { this.t = (this.t + dt) % 20; },
      draw() { const t = this.t; if (t >= 14) return; const k = t / 14, u = 1 - k;
        const p = [u * u * 930 + 2 * u * k * 1180 + k * k * 1830, u * u * 548 + 2 * u * k * 690 + k * k * 790], s = .13 + .4 * k, a = Math.min(1, k * 6);
        const bob = Math.sin(E.time() * 2) * 3 * s; E.spr(P('gond_front.webp'), p[0], p[1] + bob, s, { alpha: a, shadow: false }); } });
    E.actor({ z: 900, draw() { E.spr(P('rio_front.webp'), 1050 + 311, 941, 1, { shadow: false }); } });
    this.pg = E.actor({ x: 1900, y: 965, s: .58, box: null, draw() { this.box = E.spr(P('pip_gondola.webp'), this.x, this.y + Math.sin(E.time() * 2.2) * 4, this.s, { shadow: false }); },
      hit(x, y) { return E.hitBox(this.box, x, y); }, tap() { E.snd.bell(); E.talk(INTRO.rio.slice()); } });
  },
  drawFront() { const m = this.mask; if (!m) return; const k = E.ease(Math.min(1, m.t / 1.4));
    const x = 1440 + (985 - 1440) * k, y = 760 + (392 - 760) * k - Math.sin(k * Math.PI) * 120;
    E.spr(P(`mask${m.i + 1}.webp`), x, y, .5 - .2 * k, { shadow: false }); if (m.t > 1.4) E.glow(985, 362, 60, 34, .7); },
  update(dt) { if (this.mask) this.mask.t += dt; },
  ready(arg) {
    const sc = this; if (!arg) { E.refreshMenu(); E.talk([["The festival canal. The lanterns are still glowing!", "축제가 열리는 운하야. 등불이 아직 반짝여!"]].concat(hintLine('rio'))); this.pg.x = 1500; LAN.forEach(l => l.lit = 1); return; }
    E.setBusy(true); E.refreshMenu(); let t = 0;
    E.overlay(dt => { t += dt; sc.pg.x = 1900 - 400 * E.ease(Math.min(1, t / 1.6)); if (t >= 1.6) { E.overlay(null); step1(); } });
    const lit = Math.max(1, Math.min(12, Math.ceil(arg.stars / 3)));
    const firstTime = !E.save.data.seen.rioStars; E.save.data.seen.rioStars = 1;   // v11: the long star story only the first time
    function step1() { if (!firstTime) { E.talk([["We made it to the festival again!", "축제에 또 도착했어!"], ["Every three stars lights a lantern. Watch!", "별 세 개마다 등불이 하나씩 켜져. 봐!"]], step2); return; }
      E.talk([["We made it! This is where the festival happens.", "도착! 여기서 축제가 열려."], ["Look how our stars twinkle! Venice stars are a magic ingredient. Starlight like this helped us find the secret room.", "우리 별들이 반짝이는 것 좀 봐! 베네치아의 별은 마법 재료야. 이런 별빛이 비밀의 방을 찾게 도와줬어."],
      ["Every three stars we caught lights a lantern. Watch!", "별 세 개마다 등불이 하나씩 켜져. 봐!"]], step2); }
    function step2() { let i = 0; const iv = setInterval(() => { if (i >= lit) { clearInterval(iv); setTimeout(step3, 500); return; }
      LAN[i].lit = 1; E.tone(660 + i * 60, 0, .25, 'sine', .08); E.burst(LAN[i].x, LAN[i].y + 30, 5, '#ffe9a0'); i++; }, 330); }
    function step3() { sc.mask = { i: arg.mask, t: 0 }; E.snd.sparkle();
      setTimeout(() => { E.snd.yay(); E.burst(985, 380, 30); const r = rec();
        r.masks[arg.mask] = 1; addFresh(1); if (arg.souv) { r.gold[arg.way] = 1; addFresh(0); } r.stars = Math.min(1023, (r.stars | 0) + (arg.stars | 0)); S.mission = null; E.save.store();
        E.setBusy(false); E.refreshMenu();   // v11: fairy, fog drops and treasures can be tapped while Pip keeps talking
        const L = [[`FESTA! ${lit} lantern${lit === 1 ? ' is' : 's are'} glowing!`, `축제다! 등불 ${lit}개가 반짝여!`],
          ["The mask shop says grazie! That means thank you. We get to keep a mask just like it!", "가면 가게에서 '그라치에'래. 고맙다는 뜻이야. 똑같은 가면을 선물로 받았어!"]];
        if (arg.souv) L.push([`And we found ${GOLD_NAME[arg.way][0]} on the way!`, `가는 길에 ${GOLD_NAME[arg.way][1]}도 찾았어!`]);
        if (arg.stars > 0) L.push([`We caught more stars! Our Venice stars keep growing.`, `별을 ${arg.stars}개 잡았어! 이제 베네치아의 별이 모두 ${r.stars}개야.`]);
        L.push(["Let's keep collecting Venice stars. You never know when we'll need more magic!", "베네치아의 별을 계속 모으자. 마법이 또 언제 필요할지 모르니까!"]);
        L.push(["Our souvenirs will be waiting in the secret room.", "기념품은 비밀의 방에서 기다리고 있을 거야."]);
        E.talk(L, () => { E.setBusy(false); E.refreshMenu(); }); }, 1500); }
  }
});
const LANT = {};          // v09: Jaechi's paper lantern, lit ones tinted with the lantern color (made once)
function lantImg(col) { if (LANT[col]) return LANT[col]; const im = E.IMG[P('lantern/lan_on.webp')]; if (!im || !im.width) return null;
  const c2 = document.createElement('canvas'); c2.width = im.width; c2.height = im.height; const x = c2.getContext('2d');
  x.drawImage(im, 0, 0); x.globalCompositeOperation = 'multiply'; x.fillStyle = col; x.globalAlpha = .55; x.fillRect(0, 0, c2.width, c2.height);
  x.globalAlpha = 1; x.globalCompositeOperation = 'destination-in'; x.drawImage(im, 0, 0); return (LANT[col] = c2); }
function drawLanterns() {
  const c = E.ctx, off = E.IMG[P('lantern/lan_off.webp')]; c.save(); c.strokeStyle = 'rgba(70,50,40,.8)'; c.lineWidth = 3; c.beginPath(); c.moveTo(700, 240);
  LAN.forEach(l => c.lineTo(l.x, l.y)); c.lineTo(1300, 240); c.stroke();
  LAN.forEach((l, i) => { const sw = Math.sin(E.time() * 1.5 + i) * .06, im = l.lit ? lantImg(l.col) : off; c.save(); c.translate(l.x, l.y); c.rotate(sw);
    if (im && im.width) { const h = 70, w = h * im.width / im.height;
      if (l.lit) { const g = c.createRadialGradient(0, h * .55, 4, 0, h * .55, 70); g.addColorStop(0, 'rgba(255,230,160,.55)'); g.addColorStop(1, 'rgba(255,230,160,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, h * .55, 70, 0, 7); c.fill(); }
      c.drawImage(im, -w / 2, -4, w, h); }
    else { c.fillStyle = l.lit ? l.col : '#efe4cc'; c.beginPath(); c.ellipse(0, 30, 14, 20, 0, 0, 7); c.fill(); }
    c.restore(); });
  c.restore();
}

/* ---------- WATER BUS transition: Jaechi's pictures (stop, San Michele on the way, Murano lighthouse) ---------- */
const BOAT = {
  murano: { seq: ['stop', 'sea', 'mur'], to: 'murano', label: '→ MURANO', say: ['All aboard the water bus! Murano is a small island nearby.', '수상버스에 타자! 무라노는 가까운 작은 섬이야.'] },
  venice: { seq: ['mur', 'sea', 'stop'], to: 'map', label: '→ VENEZIA', say: ['Back to Venice we go!', '베네치아로 돌아가자!'] },
  burano: { seq: ['mur', 'bur'], to: 'burano', label: '→ BURANO', say: ['Next stop, Burano! The island of colorful houses.', '다음은 부라노! 알록달록한 집들의 섬이야.'] },
  burano0: { seq: ['stop', 'sea', 'bur'], to: 'burano', label: '→ BURANO', say: ['All aboard! Burano is farther out in the lagoon.', '수상버스에 타자! 부라노는 석호 저 멀리 있어.'] },
  venice2: { seq: ['sea', 'stop'], to: 'map', label: '→ VENEZIA', say: ['Bye, Burano! Back to Venice.', '안녕, 부라노! 베네치아로 돌아가자.'] }
};
const PHASE = 2.1;
function drawStrip(c, im, k) {           // wide picture across the middle, soft copy behind it
  if (!im || !im.width) return; const W = E.W, H = E.H, h = W * im.height / im.width, sc = 1.06, x = -W * (sc - 1) * k, y = (H - h * sc) / 2;
  let bl = STRIP.get(im); if (!bl) { bl = document.createElement('canvas'); bl.width = 420; bl.height = 236; const x2 = bl.getContext('2d');
    if ('filter' in x2) x2.filter = 'blur(5px)'; x2.drawImage(im, -15, -15, 450, 266); STRIP.set(im, bl); }
  c.drawImage(bl, -60, -60, W + 120, H + 120);
  c.fillStyle = 'rgba(20,40,60,.35)'; c.fillRect(0, 0, W, H);
  c.drawImage(im, x, y, W * sc, h * sc);
  c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 3; c.strokeRect(x, y, W * sc, h * sc);
}
function drawPhase(c, key, k) {
  const W = E.W, H = E.H;
  if (key === 'stop') { const im = E.IMG[P('vap_stop.webp')], z = 1 + .05 * k; if (im) c.drawImage(im, W / 2 - W * z / 2, H / 2 - H * z / 2, W * z, H * z); }
  else if (key === 'bur') { const im = E.IMG[P('burano_bg.webp')], z = 1.08 - .08 * k; if (im) c.drawImage(im, W / 2 - W * z / 2, H / 2 - H * z / 2, W * z, H * z); }
  else drawStrip(c, E.IMG[P(key === 'sea' ? 'vap_sea.webp' : 'vap_mur.webp')], k);
}
E.addScene('boat', {
  bg: null, menu: [],
  enter(to) { this.b = BOAT[to] || BOAT.murano; this.t = 0; this.done = false;
    this.fast = !!E.save.data.seen.boat; this.ph = this.fast ? .7 : PHASE; },        // after the first ride: short version (about 2 s), tap skips at once
  ready() { E.snd.horn(); if (!this.fast) { E.save.data.seen.boat = 1; E.save.store(); E.say(this.b.say[0], this.b.say[1]); } },
  update(dt) { this.t += dt; if (this.t > this.b.seq.length * this.ph && !this.done) { this.done = true; this.finish(); } },
  finish() { E.go(this.b.to, 'fade', 'boat'); },
  tapFirst() { if ((this.fast || this.t > .8) && !this.done) { this.done = true; this.finish(); } return true; },
  drawBack(t) {
    const PHASE = this.ph, c = E.ctx, W = E.W, H = E.H, seq = this.b.seq, i = Math.min(seq.length - 1, Math.floor(this.t / PHASE)), k = (this.t - i * PHASE) / PHASE;
    c.fillStyle = '#2f7f95'; c.fillRect(0, 0, W, H);
    drawPhase(c, seq[i], k);
    if (k > .8 && i < seq.length - 1) { c.save(); c.globalAlpha = (k - .8) / .2; drawPhase(c, seq[i + 1], 0); c.restore(); }   // crossfade
    E.spr(P('pip_rail.webp'), 300, H + 24 + Math.sin(t * 2.4) * 6, .9, { shadow: false });
    c.save(); c.font = 'bold 46px Georgia, serif'; c.fillStyle = '#fff'; c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 10; c.textAlign = 'center';
    c.fillText(this.b.label, W / 2, 120); c.restore();
  }
});

/* ---------- MURANO ---------- */
const GSHOP = { x: 27, y: 300, w: 320, h: 380 };
const waterMur = (x, y) => y > 600 && x > 935 + (y - 607) * 2.35;
scene('murano', { title: ['Murano', '무라노'],
  bg: P('murano_bg.webp'),
  menu: [
    { icon: '🔥', en: 'Glass workshop', ko: '유리 공방', hot: glassLeft, go: () => E.go('workshop') },
    { icon: '⛴', en: 'Water bus to Burano', ko: '수상버스 타고 부라노', go: () => E.go('boat', 'fade', 'burano') },
    { icon: '⛴', en: 'Water bus to Venice', ko: '수상버스 타고 베네치아', go: () => E.go('boat', 'fade', 'venice') }
  ],
  enter() { WATERR.murano = [930, 600, 1672, 941]; WATERF.murano = waterMur; E.actor(glints(22, [930, 600, 1672, 941], waterMur)); this.pip = E.actor(humanPip(660, 905)); this.pip.intro = INTRO.murano; hideStuff('murano');
    this.pip.lines = [["Murano glass comes in every color you can think of!", "무라노 유리는 생각나는 색이 다 있어!"], ["Glassmakers blow air into hot glass to shape it.", "유리 장인은 뜨거운 유리에 바람을 불어 넣어 모양을 만들어."]];
    E.actor(hotspot(GSHOP, () => E.go('workshop'), glassLeft));
    E.actor({ y: 900, draw() { const g = lastGlass(rec()); if (!g) return; drawGlassRec(E.ctx, 790, 905 + Math.sin(E.time() * 2) * 4, g, .55, 170); } }); },
  ready(arg) {
    const first = !E.save.data.seen.murano; E.save.data.seen.murano = 1; E.save.store();
    if (first) E.talk(INTRO.murano.concat(hintLine('murano')));
    else E.talk([["Murano again! Shall we visit the glass workshop?", "또 무라노야! 유리 공방에 가 볼까?"]]);
  }
});
/* v18 (11/10, 또치님): each mini game is free the first time, then costs 2 stars. Gondola delivery is always free (story).
   Stars come back if the child stops the game with the X button. r.plays is saved in this browser only. */
const PLAY_COST = 2;
function playGate(id, launch) {
  const r = rec(); if (!r.plays) r.plays = {};
  if (!r.plays[id] || window.PIP_DEMO) { launch(() => { rec().plays[id] = 1; E.save.store(); }, () => {}); return; }
  if ((r.stars | 0) < PLAY_COST) {
    E.talk([["We need two stars to play again!", "다시 하려면 별 두 개가 필요해!"], ["Let's ride a gondola and catch more stars!", "곤돌라를 타고 별을 더 모아 보자!"]]); return; }
  r.stars -= PLAY_COST; E.save.store(); E.float('-2 ★', 836, 300, '#f0a020');
  E.talk([["Two stars to play again. Here we go!", "별 두 개로 한 번 더! 시작하자!"]], () => launch(() => {}, () => {
    const q = rec(); q.stars = Math.min(1023, (q.stars | 0) + PLAY_COST); E.save.store(); E.float('+2 ★', 836, 300, '#f0a020'); }));
}
function makeGlass() { playGate('glass', (fin, can) => {
  E.playBox('glass', { have: rec().glasses.slice() }, res => { const sc = E.scenes.workshop; fin();
    if (res.stars && !(res.glass && res.glass.p !== undefined)) { const r = rec(), n = res.stars | 0; r.stars = Math.min(1023, (r.stars | 0) + n); E.save.store(); E.snd.yay(); E.float(`+${n} ★`, 836, 300, '#f0a020');
      E.talk([["So close! The fairy won this race.", "아깝다! 이번엔 요정이 이겼어."], [`We still got ${NUMW[n] || n} Venice stars!`, `그래도 베네치아 별 ${n}개를 받았어!`]]); }
    if (res.glass && res.glass.p !== undefined) { const r = rec(), had = r.glasses.includes(res.glass.p); if (!had) r.glasses.push(res.glass.p); addFresh(2); E.save.store();
      sc.pip.react('happy'); E.snd.yay(); E.burst(sc.pip.x, sc.pip.y - 150, 24); const n = r.glasses.length;
      E.talk(had ? [["We won again! We already have this one in our cabinet.", "또 이겼어! 이 작품은 이미 장식장에 있어."]]
        : n === 1 ? [["We won the race! This glass treasure is going in our souvenir cabinet.", "경주에서 이겼어! 이 유리 작품은 기념품 장식장에 올려 두자."]]
        : n >= GLASS_ART.length ? [["Wow! All twelve glass treasures! Our very own art show!", "우와! 유리 작품 열두 점을 모두 모았어! 우리만의 전시회야!"]]
        : [["Another beautiful piece! Let's put it in our cabinet!", "또 멋진 작품을 얻었어! 비밀의 방 장식장에 같이 놓자!"], [`That makes ${n} glass treasures.`, `이제 유리 작품이 ${n}점이야.`]]); }
    E.refreshMenu(); }, () => { can(); E.refreshMenu(); }); });
}
/* ---------- place introductions (Pip repeats them when tapped) ---------- */
const INTRO = {
  map: [["This is a map of Venice! Tap a place and we'll go there.", "베네치아 지도야! 가고 싶은 곳을 누르면 거기로 가."],
    ["We came to sightsee and to gather magic ingredients.", "우리는 구경도 하고 마법 재료도 모으러 왔어."],
    ["Our secret room stays invisible thanks to magic. Venice stars and magic fog drops keep that magic going.", "비밀의 방은 투명 마법 덕분에 아무에게도 안 보여. 베네치아의 별과 마법 안개방울이 그 마법을 계속 지켜 줘."],
    ["Fog drops are hiding in every place, and little treasures too. Tap around!", "안개방울은 곳곳에 숨어 있어. 작은 보물도 숨어 있지. 여기저기 눌러 봐!"],
    ["Ride a gondola to catch Venice stars. Tap me anytime to hear this again!", "곤돌라를 타면 베네치아의 별을 모을 수 있어. 다시 듣고 싶으면 언제든 나를 눌러!"]],
  sanmarco: [["This is St. Mark's Square, the heart of Venice!", "여기는 베네치아의 한가운데, 산마르코 광장이야!"],
    ["The big church with round domes is St. Mark's Basilica. The tall brick tower is the bell tower.", "둥근 지붕의 큰 성당은 산마르코 대성당이고, 높은 벽돌 탑은 종탑이야."]],
  orseolo: [["Gondolas everywhere! This little harbor is right behind St. Mark's Square.", "곤돌라가 잔뜩! 이 작은 정박지는 산마르코 광장 바로 뒤에 있어."],
    ["Ooh, a mask shop! Let's take a peek.", "오, 가면 가게다! 살짝 들여다보자."]],
  rio: [["This is the festival canal. Every three Venice stars we catch lights a lantern here!", "여기는 축제 운하야. 베네치아의 별 세 개마다 여기 등불이 하나씩 켜져!"]],
  murano: [["Welcome to Murano!", "무라노에 온 걸 환영해!"],
    ["Way back in 1291, Venice moved its glass furnaces out here to keep fires away from the city.", "아주 옛날 1291년에, 베네치아는 불이 날까 봐 뜨거운 유리 가마들을 여기 무라노로 옮기게 했대."],
    ["Want to see how it's made? Let's peek into the glass workshop!", "어떻게 만드는지 볼래? 유리 공방에 들어가 보자!"]],
  workshop: [["This is a real glass workshop. Glassmakers on Murano have worked like this for centuries.", "여기는 진짜 유리 공방이야. 무라노 유리 장인들은 수백 년 동안 이렇게 일해 왔어."],
    ["Tap the glass master to see what he does!", "유리 장인을 눌러서 뭘 하는지 봐!"]]
};

/* ---------- MAGIC FOG DROPS + TREASURES hidden in every place (browser save only, not in the passport code) ----------
   fog: [x, y(bottom), scale, picture 1..6]   tr: [treasure key, x, y(bottom), scale, tilt] */
const HIDE = {
  sanmarco: { fog: [[380, 640, .4, 1], [1440, 560, .38, 3]], tr: ['feather', 1250, 880, .42, -.5] },
  orseolo: { fog: [[1096, 398, .3, 2], [662, 342, .28, 5]], tr: ['postcard', 450, 752, .36, -.15] },
  rio: { fog: [[762, 592, .36, 4], [1200, 402, .28, 6]], tr: ['key', 190, 690, .34, .3] },
  murano: { fog: [[590, 520, .28, 1], [780, 322, .28, 5]], tr: ['marble', 960, 646, .28, 0] },
  rialto: { fog: [[912, 712, .36, 3], [150, 690, .32, 2]], tr: ['shell', 690, 805, .32, 0] },
  cafe: { fog: [[400, 500, .3, 6], [790, 468, .28, 4]], tr: ['lace', 360, 692, .3, 0] },
  burano: { fog: [[120, 262, .26, 5], [1380, 735, .3, 1]], tr: ['button', 840, 528, .28, 0] },
  burano2: { fog: [[420, 762, .32, 2], [400, 545, .28, 3]], tr: ['bell', 760, 622, .32, 0] },
  workshop: { fog: [[1500, 302, .28, 6], [1190, 296, .26, 4]] },
  market: { fog: [[980, 560, .28, 2], [1290, 650, .3, 5]] },
  calle: { fog: [[700, 880, .36, 3], [1250, 700, .3, 6]] },
  bookshop: { fog: [[820, 880, .32, 1], [130, 460, .28, 4]] },
  campo: { fog: [[980, 620, .3, 5], [300, 820, .36, 2]] }
};
/* v08c: extra hiding spots [x, y(bottom), scale]. Each visit the fog drops and the treasure pick different spots from (their own spots + these). */
const SPOTS = {
  sanmarco: [[170, 560, .34], [1560, 640, .36], [900, 540, .3]],
  orseolo: [[380, 560, .3], [1350, 450, .28], [760, 790, .34]],
  rio: [[450, 640, .36], [1300, 760, .38], [290, 450, .3]],
  murano: [[1300, 470, .24], [440, 860, .36], [1520, 520, .26]],
  rialto: [[560, 560, .3], [1400, 450, .26], [420, 880, .36]],
  cafe: [[1120, 560, .3], [600, 820, .36], [1000, 480, .26]],
  burano: [[560, 640, .3], [300, 660, .32], [1250, 560, .26]],
  burano2: [[1150, 700, .3], [880, 470, .24], [1000, 850, .34]],
  workshop: [[700, 400, .24], [160, 560, .3], [1300, 560, .3]],
  market: [[600, 560, .28], [1100, 880, .38], [860, 470, .24]],
  calle: [[800, 700, .28], [1000, 600, .22], [220, 830, .34]],
  bookshop: [[560, 540, .24], [950, 760, .3], [1200, 880, .34]],
  campo: [[520, 600, .28], [1200, 560, .26], [1150, 860, .36]]
};
/* v08c: "surprise magic" spots: things in the picture you can tap (flower pots, laundry, lamps, signs...). 3 to 5 are awake each visit. */
const MAGIC = {
  sanmarco: [[60, 240], [90, 640], [230, 420], [1390, 540], [1240, 110]],
  orseolo: [[230, 70], [590, 300], [1600, 270], [880, 650], [1030, 250]],
  rio: [[100, 600], [580, 350], [1560, 230], [1350, 280], [1000, 380]],
  rialto: [[150, 160], [70, 630], [260, 700], [850, 310], [1560, 290]],
  cafe: [[100, 300], [230, 330], [720, 470], [880, 180], [370, 640]],
  murano: [[100, 660], [580, 580], [560, 180], [800, 260], [1630, 330]],
  burano: [[140, 220], [130, 580], [1080, 180], [1460, 340], [1360, 740]],
  burano2: [[460, 150], [660, 290], [400, 520], [1540, 400], [1560, 670], [330, 720]],
  workshop: [[1520, 100], [1570, 260], [1520, 380], [860, 150], [430, 250]],
  market: [[300, 330], [230, 690], [520, 720], [1150, 260], [740, 370], [1480, 560]],
  calle: [[1100, 100], [560, 560], [1490, 480], [700, 180], [940, 570], [110, 650]],
  bookshop: [[1230, 330], [1560, 500], [720, 90], [200, 640], [1250, 580], [1470, 170]],
  campo: [[190, 170], [1180, 280], [90, 440], [840, 560], [1620, 620], [1430, 730]]
};
const TREASURE = [['marble', 'a swirly glass marble', '소용돌이 유리구슬', 'murano'], ['lace', 'a piece of Burano lace', '부라노 레이스 조각', 'cafe'],
  ['feather', 'a soft pigeon feather', '보드라운 비둘기 깃털', 'sanmarco'], ['key', 'an old brass key', '오래된 놋쇠 열쇠', 'rio'],
  ['postcard', 'a tiny Venice postcard', '작은 베네치아 엽서', 'orseolo'], ['button', 'a gondola button', '곤돌라 단추', 'burano'],
  ['shell', 'a lagoon seashell', '석호 조개껍데기', 'rialto'], ['bell', 'a little gold bell', '작은 금방울', 'burano2']];
const TR = k => TREASURE.find(t => t[0] === k);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const FOG_ALL = () => Object.values(HIDE).reduce((a, h) => a + h.fog.length, 0);
const fogLeft = id => (HIDE[id] ? HIDE[id].fog.filter((f, i) => !fogGone(id + i)).length : 0);   // v19: what can be found now (used drops hide again)
const hintLine = id => fogLeft(id) ? [["Psst... something is shimmering around here.", "쉿, 이 근처에서 뭔가 반짝이고 있어."]] : [];
let hideT = 0;
function hideStuff(id) {
  { const r = rec(); if (!r.been) r.been = []; if (!r.been.includes(id)) { r.been.push(id); E.save.store(); } }   // v17: places visited (for the Venice celebration)
  const h = HIDE[id]; if (!h) return; hideT = 0;
  E.actor({ z: -9, update(dt) { hideT += dt; } });
  const spots = shuffle(h.fog.map(f => [f[0], f[1], f[2]]).concat(h.tr ? [[h.tr[1], h.tr[2], h.tr[3]]] : []).concat(SPOTS[id] || []));
  { const need = h.fog.length + (h.tr ? 1 : 0), safe = spots.filter(q => !(q[0] > 1120 && q[1] > 620)); if (safe.length >= need) spots.splice(0, spots.length, ...safe); }   // v17: not under the menu buttons
  h.fog.forEach(([x, y, s, n], i) => { const q = spots.shift(); E.actor(fogDrop(id + i, q[0], q[1], q[2], n)); });
  if (h.tr) { const q = spots.shift(); E.actor(treasure(h.tr[0], q[0], q[1], h.tr[3] * Math.min(1.2, Math.max(.8, q[2] / .32)), h.tr[4])); }
  if (MAGIC[id]) E.actor(magicSpots(id));
  if (TRICKS[id]) pranks(id).forEach(a => E.actor(a));   // v15: one fairy prank per scene
  if (AMB[id]) ambient(id).forEach(a => E.actor(a));   // v17: the background never stands still
  toys(id).forEach(a => E.actor(a));   // v19: little things that move when tapped
  if (BFLY[id]) goldBf(id).forEach(a => E.actor(a));   /* v20c: the golden butterfly and the hidden nooks */
}
/* ---------- SURPRISE MAGIC (v08c) ----------
   Tap a thing in the picture: a little gift pops out (notes, hearts, bubbles, a balloon, a butterfly...).
   Sometimes a real Venice star floats up slowly: catch it for +1 star (added to the gondola stars). Never a "miss". */
function magicSpots(id) {
  const all = shuffle(MAGIC[id]), n = Math.min(all.length, 3 + Math.floor(Math.random() * 3)), spots = all.slice(0, n).map(([x, y]) => ({ x, y }));
  let gifts = [], starsHere = 0, last = null, dust = [];
  const COL = ['#ff6b8a', '#ffd23f', '#7cc8f2', '#9be27a', '#c79bff', '#ffffff', '#ffb36b'];
  /* v09: the mischievous star fairy. She peeks out of an awake spot every 5 to 8 seconds, stays 1.5 to 2 s, giggles and hides.
     Tap her while she is out: a prank gift (a bunch of balloons, butterflies...) or, now and then, a real Venice star. */
  const F = { st: 'wait', t: 0, wait: 2.5 + Math.random() * 2, hold: 0, sp: null, side: 0, img: 'peek', box: null, talked: false };
  const SC = .25; E._fairy = F;   // _fairy: for tests only
  function giggle() { [1180, 1320, 1100, 1260, 1040].forEach((f, i) => E.tone(f, i * .07, .06, 'triangle', .05, f * 1.15)); }
  function nextSpot() {
    const free = spots.filter(q => q !== last); F.sp = free[Math.floor(Math.random() * free.length)] || spots[0]; last = F.sp;
    F.side = Math.random() < .35 ? (F.sp.x < 836 ? 1 : -1) : 0;            // 1: slides out to the right from an edge, -1: to the left
  }
  function startPop() { F.st = 'pre'; F.t = 0; nextSpot(); F.img = F.side ? 'side' : 'peek'; F.hold = 1.5 + Math.random() * .5;
    if (!rec().fairyMet && !F.talked && $bubble().style.display !== 'block') { F.talked = true; F.hold = 7.5; F.explain = true; } }
  const $bubble = () => document.getElementById('bubble');
  function prog() { return F.st === 'up' ? Math.min(1, F.t / .3) : F.st === 'out' || F.st === 'caught' ? 1 : F.st === 'down' ? Math.max(0, 1 - F.t / .25) : 0; }
  function fairyAt() {                                                        // where her face is (for gifts)
    const sp = F.sp; if (F.side) return { x: sp.x + F.side * 60, y: sp.y - 10 };
    return { x: sp.x, y: Math.max(130, sp.y + 20) - 55 };
  }
  function trick(x, y) {
    const r = Math.random();
    if (starsHere < 2 && r < .18) { starsHere++; gifts.push({ k: 'star', x, y, t: 0, vx: R(-8, 8) }); E.snd.magic(); E.burst(x, y, 10, '#ffe27a'); return 'star'; }
    if (r < .62) {                                                            // prank parts always come in a bunch so it reads as "a trick"
      const g = ['bal', 'bf', 'gull', 'boat', 'feather'][Math.floor(Math.random() * 5)], dir = x > 836 ? -1 : 1;
      const list = g === 'bal' ? shuffle(['bal_r', 'bal_y', 'bal_b']).slice(0, 2 + (Math.random() < .5)) : g === 'bf' ? shuffle(['bf_o', 'bf_b', 'bf_y']).slice(0, 2 + (Math.random() < .5))
        : g === 'gull' ? ['gull', 'gull'] : g === 'boat' ? ['boat', 'boat'] : ['feather', 'feather', 'feather'];
      list.forEach((p, i) => gifts.push({ k: 'part', p, x: x + (i - (list.length - 1) / 2) * 70 + R(-12, 12), y: y + R(-20, 20), t: -i * .18, life: p === 'gull' ? 3.2 : 4.2, dir, ph: R(0, 6) }));
      E.snd.pop(); E.burst(x, y, 10, '#ffffff'); return 'trick';
    }
    const kinds = ['note', 'heart', 'spark', 'bit', 'bubble', 'confetti', 'petal', 'light'], k = kinds[Math.floor(Math.random() * kinds.length)];
    for (let i = 0; i < 14; i++) { const a = R(-Math.PI * .95, -Math.PI * .05), v = R(90, 240);
      gifts.push({ k, x, y, t: 0, life: R(1.4, 2.4), vx: Math.cos(a) * v, vy: Math.sin(a) * v, c: COL[Math.floor(Math.random() * COL.length)], ph: R(0, 6), sz: R(.8, 1.3) }); }
    if (k === 'note') E.tone(784, 0, .2, 'sine', .07), E.tone(988, .12, .2, 'sine', .07), E.tone(1175, .24, .3, 'sine', .07); else E.snd.sparkle();
    return 'trick';
  }
  E._itGift = (x, y, star) => { if (star) { gifts.push({ k: 'star', x, y, t: 0, vx: R(-8, 8), bf: 1 }); E.snd.magic(); E.burst(x, y, 10, '#ffe27a'); return 'star'; }
    const keep = starsHere; starsHere = 2; const res = trick(x, y); starsHere = keep; return res; };   /* v20c: gifts for the golden butterfly's nooks */
  function drawFairy(c, t) {
    const p = prog(); if (p <= 0 || !F.sp) { F.box = null; return; }
    const im = E.IMG[P(`fairy_${F.img}.webp`)]; if (!im || !im.width) return;
    const e = 1 - Math.pow(1 - p, 3), w = im.width * SC, h = im.height * SC, sp = F.sp, bob = F.st === 'out' ? Math.sin(t * 5) * 2 : 0;
    c.save();
    if (!F.side) { const ly = Math.max(130, sp.y + 20), by = ly + (1 - e) * h + bob;
      c.beginPath(); c.rect(sp.x - w, ly - h - 40, w * 2, h + 40); c.clip(); c.drawImage(im, sp.x - w / 2, by - h, w, h);
      F.box = { x: sp.x - w * .42, y: ly - h * e, w: w * .84, h: h * e }; }
    else { const ex = sp.x, cy = sp.y, off = (1 - e) * w;
      c.beginPath(); if (F.side > 0) c.rect(ex, cy - h, w + 40, h * 2); else c.rect(ex - w - 40, cy - h, w + 40, h * 2); c.clip();
      c.translate(ex - F.side * off, cy + bob); c.scale(F.side, 1); c.drawImage(im, 0, -h / 2, w, h);
      F.box = F.side > 0 ? { x: ex, y: cy - h / 2, w: w * e, h } : { x: ex - w * e, y: cy - h / 2, w: w * e, h }; }
    c.restore();
  }
  function drawGift(c, g, t) {
    if (g.t < 0) return;
    const a = g.life ? Math.max(0, 1 - g.t / g.life) : 1;
    if (g.k === 'part') { const im = E.IMG[P(`magic/${g.p}.webp`)]; if (!im || !im.width) return; let x = g.x, y = g.y, sc = .45, sx = 1, rot = 0, al = Math.min(1, (g.life - g.t) / .8);
      if (g.p.startsWith('bal')) { y -= g.t * 120; x += Math.sin(g.t * 2 + g.ph) * 16; sc = .42; }
      else if (g.p.startsWith('bf')) { x += g.dir * g.t * 90 + Math.sin(g.t * 3 + g.ph) * 30; y -= g.t * 70 + Math.sin(g.t * 5 + g.ph) * 20; sc = .3; sx = .35 + .65 * Math.abs(Math.cos(g.t * 14 + g.ph)); }
      else if (g.p === 'gull') { x += g.dir * g.t * 420; y -= g.t * 90 + Math.sin(g.t * 4 + g.ph) * 14; sc = .42; if (g.dir < 0) sx = -1; }
      else if (g.p === 'boat') { y -= g.t * 60; x += Math.sin(g.t * 1.6 + g.ph) * 24; rot = Math.sin(g.t * 2.2 + g.ph) * .18; sc = .4; }
      else { y += g.t * 70 - 40; x += Math.sin(g.t * 2.4 + g.ph) * 46; rot = Math.sin(g.t * 2.4 + g.ph) * .6; sc = .4; }
      c.save(); c.globalAlpha = al; c.translate(x, y); c.rotate(rot); c.scale(sx * sc, sc); c.drawImage(im, -im.width / 2, -im.height / 2); c.restore(); return; }
    if (g.k === 'star') { const y = g.y - g.t * 34, x = g.x + Math.sin(g.t * 1.5) * 18 + g.vx * g.t, r = 26 + Math.sin(g.t * 6) * 3, al = Math.min(1, (7 - g.t) / 1);
      g.cx = x; g.cy = y; c.save(); c.globalAlpha = al; const gr = c.createRadialGradient(x, y, 4, x, y, 70); gr.addColorStop(0, 'rgba(255,240,170,.8)'); gr.addColorStop(1, 'rgba(255,240,170,0)');
      c.fillStyle = gr; c.beginPath(); c.arc(x, y, 70, 0, 7); c.fill(); c.restore(); E.star(x, y, r * Math.min(1, al + .2)); return; }
    const x = g.x + g.vx * g.t, y = g.y + g.vy * g.t + 90 * g.t * g.t * (g.k === 'bubble' || g.k === 'light' ? -.3 : .5); c.save(); c.globalAlpha = a; c.fillStyle = g.c; c.strokeStyle = g.c; const s = g.sz;
    if (g.k === 'note') { c.font = `bold ${30 * s}px serif`; c.fillText(g.ph > 3 ? '♪' : '♫', x, y); }
    else if (g.k === 'heart') { c.beginPath(); c.moveTo(x, y + 8 * s); c.bezierCurveTo(x - 16 * s, y - 4 * s, x - 8 * s, y - 16 * s, x, y - 7 * s); c.bezierCurveTo(x + 8 * s, y - 16 * s, x + 16 * s, y - 4 * s, x, y + 8 * s); c.fill(); }
    else if (g.k === 'spark' || g.k === 'bit') { c.restore(); E.star(x, y, (g.k === 'bit' ? 9 : 13) * s * a, g.k === 'bit' ? '#ffe27a' : g.c); return; }
    else if (g.k === 'bubble') { c.lineWidth = 2; c.strokeStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.arc(x, y, 12 * s, 0, 7); c.stroke(); c.fillStyle = 'rgba(190,230,255,.25)'; c.fill(); }
    else if (g.k === 'confetti') { c.translate(x, y); c.rotate(g.t * 6 + g.ph); c.fillRect(-6 * s, -3 * s, 12 * s, 6 * s); }
    else if (g.k === 'petal') { c.fillStyle = ['#f7a8c8', '#ffd1e0', '#ffffff'][Math.floor(g.ph) % 3]; c.beginPath(); c.ellipse(x, y, 9 * s, 5 * s, g.t * 3 + g.ph, 0, 7); c.fill(); }
    else { const gr = c.createRadialGradient(x, y, 1, x, y, 14 * s); gr.addColorStop(0, 'rgba(255,255,230,1)'); gr.addColorStop(1, 'rgba(255,255,200,0)'); c.fillStyle = gr; c.beginPath(); c.arc(x, y, 14 * s, 0, 7); c.fill(); }
    c.restore();
  }
  // tapping empty places only sprinkles a little glitter (it never "misses" loudly)
  E.actor({ z: -1e4, hit: () => true, tap(x, y) { for (let i = 0; i < 9; i++) dust.push({ x, y, t: 0, vx: R(-70, 70), vy: R(-110, -20), r: R(4, 8) });
    E.tone(2093 + Math.random() * 400, 0, .12, 'sine', .025); } });
  return { z: 3000, noPhoto: true,   // v19: the fairy stays out of 'just the view' photos
    update(dt) { gifts.forEach(g => g.t += dt); gifts = gifts.filter(g => g.k === 'star' ? g.t < 7 && !g.got : g.t < g.life);
      dust.forEach(d => d.t += dt); dust = dust.filter(d => d.t < .8);
      F.t += dt;
      if (F.st === 'wait' && F.t > F.wait && peekOn(id)) startPop();   // v15: the peeking fairy only when this scene's prank is 'peek'
      else if (F.st === 'pre' && F.t > .6) { F.st = 'up'; F.t = 0; E.tone(660, 0, .12, 'sine', .05, 990); }
      else if (F.st === 'up' && F.t > .3) { F.st = 'out'; F.t = 0;
        if (F.explain) { F.explain = false; rec().fairyMet = 1; E.save.store(); sayPip('wow'); E.talk([["Look! A star fairy is peeking out. She's a little prankster!", "저기 봐! 별 요정이 빼꼼 나왔어. 장난꾸러기 요정이야!"],
          ["Tap her while she's out. She tosses tricks, and sometimes a real Venice star!", "나와 있을 때 눌러 봐. 장난을 치지만, 가끔은 진짜 베네치아의 별도 줘!"]]); } }
      else if (F.st === 'out') { if (!F.side && F.img === 'peek' && F.t > F.hold - .5) F.img = 'wink'; if (F.t > F.hold) { F.st = 'down'; F.t = 0; giggle(); } }
      else if (F.st === 'caught' && F.t > .55) { F.st = 'down'; F.t = 0; giggle(); }
      else if (F.st === 'down' && F.t > .25) { F.st = 'wait'; F.t = 0; F.wait = 5 + Math.random() * 3; } },
    draw(t) { const c = E.ctx;
      if (F.st === 'pre' && F.sp) { const k = F.t / .6, q = fairyAt(); E.star(q.x + 30, q.y - 30, 10 * Math.sin(k * Math.PI), 'rgba(255,255,255,.95)'); }
      drawFairy(c, t); gifts.forEach(g => drawGift(c, g, t));
      dust.forEach(d => { const a = 1 - d.t / .8; E.star(d.x + d.vx * d.t, d.y + d.vy * d.t + 60 * d.t * d.t, d.r * a, 'rgba(255,248,210,.95)'); }); },
    hit(x, y) { return gifts.some(g => g.k === 'star' && g.cx !== undefined && Math.hypot(g.cx - x, g.cy - y) < 70) || ((F.st === 'up' || F.st === 'out') && E.hitBox(F.box, x, y, 30)); },
    tap(x, y) {
      const st = gifts.find(g => g.k === 'star' && g.cx !== undefined && Math.hypot(g.cx - x, g.cy - y) < 70);
      if (st) { st.got = true; const r = rec(); r.stars = Math.min(1023, (r.stars | 0) + 1); E.save.store(); E.sfx.or('star', E.snd.yay); E.burst(st.cx, st.cy, 24, '#ffe27a'); sayPip('wow');
        E.toast(`A Venice star! ★ ${r.stars} · 베네치아의 별을 잡았어! ★ ${r.stars}`);
        if (st.bf && !r.bfStar) { r.bfStar = 1; E.save.store(); E.say("A Venice star! What a lovely surprise!", "베네치아의 별이야! 멋진 깜짝 선물이네!"); } return; }
      if (F.st !== 'up' && F.st !== 'out') return;
      F.st = 'caught'; F.t = 0; if (!F.side) F.img = 'wow'; E.tone(1500, 0, .1, 'sine', .07, 2200);
      const q = fairyAt(), res = trick(q.x, q.y - 20);
      if (res === 'trick' && !magicSpots.said) { magicSpots.said = true; sayPip('happy');
        E.say("Just a fairy trick! Real stars are rare. Keep trying!", "히히, 요정의 장난이야! 진짜 별은 가끔만 나와. 또 해 보자!"); } } };
}
/* v08b: filters and shadow blur are very slow when drawn every frame (11/7: scenes dropped to ~10 fps).
   Make the glowing copy ONCE in a hidden canvas and reuse it. */
const LIT = {}, STRIP = new WeakMap();
function litCopy(im, key, filter, glow, blur) {
  if (LIT[key]) return LIT[key]; if (!im || !im.width) return null;
  const pad = blur * 2, cv = document.createElement('canvas'); cv.width = im.width + pad * 2; cv.height = im.height + pad * 2; const x = cv.getContext('2d');
  if (filter && 'filter' in x) x.filter = filter; x.shadowColor = glow; x.shadowBlur = blur; x.drawImage(im, pad, pad);
  cv.pad = pad; return (LIT[key] = cv);
}
function sayPip(react) { const sc = E.scenes[E.sceneId()]; if (sc && sc.pip) sc.pip.react(react); }
function fogDrop(key, x, y, s0, n) {
  let s = s0;
  return { x, y, z: -1, box: null, ph: R(0, 6),
    draw(t) { if (fogGone(key) || (E.mistOn && E.mistOn())) { this.box = null; return; }
      const c = E.ctx, im = E.IMG[P(`fog${n}.webp`)]; if (!im || !im.width) return;
      s = s0 * 1.2; const w = im.width * s, h = im.height * s, cy = y - h * .55;     // a bit bigger, brighter and outlined with light so it reads on busy backgrounds
      c.save(); const g = c.createRadialGradient(x, cy, 4, x, cy, w * 1.25); g.addColorStop(0, `rgba(240,250,255,${.55 + .2 * Math.sin(t * 2 + this.ph)})`); g.addColorStop(1, 'rgba(235,245,255,0)');
      c.fillStyle = g; c.beginPath(); c.arc(x, cy, w * 1.25, 0, 7); c.fill();
      const lc = litCopy(im, 'fog' + n, 'brightness(1.18) saturate(1.5) contrast(1.15)', 'rgba(255,255,255,.95)', 16);
      this.box = lc ? E.spr(lc, x, y + lc.pad * s + Math.sin(t * 1.6 + this.ph) * 2, s, { shadow: false }) : null; c.restore();
      const k = (t * .45 + this.ph) % 3; if (k < .5) E.star(x + w * .3, y - h * .8, 10 * Math.sin(k * Math.PI * 2), 'rgba(255,255,255,.95)');
      if (hideT > 10) E.glow(x, cy, w * .9, h * .7, .55); },
    hit(px, py) { return this.box && E.hitBox(this.box, px, py, 22); },
    tap() { const r = rec(); if (fogGone(key)) return; hideT = 0;
      if (r.fog.includes(key)) { r.fogRe = r.fogRe.filter(q => q !== key); r.fogBonus = (r.fogBonus | 0) + 1; E.save.store();   // v14: a drop we gave away, found again
        E.snd.sparkle(); E.burst(x, y - 40, 22, '#e6f2ff'); sayPip('wow'); E.toast('A fog drop for our magic! · 마법에 쓸 안개방울을 찾았어!');
        E.say('Another fog drop for our nameplate magic!', '명패 마법에 쓸 안개방울을 또 찾았어!'); return; }
      r.fog.push(key); E.save.store();
      E.snd.sparkle(); E.burst(x, y - 40, 22, '#e6f2ff'); sayPip('wow');
      const n = r.fog.length, all = FOG_ALL(); E.toast('Magic fog drop! · 마법 안개방울을 찾았어!');
      if (n === 1) E.talk([["A magic fog drop! It's a magic ingredient.", "마법 안개방울이야! 마법 재료지."],
        ["A little fog keeps our secret room hidden from everyone. Let's find more!", "안개가 조금씩 있어야 비밀의 방이 아무에게도 안 보여. 더 찾아보자!"]]);
      else if (n === all) E.talk([["So many fog drops! When we use them for magic, they hide again. Let's keep looking!", "안개방울을 정말 많이 찾았어! 마법에 쓰면 다시 숨으니까 또 찾아보자!"]]);
      else if (!fogLeft(E.sceneId())) E.say("Got it! That's all the fog here for now.", '찾았다! 지금 여기 안개방울은 다 찾았어.');
      else E.say("Another fog drop! There's more hiding here.", '안개방울 또 찾았다! 여기 더 숨어 있어.'); } };
}
/* v14: fog drops for the nameplate magic. r.fog = the collection record (30, never shrinks).
   Usable = found + bonus (found again, fairy rewards) - used. A used drop hides again in a random found spot. */
function fogNorm(r) { if (!Array.isArray(r.fogRe)) r.fogRe = []; r.fogBonus = r.fogBonus | 0; r.fogUsed = r.fogUsed | 0; return r; }
function fogGone(key) { const r = fogNorm(rec()); return r.fog.includes(key) && !r.fogRe.includes(key); }
function fogAvail() { const r = fogNorm(rec()); return Math.max(0, r.fog.length + r.fogBonus - r.fogUsed); }
E.countries.it.magicPay = {
  stars: () => rec().stars | 0, fog: fogAvail,
  pay(st, fg) { const r = fogNorm(rec()); r.stars = Math.max(0, (r.stars | 0) - st); r.fogUsed += fg;
    for (let i = 0; i < fg; i++) { const pool = r.fog.filter(k => !r.fogRe.includes(k)); if (pool.length) r.fogRe.push(pool[Math.floor(Math.random() * pool.length)]); }
    E.save.store(); } };

/* spot centers per scene (picked from each background, away from Pip, menus and hot spots) */
const TRICKS = {"sanmarco": [[110, 350], [650, 490], [210, 210], [630, 310], [110, 770], [830, 290]], "orseolo": [[350, 110], [890, 470], [1570, 470], [110, 110], [1470, 90], [1330, 170]], "rio": [[870, 350], [810, 190], [150, 290], [1070, 650], [1570, 430], [370, 190]], "murano": [[1170, 550], [1530, 190], [1050, 290], [190, 170], [1430, 350], [1330, 610]], "rialto": [[650, 390], [1250, 350], [410, 210], [970, 350], [410, 390], [270, 130]], "cafe": [[130, 630], [1070, 230], [1250, 430], [770, 750], [1540, 460], [730, 200]], "burano": [[570, 270], [1010, 510], [1570, 90], [170, 450], [350, 270], [1510, 510]], "burano2": [[150, 510], [1310, 410], [770, 230], [530, 250], [1290, 250], [1110, 310]], "workshop": [[550, 230], [450, 370], [970, 310], [1560, 570], [290, 210], [290, 410]], "market": [[370, 630], [210, 570], [430, 470], [1430, 430], [1190, 410], [90, 690]], "calle": [[1270, 370], [810, 230], [170, 350], [960, 370], [570, 190], [510, 450]], "bookshop": [[850, 450], [480, 370], [670, 390], [180, 250], [350, 490], [1440, 150]], "campo": [[370, 570], [90, 570], [390, 190], [1530, 270], [730, 250], [930, 230]]};

/* ---------- v15: THE TRICKY FAIRY'S PRANKS (replaces the v14 "silly changes") ----------
   Every scene (not the map) gets ONE prank per trip, picked at random:
   peek   : the fairy peeks out of things (the v09 surprise-magic fairy, as before)
   thief  : 5 pieces of the picture are already stolen. She flies around with them; tap her ("Ouch!"), she drops one, drag it home.
   turn   : 5 squares are turned. Tap to turn 90 degrees until right.
   color  : 4 gray spots. Rub them to bring the color back.
   bubble : 5 round pieces float in bubbles. Pop, the piece flies home.
   bounce : v18. 5 round pieces bounce on the ground like balls. Tap, the piece flies home. Faster on every replay.
   All fixed: +1 star (first time this trip only). Then the fairy asks "Will you play with me again?" Yes = same prank again, no star.
   New pranks after every trip through the secret room (save.data.trip). Spot centers come from TRICKS (chosen per background). */
const PRANKS = ['peek', 'thief', 'turn', 'color', 'bubble', 'swap', 'dark', 'mist', 'bounce'];   // v17: +3, v18: +bounce
function prankState(id) {
  if (window.PIP_DEMO) return { m: 'peek', done: 0 };   /* v25 demo: the fairy only peeks (her shadow wall is the game) */
  const r = rec(), trip = E.save.data.trip | 0; if (!r.pranks || r.pranks.trip !== trip) r.pranks = { trip };
  if (!r.pranks[id]) {   // v17: dealt like cards, so every kind shows up before any repeats
    if (!r.pranks.bag || !r.pranks.bag.length) { let b = shuffle(PRANKS); if (b[0] === r.pranks.lastM) b.push(b.shift()); r.pranks.bag = b; }
    const m = r.pranks.bag.shift(); r.pranks.lastM = m; r.pranks[id] = { m, done: 0 }; E.save.store(); }
  return r.pranks[id];
}
const peekOn = id => !TRICKS[id] || prankState(id).m === 'peek';
const PR_LINES = {   // Jaechi v15 review (11/9). The piece thief keeps a 2nd line the first time, so the child knows what to do.
  thief: [["The fairy stole some pieces! Catch her and put them back!", "요정이 그림 조각을 훔쳐 갔어! 잡아서 제자리에 돌려놓자!"], ["Tap the fairy to make her drop one!", "요정을 톡 눌러서 조각을 떨어뜨리게 하자!"]],
  turn: [["The pictures got all twisted! Tap to turn them back!", "그림이 빙글빙글 돌아갔네! 눌러서 똑바로 맞춰 보자!"]],
  color: [["The fairy hid the colors! Rub to bring them back!", "요정이 색을 숨겼어! 손가락으로 문질러 되찾아 보자!"]],
  bubble: [["The pieces are trapped in bubbles! Pop them to free them!", "그림 조각이 방울에 갇혔어! 톡톡 터뜨려 구해 주자!"]],
  swap: [["The fairy swapped some squares! Tap two to swap them back!", "요정이 네모 조각 자리를 바꿔 놨어! 두 개를 차례로 눌러 바꿔 보자!"]],   // v17 Claude drafts
  dark: [["The fairy turned off the lights! Find her lanterns!", "요정이 불을 꺼 버렸어! 어둠 속 요정 등불을 찾아 보자!"], ["Move your finger to shine a light!", "손가락을 움직이면 불빛이 따라와!"]],
  mist: [["The fairy fogged up the window! Rub to wipe it clean!", "요정이 입김을 불어 창이 뿌예졌어! 문질러서 닦아 보자!"]],
  bounce: [["The fairy cut out round pieces and threw them on the ground!", "요정이 그림을 동그랗게 오려서 바닥에 던졌어!"], ["They're bouncing like balls! Tap one to send it home!", "공처럼 통통 튀어! 눌러서 제자리로 보내자!"]] };   // v18 Claude drafts
/* the fairy says something new each time you play her prank again (lines 2+ are Claude drafts, Jaechi to check) */
const PR_AGAIN = [["Let's see you do it again!", "히히! 이번에도 잘할 수 있을까?"], ["Again? You really like my tricks!", "또? 내 장난이 정말 좋은가 봐!"], ["Okay, okay! One more! You're great at fixing things!", "알았어, 알았어! 한 번 더! 넌 정말 잘 고치는구나!"]];
const PR_ASK = [["You're good! Wanna play again?", "히히! 정말 잘하는걸! 나랑 한 번 더 놀래?"], ["Wow, you fixed it again! One more?", "우와, 또 다 고쳤네! 한 번 더 할래?"], ["I'm running out of tricks! Wanna try once more?", "이제 장난이 바닥나겠어! 한 번만 더 해 볼래?"]];
const PR_NAME = { thief: 'Piece thief', turn: 'Twisted squares', color: 'Color thief', bubble: 'Bubble trap', swap: 'Swapped squares', dark: 'Lights out', mist: 'Foggy window', bounce: 'Bouncy pieces' };
const FAIRY = { who: 'Tricky fairy · 장난꾸러기 요정' };
const quietNow = () => !E.isBusy() && document.getElementById('bubble').style.display === 'none';
const cvXY = e => { const c = document.getElementById('c'), b = c.getBoundingClientRect(); return [(e.clientX - b.left) * 1672 / b.width, (e.clientY - b.top) * 941 / b.height]; };
const PR = (a, b) => a + Math.random() * (b - a);

function pranks(id) {
  const st = prankState(id); if (st.m === 'peek') return [];
  const sc = E.scenes[id], bg = () => E.IMG[sc.bg];
  let game = null, sparks = [], seenT = 0, askT = -1, replay = false, alive = true, rounds = 0;   // rounds = how many replays this visit
  const C = TRICKS[id].map(([x, y]) => ({ x, y }));
  const spark = (x, y, n = 18, c = '#ffe27a') => { for (let i = 0; i < n; i++) sparks.push({ x, y, vx: PR(-240, 240), vy: PR(-240, 60), life: 1, c }); };
  function cut(x, y, w, h, round) { const c = document.createElement('canvas'); c.width = w; c.height = h; const q = c.getContext('2d');
    if (round) { q.beginPath(); q.arc(w / 2, h / 2, w / 2, 0, 7); q.clip(); } q.drawImage(bg(), x, y, w, h, 0, 0, w, h); return c; }
  function setup() { const b = bg(); if (!b || !b.width) return false; const pts = shuffle(C);
    if (st.m === 'thief') { const S = 92; game = { S, holes: pts.slice(0, 5).map(p => ({ x: p.x - S / 2, y: p.y - S / 2, img: cut(p.x - S / 2, p.y - S / 2, S, S), st: 'stolen' })),
        loose: [], drag: null, f: { x: -100, y: 300, tx: 600, ty: 300, face: 'wink', flee: 0 } }; }
    if (st.m === 'turn') { const S = 120; game = { S, t: pts.slice(0, 5).map(p => ({ x: p.x - S / 2, y: p.y - S / 2, img: cut(p.x - S / 2, p.y - S / 2, S, S), rot: 1 + Math.floor(Math.random() * 3), show: 0, ok: 0, fade: 0 })) };
      game.t.forEach(t => t.show = t.rot); }
    if (st.m === 'color') { const R0 = 105, gray = document.createElement('canvas'); gray.width = 1672; gray.height = 941; const q = gray.getContext('2d'), sp = [];
      pts.forEach(p => { if (sp.length < 4 && sp.every(s => Math.hypot(s.x - p.x, s.y - p.y) > R0 * 1.6)) sp.push({ x: p.x, y: p.y, ok: 0 }); });
      sp.forEach(s => { const c = cut(s.x - R0, s.y - R0, R0 * 2, R0 * 2), z = c.getContext('2d');
        try { const im = z.getImageData(0, 0, R0 * 2, R0 * 2), a = im.data; for (let i = 0; i < a.length; i += 4) { const l = a[i] * .3 + a[i + 1] * .59 + a[i + 2] * .11; a[i] = a[i + 1] = a[i + 2] = l * .9 + 20; } z.putImageData(im, 0, 0); }
        catch (e) { z.globalCompositeOperation = 'saturation'; z.fillStyle = '#888'; z.fillRect(0, 0, R0 * 2, R0 * 2); z.globalCompositeOperation = 'source-over'; }
        z.globalCompositeOperation = 'destination-in'; const m = z.createRadialGradient(R0, R0, R0 * .7, R0, R0, R0); m.addColorStop(0, '#000'); m.addColorStop(1, 'rgba(0,0,0,0)'); z.fillStyle = m; z.fillRect(0, 0, R0 * 2, R0 * 2);
        q.drawImage(c, s.x - R0, s.y - R0); });
      game = { R0, sp, gray, q, chk: 0, last: null, down: false }; }
    if (st.m === 'bubble') { const B = 58; game = { B, b: pts.slice(0, 5).map(p => ({ hx: p.x, hy: p.y, img: cut(p.x - B, p.y - B, B * 2, B * 2, true), x: PR(200, 1300), y: PR(220, 620), vx: PR(-100, 100), vy: PR(-60, 60), ph: PR(0, 6), st: 'float', t: 0 })) }; }
    if (st.m === 'bounce') { const B = 52; game = { B, hitK: 1.5, b: pts.slice(0, 5).map(p => ({ hx: p.x, hy: p.y, img: cut(p.x - B, p.y - B, B * 2, B * 2, true),
      x: PR(250, 1400), y: PR(120, 300), vx: (Math.random() < .5 ? -1 : 1) * PR(140, 260), vy: 0, floor: PR(790, 870), sq: 0, spin: 0, vs: PR(-3, 3), st: 'float', t: 0 })) }; }
    if (st.m === 'swap') { const S = 110, tl = pts.slice(0, 6).map(p => ({ x: p.x - S / 2, y: p.y - S / 2, img: cut(p.x - S / 2, p.y - S / 2, S, S) })), n = tl.length - tl.length % 2;
      const has = tl.map((t, i) => i); for (let i = 0; i + 1 < n; i += 2) { has[i] = i + 1; has[i + 1] = i; }
      game = { S, tl: tl.slice(0, n), has: has.slice(0, n), sel: -1 }; }
    if (st.m === 'dark') { const lv = document.createElement('canvas'); lv.width = 1672; lv.height = 941;
      game = { lv, lx: 836, ly: 560, fade: 0, lan: pts.slice(0, 5).map(p => ({ x: p.x, y: p.y, on: 0 })) }; }
    if (st.m === 'mist') { const m = document.createElement('canvas'); m.width = 1672; m.height = 941; const q = m.getContext('2d');
      q.fillStyle = 'rgba(232,238,244,.93)'; q.fillRect(0, 0, 1672, 941);
      for (let i = 0; i < 70; i++) { const x = PR(0, 1672), y = PR(0, 941), r = PR(60, 200), gr = q.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, i % 2 ? 'rgba(255,255,255,.5)' : 'rgba(200,210,225,.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); q.fillStyle = gr; q.fillRect(x - r, y - r, r * 2, r * 2); }
      game = { m, q, z: [0, 0, 0, 0, 0], down: false, last: null, chk: 0, fade: 0 }; }
    return true; }
  const left = () => !game ? 1 : st.m === 'thief' ? game.holes.filter(h => h.st !== 'home').length : st.m === 'turn' ? game.t.filter(t => !t.ok).length : st.m === 'color' ? game.sp.filter(s => !s.ok).length
    : st.m === 'swap' ? Math.ceil(game.has.filter((h, i) => h !== i).length / 2) : st.m === 'dark' ? game.lan.filter(l => !l.on).length : st.m === 'mist' ? game.z.filter(z => !z).length : game.b.filter(b => b.st !== 'home').length;
  const total = () => st.m === 'color' ? (game ? game.sp.length : 4) : st.m === 'swap' ? (game ? game.has.length / 2 : 3) : 5;
  function wipe(x, y) { const g2 = game, q = g2.q, r = 62; q.save(); q.globalCompositeOperation = 'destination-out';
    const dot = (px, py) => { const gr = q.createRadialGradient(px, py, 0, px, py, r); gr.addColorStop(0, 'rgba(0,0,0,.95)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = gr; q.fillRect(px - r, py - r, r * 2, r * 2); };
    if (g2.last) { const d = Math.hypot(x - g2.last[0], y - g2.last[1]), n = Math.ceil(d / 14); for (let i = 1; i <= n; i++) dot(g2.last[0] + (x - g2.last[0]) * i / n, g2.last[1] + (y - g2.last[1]) * i / n); } else dot(x, y);
    q.restore(); g2.last = [x, y]; if (Math.random() < .25) E.tone(PR(500, 700), 0, .04, 'sine', .012);
    if ((g2.chk += 1) % 6 === 0) g2.z.forEach((z, i) => { if (z) return; let im; try { im = q.getImageData(i * 334, 80, 334, 780).data; } catch (e) { return; } let lf = 0, n = 0;
      for (let k = 3; k < im.length; k += 4 * 23) { n++; if (im[k] > 70) lf++; }
      if (lf / n < .22) { g2.z[i] = 1; q.save(); q.globalCompositeOperation = 'destination-out'; q.fillRect(i * 334, 0, i === 4 ? 340 : 334, 941); q.restore(); fixed(i * 334 + 167, 470); } }); }
  function fixed(x, y) { E.snd.sparkle(); spark(x, y, 22); sayPip('happy');
    if (!left()) finish(); else if (left() === 1) E.say("Almost there!", "거의 다 됐어!"); else if (Math.random() < .6) E.say(...pick([["Wow! You found it!", "우와, 찾았다!"], ["Another one!", "하나 더 성공!"]])); }
  function finish() { const r = rec(); E.snd.yay();
    if (!st.done && !replay) { st.done = 1; r.stars = Math.min(1023, (r.stars | 0) + 1); E.float('+1 ★', 836, 300, '#f0a020'); }
    st.done = 1; E.save.store(); askT = 0;
    E.talk([["All fixed! Everything's back!", "다 고쳤다! 그림이 다시 돌아왔어!"]]); }   /* v20f (11/13): no "Play again?" menu (Ttochi) */
  function askAgain() { if (!alive) return; let pn = document.getElementById('prankAsk');
    if (!pn) { pn = document.createElement('div'); pn.id = 'prankAsk'; pn.className = 'sideAsk'; document.getElementById('stage').appendChild(pn); }
    pn.innerHTML = `<b>Play again?<small>한 번 더 놀래?</small></b><button id="paYes">Yes!<small>응!</small></button><button class="soft" id="paNo">No, thanks<small>다음에</small></button><i>Just for fun<small>별은 더 없어요</small></i>`;
    pn.querySelector('#paNo').onclick = () => { pn.style.display = 'none'; E.snd.tap(); E.say("Okay! See you next time!", "좋아! 다음에 또 만나!", FAIRY); };
    pn.querySelector('#paYes').onclick = () => { pn.style.display = 'none'; E.snd.tap(); replay = true; game = null; setup(); E.say(...PR_AGAIN[Math.min(rounds, PR_AGAIN.length - 1)], FAIRY); rounds++; };
    pn.style.display = 'flex'; }
  if (!st.done) setup();
  E._prank = { game: () => game, st };   // for tests only
  E.mistOn = () => alive && !!game && st.m === 'mist' && left() > 0;   /* v20g: fog drops wait until the mist is wiped */

  // pointer drag / rub (the engine only sends taps)
  const cvs = document.getElementById('c');
  const onMove = e => { if (!alive || !game) return; const [x, y] = cvXY(e);
    if (st.m === 'thief' && game.drag) { game.drag.x = x - game.drag.ox; game.drag.y = y - game.drag.oy; }
    if (st.m === 'color' && game.down) rub(x, y);
    if (st.m === 'dark') { game.lx = x; game.ly = y; }
    if (st.m === 'mist' && game.down) wipe(x, y); };
  const onUp = () => { if (!alive || !game) return;
    if (st.m === 'thief' && game.drag) { const l = game.drag; game.drag = null; const h = l.h;
      if (Math.hypot(l.x - h.x, l.y - h.y) < 40) { game.loose = game.loose.filter(q => q !== l); h.st = 'home'; fixed(h.x + game.S / 2, h.y + game.S / 2); }
      else { l.vy = 0; l.landed = false; l.x = E.clamp(l.x, 100, 950); l.floor = E.clamp(Math.max(l.y, 690), 690, 800); } }   // never under the menu buttons
    if (st.m === 'color' || st.m === 'mist') { game.down = false; game.last = null; } };
  addEventListener('pointermove', onMove); addEventListener('pointerup', onUp);
  function rub(x, y) { const g2 = game, q = g2.q, r = 46; q.save(); q.globalCompositeOperation = 'destination-out';
    const dot = (px, py) => { const gr = q.createRadialGradient(px, py, 0, px, py, r); gr.addColorStop(0, 'rgba(0,0,0,.9)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = gr; q.fillRect(px - r, py - r, r * 2, r * 2); };
    if (g2.last) { const d = Math.hypot(x - g2.last[0], y - g2.last[1]), n = Math.ceil(d / 12); for (let i = 1; i <= n; i++) dot(g2.last[0] + (x - g2.last[0]) * i / n, g2.last[1] + (y - g2.last[1]) * i / n); } else dot(x, y);
    q.restore(); g2.last = [x, y]; if (Math.random() < .3) { E.tone(PR(300, 420), 0, .05, 'sine', .015); sparks.push({ x, y, vx: PR(-60, 60), vy: PR(-80, 0), life: .6, c: ['#ff8fb1', '#7fd0f0', '#ffe27a', '#9be08a'][Math.floor(PR(0, 4))] }); }
    if ((g2.chk += 1) % 6 === 0) g2.sp.forEach(s => { if (s.ok) return; const R0 = g2.R0; let im; try { im = q.getImageData(s.x - R0 * .7, s.y - R0 * .7, R0 * 1.4, R0 * 1.4).data; } catch (e) { return; }
      let lf = 0, n = 0; for (let i = 3; i < im.length; i += 36) { n++; if (im[i] > 60) lf++; }
      if (lf / n < .18) { s.ok = 1; q.save(); q.globalCompositeOperation = 'destination-out'; q.beginPath(); q.arc(s.x, s.y, R0 + 2, 0, 7); q.fill(); q.restore(); fixed(s.x, s.y); } }); }

  const back = { z: -60, y: -60,
    update(dt) { seenT += dt;
      if (game && left() && seenT > 1.5 && quietNow()) { const k = 'prank_' + st.m, sd = E.save.data.seen;
        if (!this.told) { this.told = 1; E.talk(sd[k] ? [PR_LINES[st.m][0]] : PR_LINES[st.m]); sd[k] = 1; E.save.store(); } } },
    draw(t) { if (!game) { if (!st.done) setup(); return; } const c = E.ctx;
      if (st.m === 'thief') game.holes.forEach(h => { if (h.st === 'home') return; /* v20: no redraw once home */
        c.save(); c.fillStyle = 'rgba(40,28,50,.82)'; c.fillRect(h.x, h.y, game.S, game.S); c.setLineDash([10, 8]); c.lineWidth = 3; c.strokeStyle = `rgba(255,226,120,${.35 + .3 * Math.sin(t * 4)})`; c.strokeRect(h.x, h.y, game.S, game.S); c.restore(); });
      if (st.m === 'turn') game.t.forEach(q => { q.show += (q.rot - q.show) * .25; if (q.ok) q.fade = Math.min(1, q.fade + .04); if (q.ok && q.fade >= 1) return;
        c.save(); c.translate(q.x + game.S / 2, q.y + game.S / 2); c.rotate(q.show * Math.PI / 2); c.drawImage(q.img, -game.S / 2, -game.S / 2); c.restore();
        c.save(); c.globalAlpha = 1 - q.fade; c.lineWidth = 4; c.strokeStyle = 'rgba(255,255,255,.9)'; c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 8; c.strokeRect(q.x, q.y, game.S, game.S); c.restore(); });
      if (st.m === 'color') { if (left()) c.drawImage(game.gray, 0, 0); /* v20 */ game.sp.forEach(s => { if (s.ok) return; c.save(); c.setLineDash([12, 10]); c.lineWidth = 3; c.strokeStyle = `rgba(255,255,255,${.25 + .2 * Math.sin(t * 4)})`; c.beginPath(); c.arc(s.x, s.y, game.R0 * .92, 0, 7); c.stroke(); c.restore(); }); }
      if (st.m === 'bubble' || st.m === 'bounce') game.b.forEach(b => { if (b.st === 'home') return; /* v20 */
        c.save(); c.fillStyle = 'rgba(40,28,50,.72)'; c.beginPath(); c.arc(b.hx, b.hy, game.B, 0, 7); c.fill(); c.setLineDash([10, 8]); c.lineWidth = 3; c.strokeStyle = `rgba(255,226,120,${.4 + .3 * Math.sin(t * 4)})`; c.stroke(); c.restore(); }); } };

  const front = { z: 4500, y: 4500, grab: () => alive && !!game && st.m === 'mist' && left() > 0,
    update(dt) { if (!game) return; sparks.forEach(s => { s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt * 1.4; }); sparks = sparks.filter(s => s.life > 0);
      if (st.m === 'thief') { const f = game.f, carry = game.holes.filter(h => h.st === 'stolen').length;
        if (f.flee > 0) f.flee -= dt;
        const dx = f.tx - f.x, dy = f.ty - f.y, d = Math.hypot(dx, dy); if (d < 14 || (!carry && f.tx !== 1900)) { f.tx = carry ? PR(150, 1450) : 1900; f.ty = carry ? PR(170, 560) : 120; }
        else { const v = (f.flee > 0 ? 900 : 340); f.x += dx / d * v * dt; f.y += dy / d * v * dt; }
        game.loose.forEach(l => { if (l === game.drag || l.landed) return; l.vy += 1400 * dt; l.y += l.vy * dt; if (l.y >= l.floor) { l.y = l.floor; if (Math.abs(l.vy) > 200) l.vy *= -.35; else l.landed = true; } }); }
      if (st.m === 'bounce') { const sp = Math.min(1.8, 1 + rounds * .25), d2 = dt * sp; game.b.forEach(b => {
        if (b.st === 'float') { b.vy += 1500 * d2; b.x += b.vx * d2; b.y += b.vy * d2; b.spin += b.vs * d2; b.sq = Math.max(0, b.sq - dt * 4);
          if (b.y >= b.floor) { b.y = b.floor; b.vy = -PR(760, 980); b.sq = 1; if (Math.random() < .5) E.tone(PR(170, 240), 0, .14, 'sine', .03, PR(360, 480)); if (Math.random() < .3) b.vx = (b.vx < 0 ? -1 : 1) * PR(140, 260); }
          if (b.x < 80 || b.x > 1590) { b.vx *= -1; b.vs *= -1; b.x = E.clamp(b.x, 80, 1590); } }
        else if (b.st === 'fly') { b.t = Math.min(1, b.t + dt * 1.8); if (b.t >= 1) { b.st = 'home'; fixed(b.hx, b.hy); } } }); }
      if (st.m === 'bubble') game.b.forEach(b => { if (b.st === 'float') { b.x += b.vx * dt; b.y += b.vy * dt + Math.sin(E.time() * 2 + b.ph) * 20 * dt;
          if (b.x < 90 || b.x > 1580) b.vx *= -1; if (b.y < 200 || b.y > 680) b.vy *= -1; b.x = E.clamp(b.x, 90, 1580); b.y = E.clamp(b.y, 200, 680); }
        else if (b.st === 'fly') { b.t = Math.min(1, b.t + dt * 1.8); if (b.t >= 1) { b.st = 'home'; fixed(b.hx, b.hy); } } }); },
    draw(t) { const c = E.ctx; if (game) {
      if (st.m === 'swap') { const S = game.S; game.tl.forEach((q, i) => { const ok = game.has[i] === i; if (ok && game.sel !== i) return; c.drawImage(game.tl[game.has[i]].img, q.x, q.y); /* v20 */
          if (!ok || game.sel === i) { c.save(); c.lineWidth = game.sel === i ? 7 : 4; c.strokeStyle = game.sel === i ? '#ffd23f' : 'rgba(255,255,255,.9)'; c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 8; c.strokeRect(q.x, q.y, S, S); c.restore(); } }); }
      if (st.m === 'dark') { const done = !left(); game.fade = done ? Math.min(1, game.fade + .02) : 0; const q = game.lv.getContext('2d');
        q.globalCompositeOperation = 'source-over'; q.clearRect(0, 0, 1672, 941); q.fillStyle = `rgba(8,10,35,${.9 * (1 - game.fade)})`; q.fillRect(0, 0, 1672, 941);
        q.globalCompositeOperation = 'destination-out'; const hole = (x, y, r) => { const gr = q.createRadialGradient(x, y, r * .35, x, y, r); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = gr; q.fillRect(x - r, y - r, r * 2, r * 2); };
        hole(game.lx, game.ly, 170); game.lan.forEach(l => { if (l.on) hole(l.x, l.y, 150 + Math.sin(t * 3 + l.x) * 8); });
        c.drawImage(game.lv, 0, 0);
        game.lan.forEach(l => { const im = E.IMG[P(`lantern/lan_${l.on ? 'on' : 'off'}.webp`)]; if (!im || !im.width) return; const near = Math.hypot(l.x - game.lx, l.y - game.ly) < 190;
          if (!l.on && !near) return; if (game.fade >= 1) return; const s = .32; c.save(); if (!l.on) c.globalAlpha = Math.max(.35, 1 - Math.hypot(l.x - game.lx, l.y - game.ly) / 190); else c.globalAlpha = 1 - game.fade;
          c.drawImage(im, l.x - im.width * s / 2, l.y - im.height * s / 2, im.width * s, im.height * s); c.restore(); }); }
      if (st.m === 'mist') { game.fade = !left() ? Math.min(1, game.fade + .03) : 0; if (game.fade < 1) { c.save(); c.globalAlpha = 1 - game.fade; c.drawImage(game.m, 0, 0); c.restore(); } }
      if (st.m === 'thief') { const S = game.S; game.loose.forEach(l => { c.save(); c.translate(l.x + S / 2, l.y + S / 2); c.rotate(l === game.drag ? 0 : l.rot); const k = l === game.drag ? 1.1 : 1; c.scale(k, k);
          c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 12; c.shadowOffsetY = 5; c.drawImage(l.h.img, -S / 2, -S / 2); c.lineWidth = 2; c.strokeStyle = '#fff'; c.strokeRect(-S / 2, -S / 2, S, S); c.restore(); });
        const f = game.f, carry = game.holes.filter(h => h.st === 'stolen'); if (f.x < 1800) {
          carry.slice(0, 3).forEach((h, i) => { c.save(); c.translate(f.x - 30 + i * 14, f.y + 20 + i * 6); c.rotate(Math.sin(t * 3 + i) * .15); c.drawImage(h.img, 0, 0, S * .6, S * .6); c.restore(); });
          const im = E.IMG[P(`fairy_${f.face}.webp`)]; if (im && im.width) { const s = .36, b = Math.sin(t * 5) * 6; c.drawImage(im, f.x - im.width * s / 2, f.y - im.height * s / 2 + b, im.width * s, im.height * s); } } }
      if (st.m === 'bounce') game.b.forEach(b => { const B = game.B;
        if (b.st === 'float') { const h = E.clamp((b.floor - b.y) / 330, 0, 1); c.save(); c.fillStyle = `rgba(30,20,30,${.32 - h * .2})`; c.beginPath(); c.ellipse(b.x, b.floor + B * .95, B * (1 - h * .45), B * .22 * (1 - h * .45), 0, 0, 7); c.fill(); c.restore();
          c.save(); c.translate(b.x, b.y + B); c.scale(1 + b.sq * .22, 1 - b.sq * .22); c.translate(0, -B); c.rotate(b.spin); c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 10; c.drawImage(b.img, -B, -B); c.shadowBlur = 0;
          c.lineWidth = 4; c.strokeStyle = 'rgba(255,255,255,.95)'; c.beginPath(); c.arc(0, 0, B, 0, 7); c.stroke(); c.restore(); }
        else if (b.st === 'fly') { const k = b.t * b.t * (3 - 2 * b.t), x = b.fx + (b.hx - b.fx) * k, y = b.fy + (b.hy - b.fy) * k - Math.sin(k * Math.PI) * 120; c.drawImage(b.img, x - B, y - B); } });
      if (st.m === 'bubble') game.b.forEach(b => { const B = game.B;
        if (b.st === 'float') { const s = 1 + Math.sin(t * 3 + b.ph) * .03; c.save(); c.translate(b.x, b.y); c.scale(s, 1 / s); c.drawImage(b.img, -B, -B);
          const gr = c.createRadialGradient(-B * .3, -B * .35, 4, 0, 0, B * 1.15); gr.addColorStop(0, 'rgba(255,255,255,.7)'); gr.addColorStop(.18, 'rgba(255,255,255,0)'); gr.addColorStop(.86, 'rgba(180,220,255,0)'); gr.addColorStop(1, 'rgba(255,200,255,.55)');
          c.fillStyle = gr; c.beginPath(); c.arc(0, 0, B * 1.15, 0, 7); c.fill(); c.lineWidth = 2.5; c.strokeStyle = 'rgba(255,255,255,.8)'; c.stroke(); c.restore(); }
        else if (b.st === 'fly') { const k = b.t * b.t * (3 - 2 * b.t), x = b.fx + (b.hx - b.fx) * k, y = b.fy + (b.hy - b.fy) * k - Math.sin(k * Math.PI) * 120; c.drawImage(b.img, x - B, y - B); } });
      sparks.forEach(s => E.star(s.x, s.y, 7 * s.life + 2, s.c));
      if ((left() || askT >= 0) && !E.clean) { const n = total() - left(), txt = `${PR_NAME[st.m]} ${n}/${total()}`; c.save(); c.font = 'bold 22px sans-serif'; const w = c.measureText(txt).width + 60;
        c.fillStyle = left() ? 'rgba(30,20,40,.6)' : 'rgba(90,60,140,.75)'; c.fillRect(1672 - w - 18, 14, w, 40); c.fillStyle = '#ffe9a8'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('✧ ' + txt, 1672 - w + 4, 35); c.restore(); } } },
    hit(x, y) { if (!game || !left()) return false;
      if (st.m === 'dark' || st.m === 'mist') return true;
      if (st.m === 'swap') return game.tl.some(q => x > q.x && x < q.x + game.S && y > q.y && y < q.y + game.S);
      if (st.m === 'thief') { const S = game.S; return game.loose.some(l => Math.abs(x - l.x - S / 2) < S * .65 && Math.abs(y - l.y - S / 2) < S * .65) || (Math.hypot(x - game.f.x, y - game.f.y) < 80 && game.holes.some(h => h.st === 'stolen')); }
      if (st.m === 'turn') return game.t.some(q => !q.ok && x > q.x && x < q.x + game.S && y > q.y && y < q.y + game.S);
      if (st.m === 'color') return game.sp.some(s => !s.ok && Math.hypot(x - s.x, y - s.y) < game.R0);
      if (st.m === 'bubble' || st.m === 'bounce') return game.b.some(b => b.st === 'float' && Math.hypot(b.x - x, b.y - y) < game.B * (game.hitK || 1.2)); },
    tap(x, y) {
      if (st.m === 'swap') { const i = game.tl.findIndex(q => x > q.x && x < q.x + game.S && y > q.y && y < q.y + game.S); if (i < 0) return;
        if (game.sel < 0) { if (game.has[i] !== i) { game.sel = i; E.tone(600, 0, .06, 'triangle', .07); } return; }
        if (game.sel === i) { game.sel = -1; return; } const a = game.sel, h = game.has; [h[a], h[i]] = [h[i], h[a]]; game.sel = -1; E.tone(500, 0, .08, 'triangle', .07, 800);
        [a, i].forEach(k => { if (h[k] === k && !game.tl[k].ok) { game.tl[k].ok = 1; const q = game.tl[k]; spark(q.x + game.S / 2, q.y + game.S / 2); } });
        const nowLeft = left(); if (nowLeft < (game.lastLeft ?? total())) { game.lastLeft = nowLeft; fixed(game.tl[i].x + game.S / 2, game.tl[i].y + game.S / 2); } return; }
      if (st.m === 'dark') { game.lx = x; game.ly = y; const l = game.lan.find(l => !l.on && Math.hypot(l.x - x, l.y - y) < 75); if (l) { l.on = 1; E.tone(880, 0, .3, 'sine', .08, 1320); fixed(l.x, l.y); } return; }
      if (st.m === 'mist') { game.down = true; game.last = null; wipe(x, y); return; }
      if (st.m === 'thief') { const S = game.S, l = game.loose.slice().reverse().find(l => Math.abs(x - l.x - S / 2) < S * .65 && Math.abs(y - l.y - S / 2) < S * .65);
        if (l) { game.drag = l; l.ox = x - l.x; l.oy = y - l.y; l.landed = true; game.loose = game.loose.filter(q => q !== l).concat([l]); E.snd.tap(); return; }
        const f = game.f, h = game.holes.find(h => h.st === 'stolen'); if (!h) return;
        h.st = 'loose'; game.loose.push({ h, x: E.clamp(f.x - S / 2, 140, 900), y: Math.min(f.y, 560), vy: -200, rot: PR(-.5, .5), floor: PR(690, 790), landed: false });
        E.tone(700, 0, .25, 'triangle', .1, 300); f.face = 'wow'; f.flee = .6; f.tx = f.x < 836 ? 1500 : 200; f.ty = PR(170, 400); setTimeout(() => f.face = 'wink', 900);
        E.say('Ouch!', '아야!', FAIRY); spark(f.x, f.y, 12); return; }
      if (st.m === 'turn') { const q = game.t.find(q => !q.ok && x > q.x && x < q.x + game.S && y > q.y && y < q.y + game.S); if (!q) return;
        q.rot += 1; E.tone(500, 0, .07, 'triangle', .07, 700); if (q.rot % 4 === 0) { q.ok = 1; fixed(q.x + game.S / 2, q.y + game.S / 2); } return; }
      if (st.m === 'color') { game.down = true; game.last = null; rub(x, y); return; }
      if (st.m === 'bubble' || st.m === 'bounce') { const b = game.b.slice().reverse().find(b => b.st === 'float' && Math.hypot(b.x - x, b.y - y) < game.B * (game.hitK || 1.2)); if (!b) return;
        if (st.m === 'bounce') E.tone(320, 0, .18, 'sine', .12, 900); else E.tone(1200, 0, .06, 'square', .05, 300); b.st = 'fly'; b.fx = b.x; b.fy = b.y; b.t = 0; spark(b.x, b.y, 14, 'rgba(220,240,255,.95)'); } } };
  // clean up listeners when the scene changes
  const watch = { z: -61, update() { if (E.sceneId() !== id && alive) { alive = false; removeEventListener('pointermove', onMove); removeEventListener('pointerup', onUp); } } };
  const oldLeave = sc.leave; sc.leave = function () { alive = false; removeEventListener('pointermove', onMove); removeEventListener('pointerup', onUp); const pn = document.getElementById('prankAsk'); if (pn) pn.style.display = 'none'; sc.leave = oldLeave; if (oldLeave) oldLeave.call(this); };
  return [back, front, watch];
}

/* v19 tap toys, made by toys_make.py: [name, x, y, w, h, atlasY, motion, pivot, sound, hitBox] */
const TOYS = {"bookshop":[["mask",1125,60,200,285,0,"tilt",[1225,85],"shine",[1135,70,180,265]],["hat",1468,272,179,263,287,"hop",[1558,525],"boing",[1478,282,159,243]],["card1",1237,265,138,194,552,"swing",[1302,281],"paper",[1247,275,118,174]],["card2",1332,315,126,166,748,"swing",[1395,331],"paper",[1342,325,106,146]],["frame",304,65,100,185,916,"swing",[354,79],"knock",[314,75,80,165]],["lamp",650,0,180,107,1103,"swing",[740,0],"chime",[660,0,160,97]]],"calle":[["knock",80,610,66,82,0,"swing",[113,627],"knock",[90,620,46,62]],["lamp",1084,312,63,86,84,"swing",[1113,326],"chime",[1094,322,43,66]],["pot",893,493,119,181,172,"wiggle",[952,664],"leaf",[903,503,99,161]]],"orseolo":[["m1",28,252,184,195,0,"tilt",[120,350],"shine",[38,262,164,175]],["m2",150,358,162,152,197,"tilt",[231,434],"shine",[160,368,142,132]],["m3",36,433,138,171,351,"tilt",[105,518],"shine",[46,443,118,151]],["m4",150,488,150,136,524,"tilt",[225,556],"shine",[160,498,130,116]]],"sanmarco":[["sign",1330,533,77,101,0,"wiggle",[1368,624],"knock",[1340,543,57,81]]],"campo":[["lamp",128,116,100,154,0,"swing",[180,130],"chime",[138,126,80,134]],["cat",1310,673,202,109,156,"hop",[1411,772],"meow",[1320,683,182,89]],["pot",912,542,130,156,267,"wiggle",[977,688],"leaf",[922,552,110,136]]],"cafe":[["lamp",846,116,94,154,0,"swing",[886,133],"chime",[856,126,74,134]],["lamp2",170,256,124,86,156,"swing",[232,268],"chime",[180,266,104,66]],["vase",306,600,118,120,244,"hop",[365,710],"clink",[316,610,98,100]],["boat",1286,583,212,157,366,"bob",[1392,730],"water",[1296,593,192,137]]],"market":[["basket",614,664,170,210,0,"hop",[699,864],"boing",[624,674,150,190]]],"workshop":[["v1",1500,50,74,127,0,"wiggle",[1537,167],"clink",[1510,60,54,107]],["v2",1546,23,72,151,129,"wiggle",[1582,164],"clink",[1556,33,52,131]],["v3",1590,0,82,164,282,"wiggle",[1634,154],"clink",[1600,6,68,148]],["bowl",1460,348,164,106,448,"wiggle",[1542,444],"clink",[1470,358,144,86]]],"burano":[["boat",1193,678,389,172,0,"bob",[1388,840],"water",[1203,688,369,152]],["boat2",976,626,218,88,174,"bob",[1085,704],"water",[986,636,198,68]]],"burano2":[["red",333,468,134,154,0,"wiggle",[400,612],"leaf",[343,478,114,134]],["yel",453,466,124,136,156,"wiggle",[515,592],"leaf",[463,476,104,116]],["lemon",1428,508,244,370,294,"wiggle",[1550,868],"leaf",[1438,518,224,350]]],"rialto":[["pot",203,533,129,204,0,"wiggle",[268,727],"leaf",[213,543,109,184]]],"rio":[["pot",0,493,217,309,0,"wiggle",[104,792],"leaf",[0,503,207,289]],["knock",152,450,52,74,311,"swing",[178,465],"knock",[162,460,32,54]]],"murano":[["v1",26,398,114,189,0,"wiggle",[83,577],"clink",[36,408,94,169]],["v2",108,438,109,139,191,"wiggle",[162,567],"clink",[118,448,89,119]],["v3",183,398,91,179,332,"wiggle",[228,567],"clink",[193,408,71,159]],["bowl",28,588,144,79,513,"wiggle",[100,657],"clink",[38,598,124,59]],["bowl2",148,586,122,66,594,"wiggle",[209,642],"clink",[158,596,102,46]]]};
/* ---------- v20c (11/12): THE GOLDEN BUTTERFLY'S BIG GIFTS ----------
   A nook does not give a fairy trick. It gives a big moment that fills the screen for about 5 seconds and goes away:
   fire (fireworks) / flower (flower rain) / rainbow / meteor (shooting stars) / swarm (little golden butterflies) /
   ball (bouncy balls with afterimages) / mask (eye masks flying like butterflies) / glint (light pours into the water) /
   ribbon (golden ribbons with long afterimages) / wave (Burano color waves).
   Dealt like cards (rec().bfBag), so every one shows before any repeats. Indoors: no fireworks, rainbow or shooting stars.
   Water glints only where the scene has water. Taps go through (this layer has no hit). All drawn in code. */
const BIGFX = ['fire', 'flower', 'rainbow', 'meteor', 'swarm', 'ball', 'mask', 'glint', 'ribbon', 'wave'];
const INDOOR = { bookshop: 1, workshop: 1 };
const fxOk = (id, k) => !(INDOOR[id] && (k === 'fire' || k === 'rainbow' || k === 'meteor')) && (k !== 'glint' || !!WATERR[id]);
function bigPick(id) {
  const r = rec(); let bag = Array.isArray(r.bfBag) ? r.bfBag.filter(k => BIGFX.includes(k)) : [];
  for (let pass = 0; pass < 2; pass++) {
    const i = bag.findIndex(k => fxOk(id, k) && k !== r.bfLast);
    if (i >= 0) { const k = bag.splice(i, 1)[0]; r.bfBag = bag; r.bfLast = k; E.save.store(); return k; }
    bag = shuffle(BIGFX); }
  return 'flower';
}
const FXC = {};
function fxDot(col) {   /* a soft round light, made once per color */
  if (FXC['d' + col]) return FXC['d' + col]; const c = document.createElement('canvas'); c.width = c.height = 64; const q = c.getContext('2d');
  const g = q.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, '#fff'); g.addColorStop(.25, col); g.addColorStop(1, 'rgba(0,0,0,0)');
  q.fillStyle = g; q.fillRect(0, 0, 64, 64); return (FXC['d' + col] = c);
}
function fxFlower(i) {
  if (FXC['f' + i]) return FXC['f' + i]; const cols = ['#f7a8c8', '#ffd1e0', '#fff6fa', '#ffe08a', '#dcbcff', '#ff9fb0'], c = document.createElement('canvas'); c.width = c.height = 48; const q = c.getContext('2d');
  q.translate(24, 24); q.fillStyle = cols[i % cols.length]; q.strokeStyle = 'rgba(190,90,120,.35)'; q.lineWidth = 1.2;
  for (let k = 0; k < 5; k++) { q.save(); q.rotate(k * Math.PI * 2 / 5); q.beginPath(); q.ellipse(0, -10, 7, 11, 0, 0, 7); q.fill(); q.stroke(); q.restore(); }
  q.fillStyle = i % 3 === 1 ? '#f2a33a' : '#ffd84a'; q.beginPath(); q.arc(0, 0, 5, 0, 7); q.fill(); return (FXC['f' + i] = c);
}
function fxBall(i) {
  if (FXC['b' + i]) return FXC['b' + i]; const sets = [['#ff5a6e', '#fff', '#3fa9f5'], ['#ffc93c', '#fff', '#2bb673'], ['#c58cff', '#fff', '#ff8c1a'], ['#3fa9f5', '#fff', '#ff5a6e'], ['#2bb673', '#ffe08a', '#ff6fae'], ['#ff8c1a', '#fff', '#5a6fe0'], ['#ff6fae', '#fff', '#ffd23f'], ['#4fd0c8', '#fff', '#c58cff']];
  const s = sets[i % sets.length], c = document.createElement('canvas'); c.width = c.height = 84; const q = c.getContext('2d'); q.translate(42, 42);
  for (let k = 0; k < 6; k++) { q.fillStyle = s[k % 3]; q.beginPath(); q.moveTo(0, 0); q.arc(0, 0, 38, k * Math.PI / 3, (k + 1) * Math.PI / 3); q.closePath(); q.fill(); }
  const g = q.createRadialGradient(-12, -14, 2, 0, 0, 40); g.addColorStop(0, 'rgba(255,255,255,.75)'); g.addColorStop(.35, 'rgba(255,255,255,.1)'); g.addColorStop(1, 'rgba(60,30,60,.3)');
  q.fillStyle = g; q.beginPath(); q.arc(0, 0, 38, 0, 7); q.fill(); q.strokeStyle = 'rgba(80,50,70,.45)'; q.lineWidth = 2; q.stroke(); return (FXC['b' + i] = c);
}
function bigFx(id) {
  const fx = { k: null, t: 0, dur: 5 };
  const lerp = (a, b, u) => a + (b - a) * u, eo = u => 1 - Math.pow(1 - u, 3);
  const env = () => Math.min(1, fx.t / .3, Math.max(0, (fx.dur - fx.t) / .7));
  const dot = (c, x, y, r, col, a) => { if (a <= 0 || r <= 0) return; c.globalAlpha = Math.min(1, a); const d = fxDot(col); c.drawImage(d, x - r, y - r, r * 2, r * 2); };
  const waterPts = n => { const R0 = WATERR[id], w = WATERF[id] || WATER[id], out = []; if (!R0) return out;
    for (let i = 0; i < n * 8 && out.length < n; i++) { const x = PR(R0[0], R0[2]), y = PR(R0[1], R0[3]); if (!w || w(x, y)) out.push({ x, y }); } return out; };
  const INIT = {
    fire(x, y) { fx.dur = 5; fx.parts = []; const cols = [['#ff5a6e', '#ffd0d6'], ['#ffd23f', '#fff3b0'], ['#4fb3ff', '#d6efff'], ['#7ee07a', '#e2ffd8'], ['#c58cff', '#f0e0ff']];
      fx.rk = Array.from({ length: 6 }, (_, i) => ({ x: PR(260, 1380), ty: PR(130, 340), t0: i * .45 + PR(0, .15), c: cols[i % 5], up: false, b: false })); },
    flower() { fx.dur = 5.2; fx.fl = Array.from({ length: 200 }, (_, i) => ({ x: PR(-40, 1712), y: -PR(20, 800), v: PR(170, 260), s: PR(.8, 1.5), r: PR(0, 6), vr: PR(-2, 2), ph: PR(0, 6), i: i % 6 })); },
    rainbow() { fx.dur = 5; },
    meteor() { fx.dur = 5; fx.sky = Array.from({ length: 50 }, () => ({ x: PR(0, 1672), y: PR(0, 560), r: PR(2, 4.5), ph: PR(0, 6) }));
      fx.ms = Array.from({ length: 16 }, (_, i) => ({ x: PR(500, 1900), y: PR(-120, 260), t0: i * .22 + PR(0, .15), v: PR(950, 1300), done: false })); },
    swarm(x, y) { fx.dur = 5; fx.bs = Array.from({ length: 42 }, () => ({ a: PR(0, 6.3), rr: PR(220, 620), sp: PR(.9, 1.6) * (Math.random() < .5 ? -1 : 1), s: PR(.09, .14), ph: PR(0, 6), x, y, vx: PR(-260, 260), vy: PR(-520, -320) })); fx.ox = x; fx.oy = y; },
    ball(x, y) { fx.dur = 5.2; fx.bl = Array.from({ length: 8 }, (_, i) => ({ x, y, t0: i * .12, vx: (-1 + 2 * i / 7) * 560 + PR(-50, 50), vy: -PR(480, 820), r: PR(22, 44), rot: 0, vr: PR(-7, 7), sq: 0, hops: 0, i, hist: [], ht: 0, floor: PR(855, 905) })); },   /* 11/12: 8 balls, mixed sizes, spread over the screen */
    mask(x, y) { fx.dur = 5; fx.mk = Array.from({ length: 18 }, (_, i) => ({ x, y, tx: PR(150, 1520), ty: PR(170, 760), s: PR(.15, .22), ph: PR(0, 6), m: 1 + (i % 8), wv: PR(.8, 1.4), out: [PR(-1, 1), PR(-1, -.2)] })); },
    glint() { fx.dur = 5.2; fx.drops = waterPts(110).map(p => ({ x: p.x, ty: p.y, y: -PR(0, 600), v: PR(900, 1300), hit: false }));
      fx.gl = waterPts(600).map(p => ({ x: p.x, y: p.y, ph: PR(0, 6), per: PR(.5, 1.2), s: PR(.6, 1.3), t0: PR(.4, 1.4) })); fx.spl = []; },
    ribbon(x, y) { fx.dur = 4.6; fx.rb = [['#fff3b0', '#ffd23f', '#e0a020'], ['#ffe0ec', '#ff9fc0', '#f06a9a'], ['#e0f4ff', '#7cc8f2', '#3f8fd6'], ['#e6ffe0', '#8fe08a', '#3fae5a'], ['#f2e6ff', '#c79bff', '#8e5ad6'], ['#fff0dc', '#ffb36b', '#f07a2a'], ['#ffffff', '#fff6d6', '#ffe08a']]
        .map((col, i) => ({ h: [], a: [1.6, 2.1, 1.3, 1.9, 1.1, 2.4, 1.45][i], b: [2.3, 1.5, 1.9, 1.2, 2.6, 1.7, 2.05][i], p: i * .9, w: [1.15, .9, .7, 1, .55, .8, .6][i], rx: PR(520, 700), ry: PR(230, 330), len: Math.floor(PR(55, 85)), col }));   /* 11/12: 7 ribbons, thick and thin */ fx.ox = x; fx.oy = y; fx.du = []; },
    wave() { fx.dur = 4.8; }
  };
  function start(k, x, y) { fx.k = k; fx.t = 0; fx.x = x; fx.y = y; INIT[k](x, y);
    const T = E.sfx.play('bigfx') ? () => {} : E.tone;   /* v20e: the file sound replaces the code melody */
    if (k === 'flower') [784, 988, 1175, 1319, 1568].forEach((f, i) => T(f, i * .12, .5, 'sine', .04));
    else if (k === 'rainbow') [523, 659, 784, 988, 1175, 1319, 1568].forEach((f, i) => T(f, i * .1, .6, 'triangle', .035));
    else if (k === 'meteor') [0, 1, 2, 3].forEach(i => T(2400 - i * 200, i * .5, .5, 'sine', .025, 900));
    else if (k === 'swarm' || k === 'mask') [1568, 1760, 2093, 2349, 2637, 2093].forEach((f, i) => T(f, i * .07, .3, 'sine', .035));
    else if (k === 'glint') { T(1046, 0, 1.2, 'sine', .04, 2093); [2093, 2637, 3136, 2637, 3520].forEach((f, i) => T(f, .6 + i * .15, .4, 'sine', .025)); }
    else if (k === 'ribbon') T(400, 0, 1.6, 'sine', .03, 1200);
    else if (k === 'wave') { T(330, 0, 1.4, 'triangle', .035, 660); T(495, .3, 1.2, 'triangle', .03, 990); } }
  const UP = {
    fire(dt) { fx.rk.forEach(r => { const u = (fx.t - r.t0) / .9; if (u < 0 || r.b) return;
        if (!r.up) { r.up = true; E.tone(520, 0, .85, 'sine', .025, 1500); }
        r.y = lerp(941, r.ty, eo(Math.min(1, u))); if (Math.random() < .8) fx.parts.push({ x: r.x + PR(-3, 3), y: r.y + 10, vx: PR(-15, 15), vy: PR(20, 60), l: .5, t: 0, c: '#ffe7b0', r: 7 });
        if (u >= 1) { r.b = true; E.tone(120, 0, .5, 'sine', .12, 45); for (let i = 0; i < 6; i++) E.tone(PR(2200, 4200), .15 + i * .06, .03, 'square', .008);
          for (let i = 0; i < 90; i++) { const a = i / 90 * 6.283 + PR(-.05, .05), v = PR(220, 420); fx.parts.push({ x: r.x, y: r.ty, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: PR(1.3, 2), t: 0, c: i % 3 ? r.c[0] : r.c[1], r: PR(13, 20), tw: Math.random() < .3 }); } } });
      fx.parts.forEach(p => { p.t += dt; const d = Math.pow(.2, dt); p.vx *= d; p.vy = p.vy * d + 120 * dt; p.x += p.vx * dt; p.y += p.vy * dt; }); fx.parts = fx.parts.filter(p => p.t < p.l); },
    flower(dt) { fx.fl.forEach(f => { f.y += f.v * dt; f.x += Math.sin(fx.t * 1.6 + f.ph) * 40 * dt; f.r += f.vr * dt; }); },
    meteor(dt) { fx.ms.forEach(m => { if (fx.t < m.t0) return; m.x -= m.v * .82 * dt; m.y += m.v * .57 * dt; }); },
    swarm(dt) { fx.bs.forEach(b => { b.a += b.sp * dt; }); },
    ball(dt) { fx.bl.forEach(b => { if (fx.t < b.t0) return; b.vy += 1500 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.rot += b.vr * dt; b.sq = Math.max(0, b.sq - dt * 5);
        if (b.x < 60 || b.x > 1610) { b.vx *= -1; b.x = E.clamp(b.x, 60, 1610); }
        if (b.y > b.floor - b.r && b.vy > 0) { b.y = b.floor - b.r; b.vy *= -.7; b.vx *= .92; b.sq = 1; b.hops++; if (b.hops < 6) E.tone(PR(200, 260), 0, .18, 'sine', .07, PR(420, 540)); }
        if ((b.ht += dt) > .035) { b.ht = 0; b.hist.unshift({ x: b.x, y: b.y, rot: b.rot }); if (b.hist.length > 9) b.hist.pop(); } }); },
    glint(dt) { fx.drops.forEach(d => { if (d.hit) return; d.y += d.v * dt; if (d.y >= d.ty) { d.hit = true; for (let i = 0; i < 4; i++) fx.spl.push({ x: d.x, y: d.ty, vx: PR(-60, 60), vy: PR(-120, -40), t: 0 }); } });
      fx.spl.forEach(s => { s.t += dt; s.x += s.vx * dt; s.y += s.vy * dt; s.vy += 300 * dt; }); fx.spl = fx.spl.filter(s => s.t < .6); },
    ribbon(dt) { const out = fx.t > fx.dur - 1;
      fx.rb.forEach((r, i) => { let x = 836 + r.rx * Math.sin(r.a * fx.t + r.p), y = 470 + r.ry * Math.sin(r.b * fx.t + r.p * .5);
        if (fx.t < .5) { const u = eo(fx.t / .5); x = lerp(fx.ox, x, u); y = lerp(fx.oy, y, u); }
        if (out) { const u = (fx.t - (fx.dur - 1)); y -= u * u * 900; }
        r.h.unshift({ x, y }); if (r.h.length > r.len) r.h.pop(); if (Math.random() < .35) fx.du.push({ x, y, vx: PR(-30, 30), vy: PR(10, 60), t: 0, c: r.col[1] }); });
      fx.du.forEach(d => { d.t += dt; d.x += d.vx * dt; d.y += d.vy * dt; }); fx.du = fx.du.filter(d => d.t < .9); }
  };
  const DR = {
    fire(c, t, e) { c.globalAlpha = .26 * e; c.fillStyle = '#1b1d4a'; c.fillRect(0, 0, 1672, 941); c.globalCompositeOperation = 'lighter';
      fx.rk.forEach(r => { if (r.up && !r.b) dot(c, r.x, r.y, 12, '#fff2c0', e); });
      fx.parts.forEach(p => { const a = 1 - p.t / p.l, tw = p.tw ? .5 + .5 * Math.sin(t * 30 + p.x) : 1; dot(c, p.x, p.y, p.r * (.4 + .6 * a), p.c, a * tw * e); }); },
    flower(c, t, e) { fx.fl.forEach(f => { if (f.y < -40 || f.y > 980) return; const im = fxFlower(f.i), w = 48 * f.s; c.globalAlpha = .95 * e;
      c.save(); c.translate(f.x, f.y); c.rotate(f.r); c.scale(1, .75 + .25 * Math.cos(t * 2 + f.ph)); c.drawImage(im, -w / 2, -w / 2, w, w); c.restore(); }); },
    rainbow(c, t, e) { const u = eo(Math.min(1, fx.t / 1.4)), cx = 836, cy = 1250, R0 = 1010, cols = ['#ff5a5a', '#ff9a3c', '#ffd84a', '#6fd06a', '#4fb3ff', '#5a6fe0', '#a77be0'];
      c.lineCap = 'round'; cols.forEach((col, i) => { c.globalAlpha = .34 * e; c.strokeStyle = col; c.lineWidth = 24; c.beginPath(); c.arc(cx, cy, R0 - i * 22, Math.PI * 1.08, Math.PI * (1.08 + .84 * u)); c.stroke(); });
      c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 14; i++) { const a = Math.PI * (1.08 + .84 * ((i / 14 + t * .08) % 1) * u), rr = R0 - 66 + Math.sin(i * 3 + t * 2) * 60;
        dot(c, cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, 9 + 5 * Math.sin(t * 6 + i), '#fff6d0', e * .9); } },
    meteor(c, t, e) { c.globalAlpha = .34 * e; c.fillStyle = '#1b1d4a'; c.fillRect(0, 0, 1672, 941);
      c.globalCompositeOperation = 'lighter'; fx.sky.forEach(s => dot(c, s.x, s.y, s.r * 2.2, '#dfe6ff', e * (.4 + .5 * Math.sin(t * 3 + s.ph))));
      fx.ms.forEach(m => { if (fx.t < m.t0 || m.x < -300 || m.y > 1100) return; const L = 320, tx = m.x + L * .82, ty = m.y - L * .57, g = c.createLinearGradient(m.x, m.y, tx, ty);
        g.addColorStop(0, `rgba(255,250,220,${.95 * e})`); g.addColorStop(1, 'rgba(255,250,220,0)'); c.globalAlpha = 1; c.strokeStyle = g; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(m.x, m.y); c.lineTo(tx, ty); c.stroke();
        dot(c, m.x, m.y, 20, '#fff4c8', e); }); },
    swarm(c, t, e) { const im = bfGold(); if (!im) return; const go = fx.t > 2.9;
      fx.bs.forEach(b => { let x, y; const grow = eo(Math.min(1, fx.t / 1.6));
        x = lerp(fx.ox, 836 + Math.cos(b.a) * b.rr * 1.15, grow); y = lerp(fx.oy, 430 + Math.sin(b.a) * b.rr * .55, grow);
        if (go) { const u = fx.t - 2.9; x += b.vx * u; y += b.vy * u - 200 * u * u; }
        const f = .3 + .7 * Math.abs(Math.sin(t * 13 + b.ph)); c.globalAlpha = e; c.save(); c.translate(x, y); c.scale(b.s * f * (b.sp > 0 ? 1 : -1), b.s); c.drawImage(im, -im.width / 2, -im.height / 2); c.restore();
        if (Math.sin(t * 7 + b.ph) > .92) { c.globalCompositeOperation = 'lighter'; dot(c, x, y, 10, '#ffe08a', e); c.globalCompositeOperation = 'source-over'; } }); },
    ball(c, t, e) { fx.bl.forEach(b => { if (fx.t < b.t0) return; const im = fxBall(b.i), w = b.r * 2;
        c.globalAlpha = .22 * e; c.fillStyle = '#3a2a30'; c.beginPath(); c.ellipse(b.x, b.floor - 2, b.r * (.7 + .3 * (1 - (b.floor - b.y) / 600)), 7, 0, 0, 7); c.fill();
        b.hist.forEach((h, k) => { if (k === 0) return; c.globalAlpha = e * .38 * (1 - k / b.hist.length); c.save(); c.translate(h.x, h.y); c.rotate(h.rot); c.drawImage(im, -b.r, -b.r, w, w); c.restore(); });
        c.globalAlpha = e; c.save(); c.translate(b.x, b.y + b.sq * b.r * .2); c.scale(1 + b.sq * .22, 1 - b.sq * .22); c.rotate(b.rot); c.drawImage(im, -b.r, -b.r, w, w); c.restore(); }); },
    mask(c, t, e) { const go = fx.t > 3.4;
      fx.mk.forEach(m => { const im = E.IMG[P(`mask2/m${m.m}.webp`)]; if (!im || !im.width) return; const u = eo(Math.min(1, fx.t / 1.2));
        let x = lerp(fx.x, m.tx, u) + Math.sin(fx.t * m.wv * 2 + m.ph) * 90, y = lerp(fx.y, m.ty, u) + Math.sin(fx.t * m.wv * 3 + m.ph) * 45;
        if (go) { const k = (fx.t - 3.4); x += m.out[0] * 900 * k * k; y += m.out[1] * 900 * k * k; }
        const f = .35 + .65 * Math.abs(Math.cos(t * 6 + m.ph)), w = im.width * m.s, h = im.height * m.s;
        c.globalAlpha = e; c.save(); c.translate(x, y); c.rotate(Math.sin(fx.t * 2 + m.ph) * .25); c.scale(f, 1); c.drawImage(im, -w / 2, -h / 2, w, h); c.restore(); }); },
    glint(c, t, e) { c.globalCompositeOperation = 'lighter';
      fx.drops.forEach(d => { if (d.hit || d.y < -20) return; const g = c.createLinearGradient(d.x, d.y - 70, d.x, d.y); g.addColorStop(0, 'rgba(255,240,180,0)'); g.addColorStop(1, `rgba(255,240,180,${.8 * e})`);
        c.globalAlpha = 1; c.strokeStyle = g; c.lineWidth = 3; c.beginPath(); c.moveTo(d.x, d.y - 70); c.lineTo(d.x, d.y); c.stroke(); });
      fx.spl.forEach(s => dot(c, s.x, s.y, 7 * (1 - s.t / .6), '#fff2c0', e));
      fx.gl.forEach(g => { if (fx.t < g.t0) return; const k = Math.max(0, Math.sin((fx.t - g.t0) / g.per * Math.PI * 2 + g.ph)), a = e * k * Math.min(1, (fx.t - g.t0) * 3); if (a < .05) return;
        const r = 9 * g.s * (.6 + .4 * k); dot(c, g.x, g.y, r * 1.6, '#fff4c8', a * .8);
        c.globalAlpha = a; c.strokeStyle = '#fffbe8'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(g.x - r * 1.8, g.y); c.lineTo(g.x + r * 1.8, g.y); c.moveTo(g.x, g.y - r * 1.2); c.lineTo(g.x, g.y + r * 1.2); c.stroke(); }); },
    ribbon(c, t, e) { fx.rb.forEach(r => { const H = r.h; for (let i = 1; i < H.length; i++) { const k = 1 - i / H.length;
          c.globalAlpha = e * k * .9; c.strokeStyle = r.col[i % 7 < 3 ? 0 : i % 7 < 5 ? 1 : 2]; c.lineWidth = (3 + 24 * k) * r.w; c.lineCap = 'round';
          c.beginPath(); c.moveTo(H[i - 1].x, H[i - 1].y); c.lineTo(H[i].x, H[i].y); c.stroke(); }
        if (H[0]) { c.globalCompositeOperation = 'lighter'; dot(c, H[0].x, H[0].y, 22, '#fff6d0', e); c.globalCompositeOperation = 'source-over'; } });
      c.globalCompositeOperation = 'lighter'; fx.du.forEach(d => dot(c, d.x, d.y, 6 * (1 - d.t / .9), d.c, e)); },
    wave(c, t, e) { const cols = ['#ff5a6e', '#ffc93c', '#4fb3ff', '#7ee07a', '#c58cff', '#ff9a3c'], p = -900 + (fx.t / fx.dur) * 3800, g = c.createLinearGradient(p - 1800, -400, p, 500);
      g.addColorStop(0, 'rgba(255,255,255,0)'); cols.forEach((col, i) => g.addColorStop(.08 + i * .15, col)); g.addColorStop(1, 'rgba(255,255,255,0)');
      c.globalCompositeOperation = 'soft-light'; c.globalAlpha = .85 * e; c.fillStyle = g; c.fillRect(0, 0, 1672, 941);
      c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 30; i++) { const x = p - (i % 10) * 180 - 100 + Math.sin(i * 7.1) * 120, y = (i * 211) % 941;
        dot(c, x, y, 9 + 4 * Math.sin(t * 5 + i), '#fffbe0', e * .8); } }
  };
  const layer = { z: 4200, y: 4200, noPhoto: true,
    update(dt) { if (!fx.k) return; fx.t += dt; (UP[fx.k] || (() => {}))(dt); if (fx.t > fx.dur) fx.k = null; },
    draw(t) { if (!fx.k) return; const c = E.ctx; c.save(); DR[fx.k](c, t, env()); c.restore(); } };
  return { layer, start, fx };
}
/* ---------- v20c (11/12): THE GOLDEN BUTTERFLY AND THE HIDDEN NOOKS ----------
   One golden butterfly visits the scene and sits on a hidden nook (never the same one twice in a row), wings moving slowly.
   Tap it: it flies off leaving gold dust and a faint afterimage, and the nook it sat on opens by itself right away
   (one tap, 11/12). The nook opens a little (a shutter swings ajar, a brick slides out, light spills from a window),
   a surprise gift pops out (the surprise magic gifts), now and then a real Venice star (2 a visit at most).
   The nook closes again and the butterfly comes back somewhere else later. It comes back on every visit.
   Code only: the pieces are cut from the background with soft edges.
   nook: [x, y, w, h, kind, opt]   kind: shutter (opt = hinge 'L' or 'R') / brick (opt = [dx, dy] slide) / light (window glow) */
const BFLY = {
  calle: [[1428, 140, 56, 264, 'shutter', 'L'], [707, 432, 34, 168, 'light'], [1147, 205, 36, 16, 'brick', [2, 6]], [292, 621, 50, 24, 'brick', [-3, 6]]],
  rialto: [[58, 285, 62, 105, 'light'], [1563, 466, 25, 44, 'light'], [1630, 110, 18, 24, 'light']],
  sanmarco: [[1554, 240, 24, 88, 'light'], [370, 243, 22, 75, 'light'], [1212, 398, 46, 22, 'brick', [3,  6]], [1060, 430, 36, 70, 'light']],
  orseolo: [[580, 410, 30, 45, 'light'], [455, 405, 30, 45, 'light'], [1240, 305, 26, 60, 'light'], [480, 203, 21, 59, 'shutter', 'L']],
  rio: [[420, 425, 44, 52, 'light'], [1395, 395, 36, 75, 'light'], [1603, 50, 37, 125, 'shutter', 'R'], [300, 555, 40, 18, 'brick', [-3,  6]]],
  murano: [[436, 333, 42, 46, 'light'], [866, 235, 18, 90, 'shutter', 'R'], [378, 520, 40, 18, 'brick', [-3,  6]], [765, 420, 62, 110, 'light']],
  cafe: [[848, 372, 34, 190, 'shutter', 'L'], [25, 410, 40, 18, 'brick', [3,  6]], [1590, 215, 22, 55, 'light'], [540, 320, 46, 140, 'light']],
  market: [[1300, 250, 24, 55, 'light'], [1075, 560, 60, 30, 'brick', [0,  -7]], [1352, 262, 22, 55, 'light'], [1446, 205, 22, 60, 'light'], [985, 280, 45, 50, 'light']],
  bookshop: [[40, 280, 22, 90, 'brick', [6,  0]], [930, 220, 20, 70, 'brick', [0,  -6]], [1050, 470, 50, 30, 'brick', [0,  -6]], [40, 490, 22, 70, 'brick', [6,  0]]],
  campo: [[590, 410, 36, 80, 'light'], [1280, 437, 24, 143, 'shutter', 'R'], [1425, 455, 40, 18, 'brick', [3,  6]], [1110, 420, 22, 88, 'shutter', 'R']],
  burano: [[528, 471, 20, 60, 'light'], [1225, 310, 26, 60, 'light'], [380, 450, 15, 88, 'shutter', 'L'], [36, 400, 34, 115, 'shutter', 'L']],
  burano2: [[272, 330, 38, 200, 'shutter', 'L'], [886, 250, 20, 65, 'light'], [1500, 130, 40, 180, 'shutter', 'L'], [88, 300, 28, 120, 'shutter', 'L']],
  workshop: [[762, 300, 40, 18, 'brick', [3,  6]], [1140, 378, 50, 50, 'brick', [0,  -5]], [80, 120, 40, 18, 'brick', [-3,  6]], [1255, 340, 40, 18, 'brick', [3,  6]]]
};
const BF_GOLD = {};
function bfGold() {
  if (BF_GOLD.c) return BF_GOLD.c; const im = E.IMG[P('magic/bf_y.webp')]; if (!im || !im.width) return null;
  const pad = 26, a = document.createElement('canvas'); a.width = im.width; a.height = im.height; const q = a.getContext('2d');
  q.drawImage(im, 0, 0); q.globalCompositeOperation = 'source-atop';
  const g = q.createLinearGradient(0, 0, im.width, im.height); g.addColorStop(0, 'rgba(255,253,225,.85)'); g.addColorStop(.45, 'rgba(255,214,70,.85)'); g.addColorStop(.7, 'rgba(255,246,185,.85)'); g.addColorStop(1, 'rgba(236,170,30,.85)');   /* 11/12: brighter gold */
  q.fillStyle = g; q.fillRect(0, 0, im.width, im.height);
  const c = document.createElement('canvas'); c.width = im.width + pad * 2; c.height = im.height + pad * 2; const z = c.getContext('2d');
  z.shadowColor = 'rgba(255,236,140,1)'; z.shadowBlur = 22; z.drawImage(a, pad, pad); z.shadowBlur = 0; z.drawImage(a, pad, pad);
  return (BF_GOLD.c = c);
}
/* a piece of the background with soft edges (works on every browser: the edge blur is made with a shadow, not a filter) */
function softCut(bg, x, y, w, h, f) {
  const kx = bg.width / 1672, ky = bg.height / 941, W2 = w + f * 2, H2 = h + f * 2, c = document.createElement('canvas'); c.width = W2; c.height = H2; const q = c.getContext('2d');
  q.drawImage(bg, (x - f) * kx, (y - f) * ky, W2 * kx, H2 * ky, 0, 0, W2, H2);
  const m = document.createElement('canvas'); m.width = W2; m.height = H2; const mq = m.getContext('2d');
  mq.shadowColor = '#000'; mq.shadowBlur = f; mq.shadowOffsetX = 4000; mq.fillRect(f * .9 - 4000, f * .9, w + f * .2, h + f * .2);
  q.globalCompositeOperation = 'destination-in'; q.drawImage(m, 0, 0); c.f = f; return c;
}
function goldBf(id) {
  const N = BFLY[id].map(([x, y, w, h, k, o]) => ({ x, y, w, h, k, o, cx: x + w / 2, cy: y + h / 2, ready: 0, open: -1, piece: null }));
  const sc = E.scenes[id], B = { st: 'off', t: 0, wait: 2.5 + Math.random() * 2, x: -80, y: 300, fx: 0, fy: 0, tx: 0, ty: 0, at: null, last: null, hold: 0, dur: 2, dir: 1, ghosts: [], gT: 0 };
  let dust = [], starsHere = 0, alive = true; const big = bigFx(id);
  E._bf = { B, N };   /* for tests only */
  const landAt = n => n.k === 'shutter' ? [n.cx, n.y + n.h * .42] : n.k === 'light' ? [n.cx, n.y + n.h * .3] : [n.cx, n.y + 2];
  const coverNow = () => { if (!TRICKS[id]) return false; const s = prankState(id); return (s.m === 'dark' || s.m === 'mist') && !s.done; };
  function flyTo(n, fromOff) {
    B.at = n; B.last = n; const [lx, ly] = landAt(n);
    if (fromOff) { const left = Math.random() < .5; B.x = left ? -60 : 1732; B.y = 120 + Math.random() * 300; }
    B.fx = B.x; B.fy = B.y; B.tx = lx; B.ty = ly; B.t = 0; B.st = 'fly'; B.dur = Math.max(1.4, Math.min(3, Math.hypot(lx - B.x, ly - B.y) / 420)); B.dir = lx > B.x ? 1 : -1;
  }
  function pickNook() { const free = N.filter(n => n !== B.last && !n.ready && n.open < 0); return free[Math.floor(Math.random() * free.length)] || N[0]; }
  function chime() { [1319, 1568, 1976, 2349].forEach((f, i) => E.tone(f, i * .07, .4, 'sine', .045)); }
  function openNook(n) {
    const bg = E.IMG[sc.bg]; if (!bg || !bg.width) return;
    if (!n.piece && n.k !== 'light') n.piece = softCut(bg, n.x, n.y, n.w, n.h, n.k === 'brick' ? 2 : 4);
    n.ready = 0; n.open = 0; n.gave = false;
    if (n.k === 'shutter') { E.tone(320, 0, .28, 'triangle', .045, 440); E.tone(460, .22, .18, 'triangle', .03, 380); }
    else if (n.k === 'brick') { E.tone(140, 0, .16, 'square', .04, 110); E.tone(170, .1, .12, 'square', .03, 130); }
    else chime();
  }
  function give(n) {
    n.gave = true; const r = rec(), x = n.cx, y = n.k === 'shutter' ? n.y + n.h * .35 : n.cy - 6;
    const star = starsHere < 2 && Math.random() < .3; if (star) starsHere++;
    big.start(bigPick(id), x, y); E.burst(x, y, 16, '#ffe27a'); if (star && E._itGift) E._itGift(x, y - 30, true);   /* v20c: a big gift, sometimes with a star */
    if (!r.bfOpen) { r.bfOpen = 1; E.save.store(); sayPip('wow'); E.say("Wow! There was a secret hiding here!", "우와! 여기에 비밀이 숨어 있었네!"); }
  }
  const ease = u => 1 - Math.pow(1 - u, 3);
  function openK(n) { const t = n.open; if (t < 0) return 0; if (t < .35) return ease(t / .35); if (t < 1.7) return 1; if (t < 2.1) return 1 - ease((t - 1.7) / .4); return 0; }
  /* the nook layer: under the fairy's prank layers (z -60) and over the tap toys (z -62) */
  const layer = { z: -61, y: -61,
    update(dt) { N.forEach(n => { if (n.ready) { n.ready += dt; if (n.ready > 16) { n.ready = 0; B.st = 'off'; B.t = 0; B.wait = 3 + Math.random() * 3; } }
      if (n.open >= 0) { n.open += dt; if (n.open > .3 && !n.gave) give(n); if (n.open > 2.1) { n.open = -1; B.st = 'off'; B.t = 0; B.wait = 5.5 + Math.random() * 2.5; } } }); },
    draw(t) { const c = E.ctx;
      N.forEach(n => { const k = openK(n);
        if (n.ready && !E.clean) { const a = .35 + .3 * Math.sin(t * 4), R0 = Math.max(n.w, n.h * .45) * .9 + 22, gy = n.k === 'shutter' ? n.cy : n.cy;
          c.save(); const g = c.createRadialGradient(n.cx, gy, 2, n.cx, gy, R0); g.addColorStop(0, `rgba(255,232,140,${a * .55})`); g.addColorStop(1, 'rgba(255,232,140,0)'); c.fillStyle = g; c.beginPath(); c.arc(n.cx, gy, R0, 0, 7); c.fill(); c.restore();
          const u = (t * .8) % 1; E.star(n.cx + n.w * .3, n.y + 4 - u * 18, 11 * Math.sin(u * Math.PI), 'rgba(255,248,205,.95)');
          const u2 = (t * .8 + .5) % 1; E.star(n.cx - n.w * .35, n.y + n.h * .6 - u2 * 18, 8 * Math.sin(u2 * Math.PI), 'rgba(255,240,170,.9)'); }
        if (k <= 0) return;
        if (n.k === 'light') { c.save(); c.globalCompositeOperation = 'lighter';
            const g = c.createRadialGradient(n.cx, n.cy, 4, n.cx, n.cy, n.h * .75); g.addColorStop(0, `rgba(255,205,110,${.55 * k})`); g.addColorStop(1, 'rgba(255,190,90,0)');
            c.fillStyle = g; c.fillRect(n.cx - n.h * .75, n.cy - n.h * .75, n.h * 1.5, n.h * 1.5);
            c.beginPath(); c.rect(n.x + 2, n.y + 2, n.w - 4, n.h - 4); c.clip(); c.fillStyle = `rgba(255,214,130,${.5 * k})`; c.fillRect(n.x, n.y, n.w, n.h); c.restore();
          for (let i = 0; i < 4; i++) { const u = (t * .5 + i / 4) % 1; E.star(n.cx + Math.sin(i * 2.3 + t) * n.w * .8, n.y + n.h * (1 - u), 6 * Math.sin(u * Math.PI) * k, 'rgba(255,240,190,.9)'); }
          return; }
        const p = n.piece; if (!p) return; const f = p.f;
        /* the gap behind the piece: dark with warm light inside */
        c.save(); c.beginPath(); c.rect(n.x, n.y, n.w, n.h); c.clip();
        c.fillStyle = `rgba(40,24,18,${.78 * k})`; c.fillRect(n.x, n.y, n.w, n.h);
        const g = c.createRadialGradient(n.cx, n.cy, 1, n.cx, n.cy, Math.max(n.w, n.h) * .6); g.addColorStop(0, `rgba(255,214,120,${.9 * k})`); g.addColorStop(1, `rgba(255,170,70,${.15 * k})`);
        c.fillStyle = g; c.fillRect(n.x, n.y, n.w, n.h); c.restore();
        c.save(); c.globalCompositeOperation = 'lighter'; const h2 = c.createRadialGradient(n.cx, n.cy, 2, n.cx, n.cy, Math.max(n.w, n.h * .5) * 1.1);
        h2.addColorStop(0, `rgba(255,200,100,${.35 * k})`); h2.addColorStop(1, 'rgba(255,200,100,0)'); c.fillStyle = h2; c.beginPath(); c.arc(n.cx, n.cy, Math.max(n.w, n.h * .5) * 1.1, 0, 7); c.fill(); c.restore();
        if (n.k === 'shutter') { const hx = n.o === 'R' ? n.x + n.w : n.x, sx = 1 - .3 * k;
          c.save(); c.translate(hx, 0); c.scale(sx, 1); c.translate(-hx, 0); c.drawImage(p, n.x - f, n.y - f); c.restore();
          const ex = n.o === 'R' ? hx - n.w * sx : hx + n.w * sx; c.save(); const sh = c.createLinearGradient(ex, 0, ex + (n.o === 'R' ? -10 : 10), 0);
          sh.addColorStop(0, `rgba(30,18,12,${.35 * k})`); sh.addColorStop(1, 'rgba(30,18,12,0)'); c.fillStyle = sh; c.fillRect(Math.min(ex, ex + (n.o === 'R' ? -10 : 10)), n.y, 10, n.h); c.restore(); }
        else { const [dx, dy] = n.o || [0, 5], s = 1 + .14 * k;
          c.save(); c.shadowColor = `rgba(30,18,12,${.45 * k})`; c.shadowBlur = 8; c.shadowOffsetY = 4 * k;
          c.translate(n.cx + dx * k, n.cy + dy * k); c.scale(s, s); c.drawImage(p, -n.w / 2 - f, -n.h / 2 - f); c.restore(); } }); } };
  /* the butterfly, its gold dust and taps (for the butterfly and the twinkling nook) */
  const fly = { z: 3010, y: 3010, noPhoto: true,   /* over the sky gull taps (z 3000): only where the butterfly or a twinkling nook is */
    update(dt) { if (!alive) return; B.t += dt; const rd = N.find(n => n.ready || n.open >= 0);
      if (B.st === 'off') { if (!rd && B.t > B.wait && !E.isBusy() && !coverNow()) flyTo(pickNook(), true); }
      else if (B.st === 'fly') { const u = Math.min(1, B.t / B.dur), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
        const mx = (B.fx + B.tx) / 2, my = Math.min(B.fy, B.ty) - 140;
        B.x = (1 - e) * (1 - e) * B.fx + 2 * (1 - e) * e * mx + e * e * B.tx; B.y = (1 - e) * (1 - e) * B.fy + 2 * (1 - e) * e * my + e * e * B.ty + Math.sin(B.t * 5) * 10 * (1 - u);
        if (Math.random() < dt * 14) dust.push({ x: B.x, y: B.y + 6, t: 0, life: .8, r: 4 + Math.random() * 3, vx: (Math.random() - .5) * 30, vy: 20 + Math.random() * 30 });
        if (u >= 1) { B.st = 'sit'; B.t = 0; B.hold = 8 + Math.random() * 3; } }
      else if (B.st === 'sit') { const r = rec();   /* the first time: Pip points it out as soon as nobody is talking (it waits on its nook till then) */
        if (!r.bfMet) { if (document.getElementById('bubble').style.display !== 'block') { r.bfMet = 1; E.save.store(); sayPip('wow'); B.t = 0; B.hold = 12;
            E.say("A golden butterfly! What's it trying to show us?", "황금 나비야! 우리에게 뭘 보여 주려는 걸까?"); } else B.t = Math.min(B.t, 2); } if (Math.random() < dt * 1.5) dust.push({ x: B.x + (Math.random() - .5) * 40, y: B.y - 10, t: 0, life: .9, r: 3 + Math.random() * 3, vx: 0, vy: -20 });
        if (B.t > B.hold) { B.fx = B.x; B.fy = B.y; flyTo(pickNook(), false); } }
      else if (B.st === 'flee') { B.vy -= 260 * dt; B.x += B.vx * dt; B.y += B.vy * dt + Math.sin(B.t * 8) * 40 * dt;
        for (let i = 0; i < 2; i++) dust.push({ x: B.x + (Math.random() - .5) * 16, y: B.y + (Math.random() - .5) * 16, t: 0, life: 1.1 + Math.random() * .5, r: 5 + Math.random() * 5, vx: (Math.random() - .5) * 40, vy: 30 + Math.random() * 40 });
        if ((B.gT += dt) > .06) { B.gT = 0; B.ghosts.push({ x: B.x, y: B.y, t: 0, ph: B.t }); }
        if (B.y < -120 || B.x < -150 || B.x > 1820) { B.st = 'gone'; B.t = 0; } }
      B.ghosts.forEach(g => g.t += dt); B.ghosts = B.ghosts.filter(g => g.t < .35);
      dust.forEach(d => { d.t += dt; d.x += d.vx * dt; d.y += d.vy * dt; }); dust = dust.filter(d => d.t < d.life); },
    draw(t) { const c = E.ctx, im = bfGold();
      dust.forEach(d => { const a = 1 - d.t / d.life; E.star(d.x, d.y, d.r * a, `rgba(255,${210 + Math.floor(30 * a)},110,${.95 * a})`); });
      if (!im || B.st === 'off' || B.st === 'gone') return;
      const sc0 = .15,   /* 11/12: as small as the other butterflies */ wing = B.st === 'sit' ? .55 + .45 * Math.abs(Math.cos(t * 1.9)) : .3 + .7 * Math.abs(Math.sin(t * (B.st === 'flee' ? 16 : 11)));
      const face = B.st === 'sit' ? 1 : (B.st === 'flee' ? (B.vx < 0 ? -1 : 1) : B.dir);
      const drawAt = (x, y, wg, al) => { c.save(); c.globalAlpha = al; c.translate(x, y); c.scale(sc0 * wg * face, sc0); c.drawImage(im, -im.width / 2, -im.height / 2); c.restore(); };
      B.ghosts.forEach(g => drawAt(g.x, g.y, .6, .32 * (1 - g.t / .35)));
      drawAt(B.x, B.y + (B.st === 'sit' ? Math.sin(t * 1.9) * 1.5 : 0), wing, 1);
      { const u = (t * .6) % 1; if (u < .3) E.star(B.x + (u - .15) * 120 * wing * face, B.y - 8, 9 * Math.sin(u / .3 * Math.PI), 'rgba(255,255,235,.95)'); } },   /* a glint runs over the wings */
    hit(x, y) { if ((B.st === 'sit' || B.st === 'fly') && Math.hypot(x - B.x, y - B.y) < 62) return true;
      return N.some(n => n.ready && x > n.x - 30 && x < n.x + n.w + 30 && y > n.y - 30 && y < n.y + n.h + 30); },
    tap(x, y) {
      if ((B.st === 'sit' || B.st === 'fly') && Math.hypot(x - B.x, y - B.y) < 62) {
        B.st = 'flee'; B.t = 0; B.vx = (B.x < 836 ? -1 : 1) * (160 + Math.random() * 80); B.vy = -120; B.gT = 0;
        [1760, 2093, 2637, 3136, 3520].forEach((f, i) => E.tone(f, i * .05, .3, 'sine', .04)); E.burst(B.x, B.y, 12, '#ffd96b');
        if (B.at) openNook(B.at); return; }   /* v20c (11/12, 또치님): one tap. The nook it sat on opens by itself */
      const n = N.find(n => n.ready && x > n.x - 30 && x < n.x + n.w + 30 && y > n.y - 30 && y < n.y + n.h + 30); if (n) openNook(n); } };
  E._bf.big = big;   /* for tests only */
  return [layer, fly, big.layer];
}
/* ---------- v19 (11/11): TAP TOYS ----------
   Little things cut out of each background (toys/<scene>.webp: the thing + the wall behind it, made by toys_make.py).
   They sit still. Tap one and it moves a little, then settles: swing (pictures, lamps, knockers), tilt + sparkle (masks),
   hop (hat, basket, a sleepy cat), wiggle (pots, vases), bob (boats). */
function toys(id) {
  const L = TOYS[id]; if (!L) return []; const atlas = () => E.IMG[P(`toys/${id}.webp`)];
  const SND = {
    shine: () => E.snd.sparkle(), boing: () => E.tone(260, 0, .3, 'sine', .09, 620), chime: () => { E.tone(1568, 0, .5, 'sine', .05); E.tone(2093, .06, .45, 'sine', .035); },
    paper: () => [0, 1, 2].forEach(i => E.tone(PR(1800, 2600), i * .05, .04, 'triangle', .02)), knock: () => { E.tone(190, 0, .07, 'square', .05); E.tone(170, .12, .07, 'square', .045); },
    leaf: () => [0, 1, 2].forEach(i => E.tone(PR(500, 900), i * .07, .09, 'sine', .025, PR(300, 500))), clink: () => { E.tone(2637, 0, .35, 'sine', .05); E.tone(3520, .02, .25, 'sine', .03); },
    meow: () => { E.tone(620, 0, .22, 'triangle', .06, 900); E.tone(900, .22, .3, 'triangle', .05, 560); }, water: () => { E.tone(260, 0, .25, 'sine', .07, 520); E.tone(520, .05, .2, 'sine', .04, 900); } };
  const DUR = { swing: 2.4, tilt: 2, hop: 1, wiggle: 1.3, bob: 2.6 };
  return L.map(([n, x, y, w, h, ay, mo, pv, snd, box]) => {
    const T = { t: -1, sp: [] };
    return { z: -62, y: -62, toy: n,   // under the fairy's prank layers (z -60), so a prank still covers them
      update(dt) { if (T.t >= 0) { T.t += dt; if (T.t > DUR[mo]) T.t = -1; } T.sp.forEach(s => s.t += dt); T.sp = T.sp.filter(s => s.t < .9); },
      draw() { const A = atlas(); if (!A || !A.width) return; const c = E.ctx;
        if (T.t >= 0) { const t = T.t; let rot = 0, dy = 0, sx = 1, sy = 1;
          if (mo === 'swing') rot = .16 * Math.sin(t * 8) * Math.exp(-t * 2);
          else if (mo === 'tilt') { rot = .22 * Math.sin(t * 6) * Math.exp(-t * 2.2); sx = sy = 1 + .06 * Math.exp(-t * 3); }
          else if (mo === 'wiggle') rot = .08 * Math.sin(t * 22) * Math.exp(-t * 3.5);
          else if (mo === 'bob') { dy = 6 * Math.sin(t * 5) * Math.exp(-t * 1.2); rot = .025 * Math.sin(t * 4) * Math.exp(-t * 1.2); }
          else if (mo === 'hop') { const H1 = Math.min(42, box[3] * .3); if (t < .42) { const u = t / .42; dy = -H1 * 4 * u * (1 - u); }
            else if (t < .52) { const u = (t - .42) / .1; sx = 1 + .08 * Math.sin(u * Math.PI); sy = 1 - .08 * Math.sin(u * Math.PI); }
            else if (t < .74) { const u = (t - .52) / .22; dy = -H1 * .3 * 4 * u * (1 - u); } }
          c.drawImage(A, w + 4, ay, w, h, x, y, w, h);
          c.save(); c.translate(pv[0], pv[1] + dy); c.rotate(rot); c.scale(sx, sy); c.drawImage(A, 0, ay, w, h, x - pv[0], y - pv[1], w, h); c.restore(); }
        T.sp.forEach(s => E.star(s.x, s.y - s.t * 30, 10 * Math.sin(s.t / .9 * Math.PI), 'rgba(255,248,200,.95)')); },
      hit(px, py) { return px > box[0] - 6 && px < box[0] + box[2] + 6 && py > box[1] - 6 && py < box[1] + box[3] + 6; },
      tap() { if (T.t >= 0 && T.t < .35) return; T.t = 0; (SND[snd] || SND.knock)();
        if (mo === 'tilt') for (let i = 0; i < 5; i++) T.sp.push({ x: box[0] + PR(0, box[2]), y: box[1] + PR(0, box[3] * .7), t: -i * .1 }); } };
  });
}

/* ---------- v17: THE LIVING BACKGROUND ----------
   Every scene keeps moving a little, using pictures we already have (gull, butterflies, boat, feather, pigeons, cat, lanterns).
   sway: [x0, y0, x1, y1, strength] parts of the background that sway in the breeze (laundry, hanging flowers). Drawn from the
         background itself in thin slices, more at the bottom than at the top. Laundry gets a gust now and then.
   sky:  gulls cross the sky now and then; tap the sky (top part) and a gull flies off from there.
   bf:   butterflies wander. Tap one and it flutters away.
   boat: [y, x0, x1] a little boat drifts back and forth on the water (only drawn where the water is).
   pig:  [[x, y], ...] pigeons walk and peck. Tap: they fly up and come back later.
   cat:  [y, x0, x1] a cat strolls across now and then.
   dust: [x0, y0, x1, y1] floating dust in the light (indoors). lamp: [[x, y], ...] warm lamp glow breathing.
   ember: [x, y] sparks rising from the furnace. feather: a feather drifts down sometimes.
   Water taps (scenes with water) make ripples. */
const WATER = {}, WATERR = {}, WATERF = {};   /* v20c: WATERR = water box [x0, y0, x1, y1], WATERF = is-water test (scenes not made with tourScene) */
const AMB = {
  sanmarco: { sky: 1, bf: 1, feather: 1 },
  orseolo: { sky: 1, feather: 1 },
  rio: { sky: 1, bf: 1 },
  murano: { sky: 1, bf: 2, pig: [[930, 880], [1060, 860]] },
  rialto: { sky: 1, bf: 2, boat: [770, 760, 1640], pig: [[520, 880], [640, 905]] },
  cafe: { sky: 1, bf: 1, boat: [640, 1330, 1660], pig: [[700, 880], [880, 900]] },
  market: { sky: 1, bf: 1, boat: [700, 1420, 1660], pig: [[820, 860], [1000, 890], [1160, 870]] },
  calle: { bf: 1, cat: [905, -150, 1850], pig: [[700, 870]], feather: 1 },
  bookshop: { dust: [380, 80, 1250, 760], lamp: [[680, 70], [1040, 150]] },
  campo: { sky: 1, bf: 2, cat: [905, -150, 1850] },
  burano: { sky: 1, bf: 2, boat: [700, 720, 1190] },
  burano2: { sky: 1, bf: 2, boat: [770, 160, 1050] },
  workshop: { dust: [500, 120, 1400, 760], ember: [262, 300] } };
function ambient(id) {
  const A = AMB[id] && Object.assign({}, AMB[id], { boat: 0, cat: 0 }), sc = E.scenes[id], out = [], img = k => E.IMG[P(k)];   /* v20f: no paper boat, no strolling cat (Ttochi) */
  const ok = im => im && im.width;
  // swaying laundry and flowers (behind everything else)
  if (A.sway) { const wob = A.sway.map(() => 0);   // v19 (11/11): still until tapped, then sways and settles
    const inR = (x, y) => A.sway.findIndex(([x0, y0, x1, y1]) => x > x0 && x < x1 && y > y0 && y < y1);
    out.push({ z: -63, y: -63, update(dt) { wob.forEach((w, j) => wob[j] = Math.max(0, w - dt * .4)); },
      hit(x, y) { return inR(x, y) >= 0; },
      tap(x, y) { const j = inR(x, y); if (j < 0) return; wob[j] = 1; [0, 1, 2].forEach(i => E.tone(PR(500, 900), i * .07, .09, 'sine', .025, PR(300, 500))); },
      draw(t) { const bg = E.IMG[sc.bg]; if (!ok(bg)) return; const c = E.ctx, kx = bg.width / 1672, ky = bg.height / 941;
        A.sway.forEach(([x0, y0, x1, y1, a], j) => { if (wob[j] <= 0) return; const h = y1 - y0, w = wob[j], amp = a * 2.6 * w * Math.min(1, (1 - w) * 8 + .15);
          for (let y = y0; y < y1; y += 3) { const k = (y - y0) / h, dx = Math.sin(t * 2.1 + y * .045 + j) * amp * k + Math.sin(t * 5.3 + y * .11) * amp * .25 * k;
            c.drawImage(bg, x0 * kx, y * ky, (x1 - x0) * kx, 3 * ky, x0 + dx, y, x1 - x0, 3); } }); } }); }
  // gulls in the sky
  if (A.sky) { const gs = []; let next = PR(2, 6);
    const spawn = (x, y, dir) => gs.push({ x, y, dir, t: 0, s: PR(.16, .24), vy: PR(-12, 12) });
    out.push({ z: 3000, y: 3000, update(dt) { next -= dt; if (next < 0) { next = PR(7, 14); const d = Math.random() < .5 ? 1 : -1; spawn(d > 0 ? -80 : 1750, PR(50, 200), d); }
        gs.forEach(g => { g.t += dt; g.x += g.dir * 170 * dt; g.y += g.vy * dt + Math.sin(g.t * 2) * 8 * dt; }); for (let i = gs.length - 1; i >= 0; i--) if (gs[i].x < -200 || gs[i].x > 1900) gs.splice(i, 1); },
      draw(t) { const im = img('magic/gull.webp'); if (!ok(im)) return; const c = E.ctx; gs.forEach(g => { const f = .55 + .45 * Math.abs(Math.sin(g.t * 7)); c.save(); c.translate(g.x, g.y); c.scale(g.dir * g.s, g.s * f); c.drawImage(im, -im.width / 2, -im.height / 2); c.restore(); }); },
      hit(x, y) { return y < 210 && x > 560; }, tap(x, y) { spawn(x, y, x < 836 ? -1 : 1); E.sfx.or('seagull', () => { E.tone(1400, 0, .12, 'triangle', .05, 1700); E.tone(1300, .14, .1, 'triangle', .04, 1600); }); } }); }
  // butterflies
  for (let i = 0; i < (A.bf || 0); i++) { const k = (BFLY[id] ? ['bf_o', 'bf_b'] : ['bf_o', 'bf_b', 'bf_y'])[Math.floor(PR(0, BFLY[id] ? 2 : 3))], b = { x: PR(200, 1200), y: PR(380, 760), tx: 0, ty: 0, t: PR(0, 9), away: 0 };
    const tgt = () => { b.tx = PR(150, 1250); b.ty = PR(330, 780); }; tgt();
    out.push({ z: 2900, y: 2900, update(dt) { b.t += dt; if (b.away > 0) { b.away -= dt; b.y -= 160 * dt; b.x += Math.sin(b.t * 3) * 60 * dt; if (b.away <= 0) { b.x = PR(200, 1200); b.y = 980; tgt(); } return; }
        const dx = b.tx - b.x, dy = b.ty - b.y, d = Math.hypot(dx, dy); if (d < 20) tgt(); else { b.x += dx / d * 55 * dt; b.y += dy / d * 55 * dt + Math.sin(b.t * 4) * 30 * dt; } },
      draw() { const im = img(`magic/${k}.webp`); if (!ok(im)) return; const c = E.ctx, f = .25 + .75 * Math.abs(Math.sin(b.t * 9)), s = .14; c.save(); c.translate(b.x, b.y); c.scale(s * f * (b.tx < b.x ? -1 : 1), s); c.drawImage(im, -im.width / 2, -im.height / 2); c.restore(); },
      hit(x, y) { return b.away <= 0 && Math.hypot(x - b.x, y - b.y) < 45; }, tap() { b.away = 6; E.tone(1700, 0, .08, 'sine', .04, 2200); } }); }
  // a little boat on the water
  if (A.boat) { const [by, x0, x1] = A.boat, w = WATER[id], b = { x: PR(x0, x1), dir: 1, t: 0 };
    out.push({ z: -40, y: -40, update(dt) { b.t += dt; b.x += b.dir * 28 * dt; if (b.x > x1) b.dir = -1; if (b.x < x0) b.dir = 1; },
      draw() { const im = img('magic/boat.webp'); if (!ok(im) || (w && !w(b.x, by))) return; const c = E.ctx, s = .3, bob = Math.sin(b.t * 2) * 3;
        c.save(); c.translate(b.x, by + bob); c.rotate(Math.sin(b.t * 1.6) * .03); c.scale(s * -b.dir, s); c.drawImage(im, -im.width / 2, -im.height); c.restore(); } }); }
  // pigeons
  (A.pig || []).forEach(([hx, hy]) => { const p = { x: hx, y: hy, hx, hy, st: 'idle', t: PR(0, 4), flip: Math.random() < .5, a: 1, vx: 0, vy: 0, s: .55 + (hy - 700) / 900 };
    out.push({ get y() { return p.st === 'idle' ? p.y : 2500; }, update(dt) { p.t += dt;
        if (p.st === 'idle') { if (p.t % 5 < 1.5) { p.x += (p.flip ? -1 : 1) * 7 * dt; if (Math.abs(p.x - p.hx) > 40) p.flip = p.x > p.hx; } }
        else if (p.st === 'fly') { p.x += p.vx * dt; p.y += p.vy * dt; p.vy -= 20 * dt; if (p.t > 2.5) p.a = Math.max(0, p.a - dt); if (p.t > 9) { p.st = 'idle'; p.t = 0; p.a = 1; p.x = p.hx; p.y = p.hy; } } },
      draw() { const ph = p.t % 5, k = p.st === 'fly' ? ['pf', Math.floor(p.t * 7) % 2] : ph < 1.5 ? ['pw', Math.floor(p.t * 4) % 3] : ['pp', Math.floor(p.t * 2) % 2];
        p.box = E.spr(P(`${k[0]}_${k[1]}.webp`), p.x, p.y, p.s, { flip: p.flip, alpha: p.a, shadow: p.st !== 'fly' }); },
      hit(x, y) { return p.st === 'idle' && Math.hypot(p.x - x, p.y - 25 - y) < 55; },
      tap() { p.st = 'fly'; p.t = 0; p.vx = (Math.random() < .5 ? -1 : 1) * PR(90, 160); p.flip = p.vx < 0; p.vy = PR(-200, -150); [0, 1, 2, 3, 4].forEach(i => E.tone(900 + Math.random() * 500, i * .04, .05, 'square', .02)); } }); });
  // a cat strolls by
  if (A.cat) { const [cy, x0, x1] = A.cat, ct = { x: x0, t: 0, wait: PR(6, 15), dir: 1 };
    out.push({ get y() { return cy; }, update(dt) { if (ct.wait > 0) { ct.wait -= dt; return; } ct.t += dt; ct.x += ct.dir * 85 * dt;
        if ((ct.dir > 0 && ct.x > x1) || (ct.dir < 0 && ct.x < x0)) { ct.wait = PR(18, 30); ct.dir *= -1; } },
      draw() { if (ct.wait > 0) return; E.spr(P('cat_2.webp'), ct.x, cy - Math.abs(Math.sin(ct.t * 9)) * 5, .8, { flip: ct.dir < 0 }); } }); }
  // indoor dust and lamps, furnace embers, a drifting feather
  if (A.dust) { const [x0, y0, x1, y1] = A.dust, ms = Array.from({ length: 34 }, () => ({ x: PR(x0, x1), y: PR(y0, y1), p: PR(0, 7), v: PR(4, 12), r: PR(1.2, 3) }));
    out.push({ z: 2800, y: 2800, update(dt) { ms.forEach(m => { m.y -= m.v * dt; m.x += Math.sin(E.time() * .6 + m.p) * 6 * dt; if (m.y < y0) { m.y = y1; m.x = PR(x0, x1); } }); },
      draw(t) { const c = E.ctx; c.save(); ms.forEach(m => { c.globalAlpha = .35 + .35 * Math.sin(t * 1.5 + m.p); c.fillStyle = '#fff6d0'; c.beginPath(); c.arc(m.x, m.y, m.r, 0, 7); c.fill(); }); c.restore(); } }); }
  if (A.lamp) out.push({ z: -50, y: -50, draw(t) { const c = E.ctx; A.lamp.forEach(([x, y], i) => { const a = .22 + .08 * Math.sin(t * 2.3 + i) + .03 * Math.sin(t * 13 + i);
      const g = c.createRadialGradient(x, y, 5, x, y, 190); g.addColorStop(0, `rgba(255,220,140,${a})`); g.addColorStop(1, 'rgba(255,200,120,0)'); c.fillStyle = g; c.fillRect(x - 190, y - 190, 380, 380); }); } });
  if (A.ember) { const [ex, ey] = A.ember, es = [];
    out.push({ z: 2800, y: 2800, update(dt) { if (Math.random() < dt * 6) es.push({ x: ex + PR(-40, 40), y: ey + PR(-10, 30), vx: PR(-15, 15), vy: PR(-70, -30), life: 1 });
        es.forEach(e => { e.x += e.vx * dt; e.y += e.vy * dt; e.life -= dt * .45; }); for (let i = es.length - 1; i >= 0; i--) if (es[i].life <= 0) es.splice(i, 1); },
      draw() { const c = E.ctx; c.save(); es.forEach(e => { c.globalAlpha = e.life; c.fillStyle = e.life > .5 ? '#ffd27a' : '#ff8a3d'; c.beginPath(); c.arc(e.x, e.y, 2.5, 0, 7); c.fill(); }); c.restore(); } }); }
  if (A.feather) { const f = { x: 0, y: -100, t: 0, wait: PR(8, 16) };
    out.push({ z: 2950, y: 2950, update(dt) { if (f.wait > 0) { f.wait -= dt; if (f.wait <= 0) { f.x = PR(200, 1300); f.y = -60; f.t = 0; } return; } f.t += dt; f.y += 45 * dt; f.x += Math.sin(f.t * 1.5) * 50 * dt; if (f.y > 980) f.wait = PR(15, 28); },
      draw() { if (f.wait > 0) return; const im = img('magic/feather.webp'); if (!ok(im)) return; const c = E.ctx, s = .16; c.save(); c.translate(f.x, f.y); c.rotate(Math.sin(f.t * 1.5) * .6); c.scale(s, s); c.drawImage(im, -im.width / 2, -im.height / 2); c.restore(); } }); }
  // ripples where the water is tapped
  if (WATER[id]) { const rs = [], w = WATER[id];
    out.push({ z: -45, y: -45, update(dt) { rs.forEach(r => r.t += dt); for (let i = rs.length - 1; i >= 0; i--) if (rs[i].t > 1.6) rs.splice(i, 1); },
      draw() { const c = E.ctx; c.save(); rs.forEach(r => { for (let k = 0; k < 3; k++) { const tt = r.t - k * .25; if (tt < 0) continue; c.globalAlpha = Math.max(0, .8 - tt * .55); c.strokeStyle = '#ffffff'; c.lineWidth = 3;
          c.beginPath(); c.ellipse(r.x, r.y, 12 + tt * 70, 4 + tt * 22, 0, 0, 7); c.stroke(); } }); c.restore(); },
      hit(x, y) { return w(x, y); }, tap(x, y) { rs.push({ x, y, t: 0 }); E.tone(260, 0, .25, 'sine', .07, 520); E.tone(520, .05, .2, 'sine', .04, 900); } }); }
  return out;
}
function treasure(k, x, y, s, rot) {
  return { x, y, z: -1, box: null,
    draw(t) { if (rec().bag.includes(k)) { this.box = null; return; }
      const c = E.ctx, ph = (x * 7 + y) % 6; c.save();                           // soft warm glow so it can be spotted
      const g = c.createRadialGradient(x, y - 30, 3, x, y - 30, 70); g.addColorStop(0, `rgba(255,236,170,${.45 + .2 * Math.sin(t * 2.2 + ph)})`); g.addColorStop(1, 'rgba(255,236,170,0)');
      c.fillStyle = g; c.beginPath(); c.arc(x, y - 30, 70, 0, 7); c.fill();
      const lc = litCopy(E.IMG[P(`tr_${k}.webp`)], 'tr' + k, null, 'rgba(255,240,190,.95)', 14);
      this.box = lc ? E.spr(lc, x, y + lc.pad * s, s, { shadow: false, rot }) : null; c.restore();
      if (this.box) { const b = this.box; this.box = { x: b.x - 10, y: b.y - 10, w: b.w + 20, h: b.h + 20 }; }
      if ((t * .4 + ph) % 3 < .5) E.star(x + 22, y - 50, 9 * Math.sin(((t * .4 + ph) % 3) * Math.PI * 2), 'rgba(255,250,220,.95)');
      if (hideT > 15) E.glow(x, y - 30, 50, 34, .4); },
    hit(px, py) { return this.box && E.hitBox(this.box, px, py, 12); },
    tap() { const r = rec(); if (r.bag.includes(k)) return; r.bag.push(k); E.save.store();
      E.sfx.or('treasure', () => { E.snd.pop(); E.tone(1200, .1, .2, 'triangle', .08); }); if (k === 'key') setTimeout(() => E.sfx.play('key'), 450); E.burst(x, y - 30, 14, '#ffd36b'); sayPip('happy'); const T = TR(k);
      E.toast(`Treasure! ${r.bag.length}/${TREASURE.length} · 보물을 찾았어!`);
      const L = [[`Ooh, ${T[1]}! Into our treasure box it goes.`, `오, ${T[2]}! 보물 상자에 쏙 넣자.`]];
      if (!E.save.data.seen.pouch) { E.save.data.seen.pouch = 1; E.save.store(); L.push(["Tap the Treasure box button at the top to see our treasures.", "위에 있는 '보물 상자' 버튼을 누르면 모은 보물을 볼 수 있어."]); }
      if (k === 'key') L.push(["Every treasure we find goes into our box. And now we have the key to open it!", "우리가 찾은 보물은 모두 상자에 들어가. 이제 열쇠도 찾았으니 열어 볼 수 있어!"]);   // v20 (11/12)
      if (allTreasure(r)) L.push(["That's all eight treasures! They're all waiting in our treasure box.", "보물 여덟 개를 다 찾았어! 모두 비밀의 방 보물 상자에서 기다리고 있어."]);
      E.talk(L); } };
}
/* v19 (11/11): VENICE TREASURE BOX. Shows in the cabinet's bottom row while all 8 treasures are in the pouch. Tap: the brass key opens it. */
const allTreasure = c => TREASURE.every(T => (c.bag || []).includes(T[0]));
const CHEST = { x: 637, y: 600, bottom: 638 };
let chestT = -1;
function ensureChest() { const items = E.save.data.room.items || (E.save.data.room.items = []), i = items.findIndex(q => q.id === 'it-chest'); if (i >= 0) { items.splice(i, 1); E.save.store(); } }   // v20: the v19 cabinet chest is gone (shared box on the floor now)
E.items = E.items || {};
E.items['it-chest-v19'] = {
  draw(c, it, t) { if (!allTreasure(rec())) return; it.x = CHEST.x; it.y = CHEST.y;
    const k = chestT < 0 ? 0 : (E.time() - chestT), open = chestT >= 0 && k > .75 && k < 6, im = E.IMG[P(open ? 'chest_open.webp' : 'chest_closed.webp')];
    if (im && im.width) { const s = open ? .3 : .3, w = im.width * s, h = im.height * s; c.drawImage(im, CHEST.x - w / 2, CHEST.bottom - h, w, h); }
    if (chestT >= 0 && k < .8) { const key = E.IMG[P('tr_key.webp')], u = E.ease(Math.min(1, k / .6));   // the key flies into the keyhole and turns
      if (key && key.width) { const s = .22, x = CHEST.x + 120 * (1 - u), y = CHEST.bottom - 36 - 160 * (1 - u); c.save(); c.translate(x, y); c.rotate(-1.2 * (1 - u) + (k > .6 ? (k - .6) * 6 : 0)); c.drawImage(key, -key.width * s / 2, -key.height * s / 2, key.width * s, key.height * s); c.restore(); } }
    if (chestT >= 0 && k > 6) chestT = -1; },
  line() { if (chestT < 0 || E.time() - chestT > 2) { chestT = E.time(); E.tone(900, 0, .1, 'square', .04); E.tone(700, .55, .12, 'square', .05);
      setTimeout(() => { E.snd.magic(); E.burst(CHEST.x, CHEST.y - 20, 26, '#ffd36b'); }, 760); setTimeout(chestPanel, 1500); }
    return ["Our old brass key opens the Venice treasure box!", "오래된 놋쇠 열쇠로 베네치아 보물 상자를 열자!"]; }
};
{ const sc = E.scenes.room, old = sc && sc.enter; if (sc) sc.enter = function (a) { chestT = -1; ensureChest(false); return old.call(this, a); }; }
function chestPanel() {
  let pn = document.getElementById('chestbox');
  if (!pn) { pn = document.createElement('div'); pn.id = 'chestbox'; pn.className = 'panel'; document.getElementById('stage').appendChild(pn); }
  const cells = TREASURE.map(T => `<figure class="tr"><img src="${E.url(P('tr_' + T[0] + '.webp'))}" alt=""><figcaption>${T[1].replace(/^an? /, '')}<span class="ko">${T[2]}</span></figcaption></figure>`).join('');
  pn.innerHTML = `<div class="card"><h1>Venice Treasure Box<span class="ko">베네치아 보물 상자</span></h1>
    <p>Every treasure we found in Venice is safe in here.<span class="ko">베네치아에서 찾은 보물이 모두 여기 들어 있어.</span></p>
    <div class="grid">${cells}</div><button class="big soft" id="chestX">Close</button></div>`;
  pn.querySelector('#chestX').onclick = () => { pn.style.display = 'none'; E.snd.tap(); };
  pn.style.display = 'flex';
}
/* treasure pouch panel (keep or let go) */
function pouchPanel() {
  let pn = document.getElementById('pouch');
  if (!pn) { pn = document.createElement('div'); pn.id = 'pouch'; pn.className = 'panel'; document.getElementById('stage').appendChild(pn); }
  const r = rec(), all = FOG_ALL();
  const cells = TREASURE.map(T => r.bag.includes(T[0])
    ? `<figure class="tr"><img src="${E.url(P('tr_' + T[0] + '.webp'))}" alt="" data-m="${T[0]}" title="Tap for magic"><figcaption>${T[1]}<span class="ko">${T[2]}</span></figcaption><button data-k="${T[0]}">Let it go<small>놓아주기</small></button></figure>`
    : `<figure class="tr empty"><div>?</div><figcaption>Still hiding<span class="ko">아직 숨어 있어</span></figcaption></figure>`).join('');
  pn.innerHTML = `<div class="card"><h1>Pip's Treasure Box<span class="ko">핍의 보물 상자</span></h1>
    <div class="magic"><img src="${E.url(P('fog1.webp'))}" alt=""><div><b>Fog drops ready for magic: ${fogAvail()}</b><span class="ko">마법에 쓸 수 있는 안개방울 ${fogAvail()}개</span>
    <small>Magic ingredients for keeping the secret room invisible.</small><small class="ko">비밀의 방을 안 보이게 지켜 주는 마법 재료야.</small></div>
    <div class="st"><b>★ ${r.stars}</b><span class="ko">베네치아의 별</span></div></div>
    <h2>Treasures ${r.bag.length}/${TREASURE.length}<span class="ko">보물</span></h2><div class="grid">${cells}</div>
    <p class="note">Let a treasure go and it goes back to its hiding place. You can find it again!<span class="ko">보물을 놓아주면 원래 숨어 있던 곳으로 돌아가. 다시 찾을 수 있어!</span></p>
    <button class="big soft" id="pouchX">Close</button></div>`;
  pn.querySelectorAll('button[data-k]').forEach(b => b.onclick = () => { const k = b.dataset.k; r.bag = r.bag.filter(q => q !== k); ensureChest(false); E.save.store(); E.snd.tap();
    const T = TR(k), sc = E.scenes[T[3]]; E.toast(`Back to ${sc.title[0]}! · ${sc.title[1]}(으)로 돌아갔어!`); pouchPanel(); });
  pn.querySelectorAll('img[data-m]').forEach(im => im.onclick = () => { E.audio(); trMagic(im.dataset.m, im, null); });   // v20
  pn.querySelector('#pouchX').onclick = () => { pn.style.display = 'none'; E.sfx.play('close'); };
  pn.style.display = 'flex';
}

/* v20 (11/12): VENICE TREASURES in the shared treasure box + a little magic for each treasure.
   Found treasures go to the box (same list as the pouch). Let one go and it hides again: no box, no magic, until found again.
   Tap a treasure picture in the box or the pouch: 2 to 3 seconds of magic, code only (no new pictures). Lines: Jaechi v20 (11/11). */
const TR_INFO = {   // short notes shown in the box (Claude drafts, Jaechi to check)
  marble: ["Murano glassmakers have made glass for hundreds of years.", "무라노 유리 장인들은 수백 년 동안 유리를 만들어 왔어."],
  lace: ["Burano lace is made by hand, one tiny stitch at a time.", "부라노 레이스는 바늘과 실로 한 땀 한 땀 만들어."],
  feather: ["Lots of pigeons live around St. Mark's Square.", "산마르코 광장 둘레에는 비둘기가 많이 살아."],
  key: ["This old key opens our treasure box!", "이 오래된 열쇠로 우리 보물 상자를 열어!"],
  postcard: ["Venice is built on more than a hundred little islands.", "베네치아는 작은 섬 100개가 넘게 모여 생긴 도시야."],
  button: ["A gondolier stands at the back and rows with one oar.", "곤돌라 사공은 배 뒤쪽에 서서 노 하나로 저어."],
  shell: ["Venice sits in a wide, shallow lagoon connected to the sea.", "베네치아는 바다와 이어진 넓고 얕은 석호에 있어."],
  bell: ["Burano's bell tower leans a little to one side.", "부라노 종탑은 한쪽으로 살짝 기울어 있어."]
};
const TR_LINE = {
  marble: ["A tiny rainbow inside!", "안에 작은 무지개가 있어!"],
  lace: ["The lace is blooming!", "레이스에서 꽃이 피어나!"],
  feather: ["Look! It's floating up, up, up!", "봐! 둥실둥실 떠올라!"],
  postcard: ["A postcard from Venice!", "베네치아에서 온 엽서야!"],
  button: ["Look at those ripples!", "동그란 물결을 봐!"],
  shell: ["Can you hear the sea?", "바다 소리가 들리니?"],
  bell: ["What a magical little bell!", "정말 마법 같은 작은 방울이야!"],
  key: ["Click! A key full of secrets!", "찰칵! 비밀이 가득한 열쇠네!"]
};
const trBusy = new WeakSet();
function trMagic(k, im, sayEl) {
  if (!im || trBusy.has(im)) return; trBusy.add(im); setTimeout(() => trBusy.delete(im), 2600);
  const r = rec(); if (!r.trSeen) r.trSeen = [];
  if (!r.trSeen.includes(k)) { r.trSeen.push(k); E.save.store(); const L = TR_LINE[k];   // the line comes only the first time
    if (sayEl) sayEl.innerHTML = `${L[0]}<span class="ko">${L[1]}</span>`; if (E.voice) E.voice.speak(L[0], 'pip'); }
  const P0 = E.pfx.at(im), X = P0.x, Y = P0.y, U = Math.max(P0.w, P0.h) / 60, T = E.tone, rnd = E.rnd;   // U: 1 unit = 1% of the picture width
  const anim = (frames, ms, o = {}) => im.animate(frames, Object.assign({ duration: ms, easing: 'ease-in-out' }, o));
  const star = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); for (let i = 0; i < 10; i++) { const rr = i % 2 ? r * .45 : r, a = -Math.PI / 2 + i * Math.PI / 5; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.fill(); };
  const twinkle = (n, col = 'rgba(255,240,170,1)') => { for (let i = 0; i < n; i++) E.pfx.add({ x: X + rnd(-60, 60) * U, y: Y + rnd(-50, 50) * U, t: -rnd(0, .8), life: .7,
    draw(c, q, p) { c.globalAlpha = Math.sin(q * Math.PI); star(c, p.x, p.y, 7 * U + 3, col); } }); };
  if (k === 'marble') { anim([{ transform: 'rotate(0)' }, { transform: 'rotate(720deg)' }], 1600);
    for (let i = 0; i < 16; i++) { const h = i * 23 % 360; E.pfx.add({ x: X, y: Y, vx: rnd(-90, 90) * U, vy: -rnd(90, 160) * U, g: 260 * U, t: -i * .07, life: 1.3,
      draw(c, q, p) { c.globalAlpha = 1 - q; c.fillStyle = `hsl(${h},90%,65%)`; c.beginPath(); c.arc(p.x, p.y, 5 * U + 2, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.arc(p.x - 1.5 * U, p.y - 1.5 * U, 1.6 * U + 1, 0, 7); c.fill(); } }); }
    [0, 1, 2, 3, 4, 5].forEach(i => T(900 + i * 140, i * .1, .14, 'sine', .06)); }
  if (k === 'lace') { anim([{ transform: 'scale(1)' }, { transform: 'scale(1.18)', offset: .4 }, { transform: 'scale(1)' }], 1800);
    for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283, d = rnd(45, 70) * U; E.pfx.add({ x: X + Math.cos(a) * d, y: Y + Math.sin(a) * d * .8, t: -i * .16, life: 1.5,
      draw(c, q, p) { const s = (q < .4 ? q / .4 : 1) * (7 * U + 4); c.globalAlpha = q < .7 ? 1 : (1 - q) / .3; c.translate(p.x, p.y); c.rotate(q * 1.5);
        c.fillStyle = 'rgba(255,250,252,.97)'; c.strokeStyle = 'rgba(214,140,170,.95)'; c.lineWidth = 1.6; c.shadowColor = 'rgba(160,90,120,.35)'; c.shadowBlur = 4;
        for (let j = 0; j < 5; j++) { c.rotate(1.2566); c.beginPath(); c.ellipse(0, -s * .6, s * .35, s * .6, 0, 0, 7); c.fill(); c.stroke(); }
        c.fillStyle = '#f4d28a'; c.beginPath(); c.arc(0, 0, s * .25, 0, 7); c.fill(); } }); }
    [660, 880, 990].forEach((f, i) => T(f, i * .22, .3, 'sine', .05)); }
  if (k === 'feather') { anim([{ transform: 'translate(0,0) rotate(0)' }, { transform: 'translate(0,-60%) rotate(-14deg)', offset: .3 }, { transform: 'translate(12%,-40%) rotate(12deg)', offset: .55 },
      { transform: 'translate(-8%,-18%) rotate(-8deg)', offset: .8 }, { transform: 'translate(0,0) rotate(0)' }], 2600);
    for (let i = 0; i < 6; i++) T(rnd(1300, 1700), .05 + i * .05, .04, 'square', .02);   // soft flaps
    T(420, .5, .2, 'sine', .07, 360); T(380, .78, .32, 'sine', .07, 320); twinkle(6); }   // coo-coo
  if (k === 'postcard') { anim([{ transform: 'translate(0,0)' }, { transform: 'translate(0,0)', offset: .38 }, { transform: 'translate(0,4%)', offset: .42 }, { transform: 'translate(0,0)', offset: .5 }, { transform: 'translate(0,0)' }], 2000);
    E.pfx.add({ x: X + 18 * U, y: Y - 8 * U, life: 2.2, draw(c, q, p) {   // a round travel stamp with a little gondola and a star, no letters
      const s = q < .18 ? 2.2 - 1.2 * (q / .18) : 1, R = 22 * U * s; c.globalAlpha = q < .18 ? q / .18 * .9 : q > .8 ? (1 - q) / .2 * .9 : .9; c.translate(p.x, p.y); c.rotate(-.25);
      c.strokeStyle = '#b8413a'; c.lineWidth = 2.2 * U * s; c.beginPath(); c.arc(0, 0, R, 0, 7); c.stroke(); c.lineWidth = 1 * U * s; c.beginPath(); c.arc(0, 0, R * .78, 0, 7); c.stroke();
      c.beginPath(); c.moveTo(-R * .5, R * .12); c.quadraticCurveTo(0, R * .42, R * .52, R * .02); c.moveTo(R * .4, R * .02); c.lineTo(R * .56, -R * .16); c.lineWidth = 2 * U * s; c.stroke();
      star(c, 0, -R * .3, R * .22, '#b8413a'); } });
    setTimeout(() => { T(140, 0, .18, 'square', .1, 70); twinkle(8); }, 760); }
  if (k === 'button') { anim([{ transform: 'rotateY(0)' }, { transform: 'rotateY(1080deg)' }], 1500, { easing: 'ease-out' });
    for (let i = 0; i < 3; i++) E.pfx.add({ x: X, y: Y + 40 * U, t: -.3 - i * .35, life: 1.3, draw(c, q, p) { c.globalAlpha = .9 * (1 - q); c.strokeStyle = 'rgba(120,200,235,1)'; c.lineWidth = 2.4 * U;
      c.beginPath(); c.ellipse(p.x, p.y, (12 + 70 * q) * U, (4 + 20 * q) * U, 0, 0, 7); c.stroke(); } });
    [0, 1, 2].forEach(i => T(260 + i * 40, .3 + i * .35, .3, 'sine', .07, 520)); }
  if (k === 'shell') { anim([{ transform: 'rotate(0)' }, { transform: 'rotate(-8deg)' }, { transform: 'rotate(8deg)' }, { transform: 'rotate(-6deg)' }, { transform: 'rotate(0)' }], 1400);
    for (let i = 0; i < 14; i++) E.pfx.add({ x: X + rnd(-30, 30) * U, y: Y - 10 * U, vy: -rnd(40, 80) * U, t: -i * .14, life: 1.6, ph: rnd(0, 6),
      draw(c, q, p) { const x = p.x + Math.sin(q * 8 + p.ph) * 5 * U; c.globalAlpha = 1 - q; c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 1.4; c.fillStyle = 'rgba(180,225,255,.35)';
        c.beginPath(); c.arc(x, p.y, (3 + 3 * q) * U + 2, 0, 7); c.fill(); c.stroke(); } });
    [0, .7, 1.4].forEach(t => { T(160, t, 1.1, 'sine', .05, 90); T(240, t + .1, .9, 'triangle', .015, 120); }); }   // soft waves
  if (k === 'bell') { im.style.transformOrigin = '50% 10%'; anim([{ transform: 'rotate(0)' }, { transform: 'rotate(22deg)' }, { transform: 'rotate(-18deg)' }, { transform: 'rotate(12deg)' }, { transform: 'rotate(-6deg)' }, { transform: 'rotate(0)' }], 1800);
    [0, .35, .7].forEach(t => { T(1568, t, .5, 'sine', .07); T(2093, t, .35, 'sine', .03); });
    for (let i = 0; i < 8; i++) { const ch = i % 2 ? '♪' : '♫'; E.pfx.add({ x: X + rnd(-40, 40) * U, y: Y, vy: -rnd(50, 90) * U, vx: rnd(-20, 20) * U, t: -i * .15, life: 1.5,
      draw(c, q, p) { c.globalAlpha = 1 - q; c.fillStyle = '#e0a520'; c.font = `bold ${Math.round(14 * U + 8)}px sans-serif`; c.textAlign = 'center'; c.fillText(ch, p.x, p.y); } }); } twinkle(5); }
  if (k === 'key') { anim([{ transform: 'rotate(0)' }, { transform: 'rotate(360deg)', offset: .7 }, { transform: 'rotate(350deg)', offset: .8 }, { transform: 'rotate(360deg)' }], 1300);
    setTimeout(() => { T(900, 0, .08, 'square', .06); T(620, .07, .1, 'square', .06); twinkle(6, 'rgba(255,215,120,1)'); }, 900); }
}
E.TBOX.list.push({ id: 'it', name: ['Venice', '베네치아'], keyImg: P('tr_key.webp'),
  items: () => { const r = rec(); return TREASURE.map(T => ({ k: T[0], en: T[1].replace(/^an? /, ''), ko: T[2], info: TR_INFO[T[0]], img: P('tr_' + T[0] + '.webp'), has: r.bag.includes(T[0]) })); },
  unlocked: () => rec().bag.includes('key'),
  magic: trMagic });

(function addPouchButton() {
  const add = () => { const tools = document.getElementById('tools'); if (!tools || document.getElementById('tPouch')) return;
    const b = document.createElement('button'); b.id = 'tPouch'; b.textContent = 'Treasure box 보물 상자'; b.onclick = () => { E.audio(); E.sfx.or('open', E.snd.tap); pouchPanel(); };
    tools.insertBefore(b, document.getElementById('tCam')); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();
})();

/* v18 (11/10): PICTURE PUZZLE from the map (boxes/puzzle_v1.js). Only places we visited (r.been) are open.
   First finish of each size gives 1 / 2 / 3 stars. A size already finished costs 2 stars (back with ✕). r.puz = { place: bitmask }, this browser only. */
const PUZ_PLACES = ['sanmarco', 'calle', 'bookshop', 'campo', 'orseolo', 'rialto', 'cafe', 'market', 'rio', 'murano', 'workshop', 'burano', 'burano2'];
function playPuzzle() {
  const r = rec(); if (!r.puz) r.puz = {}; let paidNow = false;
  const places = PUZ_PLACES.map(id => { const t = (E.scenes[id] && E.scenes[id].title) || [id, id];
    return { id, en: t[0], ko: t[1], bg: P(id + '_bg.webp'), open: (r.been || []).includes(id), done: r.puz[id] | 0 }; });
  E.playBox('puzzle', { places, stars: () => rec().stars | 0,
    tryStart(id, k) { const q = rec(); paidNow = 0; if (!((q.puz[id] | 0) & (1 << k))) return 'free'; const cost = k >= 3 ? 3 : PLAY_COST;   // v19: hard (k 3..5) costs 3
      if ((q.stars | 0) < cost) return 'need'; q.stars -= cost; E.save.store(); paidNow = cost; return 'paid'; },
    refund() { if (!paidNow) return; const n = paidNow; paidNow = 0; const q = rec(); q.stars = Math.min(1023, (q.stars | 0) + n); E.save.store(); E.float(`+${n} ★`, 836, 300, '#f0a020'); },
    complete(id, k) { paidNow = 0; const q = rec(), had = (q.puz[id] | 0) & (1 << k); q.puz[id] = (q.puz[id] | 0) | (1 << k); let n = 0;
      if (!had) { n = k >= 3 ? (k - 2) * 2 : k + 1; q.stars = Math.min(1023, (q.stars | 0) + n); } E.save.store(); return n; }
  }, res => { E.refreshMenu(); const sc = E.scenes.map; if (sc && sc.pip) sc.pip.react('happy');
    E.talk([res.won ? [`We finished the puzzle and got ${NUMW[res.won]} Venice star${res.won === 1 ? '' : 's'}!`, `퍼즐을 완성해서 베네치아 별 ${res.won}개를 받았어!`]
      : ["That was a fun puzzle!", "퍼즐 정말 재밌었어!"]]); }, () => { E.refreshMenu(); });
}
/* ---------- MAP of Venice: first place after the secret room ---------- */
const PINS = [
  { id: 'sanmarco', en: "St. Mark's Square", ko: '산마르코 광장', hx: 980, hy: 680, hr: 140, lx: 990, ly: 860, part: ['sanmarco', 'calle', 'bookshop', 'campo'], go: () => E.go('sanmarco') },
  { id: 'orseolo', en: 'Gondola dock', ko: '곤돌라 정박지', hx: 770, hy: 650, hr: 75, lx: 700, ly: 615, part: ['orseolo'], go: () => E.go('orseolo') },
  { id: 'rialto', en: 'Rialto Bridge', ko: '리알토 다리', hx: 540, hy: 500, hr: 110, lx: 540, ly: 395, part: ['rialto', 'cafe', 'market'], go: () => E.go('rialto') },
  { id: 'rio', en: 'Festival canal', ko: '축제 운하', hx: 150, hy: 700, hr: 80, lx: 370, ly: 785, part: ['rio'], go: () => E.go('rio'), need: () => rec().masks.some(Boolean) },
  { id: 'murano', en: 'Murano', ko: '무라노', hx: 850, hy: 215, hr: 170, lx: 700, ly: 120, part: ['murano', 'workshop'], go: () => E.go('boat', 'fade', 'murano') },
  { id: 'burano', en: 'Burano', ko: '부라노', hx: 1460, hy: 120, hr: 170, lx: 1460, ly: 250, part: ['burano', 'burano2'], go: () => E.go('boat', 'fade', 'burano0') }
];
/* v25 (12/20) demo: map lines */
const DEMO_LOCK = [["That place opens on the full Venice trip!", "거기는 베네치아 전체 여행에서 갈 수 있어!"], ["Not today! Let's head to Burano first.", "오늘은 아니야! 먼저 부라노에 가 보자."]];
let demoN = 0;
const DEMO_MAP = [["This is a map of Venice! The whole city sits on lots of little islands.", "베네치아 지도야! 이 도시는 작은 섬 여러 개 위에 있어."],
  ["Today let's ride the water bus to Burano, the island of colorful houses.", "오늘은 수상버스를 타고 알록달록한 집들의 섬, 부라노에 가 보자."],
  ["Tap Burano, up in the corner!", "위쪽 구석의 부라노를 눌러 봐!"]];
function drawPins(t) {
  const c = E.ctx, ko = document.body.classList.contains('ko'), sd = E.save.data.seen;
  PINS.forEach(p => {
    const open = window.PIP_DEMO ? p.id === 'burano' : (!p.need || p.need()), left = window.PIP_DEMO ? 0 : p.part.reduce((a, id) => a + fogLeft(id), 0);
    if (open && (window.PIP_DEMO || !p.part.some(id => sd[id]))) E.glow(p.hx, p.hy, p.hr * .7, p.hr * .5, .55);
    c.save(); c.font = 'bold 30px Georgia, serif'; const w1 = c.measureText(p.en).width; c.font = 'bold 22px sans-serif'; const w2 = ko ? c.measureText(p.ko).width : 0;
    const w = Math.max(w1, w2) + (left ? 84 : 32), h = ko ? 84 : 58, x = p.lx - w / 2, y = p.ly - h / 2;
    c.globalAlpha = open ? 1 : .6; c.fillStyle = 'rgba(255,250,238,.93)'; c.strokeStyle = '#8a5a2b'; c.lineWidth = 3; c.shadowColor = 'rgba(0,0,0,.25)'; c.shadowBlur = 10;
    c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, 16) : c.rect(x, y, w, h); c.fill(); c.shadowBlur = 0; c.stroke();
    c.fillStyle = '#5a3414'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.font = 'bold 30px Georgia, serif'; c.fillText(p.en, x + 16, y + 30);
    if (ko) { c.font = 'bold 22px sans-serif'; c.fillStyle = '#8a6a4a'; c.fillText(p.ko, x + 16, y + 64); }
    const im = E.IMG[P('fog1.webp')], ph = p.hx * .01;
    if (left && im && im.width) { const a = .55 + .45 * Math.sin(t * 2.2 + ph), iw = 44 * im.width / im.height * .8, ix = x + w - 60, iy = y + h / 2 - 22;   // v19: a soft shimmer, no numbers
      const g = c.createRadialGradient(ix + iw / 2, iy + 22, 2, ix + iw / 2, iy + 22, 34); g.addColorStop(0, `rgba(230,245,255,${.7 * a})`); g.addColorStop(1, 'rgba(230,245,255,0)'); c.fillStyle = g; c.fillRect(ix - 20, iy - 14, iw + 40, 72);
      c.globalAlpha = (open ? 1 : .6) * (.7 + .3 * a); c.drawImage(im, ix, iy, iw, 44); c.globalAlpha = 1;
      const k = (t * .5 + ph) % 2; if (k < .5) E.star(ix + iw, iy + 2, 9 * Math.sin(k * Math.PI * 2), 'rgba(255,255,255,.95)'); }
    c.restore(); p.box = { x, y, w, h }; });
}
scene('map', { title: ['Map of Venice', '베네치아 지도'], photo: false,
  bg: P('map_bg.webp'),
  menu: [{ icon: '✨', en: 'Secret room', ko: '비밀의 방', go: () => E.go('room', 'star', 'return') },
    { icon: '🧩', en: 'Picture puzzle', ko: '그림 퍼즐', show: () => !window.PIP_DEMO, go: () => playPuzzle() },
    { icon: '?', en: 'How to play', ko: '게임 방법', show: () => !window.PIP_DEMO, go: () => E.howto && E.howto() },
    { icon: '↺', en: 'Start over', ko: '처음부터 다시하기', show: () => !window.PIP_DEMO, go: () => restartPanel() }],
  enter() { this.pip = E.actor(humanPip(120, 935, .82)); this.pip.intro = INTRO.map; this.pip.lines = [];
    E.actor(glints(30, [0, 0, 1672, 941], (x, y) => (x < 620 && y < 300) || (x > 1100 && y > 300 && y < 700))); },
  drawFront(t) { drawPins(t); },
  tap(x, y) { const p = PINS.find(p => E.hitBox(p.box, x, y, 6)) || PINS.find(p => Math.hypot(p.hx - x, p.hy - y) < p.hr);
    if (!p) return; E.snd.tap();
    if (window.PIP_DEMO && p.id !== 'burano') { const l = DEMO_LOCK[(demoN++) % DEMO_LOCK.length]; E.say(l[0], l[1]); return; }   /* v25 demo: only Burano opens */
    if (p.need && !p.need()) { E.say("We'll find this canal after our first gondola delivery!", "첫 곤돌라 배달을 하면 이 운하에 가게 될 거야!"); return; }
    p.go(); },
  ready(arg) { const r = rec();
    /* v17: Venice finished = every place on the map visited + all 5 masks delivered. Once, on the map. (fact: UNESCO, 118 small islands) */
    const allBeen = PINS.every(p => p.part.every(id => (r.been || []).includes(id)));
    if (!r.veniceDone && allBeen && r.masks.every(Boolean)) { r.veniceDone = 1; E.save.store(); this.pip.react('happy'); E.snd.yay(); E.burst(836, 400, 50); E.burst(400, 300, 30, '#9fe0ff'); E.burst(1250, 300, 30, '#ffb3d1');
      E.talk([["We explored Venice, a city built on 118 little islands!", "우리는 118개의 작은 섬 위에 세워진 도시, 베네치아를 탐험했어!"], ["So many adventures! Which place was your favorite?", "정말 많은 모험을 했네! 넌 어디가 가장 좋았어?"]]); return; }
    if (arg === 'arrive') { E.snd.sparkle(); E.burst(120, 800, 30); this.pip.react('happy');
      const L = [["Ta-da! On this side of the door, I look just like a regular kid.", "짜잔! 문 이쪽에서는 나도 평범한 아이처럼 보여."]];
      if (window.PIP_DEMO) { L.push(["We're in Venice, Italy!", "여기는 이탈리아 베네치아야!"]); E.talk(L.concat(DEMO_MAP)); }
      else if (!r.visited) { r.visited = 1; E.save.store(); L.push(["We're in Venice, Italy!", "여기는 이탈리아 베네치아야!", { act: () => E.toast('Passport stamp: VENEZIA ★ / 여권 도장 받았어!') }]); E.talk(L.concat(INTRO.map)); }
      else E.talk(L.concat([["Back in Venice! Where shall we go today?", "다시 베네치아야! 오늘은 어디 갈까?"]])); }
    else if (window.PIP_DEMO) E.talk([["Back on the map! Burano is waiting up in the corner.", "다시 지도야! 부라노가 위쪽 구석에서 기다려."]]);
    else E.talk([pick([["Where to next? Tap a place on the map.", "다음은 어디 갈까? 지도에서 골라 봐."], ["So many places to explore!", "가 볼 곳이 정말 많다!"]])]); }
});

/* start over: wipes the whole journey, keeps language/sound settings, asks once more first */
function restartPanel() {
  let pn = document.getElementById('restart');
  if (!pn) { pn = document.createElement('div'); pn.id = 'restart'; pn.className = 'panel'; document.getElementById('stage').appendChild(pn); }
  pn.innerHTML = `<div class="card"><h1>Start over from the beginning?<span class="ko">정말로 처음부터 하시겠어요?</span></h1>
    <p class="note">Stars, magic fog drops, treasures, masks, glass, photos and passport stamps will all be cleared.<span class="ko">별, 안개방울, 보물, 가면, 유리 작품, 사진, 여권 도장이 모두 지워져요.</span></p>
    <p class="note">Tip: copy your passport code first if you want to keep this trip.<span class="ko">지금 여행을 남기고 싶다면 먼저 여권 코드를 적어 두세요.</span></p>
    <div style="display:flex;gap:16px;justify-content:center;flex-wrap:wrap">
    <button class="big soft" id="rsNo">Keep playing<small>계속하기</small></button>
    <button class="big" id="rsYes">Yes, start over<small>네, 처음부터</small></button></div></div>`;
  pn.querySelector('#rsNo').onclick = () => { pn.style.display = 'none'; };
  pn.querySelector('#rsYes').onclick = () => { const keep = E.save.data.settings; E.save.reset(); E.save.data.settings = keep; E.save.store(); location.reload(); };
  pn.style.display = 'flex';
}

/* flower petals drifting down in sunny scenes */
function petals(n, x0, x1, y0) {
  const ps = Array.from({ length: n }, () => ({ x: R(x0, x1), y: R(y0, 941), p: R(0, 6), v: R(18, 36), c: ['#f7a8c8', '#ffd1e0', '#ffffff', '#f48fb1'][Math.floor(R(0, 4))] }));
  return { z: 5000, update(dt) { ps.forEach(q => { q.y += q.v * dt; q.x += Math.sin(E.time() + q.p) * 14 * dt; if (q.y > 950) { q.y = y0; q.x = R(x0, x1); } }); },
    draw(t) { const c = E.ctx; c.save(); ps.forEach(q => { c.globalAlpha = .85; c.fillStyle = q.c; c.beginPath(); c.ellipse(q.x, q.y, 7, 4, Math.sin(t * 2 + q.p), 0, 7); c.fill(); }); c.restore(); } };
}
/* one sightseeing scene = background, water sparkle, Pip with facts, hidden fog drops and a treasure */
function tourScene(id, d) {
  if (d.water) { WATER[id] = d.water[2]; WATERR[id] = d.water[1]; }   // v17: tap the water for ripples
  scene(id, { bg: P(d.bg), title: d.title, menu: d.menu,
    enter() { if (d.water) E.actor(glints(d.water[0], d.water[1], d.water[2]));
      if (d.petals) E.actor(petals(...d.petals));
      this.pip = E.actor(humanPip(d.pip[0], d.pip[1], d.pip[2] || 1)); this.pip.lines = d.lines; this.pip.intro = d.hello;
      hideStuff(id); },
    ready() { const sd = E.save.data.seen, first = !sd[id]; sd[id] = 1; E.save.store();
      if (!first) { E.talk([d.again]); return; }
      const L = d.hello.slice();
      if (!sd.camtip) { sd.camtip = 1; E.save.store(); L.push(["Tap the camera button at the top to take a photo!", "위에 있는 카메라 버튼을 누르면 사진을 찍을 수 있어!"]); }
      E.talk(L.concat(hintLine(id))); } });
}
const SQUARE = { icon: '🗺', en: 'Map', ko: '지도', go: () => E.go('map') };
const TO_VENICE = { icon: '⛴', en: 'Water bus to Venice', ko: '수상버스 타고 베네치아', go: () => E.go('boat', 'fade', 'venice2') };

tourScene('rialto', { bg: 'rialto_bg.webp', title: ['Rialto Bridge', '리알토 다리'],
  menu: [{ icon: '🧭', en: 'Alley maze', ko: '골목 미로', go: playMaze }, { icon: '☕', en: 'Canal-side café', ko: '운하 옆 식당', go: () => E.go('cafe') }, { icon: '🍋', en: 'Rialto market', ko: '리알토 시장', go: () => E.go('market') }, SQUARE],
  water: [26, [560, 540, 1672, 941], (x, y) => y > 545 && x > 480 + (y - 545) * 1.1],
  petals: [10, 0, 500, 0], pip: [300, 905, 1.05],
  hello: [["This is the Rialto Bridge! People have crossed the Grand Canal here for hundreds of years.", "여기는 리알토 다리야! 사람들이 수백 년 동안 여기서 대운하를 건넜어."]],
  again: ["The Rialto Bridge again. Still so pretty!", "또 리알토 다리야. 여전히 정말 예쁘다!"],
  lines: [["Look, there are little shops right on top of the bridge!", "봐, 다리 위에 작은 가게들이 줄지어 있어!"],
    ["This stone bridge was finished in 1591. That's over 400 years ago!", "이 돌다리는 1591년에 완성됐어. 400년도 넘었어!"],
    ["The Grand Canal is like a big main street, only made of water.", "대운하는 물로 된 큰길 같은 거야."]] });

tourScene('cafe', { bg: 'cafe_bg.webp', title: ['Canal-side café', '운하 옆 식당'],
  menu: [{ icon: '🌉', en: 'Rialto Bridge', ko: '리알토 다리', go: () => E.go('rialto') }, { icon: '🍋', en: 'Rialto market', ko: '리알토 시장', go: () => E.go('market') }, SQUARE],
  water: [18, [1240, 520, 1672, 941], (x, y) => y > 520 && x > 1260 + (y - 520) * .25],
  petals: [8, 0, 900, 0], pip: [1105, 915],
  hello: [["Mmm, smells yummy! A little Venetian eatery like this is called a bacaro.", "음, 맛있는 냄새! 이런 베네치아의 작은 옛날식 가게를 '바카로'라고 해."]],
  again: ["Back at the café. I'm getting hungry!", "식당에 또 왔다. 배고파지는걸!"],
  lines: [["Those tiny snacks are called cicchetti. You can try lots of different ones!", "저 작은 간식들이 치케티야. 여러 가지를 조금씩 맛볼 수 있어!"],
    ["Let's pretend we're having lunch right next to the canal.", "운하 바로 옆에서 점심 먹는 척해 보자."],
    ["Pasta? Pizza? Gelato? I want all of them!", "파스타? 피자? 젤라토? 다 먹고 싶어!"]] });

/* ---------- v08c: walking streets (from Rialto: the market / from St. Mark's: the alley, the bookshop, the little square) ---------- */
tourScene('market', { bg: 'market_bg.webp', title: ['Rialto market', '리알토 시장'],
  menu: [{ icon: '🌉', en: 'Rialto Bridge', ko: '리알토 다리', go: () => E.go('rialto') }, { icon: '☕', en: 'Canal-side café', ko: '운하 옆 식당', go: () => E.go('cafe') }, SQUARE],
  water: [16, [1300, 520, 1672, 941], (x, y) => y > 600 && x > 1380], pip: [900, 915],
  hello: [["This is the Rialto market! People have bought their fruit and vegetables here for hundreds of years.", "여기는 리알토 시장이야! 사람들이 수백 년 동안 여기서 과일이랑 채소를 샀어."]],
  again: ["Back at the market. Everything looks so fresh!", "시장에 또 왔다. 다 정말 싱싱해 보여!"],
  lines: [["See the red-purple leaves? That's radicchio. Farmers around here grow lots of it!", "저 붉은 보라색 잎 보여? 라디키오야. 이 지역에서 많이 키우는 잎채소야!"],
    ["Boats bring the food right up to the market on the canal.", "배가 운하를 따라 시장 바로 앞까지 음식을 실어 와."],
    ["Lemons, tomatoes, lettuce... Which one would you buy?", "레몬, 토마토, 상추... 너라면 뭘 살래?"]] });

const BACK_SQ = { icon: '⛪', en: "St. Mark's Square", ko: '산마르코 광장', go: () => E.go('sanmarco') };
tourScene('calle', { bg: 'calle_bg.webp', title: ['Little alley', '좁은 골목길'],
  menu: [{ icon: '📚', en: 'Bookshop', ko: '책방', go: () => E.go('bookshop') }, { icon: '⛲', en: 'Little square', ko: '작은 광장', go: () => E.go('campo') }, BACK_SQ],
  pip: [380, 915],
  hello: [["In Venice, a narrow street like this is called a calle.", "베네치아에서는 이런 좁은 길을 '칼레'라고 불러."],
    ["We can walk right under that building! A tunnel like that is called a sotoportego.", "저 건물 아래로 그냥 걸어갈 수 있어! 그런 통로를 '소토포르테고'라고 해."]],
  again: ["Our little alley again. Let's explore!", "또 좁은 골목길이야. 탐험하자!"],
  lines: [["See the lion with wings up there? It's the symbol of Venice.", "저 위에 날개 달린 사자 보여? 베네치아를 나타내는 상징이야."],
    ["Look at the big house number! Venice houses can have numbers in the thousands.", "집 번호 좀 봐! 베네치아 집 번호는 몇천 번까지 있기도 해."],
    ["The streets are so narrow, there are no cars. Everyone walks or takes a boat!", "길이 아주 좁아서 자동차가 없어. 모두 걸어 다니거나 배를 타!"]] });

tourScene('bookshop', { bg: 'bookshop_bg.webp', title: ['Bookshop', '책방'],
  menu: [{ icon: '🚶', en: 'Back to the alley', ko: '골목길로', go: () => E.go('calle') }, { icon: '⛲', en: 'Little square', ko: '작은 광장', go: () => E.go('campo') }, BACK_SQ],
  pip: [560, 915, .95],
  hello: [["Wow, books in a bathtub and books in a boat!", "우와, 욕조에도 책, 배에도 책이 가득해!"],
    ["Sometimes the sea rises extra high and floods the streets. Venetians call it acqua alta. Up in a tub or a boat, the books stay dry!", "가끔 바닷물이 평소보다 높이 올라와 길이 잠겨. 베네치아 사람들은 '아쿠아 알타'라고 불러. 욕조나 배 안에 있으면 책이 젖지 않지!"]],
  again: ["The bookshop again. So many stories!", "책방에 또 왔다. 이야기가 정말 많아!"],
  lines: [["Which book would you pick first?", "너라면 어떤 책부터 볼래?"],
    ["Libreria means bookshop in Italian.", "'리브레리아'는 이탈리아 말로 책방이야."],
    ["Shh... the books are sleeping in the gondola.", "쉿... 책들이 곤돌라에서 자고 있어."]] });

tourScene('campo', { bg: 'campo_bg.webp', title: ['Little square', '작은 광장'],
  menu: [{ icon: '🚶', en: 'Back to the alley', ko: '골목길로', go: () => E.go('calle') }, { icon: '📚', en: 'Bookshop', ko: '책방', go: () => E.go('bookshop') }, BACK_SQ],
  pip: [700, 915],
  hello: [["A little square! In Venice, squares like this are called campo.", "작은 광장이다! 베네치아에서는 이런 광장을 '캄포'라고 불러."],
    ["The stone thing in the middle is an old well. Long ago, it saved rainwater for people to drink.", "가운데 돌로 된 건 옛날 우물이야. 아주 옛날에는 빗물을 모아서 사람들이 마셨어."]],
  again: ["The little square again. So quiet and cozy!", "또 작은 광장이야. 조용하고 아늑해!"],
  lines: [["St. Mark's is the only big square called a piazza. Most other squares are called campo!", "베네치아에서 '피아차'라고 부르는 큰 광장은 산마르코뿐이야. 다른 광장은 대부분 '캄포'라고 해!"],
    ["Laundry drying in the sun! Can you see the striped shirt?", "햇볕에 빨래가 마르고 있어! 줄무늬 티셔츠 보여?"],
    ["Shh, the cat is taking a nap.", "쉿, 고양이가 낮잠 자고 있어."]] });

tourScene('burano', { bg: 'burano_bg.webp', title: ['Burano', '부라노'],
  menu: [{ icon: '🚶', en: 'Walk along the canal', ko: '운하 따라 걷기', hot: () => !!window.PIP_DEMO, go: () => E.go('burano2') }, TO_VENICE],
  water: [24, [700, 610, 1672, 941], (x, y) => y > 615 && x > 690 + (y - 615) * .3 && x < 1020 + (y - 615) * 2.1],
  petals: [8, 0, 400, 150], pip: [430, 905, 1.05],
  hello: [["We're on Burano! Every house is a different color.", "부라노에 왔어! 집마다 색이 다 달라."]],
  again: ["Burano again! Hello, colorful houses!", "또 부라노야! 안녕, 알록달록한 집들아!"],
  lines: [["Look at that bell tower! It's really leaning!", "저 종탑 좀 봐! 정말 한쪽으로 기울어져 있어!"],
    ["They say fishermen painted their homes bright colors to find them in the fog!", "옛날 어부들이 안개 속에서도 집을 찾으려고 알록달록 칠했다는 이야기가 있어!"],
    ["Burano is famous for handmade lace, too.", "부라노는 손으로 뜬 레이스로도 유명해."]] });

tourScene('burano2', { bg: 'burano2_bg.webp', title: ['Burano canal', '부라노 운하길'],
  menu: [{ icon: '🧱', en: "The fairy's shadow wall", ko: '요정의 그림자 벽', hot: () => !!window.PIP_DEMO, go: playSilWall }, { icon: '🔔', en: 'Back to the bell tower', ko: '종탑 쪽으로', go: () => E.go('burano') }, TO_VENICE],
  water: [26, [0, 520, 1250, 941], (x, y) => y > 800 - x * .28 && x < 950 + (941 - y) * .7],
  petals: [10, 0, 500, 0], pip: [1220, 910],
  hello: [["Laundry drying in the sun, lemons on the tree... I love this street.", "햇볕에 마르는 빨래, 나무에 달린 레몬... 이 골목 정말 좋다."]],
  again: ["Our favorite Burano street!", "우리가 좋아하는 부라노 골목이야!"],
  lines: [["Which house color do you like best?", "너는 어떤 색 집이 제일 좋아?"],
    ["The little boats wait by the canal for tomorrow's fishing.", "작은 배들이 내일 고기잡이를 기다리고 있어."],
    ["Smell the lemons? Mmm!", "레몬 냄새 나? 음~"]] });

/* v11 (11/8): the fairy's shadow wall in the Burano alley (boxes/silwall_v01.html). Level is saved, stars go to Venice stars. Lines are temporary until Jaechi's draft. */
function playSilWall() { playGate('silwall', (fin, can) => {
  E.talk([["Oh no! That tricky fairy blocked our way!", "앗! 장난꾸러기 요정이 길을 막아 버렸어!"],
    ["Stack the shapes to match the shadow, and we can pass!", "벽의 그림자 모양대로 도형을 쌓으면 지나갈 수 있대!"]], () => {
    E.playBox('silwall', { sil: rec().sil || null }, res => { fin(); const r = rec(), n = res.stars | 0;
      r.sil = { tier: res.tier | 0, hard: !!res.hard }; r.stars = Math.min(1023, (r.stars | 0) + n); E.save.store();
      E.refreshMenu();   // v14: menu right away (it used to wait for the end of Pip's lines and could get lost)
      E.talk(n > 0 ? [["We made it! Let's explore more colorful streets!", "성공이야! 이제 알록달록 골목을 더 구경하자!"], [`${n} more Venice star${n === 1 ? '' : 's'}!`, `베네치아의 별이 ${n}개 늘었어!`]]
        : [["Let's try the fairy's walls again another time.", "요정의 벽은 다음에 또 해 보자."]], () => { if (window.PIP_DEMO && E.demoEnd) E.demoEnd(); }); }, () => { can(); E.refreshMenu(); if (window.PIP_DEMO && E.demoEnd) E.demoEnd(); }); }); });
}

/* v14 (11/9): Rialto alley maze (boxes/maze_v01.html). Follow the yellow "Per Rialto" signs. Level is saved, stars go to Venice stars. */
const NUMW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
function playMaze() { playGate('maze', (fin, can) => {
  E.playBox('maze', { maze: rec().maze || null }, res => { fin(); const r = rec(), n = res.stars | 0;
    r.maze = { tier: res.tier | 0 }; r.stars = Math.min(1023, (r.stars | 0) + n); E.save.store(); E.refreshMenu();
    E.talk(n > 0 ? [[`We made it! We earned ${NUMW[n] || n} more Venice star${n === 1 ? '' : 's'}!`, `해냈어! 베네치아 별 ${n}개를 더 얻었어!`]]
      : [["Let's walk the alleys again another time.", "골목 미로는 다음에 또 걸어 보자."]]); }, () => { can(); E.refreshMenu(); }); });
}

/* ---------- GLASS WORKSHOP (Murano) ---------- */
function master(x, y) {
  return { x, y, t: 0, st: 0, box: null,
    update(dt) { this.t += dt; if (this.st === 1 && this.t > 2.4) { this.st = 0; this.t = 0; }
      if (this.box && Math.random() < dt * 2.2) { const b = this.box, g = this.st ? [b.x + b.w * .93, b.y + b.h * .05] : [b.x + b.w * .92, b.y + b.h * .37];
        E.burst(g[0], g[1], 1, '#ffb347'); } },
    draw() { const br = this.st ? 1 : 1 + Math.sin(this.t * 2.6) * .01; this.box = E.spr(P(`master_${this.st}.webp`), this.x, this.y, 1, { sy: br }); },
    hit(px, py) { return E.hitBox(this.box, px, py, 6); },
    tap() { this.st = 1; this.t = 0; E.snd.sparkle(); const b = this.box; if (b) E.burst(b.x + b.w * .93, b.y + b.h * .05, 14, '#ffc861');
      const l = pick([["Ciao! The furnace is very, very hot, so stay back and watch.", "차오! 화로가 아주 뜨거우니까 떨어져서 구경하렴."],
        ["I blow gently, and the glass grows like a bubble.", "살살 불면 유리가 비눗방울처럼 부풀어."],
        ["Pick a glass treasure you like. Solve my puzzle, and it's yours!", "마음에 드는 유리 작품을 골라 보렴. 내 그림 맞추기를 풀면 네 거란다!"]]);
      E.say(l[0], l[1], { who: 'Glass master · 유리 장인' }); } };
}
scene('workshop', { bg: P('workshop_bg.webp'), title: ['Glass workshop', '유리 공방'],
  menu: [{ icon: '🔥', en: 'Glass treasure race', ko: '유리 보물 경주', hot: glassLeft, go: () => makeGlass() },
    { icon: '🏝', en: 'Back outside', ko: '밖으로 나가기', go: () => E.go('murano') }],
  enter() {
    E.actor({ z: -3, draw(t) { const c = E.ctx, f = .8 + Math.sin(t * 9) * .1 + Math.random() * .06;    // furnace glow
      const g = c.createRadialGradient(262, 300, 10, 262, 300, 150 * f); g.addColorStop(0, 'rgba(255,240,180,.55)'); g.addColorStop(1, 'rgba(255,120,30,0)');
      c.fillStyle = g; c.beginPath(); c.arc(262, 300, 160, 0, 7); c.fill(); } });
    E.actor(master(1000, 850));
    this.pip = E.actor(humanPip(640, 915, 1.18));
    this.pip.lines = [["It's warm in here! That glowing oven is the furnace.", "여기 따뜻하다! 빛나는 저 가마가 화로야."], ["Look at all the glass on the shelves!", "선반 위 유리 작품들 좀 봐!"]];
    this.pip.intro = INTRO.workshop; hideStuff('workshop');
    E.actor({ y: 905, draw() { const g = lastGlass(rec()); if (!g) return; drawGlassRec(E.ctx, 760, 910 + Math.sin(E.time() * 2) * 4, g, .55, 170); } }); },
  ready() { const first = !E.save.data.seen.workshop; E.save.data.seen.workshop = 1; E.save.store();
    if (first) E.talk(INTRO.workshop.concat(hintLine('workshop')));
    else E.talk([["Back in the warm workshop!", "따뜻한 공방에 다시 왔어!"]]); } });

/* ---------- MY OWN MASK (made at the mask shop, shown on a wooden bust in the secret room) ---------- */
/* v08 (11/7): drawing order is mask -> hat -> other decorations (all on top). The mask sits on Jaechi's wooden bust,
   lined up so the bust's eyes show through the mask's eye holes. EYES = [eye mid x, eye mid y, eye distance] in mask pixels. */
const BEHIND = () => false;
const EYES = { m1: [203.5, 132, 169], m2: [202, 151, 168], m3: [181, 207.5, 164], m4: [202.5, 247, 181], m5: [202, 155.5, 150], m6: [205.5, 218.5, 183], m7: [201.5, 217, 175], m8: [200, 128, 184] };
const BUST = { w: 751, h: 1390, ex: 381.5, ey: 318, ed: 207, top: 4, cx: 376 };     // bust.webp: eye middle, eye distance, head top, head middle
/* where the bust sits, in mask units from the mask center: s = bust scale, (bx, by) = bust top-left, headTop / headX for hats */
function bustFit(b) {
  const k = MP[b] || 'm1', base = E.IMG[P(`mask2/${k}.webp`)], bw = base && base.width ? base.width : 400, bh = base && base.width ? base.height : 241;
  const e = EYES[k] || EYES.m1, s = e[2] / BUST.ed, mx = e[0] - bw / 2, my = e[1] - bh / 2;
  return { s, bx: mx - BUST.ex * s, by: my - BUST.ey * s, headTop: my - (BUST.ey - BUST.top) * s, headX: mx + (BUST.cx - BUST.ex) * s, eyeY: my, bw, bh };
}
function drawBust(c, b) {                     // call inside a transform where 1 unit = 1 mask pixel and (0,0) = mask center
  const im = E.IMG[P('bust.webp')]; if (!im || !im.width) return; const f = bustFit(b);
  c.drawImage(im, f.bx, f.by, BUST.w * f.s, BUST.h * f.s);
}
/* where a hat goes first (mask units): its bottom band sits a little below the top of the head */
function hatSpot(b, k) {
  const f = bustFit(b), im = E.IMG[P(`mask2/${k}.webp`)], iw = im && im.width ? im.width : 440, ih = im && im.width ? im.height : 260;
  const sc = (k === 'ha6' ? 500 : 680) * f.s / iw, bottom = f.headTop + (k === 'ha6' ? 135 : k === 'ha3' ? 215 : 175) * f.s;   // ha3 lace hat: lining cut away, sits lower   // v09: hats a size bigger
  return { x: f.headX, y: bottom - ih * sc / 2, s: Math.round(sc * 100) };
}
function drawMyMask(c, m, x, y, k) {
  if (!m) return; const base = E.IMG[P(`mask2/${MP[m.b]}.webp`)]; if (!base) return;
  const part = ([i, px, py, sc]) => { const im = E.IMG[P(`mask2/${MP[i]}.webp`)]; if (!im) return; const s = (sc || 100) / 100;
    c.drawImage(im, px - im.width * s / 2, py - im.height * s / 2, im.width * s, im.height * s); };
  const isHat = q => MP[q[0]].startsWith('ha');
  c.save(); c.translate(x, y); c.scale(k, k);
  c.drawImage(base, -base.width / 2, -base.height / 2);
  m.p.filter(isHat).forEach(part);
  m.p.filter(q => !isHat(q)).forEach(part);
  c.restore();
}
/* the finished mask on the wooden bust; k = mask scale, (x, y) = mask center */
function drawOnHead(c, m, x, y, k) {
  c.save(); c.translate(x, y); c.scale(k, k); drawBust(c, (m && m.b) || 0); c.restore();
  if (m) drawMyMask(c, m, x, y, k);
}
E.myMask = { MP, P, draw: drawMyMask, onHead: drawOnHead, BEHIND, bustFit, drawBust, hatSpot };
E.items = E.items || {};
E.items['it-mask'] = {
  draw(c, it) { const m = rec().myMask; if (!m) return;
    c.save(); c.shadowColor = 'rgba(40,20,10,.35)'; c.shadowBlur = 12; c.shadowOffsetY = 6; it.x = 330; it.y = 520; drawOnHead(c, m, it.x, it.y, .34); c.restore(); },       // v08: the bust stands on the floor by the shelf
  line() { return ["The mask you made in Venice! Bellissima!", "베네치아에서 네가 만든 가면이야! 정말 멋져!"]; }
};
function makeMask() { playGate('mask', (fin, can) => {
  E.playBox('maskmaker', {}, res => { const sc = E.scenes.orseolo; fin();
    if (res.mask) { const r = rec(); r.myMask = Object.assign({ v: 2 }, res.mask); const items = E.save.data.room.items;
      let it = items.find(q => q.id === 'it-mask'); if (!it) { it = { id: 'it-mask', x: 330, y: 520 }; items.push(it); } it.fresh = 1; E.save.store();
      sc.pip.react('happy'); E.snd.yay(); E.burst(sc.pip.x, sc.pip.y - 150, 24);
      E.talk([["What a beautiful mask! Bellissima!", "정말 멋진 가면이야! 벨리시마!"], ["Let's hang it on the wall of our secret room.", "비밀의 방 벽에 걸어 두자."]]); }
    E.refreshMenu(); }, () => { can(); E.refreshMenu(); }); });
}

})();
