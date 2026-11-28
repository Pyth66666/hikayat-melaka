// DOM overlays in an old-manuscript style (gold on dark parchment, serif). Kept out of the ASCII field on purpose.
import { S } from './state.js';
import { WORDS, LEGENDS, SECRETS } from './data/dialogue.js';

const css = `
:root{--gold:#e9c46a;--gold2:#b8862f;--ink:#1a0f06;--paper:#2a1a0c}
.ms{font-family:'Palatino Linotype','Book Antiqua',Palatino,Georgia,serif;color:var(--gold)}
#ui{position:fixed;inset:0;pointer-events:none;z-index:5}
#ui>*{pointer-events:auto}
#objective{position:absolute;right:0;top:0;max-width:min(46vw,420px);padding:8px 14px 8px 18px;background:#000d;border-bottom-left-radius:8px;text-align:right;font:600 14px/1.35 'Segoe UI',system-ui,sans-serif;color:#fc9;pointer-events:none}
#objective small{display:block;color:#9ab;font-weight:400}
#prompt{position:absolute;left:50%;top:62%;transform:translateX(-50%);padding:6px 14px;background:#000c;border:1px solid var(--gold2);border-radius:6px;font:600 14px 'Segoe UI',system-ui,sans-serif;color:#fde;display:none;pointer-events:none;white-space:nowrap}
#dlg2{position:absolute;left:50%;bottom:44px;transform:translateX(-50%);width:min(640px,94vw);box-sizing:border-box;padding:14px 20px;background:linear-gradient(#2a1a0cf2,#1a0f06f2);border:2px solid var(--gold2);box-shadow:0 0 0 3px #000a,0 0 24px #e9c46a33;display:none}
#dlg2 .who{font:700 13px 'Palatino Linotype',Georgia,serif;letter-spacing:.12em;text-transform:uppercase;color:var(--gold2);margin-bottom:4px}
#dlg2 .fl{color:#9fd3c7;font:italic 600 15px Georgia,serif;margin-bottom:4px}
#dlg2 .m{font:600 17px/1.5 Georgia,'Palatino Linotype',serif;color:#f5e6c4;white-space:pre-line}
#dlg2 .e{font:14px/1.45 'Segoe UI',system-ui,sans-serif;color:#b9a98a;margin-top:6px;white-space:pre-line}
#dlg2 .go{text-align:right;color:var(--gold2);font:12px 'Segoe UI',sans-serif;margin-top:6px}
#dlg2 .ch{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
#dlg2 .ch button{background:#1a0f06;border:1px solid var(--gold2);color:#f5e6c4;padding:6px 12px;font:600 14px Georgia,serif;cursor:pointer;border-radius:3px}
#dlg2 .ch button:hover,#dlg2 .ch button.on{background:#4a2f12;border-color:var(--gold)}
#banner{position:absolute;left:50%;top:48px;transform:translateX(-50%);padding:8px 18px;background:linear-gradient(#2a1a0cf0,#1a0f06f0);border:1px solid var(--gold2);display:none;text-align:center;font:700 17px Georgia,serif;color:var(--gold);pointer-events:none;letter-spacing:.04em}
#banner small{display:block;color:#b9a98a;font:13px 'Segoe UI',sans-serif;letter-spacing:0}
#toast2{position:absolute;left:50%;bottom:52px;transform:translateX(-50%);max-width:min(620px,92vw);padding:8px 14px;background:#000d;border:1px solid #6b5420;color:#fde;font:600 14px/1.4 'Segoe UI',sans-serif;text-align:center;display:none;pointer-events:none}
#card{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;pointer-events:none;text-align:center;opacity:0;transition:opacity 1.1s}
#card h2{margin:0;font:700 clamp(28px,5.5vw,56px) Georgia,'Palatino Linotype',serif;color:var(--gold);letter-spacing:.06em;text-shadow:0 0 18px #e9c46a77,0 2px 0 #000}
#card p{margin:8px 0 0;font:italic clamp(15px,2.3vw,22px) Georgia,serif;color:#d9c9a3;text-shadow:0 2px 6px #000}
#title{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;text-align:center;background:radial-gradient(ellipse at center,#0000 25%,#000b 100%)}
#title h1{margin:0;font:700 clamp(38px,9vw,96px) Georgia,'Palatino Linotype',serif;color:var(--gold);letter-spacing:.14em;text-shadow:0 0 24px #e9c46a88,0 0 60px #b8862f66,0 4px 0 #000}
#title .sub{font:italic clamp(16px,3vw,30px) Georgia,serif;color:#e8d5a6;margin:6px 0 34px;text-shadow:0 2px 8px #000}
#title .rule{width:min(480px,70vw);height:2px;background:linear-gradient(90deg,#0000,var(--gold),#0000);margin:6px 0}
#title button{display:block;margin:7px auto;min-width:260px;background:#1a0f06cc;border:1px solid var(--gold2);color:#f5e6c4;padding:9px 18px;font:600 16px Georgia,serif;cursor:pointer;border-radius:3px}
#title button:hover{background:#4a2f12;border-color:var(--gold)}
#title .hint{margin-top:14px;font:13px 'Segoe UI',sans-serif;color:#a99}
#kitab{position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:#000a}
#kitab .page{width:min(760px,94vw);height:min(560px,86vh);display:flex;flex-direction:column;background:radial-gradient(#3a2512,#24160a);border:3px double var(--gold2);box-shadow:0 0 40px #000;padding:16px 22px;box-sizing:border-box}
#kitab h3{margin:0 0 8px;text-align:center;font:700 24px Georgia,serif;color:var(--gold);letter-spacing:.2em}
#kitab .tabs{display:flex;gap:6px;justify-content:center;margin-bottom:10px}
#kitab .tabs button{background:#1a0f06;border:1px solid var(--gold2);color:#d9c9a3;padding:6px 16px;font:600 15px Georgia,serif;cursor:pointer}
#kitab .tabs button.on{background:#5a3a16;color:#fff;border-color:var(--gold)}
#kitab .body{flex:1;overflow:auto;color:#ecdcb6;font:15px/1.5 Georgia,serif;padding-right:6px}
#kitab .body h4{margin:12px 0 2px;color:var(--gold);font:700 16px Georgia,serif}
#kitab .body .en{color:#b9a98a;font:14px 'Segoe UI',sans-serif}
#kitab .body .row{border-bottom:1px dotted #6b5420;padding:5px 0;display:flex;justify-content:space-between;gap:12px}
#kitab .foot{text-align:center;color:#a99;font:12px 'Segoe UI',sans-serif;margin-top:8px}
#ending{position:absolute;inset:0;display:none;background:#000e;align-items:flex-start;justify-content:center;overflow:hidden}
#ending .scroll{width:min(680px,92vw);text-align:center;padding-top:100vh;animation:roll 38s linear forwards}
#ending.done .scroll{animation:none;padding-top:6vh}
@keyframes roll{to{transform:translateY(-100%);padding-top:0}}
#ending h1{font:700 clamp(34px,7vw,72px) Georgia,serif;color:var(--gold);letter-spacing:.14em;text-shadow:0 0 22px #e9c46a77;margin:0 0 6px}
#ending h2{font:700 20px Georgia,serif;color:var(--gold);margin:26px 0 6px;letter-spacing:.1em}
#ending p{font:16px/1.5 Georgia,serif;color:#e8d5a6;margin:2px 0}
#ending .en{font:14px 'Segoe UI',sans-serif;color:#a99}
#ending .btns{margin:40px 0 80px}
#ending button{background:#1a0f06;border:1px solid var(--gold2);color:#f5e6c4;padding:9px 22px;margin:0 6px;font:600 16px Georgia,serif;cursor:pointer;border-radius:3px}
#touchbar{position:absolute;right:12px;bottom:56px;display:none;flex-direction:column;gap:10px}
@media(pointer:coarse){#touchbar{display:flex}}
#touchbar button{width:64px;height:64px;border-radius:50%;background:#000a;border:2px solid var(--gold2);color:#fde;font:700 15px Georgia,serif}
#fade2{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none}
`;

