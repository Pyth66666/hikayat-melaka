// Guidance layer: ground arrow, target marker, screen-edge pointer, exit signs, shoe-spot pad, idle hints.
// Uses TARGETS (quest.js) for where to go, PHASES (dialogue.js) for hint text, SIGNS for exit labels.
import * as THREE from './lib/three.module.js';
import { S, settings } from './state.js';
import { TARGETS } from './quest.js';
import { PHASES, SIGNS, UI } from './data/dialogue.js';
import { INTERIOR } from './world.js';

const I = INTERIOR, X0 = 300;
// Area graph (undirected) and the point inside each area where an exit trigger fires.
const GRAPH = { kampung: ['house', 'port'], house: ['kampung'], port: ['kampung', 'hill'], hill: ['port', 'istana'], istana: ['hill', 'balairung'], balairung: ['istana'] };
const EXITS = {
  'kampung>house': [0, -9.7], 'kampung>port': [0, 15.4], 'house>kampung': [I.x, I.z + 4.3], 'port>kampung': [0, 15.5], 'port>hill': [21.2, 5],
  'hill>port': [-22.8, 11.5], 'hill>istana': [3, -19.2], 'istana>hill': [0, 17.2], 'istana>balairung': [0, -3.7], 'balairung>istana': [X0, 12.1]
};
// Exit signs: centre of the lantern pair, which axis the pair spreads along, half gap.
const SIGNPOS = {
  'kampung>house': [0, -6.3, 'x', 1.9], 'kampung>port': [0, 14.9, 'x', 1.9], 'house>kampung': [I.x, I.z + 3.9, 'x', 1.5], 'port>kampung': [0, 14.6, 'x', 2.1],
  'port>hill': [20.4, 5.2, 'z', 2.0], 'hill>port': [-21.9, 11.5, 'z', 2.0], 'hill>istana': [3, -18.4, 'x', 1.8], 'istana>hill': [0, 16.4, 'x', 2.2],
  'istana>balairung': [0, -2.6, 'x', 3.3], 'balairung>istana': [X0, 10.6, 'x', 1.7]
};
const BOUNDS = { kampung: [-21, -19, 21, 16], house: [I.x - 5.4, I.z - 4.4, I.x + 5.4, I.z + 5.6], port: [-22, -17, 22, 16], hill: [-23, -19.5, 14.5, 14.5], istana: [-22, -4, 22, 17.5], balairung: [X0 - 3, -11, X0 + 3, 12.5] };
const CS = .75;

const css = `
#gmark,#gedge,#glabel,#gshoe{position:absolute;left:0;top:0;pointer-events:none;display:none;will-change:transform}
#gmark{width:0;height:0}
#gmark .dia{position:absolute;left:-19px;top:-19px;width:38px;height:38px;transform:rotate(45deg);background:linear-gradient(135deg,#f6dc8c,#b8862f);border:2px solid #fff1b8;box-shadow:0 0 16px #e9c46acc;animation:gb 1.4s ease-in-out infinite}
#gmark .dia i{position:absolute;inset:0;transform:rotate(-45deg);display:flex;align-items:center;justify-content:center;font:700 22px Georgia,serif;color:#3a2108;font-style:normal}
@keyframes gb{50%{box-shadow:0 0 26px #ffe9a0}}
#gmark .gd{position:absolute;left:-60px;width:120px;top:26px;text-align:center;font:700 14px Georgia,serif;color:#ffe9a8;text-shadow:0 0 6px #000,0 2px 2px #000}
#gmark .gn{position:absolute;left:-90px;width:180px;top:44px;text-align:center;font:600 12px 'Segoe UI',sans-serif;color:#f0dcae;text-shadow:0 0 5px #000,0 1px 2px #000}
#gedge{width:46px;height:46px;margin:-23px 0 0 -23px}
#gedge svg{width:46px;height:46px;fill:#e9c46a;stroke:#fff1b8;stroke-width:1.2;filter:drop-shadow(0 0 7px #e9c46a);animation:gb 1.4s ease-in-out infinite}
#gedge span{position:absolute;left:-30px;width:106px;top:44px;text-align:center;font:700 13px Georgia,serif;color:#ffe9a8;text-shadow:0 0 6px #000,0 2px 2px #000}
body.touch #gmark .dia{width:46px;height:46px;left:-23px;top:-23px}
body.touch #gmark .dia i{font-size:26px}
body.touch #gmark .gd{top:32px;font-size:16px}
body.touch #gedge,body.touch #gedge svg{width:56px;height:56px}
body.touch #gedge{margin:-28px 0 0 -28px}
body.touch #gedge span{left:-25px;top:54px;font-size:15px}
#glabel,#gshoe{transform:translate(-50%,-100%);padding:6px 12px;background:#140a04e6;border:1px solid #b8862f;border-radius:4px;white-space:nowrap;text-align:center;font:700 15px Georgia,serif;color:#ffe9a8;text-shadow:0 1px 2px #000}
#glabel small,#gshoe small{display:block;font:12px 'Segoe UI',sans-serif;color:#cdbb92;font-weight:400}
#gshoe{border-color:#ffe08a;box-shadow:0 0 18px #ffd86a88}
`;

