import * as THREE from '../lib/three.module.js';
import { thatch, planks, woodCarved, canvasTex, rnd } from '../world.js';
import { humanoid, lanterns, mat, groundTexture, ground } from './common.js';

// Istana Melaka: a tall timber palace on stilts with layered roofs, a gold interior (balairung), guards, Sultan on a dais.
// Exterior courtyard: z in [-4,16].  Hall interior is a separate room parked at (X0, 0, 0).
const X0 = 300;
const HALL = { w: 14, d: 22 };

function palaceFront() {
  const g = new THREE.Group();
  const wood = new THREE.MeshStandardMaterial({ map: woodCarved(), roughness: .85 }), woodD = mat(0x3b2514), gold = mat(0xd9a33a, { metalness: .55, roughness: .4 });
  const atap = new THREE.MeshStandardMaterial({ map: thatch(), roughness: 1, side: THREE.DoubleSide }), tiles = mat(0x6a2a1a, { roughness: .7, side: THREE.DoubleSide });
  const FY = 2.6;
  for (const x of [-9, -6, -3, 0, 3, 6, 9]) for (const z of [-13, -9, -5]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.24, .28, FY, 8), woodD); p.position.set(x, FY / 2, z); g.add(p); }
  const floor = new THREE.Mesh(new THREE.BoxGeometry(21.5, .28, 9.4), new THREE.MeshStandardMaterial({ map: planks(), roughness: .8 })); floor.position.set(0, FY, -9); g.add(floor);
  const wall = (w, x, z, h = 3.8, ry = 0, rx = 3) => { const m = wood.clone(); m.map = wood.map.clone(); m.map.needsUpdate = true; m.map.repeat.set(rx, 1.3); const e = new THREE.Mesh(new THREE.BoxGeometry(w, h, .3), m); e.position.set(x, FY + h / 2, z); e.rotation.y = ry; g.add(e); return e; };
  wall(8.4, -6.6, -4.9); wall(8.4, 6.6, -4.9); wall(21, 0, -13.2, 3.8, 0, 8); wall(8.4, -10.55, -9, 3.8, Math.PI / 2, 3.5); wall(8.4, 10.55, -9, 3.8, Math.PI / 2, 3.5);
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(4.6, 1.0, .34), mat(0x4a2a14)); lintel.position.set(0, FY + 3.3, -4.9); g.add(lintel);
  const door = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 2.8), new THREE.MeshBasicMaterial({ color: 0xffc860 })); door.position.set(0, FY + 1.4, -5.05); g.add(door);
  // lattice windows with gold glow
  const latt = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#ffcf6a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#3b2010'; c.lineWidth = 7; for (let i = -h; i < w + h; i += 32) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i + h, h); c.moveTo(i + h, 0); c.lineTo(i, h); c.stroke(); } c.strokeRect(0, 0, w, h); });
  for (const x of [-8.4, -5.0, 5.0, 8.4]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.7), new THREE.MeshBasicMaterial({ map: latt })); w.position.set(x, FY + 2.0, -4.72); g.add(w); }
  // grand staircase with balustrades (shoe spot at the top landing is handled in the area)
  for (let i = 0; i < 8; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(5.2, .34, 1.0), mat(0x7a5232)); s.position.set(0, FY - .18 - i * .3, -4.2 + i * 1.0 + 1); g.add(s); }
  for (const sx of [-2.8, 2.8]) { const r = new THREE.Mesh(new THREE.BoxGeometry(.3, 1.4, 8.4), mat(0x5a3a22)); r.position.set(sx, FY - .6, 0.3); r.rotation.x = -.29; g.add(r); }
  // three tiers of roof: ridge, finials (tunjuk langit) and gold trim, layered like Melaka's sultanate hall
  const slab = (w, d, y, tilt, mt) => { for (const s of [-1, 1]) { const r = new THREE.Mesh(new THREE.BoxGeometry(w, .3, d), mt); r.position.set(0, y, -9 + s * d * .43 * Math.cos(tilt)); r.rotation.x = s * tilt; r.position.y = y + d * .43 * Math.sin(tilt) * .0; g.add(r); } };
  const roof = (w, d, y, h, mt, z = -9) => { for (const s of [-1, 1]) { const L = Math.hypot(d / 2 + .6, h); const r = new THREE.Mesh(new THREE.BoxGeometry(w, .26, L), mt); r.position.set(0, y + h / 2, z + s * (d / 4 + .3)); r.rotation.x = s * Math.atan2(h, d / 2 + .6); g.add(r); const trim = new THREE.Mesh(new THREE.BoxGeometry(w + .2, .1, .12), gold); trim.position.set(0, y + .04, z + s * (d / 2 + .8)); g.add(trim); }
    const ridge = new THREE.Mesh(new THREE.BoxGeometry(w + .3, .3, .4), woodD); ridge.position.set(0, y + h, z); g.add(ridge);
    for (const sx of [-1, 1]) { const f = new THREE.Mesh(new THREE.ConeGeometry(.12, 1.7, 5), gold); f.position.set(sx * (w / 2 + .1), y + h + .6, z); f.rotation.z = -sx * .55; g.add(f); } };
  roof(23, 11.2, FY + 3.8, 4.4, atap); roof(14.6, 8.4, FY + 8.2, 3.6, tiles); roof(7.8, 5.6, FY + 11.8, 3.2, atap);
  const crown = new THREE.Mesh(new THREE.ConeGeometry(.22, 2.6, 6), gold); crown.position.set(0, FY + 17.4, -9); g.add(crown);
  // upper wall band so the tiers read as storeys
  for (const [w, y] of [[13.4, FY + 7.8], [7.2, FY + 11.5]]) { const b = wall(w, 0, -9 + (w > 10 ? 3.6 : 2.4), 2.0, 0, 5); b.position.y = y + 1; }
  return { g, FY };
}

