/* Pip code music v1 (Claude 11/28). One tune per mini game, made in code (no sound files).
   The main page plays it: E.playBox pushes the game name, done or cancel pops it. A game inside a game
   (Doran Jumping inside the dew run) pushes its own name. A game with its own sound button calls PipBGM.gate(name, false).
   Phone speakers hardly play below 300 Hz, so the melody has a little square wave and an octave sine,
   the bass has an octave sine, and everything goes through a soft limiter. Quiet on mute, hidden page, or no song.
   The dew run keeps its own tune inside its file; the Venice gondola tour keeps its piano file.
   v24p (Ttochi 11/29): a Music on/off button (settings.bgmOff) in the top tools and under the Stop button of a game.
   Doran Jumping got an other-world tune (F Lydian with sparkles), Doran Tri a calm waltz instead of the Japanese flute. */
(function () {
  const NT = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const hz = n => { const m = /^([A-G])(#|b)?(\d)$/.exec(n); if (!m) return 0;
    const k = NT[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + (+m[3] + 1) * 12; return 440 * Math.pow(2, (k - 69) / 12); };
  const toks = s => s.replace(/\|/g, ' ').trim().split(/\s+/);

  /* ---------- instruments ---------- */
  function osc(a, out, type, f, t, d, vol, att, f2) { if (!(vol > 0) || !(f > 0)) return;
    const o = a.createOscillator(), e = a.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
    att = att || .012; e.gain.setValueAtTime(.0001, t); e.gain.exponentialRampToValueAtTime(vol, t + att); e.gain.exponentialRampToValueAtTime(.0001, t + Math.max(d, att + .02));
    o.connect(e); e.connect(out); o.start(t); o.stop(t + d + .05); }
  const NZ = new WeakMap();
  function noise(a, out, t, d, vol, type, fq, q) { let b = NZ.get(a);
    if (!b) { const n = a.sampleRate | 0; b = a.createBuffer(1, n, a.sampleRate); const x = b.getChannelData(0); for (let i = 0; i < n; i++) x[i] = Math.random() * 2 - 1; NZ.set(a, b); }
    const s = a.createBufferSource(), fl = a.createBiquadFilter(), e = a.createGain(); s.buffer = b; fl.type = type; fl.frequency.value = fq; if (q) fl.Q.value = q;
    e.gain.setValueAtTime(vol, t); e.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(fl); fl.connect(e); e.connect(out); s.start(t, Math.random() * .5); s.stop(t + d + .02); }
  const LEAD = {
    lead(a, o, f, t, d, v) { osc(a, o, 'triangle', f, t, d, v); osc(a, o, 'square', f, t, d, v * .24); osc(a, o, 'sine', f * 2, t, d * .6, v * .22); },
    chip(a, o, f, t, d, v) { osc(a, o, 'square', f, t, d, v * .5); osc(a, o, 'triangle', f, t, d, v * .6); osc(a, o, 'sine', f * 2, t, d * .5, v * .2); },
    pluck(a, o, f, t, d, v) { d = Math.min(Math.max(d, .22), .5); osc(a, o, 'triangle', f, t, d, v, .005); osc(a, o, 'square', f, t, d * .3, v * .22, .004); osc(a, o, 'sine', f * 2, t, d * .5, v * .3, .004); },
    koto(a, o, f, t, d, v) { d = Math.max(d, .8); osc(a, o, 'triangle', f, t, d, v, .004); osc(a, o, 'sine', f * 2, t, d * .55, v * .34, .004); osc(a, o, 'square', f, t, .09, v * .16, .003); },
    bell(a, o, f, t, d, v) { d = Math.max(d, .9); osc(a, o, 'sine', f, t, d, v, .004); osc(a, o, 'sine', f * 2, t, d * .5, v * .3, .004); osc(a, o, 'sine', f * 4, t, d * .25, v * .1, .003); osc(a, o, 'triangle', f, t, .12, v * .3, .003); },
    crystal(a, o, f, t, d, v) { osc(a, o, 'triangle', f, t, d, v * .7); osc(a, o, 'sine', f * 1.006, t, d, v * .35); osc(a, o, 'square', f, t, d * .5, v * .14); osc(a, o, 'sine', f * 2, t, d * .4, v * .2); },
    epiano(a, o, f, t, d, v) { d = Math.max(d, .7); osc(a, o, 'sine', f, t, d, v, .006); osc(a, o, 'sine', f * 2, t, d * .35, v * .22, .005); osc(a, o, 'triangle', f, t, .1, v * .25, .003); osc(a, o, 'sine', f * 3, t, .08, v * .06, .003); },
    glint(a, o, f, t, d, v) { osc(a, o, 'sine', f, t, .22, v, .004); osc(a, o, 'sine', f * 2, t, .1, v * .25, .003); },
    flute(a, o, f, t, d, v) { osc(a, o, 'sine', f, t, d, v, .05); osc(a, o, 'triangle', f, t, d, v * .45, .05); osc(a, o, 'sine', f * 2, t, d * .7, v * .14, .06); osc(a, o, 'square', f, t, d * .8, v * .05, .06); }
  };
  function BASS(a, o, f, t, d, v) { osc(a, o, 'triangle', f, t, d, v); osc(a, o, 'sine', f * 2, t, d * .85, v * .55); }
  const PERC = {
    hat(a, o, t, v) { noise(a, o, t, .05, v, 'highpass', 6500); },
    shk(a, o, t, v) { noise(a, o, t, .07, v, 'bandpass', 5200, 1.2); },
    tick(a, o, t, v) { osc(a, o, 'sine', 1500, t, .05, v, .002, 1050); noise(a, o, t, .025, v * .5, 'bandpass', 2600, 3); },
    toc(a, o, t, v) { osc(a, o, 'sine', 900, t, .06, v, .003, 620); },
    taiko(a, o, t, v) { osc(a, o, 'sine', 150, t, .3, v, .003, 62); osc(a, o, 'triangle', 300, t, .14, v * .45, .003, 130); noise(a, o, t, .09, v * .35, 'lowpass', 900); },
    kick(a, o, t, v) { osc(a, o, 'sine', 170, t, .14, v, .002, 55); osc(a, o, 'triangle', 340, t, .07, v * .4, .002, 120); }
  };

  /* ---------- tunes. st = seconds per step, bar = steps per bar, mel '.' = hold, '-' = rest, bp per step: R root, F fifth, O octave ----------
     all numbers chosen by Claude; loudness matched by drawing each tune and comparing the part phones can play (above 300 Hz) */
  const SONGS = {
    gondola: { st: .19, bar: 6, lead: 'lead', lv: .1, bv: .075, bp: 'R..F..', vol: 1.35,       /* Venice canal: rocking boat song in 6/8 */
      mel: 'B4 . . D5 . C5|B4 . A4 G4 . .|A4 . . F#4 . A4|D5 . . . . .|E5 . D5 C5 . E5|D5 . B4 G4 . B4|A4 . B4 C5 . A4|G4 . . . . .|' +
        'B4 . . E5 . D5|C5 . B4 A4 . G4|B4 . . D5 . B4|A4 . . . . .|G4 . A4 C5 . E5|D5 . C5 A4 . F#4|G4 . B4 D5 . B4|G4 . . . . .',
      bass: 'G2 G2 D2 D2 C3 G2 D2 G2 E2 C3 G2 D2 C3 D2 G2 G2', perc: { shk: '...x..' }, pv: { shk: .03 } },
    silwall: { st: .24, bar: 8, lead: 'bell', lv: .13, bv: .06, bp: 'R...F...', vol: 0.65,      /* Burano fairy wall: music box */
      mel: 'E5 . G5 . C6 . G5 .|A5 . E5 . C5 . E5 .|F5 . A5 . C6 . A5 .|G5 . . . D5 . . .|E5 . G5 . E5 D5 C5 .|A4 . C5 . E5 . . .|D5 . F5 . A5 . F5 .|G5 . F5 . D5 . B4 .|' +
        'C5 . E5 . G5 . C6 .|A5 . G5 . F5 . A5 .|G5 . E5 . B4 . E5 .|A5 . . . E5 . . .|F5 . E5 . D5 . C5 .|D5 . G5 . B5 . D6 .|C6 . G5 . E5 . G5 .|C5 . . . . . . .',
      bass: 'C3 A2 F2 G2 C3 A2 D3 G2 C3 F2 E2 A2 F2 G2 C3 C3', perc: {}, pv: {} },
    maze: { st: .14, bar: 6, lead: 'pluck', lv: .13, bv: .075, bp: 'R..F..', vol: 1.06,         /* Rialto alleys: quick mandolin dance */
      mel: 'F#5 . A5 F#5 . D5|E5 . F#5 D5 . A4|C#5 . E5 C#5 . A4|B4 . C#5 A4 . .|F#5 . A5 F#5 . D5|G5 . B5 G5 . E5|E5 . C#5 A4 . C#5|D5 . . D5 . -|' +
        'B4 . D5 G5 . D5|A4 . D5 F#5 . D5|G#4 . B4 E5 . B4|A4 . C#5 E5 . -|D5 E5 F#5 G5 . F#5|E5 F#5 G5 A5 . G5|F#5 . E5 C#5 . E5|D5 . . - . .',
      bass: 'D3 D3 A2 A2 D3 G2 A2 D3 G2 D3 E2 A2 D3 G2 A2 D3', perc: { shk: '.xx.xx' }, pv: { shk: .025 } },
    glass: { st: .2, bar: 8, lead: 'lead', lv: .1, bv: .08, bp: 'R...F...', vol: 1.31,          /* Murano treasure race: bouncy march */
      mel: 'C5 . F5 . A5 . F5 .|G5 . E5 . C5 . . .|A5 . G5 . F5 . A5 .|D6 . . . A#5 . . .|A5 . C6 . A5 . F5 .|G5 . A#5 . G5 . E5 .|F5 . E5 . D5 . E5 .|F5 . . . - . . .|' +
        'D5 . F5 . A#5 . F5 .|C5 . F5 . A5 . F5 .|B4 . D5 . G5 . D5 .|C5 . E5 . G5 . . .|A5 . A5 G5 F5 . A5 .|A#5 . A#5 A5 G5 . A#5 .|A5 . G5 . E5 . G5 .|F5 . . . F4 . . .',
      bass: 'F2 C3 F2 A#2 F2 C3 C3 F2 A#2 F2 G2 C3 F2 A#2 C3 F2', perc: { tick: '..x...x.' }, pv: { tick: .035 } },
    dorantri: { st: .27, bar: 6, lead: 'epiano', lv: .12, bv: .055, bp: 'R...F.', vol: 0.72,   /* v24p triangle puzzle: calm waltz (was a Japanese flute) */
      mel: 'A5 . F#5 . C#6 .|B5 . . . F#5 .|G5 . E5 . B4 .|C#5 . . . G5 .|F#5 . A5 . D6 .|C#6 . B5 . F#5 .|G5 . B5 . D6 .|C#6 . . . A5 .|' +
        'F#5 . A5 . C#6 .|D6 . C#6 . B5 .|G5 . B5 . E6 .|C#6 . . . G5 .|B5 . A5 . G5 .|E5 . F#5 . G5 .|F#5 . . . E5 .|D5 . . . . .',
      bass: 'D3 B2 E2 A2 D3 B2 G2 A2 F#2 B2 E2 A2 G2 A2 D3 D3', perc: {}, pv: {} },
    marketrace: { st: .18, bar: 8, lead: 'flute', lv: .1, bv: .065, bp: 'R...F...', vol: 0.99,  /* Kyoto market: festival flute and drum */
      mel: 'D5 . E5 . G5 . A5 .|B5 . A5 . G5 . . .|A5 . B5 . A5 G5 E5 .|D5 . . . . . . .|G5 . A5 . B5 . D6 .|B5 . A5 . G5 . A5 .|E5 . G5 . A5 . G5 E5|D5 . . . E5 . . .|' +
        'A4 . D5 . E5 . D5 .|G5 . E5 . D5 . . .|B4 . D5 . E5 . G5 .|A5 . . . G5 . . .|B5 . A5 . G5 . E5 .|G5 . E5 . D5 . B4 .|A4 . B4 . D5 . E5 .|D5 . . . . . . .',
      bass: 'D3 G2 A2 D3 G2 E2 A2 D3 A2 G2 E2 A2 G2 E2 A2 D3', perc: { taiko: 'x...x.x.', tick: '..x...x.' }, pv: { taiko: .09, tick: .03 } },
    pottery: { st: .28, bar: 8, lead: 'koto', lv: .13, bv: .055, bp: 'R.......', vol: 0.98,     /* pottery wheel: slow koto */
      mel: 'E5 . . . F5 . E5 .|C5 . . . B4 . . .|A4 . B4 . C5 . E5 .|B4 . . . . . . .|A5 . . . F5 . E5 .|F5 . E5 . C5 . . .|B4 . C5 . B4 . A4 .|E4 . . . . . . .|' +
        'A4 . C5 . E5 . F5 .|E5 . . . C5 . . .|B4 . C5 . E5 . B4 .|A4 . . . . . . .',
      bass: 'A2 F2 A2 E2 F2 F2 E2 E2 A2 A2 E2 A2', perc: {}, pv: {} },
    wagashi: { st: .21, bar: 8, lead: 'bell', lv: .12, bv: .065, bp: 'R...F...', vol: 0.8,     /* sweet shop: light and cute */
      mel: 'G5 . E5 . G5 . A5 .|G5 . E5 . D5 . . .|C5 . D5 . E5 . G5 .|A5 . G5 . . . . .|E5 . G5 . C6 . A5 .|G5 . A5 . G5 . E5 .|D5 . E5 . G5 . E5 .|C5 . . . . . . .|' +
        'A5 . G5 . A5 . C6 .|G5 . E5 . C5 . . .|D5 . F5 . A5 . G5 .|G5 . . . D5 . . .|E5 . D5 . C5 . E5 .|A5 . G5 . A5 . . .|G5 . E5 . D5 . E5 .|C5 . . . C6 . . .',
      bass: 'C3 A2 F2 G2 C3 A2 D3 C3 F2 C3 D3 G2 C3 F2 G2 C3', perc: { shk: '..x...x.' }, pv: { shk: .025 } },
    ninjamaze: { st: .19, bar: 8, lead: 'pluck', lv: .13, bv: .08, bp: 'R..R..R.', bd: .16, vol: 1.58,   /* ninja house: tiptoe tune */
      mel: 'E5 - F5 - A5 - F5 -|E5 . . - B4 - C5 -|A4 - B4 - C5 - E5 -|F5 . . . E5 - - -|A5 - A5 - B5 - A5 -|F5 - E5 - C5 . . -|B4 - C5 - E5 - F5 -|E5 . . . - - - -|' +
        'E4 - A4 - B4 - C5 -|B4 - A4 - F4 . . -|E4 - F4 - A4 - B4 -|E4 . . . - - - -',
      bass: 'E2 E2 A2 F2 A2 F2 E2 E2 A2 F2 E2 E2', perc: { tick: 'x..x..x.', taiko: 'x.......' }, pv: { tick: .03, taiko: .07 } },
    dorajump: { st: .15, bar: 8, lead: 'crystal', lv: .1, bv: .07, bp: 'R.O.R.O.', vol: 1.4,   /* v24p Doran Jumping: other world, F Lydian (the B natural sounds magic), sparkles between the notes */
      mel: 'C5 . F5 . A5 . B5 .|D6 . B5 . G5 . A5 B5|G5 . E5 . B4 . E5 G5|A5 . . . E5 . . .|F5 . A5 . C6 . B5 A5|B5 . D6 . B5 . G5 .|E5 . G5 . C6 . G5 E5|G5 . . . - . . .|' +
        'D5 . F5 . A5 . F5 D5|B4 . D5 . G5 . B5 .|C6 . B5 . A5 . E5 .|G5 . . . B4 . . .|A5 . B5 . C6 . A5 .|B5 . A5 . G5 . D5 .|E5 . G5 . B5 . C6 .|A5 . . . F5 . . .',
      bass: 'F2 G2 E2 A2 F2 G2 C3 C3 D3 G2 A2 E2 F2 G2 C3 F2',
      arp: 'F5+A5+C6+E6 G5+B5+D6+A5 E5+G5+B5+D6 A4+C5+E5+G5 F5+A5+C6+E6 G5+B5+D6+A5 C5+E5+G5+B5 C5+E5+G5+B5 D5+F5+A5+C6 G5+B5+D6+A5 A4+C5+E5+G5 E5+G5+B5+D6 F5+A5+C6+E6 G5+B5+D6+A5 C5+E5+G5+B5 F5+A5+C6+E6',
      ap: '.1.2.3.2', al: 'glint', av: .035,
      perc: { hat: '.x.x.x.x', kick: 'x...x...' }, pv: { hat: .035, kick: .08 } },
    maskmaker: { st: .22, bar: 6, lead: 'pluck', lv: .13, bv: .065, bp: 'R.F.F.', vol: 1.2,    /* Venice mask making: little minuet */
      mel: 'C5 . F5 . G5 A5|G5 . E5 . C5 .|D5 . F5 . A5 .|G5 . . . . .|F5 . D5 . A#4 .|A4 . C5 . F5 .|E5 . G5 . E5 .|F5 . . . . .|' +
        'A5 . F5 . D5 .|C5 . E5 . A5 .|A#5 . A5 . G5 .|E5 . . . C5 .|F5 . A5 . C6 .|A#5 . G5 . D5 .|C5 . E5 . G5 .|F5 . . . . .',
      bass: 'F2 C3 D3 C3 A#2 F2 C3 F2 D3 A2 A#2 C3 F2 A#2 C3 F2', perc: {}, pv: {} },
    puzzle: { st: .24, bar: 8, lead: 'flute', lv: .1, bv: .06, bp: 'R...F...', vol: 0.87,      /* picture puzzle: gentle thinking tune */
      mel: 'D5 . . . B4 . D5 .|E5 . . . C5 . E5 .|F#5 . E5 . D5 . A4 .|B4 . . . . . . .|G5 . F#5 . E5 . B4 .|C5 . E5 . G5 . . .|F#5 . . . A5 . . .|G5 . . . . . . .',
      bass: 'G2 C3 D3 G2 E2 C3 D3 G2', perc: {}, pv: {} },
    castle: { st: .21, bar: 8, lead: 'pluck', lv: .12, bv: .065, bp: 'R...F.R.', vol: 1.0,   /* v24q Shadow Castle (whole castle, one tune): D Dorian, a little mysterious, harp and sparkles */
      mel: 'D5 . F5 . A5 . . G5|E5 . . . C5 . . .|D5 . F5 . A5 . B5 .|G5 . . . E5 . . .|F5 . D5 . A#4 . D5 .|C5 . F5 . A5 . . .|B5 . A5 . G5 . D5 .|E5 . . . . . . .|' +
        'A5 . . . F5 . D5 .|G5 . E5 . C5 . E5 .|F5 . A5 . D6 . C6 .|C6 . G5 . E5 . . .|D5 . F5 . A#5 . A5 .|A5 . G5 . F5 . C5 .|D5 . G5 . B5 . A5 .|D5 . . . . . . .',
      bass: 'D3 C3 D3 C3 A#2 F2 G2 A2 D3 C3 D3 C3 A#2 F2 G2 D3',
      arp: 'D5+F5+A5+D6 C5+E5+G5+C6 D5+F5+A5+D6 C5+E5+G5+C6 A#4+D5+F5+A#5 F4+A4+C5+F5 G4+B4+D5+G5 A4+C5+E5+A5 D5+F5+A5+D6 C5+E5+G5+C6 D5+F5+A5+D6 C5+E5+G5+C6 A#4+D5+F5+A#5 F4+A4+C5+F5 G4+B4+D5+G5 D5+F5+A5+D6',
      ap: '..1..2.3', al: 'glint', av: .03,
      perc: { kick: 'x.......', shk: '....x...' }, pv: { kick: .06, shk: .02 } },
    train: { st: .26, bar: 8, lead: 'koto', lv: .12, bv: .06, bp: 'R...F...', vol: 1.12,       /* Sagano train: easy countryside tune (was the Venice piano) */
      mel: 'F#5 . A5 . B5 . A5 .|B5 . A5 . F#5 . E5 .|D5 . E5 . F#5 . A5 .|E5 . . . . . . .|F#5 . E5 . D5 . B4 .|D5 . E5 . B4 . A4 .|B4 . D5 . E5 . F#5 .|D5 . . . . . . .',
      bass: 'D3 G2 D3 A2 B2 G2 A2 D3', perc: { shk: '...x...x' }, pv: { shk: .02 } }
  };
  const CC = {};
  function compile(n) { if (CC[n]) return CC[n]; const S = SONGS[n], mel = toks(S.mel), L = mel.length, ev = [];
    for (let i = 0; i < L; i++) { const x = mel[i]; if (x === '.' || x === '-') { ev.push(null); continue; } let k = 1; while (k < 4 && mel[(i + k) % L] === '.') k++; ev.push({ f: hz(x), k }); }
    const roots = toks(S.bass).map(hz), arpC = S.arp ? toks(S.arp).map(x => x.split('+').map(hz)) : null;
    return CC[n] = Object.assign({ name: n, ev, L, roots, arpC, ok: roots.length * S.bar === L && (!arpC || arpC.length === roots.length) }, S); }
  function sched(a, out, C, i, t) { const bar = Math.floor(i / C.bar) % C.roots.length, b = i % C.bar, m = C.ev[i], ST = C.st;
    if (m) LEAD[C.lead](a, out, m.f, t, m.k * ST * .92, C.lv);
    const p = C.bp[b]; if (p && p !== '.') BASS(a, out, C.roots[bar] * (p === 'F' ? 1.5 : p === 'O' ? 2 : 1), t, C.bd || ST * 1.5, C.bv);
    if (C.arpC) { const ch = C.arpC[bar], q = C.ap[b]; if (q && q !== '.') LEAD[C.al || 'glint'](a, out, ch[+q % ch.length], t, ST * .9, C.av); }
    for (const k in C.perc) { const s = C.perc[k]; if (s[b % s.length] === 'x') PERC[k](a, out, t, C.pv[k]); } }
  function limiter(a) { const c = a.createDynamicsCompressor(); c.threshold.value = -14; c.knee.value = 8; c.ratio.value = 4; c.attack.value = .004; c.release.value = .2; c.connect(a.destination); return c; }

  /* ---------- player ---------- */
  const stack = [], gates = {}; let lim = null, g = null, cur = null, last = null, C = null, step = 0, nextT = 0;
  const E = () => window.PipEngine;
  const muted = () => { try { const s = E().save.data.settings; return !!(s.mute || s.bgmOff); } catch (e) { return false; } };
  function want() { const n = stack[stack.length - 1]; return n && SONGS[n] && gates[n] !== false ? n : null; }
  function tick() { const e = E(), a = e && e.ac && e.ac(); if (!a) return;
    const n = a.state === 'running' && !document.hidden && !muted() ? want() : null;
    if (n !== cur) {
      if (g) { const og = g; og.gain.cancelScheduledValues(a.currentTime); og.gain.setTargetAtTime(0, a.currentTime, .08); setTimeout(() => { try { og.disconnect(); } catch (er) {} }, 1500); g = null; }
      if (n) { if (n !== last) step = 0; last = n; C = compile(n); if (!lim || lim.context !== a) lim = limiter(a);
        g = a.createGain(); g.gain.value = 0; g.connect(lim); g.gain.setTargetAtTime(C.vol, a.currentTime, .25); nextT = a.currentTime + .1; }
      cur = n; }
    if (!cur) return;
    if (nextT < a.currentTime) nextT = a.currentTime + .05;
    while (nextT < a.currentTime + .35) { sched(a, g, C, step, nextT); step = (step + 1) % C.L; nextT += C.st; } }
  setInterval(tick, 90);

  /* ---------- v24p: Music on/off button ---------- */
  const isOff = () => { try { return !!E().save.data.settings.bgmOff; } catch (e) { return false; } };
  function paint() { const off = isOff(); document.querySelectorAll('.pipMus').forEach(x => { const sm = x.classList.contains('mus'); x.textContent = sm ? '\u266A' : off ? '\u266A Music off' : '\u266A Music'; x.title = off ? 'Music off · 배경음악 꺼짐' : 'Music on · 배경음악 켜짐'; x.classList.toggle('on', !off); x.classList.toggle('off', off); }); }
  function flip(ev) { if (ev) ev.stopPropagation(); const e = E(); if (!e) return; if (e.audio) e.audio(); e.save.data.settings.bgmOff = !isOff(); e.save.store(); paint(); tick(); try { e.snd.tap(); } catch (er) {} }
  function mk(cls) { const x = document.createElement('button'); x.className = cls; x.onclick = flip; x.addEventListener('pointerdown', ev => ev.stopPropagation()); return x; }
  function addTool() { const tools = document.getElementById('tools'); if (!tools || document.getElementById('tMusic')) return; const x = mk('pipMus'); x.id = 'tMusic';
    const cam = document.getElementById('tCam'); if (cam) tools.insertBefore(x, cam); else tools.appendChild(x); paint(); }
  function hostBtn() { const h = document.getElementById('boxhost'); if (!h || h.style.display !== 'block' || h.querySelector('.mus')) return; h.appendChild(mk('mus pipMus')); paint(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(addTool, 0)); else setTimeout(addTool, 0);
  setInterval(hostBtn, 200);
  document.addEventListener('visibilitychange', tick);

  window.PipBGM = {
    push(n) { const i = stack.indexOf(n); if (i >= 0) stack.splice(i, 1); stack.push(n); if (n !== last) step = 0; tick(); },
    pop(n) { const i = stack.lastIndexOf(n); if (i >= 0) stack.splice(i, 1); tick(); },
    gate(n, on) { gates[n] = !!on; },
    reset() { stack.length = 0; tick(); },
    has: n => !!SONGS[n],
    off: isOff, toggle: () => flip(),
    state: () => ({ stack: stack.slice(), cur, step, gates: Object.assign({}, gates) }),   /* for tests */
    /* for tests: draw a tune without playing it (Float32Array, mono) */
    render(n, secs, sr, vol) { sr = sr || 44100; const a = new OfflineAudioContext(1, Math.ceil(secs * sr), sr), c = limiter(a), o = a.createGain(), K = compile(n);
      o.gain.value = vol || K.vol; o.connect(c); let t = .05, i = 0; while (t < secs - .1) { sched(a, o, K, i, t); i = (i + 1) % K.L; t += K.st; }
      return a.startRendering().then(b => b.getChannelData(0)); },
    songs: () => Object.keys(SONGS).map(k => [k, compile(k).ok, +(compile(k).L * SONGS[k].st).toFixed(1)])
  };
})();
