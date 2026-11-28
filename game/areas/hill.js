import * as THREE from '../lib/three.module.js';
import { canvasTex, rnd } from '../world.js';
import { humanoid, water, mat } from './common.js';

// Bukit Melaka: blue-silver moonlight, mist, a winding path up to the old Melaka tree, the river far below.
const PATH = [[-18, 12.5], [-12, 11.2], [-7, 8], [-5, 3], [-.5, .5], [5, -.5], [8.2, -5], [5.5, -9.5], [.5, -12.5], [0, -15]];
const SPOTS = [[-11.5, 11.3], [-5.2, 4.2], [4.5, -.4], [7.6, -6.8], [.6, -13]];     // the 5 firefly stops (last one is by the tree)
const hgt = (x, z) => { const d = Math.max(0, Math.min(1, (14 - z) / 30)); return d * d * 4.2 - Math.max(0, x - 15) * 1.5; };   // plateau with a cliff to the river on the east side

function pathDist(x, z) { let m = 1e9; for (let i = 0; i < PATH.length - 1; i++) { const [ax, az] = PATH[i], [bx, bz] = PATH[i + 1], dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))); m = Math.min(m, Math.hypot(x - ax - dx * t, z - az - dz * t)); } return m; }

function hillGround() {
  const W = 60, D = 48, geo = new THREE.PlaneGeometry(W, D, 90, 72); geo.rotateX(-Math.PI / 2);
  const p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, hgt(p.getX(i), p.getZ(i)));
  geo.computeVertexNormals();
  const tex = canvasTex(1024, 1024, (g, w, h) => {
    g.fillStyle = '#0d1a24'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) { const v = rnd(); g.fillStyle = `rgba(${14 + v * 24},${30 + v * 40},${40 + v * 40},.4)`; g.beginPath(); g.arc(rnd() * w, rnd() * h, 2 + rnd() * 8, 0, 6.3); g.fill(); }
    g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#8fa2b4'; g.lineWidth = 46; g.beginPath();
    PATH.forEach(([x, z], i) => { const cx = (x + 30) / 60 * w, cy = (z + 24) / 48 * h; i ? g.lineTo(cx, cy) : g.moveTo(cx, cy); }); g.stroke();
    g.strokeStyle = '#a6b8c8'; g.lineWidth = 26; g.stroke();
    for (let i = 0; i < 3000; i++) { const t = rnd() * (PATH.length - 1), a = PATH[Math.floor(t)], b = PATH[Math.ceil(t)], f = t % 1; const x = a[0] + (b[0] - a[0]) * f + (rnd() - .5) * 3, z = a[1] + (b[1] - a[1]) * f + (rnd() - .5) * 3; g.fillStyle = `rgba(${150 + rnd() * 70},${160 + rnd() * 70},${170 + rnd() * 70},.5)`; g.fillRect((x + 30) / 60 * w, (z + 24) / 48 * h, 2 + rnd() * 3, 2 + rnd() * 2); }
  });
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, roughness: 1 })); m.receiveShadow = true; return m;
}

// ---- the old Melaka tree ----
function melakaTree() {
  const g = new THREE.Group(), bark = mat(0x3e3226);
  const t = new THREE.Mesh(new THREE.CylinderGeometry(.55, 1.05, 6, 9), bark); t.position.y = 3; g.add(t);
  for (const [a, h, l, r] of [[.3, 4.4, 4.2, .35], [2.4, 5, 4, .3], [4.4, 4.2, 3.6, .28], [5.6, 5.2, 3.2, .25]]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(.14, r, l, 6), bark); b.position.set(Math.cos(a) * l * .38, h + l * .22, Math.sin(a) * l * .38); b.rotation.set(Math.sin(a) * .9, 0, -Math.cos(a) * .9); g.add(b); }
  const leaf = [0x1f4f46, 0x2a6a58, 0x17403a];
  for (let i = 0; i < 12; i++) { const a = i * 2.4, r = 2.8 + (i % 3) * 1.1; const c = new THREE.Mesh(new THREE.IcosahedronGeometry(1.8 + (i % 4) * .35, 0), mat(leaf[i % 3], { flatShading: true })); c.position.set(Math.cos(a) * r, 7.2 + (i % 4) * .5, Math.sin(a) * r); g.add(c); }
  const top = new THREE.Mesh(new THREE.IcosahedronGeometry(2.6, 0), mat(0x2a6a58, { flatShading: true })); top.position.y = 9.4; g.add(top);
  const rocks = new THREE.Mesh(new THREE.DodecahedronGeometry(.8, 0), mat(0x2a3138, { flatShading: true })); rocks.position.set(1.4, .3, 1.2); g.add(rocks);
  return g;
}

