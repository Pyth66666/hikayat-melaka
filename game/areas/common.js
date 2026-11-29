import * as THREE from '../lib/three.module.js';
import { canvasTex, rnd } from '../world.js';

// ---- shared geometry/material caches (reuse, never rebuild per NPC) ----
const G = {
  head: new THREE.SphereGeometry(.2, 12, 10), torso: new THREE.CylinderGeometry(.3, .27, .78, 9), skirt: new THREE.CylinderGeometry(.3, .38, .5, 9),
  leg: new THREE.CylinderGeometry(.11, .1, .9, 6), arm: new THREE.CylinderGeometry(.08, .07, .7, 6), hat: new THREE.CylinderGeometry(.22, .24, .16, 10),
  cone: new THREE.ConeGeometry(.17, .32, 4), conical: new THREE.ConeGeometry(.5, .28, 12)
};
const M = new Map();
export const mat = (color, extra = {}) => { const k = color + JSON.stringify(extra); if (!M.has(k)) M.set(k, new THREE.MeshStandardMaterial({ color, roughness: .8, ...extra })); return M.get(k); };
const basic = c => { const k = 'b' + c; if (!M.has(k)) M.set(k, new THREE.MeshBasicMaterial({ color: c })); return M.get(k); };

// A small humanoid. kind: 'melayu' (tanjak + baju), 'cina' (round cap), 'gujarat' (turban), 'arab' (turban + robe), 'rakyat', 'child', 'guard', 'noble'
export function humanoid(o = {}) {
  const sc = o.scale || 1, root = new THREE.Group(), body = new THREE.Group(); root.add(body); root.scale.setScalar(sc);
  const skin = mat(o.skin || 0xc9946f), shirt = mat(o.shirt || 0x9a7a3a), pants = mat(o.pants || 0x2a2433);
  const add = (geo, m, x, y, z, p = body) => { const e = new THREE.Mesh(geo, m); e.position.set(x, y, z); p.add(e); return e; };
  const mkLeg = x => { const p = new THREE.Group(); p.position.set(x, .95, 0); body.add(p); add(G.leg, pants, 0, -.47, 0, p); return p; };
  const legL = mkLeg(-.15), legR = mkLeg(.15);
  add(G.torso, shirt, 0, 1.36, 0);
  if (o.robe) add(G.skirt, mat(o.robe), 0, .95, 0); else if (o.samping) add(G.skirt, mat(o.samping, { metalness: .15, roughness: .55 }), 0, 1.0, 0);
  const mkArm = x => { const p = new THREE.Group(); p.position.set(x, 1.66, 0); body.add(p); add(G.arm, shirt, 0, -.33, 0, p); return p; };
  const armL = mkArm(-.38), armR = mkArm(.38);
  const head = add(G.head, skin, 0, 1.9, 0);
  const k = o.kind || 'rakyat', hc = mat(o.hat || 0x222222);
  if (k === 'melayu' || k === 'guard' || k === 'noble') { add(G.hat, mat(o.hat || 0x7a1424, { metalness: .1 }), 0, 2.06, 0); const pk = add(G.cone, mat(o.hat || 0x7a1424), -.04, 2.24, 0); pk.rotation.z = .25; }
  else if (k === 'cina') { const c = add(G.conical, mat(0xb09a5a), 0, 2.1, 0); c.scale.set(1, .9, 1); }
  else if (k === 'gujarat' || k === 'arab') { const t = add(G.hat, mat(o.hat || 0xf2ecdd), 0, 2.07, 0); t.scale.set(1.15, 1.5, 1.15); }
  else if (k === 'rakyat') add(G.hat, hc, 0, 2.04, 0).scale.set(.95, .7, .95);
  if (k === 'child') root.scale.setScalar(sc * .7);
  if (o.spear) { const s = add(new THREE.CylinderGeometry(.025, .025, 2.6, 5), mat(0x6a4a2c), .5, 1.3, .1); add(new THREE.ConeGeometry(.06, .3, 5), mat(0xdfe6f2, { metalness: .8 }), .5, 2.7, .1); armR.rotation.x = -.3; }
  if (o.beard) { const b = add(new THREE.ConeGeometry(.12, .3, 6), mat(0xe8e8e8), 0, 1.7, .13); b.rotation.x = Math.PI; }
  let walk = Math.random() * 6, sp = 0;
  return {
    root, head, body,
    update(speed, t) {
      sp += (Math.min(1, speed) - sp) * .2; walk += .05 + speed * .18;
      const s = Math.sin(walk) * sp;
      legL.rotation.x = s * .8; legR.rotation.x = -s * .8; if (!o.spear) { armL.rotation.x = -s * .6; armR.rotation.x = s * .6; }
      body.position.y = Math.abs(Math.cos(walk)) * .05 * sp + (o.sit ? 0 : Math.sin(t * 1.7 + walk) * .008);
    },
    kneel(v) { body.position.y = v ? -.55 : 0; legL.rotation.x = legR.rotation.x = v ? -1.3 : 0; },
    legL, legR, armL, armR
  };
}