export function buildIstana(scene) {
  const g = new THREE.Group(); g.visible = false; scene.add(g);
  g.add(ground(70, 50, groundTexture('#3a3020', ['#4a3e2a', '#2a2216', '#5a4c34', '#3a2e1e'], 10), 0)).position.set(0, 0, 6);
  const { g: pal, FY } = palaceFront(); g.add(pal);
  // courtyard: paved axis, torches, banners, guards
  const stones = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 20), new THREE.MeshStandardMaterial({ color: 0x6a5a40, roughness: 1 })); stones.rotation.x = -Math.PI / 2; stones.position.set(0, .02, 7); g.add(stones);
  for (let i = 0; i < 7; i++) { const l = new THREE.Mesh(new THREE.PlaneGeometry(5.2, .06), new THREE.MeshBasicMaterial({ color: 0x2a2216 })); l.rotation.x = -Math.PI / 2; l.position.set(0, .03, -2 + i * 3); g.add(l); }
  const torch = [];
  for (const x of [-4.2, 4.2]) for (const z of [-1, 4, 9, 14]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.07, .09, 2.2, 6), mat(0x3a2210)); p.position.set(x, 1.1, z); g.add(p); torch.push([x, 2.35, z]); }
  const lan = lanterns(g, torch, { color: 0xffc050, lights: 6, intensity: 36, dist: 16 });
  for (const [x, z, c] of [[-6.2, 2, 0xb01a2a], [6.2, 2, 0xb01a2a], [-6.2, 10, 0x2a2a8a], [6.2, 10, 0x2a2a8a]]) { const b = new THREE.Mesh(new THREE.PlaneGeometry(.9, 3.4), mat(c, { side: THREE.DoubleSide, emissive: c, emissiveIntensity: .3 })); b.position.set(x, 3.4, z); g.add(b); const p = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 5.2, 5), mat(0x3a2210)); p.position.set(x - .5, 2.6, z); g.add(p); }
  for (const [x, z] of [[-12, 14], [12, 14], [-14, 4], [14, 4], [-18, 9], [18, 9]]) { const t = new THREE.Group(); t.position.set(x, 0, z); const tr = new THREE.Mesh(new THREE.CylinderGeometry(.22, .32, 6, 7), mat(0x4a3724)); tr.position.y = 3; t.add(tr); const cr = new THREE.Mesh(new THREE.IcosahedronGeometry(2.2, 0), mat(0x1c4a2c, { flatShading: true })); cr.position.y = 6.6; t.add(cr); g.add(t); }
  const hemi = new THREE.HemisphereLight(0x8a6a2a, 0x100a04, .5); g.add(hemi);
  const moon = new THREE.DirectionalLight(0xa89870, .45); moon.position.set(-8, 24, 12); g.add(moon);
  for (const [x, z] of [[0, 1], [0, 9]]) { const L = new THREE.PointLight(0xffb840, 30, 18, 1.5); L.position.set(x, 4, z); g.add(L); }
  const pl = new THREE.PointLight(0xffc860, 70, 24, 1.3); pl.position.set(0, FY + 2.5, -3); g.add(pl);

  // guards (spears) flank the stairs; the Bendahara waits on the right; shoe spot on the left
  const guard = (x, z, ry) => { const h = humanoid({ kind: 'guard', spear: true, shirt: 0x1a2a6a, samping: 0xb01a2a, hat: 0xb01a2a, scale: 1.05 }); h.root.position.set(x, 0, z); h.root.rotation.y = ry; g.add(h.root); return h; };
  const gs = [guard(-3.4, 4, Math.PI), guard(3.4, 4, Math.PI), guard(-3.4, 13, Math.PI), guard(3.4, 13, Math.PI)];
  const bd = humanoid({ kind: 'noble', shirt: 0x14385a, samping: 0xd9a33a, hat: 0x8a1a2a, beard: true, scale: 1.04 }); bd.root.position.set(4.4, 0, 2.4); bd.root.rotation.y = -Math.PI / 2 - .3; g.add(bd.root);
  const shoes = new THREE.Group(); for (const x of [-.12, .12]) { const s = new THREE.Mesh(new THREE.BoxGeometry(.16, .1, .34), mat(0x15121a)); s.position.set(x, .05, 0); shoes.add(s); } shoes.position.set(-3.1, 0, 1.2); shoes.visible = false; g.add(shoes);
  const shoeSpot = new THREE.Mesh(new THREE.CircleGeometry(.5, 14), new THREE.MeshBasicMaterial({ color: 0xffd070, transparent: true, opacity: .35 })); shoeSpot.rotation.x = -Math.PI / 2; shoeSpot.position.set(-3.1, .03, 1.2); g.add(shoeSpot);

  // ---- balairung (hall) ----
  const hall = new THREE.Group(); hall.position.set(X0, 0, 0); hall.visible = false; scene.add(hall);
  const wd = new THREE.MeshStandardMaterial({ map: woodCarved(), roughness: .8, side: THREE.DoubleSide }), goldM = mat(0xd9a33a, { metalness: .6, roughness: .35 }), red = mat(0x7a1424, { roughness: .6 });
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(HALL.w + 8, HALL.d + 8), new THREE.MeshStandardMaterial({ map: planks(), roughness: .7, side: THREE.DoubleSide })); fl.rotation.x = -Math.PI / 2; hall.add(fl);
  const carpet = new THREE.Mesh(new THREE.PlaneGeometry(4.2, HALL.d - 3), new THREE.MeshStandardMaterial({ color: 0x8a1a2a, roughness: .9 })); carpet.rotation.x = -Math.PI / 2; carpet.position.set(0, .02, 1); hall.add(carpet);
  const trim = new THREE.Mesh(new THREE.PlaneGeometry(4.6, HALL.d - 2.6), new THREE.MeshBasicMaterial({ color: 0x6a4a14 })); trim.rotation.x = -Math.PI / 2; trim.position.set(0, .015, 1); hall.add(trim);
  const mkWall = (w, x, z, ry, rep) => { const m = wd.clone(); m.map = wd.map.clone(); m.map.needsUpdate = true; m.map.repeat.set(rep, 1.5); const p = new THREE.Mesh(new THREE.PlaneGeometry(w, 5.4), m); p.position.set(x, 2.7, z); p.rotation.y = ry; hall.add(p); return p; };
  mkWall(HALL.w, 0, -HALL.d / 2, 0, 6); mkWall(HALL.d, -HALL.w / 2, 0, Math.PI / 2, 9); mkWall(HALL.d, HALL.w / 2, 0, -Math.PI / 2, 9);
  const hallFront = mkWall(HALL.w, 0, HALL.d / 2, Math.PI, 6);
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(HALL.w, HALL.d), new THREE.MeshStandardMaterial({ color: 0x3a2210, side: THREE.DoubleSide })); ceil.rotation.x = Math.PI / 2; ceil.position.y = 5.4; hall.add(ceil);
  for (let z = -9; z <= 9; z += 3) { const b = new THREE.Mesh(new THREE.BoxGeometry(HALL.w, .36, .36), mat(0x4a2a14)); b.position.set(0, 5.2, z); hall.add(b); const gd = new THREE.Mesh(new THREE.BoxGeometry(HALL.w, .08, .42), goldM); gd.position.set(0, 5.0, z); hall.add(gd); }
  const pillars = []; for (const x of [-4.4, 4.4]) for (const z of [-8, -3, 2, 7]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.28, .32, 5.4, 10), red); p.position.set(x, 2.7, z); hall.add(p); const c = new THREE.Mesh(new THREE.TorusGeometry(.32, .06, 6, 12), goldM); c.rotation.x = Math.PI / 2; c.position.set(x, 1.4, z); hall.add(c); const c2 = c.clone(); c2.position.y = 4.4; hall.add(c2); pillars.push([x, z]); }
  // dais + throne + canopy
  const dais = []; for (let i = 0; i < 3; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(7 - i * 1.2, .34, 3.4 - i * .6), mat(i % 2 ? 0x8a6a2a : 0x6a1a24, { metalness: .2 })); s.position.set(0, .17 + i * .34, -8.6 + i * .25); hall.add(s); dais.push(s); }
  const throne = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.3, 1.1), goldM); throne.position.set(0, 1.55, -9.2); hall.add(throne);
  const back = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.4, .26), goldM); back.position.set(0, 2.55, -9.7); hall.add(back);
  for (const x of [-2.8, 2.8]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, 4.2, 6), goldM); p.position.set(x, 2.8, -8.4); hall.add(p); }
  const can = new THREE.Mesh(new THREE.BoxGeometry(6.2, .26, 3.0), mat(0x8a1a2a, { emissive: 0x3a0a10, emissiveIntensity: .5 })); can.position.set(0, 4.9, -8.8); hall.add(can);
  const fringe = new THREE.Mesh(new THREE.BoxGeometry(6.2, .5, .08), goldM); fringe.position.set(0, 4.62, -7.3); hall.add(fringe);
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(10, 4.4), new THREE.MeshBasicMaterial({ color: 0x7a5a1a })); bg.position.set(0, 3.0, -10.85); hall.add(bg);
  // lamps: gold light dominates
  const lamps = []; for (const [x, z] of [[-6, -8], [6, -8], [-6, 0], [6, 0], [-6, 8], [6, 8], [-1.8, -6.8], [1.8, -6.8]]) { const L = new THREE.PointLight(0xffb840, 20, 16, 1.5); L.position.set(x, 1.6, z); hall.add(L); lamps.push(L); const f = new THREE.Mesh(new THREE.SphereGeometry(.12, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffd070 })); f.position.set(x, 1.6, z); f.scale.y = 1.5; hall.add(f); }
  const hallLight = new THREE.PointLight(0xffc860, 40, 30, 1.2); hallLight.position.set(0, 4.4, 0); hall.add(hallLight);
  const hemi2 = new THREE.HemisphereLight(0xc8a050, 0x201004, .42); hall.add(hemi2);
  // people in the hall
  const sultan = humanoid({ kind: 'noble', shirt: 0xd9a33a, samping: 0x8a1a2a, hat: 0xd9a33a, skin: 0xc4906c, beard: true, scale: 1.04 }); sultan.root.position.set(0, .85, -9.2); g.userData.x = 0; hall.add(sultan.root); sultan.root.rotation.y = 0;
  const bendahara = humanoid({ kind: 'noble', shirt: 0x14385a, samping: 0xd9a33a, hat: 0x8a1a2a, beard: true, scale: 1.03 }); bendahara.root.position.set(-2.6, 0, -4.4); bendahara.root.rotation.y = .35; hall.add(bendahara.root);
  const hg = []; for (const [x, z, r] of [[-3.4, -6.4, .3], [3.4, -6.4, -.3], [-3.6, 4, .1], [3.6, 4, -.1]]) { const h = humanoid({ kind: 'guard', spear: true, shirt: 0x1a2a6a, samping: 0xb01a2a, hat: 0xb01a2a }); h.root.position.set(x, 0, z); h.root.rotation.y = r; hall.add(h.root); hg.push(h); }
  const attendants = []; for (const [x, z, r] of [[-1.8, -9.6, .1], [1.8, -9.6, -.1]]) { const h = humanoid({ kind: 'melayu', shirt: 0x2a6a5a, samping: 0xd9a33a, hat: 0x8a1a2a }); h.root.position.set(x, .8, z); h.root.rotation.y = r; hall.add(h.root); attendants.push(h); }
  const gift = new THREE.Group(); const cloth = new THREE.Mesh(new THREE.BoxGeometry(.7, .12, .5), mat(0x9a1a2c, { metalness: .25, roughness: .45 })); gift.add(cloth); const bx = new THREE.Mesh(new THREE.BoxGeometry(.3, .2, .3), mat(0x8a5a2a)); bx.position.set(.1, .16, 0); gift.add(bx); const gl = new THREE.Mesh(new THREE.SphereGeometry(.05, 6, 5), new THREE.MeshBasicMaterial({ color: 0xffe080 })); gl.position.set(-.15, .17, 0); gift.add(gl);
  gift.position.set(0, .12, -6.4); gift.visible = false; hall.add(gift);

  // collision
  function blockedYard(x, z) {
    if (x < -22 || x > 22 || z > 17.5 || z < -3.8) return true;
    if (z < -4.0 && Math.abs(x) > 2.4) return true;
    if (Math.abs(x) > 2.4 && Math.abs(x) < 4.3 && z < 2.2 && z > -3.6 && false) return true;
    for (const [tx, tz] of [[-12, 14], [12, 14], [-14, 4], [14, 4], [-18, 9], [18, 9]]) if ((x - tx) ** 2 + (z - tz) ** 2 < .8) return true;
    for (const gd of gs) if ((x - gd.root.position.x) ** 2 + (z - gd.root.position.z) ** 2 < .5) return true;
    if ((x - bd.root.position.x) ** 2 + (z - bd.root.position.z) ** 2 < .6) return true;
    return false;
  }
  function blockedHall(x, z) {
    const lx = x - X0;
    if (Math.abs(lx) > 2.2 || z > HALL.d / 2 + 1.4 || z < -HALL.d / 2 + 2.2) return true;
    if (z < -5.8 && z > -11) return Math.abs(lx) > 1.6 || z < -6.9;
    for (const [px, pz] of pillars) if ((lx - px) ** 2 + (z - pz) ** 2 < .35) return true;
    return false;
  }
  const yardArea = {
    id: 'istana', group: g, title: ['Istana Melaka', 'The Palace of Melaka'],
    preset: { fog: [0x140c04, .016], sky: true, tint: [1.2, 1.0, .7], exposure: 1.3 },
    spawns: { hill: { x: 0, z: 16.2, yaw: Math.PI }, stairs: { x: 0, z: -2.0, yaw: Math.PI } },
    blocked: blockedYard, groundY: (x, z) => (Math.abs(x) < 2.6 && z < 4.3 ? Math.max(0, 2.6 - (z + 3.9) * .3) : 0),
    triggers: [
      { id: 'to_hill', test: P => P.z > 17.0 && Math.abs(P.x) < 3.5, to: 'hill', spawn: 'istana' },
      { id: 'to_hall', test: P => P.z < -3.6 && Math.abs(P.x) < 2.3, to: 'balairung', requires: 'palace_gate' }
    ],
    interactables: [
      { id: 'bendahara', pos: bd.root.position, r: 2.7, prompt: 'Bercakap (Talk)' },
      { id: 'guard', pos: gs[0].root.position, r: 2.6, prompt: 'Bercakap (Talk)' },
      { id: 'shoes', x: -3.1, z: 1.2, r: 1.7, prompt: 'Tanggal kasut (Take off shoes)' }
    ],
    npcs: [...gs, bd], maskables: [...gs.map(h => h.head), bd.head, shoeSpot], shoes, shoeSpot, bd, glowables: [],
    update(t, dt) { lan.flicker(t); gs.forEach(h => h.update(0, t)); bd.update(0, t); },
    cam: { dist: 11.5, height: 6.4, look: [.5, 3.6] }
  };
  const hallArea = {
    id: 'balairung', group: hall, title: ['Balairung Seri', 'The Audience Hall'],
    preset: { fog: [0x1a1006, .004], sky: false, tint: [1, 1, 1], exposure: .95 },
    spawns: { gate: { x: X0, z: 9.4, yaw: Math.PI } },
    blocked: blockedHall, groundY: () => 0,
    triggers: [{ id: 'to_yard', test: P => P.z > HALL.d / 2 + .9, to: 'istana', spawn: 'stairs' }],
    interactables: [{ id: 'sultan', x: X0, z: -5.6, r: 2.8, prompt: 'Menghadap (Present the gift)' }],
    npcs: [sultan, bendahara, ...hg, ...attendants], maskables: [sultan.head, bendahara.head, ...hg.map(h => h.head), ...attendants.map(h => h.head), gift], gift, sultan, bendahara, X0, HALL,
    update(t, dt) { sultan.update(0, t); bendahara.update(0, t); hg.forEach(h => h.update(0, t)); attendants.forEach(h => h.update(0, t)); lamps.forEach((L, i) => L.intensity = 20 + Math.sin(t * 6 + i * 2.1) * 1.8); },
    cam: { dist: 11.5, height: 6.2, look: [0, 1.4], clampX: 1.2, zmax: HALL.d / 2 + 6, ymax: 6.2, cx: X0, hideFront: [hallFront], hideRoof: [ceil], frontZ: HALL.d / 2 }
  };
  return { areas: [yardArea, hallArea] };
}
