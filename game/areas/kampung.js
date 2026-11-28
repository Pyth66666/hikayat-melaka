import * as THREE from '../lib/three.module.js';
import { buildWorld } from '../world.js';
import { humanoid, pacer } from './common.js';

// Wraps the existing yard + stilt-house interior as two areas that share one world build.
export function buildKampung(scene) {
  const W = buildWorld(scene);
  const I = W.INTERIOR;
  const npcs = [];
  const mk = (kind, pts, speed, opts, id, y = 0) => {
    const h = humanoid({ kind, ...opts }); const p = pacer(h, pts, speed, y); W.yard.add(h.root); npcs.push(p); return { p, h };
  };
  const sweeper = mk('rakyat', [[7.5, 4], [10.5, 4.6], [10.5, 6.5], [7.5, 6]], .7, { shirt: 0x6a7a8a, pants: 0x3a3430 });
  const child = mk('child', [[-7, 9], [7, 11], [-3, 13], [6, 8]], 2.4, { shirt: 0xd9a33a, pants: 0x3a5a7a });
  const porter = mk('melayu', [[-12, 5], [-6, 5.5]], 1.0, { shirt: 0x2a6a5a, hat: 0x2a3a6a, samping: 0x7a1424 });
  // tame cat: a small body + head + tail near the path
  const cat = new THREE.Group(); const cm = new THREE.MeshStandardMaterial({ color: 0xb8863a, roughness: .9 });
  const cb = new THREE.Mesh(new THREE.CapsuleGeometry(.14, .34, 4, 8), cm); cb.rotation.z = Math.PI / 2; cb.position.y = .22; cat.add(cb);
  const ch = new THREE.Mesh(new THREE.SphereGeometry(.13, 8, 6), cm); ch.position.set(.3, .32, 0); cat.add(ch);
  for (const z of [-.06, .06]) { const e = new THREE.Mesh(new THREE.ConeGeometry(.04, .09, 4), cm); e.position.set(.32, .46, z); cat.add(e); }
  const tail = new THREE.Mesh(new THREE.CylinderGeometry(.025, .035, .4, 5), cm); tail.position.set(-.35, .32, 0); tail.rotation.z = 1.0; cat.add(tail);
  cat.position.set(-3.4, 0, 6.2); cat.rotation.y = .6; W.yard.add(cat);
  // hornbill (enggang) in the palm at (-9,-9): black body, white tail band, big yellow casque bill
  const hb = new THREE.Group(); const bm = new THREE.MeshStandardMaterial({ color: 0x15151a, roughness: .8 });
  const hbody = new THREE.Mesh(new THREE.SphereGeometry(.28, 8, 6), bm); hbody.scale.set(1.4, .9, .9); hb.add(hbody);
  const bill = new THREE.Mesh(new THREE.ConeGeometry(.09, .5, 6), new THREE.MeshStandardMaterial({ color: 0xe8b52a })); bill.rotation.z = -Math.PI / 2; bill.position.set(.55, .08, 0); hb.add(bill);
  const casque = new THREE.Mesh(new THREE.SphereGeometry(.12, 6, 5), new THREE.MeshStandardMaterial({ color: 0xd9552a })); casque.position.set(.4, .22, 0); hb.add(casque);
  const tl = new THREE.Mesh(new THREE.BoxGeometry(.6, .06, .2), new THREE.MeshStandardMaterial({ color: 0xf2f2f2 })); tl.position.set(-.55, -.02, 0); hb.add(tl);
  hb.position.set(-9.2, 10.6, -9); W.yard.add(hb);
  // glowing carved pantun plaque on the interior back wall (readable, masked)
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(1.7, .8), new THREE.MeshBasicMaterial({ color: 0xd9a33a })); pl.position.set(I.x, 1.4, I.z - I.d / 2 + .04); W.room.G.add(pl);
  // the elder holds the songket until the quest hands it over (a folded red-gold bundle on his lap)
  const bundle = new THREE.Mesh(new THREE.BoxGeometry(.5, .14, .36), new THREE.MeshStandardMaterial({ color: 0x9a1a2c, metalness: .2, roughness: .5 }));
  bundle.position.set(0, .8, .3); bundle.visible = false; W.room.elder.add(bundle);
  const chestGlow = new THREE.PointLight(0xffc060, 0, 6, 1.6); chestGlow.position.set(-4, 1.4, -3); W.room.G.add(chestGlow);

  const shared = { W, cat, hb, bundle, npcs, chestGlow };
  const yard = {
    id: 'kampung', group: W.yard, title: ['Kampung Penghulu', "The Headman's Village"],
    preset: { fog: [0x030816, .017], sky: true, tint: [1, 1, 1], exposure: 1.35 },
    spawns: { start: { x: 0, z: 9, yaw: Math.PI }, house: { x: 0, z: -8.2, yaw: 0 }, port: { x: 0, z: 14.6, yaw: Math.PI } },
    blocked: W.blocked, groundY: W.groundY,
    triggers: [
      { id: 'door', test: P => P.z < -8.6 && P.z > -11.0 && Math.abs(P.x) < 1.0 && P.y > 1.5, to: 'house' },
      { id: 'exit_port', test: P => P.z > 15.1 && Math.abs(P.x) < 1.6, to: 'port' }
    ],
    interactables: [
      { id: 'jar', x: 3.3, z: -6.8, r: 2.2, prompt: 'Periksa (Inspect)' },
      { id: 'cat', get: () => cat.position, r: 2.0, prompt: 'Belai (Pet)' },
      { id: 'hornbill', x: -9.2, z: -9, r: 3.4, prompt: 'Lihat (Look)' },
      { id: 'sweeper', pos: sweeper.p.pos, r: 2.2, prompt: 'Bercakap (Talk)', amb: 'sweeper' },
      { id: 'child', pos: child.p.pos, r: 2.0, prompt: 'Bercakap (Talk)', amb: 'child' },
      { id: 'porter', pos: porter.p.pos, r: 2.2, prompt: 'Bercakap (Talk)', amb: 'porter' }
    ],
    npcs: [sweeper.h, child.h, porter.h], maskables: [sweeper.h.head, child.h.head, porter.h.head],
    update(t, dt, P, camPos) {
      W.update(t, dt, P, camPos, false); npcs.forEach(n => n.update(t, dt));
      cat.children[0].position.y = .22 + Math.sin(t * 1.4) * .01; cat.children[3].rotation.z = 1.0 + Math.sin(t * 2.2) * .35;
      hb.rotation.y = Math.sin(t * .4) * .5; hb.position.y = 10.6 + Math.sin(t * 1.2) * .03;
    },
    cam: { dist: 10.5, height: 5.4, look: [2.6, 3.5] }
  };
  const house = {
    id: 'house', group: W.room.G, title: ['Rumah Tok Penghulu', "Tok Penghulu's House"],
    preset: { fog: [0x120a05, .004], sky: false, tint: [1, 1, 1], exposure: .95 },
    spawns: { enter: { x: I.x, z: I.z + I.d / 2 - 1.2, yaw: Math.PI } },
    blocked: W.interiorBlocked, groundY: () => 0,
    triggers: [{ id: 'exit', test: P => P.z > I.z + I.d / 2 - .45 && Math.abs(P.x - I.x) < 1.1, to: 'kampung', spawn: 'house' }],
    interactables: [
      { id: 'elder', x: I.x + 2.8, z: I.z - 2.2, r: 2.6, prompt: 'Bercakap (Talk)' },
      { id: 'chest', x: I.x - 4, z: I.z - 3, r: 2.4, prompt: 'Periksa (Inspect)' },
      { id: 'pantun', x: I.x - .4, z: I.z - 3.95, r: 1.25, prompt: 'Baca (Read)' }
    ],
    mat: { x0: I.x - 2.2, x1: I.x + 2.2, z0: I.z - 1.5, z1: I.z + 1.7 },
    npcs: [], maskables: [W.room.elder.children[2], bundle], elder: W.room.elder,
    update(t, dt, P, camPos) { W.update(t, dt, P, camPos, true); },
    cam: { dist: 9.4, height: 5.4, look: [.6, 1.4], clampX: 3, zmax: I.z + I.d / 2 + 4.2, ymax: 5.6, hideFront: W.room.front, hideRoof: W.room.roof, cx: I.x, frontZ: I.z + I.d / 2 }
  };
  return { areas: [yard, house], shared, W };
}
