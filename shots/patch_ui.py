G = r'C:\Users\user\Documents\gamejam\game'
u = open(G + r'\ui.js', encoding='utf8').read()

# ---------- CSS ----------
old_touch_css = u[u.index("#touchbar{"):u.index("#fade2{")]
new_css = r'''
:root{--sat:env(safe-area-inset-top,0px);--sar:env(safe-area-inset-right,0px);--sab:env(safe-area-inset-bottom,0px);--sal:env(safe-area-inset-left,0px)}
#touch{position:absolute;inset:0;display:none;pointer-events:none}
body.touch #touch{display:block}
#joy{position:absolute;width:132px;height:132px;margin:-66px 0 0 -66px;border-radius:50%;border:2px solid #e9c46a88;background:#0007;display:none;pointer-events:none}
#joy i{position:absolute;left:50%;top:50%;width:58px;height:58px;margin:-29px 0 0 -29px;border-radius:50%;background:radial-gradient(#f2d98a,#b8862f);box-shadow:0 0 14px #e9c46a99}
#joy.run i{box-shadow:0 0 22px #fff6c8}
#joyzone{position:absolute;left:0;top:0;bottom:0;width:45%;pointer-events:auto;touch-action:none}
#acts{position:absolute;right:calc(10px + var(--sar));bottom:calc(14px + var(--sab));width:230px;height:230px;pointer-events:none}
#acts button{position:absolute;pointer-events:auto;touch-action:none;border-radius:50%;background:#140a04cc;border:2px solid var(--gold2);color:#f5e6c4;font:700 11px Georgia,serif;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.05;padding:0}
#acts button svg{width:24px;height:24px;margin-bottom:2px;stroke:currentColor;fill:none;stroke-width:2}
#acts button.press{background:#5a3a16;border-color:var(--gold)}
#acts button.pulse{animation:pulse .9s infinite;border-color:#ffe08a;box-shadow:0 0 18px #ffd86a}
@keyframes pulse{50%{background:#8a6a1e;box-shadow:0 0 30px #ffe08a}}
#bTang{width:68px;height:68px;right:150px;bottom:6px}
#bPuk{width:68px;height:68px;right:122px;bottom:78px}
#bSep{width:68px;height:68px;right:62px;bottom:128px}
#bCtx{width:96px;height:96px;right:0;bottom:0;font-size:12px;border-color:var(--gold);opacity:.35}
#bCtx.on{opacity:1;box-shadow:0 0 16px #e9c46a88}
#bCtx b{font:700 22px Georgia,serif;margin-bottom:2px}
#bKit{position:absolute;right:calc(8px + var(--sar));top:calc(64px + var(--sat));width:46px;height:46px;border-radius:50%;background:#140a04cc;border:2px solid var(--gold2);color:var(--gold);font:700 14px Georgia,serif;pointer-events:auto;touch-action:none;display:none}
body.touch #bKit{display:block}
body.touch #objective{top:var(--sat);right:var(--sar)}
body.touch #help,body.touch #fpsc{display:none!important}
#rot{position:absolute;left:50%;top:calc(110px + var(--sat));transform:translateX(-50%);max-width:88vw;padding:8px 14px;background:#000d;border:1px solid var(--gold2);color:#fde;font:600 14px 'Segoe UI',sans-serif;text-align:center;display:none;pointer-events:auto}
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
'''
u = u.replace(old_touch_css, new_css)
u = u.replace("#toast2{position:absolute;left:50%;bottom:52px;", "#toast2{position:absolute;left:50%;bottom:calc(52px + var(--sab,0px));")

# ---------- DOM ----------
u = u.replace("""    touch = el('div', 'touchbar', '<button id="tE">[E]</button><button id="tA">Jurus</button><button id="tK">Kitab</button>');""",
"""    touch = el('div', 'touch', `<div id="joyzone"></div><div id="joy"><i></i></div>
      <div id="acts">
        <button id="bTang" aria-label="Tangkis"><svg viewBox="0 0 24 24"><path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"/></svg>TANGKIS<br>block</button>
        <button id="bPuk" aria-label="Pukulan"><svg viewBox="0 0 24 24"><path d="M5 12h10M11 7l5 5-5 5M19 6v12"/></svg>PUKULAN<br>strike</button>
        <button id="bSep" aria-label="Sepak"><svg viewBox="0 0 24 24"><path d="M6 20l5-8 3 2 5-7M14 14l-4 6"/></svg>SEPAK<br>kick</button>
        <button id="bCtx"><b>E</b><span id="ctxl"></span></button>
      </div><button id="bKit" aria-label="Kitab">Kitab</button>
      <div id="rot"></div>`);""")
u = u.replace("  // the old HUD/help strips from index.html stay, but move up so they do not collide with the dialogue\n", "")

# ---------- touch wiring: replaced old tE/tA/tK handlers ----------
a = u.index("  touch.querySelector('#tE')")
b = u.index("\n", u.index("touch.querySelector('#tK')"))
u = u[:a] + "  /* touch handlers are wired below by initTouch() */" + u[b:]

# ---------- initTouch + pulse + ctx label ----------
u = u.replace("  return { banner: setBanner,", r'''  // ---------- touch controls ----------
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

  return { joy: joyState, pulseMove, setContext, banner: setBanner,''')
open(G + r'\ui.js', 'w', encoding='utf8').write(u)
print('ui ok')
