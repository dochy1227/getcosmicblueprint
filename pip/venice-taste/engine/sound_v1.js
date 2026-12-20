/* v20e (11/12): SOUND SLOTS.
   A name listed in sfx/list.js (window.PIP_SOUNDS) plays its mp3 file. Not listed, not loaded yet, or no AudioContext = the old code sound.
   sfx/* : short sounds, fetched after the first tap. amb/* and bgm/* : loops, fetched only when a place needs them.
   Every file is leveled once after decoding (quiet recordings brought up, loud ones down), then times its list number / 100.
   Mute (settings.mute) silences everything. Mini game boxes (iframes) reach this through parent.PipEngine.sfx. */
(function () {
  const E = window.PipEngine, L = window.PIP_SOUNDS || {}, raw = {}, buf = {}, live = {};
  const has = n => Object.prototype.hasOwnProperty.call(L, n);
  const ac = () => E.ac && E.ac();
  const muted = () => !!(E.save && E.save.data && E.save.data.settings && E.save.data.settings.mute);
  function get(n) { if (!raw[n]) raw[n] = fetch(E.url(n + '.mp3')).then(r => r.ok ? r.arrayBuffer() : null).catch(() => null); return raw[n]; }
  function level(b, loop) { const d = b.getChannelData(0); let s = 0, pk = 0, c = 0;
    for (let i = 0; i < d.length; i += 3) { const v = Math.abs(d[i]); s += v * v; c++; if (v > pk) pk = v; }
    const rms = Math.sqrt(s / Math.max(1, c)) || 1e-4; return Math.min(4, (loop ? .1 : .14) / rms, .95 / (pk || 1)); }
  function decode(n) { const a = ac(); if (!a || buf[n] || !has(n)) return; const p = get(n); if (p.dec) return; p.dec = 1;
    p.then(ab => { if (!ab) return; try { a.decodeAudioData(ab, b => { buf[n] = { b, k: level(b, !n.startsWith('sfx/')) }; }, () => {}); } catch (e) {} }); }
  function play(n) { n = 'sfx/' + n; if (!has(n)) return false; if (muted()) return true; const a = ac(), B = buf[n]; if (!a || !B) { decode(n); return false; }
    const s = a.createBufferSource(), g = a.createGain(); s.buffer = B.b; g.gain.value = B.k * L[n] / 100; s.connect(g).connect(a.destination); s.start(); return true; }

  /* loops: what the scene wants and what an open mini game wants. While a game box is open only its loops play. */
  let sceneWant = [], boxWant = [], boxOpen = false;
  const SCENE = { sanmarco: ['amb/sanmarco'], rio: ['amb/water'], boat: ['amb/water'], orseolo: ['amb/street'], burano: ['amb/lagoon'], room: ['bgm/room'] };
  const bgmOff = () => !!(E.save && E.save.data && E.save.data.settings && E.save.data.settings.bgmOff);   /* v24p: Music off button */
  function tick() { const a = ac(), want = (boxOpen ? boxWant : sceneWant).filter(has).filter(n => !(bgmOff() && n.startsWith('bgm/'))), on = a && a.state === 'running' && !muted() && !document.hidden;
    want.forEach(n => { if (on && !live[n]) { const B = buf[n]; if (!B) { decode(n); return; }
      const s = a.createBufferSource(), g = a.createGain(); s.buffer = B.b; s.loop = true; g.gain.value = 0; s.connect(g).connect(a.destination); s.start();
      g.gain.setTargetAtTime(B.k * L[n] / 100, a.currentTime, .4); live[n] = { s, g }; } });
    Object.keys(live).forEach(n => { if (!on || !want.includes(n)) { const p = live[n]; delete live[n]; try { p.g.gain.setTargetAtTime(0, a.currentTime, .25); p.s.stop(a.currentTime + 1.2); } catch (e) {} } }); }
  setInterval(tick, 400);

  E.sfx = {
    play,
    or(n, old) { if (!play(n) && old) old(); },
    scene(id) { id = String(id || ''); const k = Object.keys(SCENE).find(q => id === q || id.startsWith(q)); sceneWant = k ? SCENE[k] : []; tick(); },
    box(open) { boxOpen = !!open; if (!open) boxWant = []; tick(); },
    loop(n, on) { if (!has(n)) return false; boxWant = boxWant.filter(q => q !== n); if (on) boxWant.push(n); tick(); return true; },
    has, _state: () => ({ loaded: Object.keys(buf), live: Object.keys(live), sceneWant, boxWant, boxOpen })   /* for tests only */
  };

  /* the old named sounds try their file first */
  Object.keys(E.snd).forEach(k => { const o = E.snd[k]; E.snd[k] = function () { if (!play(k)) return o.apply(this, arguments); }; });
  /* short sounds are fetched after the first tap (so the first picture loads first) */
  const oa = E.audio; let started = false;
  E.audio = function () { oa.apply(this, arguments); if (!started && ac()) { started = true; Object.keys(L).filter(n => n.startsWith('sfx/')).forEach(decode); } tick(); };
})();