// An NPC that paces between waypoints (ping-pong) or stands still. Returns {h, update, pos}
export function pacer(h, pts, speed = 1.1, y = 0) {
  let i = 0, wait = 0; const pos = new THREE.Vector3(pts[0][0], y, pts[0][1]); let yaw = 0;
  h.root.position.copy(pos);
  return { h, pos, update(t, dt) {
    if (pts.length < 2) { h.update(0, t); return; }
    if (wait > 0) { wait -= dt; h.update(0, t); return; }
    const tx = pts[i][0], tz = pts[i][1], dx = tx - pos.x, dz = tz - pos.z, d = Math.hypot(dx, dz);
    if (d < .12) { i = (i + 1) % pts.length; wait = 1 + Math.random() * 2.5; return; }
    pos.x += dx / d * speed * dt; pos.z += dz / d * speed * dt;
    const ty = Math.atan2(dx, dz); let e = ty - yaw; e = Math.atan2(Math.sin(e), Math.cos(e)); yaw += e * Math.min(1, dt * 8);
    h.root.position.copy(pos); h.root.rotation.y = yaw; h.update(speed / 1.2, t);
  } };
}

// lanterns: one InstancedMesh for all flames + cheap emissive cages; a few real point lights
export function lanterns(parent, pts, { color = 0xffa84a, lights = 3, intensity = 16, dist = 10 } = {}) {
  const geo = new THREE.SphereGeometry(.09, 8, 6), m = basic(color), inst = new THREE.InstancedMesh(geo, m, pts.length), d = new THREE.Object3D();
  pts.forEach((p, i) => { d.position.set(p[0], p[1], p[2]); d.scale.set(1, 1.35, 1); d.updateMatrix(); inst.setMatrixAt(i, d.matrix); });
  inst.frustumCulled = false; parent.add(inst);
  const Ls = [], step = Math.max(1, Math.floor(pts.length / lights));
  for (let i = 0; i < pts.length && Ls.length < lights; i += step) { const L = new THREE.PointLight(color, intensity, dist, 1.5); L.position.set(pts[i][0], pts[i][1] - .1, pts[i][2]); parent.add(L); Ls.push(L); }
  return { inst, Ls, flicker(t) { Ls.forEach((L, i) => L.userData.b = L.userData.b || L.intensity, 0); Ls.forEach((L, i) => L.intensity = (L.userData.b || intensity) * (1 + Math.sin(t * 7 + i * 2.3) * .06)); } };
}

