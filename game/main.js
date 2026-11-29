import * as THREE from './lib/three.module.js';
import { createAscii } from './ascii.js';
import { createHero } from './hero.js';
import { buildKampung } from './areas/kampung.js';
import { buildPort } from './areas/port.js';
import { buildHill } from './areas/hill.js';
import { buildIstana } from './areas/istana.js';
import { S, load, save, hasSave, resetState } from './state.js';
import { PHASES, UI as UITXT } from './data/dialogue.js';
import { MOBILE } from './env.js';
import { createGuide } from './guide.js';
import { createUI } from './ui.js';
import { createQuest } from './quest.js';
import { createAudio } from './audio.js';

const canvas = document.getElementById('gl');
const A = createAscii(canvas, MOBILE ? { w: 7, h: 12 } : { w: 6, h: 10 });
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x030816, .017);
const cam = new THREE.PerspectiveCamera(48, A.aspect(), .1, 500);
let portraitK = 1;
function fitCamera() { const a = A.aspect(); cam.aspect = a; portraitK = a < 1 ? Math.min(1.9, 1 + (1 - a) * 1.35) : 1; cam.fov = a < 1 ? Math.min(72, 48 + (1 - a) * 34) : 48; cam.updateProjectionMatrix(); }
addEventListener('resize', fitCamera); fitCamera();

// ---------------- world: one module per area; only the active one is visible and updated ----------------
const K = buildKampung(scene);
const skyMesh = K.W.skyMesh;
const hero = createHero(); scene.add(hero.root);
const areas = {};
for (const a of K.areas) areas[a.id] = a;
areas.port = buildPort(scene); areas.hill = buildHill(scene);
const IS = buildIstana(scene); for (const a of IS.areas) areas[a.id] = a;
const visited = new Set();
Object.values(areas).forEach(a => { a.group.visible = false; });

// ASCII mask: hero, NPC heads and quest items stay readable; halo / fx / flames / fireflies also bloom
A.mask(hero.root); hero.fx.forEach(o => A.glow(o));
Object.values(areas).forEach(a => { (a.maskables || []).forEach(o => A.mask(o)); (a.glowables || []).forEach(o => A.glow(o)); });
K.W.maskables.forEach(o => A.glow(o));

// ---------------- state ----------------
const P = new THREE.Vector3(0, 0, 9), face = new THREE.Vector2(0, -1), vel = new THREE.Vector2();
let cur = null, t = 0, yaw = 0, fade = 0, fadeDir = 0, pending = null, snapCam = true, mode = 'title', titleT = 0, lastStep = -1, lastPhase = '', lastPhase0 = false, stepT = 0, lastBlock = -9, glide = null;
const keys = {}, pressed = {};
let pendingAttack = -1;
const audio = createAudio();
const sfx = n => audio.sfx(n);

const ui = createUI({
  objective: () => quest.objective(), mobile: MOBILE,
  press: k => { pressed[k] = 1; audio.init(); },
  attack: kind => { pendingAttack = kind; audio.init(); },
  touch: () => document.body.classList.contains('touch')
});
const quest = createQuest({ ui, hero, A, areas, P, face, keys, sfx, joy: () => ui.joy, time: () => t, restart: () => restart(), touch: () => document.body.classList.contains('touch') });

const guide = createGuide({ scene, cam, areas, quest, ui, A, P, cur: () => cur, touch: () => document.body.classList.contains('touch'),
  playing: () => mode === 'play' && !ui.kitabOpen() && !ui.endingOpen() && !ui.D.active && !(cur && cur.camOverride && cur.camOverride()) && !fade,
  active: () => mode === 'play' && !ui.kitabOpen() && !ui.endingOpen() && !ui.D.active && !fade && !fadeDir });
// ---------------- input ----------------
addEventListener('keydown', e => {
  const k = e.key.toLowerCase(); audio.init();
  if (!keys[k]) pressed[k] = 1; keys[k] = 1;
  if ([' ', 'arrowup', 'arrowdown', 'tab'].includes(k)) e.preventDefault();
});
addEventListener('keyup', e => { keys[e.key.toLowerCase()] = 0; });
canvas.addEventListener('pointerdown', e => { audio.init(); if (mode === 'title') pressed.e = 1; });
// resume audio inside the first user gesture (iOS needs this)
['pointerdown', 'touchstart', 'keydown'].forEach(ev => addEventListener(ev, () => audio.init(), { passive: true }));
addEventListener('blur', () => { for (const k in keys) keys[k] = 0; });