const el = (tag, id, html = '') => { const e = document.createElement(tag); if (id) e.id = id; e.innerHTML = html; return e; };

export function createUI(cb) {
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const root = el('div', 'ui'); document.body.appendChild(root);
  const banner = el('div', 'banner'), objective = el('div', 'objective'), prompt = el('div', 'prompt'), dlg = el('div', 'dlg2'), toast = el('div', 'toast2'),
    card = el('div', 'card', '<h2></h2><p></p>'), title = el('div', 'title'), kitab = el('div', 'kitab'), ending = el('div', 'ending'),
    touch = el('div', 'touchbar', '<button id="tE">[E]</button><button id="tA">Jurus</button><button id="tK">Kitab</button>');
  [banner, objective, prompt, dlg, toast, card, title, kitab, ending, touch].forEach(n => root.appendChild(n));
  const $ = s => document.querySelector(s);
  // the old HUD/help strips from index.html stay, but move up so they do not collide with the dialogue
  document.getElementById('hud').style.display = 'none';
  const help = document.getElementById('help'); if (help) help.style.display = 'none';

  // ---------- objective ----------
  function setObjective(o) { objective.innerHTML = o ? `${o.ms}<small>(${o.en})</small>` : ''; objective.style.display = o ? 'block' : 'none'; }
  function setPrompt(text) { prompt.textContent = text || ''; prompt.style.display = text ? 'block' : 'none'; }
  function setBanner(ms, en) { if (!ms) { banner.style.display = 'none'; return; } banner.innerHTML = `${ms}<small>(${en})</small>`; banner.style.display = 'block'; }
  let toastT = 0;
  function say(ms, en) { toast.innerHTML = ms + (en ? `<br><span style="color:#9ab;font-weight:400">${en}</span>` : ''); toast.style.display = 'block'; toastT = 4.2; }

  // ---------- dialogue ----------
  const D = { active: false, lines: [], i: 0, resolve: null, choice: 0, wait: false, onFx: null, fxDone: -1 };
  function renderLine() {
    const L = D.lines[D.i];
    let h = `<div class="who">${L.who || ''}</div>`;
    if (L.fl) h += `<div class="fl">${L.fl.t} <span style="color:#7aa;font-weight:400">— ${L.fl.lang}: “${L.fl.en}”</span></div>`;
    h += `<div class="m">${L.ms}</div><div class="e">(${L.en})</div>`;
    if (L.choices) { h += '<div class="ch">' + L.choices.map((c, k) => `<button data-k="${k}" class="${k === D.choice ? 'on' : ''}">${k + 1}. ${c.ms}<br><small style="font:12px Segoe UI;color:#9ab">${c.en}</small></button>`).join('') + '</div><div class="go">1-3 / klik · choose</div>'; }
    else h += `<div class="go">[E] seterusnya ▼ (next)</div>`;
    dlg.innerHTML = h; dlg.style.display = 'block';
    dlg.querySelectorAll('button').forEach(b => b.onclick = () => choose(+b.dataset.k));
    if (D.onFx && L.fx && D.fxDone !== D.i) { D.fxDone = D.i; D.onFx(L.fx, L); }
  }
  function say2(lines, onFx) {
    return new Promise(res => { D.active = true; D.lines = lines.map(l => ({ ...l })); D.i = 0; D.choice = 0; D.resolve = res; D.onFx = onFx; D.fxDone = -1; renderLine(); });
  }
  function skip() { if (!D.active) return; while (D.i < D.lines.length) { const L = D.lines[D.i]; if (D.onFx && L.fx && D.fxDone !== D.i) { D.fxDone = D.i; D.onFx(L.fx, L); } D.i++; } end(); }
  function end() { D.active = false; dlg.style.display = 'none'; const r = D.resolve; D.resolve = null; if (r) r(); }
  function advance() {
    if (!D.active) return;
    const L = D.lines[D.i]; if (L.choices) return;
    if (++D.i >= D.lines.length) end(); else renderLine();
  }
  function choose(k) {
    if (!D.active) return; const L = D.lines[D.i]; if (!L.choices || !L.choices[k]) return;
    const c = L.choices[k];
    if (c.retry) { D.lines.splice(D.i, 1, { who: L.who, ms: c.retry, en: c.retryEn, choices: L.choices }); D.choice = 0; renderLine(); return; }
    if (++D.i >= D.lines.length) end(); else renderLine();
  }

  // ---------- area card / fade ----------
  let cardT = 0;
  function showCard(ms, en) { card.querySelector('h2').textContent = ms; card.querySelector('p').textContent = en; card.style.display = 'flex'; requestAnimationFrame(() => card.style.opacity = 1); cardT = 3.6; }

  // ---------- title ----------
  function showTitle(hasSave, h) {
    title.innerHTML = `<h1>HIKAYAT MELAKA</h1><div class="rule"></div><div class="sub">Melaka, 1450</div>
      <button id="bStart">${hasSave ? 'Teruskan (Continue)' : 'Ketik untuk mula (Start)'}</button>
      ${hasSave ? '<button id="bRestart">Mula semula (Restart)</button>' : ''}
      <div class="hint">[E] / Ketik untuk mula (Press E / tap to start) · WASD gerak · SPACE jurus · J Kitab</div>`;
    title.style.display = 'flex'; title.className = 'ms';
    $('#bStart').onclick = () => h.start(); const r = $('#bRestart'); if (r) r.onclick = () => h.restart();
  }
  function hideTitle() { title.style.display = 'none'; }
  const titleOpen = () => title.style.display !== 'none';

  // ---------- kitab ----------
  let tab = 0;
  function renderKitab() {
    const tabs = ['Tugasan', 'Kata', 'Hikayat'];
    let b = '';
    if (tab === 0) {
      b = `<h4>Tugasan semasa <span class="en">(Current task)</span></h4><p>${cb.objective().ms}</p><p class="en">${cb.objective().en}</p>
        <h4>Adat dipatuhi <span class="en">(Customs followed)</span></h4><p class="en">${S.customs.length ? S.customs.join(' · ') : '—'}</p>
        <h4>Rahsia ditemui <span class="en">(Secrets found)</span></h4><p class="en">${S.secrets.length} / 4</p>
        <h4>Barang dibawa <span class="en">(Items)</span></h4><p class="en">${S.items.length ? S.items.map(i => ({ songket: 'songket', benang: 'benang emas', kotak: 'kotak cendana', attar: 'minyak wangi', daun: 'daun Melaka', lada: 'lada' }[i] || i)).join(', ') : '—'}</p>`;
    } else if (tab === 1) {
      b = S.words.length ? S.words.map(k => `<div class="row"><b>${WORDS[k].ms}</b><span class="en">${WORDS[k].en}</span></div>`).join('') : '<p class="en">Belum ada kata. (No words learned yet.)</p>';
    } else {
      const items = [...S.legends.map(k => LEGENDS[k]), ...S.secrets.map(k => SECRETS[k])];
      b = items.length ? items.map(x => `<h4>${x.title} <span class="en">(${x.en})</span></h4><p style="white-space:pre-line">${x.ms}</p><p class="en">${x.enText}</p>`).join('') : '<p class="en">Belum ada hikayat. (No legends heard yet.)</p>';
    }
    kitab.innerHTML = `<div class="page ms"><h3>KITAB</h3><div class="tabs">${tabs.map((t, i) => `<button data-t="${i}" class="${i === tab ? 'on' : ''}">${t}</button>`).join('')}</div><div class="body">${b}</div><div class="foot">J / Tab / Esc tutup (close) · ← → tukar tab</div></div>`;
    kitab.querySelectorAll('.tabs button').forEach(x => x.onclick = () => { tab = +x.dataset.t; renderKitab(); });
  }
  const kitabOpen = () => kitab.style.display === 'flex';
  function toggleKitab(force) { const open = force === undefined ? !kitabOpen() : force; kitab.style.display = open ? 'flex' : 'none'; if (open) renderKitab(); cb.onKitab && cb.onKitab(open); }
  kitab.addEventListener('pointerdown', e => { if (e.target === kitab) toggleKitab(false); });
  function kitabKey(k) { if (k === 'arrowright') { tab = (tab + 1) % 3; renderKitab(); } else if (k === 'arrowleft') { tab = (tab + 2) % 3; renderKitab(); } }

  // ---------- ending ----------
  function showEnding(stats, h) {
    const mins = Math.floor(stats.time / 60), secs = Math.floor(stats.time % 60);
    ending.innerHTML = `<div class="scroll ms"><h1>HIKAYAT MELAKA</h1><p class="en">Melaka, 1450</p>
      <h2>Kata dipelajari <span class="en">(Words learned)</span></h2><p>${stats.words}</p>
      <h2>Adat dipatuhi <span class="en">(Customs followed)</span></h2><p>${stats.customs}</p>
      <h2>Hikayat didengar <span class="en">(Legends heard)</span></h2><p>${stats.legends}</p>
      <h2>Rahsia ditemui <span class="en">(Secrets found)</span></h2><p>${stats.secrets} / 4</p>
      <h2>Masa <span class="en">(Time)</span></h2><p>${mins} min ${secs} s</p>
      <h2 style="margin-top:60px">Tamat</h2><p class="en">The End</p>
      <div class="btns"><button id="eRestart">Mula semula (Restart)</button><button id="eSkip">Lihat ringkasan (Skip scroll)</button></div></div>`;
    ending.style.display = 'flex'; ending.className = '';
    $('#eRestart').onclick = () => h.restart(); $('#eSkip').onclick = () => ending.classList.add('done');
    setTimeout(() => ending.classList.add('done'), 39000);
  }
  const endingOpen = () => ending.style.display === 'flex';
  function hideEnding() { ending.style.display = 'none'; }

  // ---------- per-frame ----------
  function tick(dt) {
    if (toastT > 0 && (toastT -= dt) <= 0) toast.style.display = 'none';
    if (cardT > 0 && (cardT -= dt) <= 0) { card.style.opacity = 0; setTimeout(() => { if (cardT <= 0) card.style.display = 'none'; }, 1200); }
  }
  const fadeEl = el('div', 'fade2'); root.appendChild(fadeEl);
  touch.querySelector('#tE').onpointerdown = e => { e.stopPropagation(); cb.press('e'); };
  touch.querySelector('#tA').onpointerdown = e => { e.stopPropagation(); cb.press(' '); };
  touch.querySelector('#tK').onpointerdown = e => { e.stopPropagation(); cb.press('j'); };

  return { banner: setBanner, skip, setObjective, setPrompt, say, dialogue: say2, D, advance, choose, showCard, showTitle, hideTitle, titleOpen, toggleKitab, kitabOpen, kitabKey, showEnding, endingOpen, hideEnding, tick,
    fade(v) { fadeEl.style.opacity = v; }, busy: () => D.active || kitabOpen() || titleOpen() || endingOpen(),
    setChoice(k) { D.choice = k; renderLine(); } };
}