// wayang kulit stage: a lit cloth screen; each scene is redrawn on a canvas (black puppets against warm back-light)
function stage() {
  const cv = document.createElement('canvas'); cv.width = 768; cv.height = 384; const x = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const grp = new THREE.Group();
  const cloth = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 3.6), new THREE.MeshBasicMaterial({ map: tex }));
  cloth.position.y = 2.6; grp.add(cloth);
  const frame = mat(0x3a2210); for (const sx of [-3.7, 3.7]) { const p = new THREE.Mesh(new THREE.BoxGeometry(.18, 4.6, .18), frame); p.position.set(sx, 2.3, 0); grp.add(p); }
  for (const y of [.55, 4.55]) { const b = new THREE.Mesh(new THREE.BoxGeometry(7.6, .18, .18), frame); b.position.set(0, y, 0); grp.add(b); }
  const lamp = new THREE.PointLight(0xffb458, 24, 14, 1.5); lamp.position.set(0, 2.6, -1.4); grp.add(lamp);
  const lampMesh = new THREE.Mesh(new THREE.SphereGeometry(.14, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffd48a })); lampMesh.position.set(0, 2.2, -1.2); grp.add(lampMesh);
  const W = cv.width, H = cv.height;
  const bg = () => { const gr = x.createRadialGradient(W / 2, H / 2, 20, W / 2, H / 2, W * .6); gr.addColorStop(0, '#ffe2a0'); gr.addColorStop(1, '#c47a2a'); x.fillStyle = gr; x.fillRect(0, 0, W, H); x.fillStyle = '#1a0d04'; x.fillRect(0, H - 34, W, 34); };
  const ink = '#140a04';
  const treeS = (cx, s = 1) => { x.fillStyle = ink; x.fillRect(cx - 14 * s, H - 150 * s - 34, 28 * s, 150 * s); [[-70, 170, 62], [20, 200, 74], [-18, 236, 58], [66, 176, 48], [-96, 214, 40]].forEach(([dx, dy, r]) => { x.beginPath(); x.arc(cx + dx * s, H - dy * s - 34, r * s, 0, 6.3); x.fill(); }); };
  const person = (cx, base, s, sit, kneel = false) => { x.fillStyle = ink; const y = H - 34 - base; x.beginPath(); x.arc(cx, y - 120 * s, 16 * s, 0, 6.3); x.fill(); x.beginPath(); x.moveTo(cx - 10 * s, y - 138 * s); x.lineTo(cx + 5 * s, y - 168 * s); x.lineTo(cx + 18 * s, y - 138 * s); x.closePath(); x.fill();   // tanjak
    x.fillRect(cx - 22 * s, y - 104 * s, 44 * s, sit ? 60 * s : 74 * s); if (sit) { x.fillRect(cx - 40 * s, y - 46 * s, 80 * s, 16 * s); } else { x.fillRect(cx - 18 * s, y - 30 * s, 14 * s, 30 * s); x.fillRect(cx + 4 * s, y - 30 * s, 14 * s, 30 * s); }
    x.fillRect(cx + 20 * s, y - 100 * s, 40 * s, 8 * s); x.fillStyle = '#c8a24a'; x.fillRect(cx + 60 * s, y - 106 * s, 3 * s, 20 * s); };
  const dog = (cx, y0, s, air = 0) => { x.fillStyle = ink; const y = H - 34 - y0 - air; x.fillRect(cx - 34 * s, y - 40 * s, 68 * s, 26 * s); x.beginPath(); x.arc(cx + 38 * s, y - 42 * s, 16 * s, 0, 6.3); x.fill(); x.fillRect(cx + 44 * s, y - 52 * s, 20 * s, 10 * s); for (const dx of [-26, -10, 12, 28]) x.fillRect(cx + dx * s, y - 16 * s, 8 * s, 16 * s + (air ? 6 : 0)); x.fillRect(cx - 46 * s, y - 44 * s, 14 * s, 6 * s); };
  const deer = (cx, y0, s, kick = 0) => { x.fillStyle = ink; const y = H - 34 - y0; x.beginPath(); x.ellipse(cx, y - 34 * s, 28 * s, 16 * s, 0, 0, 6.3); x.fill(); x.beginPath(); x.arc(cx - 30 * s, y - 52 * s, 11 * s, 0, 6.3); x.fill(); x.fillRect(cx - 40 * s, y - 56 * s, 4 * s, 10 * s); x.fillRect(cx - 12 * s, y - 20 * s, 5 * s, 20 * s); x.fillRect(cx + 14 * s, y - 20 * s, 5 * s, 20 * s - kick * 10); if (kick) { x.save(); x.translate(cx + 28 * s, y - 28 * s); x.rotate(-.5); x.fillRect(0, 0, 32 * s, 6 * s); x.restore(); } };
  const river = (y = 40, wave = false) => { x.fillStyle = '#3a2a18'; x.fillRect(0, H - 34 - y, W, y); x.strokeStyle = '#140a04'; x.lineWidth = 3; for (let k = 0; k < 14; k++) { x.beginPath(); const bx = k * 56; x.moveTo(bx, H - 34 - y / 2); x.quadraticCurveTo(bx + 14, H - 34 - y / 2 - (wave ? 14 : 5), bx + 28, H - 34 - y / 2); x.stroke(); } };
  const title = t => { x.fillStyle = '#4a2a0e'; x.font = 'italic 22px Georgia'; x.textAlign = 'center'; x.fillText(t, W / 2, 28); };
  const scenes = {
    1() { bg(); river(46); treeS(190, 1.1); person(300, 6, 1.05, true); title('Parameswara berehat'); },
    2() { bg(); river(46); treeS(150, 1); person(240, 6, 1, true); deer(520, 6, 1); dog(380, 6, 1); x.fillStyle = '#4a2a0e'; x.fillText('~', 450, 90); title('Anjing memburu pelanduk'); },
    3() { bg(); river(46, true); treeS(120, .9); person(200, 6, .95, true); deer(460, 6, 1.1, 1); dog(580, 52, .95, 38); title('Pelanduk menendang anjing'); },
    4() { bg(); river(46, true); treeS(110, .9); person(360, 6, 1.25, false); x.fillStyle = '#4a2a0e'; x.font = '26px Georgia'; x.fillText('✦', 300, 90); x.fillText('✦', 430, 70); title('Yang kecil pun berani'); },
    5() { bg(); river(36); treeS(620, 1.4); [150, 230, 310].forEach((c, i) => { x.fillStyle = ink; const h = 80 + i * 34; x.fillRect(c - 30, H - 34 - h, 60, h); x.fillRect(c - 36, H - 34 - h - 12, 72, 12); x.beginPath(); x.moveTo(c - 36, H - 34 - h - 12); x.lineTo(c, H - 34 - h - 52); x.lineTo(c + 36, H - 34 - h - 12); x.fill(); }); person(470, 6, 1.05, false); title('Maka lahirlah Melaka'); }
  };
  let cur = 0; const set = n => { cur = n; if (scenes[n]) scenes[n](); tex.needsUpdate = true; }; set(1);
  grp.visible = false;
  return { grp, set, show(v) { grp.visible = v; }, tex, lamp };
}

