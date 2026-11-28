G = r'C:\Users\user\Documents\gamejam\game'
m = open(G + r'\main.js', encoding='utf8').read()

m = m.replace("import { OBJECTIVES } from './data/dialogue.js';", "import { PHASES, UI as UITXT } from './data/dialogue.js';\nimport { MOBILE } from './env.js';")
m = m.replace("const A = createAscii(canvas, { w: 6, h: 10 });", "const A = createAscii(canvas, MOBILE ? { w: 7, h: 12 } : { w: 6, h: 10 });")

# objectives now come from the quest phase
m = m.replace("  objective: () => OBJECTIVES[Math.min(S.step, OBJECTIVES.length - 1)],\n  press: k => { pressed[k] = 1; audio.init(); }\n});",
"""  objective: () => quest.objective(), mobile: MOBILE,
  press: k => { pressed[k] = 1; audio.init(); },
  attack: kind => { pendingAttack = kind; audio.init(); },
  touch: () => document.body.classList.contains('touch')
});""")
m = m.replace("const quest = createQuest({ ui, hero, A, areas, P, face, keys, sfx, time: () => t, restart: () => restart() });",
              "const quest = createQuest({ ui, hero, A, areas, P, face, keys, sfx, time: () => t, restart: () => restart(), touch: () => document.body.classList.contains('touch') });")
m = m.replace("const keys = {}, pressed = {};", "const keys = {}, pressed = {};\nlet pendingAttack = -1;")

# canvas pointer: title only; no joystick-by-canvas any more (the left-zone joystick owns movement)
old = m[m.index("canvas.addEventListener('pointerdown'"):m.index("addEventListener('blur'")]
m = m.replace(old, """canvas.addEventListener('pointerdown', e => { audio.init(); if (mode === 'title') pressed.e = 1; });
// resume audio inside the first user gesture (iOS needs this)
['pointerdown', 'touchstart', 'keydown'].forEach(ev => addEventListener(ev, () => audio.init(), { passive: true }));
""")
m = m.replace("let joy = null;\n", "")

# movement: analog touch joystick, keyboard unchanged
m = m.replace("""  if (joy) { const m = Math.hypot(joy.dx, joy.dy); if (m > 10) { ix = joy.dx / Math.max(m, 50); iz = joy.dy / Math.max(m, 50); } }
  const m = Math.hypot(ix, iz); if (m > 1) { ix /= m; iz /= m; }
  const inHall = cur.id === 'balairung', kneeling = hero.kneeling;
  const run = keys.shift && !inHall ? 1.7 : 1,""", """  const J = ui.joy; let joyRun = false;
  if (J.mag > 0) { ix = J.x * J.mag; iz = J.y * J.mag; joyRun = J.run; }
  const m = Math.hypot(ix, iz); if (m > 1) { ix /= m; iz /= m; }
  const inHall = cur.id === 'balairung', kneeling = hero.kneeling;
  const run = (keys.shift || joyRun) && !inHall ? 1.7 : 1,""")
# palace etiquette: joystick run counts as running
m = m.replace("const top = 3.6 * run", "const top = 3.6 * run")

# actions: attack with explicit kind (keyboard SPACE keeps key mapping, touch passes the kind)
m = m.replace("""  if (pressed[' ']) {
    const onMat = cur.mat && P.x > cur.mat.x0 && P.x < cur.mat.x1 && P.z > cur.mat.z0 && P.z < cur.mat.z1;
    if (quest.onAttack(cur.id, onMat) && cur.id === 'kampung') cutGrass();
  }""", """  if (pressed[' '] || pendingAttack >= 0) {
    const onMat = cur.mat && P.x > cur.mat.x0 && P.x < cur.mat.x1 && P.z > cur.mat.z0 && P.z < cur.mat.z1;
    const kind = pendingAttack >= 0 ? pendingAttack : undefined; pendingAttack = -1;
    if (quest.onAttack(cur.id, onMat, kind) && cur.id === 'kampung') cutGrass();
  }
  // context button label for touch
  ui.setContext(near ? ctxLabel(near) : null);""")
m = m.replace("function clearPressed() {", """const ctxLabel = it => {
  const p = it.prompt || '';
  if (/Masuk|Enter/.test(p)) return UITXT.ctx.enter;
  if (/Ambil|Petik|Take|Pick|Tanggal|Sentuh|Touch/.test(p)) return UITXT.ctx.take;
  if (/Periksa|Baca|Lihat|Inspect|Read|Look|Belai|Pet/.test(p)) return UITXT.ctx.inspect;
  return UITXT.ctx.talk;
};
function clearPressed() {""")
# attack also while a dialogue/kitab is up must not queue
m = m.replace("  if (ui.kitabOpen()) { if (pressed.arrowright)", "  if (ui.kitabOpen()) { pendingAttack = -1; if (pressed.arrowright)")
m = m.replace("    clearPressed(); hero.update(dt, 0, t); cur.update(t, dt, P, cam.position); return;\n  }\n  // movement", "    pendingAttack = -1; clearPressed(); hero.update(dt, 0, t); cur.update(t, dt, P, cam.position); return;\n  }\n  // movement")

# objectives follow the quest phase and flash when they change
m = m.replace("  if (S.step !== lastStep) { lastStep = S.step; ui.setObjective(OBJECTIVES[Math.min(S.step, OBJECTIVES.length - 1)]); }",
              "  const ph = quest.phase(); if (ph !== lastPhase) { lastPhase = ph; ui.setObjective(PHASES[ph]); if (mode === 'play' && lastPhase0) sfx('get'); lastPhase0 = true; }")
m = m.replace("lastStep = -1, stepT = 0", "lastStep = -1, lastPhase = '', lastPhase0 = false, stepT = 0")
m = m.replace("  ui.setObjective(OBJECTIVES[Math.min(S.step, OBJECTIVES.length - 1)]); lastStep = S.step; audio.init(); audio.sfx('ui');",
              "  lastPhase = quest.phase(); ui.setObjective(PHASES[lastPhase]); lastStep = S.step; audio.init(); audio.sfx('ui');")
# fullscreen helper + fps element id
m = m.replace("fpsEl.style.cssText = 'position:fixed;left:6px;bottom:4px;", "fpsEl.id = 'fpsc'; fpsEl.style.cssText = 'position:fixed;left:6px;bottom:4px;")
open(G + r'\main.js', 'w', encoding='utf8').write(m)
print('main ok')
