// DOM overlays in an old-manuscript style (gold on dark parchment, serif). Kept out of the ASCII field on purpose.
import { S, settings, setSetting } from './state.js';
import { WORDS, LEGENDS, SECRETS } from './data/dialogue.js';

const css = `
:root{--gold:#e9c46a;--gold2:#b8862f;--ink:#1a0f06;--paper:#2a1a0c}
.ms{font-family:'Palatino Linotype','Book Antiqua',Palatino,Georgia,serif;color:var(--gold)}
#ui{position:fixed;inset:0;pointer-events:none;z-index:5}
#ui>*{pointer-events:auto}
#objective{position:absolute;right:14px;top:10px;padding:7px 14px;background:#000d;border:1px solid #b8862f66;border-radius:4px;font:600 13px 'Segoe UI',system-ui,sans-serif;color:#fce49e;pointer-events:auto;cursor:pointer;display:none;opacity:0;transition:opacity 0.35s ease;max-width:min(44vw,400px);text-align:right}
#objective.on{display:block;opacity:1}
#sub{position:absolute;left:50%;bottom:calc(24px + var(--sab,0px));transform:translateX(-50%);font:700 15px Georgia,serif;color:var(--gold);text-shadow:0 1px 4px #000;pointer-events:none;display:none;text-align:center;background:#140a04cc;padding:4px 14px;border-radius:4px;border:1px solid #b8862f66;opacity:0;transition:opacity 0.3s}
#sub small{display:block;font:12px 'Segoe UI',sans-serif;color:#d9c9a3;font-weight:400}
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
#toast2{position:absolute;left:50%;bottom:calc(52px + var(--sab,0px));transform:translateX(-50%);max-width:min(620px,92vw);padding:8px 14px;background:#000d;border:1px solid #6b5420;color:#fde;font:600 14px/1.4 'Segoe UI',sans-serif;text-align:center;display:none;pointer-events:none}
#card{position:absolute;left:0;right:0;top:12%;display:none;flex-direction:column;align-items:center;justify-content:flex-start;pointer-events:none;text-align:center;opacity:0;transition:opacity 0.6s ease-in-out}
#card h2{margin:0;font:700 clamp(20px,3.6vw,36px) Georgia,'Palatino Linotype',serif;color:var(--gold);letter-spacing:.08em;text-shadow:0 0 16px #e9c46a66,0 2px 4px #000}
#card p{margin:4px 0 0;font:italic clamp(13px,1.8vw,18px) Georgia,serif;color:#d9c9a3;text-shadow:0 1px 3px #000}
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

:root{--sat:env(safe-area-inset-top,0px);--sar:env(safe-area-inset-right,0px);--sab:env(safe-area-inset-bottom,0px);--sal:env(safe-area-inset-left,0px)}
#touch{position:absolute;inset:0;display:none;pointer-events:none}
body.touch #touch{display:block}
#joy{position:absolute;width:132px;height:132px;margin:-66px 0 0 -66px;border-radius:50%;border:2px solid #e9c46a88;background:#0007;display:none;pointer-events:none}
#joy i{position:absolute;left:50%;top:50%;width:58px;height:58px;margin:-29px 0 0 -29px;border-radius:50%;background:radial-gradient(#f2d98a,#b8862f);box-shadow:0 0 14px #e9c46a99}
#joy.run i{box-shadow:0 0 22px #fff6c8}
#joyzone{position:absolute;left:0;top:0;bottom:0;width:45%;pointer-events:auto;touch-action:none}
#acts{position:absolute;right:calc(10px + var(--sar));bottom:calc(14px + var(--sab));width:230px;height:230px;pointer-events:none}
#acts button{position:absolute;pointer-events:auto;touch-action:none;border-radius:50%;background:#140a04cc;border:2px solid var(--gold2);color:#f5e6c4;font:700 11px Georgia,serif;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.05;padding:0}
#acts button.silat-btn{opacity:0;pointer-events:none;transform:scale(0.85);transition:opacity 0.25s ease,transform 0.25s ease}
body.combat #acts button.silat-btn{opacity:1;pointer-events:auto;transform:scale(1)}
#acts button svg{width:24px;height:24px;margin-bottom:2px;stroke:currentColor;fill:none;stroke-width:2}
#acts button.press{background:#5a3a16;border-color:var(--gold)}
#acts button.pulse{animation:pulse .9s infinite;border-color:#ffe08a;box-shadow:0 0 18px #ffd86a}
@keyframes pulse{50%{background:#8a6a1e;box-shadow:0 0 30px #ffe08a}}
#bTang{width:68px;height:68px;right:150px;bottom:6px}
#bPuk{width:68px;height:68px;right:122px;bottom:78px}
#bSep{width:68px;height:68px;right:62px;bottom:128px}
#bCtx{width:96px;height:96px;right:0;bottom:0;font-size:12px;border-color:var(--gold);opacity:0;pointer-events:none;transform:scale(0.9);transition:opacity 0.2s ease,transform 0.2s ease}
#bCtx.on{opacity:1;pointer-events:auto;transform:scale(1);box-shadow:0 0 16px #e9c46a88}
#bCtx b{font:700 22px Georgia,serif;margin-bottom:2px}
#bKit{position:absolute;right:calc(8px + var(--sar));top:calc(64px + var(--sat));width:50px;height:50px;border-radius:50%;background:#140a04cc;border:2px solid var(--gold2);color:var(--gold);font:700 11px Georgia,serif;padding:0;pointer-events:auto;touch-action:none;display:none}
body.touch #bKit{display:block}
body.touch #objective{top:var(--sat);right:var(--sar)}
body.intitle #touch,body.intitle #bKit,body.intitle #objective,body.intitle #rot,body.inend #touch,body.inend #bKit{display:none!important}
body.indlg #acts,body.indlg #rot,body.inkit #acts,body.inkit #rot,body.inkit #bKit,body.inkit #joyzone{display:none!important}
body.touch #toast2{bottom:auto;top:calc(118px + var(--sat))}
@media (max-width:600px){body.touch #toast2{top:calc(96px + var(--sat))}}
body.touch #help,body.touch #fpsc{display:none!important}
#rot{position:absolute;left:50%;bottom:calc(250px + var(--sab));transform:translateX(-50%);max-width:88vw;padding:8px 14px;background:#000d;border:1px solid var(--gold2);color:#fde;font:600 14px 'Segoe UI',sans-serif;text-align:center;display:none;pointer-events:auto}
@media (max-width:600px){
  #objective{left:0;right:0;max-width:none;border-radius:0;text-align:left;padding:6px 12px;padding-top:calc(6px + var(--sat));font-size:14px}
  #objective small{display:none}
  body.touch #objective{top:0;right:0}
  #bKit{top:calc(46px + var(--sat))}
  #fpsc{display:none!important}
}
body.touch #dlg2{bottom:calc(10px + var(--sab));width:min(640px,94vw - var(--sal) - var(--sar))}
body.touch #dlg2 .m{font-size:16px}
#dlg2 .ch button{min-height:48px;font-size:16px}
body.touch #dlg2 .ch{flex-direction:column}
body.touch #dlg2 .ch button{width:100%;text-align:left}
#title,#kitab .page,#ending{-webkit-overflow-scrolling:touch}
#title{overflow:auto;padding:calc(10px + var(--sat)) 12px calc(10px + var(--sab))}
#kitab .page{max-height:calc(100vh - 20px - var(--sat) - var(--sab));overflow:hidden}
#kitab .body{overflow:auto;overscroll-behavior:contain}
#ending{overflow:auto}
body.touch #prompt{top:56%}
@media (max-width:600px){#title h1{letter-spacing:.06em}#title button{min-width:70vw}}
#fade2{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none}
`;