export function buildHill(scene) {
  const g = new THREE.Group(); g.visible = false; scene.add(g);
  g.add(hillGround());
  const tree = melakaTree(); tree.position.set(0, hgt(0, -17.5), -17.5); g.add(tree);
  // far hills + river below the cliff to the east
  for (let i = 0; i < 18; i++) { const h = new THREE.Mesh(new THREE.ConeGeometry(4 + rnd() * 4, 7 + rnd() * 6, 5), mat(0x0a1520, { flatShading: true })); h.position.set(-34 + i * 4, 2, -30 - rnd() * 6); g.add(h); }
  const wat = water(60, 60, [], [.1, .16, .26]); wat.mesh.position.set(40, -6.5, -4); g.add(wat.mesh);
  // pine-like scattered trees and rocks (instanced rocks)
  const rockG = new THREE.DodecahedronGeometry(.7, 0), rockM = mat(0x2a3138, { flatShading: true }), rocks = new THREE.InstancedMesh(rockG, rockM, 40), d = new THREE.Object3D(), circles = [[0, -17.5, 1.5]];
  let n = 0; while (n < 40) { const x = -22 + rnd() * 36, z = -18 + rnd() * 32; if (pathDist(x, z) < 3.2) continue; d.position.set(x, hgt(x, z) + .15, z); d.scale.setScalar(.5 + rnd() * 1.4); d.rotation.set(rnd() * 3, rnd() * 3, 0); d.updateMatrix(); rocks.setMatrixAt(n++, d.matrix); if (rnd() < .3) circles.push([x, z, .45 * d.scale.x + .1]); }
  g.add(rocks);
  for (let i = 0; i < 14; i++) { const x = -22 + rnd() * 36, z = -17 + rnd() * 30; if (pathDist(x, z) < 4) continue; const t = new THREE.Group(); t.position.set(x, hgt(x, z), z); const tr = new THREE.Mesh(new THREE.CylinderGeometry(.14, .2, 3, 6), mat(0x3a2e22)); tr.position.y = 1.5; t.add(tr); const cr = new THREE.Mesh(new THREE.ConeGeometry(1.3, 3.6, 6), mat(0x143a36, { flatShading: true })); cr.position.y = 4; t.add(cr); g.add(t); circles.push([x, z, .5]); }
  // mist: big soft planes drifting slowly
  const mistTex = canvasTex(128, 128, (c, w, h) => { const gr = c.createRadialGradient(64, 64, 4, 64, 64, 62); gr.addColorStop(0, 'rgba(190,210,235,.55)'); gr.addColorStop(1, 'rgba(190,210,235,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
  const mm = new THREE.MeshBasicMaterial({ map: mistTex, transparent: true, depthWrite: false, opacity: .5, blending: THREE.AdditiveBlending });
  const mists = []; for (let i = 0; i < 16; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(9 + rnd() * 6, 3.2), mm); const x = -20 + rnd() * 34, z = -16 + rnd() * 30; m.position.set(x, hgt(x, z) + .9 + rnd() * .6, z); m.rotation.y = rnd() * 3; m.userData = { x, z, s: .2 + rnd() * .3, ph: rnd() * 6 }; g.add(m); mists.push(m); }
  // lights: blue-silver moon, soft hemisphere
  const moon = new THREE.DirectionalLight(0xa8c4ff, 1.15); moon.position.set(-12, 30, 8); g.add(moon, moon.target); moon.target.position.set(0, 0, -4);
  const hemi = new THREE.HemisphereLight(0x6a8ac0, 0x0c1420, .5); g.add(hemi);
  // firefly guide
  const ff = new THREE.Group(), core = new THREE.Mesh(new THREE.SphereGeometry(.14, 8, 6), new THREE.MeshBasicMaterial({ color: 0xfff0a0 })); ff.add(core);
  const fl = new THREE.PointLight(0xffe890, 14, 9, 1.8); ff.add(fl); g.add(ff);
  const sparks = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(90 * 3).map((_, i) => (i % 3 === 1 ? 1 + rnd() * 3 : (rnd() - .5) * 40)), 3)),
    new THREE.PointsMaterial({ color: 0xcfe4ff, size: .08, transparent: true, opacity: .7, blending: THREE.AdditiveBlending, depthWrite: false })); g.add(sparks);
  const guide = { idx: 0, count: 0, pos: ff.position, target: new THREE.Vector3(), active: true, done: false, fly: 0 };
  const place = i => { const [x, z] = SPOTS[i]; guide.target.set(x, hgt(x, z) + 1.1, z); };
  ff.position.set(SPOTS[0][0], hgt(SPOTS[0][0], SPOTS[0][1]) + 1.1, SPOTS[0][1]); place(0);
  guide.reset = (count = 0) => { guide.count = count; guide.idx = Math.min(count, 4); guide.done = count >= 5; place(guide.idx); ff.position.copy(guide.target); ff.visible = !guide.done; };
  // storyteller (Penglipur Lara) near the tree + the stage
  const st = stage(); st.grp.position.set(5.6, hgt(5.6, -15), -15.2); st.grp.rotation.y = -.55; g.add(st.grp);
  const tell = humanoid({ kind: 'melayu', shirt: 0x6a3a1a, hat: 0x2a3a6a, samping: 0x1a3a6a, beard: true }); tell.root.position.set(3.1, hgt(3.1, -12.6), -12.6); tell.root.rotation.y = -2.3; g.add(tell.root);
  const events = [];
  const camPos = new THREE.Vector3(), camLook = new THREE.Vector3(); let staged = false;
  const lookout = new THREE.Vector3(13.6, hgt(13.6, -4), -4);
  const area = {
    id: 'hill', group: g, title: ['Bukit Melaka', 'Melaka Hill'],
    preset: { fog: [0x0a1626, .021], sky: true, tint: [.8, .95, 1.25], exposure: 1.5 },
    spawns: { port: { x: -19, z: 12.8, yaw: Math.PI / 2 }, istana: { x: 0, z: -14, yaw: 0 } },
    blocked(x, z) { if (x < -23 || x > 14.5 || z < -19.5 || z > 14.5) return true; for (const c of circles) if ((x - c[0]) ** 2 + (z - c[1]) ** 2 < (c[2] + .3) ** 2) return true; return false; },
    groundY: hgt,
    triggers: [
      { id: 'to_port', test: P => P.x < -22.4 && P.z > 8 && P.z < 15, to: 'port', spawn: 'hill' },
      { id: 'to_istana', test: P => P.z < -18.9 && Math.abs(P.x) < 4.5, to: 'istana', spawn: 'hill' }
    ],
    interactables: [
      { id: 'firefly', pos: ff.position, r: 2.0, touch: 1.0, prompt: 'Sentuh (Touch)', get live() { return guide.active && !guide.done } },
      { id: 'storyteller', pos: tell.root.position, r: 2.6, prompt: 'Dengar hikayat (Hear the tale)', get live() { return guide.done } },
      { id: 'leaf', x: 0, z: -15.6, r: 2.4, prompt: 'Petik daun (Pick a leaf)' },
      { id: 'lookout', pos: lookout, r: 2.0, prompt: 'Lihat (Look)' }
    ],
    guide, stage: st, events, npcs: [tell], maskables: [tell.head, core], glowables: [core],
    play(n) { st.set(n); st.show(true); staged = true; },
    stopPlay() { st.show(false); staged = false; },
    camOverride() { if (!staged) return null; camPos.set(2.2, hgt(2.2, -9) + 3.2, -8.8); camLook.set(5.6, hgt(5.6, -15) + 2.6, -15.2); return { pos: camPos, look: camLook }; },
    update(t, dt, P) {
      wat.u.uTime.value = t; mists.forEach(m => { m.position.x = m.userData.x + Math.sin(t * m.userData.s + m.userData.ph) * 2.2; m.lookAt(m.position.x, m.position.y, m.position.z + 10); });
      ff.position.lerp(guide.target, 1 - Math.pow(.02, dt)); ff.position.y += Math.sin(t * 3) * .004; fl.intensity = 12 + Math.sin(t * 9) * 3; core.scale.setScalar(1 + Math.sin(t * 8) * .18);
      tell.update(0, t); st.lamp.intensity = 24 + Math.sin(t * 11) * 3; sparks.rotation.y = t * .01;
      if (guide.active && !guide.done && Math.hypot(P.x - ff.position.x, P.z - ff.position.z) < 1.5 && Math.abs(P.y + 1.1 - ff.position.y) < 3) {
        if (guide.idx < 4) { guide.count++; guide.idx++; place(guide.idx); events.push({ type: 'firefly', n: guide.count }); }
        else { guide.count = 5; guide.done = true; guide.target.set(0, 11, -17.5); events.push({ type: 'firefly', n: 5 }); events.push({ type: 'legend' }); setTimeout(() => ff.visible = false, 2600); }
      }
    },
    cam: { dist: 10.5, height: 5.8, look: [1.5, 3.4] }
  };
  area.resetGuide = () => guide.reset(0);
  return area;
}
