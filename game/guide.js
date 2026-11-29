// Quiet, world-grounded guidance (BotW principle, Malay identity).
// Replaces heavy HUD markers with a single kunang-kunang (firefly) companion,
// natural head-height wooden signposts at exits, and on-demand hints.
import * as THREE from './lib/three.module.js';
import { S, settings } from './state.js';
import { TARGETS } from './quest.js';
import { PHASES, SIGNS, UI } from './data/dialogue.js';
import { INTERIOR } from './world.js';

const I = INTERIOR, X0 = 300;
const GRAPH = { kampung: ['house', 'port'], house: ['kampung'], port: ['kampung', 'hill'], hill: ['port', 'istana'], istana: ['hill', 'balairung'], balairung: ['istana'] };
const EXITS = {
  'kampung>house': [0, -9.7], 'kampung>port': [0, 15.4], 'house>kampung': [I.x, I.z + 4.3], 'port>kampung': [0, 15.5], 'port>hill': [21.2, 5],
  'hill>port': [-22.8, 11.5], 'hill>istana': [3, -19.2], 'istana>hill': [0, 17.2], 'istana>balairung': [0, -3.7], 'balairung>istana': [X0, 12.1]
};
// Modest signposts placed off to the SIDE of each path (never in camera spawn lines)
const SIGNPOS = {
  'kampung>house': [2.4, -7.5],
  'kampung>port':  [2.8, 15.2],
  'house>kampung': [I.x + 1.8, I.z + 4.1],
  'port>kampung':  [2.8, 15.0],
  'port>hill':     [20.4, 7.2],
  'hill>port':     [-20.8, 9.8],
  'hill>istana':   [4.8, -17.8],
  'istana>hill':   [3.0, 15.8],
  'istana>balairung': [3.6, -1.8],
  'balairung>istana': [X0 + 2.0, 9.8]
};
const BOUNDS = { kampung: [-21, -19, 21, 16], house: [I.x - 5.4, I.z - 4.4, I.x + 5.4, I.z + 5.6], port: [-22, -17, 22, 16], hill: [-23, -19.5, 14.5, 14.5], istana: [-22, -4, 22, 17.5], balairung: [X0 - 3, -11, X0 + 3, 12.5] };
const CS = .75;

const TARGET_NAMES = {
  enter_house: { ms: 'Rumah Tok Penghulu' },
  elder: { ms: 'Tok Penghulu' },
  chest: { ms: 'Peti kayu' },
  pantun: { ms: 'Ukiran pantun' },
  jar: { ms: 'Tempayan air' },
  cat: { ms: 'Kucing' },
  hornbill: { ms: 'Burung enggang' },
  cn: { ms: 'Pedagang Cina' },
  gu: { ms: 'Pedagang Gujarat' },
  ar: { ms: 'Saudagar Arab' },
  thief: { ms: 'Pencopet' },
  storyteller: { ms: 'Penglipur Lara' },
  leaf: { ms: 'Pokok Melaka' },
  lookout: { ms: 'Tebing sungai' },
  bendahara: { ms: 'Bendahara' },
  shoes: { ms: 'Tempat kasut' },
  sultan: { ms: 'Sultan Melaka' },
  guard: { ms: 'Pengawal' }
};

const css = `
#gedge,#gtarg{position:absolute;left:0;top:0;pointer-events:none;display:none;will-change:transform}
#gedge{width:36px;height:36px;margin:-18px 0 0 -18px;opacity:0.45;transition:opacity 0.3s}
#gedge svg{width:36px;height:36px;fill:#e9c46a;stroke:#fff1b8;stroke-width:1;filter:drop-shadow(0 0 6px #e9c46a)}
#gtarg{transform:translate(-50%,-100%);font:600 13px 'Segoe UI',system-ui,sans-serif;color:#f5e6c4;background:#140a04cc;padding:3px 8px;border-radius:3px;border:1px solid #b8862f66;white-space:nowrap;text-shadow:0 1px 2px #000;opacity:0;transition:opacity 0.25s}
body.touch #gedge{width:44px;height:44px;margin:-22px 0 0 -22px}
body.touch #gedge svg{width:44px;height:44px}
`;