const el = (tag, id, html = '') => { const e = document.createElement(tag); if (id) e.id = id; e.innerHTML = html; return e; };

export function createUI(cb) {
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const root = el('div', 'ui'); document.body.appendChild(root);
  const banner = el('div', 'banner'), objective = el('div', 'objective'), prompt = el('div', 'prompt'), dlg = el('div', 'dlg2'), toast = el('div', 'toast2'),
    card = el('div', 'card', '<h2></h2><p></p>'), title = el('div', 'title'), kitab = el('div', 'kitab'), ending = el('div', 'ending'),
    touch = el('div', 'touch', `<div id="joyzone"></div><div id="joy"><i></i></div>
      <div id="acts">
        <button id="bTang" class="silat-btn" aria-label="Tangkis"><svg viewBox="0 0 24 24"><path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"/></svg>TANGKIS<br>block</button>
        <button id="bPuk" class="silat-btn" aria-label="Pukulan"><svg viewBox="0 0 24 24"><path d="M5 12h10M11 7l5 5-5 5M19 6v12"/></svg>PUKULAN<br>strike</button>
        <button id="bSep" class="silat-btn" aria-label="Sepak"><svg viewBox="0 0 24 24"><path d="M6 20l5-8 3 2 5-7M14 14l-4 6"/></svg>SEPAK<br>kick</button>
        <button id="bCtx"><b>E</b><span id="ctxl"></span></button>
      </div><button id="bKit" aria-label="Kitab">Kitab</button>
      <div id="rot"></div>`);
  [banner, objective, prompt, dlg, toast, card, title, kitab, ending, touch].forEach(n => root.appendChild(n));
  const $ = s => document.querySelector(s);
  document.getElementById('hud').style.display = 'none';
  const help = document.getElementById('help'); if (help) help.style.display = 'none';

  // ---------- objective (on-demand: Malay only, shows for 4s on change/ping) ----------
  const subEl = root.querySelector('#sub');
  let objTimer = 0, subTimer = 0;
  function setObjective(o, dur = 4.0) {
    if (!o) { objective.style.display = 'none'; objective.classList.remove('on'); return; }
    objective.innerHTML = o.ms || '';
    objective.style.display = 'block';
    requestAnimationFrame(() => objective.classList.add('on'));
    objTimer = dur;
  }
  function pingObjective() {
    const o = cb.objective();
    if (o) setObjective(o, 4.0);
  }
  objective.addEventListener('pointerdown', e => { e.stopPropagation(); pingObjective(); });
  function setPrompt(text) { prompt.textContent = text || ''; prompt.style.display = text ? 'block' : 'none'; }
  function setBanner(ms, en) { if (!ms) { banner.style.display = 'none'; return; } banner.innerHTML = `${ms}<small>(${en})</small>`; banner.style.display = 'block'; }
  let toastT = 0;
  function say(ms, en) {
    // Hide objective while toast shows so they never stack
    objective.classList.remove('on'); objective.style.display = 'none'; objTimer = 0;
    toast.innerHTML = ms + (en ? `<br><span style="color:#9ab;font-weight:400">${en}</span>` : '');
    toast.style.display = 'block'; toastT = 3.6;
  }
  function saySub(ms, en, dur = 2.8) {
    if (!subEl) return;
    subEl.innerHTML = ms + (en ? `<small>(${en})</small>` : '');
    subEl.style.display = 'block';
    requestAnimationFrame(() => subEl.style.opacity = '1');
    subTimer = dur;
  }
  // ---------- dialogue ----------
  const D = { active: false, lines: [], i: 0, resolve: null, choice: 0, wait: false, onFx: null, fxDone: -1 };
  function renderLine() {
    const L = D.lines[D.i];
    let h = `<div class="who">${L.who || ''}</div>`;
    if (L.fl) h += `<div class="fl">${L.fl.t} <span style="color:#7aa;font-weight:400">— ${L.fl.lang}: “${L.fl.en}”</span></div>`;
    h += `<div class="m">${L.ms}</div><div class="e">(${L.en})</div>`;
    if (L.choices) { h += '<div class="ch">' + L.choices.map((c, k) => `<button data-k="${k}" class="${k === D.choice ? 'on' : ''}">${k + 1}. ${c.ms}<br><small style="font:12px Segoe UI;color:#9ab">${c.en}</small></button>`).join('') + '</div><div class="go">1-3 / klik · choose</div>'; }
    else h += `<div class="go">[E] seterusnya ▼ (next)</div>`;
    dlg.innerHTML = h; dlg.style.display = 'block'; document.body.classList.add('indlg');
    dlg.querySelectorAll('button').forEach(b => b.onclick = () => choose(+b.dataset.k));
    if (D.onFx && L.fx && D.fxDone !== D.i) { D.fxDone = D.i; D.onFx(L.fx, L); }
  }
  function say2(lines, onFx) {
    return new Promise(res => { D.active = true; D.lines = lines.map(l => ({ ...l })); D.i = 0; D.choice = 0; D.resolve = res; D.onFx = onFx; D.fxDone = -1; renderLine(); });
  }
  function skip() { if (!D.active) return; while (D.i < D.lines.length) { const L = D.lines[D.i]; if (D.onFx && L.fx && D.fxDone !== D.i) { D.fxDone = D.i; D.onFx(L.fx, L); } D.i++; } end(); }
  function end() { D.active = false; dlg.style.display = 'none'; document.body.classList.remove('indlg'); const r = D.resolve; D.resolve = null; if (r) r(); }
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

  // ---------- area card (fades in/out over 2.5s, queues onDone so objective shows after) ----------
  let cardT = 0, onCardDone = null;
  function showCard(ms, en, onDone) {
    card.querySelector('h2').textContent = ms; card.querySelector('p').textContent = en;
    card.style.display = 'flex';
    requestAnimationFrame(() => card.style.opacity = '1');
    cardT = 2.5; onCardDone = onDone;
  }
  // ---------- title ----------
  function showTitle(hasSave, h) {
    title.innerHTML = `<h1>HIKAYAT MELAKA</h1><div class="rule"></div><div class="sub">Melaka, 1450</div>
      <button id="bStart">${hasSave ? 'Teruskan (Continue)' : 'Ketik untuk mula (Start)'}</button>
      ${hasSave ? '<button id="bRestart">Mula semula (Restart)</button>' : ''}
      <button id="bFull">Skrin penuh (Fullscreen)</button>
      <div class="hint">[E] / Ketik untuk mula (Press E / tap to start) · WASD gerak · SPACE jurus · J Kitab</div>`;
    title.style.display = 'flex'; title.className = 'ms'; document.body.classList.add('intitle');
    title.onpointerdown = e => { if (e.target === title || e.target.closest('h1,.sub,.hint,.rule')) cb.press('e'); };
    const fb = $('#bFull'); const FS = document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen;
    if (!FS) fb.style.display = 'none';
    fb.onclick = async () => { try { await (FS.call(document.documentElement)); if (screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(() => { }); } catch (e) { /* not allowed here */ } };
    $('#bStart').onclick = () => h.start(); const r = $('#bRestart'); if (r) r.onclick = () => h.restart();
  }
  function hideTitle() { title.style.display = 'none'; document.body.classList.remove('intitle'); }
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
        <h4>Tetapan <span class="en">(Settings)</span></h4><p><button id="kGuide" style="background:#1a0f06;border:1px solid var(--gold2);color:#f5e6c4;padding:9px 16px;min-height:44px;font:600 15px Georgia,serif;cursor:pointer">Penunjuk arah: ${settings.guide ? 'Hidup' : 'Mati'} <span style="font:13px 'Segoe UI',sans-serif;color:#9ab">(Guide: ${settings.guide ? 'On' : 'Off'})</span></button></p>
        <h4>Barang dibawa <span class="en">(Items)</span></h4><p class="en">${S.items.length ? S.items.map(i => ({ songket: 'songket', benang: 'benang emas', kotak: 'kotak cendana', attar: 'minyak wangi', daun: 'daun Melaka', lada: 'lada' }[i] || i)).join(', ') : '—'}</p>`;
    } else if (tab === 1) {
      b = S.words.length ? S.words.map(k => `<div class="row"><b>${WORDS[k].ms}</b><span class="en">${WORDS[k].en}</span></div>`).join('') : '<p class="en">Belum ada kata. (No words learned yet.)</p>';
    } else {
      const items = [...S.legends.map(k => LEGENDS[k]), ...S.secrets.map(k => SECRETS[k])];
      b = items.length ? items.map(x => `<h4>${x.title} <span class="en">(${x.en})</span></h4><p style="white-space:pre-line">${x.ms}</p><p class="en">${x.enText}</p>`).join('') : '<p class="en">Belum ada hikayat. (No legends heard yet.)</p>';
    }
    kitab.innerHTML = `<div class="page ms"><h3>KITAB</h3><div class="tabs">${tabs.map((t, i) => `<button data-t="${i}" class="${i === tab ? 'on' : ''}">${t}</button>`).join('')}</div><div class="body">${b}</div><div class="foot">J / Tab / Esc tutup (close) · ← → tukar tab <button id="kClose" style="margin-left:10px;background:#1a0f06;border:1px solid var(--gold2);color:#f5e6c4;padding:8px 18px;font:600 15px Georgia,serif;min-height:44px;cursor:pointer">Tutup (Close)</button></div></div>`;
    const kg = kitab.querySelector('#kGuide'); if (kg) kg.onclick = () => { setSetting('guide', !settings.guide); renderKitab(); };
    const kc = kitab.querySelector('#kClose'); if (kc) kc.onclick = () => toggleKitab(false);
    kitab.querySelectorAll('.tabs button').forEach(x => x.onclick = () => { tab = +x.dataset.t; renderKitab(); });
  }
  const kitabOpen = () => kitab.style.display === 'flex';
  function toggleKitab(force) { const open = force === undefined ? !kitabOpen() : force; kitab.style.display = open ? 'flex' : 'none'; document.body.classList.toggle('inkit', open); if (open) renderKitab(); cb.onKitab && cb.onKitab(open); }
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
    ending.style.display = 'flex'; ending.className = ''; document.body.classList.add('inend');
    $('#eRestart').onclick = () => h.restart(); $('#eSkip').onclick = () => ending.classList.add('done');
    setTimeout(() => ending.classList.add('done'), 39000);
  }
  const endingOpen = () => ending.style.display === 'flex';
  function hideEnding() { ending.style.display = 'none'; }

  // ---------- per-frame ----------
  function tick(dt) {
    if (toastT > 0 && (toastT -= dt) <= 0) toast.style.display = 'none';
    if (subTimer > 0) {
      subTimer -= dt;
      if (subTimer <= 0.4) subEl.style.opacity = '0';
      if (subTimer <= 0) subEl.style.display = 'none';
    }
    if (objTimer > 0) {
      objTimer -= dt;
      if (objTimer <= 0.35) objective.classList.remove('on');
      if (objTimer <= 0) objective.style.display = 'none';
    }
    if (cardT > 0) {
      cardT -= dt;
      if (cardT <= 0.6) card.style.opacity = '0';
      if (cardT <= 0) {
        card.style.display = 'none';
        if (onCardDone) { const fn = onCardDone; onCardDone = null; fn(); }
      }
    }
  }
  const fadeEl = el('div', 'fade2'); root.appendChild(fadeEl);
  /* touch handlers are wired below by initTouch() */

  // ---------- touch controls ----------
  const Tq = s => touch.querySelector(s);
  const joyEl = Tq('#joy'), knob = Tq('#joy i'), zone = Tq('#joyzone');
  const JR = 56;   // knob travel radius in px
  let joyId = null, joyOx = 0, joyOy = 0;
  const joyState = { x: 0, y: 0, mag: 0, run: false, active: false };
  function showTouch() { document.body.classList.add('touch'); }
  if (cb.mobile) showTouch();
  addEventListener('pointerdown', e => { if (e.pointerType === 'touch' || e.pointerType === 'pen') showTouch(); }, { capture: true, passive: true });
  zone.addEventListener('pointerdown', e => {
    if (joyId !== null || e.clientX > innerWidth * .45) return;
    joyId = e.pointerId; joyOx = e.clientX; joyOy = e.clientY; zone.setPointerCapture(e.pointerId);
    joyEl.style.left = joyOx + 'px'; joyEl.style.top = joyOy + 'px'; joyEl.style.display = 'block'; joyState.active = true; e.preventDefault();
  });
  zone.addEventListener('pointermove', e => {
    if (e.pointerId !== joyId) return;
    let dx = e.clientX - joyOx, dy = e.clientY - joyOy; const d = Math.hypot(dx, dy), k = d > JR ? JR / d : 1;
    knob.style.transform = `translate(${dx * k}px,${dy * k}px)`;
    const m = Math.min(1, d / JR), dead = .12;
    joyState.mag = m < dead ? 0 : (m - dead) / (1 - dead); joyState.x = d ? dx / d : 0; joyState.y = d ? dy / d : 0;
    joyState.run = m > .92; joyEl.classList.toggle('run', joyState.run); e.preventDefault();
  });
  const joyEnd = e => { if (e.pointerId !== joyId) return; joyId = null; joyEl.style.display = 'none'; knob.style.transform = ''; joyState.x = joyState.y = joyState.mag = 0; joyState.run = joyState.active = false; };
  zone.addEventListener('pointerup', joyEnd); zone.addEventListener('pointercancel', joyEnd); zone.addEventListener('lostpointercapture', joyEnd);
  const bind = (id, fn) => { const b = Tq(id); b.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); b.setPointerCapture(e.pointerId); b.classList.add('press'); fn(); }); const up = () => b.classList.remove('press'); b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); b.addEventListener('lostpointercapture', up); };
  bind('#bTang', () => cb.attack(0)); bind('#bPuk', () => cb.attack(1)); bind('#bSep', () => cb.attack(2)); bind('#bCtx', () => cb.press('e'));
  const kb = Tq('#bKit'); kb.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); cb.press('j'); });
  let pulseK = -2; const moveBtns = [Tq('#bTang'), Tq('#bPuk'), Tq('#bSep')];
  function pulseMove(k) { if (k === pulseK) return; pulseK = k; moveBtns.forEach((b, i) => b.classList.toggle('pulse', i === k)); }
  const ctxB = Tq('#bCtx'), ctxL = Tq('#ctxl'); let ctxText = null;
  function setContext(text) { if (text === ctxText) return; ctxText = text; ctxB.classList.toggle('on', !!text); ctxL.textContent = text || ''; }
  // dialogue: tap anywhere on the box to advance
  dlg.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; if (D.active) { e.preventDefault(); advance(); } });
  // portrait hint (dismissible, never blocks play)
  const rot = Tq('#rot'); let rotDismissed = false;
  function checkRot() { const show = document.body.classList.contains('touch') && innerHeight > innerWidth && !rotDismissed; rot.style.display = show ? 'block' : 'none'; }
  rot.innerHTML = 'Pusingkan telefon untuk pengalaman terbaik<br><span style="font-weight:400;color:#9ab">Rotate your phone for the best experience</span>';
  rot.addEventListener('pointerdown', e => { e.stopPropagation(); rotDismissed = true; checkRot(); });
  addEventListener('resize', checkRot); setInterval(checkRot, 1500); checkRot();

  return { joy: joyState, pulseMove, setContext, banner: setBanner, saySub, pingObjective, skip, setObjective, setPrompt, say, dialogue: say2, D, advance, choose, showCard, showTitle, hideTitle, titleOpen, toggleKitab, kitabOpen, kitabKey, showEnding, endingOpen, hideEnding, tick, fade(v) { fadeEl.style.opacity = v; }, busy: () => D.active || kitabOpen() || titleOpen() || endingOpen(), setChoice(k) { D.choice = k; renderLine(); } };
}
