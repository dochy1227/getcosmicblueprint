/* v25 (12/20) DEMO: Pip's World Trip taster. Loaded only by demo/index.html, after the country files.
   Path: secret room -> starry door -> Venice map (only Burano opens) -> water bus -> Burano -> Burano canal -> shadow wall -> end card.
   Keeps the full game code; this file trims what loads and adds the end card. */
(function () {
const E = PipEngine;
window.PIP_DEMO = 1;

/* load only what the taster needs (the demo folder holds only these files) */
const KEEP = [/\/room\//, /\/italy\/(map_bg|burano_bg|burano2_bg|vap_stop|vap_sea|vap_mur|pip_rail)\.webp$/,
  /\/italy\/(pip|fairy|fog|tr|cat|pf|pp|pw)_[a-z0-9]+\.webp$/, /\/italy\/pip_blow\.webp$/, /\/italy\/magic\//, /\/italy\/toys\/burano2?\.webp$/];
E.preload = (E.preload || []).filter(p => KEEP.some(r => r.test(p)));

/* no passport or photo album in the taster */
document.body.classList.add('demo');
{ const st = document.querySelector('#start .card'); if (st) { const h = st.querySelector('h1'), ps = st.querySelectorAll('p');
  if (h) h.textContent = "Pip's World Trip: a taste of Venice";
  if (ps[0]) ps[0].textContent = 'Pip has a secret room with a starry door. Hop through and take the water bus to Burano, the island of colorful houses!';
  const sc = document.getElementById('sCode'); if (sc) sc.style.display = 'none'; } }
const css = document.createElement('style');
css.textContent = `body.demo #tPass, body.demo #tCam { display:none !important }
#demoEnd .pics { display:flex; gap:1.4cqw; justify-content:center; margin:1.2cqw 0 1.4cqw }
#demoEnd figure { margin:0; width:15cqw }
#demoEnd figure img { width:100%; aspect-ratio:16/9; object-fit:cover; border-radius:1cqw; display:block; box-shadow:0 .3cqw 1cqw rgba(0,0,0,.25) }
#demoEnd figcaption { font-size:1.35cqw; margin-top:.4cqw; color:#6a4a2a }
#demoEnd .row { display:flex; gap:1.4cqw; justify-content:center; flex-wrap:wrap }`;
document.head.appendChild(css);

/* v25b (12/21): visit counter steps (GoatCounter, account cosmicblueprint). Each step is counted once per page load.
   The script tag in index.html counts the page view; steps go as events (path without a leading slash). */
const SENT = {}, Q = [];
function step(name, title) { if (SENT[name]) return; SENT[name] = 1; Q.push({ path: name, title: title, event: true }); flush(); }
function flush() { const g = window.goatcounter; if (!g || !g.count) return; while (Q.length) { try { g.count(Q.shift()); } catch (e) {} } }
setInterval(flush, 2000);
E.demoStep = step; E.demoSent = SENT;
setInterval(() => { let id = ''; try { id = E.sceneId(); } catch (e) {}
  if (id === 'map') step('taste-map', 'Taster: reached the map');
  if (id === 'burano' || id === 'burano2') step('taste-burano', 'Taster: reached Burano');
  const f = document.querySelector('#boxhost iframe'); if (f && /silwall/.test(f.src + (f.srcdoc ? 'silwall' : ''))) step('taste-wall', 'Taster: started the shadow wall'); }, 1000);
addEventListener('message', e => { const m = e.data; if (m && m.type === 'pip-box-done' && (m.stars | 0) > 0) step('taste-wall-pass', 'Taster: passed a shadow wall'); });

const PICS = [['rialto_bg', 'Rialto Bridge'], ['murano_bg', 'Murano glass island'], ['bookshop_bg', 'A bookshop with a boat inside'], ['sanmarco_bg', "St. Mark's Square"]];
E.demoEnd = function () {
  step('taste-end', 'Taster: saw the end card');
  let pn = document.getElementById('demoEnd');
  if (!pn) { pn = document.createElement('div'); pn.id = 'demoEnd'; pn.className = 'panel'; document.getElementById('stage').appendChild(pn); }
  pn.innerHTML = `<div class="card"><h1>That was just a little taste of Venice!</h1>
    <p>On the full trip, Pip delivers masks by gondola, makes glass on Murano, finds hidden treasures and fills the secret room with souvenirs.</p>
    <div class="pics">${PICS.map(([f, t]) => `<figure><img src="${E.url('img/italy/demo/' + f + '.webp')}" alt=""><figcaption>${t}</figcaption></figure>`).join('')}</div>
    <div class="row"><button class="big" id="deWall">Play the shadow wall again</button><button class="big soft" id="deStay">Keep looking around</button></div></div>`;
  pn.querySelector('#deWall').onclick = () => { pn.style.display = 'none'; const m = E.scenes.burano2 && E.scenes.burano2.menu; const it = m && m.find(q => /shadow wall/i.test(q.en)); if (it) it.go(); };
  pn.querySelector('#deStay').onclick = () => { pn.style.display = 'none'; E.refreshMenu(); };
  pn.style.display = 'flex';
};
})();