// river water: dark plane with lantern streaks + ripples, no reflections pass needed
export function water(w, d, streaks = [], tint = [.04, .1, .2]) {
  const u = { uTime: { value: 0 }, uTint: { value: new THREE.Vector3(...tint) }, uS: { value: streaks.slice(0, 12).concat(Array(12).fill([0, 0, 0, 0])).slice(0, 12).map(s => new THREE.Vector4(...s)) } };
  const m = new THREE.ShaderMaterial({ uniforms: u, transparent: false,
    vertexShader: `varying vec3 vP; void main(){ vP=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
    fragmentShader: `varying vec3 vP; uniform float uTime; uniform vec3 uTint; uniform vec4 uS[12];
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1)),f.x),f.y);}
      void main(){
        vec2 p=vP.xz; float r=n(p*vec2(1.6,5.)+vec2(uTime*.3,0.))*.6+n(p*vec2(3.,11.)-vec2(uTime*.5,0.))*.4;
        vec3 c=uTint*(.6+r*.8);
        for(int i=0;i<12;i++){ vec4 s=uS[i]; if(s.w<=0.) continue; float dx=abs(p.x-s.x)*(3.5-s.w*.3); float dz=p.y-s.y; float along=exp(-max(dz,0.)*.04)*step(0.,dz); float wob=r*.9; float g=exp(-dx*dx*(2.2+wob*3.))*along*(.25+r*.9); c+=vec3(1.,.62,.22)*g*s.w*.5; }
        float sp=step(.985,h(floor(p*vec2(5.,9.))+floor(uTime*2.)))*r; c+=vec3(.9,.8,.6)*sp*.3;
        gl_FragColor=vec4(c,1.); }` });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); mesh.rotation.x = -Math.PI / 2; return { mesh, u };
}

export function signTex(text, sub = '', w = 256, h = 96) {
  return canvasTex(w, h, (g, W, H) => { g.fillStyle = '#2a1608'; g.fillRect(0, 0, W, H); g.strokeStyle = '#d9a33a'; g.lineWidth = 5; g.strokeRect(5, 5, W - 10, H - 10);
    g.fillStyle = '#f2d27a'; g.textAlign = 'center'; g.font = 'bold 30px Georgia'; g.fillText(text, W / 2, sub ? 44 : 58); if (sub) { g.font = '18px Georgia'; g.fillStyle = '#d9c9a3'; g.fillText(sub, W / 2, 72); } });
}

// a market stall: posts + sloped canopy (cloth stripes) + counter + goods
export function stall(x, z, rot, canopy = 0xa0272f, goods = 0xd9a33a, sign = null) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot;
  const wood = mat(0x5a3a22), cloth = mat(canopy, { side: THREE.DoubleSide, roughness: 1 });
  for (const sx of [-1.4, 1.4]) for (const sz of [-.9, .9]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, 2.5 - (sz > 0 ? .4 : 0), 6), wood); p.position.set(sx, (2.5 - (sz > 0 ? .4 : 0)) / 2, sz); g.add(p); }
  const roof = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.2), cloth); roof.position.set(0, 2.3, 0); roof.rotation.x = -Math.PI / 2 + .22; g.add(roof);
  const ctr = new THREE.Mesh(new THREE.BoxGeometry(2.8, .9, .7), wood); ctr.position.set(0, .45, .55); g.add(ctr);
  for (let i = 0; i < 6; i++) { const it = new THREE.Mesh(i % 2 ? new THREE.SphereGeometry(.16, 8, 6) : new THREE.BoxGeometry(.28, .2, .28), mat(goods, { roughness: .5 })); it.position.set(-1.1 + i * .44, .98, .55); g.add(it); }
  if (sign) { const s = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .56), new THREE.MeshBasicMaterial({ map: signTex(sign[0], sign[1]) })); s.position.set(0, 2.05, 1.0); g.add(s); }
  return g;
}

export function tree(x, z, h = 6, sc = 1, leaf = 0x1c4a2c) {
  const g = new THREE.Group(); g.position.set(x, 0, z);
  const t = new THREE.Mesh(new THREE.CylinderGeometry(.2 * sc, .32 * sc, h, 7), mat(0x4a3724)); t.position.y = h / 2; g.add(t);
  for (let i = 0; i < 4; i++) { const c = new THREE.Mesh(new THREE.IcosahedronGeometry((1.6 + i % 2 * .5) * sc, 0), mat(leaf, { flatShading: true })); c.position.set(Math.sin(i * 1.7) * 1.1 * sc, h + (i % 2) * .6 - .3, Math.cos(i * 1.7) * 1.1 * sc); g.add(c); }
  return g;
}

export const groundTexture = (base, speck, rep = 8) => canvasTex(512, 512, (g, w, h) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 4500; i++) { g.fillStyle = speck[i % speck.length]; g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 1 + rnd() * 3); }
}, [rep, rep]);

export function ground(w, d, tex, y = 0) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: tex, roughness: 1 })); m.rotation.x = -Math.PI / 2; m.position.y = y; return m; }
