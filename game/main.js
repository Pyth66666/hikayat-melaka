import * as THREE from './lib/three.module.js';
import { createAscii } from './ascii.js';
import { buildWorld } from './world.js';
import { createHero } from './hero.js';

const canvas = document.getElementById('gl');
const A = createAscii(canvas, { w: 6, h: 10 });
const scene = new THREE.Scene();
const cam = new THREE.PerspectiveCamera(48, A.aspect(), .1, 500);
addEventListener('resize', () => { cam.aspect = A.aspect(); cam.updateProjectionMatrix() });
const W = buildWorld(scene);
const hero = createHero(); scene.add(hero.root);
A.mask(hero.root); hero.fx.forEach(o => A.glow(o)); W.maskables.forEach(o => A.glow(o));   // hero body is masked but does NOT bloom; halo, fx, flames, fireflies do   // hero, halo, attack fx, fireflies and flames skip the ASCII filter
const $ = id => document.getElementById(id), hud = $('hud'), dlg = $('dlg'), fadeEl = $('fade');

// ---- state ----
const P = new THREE.Vector3(0, 0, 9), face = new THREE.Vector2(0, -1), vel = new THREE.Vector2();
let inside = false, t = 0, cutCount = 0, toast = '', toastT = 0, yaw = 0, fade = 0, fadeDir = 0, pending = null, dlgI = -1, camYaw = 0;
const LINES = ["Tok Penghulu:\nAssalamualaikum, anak muda.\n(Peace be upon you, young one.)",
  "Rumah ini sudah berusia seratus tahun.\n(This house is a hundred years old.)",
  "Tiang tinggi jauh dari banjir, atap menahan hujan.\nDibina tanpa sebatang paku!\n(High stilts against floods, thatch against rain. Built without a single nail!)",
  "Bawalah semangat pendekar. Jaga kampung kita.\n(Carry a warrior's spirit. Guard our village.)"];

// ---- input ----
const keys = {}, pressed = {};
addEventListener('keydown', e => { const k = e.key.toLowerCase(); if (!keys[k]) pressed[k] = 1; keys[k] = 1; if ([' ', 'arrowup', 'arrowdown'].includes(k)) e.preventDefault() });
addEventListener('keyup', e => keys[e.key.toLowerCase()] = 0);
let joy = null;
canvas.addEventListener('pointerdown', e => joy = { x: e.clientX, y: e.clientY, dx: 0, dy: 0 });
canvas.addEventListener('pointermove', e => { if (joy) { joy.dx = e.clientX - joy.x; joy.dy = e.clientY - joy.y } });
addEventListener('pointerup', () => joy = null);

function go(inn) { pending = inn; fadeDir = 1 }
function say(s) { toast = s; toastT = 3.2 }