// ---------------- area switching (fade, snap camera, area title card on first visit) ----------------
function applyPreset(a) {
  const p = a.preset; scene.fog.color.setHex(p.fog[0]); scene.fog.density = p.fog[1];
  skyMesh.visible = !!p.sky; skyMesh.material.uniforms.uTint.value.set(...p.tint); A.params.uExposureTarget = p.exposure;
}
function enter(id, spawnName) {
  if (cur) cur.group.visible = false;
  cur = areas[id]; cur.group.visible = true; applyPreset(cur);
  const sp = cur.spawns && (cur.spawns[spawnName] || Object.values(cur.spawns)[0]);
  if (sp) { P.set(sp.x, cur.groundY ? cur.groundY(sp.x, sp.z) : 0, sp.z); yaw = sp.yaw ?? 0; face.set(Math.sin(yaw), Math.cos(yaw)); }
  vel.set(0, 0); snapCam = true; S.area = id; save(); A.rescan();
  if (!visited.has(id)) {
    visited.add(id);
    if (cur.title) ui.showCard(cur.title[0], cur.title[1], () => ui.setObjective(PHASES[quest.phase()], 4.0));
    else ui.setObjective(PHASES[quest.phase()], 4.0);
  } else {
    ui.setObjective(PHASES[quest.phase()], 3.5);
  }
  audio.setBed(id); quest.onEnter(id);
}
function goArea(id, spawn) { pending = { id, spawn }; fadeDir = 1; }

// ---------------- title / save / restart ----------------
function startGame(cont) {
  mode = 'play'; ui.hideTitle();
  if (cont && load()) { /* restored */ } else { cont = false; resetState(); }
  quest.restore();
  const fromTitle = cam.position.clone();
  if (cont && areas[S.area]) enter(S.area, null); else enter('kampung', 'start');
  if (!cont || !areas[S.area]) { glide = { from: fromTitle, t: 0 }; }
  lastPhase = quest.phase(); lastStep = S.step; audio.init(); audio.sfx('ui');
  // First frame has no toast and no objective: the area card queues the objective when it fades out
}
function restart() { resetState(); location.reload(); }
function toTitle() {
  mode = 'title'; titleT = 0; cur = areas.kampung; cur.group.visible = true; applyPreset(cur); skyMesh.visible = true;
  ui.setObjective(null);
  ui.showTitle(hasSave(), { start: () => startGame(hasSave()), restart: () => startGame(false) });
}

// ---------------- update ----------------
const nearest = () => {
  let best = null, bd = 1e9;
  for (const it of cur.interactables || []) {
    if (it.live === false) continue;
    const ix = it.pos ? it.pos.x : it.get ? it.get().x : it.x, iz = it.pos ? it.pos.z : it.get ? it.get().z : it.z, d = Math.hypot(P.x - ix, P.z - iz);
    const score = d + (it.amb ? 100 : 0);   // quest characters and objects always win over wandering ambient NPCs
    if (d < it.r && score < bd) { bd = score; best = it; }
  }
  return best;
};
const ctxLabel = it => {
  const p = it.prompt || '';
  if (/Masuk|Enter/.test(p)) return UITXT.ctx.enter;
  if (/Ambil|Petik|Take|Pick|Tanggal|Sentuh|Touch/.test(p)) return UITXT.ctx.take;
  if (/Periksa|Baca|Lihat|Inspect|Read|Look|Belai|Pet/.test(p)) return UITXT.ctx.inspect;
  return UITXT.ctx.talk;
};
function clearPressed() { for (const k in pressed) delete pressed[k]; }
function cutGrass() { const w = K.W; w.cutAt(P.x + face.x * 1.6, P.z + face.y * 1.6); w.cutAt(P.x + face.x * 2.8, P.z + face.y * 2.8); }

