G = r'C:\Users\user\Documents\gamejam\game'

# ---------- index.html: viewport-fit, no zoom / pull-to-refresh / selection ----------
h = open(G + r'\index.html', encoding='utf8').read()
h = h.replace('<meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=no">',
              '<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">\n<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="theme-color" content="#02030a">')
h = h.replace("html,body{margin:0;height:100%;background:#02030a;overflow:hidden;touch-action:none;font-family:monospace;color:#fde}",
              "html,body{margin:0;height:100%;background:#02030a;overflow:hidden;touch-action:none;overscroll-behavior:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;font-family:monospace;color:#fde}\nbutton,canvas{touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}\nhtml{position:fixed;inset:0;width:100%}")
h = h.replace("canvas#gl{display:block;width:100vw;height:100vh}", "canvas#gl{display:block;width:100vw;height:100vh;height:100dvh}")
h = h.replace("</style></head><body>", "</style></head><body oncontextmenu=\"return false\">")
open(G + r'\index.html', 'w', encoding='utf8').write(h)

# ---------- ascii.js: mobile render scale + DPR cap ----------
a = open(G + r'\ascii.js', encoding='utf8').read()
a = a.replace("import * as THREE from './lib/three.module.js';", "import * as THREE from './lib/three.module.js';\nimport { MOBILE } from './env.js';")
a = a.replace("let scale = parseFloat(qs.get('scale') || '1'), W = 1, H = 1;",
              "let scale = parseFloat(qs.get('scale') || (MOBILE ? '0.7' : '1')), W = 1, H = 1;   // phones start lower; adaptive scaling still applies")
a = a.replace("    const sw = Math.max(2, Math.round(W * scale)), sh = Math.max(2, Math.round(H * scale));",
              "    const dpr = Math.min(devicePixelRatio || 1, MOBILE ? 1.5 : 1), sw = Math.max(2, Math.round(W * scale * (MOBILE ? Math.min(dpr, 1) : 1))), sh = Math.max(2, Math.round(H * scale * (MOBILE ? Math.min(dpr, 1) : 1)));")
open(G + r'\ascii.js', 'w', encoding='utf8').write(a)

# ---------- world.js: fewer blades / rain, smaller shadow map on mobile ----------
w = open(G + r'\world.js', encoding='utf8').read()
w = w.replace("import * as THREE from './lib/three.module.js';", "import * as THREE from './lib/three.module.js';\nimport { MOBILE } from './env.js';", 1)
w = w.replace("export function grass(exclude, N = 70000) {", "export function grass(exclude, N = MOBILE ? 24000 : 70000) {")
w = w.replace("export function rain(N = 2500) {", "export function rain(N = MOBILE ? 900 : 2500) {")
w = w.replace("moon.shadow.mapSize.set(2048, 2048);", "moon.shadow.mapSize.set(MOBILE ? 1024 : 2048, MOBILE ? 1024 : 2048);")
open(G + r'\world.js', 'w', encoding='utf8').write(w)

# ---------- port.js: thief catch works with any of the three silat kinds (it already ignores kind) ----------
# quest.onAttack(areaId, onMat, kind) -> the thief check does not depend on kind. Nothing to change.

# ---------- ui.js: prompt text for touch, fullscreen button on the title ----------
u = open(G + r'\ui.js', encoding='utf8').read()
u = u.replace("""      <div class="hint">[E] / Ketik untuk mula (Press E / tap to start) · WASD gerak · SPACE jurus · J Kitab</div>`;""",
"""      <button id="bFull">Skrin penuh (Fullscreen)</button>
      <div class="hint">[E] / Ketik untuk mula (Press E / tap to start) · WASD gerak · SPACE jurus · J Kitab</div>`;""")
u = u.replace("    $('#bStart').onclick = () => h.start();", """    const fb = $('#bFull'); const FS = document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen;
    if (!FS) fb.style.display = 'none';
    fb.onclick = async () => { try { await (FS.call(document.documentElement)); if (screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(() => { }); } catch (e) { /* not allowed here */ } };
    $('#bStart').onclick = () => h.start();""")
u = u.replace("""title.style.display = 'flex'; title.className = 'ms';""", """title.style.display = 'flex'; title.className = 'ms';""")
open(G + r'\ui.js', 'w', encoding='utf8').write(u)
print('misc ok')