function update(dt) {
  t += dt;
  // fade transition
  if (fadeDir) { fade += fadeDir * dt * 3.2;
    if (fade >= 1 && pending !== null) { inside = pending; pending = null; dlgI = -1; dlg.style.display = 'none';
      vel.set(0, 0); snapCam = true;
      // yaw 0 faces +z (toward the viewer / door); yaw PI faces -z, i.e. INTO the room
      if (inside) { P.set(W.INTERIOR.x, 0, W.INTERIOR.z + W.INTERIOR.d / 2 - 1.2); yaw = Math.PI; face.set(0, -1) }
      else { P.set(0, 0, -8.2); yaw = 0; face.set(0, 1) }       // outside: on the steps, facing away from the door
      fadeDir = -1 }
    if (fade <= 0) { fade = 0; fadeDir = 0 } }
  toastT -= dt;
  // dialogue
  if (dlgI >= 0) {
    if (pressed.e || pressed[' '] || pressed.enter) { dlgI++; if (dlgI >= LINES.length) { dlgI = -1; dlg.style.display = 'none' } else dlg.innerHTML = LINES[dlgI] + '<small>[E] seterusnya ▼</small>' }
    for (const k in pressed) delete pressed[k]; hero.update(dt, 0, t); return;
  }
  // movement relative to camera heading
  let ix = (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0), iz = (keys.s || keys.arrowdown ? 1 : 0) - (keys.w || keys.arrowup ? 1 : 0);
  if (joy) { const m = Math.hypot(joy.dx, joy.dy); if (m > 10) { ix = joy.dx / Math.max(m, 50); iz = joy.dy / Math.max(m, 50) } }
  const m = Math.hypot(ix, iz); if (m > 1) { ix /= m; iz /= m }
  const run = keys.shift ? 1.7 : 1, top = 3.6 * run;
  const acc = Math.min(1, dt * 12);
  vel.x += (ix * top - vel.x) * acc; vel.y += (iz * top - vel.y) * acc;
  if (fadeDir === 0 || fade < .6) {
    const blk = inside ? W.interiorBlocked : W.blocked;
    const nx = P.x + vel.x * dt, nz = P.z + vel.y * dt;
    if (!blk(nx, P.z)) P.x = nx; else vel.x = 0;
    if (!blk(P.x, nz)) P.z = nz; else vel.y = 0;
  }
  const sp = Math.hypot(vel.x, vel.y);
  if (sp > .3) { face.set(vel.x / sp, vel.y / sp); const ty = Math.atan2(face.x, face.y); let d = ty - yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); yaw += d * Math.min(1, dt * 12) }
  P.y = inside ? 0 : W.groundY(P.x, P.z);
  // door triggers
  if (fadeDir === 0) {
    if (!inside && P.z < -8.6 && P.z > -11.0 && Math.abs(P.x) < 1.0 && P.y > 1.5) go(true);
    if (inside && P.z > W.INTERIOR.z + W.INTERIOR.d / 2 - .45 && Math.abs(P.x - W.INTERIOR.x) < 1.1) go(false);   // only the visible doorway
  }
  // actions
  if ((pressed[' '] || pressed.j) && hero.attack()) {
    if (!inside) { const fx = P.x + face.x * 1.6, fz = P.z + face.y * 1.6; W.cutAt(fx, fz); W.cutAt(P.x + face.x * 2.8, P.z + face.y * 2.8); cutCount++ }
  }
  if (pressed.e) {
    if (inside) {
      const lx = P.x - W.INTERIOR.x, lz = P.z - W.INTERIOR.z;
      if (Math.hypot(lx - 2.8, lz + 2.2) < 2.6) { dlgI = 0; dlg.style.display = 'block'; dlg.innerHTML = LINES[0] + '<small>[E] seterusnya ▼</small>' }
      else if (Math.hypot(lx + 4, lz + 3) < 2.4) say('Peti kayu berisi kain songket lama. (A chest of old songket cloth.)');
    } else if (Math.abs(P.x - 3.3) < 2.2 && Math.abs(P.z + 6.8) < 2.2) say('Tempayan air hujan. (A rain-water jar.)');
    else if (P.z > -7.6 && P.z < -4 && Math.abs(P.x) < 3) say('Walk up the steps (naik tangga) to enter the house.');
  }
  for (const k in pressed) delete pressed[k];
  hero.root.position.copy(P); hero.root.rotation.y = yaw;
  hero.update(dt, sp / 3.6, t);
}

let snapCam = true;
function camera(dt) {
  const k = Math.min(1, dt * 4);
  const I = W.INTERIOR, ax = inside ? I.x : 0;          // anchor: the .9 follow factor is relative to the scene we are in
  const fx = ax + (P.x - ax) * .9;
  const dist = inside ? 9.4 : 10.5, height = inside ? 5.4 : 5.4;
  const target = new THREE.Vector3(fx, P.y + (inside ? .6 : 2.6), P.z - (inside ? 1.4 : 3.5));
  const want = new THREE.Vector3(fx, P.y + height, P.z + dist);
  if (inside) {   // camera may sit just outside the (hidden) front wall; never above the ceiling or beside the side walls
    want.x = THREE.MathUtils.clamp(want.x, I.x - 3, I.x + 3);
    want.z = Math.min(want.z, I.z + I.d / 2 + 4.2);
    want.y = Math.min(want.y, 5.6);
  }
  if (snapCam) { cam.position.copy(want); snapCam = false } else cam.position.lerp(want, k);
  cam.lookAt(target);
  const fv = !inside || cam.position.z < I.z + I.d / 2 - .4;   // front wall + lintel vanish when the camera is behind them
  W.room.front.forEach(o => o.visible = fv);
  W.room.roof.forEach(o => o.visible = !inside);   // raised camera looks down into the room, so the ceiling is hidden
}
cam.position.set(0, 6, 18);

let last = performance.now(), fpsAcc = 0, fpsN = 0, fps = 60;
function loop(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  update(dt); camera(dt);
  W.update(t, dt, P, cam.position, inside);
  A.params.uExposure.value += ((inside ? .95 : 1.35) - A.params.uExposure.value) * .1;
  A.render(scene, cam, t, fade);
  fpsAcc += dt; fpsN++; if (fpsAcc > .5) { fps = Math.round(fpsN / fpsAcc); fpsAcc = fpsN = 0 }
  hud.textContent = (inside ? 'RUMAH · Serambi Dalam' : 'KAMPUNG · Halaman Rumah') + '\nrumput dipotong ' + cutCount + '   ' + fps + ' fps' + (toastT > 0 ? '\n\n' + toast : '');
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
window.__game = { P, scene, cam, A, W, hero, keys, pressed, get inside() { return inside }, get yaw() { return yaw },
  step(n) { for (let i = 0; i < n; i++) { update(1 / 60); camera(1 / 60); W.update(t, 1 / 60, P, cam.position, inside) } },
  tp(x, z, ins) { inside = !!ins; P.set(x, 0, z); vel.set(0, 0); snapCam = true } };