function update(dt) {
  t += dt; ui.tick(dt);
  if (mode === 'title') { titleT += dt; if (pressed.e || pressed.enter || pressed[' ']) { audio.init(); clearPressed(); startGame(hasSave()); } clearPressed(); return; }
  if (!ui.endingOpen()) S.elapsed += dt;
  if (fadeDir) {
    fade += fadeDir * dt * 3.2; ui.fade(Math.min(1, fade));
    if (fade >= 1 && pending) { const p = pending; pending = null; enter(p.id, p.spawn); fadeDir = -1; }
    if (fade <= 0) { fade = 0; fadeDir = 0; ui.fade(0); }
  }
  const ph = quest.phase();
  if (ph !== lastPhase) { lastPhase = ph; ui.setObjective(PHASES[ph], 4.0); if (mode === 'play' && lastPhase0) sfx('get'); lastPhase0 = true; }
  const inCombat = (ph === 'practice') || (ph === 'thief') || (cur && cur.id === 'port' && areas.port.thief.active);
  document.body.classList.toggle('combat', inCombat);
  if (ui.endingOpen()) { clearPressed(); hero.update(dt, 0, t); cur.update(t, dt, P, cam.position); return; }
  // Objective on demand (Q or Tab)
  if (pressed.q || (pressed.tab && !keys.shift)) { ui.pingObjective(); audio.sfx('ui'); }
  // Kitab (J / Esc)
  if (pressed.j || pressed.escape) { if (ui.kitabOpen() || (pressed.j && !ui.D.active)) { ui.toggleKitab(); audio.sfx('ui'); } }
  if (ui.kitabOpen()) { pendingAttack = -1; if (pressed.arrowright) ui.kitabKey('arrowright'); if (pressed.arrowleft) ui.kitabKey('arrowleft'); clearPressed(); hero.update(dt, 0, t); cur.update(t, dt, P, cam.position); return; }
  // dialogue
  if (ui.D.active) {
    const L = ui.D.lines[ui.D.i];
    if (L && L.choices) {
      for (let k = 0; k < L.choices.length; k++) if (pressed[String(k + 1)]) ui.choose(k);
      if (pressed.arrowdown || pressed.s) ui.setChoice((ui.D.choice + 1) % L.choices.length);
      if (pressed.arrowup || pressed.w) ui.setChoice((ui.D.choice + L.choices.length - 1) % L.choices.length);
      if (pressed.e || pressed.enter) ui.choose(ui.D.choice);
    } else {
      if (pressed.e || pressed[' '] || pressed.enter) { ui.advance(); audio.sfx('ui'); }
      if (pressed.escape || pressed.backspace) ui.skip();
    }
    pendingAttack = -1; clearPressed(); hero.update(dt, 0, t); cur.update(t, dt, P, cam.position); return;
  }
  // movement
  let ix = (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0), iz = (keys.s || keys.arrowdown ? 1 : 0) - (keys.w || keys.arrowup ? 1 : 0);
  const J = ui.joy; let joyRun = false;
  if (J.mag > 0) { ix = J.x * J.mag; iz = J.y * J.mag; joyRun = J.run; }
  const m = Math.hypot(ix, iz); if (m > 1) { ix /= m; iz /= m; }
  const inHall = cur.id === 'balairung', kneeling = hero.kneeling;
  const run = (keys.shift || joyRun) && !inHall ? 1.7 : 1, top = 3.6 * run * (inHall ? .55 : 1) * (kneeling ? 0 : 1);
  const acc = Math.min(1, dt * 12);
  vel.x += (ix * top - vel.x) * acc; vel.y += (iz * top - vel.y) * acc;
  if (fadeDir === 0 || fade < .6) {
    const nx = P.x + vel.x * dt, nz = P.z + vel.y * dt;
    if (!cur.blocked(nx, P.z)) P.x = nx; else vel.x = 0;
    if (!cur.blocked(P.x, nz)) P.z = nz; else vel.y = 0;
  }
  const sp = Math.hypot(vel.x, vel.y);
  if (sp > .3) { face.set(vel.x / sp, vel.y / sp); const ty = Math.atan2(face.x, face.y); let d = ty - yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); yaw += d * Math.min(1, dt * 12); }
  P.y = cur.groundY ? cur.groundY(P.x, P.z) : 0;
  if (sp > 1.2) { stepT -= dt * sp; if (stepT < 0) { stepT = 1.1; sfx('step'); } }
  // exits: gated gently with an explanation, never punishing
  if (fadeDir === 0 && !pending) {
    for (const tr of cur.triggers || []) if (tr.test(P)) {
      const blockMsg = quest.gate(cur.id, tr);
      if (blockMsg) {
        if (t - lastBlock > 2.5) { lastBlock = t; quest.onGate(blockMsg); }
        P.x -= Math.sign(vel.x) * .5; P.z -= Math.sign(vel.y) * .5; vel.set(0, 0);
      } else goArea(tr.to, tr.spawn || (tr.to === 'balairung' ? 'gate' : undefined));
      break;
    }
  }
  // interact + silat
  const near = nearest();
  ui.setPrompt(near && !hero.attacking ? '[E] ' + near.prompt : '');
  if (pressed[' '] || pendingAttack >= 0) {
    const onMat = cur.mat && P.x > cur.mat.x0 && P.x < cur.mat.x1 && P.z > cur.mat.z0 && P.z < cur.mat.z1;
    const kind = pendingAttack >= 0 ? pendingAttack : undefined; pendingAttack = -1;
    if (quest.onAttack(cur.id, onMat, kind) && cur.id === 'kampung') cutGrass();
  }
  // context button label for touch
  ui.setContext(near ? ctxLabel(near) : null);
  if (pressed.e && near) quest.interact(cur.id, near);
  clearPressed();
  hero.root.position.copy(P); hero.root.rotation.y = yaw;
  hero.update(dt, sp / 3.6, t);
  cur.update(t, dt, P, cam.position);
  quest.update(dt, cur.id, ui.busy());
  guide.update(dt, t);
  if (hero.kneeling && !ui.D.active && cur.id !== 'balairung') hero.kneeling = false;
}

