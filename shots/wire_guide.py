G = r'C:\Users\user\Documents\gamejam\game'

# ---------- state.js: persistent settings (separate from the quest save, so Restart keeps them) ----------
s = open(G + r'\state.js', encoding='utf8').read()
if 'settings' not in s:
    s += """
// Settings live under their own key: they survive Restart and are on by default.
const SKEY = 'hikayat-melaka-settings';
export const settings = { guide: true };
try { const r = JSON.parse(localStorage.getItem(SKEY) || 'null'); if (r && typeof r.guide === 'boolean') settings.guide = r.guide; } catch (e) { /* default */ }
export function setSetting(k, v) { settings[k] = v; try { localStorage.setItem(SKEY, JSON.stringify(settings)); } catch (e) { /* ignore */ } }
"""
open(G + r'\state.js', 'w', encoding='utf8').write(s)

# ---------- ui.js: Kitab toggle ----------
u = open(G + r'\ui.js', encoding='utf8').read()
u = u.replace("import { S } from './state.js';", "import { S, settings, setSetting } from './state.js';")
u = u.replace("""<h4>Barang dibawa <span class="en">(Items)</span></h4>""", """<h4>Tetapan <span class="en">(Settings)</span></h4><p><button id="kGuide" style="background:#1a0f06;border:1px solid var(--gold2);color:#f5e6c4;padding:9px 16px;min-height:44px;font:600 15px Georgia,serif;cursor:pointer">Penunjuk arah: ${settings.guide ? 'Hidup' : 'Mati'} <span style="font:13px 'Segoe UI',sans-serif;color:#9ab">(Guide: ${settings.guide ? 'On' : 'Off'})</span></button></p>
        <h4>Barang dibawa <span class="en">(Items)</span></h4>""")
u = u.replace("    const kc = kitab.querySelector('#kClose');", "    const kg = kitab.querySelector('#kGuide'); if (kg) kg.onclick = () => { setSetting('guide', !settings.guide); renderKitab(); };\n    const kc = kitab.querySelector('#kClose');")
open(G + r'\ui.js', 'w', encoding='utf8').write(u)

# ---------- quest.js: joystick running in the balairung warns like Shift ----------
q = open(G + r'\quest.js', encoding='utf8').read()
q = q.replace("if (areaId === 'balairung' && keys.shift && hallWarn <= 0 && !busy) {", "if (areaId === 'balairung' && (keys.shift || (ctx.joy && ctx.joy().run)) && hallWarn <= 0 && !busy) {")
open(G + r'\quest.js', 'w', encoding='utf8').write(q)

# ---------- main.js ----------
m = open(G + r'\main.js', encoding='utf8').read()
m = m.replace("import { MOBILE } from './env.js';", "import { MOBILE } from './env.js';\nimport { createGuide } from './guide.js';", 1)
m = m.replace("const quest = createQuest({ ui, hero, A, areas, P, face, keys, sfx, time: () => t,", "const quest = createQuest({ ui, hero, A, areas, P, face, keys, sfx, joy: () => ui.joy, time: () => t,")
# the guide needs `cur`, so build it after the first area is chosen (boot) and expose it through a getter
m = m.replace("// ---------------- input ----------------", """const guide = createGuide({ scene, cam, areas, quest, ui, A, P, cur: () => cur, touch: () => document.body.classList.contains('touch'),
  playing: () => mode === 'play' && !ui.kitabOpen() && !ui.endingOpen() && !ui.D.active && !(cur && cur.camOverride && cur.camOverride()) && !fade,
  active: () => mode === 'play' && !ui.kitabOpen() && !ui.endingOpen() && !ui.D.active && !fade && !fadeDir });
// ---------------- input ----------------""", 1)
# per-frame: update after the world, overlay after the camera
m = m.replace("  quest.update(dt, cur.id, ui.busy());", "  quest.update(dt, cur.id, ui.busy());\n  guide.update(dt, t);", 1)
m = m.replace("  if (!window.__paused) { update(dt); camera(dt); }", "  if (!window.__paused) { update(dt); camera(dt); }\n  if (mode === 'play') guide.overlay(); else guide.hideAll();", 1)
m = m.replace("  step(n) { for (let i = 0; i < n; i++) { update(1 / 60); camera(1 / 60); } },", "  step(n) { for (let i = 0; i < n; i++) { update(1 / 60); camera(1 / 60); } if (mode === 'play') guide.overlay(); },\n  guide,")
open(G + r'\main.js', 'w', encoding='utf8').write(m)
print('wired')