export function createGuide(ctx) {
  const { scene, cam, areas, quest, ui, A, P } = ctx;
  const st = { shown: false, phase: '', dest: null, dist: 0, dir: [0, 1], final: false, area: '', hidden: 'init' };

  // ---------- DOM ----------
  const style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);
  const root = document.getElementById('ui'), mk = (id, html) => { const d = document.createElement('div'); d.id = id; d.innerHTML = html; root.insertBefore(d, root.firstChild); return d; };
  const markEl = mk('gmark', '<div class="dia"><i>!</i></div><div class="gd"></div><div class="gn"></div>');
  const edgeEl = mk('gedge', '<svg viewBox="0 0 24 24"><path d="M12 2l9 20-9-5-9 5z"/></svg><span></span>');
  const labelEl = mk('glabel', ''), shoeEl = mk('gshoe', `Tanggal kasut di sini<small>(Take off shoes here)</small>`);
  const gd = markEl.querySelector('.gd'), gn = markEl.querySelector('.gn'), eSpan = edgeEl.querySelector('span');

  // ---------- ground arrow (on the ASCII mask + bloom) ----------
  const sh = new THREE.Shape();
  sh.moveTo(0, 1.05); sh.lineTo(.68, .28); sh.lineTo(.28, .28); sh.lineTo(.28, -.6); sh.lineTo(-.28, -.6); sh.lineTo(-.28, .28); sh.lineTo(-.68, .28); sh.closePath();
  const ag = new THREE.ShapeGeometry(sh); ag.rotateX(-Math.PI / 2);     // shape +Y becomes world -Z
  const am = new THREE.MeshBasicMaterial({ color: 0xffd45a, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false });
  const arrow = new THREE.Mesh(ag, am); arrow.visible = false; arrow.renderOrder = 5; scene.add(arrow);
  A.glow(arrow);
  let aYaw = 0, arrowOn = false;

  // ---------- exit signs: lantern pair + crossbar-free gate, board over the first post ----------
  const woodM = new THREE.MeshStandardMaterial({ color: 0x4a2a14, roughness: .9 }), lanM = new THREE.MeshBasicMaterial({ color: 0xffb446 });
  const postG = new THREE.CylinderGeometry(.07, .09, 3, 6), lanG = new THREE.SphereGeometry(.2, 8, 6);
  const signTex = (ms, en) => { const c = document.createElement('canvas'); c.width = 512; c.height = 150; const g = c.getContext('2d');
    g.fillStyle = '#2a1608'; g.fillRect(0, 0, 512, 150); g.strokeStyle = '#e0aa3c'; g.lineWidth = 7; g.strokeRect(6, 6, 500, 138);
    g.fillStyle = '#f6d886'; g.textAlign = 'center'; g.font = 'bold 54px Georgia'; g.fillText('→ ' + ms, 256, 70); g.font = '34px Georgia'; g.fillStyle = '#d9c9a3'; g.fillText('(' + en + ')', 256, 118);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  const signs = [];
  for (const [key, [cx, cz, axis, gap]] of Object.entries(SIGNPOS)) {
    const [from, to] = key.split('>'), area = areas[from], lab = SIGNS[key]; if (!area || !lab) continue;
    const grp = area.group, gp = grp.position, put = (o, x, y, z) => { o.position.set(x - gp.x, y - gp.y, z - gp.z); grp.add(o); return o; };
    const ends = axis === 'x' ? [[cx - gap, cz], [cx + gap, cz]] : [[cx, cz - gap], [cx, cz + gap]];
    let board = null, ex = ends[0];
    ends.forEach(([x, z], i) => {
      const y0 = area.groundY ? area.groundY(x, z) : 0;
      put(new THREE.Mesh(postG, woodM), x, y0 + 1.5, z);
      const l = put(new THREE.Mesh(lanG, lanM), x, y0 + 3.15, z); l.scale.y = 1.4; A.glow(l);
    });
    const y0 = area.groundY ? area.groundY(ex[0], ex[1]) : 0;
    board = put(new THREE.Mesh(new THREE.PlaneGeometry(2.1, .61), new THREE.MeshBasicMaterial({ map: signTex(lab.ms, lab.en), side: THREE.DoubleSide })), ex[0], y0 + 3.95, ex[1]);
    A.mask(board);
    signs.push({ key, from, to, board, wx: ex[0], wy: y0 + 3.95, wz: ex[1], lab, area });
  }

  // ---------- shoe-spot pad (Istana) ----------
  const pc = document.createElement('canvas'); pc.width = pc.height = 256; { const g = pc.getContext('2d');
    const r = g.createRadialGradient(128, 128, 10, 128, 128, 124); r.addColorStop(0, 'rgba(255,230,140,.95)'); r.addColorStop(.7, 'rgba(255,200,80,.55)'); r.addColorStop(1, 'rgba(255,200,80,0)');
    g.fillStyle = r; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#fff3c0'; g.lineWidth = 8; g.beginPath(); g.arc(128, 128, 104, 0, 6.3); g.stroke();
    g.fillStyle = '#3a2108'; for (const dx of [-30, 30]) { g.beginPath(); g.ellipse(128 + dx, 132, 20, 46, 0, 0, 6.3); g.fill(); g.fillStyle = '#ffe9a0'; g.fillRect(128 + dx - 17, 118, 34, 9); g.fillStyle = '#3a2108'; } }
  const pt = new THREE.CanvasTexture(pc); pt.colorSpace = THREE.SRGBColorSpace;
  const padM = new THREE.MeshBasicMaterial({ map: pt, transparent: true, depthWrite: false, opacity: .9 });
  const pad = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), padM); pad.rotation.x = -Math.PI / 2;
  const SHOE = { x: -3.1, z: 1.2 }; pad.position.set(SHOE.x, .06, SHOE.z); pad.visible = false; areas.istana.group.add(pad); A.glow(pad);
  if (areas.istana.shoeSpot) areas.istana.shoeSpot.visible = false;
  let padOn = false;

  // ---------- pathfinding on a coarse grid of the area's own blocked() ----------
  const grids = {};
  function gridOf(id) {
    if (grids[id]) return grids[id];
    const [x0, z0, x1, z1] = BOUNDS[id], nx = Math.ceil((x1 - x0) / CS), nz = Math.ceil((z1 - z0) / CS), open = new Uint8Array(nx * nz), a = areas[id];
    const free = (x, z) => !a.blocked(x, z) && !a.blocked(x + .4, z) && !a.blocked(x - .4, z) && !a.blocked(x, z + .4) && !a.blocked(x, z - .4);
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) open[j * nx + i] = free(x0 + (i + .5) * CS, z0 + (j + .5) * CS) ? 1 : 0;
    return (grids[id] = { x0, z0, nx, nz, open, dist: null, tcell: -1, tid: '' });
  }
  const cellOf = (G, x, z) => { const i = Math.max(0, Math.min(G.nx - 1, Math.floor((x - G.x0) / CS))), j = Math.max(0, Math.min(G.nz - 1, Math.floor((z - G.z0) / CS))); return j * G.nx + i; };
  const NB = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
  function flood(G, tx, tz) {
    const n = G.nx * G.nz, dist = new Int16Array(n).fill(-1), q = new Int32Array(n); let h = 0, t = 0;
    const s = cellOf(G, tx, tz); dist[s] = 0; q[t++] = s;
    while (h < t) {
      const c = q[h++], ci = c % G.nx, cj = (c / G.nx) | 0;
      for (const [di, dj] of NB) {
        const ni = ci + di, nj = cj + dj; if (ni < 0 || nj < 0 || ni >= G.nx || nj >= G.nz) continue;
        const k = nj * G.nx + ni; if (dist[k] >= 0 || !G.open[k]) continue;
        if (di && dj && (!G.open[cj * G.nx + ni] || !G.open[nj * G.nx + ci])) continue;   // no corner cutting
        dist[k] = dist[c] + 1; q[t++] = k;
      }
    }
    G.dist = dist; G.tcell = s;
  }
  function clearLine(a, x, z, tx, tz) {
    const dx = tx - x, dz = tz - z, d = Math.hypot(dx, dz);
    const nx = -dz / d * .38, nz = dx / d * .38;
    for (let s = .5; s < d; s += .5) { const px = x + dx * s / d, pz = z + dz * s / d; if (a.blocked(px, pz) || a.blocked(px + nx, pz + nz) || a.blocked(px - nx, pz - nz)) return false; }
    return true;
  }
  function direction(a, G, dest) {
    const dx = dest.x - P.x, dz = dest.z - P.z, d = Math.hypot(dx, dz) || 1;
    if (d < 14 && clearLine(a, P.x, P.z, dest.x, dest.z)) return [dx / d, dz / d];
    const tc = cellOf(G, dest.x, dest.z);
    if (G.tcell !== tc || !G.dist) flood(G, dest.x, dest.z);
    let c = cellOf(G, P.x, P.z);
    if (G.dist[c] < 0) {   // standing inside an inflated obstacle (pressed against a guard or wall): head for the nearest open, reachable cell
      const ci = c % G.nx, cj = (c / G.nx) | 0; let best = -1, bd = 1e9;
      for (let r = 1; r <= 5 && best < 0; r++) for (let j = cj - r; j <= cj + r; j++) for (let i = ci - r; i <= ci + r; i++) {
        if (i < 0 || j < 0 || i >= G.nx || j >= G.nz || (Math.abs(i - ci) < r && Math.abs(j - cj) < r)) continue;
        const k = j * G.nx + i; if (G.dist[k] < 0) continue; const e = (i - ci) ** 2 + (j - cj) ** 2; if (e < bd) { bd = e; best = k; }
      }
      if (best < 0) return [dx / d, dz / d];
      const bx = G.x0 + ((best % G.nx) + .5) * CS, bz = G.z0 + (((best / G.nx) | 0) + .5) * CS, ex = bx - P.x, ez = bz - P.z, e = Math.hypot(ex, ez) || 1;
      return [ex / e, ez / e];
    }
    for (let step = 0; step < 4; step++) {
      const ci = c % G.nx, cj = (c / G.nx) | 0; let best = c, bd = G.dist[c];
      for (const [di, dj] of NB) { const ni = ci + di, nj = cj + dj; if (ni < 0 || nj < 0 || ni >= G.nx || nj >= G.nz) continue; const k = nj * G.nx + ni; if (G.dist[k] >= 0 && G.dist[k] < bd) { bd = G.dist[k]; best = k; } }
      if (best === c) break; c = best;
    }
    const wx = G.x0 + ((c % G.nx) + .5) * CS, wz = G.z0 + (((c / G.nx) | 0) + .5) * CS, ex = wx - P.x, ez = wz - P.z, e = Math.hypot(ex, ez) || 1;
    return [ex / e, ez / e];
  }
  function nextHop(from, to) {
    if (from === to) return null;
    const prev = { [from]: null }, q = [from];
    while (q.length) { const a = q.shift(); if (a === to) break; for (const b of GRAPH[a]) if (!(b in prev)) { prev[b] = a; q.push(b); } }
    if (!(to in prev)) return null; let c = to; while (prev[c] !== from) { c = prev[c]; if (c === null) return null; } return c;
  }

  // ---------- resolve what we are pointing at ----------
  function posOf(it) { return it.pos ? [it.pos.x, it.pos.z] : it.get ? [it.get().x, it.get().z] : [it.x, it.z]; }
  function resolve(cur) {
    const ph = quest.phase(); st.phase = ph; const T = TARGETS[ph]; if (!T) return null;
    if (T.area === cur.id) {
      if (T.pos) return { x: T.pos[0], z: T.pos[1], final: true, r: 2, id: ph };
      const it = (areas[T.area].interactables || []).find(i => i.id === T.id); if (!it) return null;
      const p = posOf(it); return { x: p[0], z: p[1], final: true, r: it.touch ? it.touch : (it.r || 2), id: T.id };
    }
    const hop = nextHop(cur.id, T.area), ex = hop && EXITS[cur.id + '>' + hop]; if (!ex) return null;
    return { x: ex[0], z: ex[1], final: false, r: 1.6, exit: cur.id + '>' + hop, id: cur.id + '>' + hop };
  }

  // ---------- per-frame logic ----------
  let idleT = 0, sig = '', bob = 0;
  const v3 = new THREE.Vector3();
  function update(dt, t) {
    const cur = ctx.cur(); if (!cur) return;
    const active = ctx.active(), play = ctx.playing();
    // idle hint: counts only active play time, resets on any progress
    const s = quest.phase() + '|' + cur.id + '|' + S.items.length + '|' + Object.keys(S.flags).length + '|' + S.fireflies + '|' + S.practice + '|' + S.words.length;
    if (s !== sig) { sig = s; idleT = 0; } else if (active) {
      idleT += dt;
      if (idleT >= 45) { idleT = 0; const h = (PHASES[quest.phase()] || {}).hint; if (h && h.ms) ui.say(`${UI.hint.ms}: ${h.ms}`, `${UI.hint.en}: ${h.en}`); }
    }
    // target + direction (computed even when the arrow is off, so state is always inspectable)
    const dest = play ? resolve(cur) : null; st.dest = dest; st.area = cur.id;
    if (dest) {
      const a = areas[cur.id], G = gridOf(cur.id); st.dist = Math.hypot(P.x - dest.x, P.z - dest.z); st.dir = direction(a, G, dest); st.final = dest.final;
    }
    st.shown = !!(active && settings.guide && dest);
    // arrow
    const want = st.shown ? Math.max(0, Math.min(1, (st.dist - 3) / 1.5)) : 0;
    am.opacity += (want * .95 - am.opacity) * Math.min(1, dt * 8);
    const on = am.opacity > .02; if (on !== arrowOn) { arrowOn = on; arrow.visible = on; A.rescan(); }
    if (on) {
      bob += dt; const tyaw = Math.atan2(-st.dir[0], -st.dir[1]); let d = tyaw - aYaw; d = Math.atan2(Math.sin(d), Math.cos(d)); aYaw += d * Math.min(1, dt * 9);
      const f = 2.3 + Math.sin(bob * 3) * .18, sc = 1 + Math.sin(bob * 3) * .06;
      arrow.position.set(P.x + st.dir[0] * f, P.y + .09 + Math.sin(bob * 3) * .02, P.z + st.dir[1] * f); arrow.rotation.y = aYaw; arrow.scale.setScalar(sc * 1.05);
    }
    // billboard exit signs of the active area + shoe pad
    for (const g of signs) if (g.from === cur.id) g.board.rotation.y = Math.atan2(cam.position.x - g.wx, cam.position.z - g.wz);
    const padWant = cur.id === 'istana' && S.step === 9 && !S.flags.shoes;
    if (padWant !== padOn) { padOn = padWant; pad.visible = padOn; A.rescan(); }
    if (padOn) { const k = Math.sin(t * 4); pad.scale.setScalar(1.05 + .18 * k); padM.opacity = .8 + .2 * k; }
  }

  // ---------- overlay: marker, edge pointer, labels (after the camera moved) ----------
  const hideAll = () => { markEl.style.display = edgeEl.style.display = labelEl.style.display = shoeEl.style.display = 'none'; };
  function project(x, y, z) { v3.set(x, y, z).project(cam); return v3; }
  function overlay() {
    // the main loop returns early in dialogue / Kitab / ending, so update() does not run there: hide the 3D arrow here
    if (!ctx.active() && arrowOn) { am.opacity = 0; arrow.visible = false; arrowOn = false; }
    const cur = ctx.cur(); if (!cur || !ctx.playing()) { hideAll(); return; }
    const W = innerWidth, H = innerHeight, touch = ctx.touch();
    // exit label when near an exit of this area
    let near = null, nd = 7;
    if (ctx.active()) for (const g of signs) if (g.from === cur.id) { const d = Math.hypot(P.x - g.wx, P.z - g.wz); if (d < nd) { nd = d; near = g; } }
    if (near) { const p = project(near.wx, near.wy + .75, near.wz); if (p.z < 1 && Math.abs(p.x) < 1 && Math.abs(p.y) < 1) { labelEl.innerHTML = `→ ${near.lab.ms}<small>(${near.lab.en})</small>`; labelEl.style.display = 'block'; labelEl.style.transform = `translate(${(p.x * .5 + .5) * W}px,${(-p.y * .5 + .5) * H}px) translate(-50%,-100%)`; } else labelEl.style.display = 'none'; } else labelEl.style.display = 'none';
    // shoe pad label
    if (padOn && ctx.active() && Math.hypot(P.x - SHOE.x, P.z - SHOE.z) < 10) { const p = project(SHOE.x, 1.4, SHOE.z); if (p.z < 1 && Math.abs(p.x) < 1 && Math.abs(p.y) < 1) { shoeEl.style.display = 'block'; shoeEl.style.transform = `translate(${(p.x * .5 + .5) * W}px,${(-p.y * .5 + .5) * H}px) translate(-50%,-100%)`; } else shoeEl.style.display = 'none'; } else shoeEl.style.display = 'none';
    // marker / edge pointer
    const dest = st.dest;
    if (!st.shown || !dest || st.dist < 4) { markEl.style.display = edgeEl.style.display = 'none'; return; }
    const ga = areas[cur.id], gy = ga.groundY ? ga.groundY(dest.x, dest.z) : 0;
    const p = project(dest.x, gy + 2.7, dest.z), behind = p.z > 1;
    const on = !behind && Math.abs(p.x) < .88 && Math.abs(p.y) < .86;
    const txt = Math.round(st.dist) + ' m', lab = dest.exit ? SIGNS[dest.exit] : null;
    if (on) {
      const sx = (p.x * .5 + .5) * W, sy = Math.max(touch ? 120 : 84, (-p.y * .5 + .5) * H);
      markEl.style.display = 'block'; markEl.style.transform = `translate(${sx}px,${sy}px)`; gd.textContent = txt; gn.textContent = lab ? `→ ${lab.ms}` : ''; edgeEl.style.display = 'none';
    } else {
      markEl.style.display = 'none';
      let dx = p.x, dy = -p.y; if (behind) { dx = -dx; dy = -dy; }
      if (Math.abs(dx) < 1e-4 && Math.abs(dy) < 1e-4) dy = 1;
      const mx = 36 + (touch ? 6 : 0), top = touch ? 124 : 74, bot = touch ? 135 : 44, cx = W / 2, cy = H / 2;
      const k = Math.min((cx - mx) / (Math.abs(dx) || 1e-4), (cy - Math.max(top, bot) + 0) / (Math.abs(dy) || 1e-4));
      let ex = cx + dx * k, ey = cy + dy * k;
      ey = Math.max(top, Math.min(H - bot, ey)); ex = Math.max(mx, Math.min(W - mx, ex));
      if (touch && ex > W - 262 && ey > H - 272) ey = Math.max(top, H - 292);             // keep clear of the silat / [E] cluster
      const ang = Math.atan2(dx, -dy) * 180 / Math.PI;
      edgeEl.style.display = 'block'; edgeEl.style.transform = `translate(${ex}px,${ey}px)`; edgeEl.querySelector('svg').style.transform = `rotate(${ang}deg)`; eSpan.textContent = txt;
    }
  }

  return { update, overlay, state: st, signs, pad, arrow, EXITS, GRAPH, nextHop, hideAll };
}