// ---------------- camera ----------------
const lookV = new THREE.Vector3(), wantV = new THREE.Vector3();
function camera(dt) {
  if (mode === 'title') {   // slow drift over the night kampung
    const a = titleT * .06; cam.position.set(Math.sin(a) * 11, 6.5 + Math.sin(a * 1.7) * .8, 8 + Math.cos(a) * 4); cam.lookAt(Math.sin(a) * 2, 3.6, -9); return;
  }
  const c = cur.cam, ov = cur.camOverride && cur.camOverride();
  if (ov) { cam.position.lerp(ov.pos, Math.min(1, dt * 2.5)); cam.lookAt(ov.look); return; }
  const k = Math.min(1, dt * 4), ax = c.cx || 0, fx = ax + (P.x - ax) * .9, indoors = cur.id === 'house' || cur.id === 'balairung';
  lookV.set(fx, P.y + (cur.id === 'house' ? .6 : cur.id === 'balairung' ? 1.2 : 2.6), P.z - (indoors ? 1.4 : 3.5));
  wantV.set(fx, P.y + c.height * (1 + (portraitK - 1) * .6), P.z + c.dist * portraitK);
  if (c.clampX !== undefined) wantV.x = THREE.MathUtils.clamp(wantV.x, ax - c.clampX, ax + c.clampX);
  if (c.zmax !== undefined) wantV.z = Math.min(wantV.z, c.zmax);
  if (c.ymax !== undefined) wantV.y = Math.min(wantV.y, c.ymax);
  if (snapCam) { cam.position.copy(wantV); snapCam = false; if (glide) { cam.position.copy(glide.from); } } else cam.position.lerp(wantV, glide ? Math.min(1, dt * 1.6) : k);
  if (glide) { glide.t += dt; if (glide.t > 2.6) glide = null; }
  cam.lookAt(lookV);
  if (c.hideFront) { const fv = cam.position.z < c.frontZ - .4; c.hideFront.forEach(o => { o.visible = fv; }); }
  if (c.hideRoof) c.hideRoof.forEach(o => { o.visible = false; });
}

// ---------------- loop ----------------
let last = performance.now(), fpsAcc = 0, fpsN = 0, fps = 60;
const fpsEl = document.createElement('div'); fpsEl.id = 'fpsc'; fpsEl.style.cssText = 'position:fixed;left:6px;bottom:4px;font:11px monospace;color:#8a8;z-index:9;pointer-events:none'; document.body.appendChild(fpsEl);
function loop(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (!window.__paused) { update(dt); camera(dt); }
  if (mode === 'play') guide.overlay(); else guide.hideAll();
  const ex = A.params.uExposureTarget ?? 1.3; A.params.uExposure.value += (ex - A.params.uExposure.value) * .08;
  A.render(scene, cam, t, fade);
  fpsAcc += dt; fpsN++; if (fpsAcc > .5) { fps = Math.round(fpsN / fpsAcc); fpsAcc = fpsN = 0; fpsEl.textContent = fps + ' fps'; }
  requestAnimationFrame(loop);
}

// ---------------- boot ----------------
const oldFade = document.getElementById('fade'); if (oldFade) oldFade.style.display = 'none';
toTitle();
requestAnimationFrame(loop);
window.__game = {
  P, scene, cam, A, areas, hero, keys, pressed, S, ui, quest, audio,
  get area() { return cur && cur.id; }, get mode() { return mode; }, get yaw() { return yaw; }, get fps() { return fps; },
  step(n) { for (let i = 0; i < n; i++) { update(1 / 60); camera(1 / 60); } if (mode === 'play') guide.overlay(); },
  guide,
  start(cont) { startGame(!!cont); }, goto(id, spawn) { enter(id, spawn); },
  tp(x, z) { P.set(x, cur.groundY ? cur.groundY(x, z) : 0, z); vel.set(0, 0); snapCam = true; },
  press(k) { pressed[k] = 1; }, hold(k, v) { keys[k] = v ? 1 : 0; }
};
