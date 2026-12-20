/* Pip World Trip: VOICE v1 (2026-11-09, engine part)
   Reads every speech bubble aloud with the browser's own speech (no sound files, no extra size).
   English only. Korean stays as text under it. Pip and the fairy get different pitch and speed.
   Toolbar button "Voice" turns it on and off (saved in settings.voice, on by default).
   No speech in this browser: the button hides and the game is text only, as before.
   Mini games in iframes get { voice } in pip-box-init and read their own lines. */
(function () {
'use strict';
const E = PipEngine, SP = window.speechSynthesis, $ = id => document.getElementById(id);
let VOICE = null, AU = null;
/* v20f (11/13): Pip's recorded voice (Kokoro af_bella, pitch +8%, Ttochi's choice B). A line not in voice/list.js: browser speech. */
const VL = window.PIP_VOICE || {}, VF = window.FAIRY_VOICE || {}, VN = Object.keys(VL).length;
/* v20k (11/16): the fairy has her own files too (voice/fairy). */
const isFairy = w => /fairy|요정/i.test(String(w || ''));
const norm = t => String(t).replace(/<[^>]+>/g, '').replace(/["“”]/g, '').replace(/★/g, ' star').replace(/\s+/g, ' ').trim();
const hash = t => { let x = 0x811c9dc5; for (let i = 0; i < t.length; i++) { x ^= t.charCodeAt(i); x = Math.imul(x, 0x01000193) >>> 0; } return x.toString(16).padStart(8, '0'); };
const V = E.voice = { ok: !!SP, PIP: { pitch: 1.3, rate: .95 }, FAIRY: { pitch: 1.8, rate: 1.1 }, OTHER: { pitch: 1, rate: .95 } };
V.on = () => (!!SP || VN > 0) && E.save.data.settings.voice !== false;
function pick() { if (!SP) return; const vs = SP.getVoices().filter(v => /^en/i.test(v.lang));
  const sc = v => (/en-us/i.test(v.lang) ? 10 : 0) + (/natural|neural|online|premium|enhanced|google|siri/i.test(v.name) ? 20 : 0) + (/samantha|aria|jenny|ava|allison/i.test(v.name) ? 8 : 0) + (v.localService ? 2 : 0);
  VOICE = vs.sort((a, b) => sc(b) - sc(a))[0] || null; }
if (SP) { pick(); SP.onvoiceschanged = pick; }
V.stop = () => { if (SP) SP.cancel(); if (AU) { AU.onended = AU.onerror = null; AU.pause(); AU = null; } };
V.file = function (text, onend, who) { const h = hash(norm(text)), fy = isFairy(who); if (!(fy ? VF : VL)[h]) return false; V.stop();
  const a = new Audio(E.url('voice/' + (fy ? 'fairy/' : 'pip/') + h + '.mp3')); AU = a; let f = false; const fin = () => { if (f) return; f = true; if (AU === a) AU = null; if (onend) onend(); };
  a.onended = fin; a.onerror = fin; const p = a.play(); if (p && p.catch) p.catch(fin); return true; };
V.has = text => !!VL[hash(norm(text))];
const JPW = [[/Itadakimasu/gi, 'Ee-tah-dah-kee-mahss'], [/Kiyomizu-yaki/gi, 'Kee-yoh-mee-zoo-yah-kee'], [/\bnigiri\b/gi, 'nee-ghee-ree'], [/\bgunkan\b/gi, 'goon-kahn'], [/\bikura\b/gi, 'ee-koo-rah'],
  [/\bakami\b/gi, 'ah-kah-mee'], [/\bgeta\b/gi, 'geh-tah'], [/Saba-zushi/gi, 'Sah-bah zoo-shee'], [/\btonkotsu\b/gi, 'tohn-koh-tsoo'],
  [/\bshoyu\b/gi, 'show-yoo'], [/\bgyoza\b/gi, 'gyoh-zah'], [/\btamago\b/gi, 'tah-mah-go'], [/\bgari\b/gi, 'gah-ree'], [/\bnoren\b/gi, 'no-ren'], [/Irasshaimase/gi, 'Ee-rah-shy-mah-seh'], [/kyo-yasai/gi, 'kyoh-yah-sigh'], [/\bmoso\b/gi, 'moh-soh'], [/\bSagano\b/g, 'Sah-gah-no'], [/\bKatsura\b/g, 'Kah-tsoo-rah']];
V.speak = function (text, who) {
  if (!V.on() || !text) return;
  const w0 = String(who || ''); if ((!w0 || /pip|핍/i.test(w0)) && V.file(text)) return;
  if (isFairy(w0) && V.file(text, null, 'fairy')) return;
  V.stop(); if (!SP) return;
  /* v24f (11/22): Japanese words written so English browser voices say them the Japanese way (Ttochi: nigiri sounded like 'nai-jee-rai'); a line with a Japanese word goes a little slower. Only for browser speech, recorded files are found by the original text. */
  let t = String(text).replace(/<[^>]+>/g, '').replace(/["“”]/g, '').replace(/★/g, ' star'), jp = false;
  JPW.forEach(q => { if (q[0].test(t)) { jp = true; t = t.replace(q[0], q[1]); } });
  const u = new SpeechSynthesisUtterance(t);
  if (VOICE) u.voice = VOICE; u.lang = 'en-US';
  const w = String(who || ''), p = /fairy|요정/i.test(w) ? V.FAIRY : !w || /pip|핍/i.test(w) ? V.PIP : V.OTHER;
  u.pitch = p.pitch; u.rate = jp ? p.rate * .82 : p.rate; SP.speak(u);
};
/* hook the speech bubble: E.say(en, ko, opt) is used by every line (E.talk too) */
const say0 = E.say, hush0 = E.hush;
E.say = function (en, ko, opt = {}) { say0(en, ko, opt); V.speak(en, opt.who); };   // the engine keeps the bubble longer while the voice is on
E.hush = function () { V.stop(); hush0(); };
/* tool bar button */
function addBtn() { const tools = $('tools'); if (!tools || $('tVoice') || (!SP && !VN)) return;
  const b = document.createElement('button'); b.id = 'tVoice';
  const paint = () => { b.textContent = V.on() ? 'Voice' : 'Voice off'; b.title = '읽어 주기'; b.classList.toggle('on', V.on()); };
  b.onclick = () => { E.audio(); const s = E.save.data.settings; s.voice = !V.on(); E.save.store(); if (!s.voice) V.stop(); paint(); E.snd.tap(); };
  tools.appendChild(b); paint(); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addBtn); else setTimeout(addBtn, 0);
})();