export function createGuide(ctx) {
  const { scene, cam, areas, quest, ui, A, P } = ctx;
  const st = { shown: false, phase: '', dest: null, dist: 0, dir: [0, 1], final: false, area: '' };

  // ---------- DOM (minimal: faint edge chevron + nearby target name) ----------
  const style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);
  const root = document.getElementById('ui'), mk = (id, html) => { const d = document.createElement('div'); d.id = id; d.innerHTML = html; root.insertBefore(d, root.firstChild); return d; };
  const edgeEl = mk('gedge', '<svg viewBox="0 0 24 24"><path d="M12 3l8 17-8-4-8 4z"/></svg>');
  const targEl = mk('gtarg', '');

  // ---------- Kunang-kunang companion (world-grounded point of light) ----------
  const compGroup = new THREE.Group();
  const compGeo = new THREE.SphereGeometry(0.07, 8, 6);
  const compMat = new THREE.MeshBasicMaterial({ color: 0xfff088 });
  const compCore = new THREE.Mesh(compGeo, compMat);
  compGroup.add(compCore);
  const compLight = new THREE.PointLight(0xffbe40, 8, 5, 1.8);
  compGroup.add(compLight);
  scene.add(compGroup);
  A.glow(compCore);
  let compPos = new THREE.Vector3(0, 1.2, 7);
  compGroup.position.copy(compPos);

  // ---------- 3D exit signs: small wooden signpost at the actual exit ----------
  const woodM = new THREE.MeshStandardMaterial({ color: 0x4a2a14, roughness: .9 }), lanM = new THREE.MeshBasicMaterial({ color: 0xffb446 });
  const postG = new THREE.CylinderGeometry(.05, .06, 1.8, 6), lanG = new THREE.SphereGeometry(.07, 6, 5);
  const signTex = (ms, en) => {
    const c = document.createElement('canvas'); c.width = 384; c.height = 136; const g = c.getContext('2d');
    g.fillStyle = '#261406'; g.fillRect(0, 0, 384, 136); g.strokeStyle = '#c99632'; g.lineWidth = 5; g.strokeRect(4, 4, 376, 128);
    g.fillStyle = '#f6d886'; g.textAlign = 'center'; g.font = 'bold 40px Georgia'; g.fillText(ms, 192, 58);
    g.font = '24px Georgia'; g.fillStyle = '#d9c9a3'; g.fillText(en, 192, 102);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  };
  const signs = [];
  for (const [key, [sx, sz]] of Object.entries(SIGNPOS)) {
    const [from, to] = key.split('>'), area = areas[from], lab = SIGNS[key]; if (!area || !lab) continue;
    const grp = area.group, gp = grp.position;
    const y0 = area.groundY ? area.groundY(sx, sz) : 0;
    const post = new THREE.Mesh(postG, woodM); post.position.set(sx - gp.x, y0 + .9 - gp.y, sz - gp.z); grp.add(post);
    const lantern = new THREE.Mesh(lanG, lanM); lantern.position.set(sx - gp.x, y0 + 1.85 - gp.y, sz - gp.z); grp.add(lantern); A.glow(lantern);
    const board = new THREE.Mesh(new THREE.PlaneGeometry(.95, .34), new THREE.MeshBasicMaterial({ map: signTex(lab.ms, lab.en), side: THREE.DoubleSide }));
    board.position.set(sx - gp.x, y0 + 1.45 - gp.y, sz - gp.z); grp.add(board); A.mask(board);
    signs.push({ key, from, to, board, wx: sx, wy: y0 + 1.45, wz: sz, lab, area });
  }

  // ---------- subtle glowing circle for istana shoe spot ----------
  const pc = document.createElement('canvas'); pc.width = pc.height = 128; {
    const g = pc.getContext('2d');
    const r = g.createRadialGradient(64, 64, 4, 64, 64, 62); r.addColorStop(0, 'rgba(255,220,100,0.8)'); r.addColorStop(0.7, 'rgba(255,190,60,0.35)'); r.addColorStop(1, 'rgba(255,190,60,0)');
    g.fillStyle = r; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#ffe490'; g.lineWidth = 4; g.beginPath(); g.arc(64, 64, 52, 0, 6.3); g.stroke();
  }
  const pt = new THREE.CanvasTexture(pc); pt.colorSpace = THREE.SRGBColorSpace;
  const padM = new THREE.MeshBasicMaterial({ map: pt, transparent: true, depthWrite: false, opacity: .7 });
  const pad = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.8), padM); pad.rotation.x = -Math.PI / 2;
  const SHOE = { x: -3.1, z: 1.2 }; pad.position.set(SHOE.x, .04, SHOE.z); pad.visible = false; areas.istana.group.add(pad); A.glow(pad);
  if (areas.istana.shoeSpot) areas.istana.shoeSpot.visible = false;
  let padOn = false;

  // ---------- coarse grid pathfinding ----------
  const grids = {};
  function gridOf(id) {
    if (grids[id]) return grids[id];
    const [x0, z0, x1, z1] = BOUNDS[id], nx = Math.ceil((x1 - x0) / CS), nz = Math.ceil((z1 - z0) / CS), open = new Uint8Array(nx * nz), a = areas[id];
    const free = (x, z) => !a.blocked(x, z) && !a.blocked(x + .18, z) && !a.blocked(x - .18, z) && !a.blocked(x, z + .18) && !a.blocked(x, z - .18);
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
        if (di && dj && (!G.open[cj * G.nx + ni] || !G.open[nj * G.nx + ci])) continue;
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
    if (G.dist[c] < 0) {
      const ci = c % G.nx, cj = (c / G.nx) | 0; let best = -1, bd = 1e9;
      for (let r = 1; r <= 5 && best < 0; r++) for (let j = cj - r; j <= cj + r; j++) for (let i = ci - r; i <= ci + r; i++) {
        if (i < 0 || j < 0 || i >= G.nx || j >= G.nz || (Math.abs(i - ci) < r && Math.abs(j - cj) < r)) continue;
        const k = j * G.nx + i; if (G.dist[k] < 0) continue; const e = (i - ci) ** 2 + (j - cj) ** 2; if (e < bd) { bd = e; best = k; }
      }
      if (best < 0) return [dx / d, dz / d];
      const bx = G.x0 + ((best % G.nx) + .5) * CS, bz = G.z0 + (((best / G.nx) | 0) + .5) * CS, ex = bx - P.x, ez = bz - P.z, e = Math.hypot(ex, ez) || 1;
      return [ex / e, ez / e];
    }
    for (let step = 0; step < 2; step++) {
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

  // ---------- resolve target ----------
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
  let idleT = 0, sig = '', wanderT = 0, lastExitKey = null;
  const v3 = new THREE.Vector3();

  function update(dt, t) {
    const cur = ctx.cur(); if (!cur) return;
    const active = ctx.active(), play = ctx.playing();

    // 45s idle hint
    const s = quest.phase() + '|' + cur.id + '|' + S.items.length + '|' + Object.keys(S.flags).length + '|' + S.fireflies + '|' + S.practice + '|' + S.words.length;
    if (s !== sig) { sig = s; idleT = 0; wanderT = 0; } else if (active) {
      idleT += dt; wanderT += dt;
      if (idleT >= 45) {
        idleT = 0;
        const h = (PHASES[quest.phase()] || {}).hint;
        if (h && h.ms) ui.say(`${UI.hint.ms}: ${h.ms}`, `${UI.hint.en}: ${h.en}`);
      }
    }

    // target computation (kept valid for follow.mjs steering even when guide is off)
    const dest = play ? resolve(cur) : null; st.dest = dest; st.area = cur.id;
    if (dest) {
      const a = areas[cur.id], G = gridOf(cur.id);
      st.dist = Math.hypot(P.x - dest.x, P.z - dest.z);
      st.dir = direction(a, G, dest);
      st.final = dest.final;
    }
    st.shown = !!(active && settings.guide && dest);

    // companion firefly behavior
    if (!st.shown || !dest) {
      compGroup.visible = false;
    } else {
      compGroup.visible = true;
      const atTarget = st.dist < (dest.r || 2) + 0.8;
      const a = areas[cur.id];
      let tx, ty, tz;
      if (atTarget) {
        const cr = Math.min(1.2, (dest.r || 2) * 0.55);
        tx = dest.x + Math.cos(t * 2.2) * cr;
        tz = dest.z + Math.sin(t * 2.2) * cr;
        const gy = a.groundY ? a.groundY(tx, tz) : 0;
        ty = gy + 1.2 + Math.sin(t * 3.5) * 0.22;
      } else {
        const lead = 2.2 + Math.min(1.5, st.dist * 0.12);
        tx = P.x + st.dir[0] * lead + Math.sin(t * 1.6) * 0.22;
        tz = P.z + st.dir[1] * lead + Math.cos(t * 1.4) * 0.22;
        const gy = a.groundY ? a.groundY(tx, tz) : 0;
        ty = gy + 1.1 + Math.sin(t * 3.6) * 0.22;
      }
      compPos.lerp(new THREE.Vector3(tx, ty, tz), Math.min(1, dt * 5));
      compGroup.position.copy(compPos);
      compLight.intensity = 6 + Math.sin(t * 8) * 2;
      compCore.scale.setScalar(1 + Math.sin(t * 8) * 0.18);
    }

    // exit signs billboard to camera
    for (const g of signs) if (g.from === cur.id) g.board.rotation.y = Math.atan2(cam.position.x - g.wx, cam.position.z - g.wz);

    // exit subtitle on approach (within 5m, triggers once per approach)
    if (active) {
      let nearSign = null;
      for (const g of signs) if (g.from === cur.id) { const d = Math.hypot(P.x - g.wx, P.z - g.wz); if (d < 5.0) { nearSign = g; break; } }
      if (nearSign) {
        if (lastExitKey !== nearSign.key) { lastExitKey = nearSign.key; ui.saySub(`→ ${nearSign.lab.ms}`, nearSign.lab.en); }
      } else {
        let farFromAll = true;
        for (const g of signs) if (g.from === cur.id && Math.hypot(P.x - g.wx, P.z - g.wz) < 7.0) { farFromAll = false; break; }
        if (farFromAll) lastExitKey = null;
      }
    }

    // shoe spot pad (Istana)
    const padWant = cur.id === 'istana' && S.step === 9 && !S.flags.shoes;
    if (padWant !== padOn) { padOn = padWant; pad.visible = padOn; A.rescan(); }
    if (padOn) { const k = Math.sin(t * 4); pad.scale.setScalar(1.05 + .15 * k); padM.opacity = .65 + .2 * k; }
  }

  // ---------- overlay: subtle target name + delayed edge chevron ----------
  const hideAll = () => { edgeEl.style.display = targEl.style.display = 'none'; };
  function project(x, y, z) { v3.set(x, y, z).project(cam); return v3; }

  function overlay() {
    const cur = ctx.cur(); if (!cur || !ctx.playing()) { hideAll(); return; }
    const W = innerWidth, H = innerHeight, touch = ctx.touch();
    const dest = st.dest;

    if (!st.shown || !dest) { hideAll(); return; }

    const ga = areas[cur.id], gy = ga.groundY ? ga.groundY(dest.x, dest.z) : 0;
    const p = project(dest.x, gy + 1.8, dest.z), behind = p.z > 1;
    const onScreen = !behind && Math.abs(p.x) < .88 && Math.abs(p.y) < .86;

    // target name appears only as small text when within ~4m
    if (st.final && st.dist <= 4.2 && onScreen) {
      const nm = TARGET_NAMES[dest.id] ? TARGET_NAMES[dest.id].ms : '';
      if (nm) {
        const sx = (p.x * .5 + .5) * W, sy = (-p.y * .5 + .5) * H;
        targEl.textContent = nm; targEl.style.display = 'block'; targEl.style.opacity = '1';
        targEl.style.transform = `translate(${sx}px,${sy}px) translate(-50%,-100%)`;
      } else { targEl.style.display = 'none'; }
    } else {
      targEl.style.display = 'none';
    }

    // off-screen chevron: ONLY after player has been idle or wandering > 8s
    if (!onScreen && wanderT > 8.0) {
      let dx = p.x, dy = -p.y; if (behind) { dx = -dx; dy = -dy; }
      if (Math.abs(dx) < 1e-4 && Math.abs(dy) < 1e-4) dy = 1;
      const mx = 32 + (touch ? 6 : 0), top = touch ? 100 : 60, bot = touch ? 120 : 40, cx = W / 2, cy = H / 2;
      const k = Math.min((cx - mx) / (Math.abs(dx) || 1e-4), (cy - Math.max(top, bot)) / (Math.abs(dy) || 1e-4));
      let ex = cx + dx * k, ey = cy + dy * k;
      ey = Math.max(top, Math.min(H - bot, ey)); ex = Math.max(mx, Math.min(W - mx, ex));
      if (touch && ex > W - 262 && ey > H - 272) ey = Math.max(top, H - 292);
      const ang = Math.atan2(dx, -dy) * 180 / Math.PI;
      edgeEl.style.display = 'block'; edgeEl.style.transform = `translate(${ex}px,${ey}px)`;
      edgeEl.querySelector('svg').style.transform = `rotate(${ang}deg)`;
    } else {
      edgeEl.style.display = 'none';
    }
  }

  return { update, overlay, state: st, signs, pad, companion: compGroup, EXITS, GRAPH, nextHop, hideAll };
}
