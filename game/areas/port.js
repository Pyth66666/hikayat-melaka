import * as THREE from '../lib/three.module.js';
import { thatch, planks, canvasTex, rnd } from '../world.js';
import { humanoid, pacer, lanterns, water, stall, mat, groundTexture, ground, signTex } from './common.js';

// Pasar Kuala: the warmest, busiest place. Gold-red lanterns, river, a junk and a dhow, stalls, crowd.
export function buildPort(scene) {
  const g = new THREE.Group(); g.visible = false; scene.add(g);
  const wood = mat(0x5a3a22), woodL = mat(0x7a5232), atap = new THREE.MeshStandardMaterial({ map: thatch(), roughness: 1, side: THREE.DoubleSide });
  g.add(ground(52, 36, groundTexture('#3a2a1a', ['#4a3622', '#2a1e12', '#5a4630', '#33261a'], 8), 0)).position.set(0, 0, 4);

  // ---- river + jetty ----
  const lampPts = [];
  const jetty = new THREE.Mesh(new THREE.BoxGeometry(2.4, .2, 10.4), new THREE.MeshStandardMaterial({ map: planks(), roughness: .8 })); jetty.position.set(0, .12, -11.7); g.add(jetty);
  const tend = new THREE.Mesh(new THREE.BoxGeometry(6.4, .2, 2.6), new THREE.MeshStandardMaterial({ map: planks(), roughness: .8 })); tend.position.set(0, .12, -15.6); g.add(tend);
  for (const [x, z] of [[-1, -7], [1, -7], [-1, -11], [1, -11], [-1, -14.4], [1, -14.4], [-3, -14.4], [3, -14.4], [-3, -16.8], [3, -16.8], [0, -16.8]]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, 2, 6), wood); p.position.set(x, -.2, z); g.add(p); }
  for (const z of [-8.5, -12.5]) for (const x of [-1.15, 1.15]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 2.4, 6), wood); p.position.set(x, 1.2, z); g.add(p); lampPts.push([x, 2.35, z]); }
  lampPts.push([-2.9, 2.2, -16.7], [2.9, 2.2, -16.7]);
  const wat = water(90, 40, [], [.05, .09, .17]); wat.mesh.position.set(0, -.3, -26.5); g.add(wat.mesh);
  // far river bank
  const farBank = new THREE.Mesh(new THREE.PlaneGeometry(90, 12), new THREE.MeshStandardMaterial({ color: 0x07110c, roughness: 1 })); farBank.rotation.x = -Math.PI / 2; farBank.position.set(0, -.1, -42); g.add(farBank);
  for (let i = 0; i < 26; i++) { const t = new THREE.Mesh(new THREE.ConeGeometry(1.8 + rnd() * 1.5, 6 + rnd() * 5, 6), mat(0x030a08)); t.position.set(-40 + i * 3.3, 3, -41 - rnd() * 3); g.add(t); }

  // ---- Chinese junk (battened sails, high stern) ----
  const junk = new THREE.Group(); junk.position.set(-10.5, -.2, -13.5); junk.rotation.y = .08; g.add(junk);
  const hull = new THREE.Mesh(new THREE.BoxGeometry(11, 1.7, 3.4), mat(0x4a2a16)); hull.position.y = .55; junk.add(hull);
  const bow = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.5, 2.6), mat(0x4a2a16)); bow.position.set(6.2, .75, 0); bow.rotation.z = -.15; bow.scale.set(1, 1, .6); junk.add(bow);
  const stern = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.8, 3.2), mat(0x5a3418)); stern.position.set(-5.3, 1.6, 0); junk.add(stern);
  const bandTex = canvasTex(128, 256, (c, w, h) => { c.fillStyle = '#7a3a1e'; c.fillRect(0, 0, w, h); c.fillStyle = '#3a1a0c'; for (let y = 0; y < h; y += 24) c.fillRect(0, y, w, 3); }, [1, 1]);
  for (const [x, hh, rz] of [[-1.5, 8.5, .02], [2.7, 7, -.03]]) {
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(.11, .15, hh + 1, 7), wood); mast.position.set(x, hh / 2 + 1, 0); junk.add(mast);
    const sail = new THREE.Mesh(new THREE.PlaneGeometry(3.6, hh - 1), new THREE.MeshStandardMaterial({ map: bandTex, side: THREE.DoubleSide, roughness: 1 })); sail.position.set(x + .1, hh / 2 + 1.7, .12); sail.rotation.z = rz; junk.add(sail);
  }
  lampPts.push([-5.2 - 10.5, 3.3, -13.5], [4 - 10.5, 2.0, -12.0]);

  // ---- Arab dhow (lateen sail) ----
  const dhow = new THREE.Group(); dhow.position.set(10.2, -.2, -13.2); dhow.rotation.y = -.12; g.add(dhow);
  const dh = new THREE.Mesh(new THREE.BoxGeometry(9.5, 1.3, 2.4), mat(0x5a3a22)); dh.position.y = .35; dhow.add(dh);
  const dbow = new THREE.Mesh(new THREE.ConeGeometry(1.2, 3, 5), mat(0x5a3a22)); dbow.rotation.z = -Math.PI / 2; dbow.position.set(5.9, .8, 0); dbow.scale.set(1, 1, .6); dhow.add(dbow);
  const dmast = new THREE.Mesh(new THREE.CylinderGeometry(.08, .12, 7.5, 6), wood); dmast.position.set(0, 4, 0); dmast.rotation.z = .5; dhow.add(dmast);
  const ls = new THREE.Shape(); ls.moveTo(0, 0); ls.lineTo(7.6, 0); ls.lineTo(3.6, 6.5); ls.closePath();
  const lsail = new THREE.Mesh(new THREE.ShapeGeometry(ls), new THREE.MeshStandardMaterial({ color: 0xe8dcc0, side: THREE.DoubleSide, roughness: 1 })); lsail.position.set(-4.3, 1.0, .1); dhow.add(lsail);
  lampPts.push([3 + 10.2, 2.0, -13.2], [-4 + 10.2, 1.8, -13.2]);

  // ---- godowns (stilted warehouses) ----
  const godown = (x, z, ry) => { const gr = new THREE.Group(); gr.position.set(x, 0, z); gr.rotation.y = ry;
    for (const sx of [-3.2, 0, 3.2]) for (const sz of [-1.6, 1.6]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.13, .15, 1.2, 6), wood); p.position.set(sx, .6, sz); gr.add(p); }
    const fl = new THREE.Mesh(new THREE.BoxGeometry(7.4, .18, 4), mat(0x6a4528)); fl.position.y = 1.2; gr.add(fl);
    const wl = new THREE.Mesh(new THREE.BoxGeometry(7, 2.2, 3.6), mat(0x5a3a22)); wl.position.y = 2.4; gr.add(wl);
    for (const s of [-1, 1]) { const r = new THREE.Mesh(new THREE.PlaneGeometry(8.2, 3.2), atap); r.position.set(0, 4.3, s * 1.2); r.rotation.x = s * 0.88 + (s > 0 ? Math.PI : 0) * 0; r.rotation.x = -s * .88 - Math.PI / 2 + Math.PI / 2; gr.add(r); }
    const win = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .9), new THREE.MeshBasicMaterial({ color: 0xffb25a })); win.position.set(1.5, 2.6, 1.82); gr.add(win); return gr; };
  g.add(godown(-17, -1.5, 0), godown(17.5, -1.8, 0));

  // ---- stalls ----
  const stalls = [
    [-10, 1, 0, 0xa0272f, 0xd9a33a, ['Benang Emas', '金線']], [10, 1, 0, 0x1f6a6a, 0x7a3a2a, ['Kotak Cendana', 'ચંદન']],
    [-4.5, 6.5, 0, 0xc86a1a, 0xe08a20, ['Rempah', 'spice']], [4.5, 6.5, 0, 0x2a4a8a, 0xe8e8f0, ['Porselin', 'porcelain']],
    [-15, 7, 0, 0x7a1a5a, 0xc03a6a, ['Kain', 'cloth']], [15, 7, 0, 0x3a6a2a, 0xd9c43a, ['Buah', 'fruit']]
  ];
  const rects = [];
  stalls.forEach(([x, z, r, c, gd, s]) => { g.add(stall(x, z, r, c, gd, s)); rects.push([x - 1.55, z - 1.15, x + 1.55, z + 1.15]); });
  for (const [x, z] of [[-6, 2.5], [6, 2.5], [-13, 4], [13, 4], [-1.8, 9], [1.8, 9], [-8, 12], [8, 12]]) lampPts.push([x, 3.1, z]), (() => { const p = new THREE.Mesh(new THREE.CylinderGeometry(.06, .07, 3, 6), wood); p.position.set(x, 1.5, z); g.add(p); })();
  rects.push([-20.6, -3.7, -13.4, .7], [14, -4, 21.6, .4]);   // godown footprints
  // crates, barrels
  for (const [x, z] of [[-6.5, 11], [7, 10.5], [-19, 12], [18, 12]]) { const c = new THREE.Mesh(new THREE.BoxGeometry(.9, .8, .9), woodL); c.position.set(x, .4, z); g.add(c); rects.push([x - .55, z - .55, x + .55, z + .55]); }
  const lan = lanterns(g, lampPts, { color: 0xff8a2a, lights: 5, intensity: 34, dist: 17 });
  const streaks = lampPts.filter(p => p[2] < -6.5).slice(0, 12).map(p => [p[0], p[2], 0, 1]);
  wat.u.uS.value = streaks.concat(Array(12).fill([0, 0, 0, 0])).slice(0, 12).map(s => new THREE.Vector4(...s));
  // extra warm area lights near the stalls
  for (const [x, z] of [[-10, 4], [10, 4], [0, 8]]) { const L = new THREE.PointLight(0xff9a3c, 28, 14, 1.5); L.position.set(x, 3, z); g.add(L); }
  const hemi = new THREE.HemisphereLight(0x5a3a2a, 0x100804, .45); g.add(hemi);
  const moon = new THREE.DirectionalLight(0x8a7a9a, .35); moon.position.set(-8, 20, 10); g.add(moon);

  // ---- traders (stand behind counters) ----
  const T = {};
  const mkT = (id, kind, x, z, o) => { const h = humanoid({ kind, ...o }); h.root.position.set(x, 0, z); h.root.rotation.y = 0; g.add(h.root); T[id] = { h, pos: h.root.position }; return T[id]; };
  mkT('cn', 'cina', -10, .1, { shirt: 0x2a6a8a, pants: 0x1a1a22, skin: 0xd9a97a, beard: true });
  mkT('gu', 'gujarat', 10, .1, { shirt: 0xd9a33a, robe: 0xf2ecdd, pants: 0xe8e0cc, hat: 0xc84a1a });
  mkT('ar', 'arab', 0, -14.7, { shirt: 0xf2ecdd, robe: 0xf2ecdd, pants: 0xe8e0cc, hat: 0xf2ecdd, beard: true, skin: 0xb27a52 }); T.ar.h.root.rotation.y = 0;
  const trading = Object.values(T);

  // ---- ambient crowd (pacing lanes that avoid stall rects) ----
  const crowd = [];
  const cm = (kind, pts, sp, o, id, amb) => { const h = humanoid({ kind, ...o }); const p = pacer(h, pts, sp); g.add(h.root); crowd.push(p); return { p, h, id, amb }; };
  const amb = [
    cm('rakyat', [[-18, 3.8], [18, 3.8]], .8, { shirt: 0x7a6a4a }, 'porter', 'porter'),
    cm('melayu', [[16, 10], [-16, 10]], .9, { shirt: 0x2a6a5a, hat: 0x5a2a1a, samping: 0x7a1424 }, 'seller', 'seller'),
    cm('child', [[-5, 11], [5, 12.5], [-2, 9.5], [6, 10]], 2.6, { shirt: 0xd9a33a }, 'child', 'child'),
    cm('rakyat', [[-3, 3.8], [3, 4.2], [8, 3.8]], .6, { shirt: 0x8a6a5a }, 'maid', 'maid'),
    cm('cina', [[12, 3.8], [-8, 3.8]], .7, { shirt: 0x6a2a2a, skin: 0xd9a97a }, 'herb', 'herb'),
    cm('arab', [[-18, 11], [-9, 10.5]], .6, { shirt: 0xe8e0cc, robe: 0xe8e0cc, hat: 0xe8e0cc, skin: 0xb27a52 }, 'elder2', 'elder2')
  ];
  const fisher = humanoid({ kind: 'rakyat', shirt: 0x5a6a7a }); fisher.root.position.set(-14.5, 0, -6.2); fisher.root.rotation.y = Math.PI; g.add(fisher.root);
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(.015, .02, 3.2, 4), wood); rod.position.set(-14, 1.5, -7.6); rod.rotation.x = -.9; g.add(rod);

  // ---- thief (pencopet): runs a loop through the open lanes; never lost (waits at corners, slows over time) ----
  const th = humanoid({ kind: 'rakyat', shirt: 0x3a2a2a, pants: 0x1a1a1a, hat: 0x7a1a1a }); th.root.visible = false; g.add(th.root);
  const route = [[10, 4.2], [6.5, 9.5], [0, 10.5], [-7.5, 9.5], [-12.5, 4.2], [-11, 9.8], [-18, 10.6], [-9, 10.8], [-1.5, 10.5], [-1.5, 4.1], [5, 4.1], [11.5, 9.6]];
  const thief = { h: th, pos: th.root.position, active: false, i: 0, t0: 0, speed: 3.1 };
  thief.start = (t) => { thief.active = true; thief.i = 0; thief.t0 = t; th.root.visible = true; th.root.position.set(10, 0, 3.4); };
  thief.stop = () => { thief.active = false; th.root.visible = false; };
  let tyaw = 0;
  thief.update = (t, dt, P) => {
    if (!thief.active) return;
    const dxp = P.x - thief.pos.x, dzp = P.z - thief.pos.z, dp = Math.hypot(dxp, dzp);
    const tgt = route[thief.i], dx = tgt[0] - thief.pos.x, dz = tgt[1] - thief.pos.z, d = Math.hypot(dx, dz);
    if (d < .25) { thief.i = (thief.i + 1) % route.length; return; }
    const waiting = dp > 9;                                                            // fell behind: wait at the corner
    const sp = waiting ? 0 : Math.max(2.1, thief.speed - (t - thief.t0) * .02);        // and slow down the longer it takes
    thief.pos.x += dx / d * sp * dt; thief.pos.z += dz / d * sp * dt;
    const ty = Math.atan2(dx, dz); let e = ty - tyaw; e = Math.atan2(Math.sin(e), Math.cos(e)); tyaw += e * Math.min(1, dt * 10); th.root.rotation.y = tyaw;
    th.update(sp / 1.3, t);
  };

  const BX = 21.6, ZMIN = -16.9, ZMAX = 15.8;
  function blocked(x, z) {
    if (x < -BX || x > BX || z < ZMIN || z > ZMAX) return true;
    if (z < -6.8) { const onJ = Math.abs(x) < 1.1 && z > -16.9; const onT = Math.abs(x) < 3.1 && z < -14.2 && z > -16.9; if (!onJ && !onT) return true; }
    for (const r of rects) if (x > r[0] && x < r[2] && z > r[1] && z < r[3]) return true;
    for (const k of trading) if ((x - k.pos.x) ** 2 + (z - k.pos.z) ** 2 < .35) return true;
    return false;
  }
  const area = {
    id: 'port', group: g, title: ['Pasar Kuala', 'The Port of Melaka'],
    preset: { fog: [0x1c0c06, .019], sky: true, tint: [1.15, .8, .65], exposure: 1.25 },
    spawns: { kampung: { x: 0, z: 14.4, yaw: Math.PI }, hill: { x: 20.2, z: 5, yaw: -Math.PI / 2 } },
    blocked, groundY: () => 0,
    triggers: [
      { id: 'to_kampung', test: P => P.z > 15.2 && Math.abs(P.x) < 1.8, to: 'kampung', spawn: 'port' },
      { id: 'to_hill', test: P => P.x > 20.9 && P.z > 1.5 && P.z < 9, to: 'hill', spawn: 'port' }
    ],
    interactables: [
      { id: 'cn', pos: new THREE.Vector3(-10, 0, 2.0), r: 2.5, prompt: 'Bercakap (Talk)' }, { id: 'gu', pos: new THREE.Vector3(10, 0, 2.0), r: 2.5, prompt: 'Bercakap (Talk)' }, { id: 'ar', pos: T.ar.pos, r: 2.7, prompt: 'Bercakap (Talk)' },
      { id: 'thief', pos: thief.pos, r: 2.4, prompt: 'SPACE: Jurus!', get live() { return thief.active } },
      { id: 'fisher', pos: fisher.root.position, r: 2.2, prompt: 'Bercakap (Talk)', amb: 'fisher' },
      ...amb.map(a => ({ id: a.id, pos: a.p.pos, r: 2.1, prompt: 'Bercakap (Talk)', amb: a.amb }))
    ],
    npcs: [...trading.map(k => k.h), ...amb.map(a => a.h), fisher, th], maskables: [T.cn.h.head, T.gu.h.head, T.ar.h.head, th.head, ...amb.map(a => a.h.head), fisher.head],
    thief, traders: T,
    update(t, dt, P) {
      wat.u.uTime.value = t; lan.flicker(t); crowd.forEach(c => c.update(t, dt)); trading.forEach(k => k.h.update(0, t)); thief.update(t, dt, P);
      fisher.update(0, t); rod.rotation.x = -.9 + Math.sin(t * 1.3) * .03;
    },
    cam: { dist: 10.5, height: 5.6, look: [1.2, 3.2] }
  };
  return area;
}
