import * as THREE from './lib/three.module.js';
import { MOBILE } from './env.js';

export const rnd = (() => { let s = 1337; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
export function canvasTex(w, h, draw, rep) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4;
  if (rep) t.repeat.set(rep[0], rep[1]);
  return t;
}
// ---------- textures (drawn in code) ----------
export function woodCarved() { // carved ukiran band over planks
  return canvasTex(512, 256, (g, w, h) => {
    g.fillStyle = '#5a3a22'; g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 32) { g.fillStyle = x % 64 ? '#4e3019' : '#63412a'; g.fillRect(x, 0, 30, h); g.fillStyle = '#2a170a'; g.fillRect(x + 30, 0, 2, h); }
    for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(20,10,4,${rnd() * .25})`; g.fillRect(rnd() * w, rnd() * h, 1, 6 + rnd() * 24); }
    g.fillStyle = '#2b180b'; g.fillRect(0, 22, w, 70);       // carved band
    g.strokeStyle = '#d9a35a'; g.lineWidth = 3;
    for (let x = 0; x < w; x += 64) {                           // vine scrolls + flowers
      g.beginPath(); g.moveTo(x, 57); g.bezierCurveTo(x + 16, 24, x + 48, 24, x + 64, 57); g.bezierCurveTo(x + 48, 90, x + 16, 90, x, 57); g.stroke();
      g.fillStyle = '#e8b866'; g.beginPath(); g.arc(x + 32, 57, 7, 0, 6.3); g.fill();
      g.strokeStyle = '#b07a38'; g.beginPath(); g.moveTo(x + 32, 30); g.lineTo(x + 32, 84); g.moveTo(x + 8, 57); g.lineTo(x + 56, 57); g.stroke(); g.strokeStyle = '#d9a35a';
    }
    g.fillStyle = '#7a5230'; g.fillRect(0, 92, w, 6); g.fillRect(0, 16, w, 6);
    g.strokeStyle = '#a9743a'; g.lineWidth = 2;             // lower diamond panels
    for (let x = 0; x < w; x += 64) { g.strokeRect(x + 8, 120, 48, 120); g.beginPath(); g.moveTo(x + 32, 135); g.lineTo(x + 48, 180); g.lineTo(x + 32, 225); g.lineTo(x + 16, 180); g.closePath(); g.stroke(); }
  }, [1, 1]);
}
export function thatch() {
  return canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#3a2e1c'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 6) for (let x = 0; x < w; x += 3) {
      const v = 60 + rnd() * 70; g.strokeStyle = `rgb(${v + 20},${v},${v * .55})`; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + 1 + rnd() * 3, y + 9 + rnd() * 6); g.stroke();
    }
    for (let y = 0; y < h; y += 24) { g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, y + 20, w, 4); }   // overlapping rows
  }, [3, 2]);
}
export function planks() {
  return canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#6b4526'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 32) { g.fillStyle = (y / 32) % 2 ? '#74492a' : '#5f3d22'; g.fillRect(0, y, w, 30); g.fillStyle = '#25140a'; g.fillRect(0, y + 30, w, 2); }
    for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(20,10,4,${rnd() * .3})`; g.fillRect(rnd() * w, rnd() * h, 8 + rnd() * 30, 1); }
  }, [3, 3]);
}
export function matTex() { // tikar mengkuang
  return canvasTex(256, 256, (g, w, h) => {
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
      const d = (x + y) % 2, c = ((x >> 1) + (y >> 1)) % 4 === 0;
      g.fillStyle = c ? '#a0272f' : d ? '#c9a45a' : '#b5914a'; g.fillRect(x * 16, y * 16, 15, 15);
    }
    g.strokeStyle = '#2b180b'; g.lineWidth = 8; g.strokeRect(0, 0, w, h);
  }, [1, 1]);
}
function groundTex() {
  return canvasTex(1024, 1024, (g, w, h) => {
    g.fillStyle = '#0c1e1a'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) { const v = rnd(); g.fillStyle = `rgba(${10 + v * 20},${40 + v * 50},${35 + v * 30},.35)`; g.beginPath(); g.arc(rnd() * w, rnd() * h, 2 + rnd() * 9, 0, 6.3); g.fill(); }
    // dirt path: from steps (top-middle) down to bottom
    const px = w * (24 / 48);
    const grd = g.createLinearGradient(px - 60, 0, px + 60, 0);
    g.fillStyle = '#6a5339';
    g.beginPath(); g.moveTo(px - 50, h * .30);
    for (let y = h * .30; y <= h; y += 20) g.lineTo(px - 50 + Math.sin(y * .02) * 9, y);
    for (let y = h; y >= h * .30; y -= 20) g.lineTo(px + 50 + Math.sin(y * .02 + 2) * 9, y);
    g.closePath(); g.fill();
    for (let i = 0; i < 4000; i++) { const x = px + (rnd() - .5) * 110, y = h * .3 + rnd() * h * .7, v = 80 + rnd() * 60; g.fillStyle = `rgba(${v + 30},${v + 10},${v - 20},.5)`; g.fillRect(x, y, 2 + rnd() * 3, 2 + rnd() * 3); }
  });
}

// ---------- sky dome (gradient + clouds + moon) ----------
export function sky() {
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { uTime: { value: 0 }, uMoon: { value: new THREE.Vector3(.35, .42, -.84).normalize() }, uTint: { value: new THREE.Vector3(1, 1, 1) } },
    vertexShader: `varying vec3 vD; void main(){ vD=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `
      varying vec3 vD; uniform float uTime; uniform vec3 uMoon, uTint;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1)),f.x),f.y);}
      float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p*=2.03;a*=.5;}return s;}
      void main(){
        vec3 d=normalize(vD); float y=max(d.y,0.);
        vec3 col=mix(vec3(.05,.09,.22),vec3(.01,.02,.10),pow(y,.5));
        col+=vec3(.08,.12,.2)*pow(1.-y,4.);
        vec2 uv=d.xz/(d.y+.35)*1.3;
        float c=fbm(uv*1.4+vec2(uTime*.02,0.))*smoothstep(0.,.25,y);
        float cl=smoothstep(.45,.85,c);
        float md=max(dot(d,normalize(uMoon)),0.);
        col=mix(col,vec3(.18,.28,.55)+vec3(.4,.5,.7)*pow(md,6.)*.6,cl*.8);
        col+=vec3(.6,.7,1.)*pow(md,60.)*.7+vec3(.35,.45,.8)*pow(md,6.)*.25;
        col+=vec3(1.4,1.4,1.5)*smoothstep(.9985,.9992,md);
        float st=step(.9965,h(floor(d.xz/(d.y+.2)*160.)))*(1.-cl)*smoothstep(.1,.4,y);
        col+=vec3(.9)*st;
        gl_FragColor=vec4(col*.38*uTint,1.);
      }`
  });
  const s = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 16), m); s.frustumCulled = false;
  return s;
}

// ---------- grass: 70k instanced blades, wind + player push + cut/regrow ----------
export function grass(exclude, N = MOBILE ? 24000 : 70000) {
  const bg = new THREE.InstancedBufferGeometry();
  const rows = 4, pos = [], idx = [];
  for (let r = 0; r <= rows; r++) { const t = r / rows; const w = .045 * (1 - t * .85); pos.push(-w, t, 0, w, t, 0); }
  for (let r = 0; r < rows; r++) { const a = r * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  bg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); bg.setIndex(idx);
  const off = new Float32Array(N * 2), rn = new Float32Array(N * 3); let n = 0;
  while (n < N) {
    const x = (rnd() - .5) * 52, z = -20 + rnd() * 38;
    if (exclude(x, z)) continue;
    off[n * 2] = x; off[n * 2 + 1] = z; rn[n * 3] = rnd() * 6.28; rn[n * 3 + 1] = .45 + rnd() * .65; rn[n * 3 + 2] = rnd() * 6.28; n++;
  }
  bg.setAttribute('aOff', new THREE.InstancedBufferAttribute(off, 2));
  bg.setAttribute('aRnd', new THREE.InstancedBufferAttribute(rn, 3));
  bg.instanceCount = N;
  const hits = Array.from({ length: 6 }, () => new THREE.Vector4(0, 0, 999, 0));
  const mat = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: { uTime: { value: 0 }, uPlayer: { value: new THREE.Vector3() }, uHits: { value: hits }, uCam: { value: new THREE.Vector3() } },
    vertexShader: `
      attribute vec2 aOff; attribute vec3 aRnd;
      uniform float uTime; uniform vec3 uPlayer, uCam; uniform vec4 uHits[6];
      varying vec3 vCol; varying float vFog;
      void main(){
        float t=position.y;
        float hgt=aRnd.y*(.55+.45*sin(aOff.x*.37)*cos(aOff.y*.29)+.25);
        for(int i=0;i<6;i++){ vec2 d=aOff-uHits[i].xy; float k=smoothstep(2.2,1.2,length(d)); float g=smoothstep(0.,9.,uHits[i].z); hgt*=mix(1.,mix(.12,1.,g),k); }
        vec2 dir=vec2(cos(aRnd.x),sin(aRnd.x));
        vec3 p=vec3(aOff.x,0.,aOff.y);
        p.xz+=dir*position.x;
        float wind=sin(uTime*1.5+aOff.x*.25+aOff.y*.18)*.55+sin(uTime*2.6+aOff.x*.7+aRnd.z)*.22+sin(uTime*.7+aOff.y*.1)*.3;
        float bend=t*t*(.30+.12*aRnd.y);
        p.x+=wind*bend; p.z+=wind*.45*bend;
        p.y=t*hgt;
        vec2 pd=aOff-uPlayer.xz; float dist=length(pd);
        float push=smoothstep(1.5,0.,dist);
        p.xz+=normalize(pd+.0001)*push*t*t*1.1; p.y-=push*t*.35*hgt;
        vec3 worldP=p;
        float lit=.35+.65*t;
        vec3 base=vec3(.003,.02,.024), tip=vec3(.035,.15,.13);
        vec3 c=mix(base,tip,lit)*(.7+.5*fract(aRnd.z*3.7));
        c+=vec3(.0,.05,.1)*t*(.5+.5*wind);
        float warm=smoothstep(9.,0.,length(aOff-vec2(0.,-9.)));
        c+=vec3(.55,.30,.08)*warm*t*.8;
        vCol=c;
        float dc=length(worldP-uCam); vFog=1.-exp(-dc*dc*.00055);
        gl_Position=projectionMatrix*viewMatrix*vec4(worldP,1.);
      }`,
    fragmentShader: `varying vec3 vCol; varying float vFog; void main(){ gl_FragColor=vec4(mix(vCol,vec3(.008,.016,.04),vFog),1.); }`
  });
  const mesh = new THREE.Mesh(bg, mat); mesh.frustumCulled = false;
  return { mesh, mat, hits, hitI: 0 };
}

// flowers on stems: daisies (white) + bunga raya (red hibiscus)
export function flowers(exclude) {
  const g = new THREE.CircleGeometry(.11, 7); g.rotateX(-1.0);
  const mk = (color, n, size) => {
    const m = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }), n);
    const d = new THREE.Object3D(); let i = 0;
    while (i < n) { const x = (rnd() - .5) * 50, z = -19 + rnd() * 36; if (exclude(x, z)) continue;
      d.position.set(x, .35 + rnd() * .3, z); d.rotation.y = rnd() * 6; d.scale.setScalar(size * (.7 + rnd() * .6)); d.updateMatrix(); m.setMatrixAt(i++, d.matrix); }
    m.frustumCulled = false; return m;
  };
  return [mk(0xf4f0e0, 900, 1), mk(0xe02a46, 140, 1.7), mk(0xffd966, 90, .9)];
}

// ---------- the old Malay house (rumah kampung) ----------
function house() {
  const G = new THREE.Group();
  const wood = new THREE.MeshStandardMaterial({ map: woodCarved(), roughness: .85 });
  const woodD = new THREE.MeshStandardMaterial({ color: 0x3b2514, roughness: .9 });
  const woodL = new THREE.MeshStandardMaterial({ color: 0x7a5232, roughness: .85 });
  const floorM = new THREE.MeshStandardMaterial({ map: planks(), roughness: .8 });
  const atap = new THREE.MeshStandardMaterial({ map: thatch(), roughness: 1, side: THREE.DoubleSide });
  const add = (geo, mat, x, y, z, cast = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; G.add(m); return m; };
  const FY = 1.7;                                   // floor height
  // stilts (tiang) with stone footings
  for (const x of [-3.8, -1.9, 0, 1.9, 3.8]) for (const z of [-16.4, -13.7, -11.2]) {
    add(new THREE.CylinderGeometry(.17, .2, FY + .1, 8), woodD, x, FY / 2, z);
    add(new THREE.CylinderGeometry(.34, .4, .25, 8), new THREE.MeshStandardMaterial({ color: 0x555a60, roughness: 1 }), x, .12, z, false);
  }
  add(new THREE.BoxGeometry(8.6, .22, 6.6), floorM, 0, FY, -13.8);                 // main floor
  add(new THREE.BoxGeometry(9.4, .22, 2.8), floorM, 0, FY, -9.9);                  // serambi (porch)
  // walls with carved panels; front has door gap
  const wallH = 2.5, wy = FY + .1 + wallH / 2;
  const wallMat = (rx, ry) => { const m = wood.clone(); m.map = wood.map.clone(); m.map.needsUpdate = true; m.map.repeat.set(rx, ry); return m; };
  add(new THREE.BoxGeometry(3.3, wallH, .25), wallMat(1.6, 1), -2.55, wy, -11.2);
  add(new THREE.BoxGeometry(3.3, wallH, .25), wallMat(1.6, 1), 2.55, wy, -11.2);
  add(new THREE.BoxGeometry(1.8, .6, .25), wallMat(1, .3), 0, FY + .1 + wallH - .3, -11.2);
  add(new THREE.BoxGeometry(8.4, wallH, .25), wallMat(4, 1), 0, wy, -16.5);
  add(new THREE.BoxGeometry(.25, wallH, 5.3), wallMat(2.6, 1), -4.2, wy, -13.85);
  add(new THREE.BoxGeometry(.25, wallH, 5.3), wallMat(2.6, 1), 4.2, wy, -13.85);
  // door glow + warm windows (lattice)
  const glowM = new THREE.MeshBasicMaterial({ color: 0xffb25a });
  add(new THREE.PlaneGeometry(1.5, 2.2), glowM, 0, FY + 1.3, -11.3, false);
  const latt = canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#ffc56a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#3b2010'; g.lineWidth = 7; for (let i = -h; i < w + h; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + h, h); g.moveTo(i + h, 0); g.lineTo(i, h); g.stroke(); } g.strokeRect(0, 0, w, h); });
  const winM = new THREE.MeshBasicMaterial({ map: latt });
  for (const x of [-2.5, 2.5]) { add(new THREE.PlaneGeometry(1.3, 1.1), winM, x, FY + 1.6, -11.05, false); add(new THREE.BoxGeometry(1.5, .12, .12), woodL, x, FY + 2.22, -11.0); add(new THREE.BoxGeometry(1.5, .12, .12), woodL, x, FY + .98, -11.0); }
  // serambi railing (pagar) with balusters
  const rail = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(z1 - z0, x1 - x0);
    const r = add(new THREE.BoxGeometry(L, .1, .1), woodL, (x0 + x1) / 2, FY + 1.0, (z0 + z1) / 2); r.rotation.y = -a;
    for (let i = 0; i <= L / .28; i++) { const t = i * .28 / L; const b = add(new THREE.CylinderGeometry(.04, .04, .9, 5), woodL, x0 + (x1 - x0) * t, FY + .55, z0 + (z1 - z0) * t, false); } };
  rail(-4.6, -8.5, -1.0, -8.5); rail(1.0, -8.5, 4.6, -8.5); rail(-4.6, -11.2, -4.6, -8.5); rail(4.6, -11.2, 4.6, -8.5);
  for (const [x, z] of [[-4.6, -8.5], [-1, -8.5], [1, -8.5], [4.6, -8.5], [-4.6, -11.2], [4.6, -11.2]]) add(new THREE.CylinderGeometry(.1, .1, 1.1, 6), woodD, x, FY + .6, z);
  // steps (tangga) down to the yard
  for (let i = 0; i < 5; i++) add(new THREE.BoxGeometry(2.2, .2, .55), woodL, 0, FY - .17 - i * .32, -8.2 + i * .5 + 0, true);
  // roof: two steep thatched slabs, ridge, gable fronts, finials (tunjuk langit)
  const slope = Math.atan2(3.4, 5.4), L = Math.hypot(5.4, 3.4);
  for (const s of [-1, 1]) {
    const r = add(new THREE.BoxGeometry(L, .25, 8.6), atap, s * 2.7, FY + 2.7 + 1.75, -13.2); r.rotation.z = -s * slope;
    add(new THREE.BoxGeometry(L + .05, .08, 8.7), woodD, s * 2.7, FY + 2.7 + 1.6, -13.2).rotation.z = -s * slope;
  }
  add(new THREE.BoxGeometry(.4, .28, 8.9), woodD, 0, FY + 2.7 + 3.4, -13.2);
  for (const z of [-17.5, -8.9]) { const f = add(new THREE.ConeGeometry(.08, 1.4, 5), woodD, 0, FY + 2.7 + 3.9, z); f.rotation.x = z < -13 ? .9 : -.9; }
  const gable = new THREE.Shape(); gable.moveTo(-4.4, 0); gable.lineTo(4.4, 0); gable.lineTo(0, 3.35); gable.closePath();
  const gm = new THREE.MeshStandardMaterial({ map: wood.map, roughness: .9, side: THREE.DoubleSide });
  for (const z of [-16.5, -11.2]) { const gp = new THREE.Mesh(new THREE.ShapeGeometry(gable), gm); gp.position.set(0, FY + 2.7, z + (z > -13 ? -.1 : .1)); G.add(gp); }
  // water jar (tempayan) + jar stand near the steps
  const jar = add(new THREE.SphereGeometry(.5, 14, 10), new THREE.MeshStandardMaterial({ color: 0x3c3a2e, roughness: .6, metalness: .1 }), 3.3, .5, -6.8); jar.scale.set(1, 1.05, 1);
  add(new THREE.CylinderGeometry(.3, .38, .22, 10), woodD, 3.3, 1.0, -6.8);
  return G;
}

export function palm(x, z, lean, sc = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(sc);
  const bark = new THREE.MeshStandardMaterial({ color: 0x5a4630, roughness: 1 });
  let px = 0, py = 0; const segs = 9;
  for (let i = 0; i < segs; i++) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(.2 - i * .01, .22 - i * .01, .85, 7), bark);
    const t = i / segs; const dx = Math.sin(t * 1.6) * lean * .18;
    m.position.set(px, py + .42, 0); m.rotation.z = -lean * .13; m.castShadow = true; g.add(m); px += dx; py += .8;
  }
  const leaf = new THREE.MeshStandardMaterial({ color: 0x24703a, roughness: .9, side: THREE.DoubleSide });
  const lg = new THREE.PlaneGeometry(.7, 4.2, 2, 8);
  const p = lg.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) + 2.1; p.setZ(i, -y * y * .12); p.setX(i, p.getX(i) * (1 - y / 5)); p.setY(i, y); }
  lg.computeVertexNormals();
  for (let i = 0; i < 10; i++) { const f = new THREE.Mesh(lg, leaf); f.position.set(px, py, 0); f.rotation.set(0, i * .63, 0); f.rotateX(-.45 - (i % 3) * .22); f.rotation.order = 'YXZ'; f.castShadow = true; g.add(f); }
  for (let i = 0; i < 4; i++) { const c = new THREE.Mesh(new THREE.SphereGeometry(.17, 8, 6), new THREE.MeshStandardMaterial({ color: 0x4a3a1e })); c.position.set(px + Math.cos(i * 1.6) * .25, py - .2, Math.sin(i * 1.6) * .25); g.add(c); }
  return g;
}

export function fence(x0, z0, x1, z1) {
  const g = new THREE.Group(), mat = new THREE.MeshStandardMaterial({ color: 0x6a4a2c, roughness: 1 });
  const L = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(z1 - z0, x1 - x0);
  for (let i = 0; i <= L / 1.1; i++) { const t = i * 1.1 / L; const p = new THREE.Mesh(new THREE.BoxGeometry(.14, 1.1, .14), mat); p.position.set(x0 + (x1 - x0) * t, .55, z0 + (z1 - z0) * t); p.castShadow = true; g.add(p); }
  for (const y of [.45, .85]) { const r = new THREE.Mesh(new THREE.BoxGeometry(L, .08, .08), mat); r.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); r.rotation.y = -a; g.add(r); }
  return g;
}

// ---------- rain (line segments animated in the shader) + fireflies ----------
export function rain(N = MOBILE ? 900 : 2500) {
  const g = new THREE.BufferGeometry(), p = new Float32Array(N * 6), s = new Float32Array(N * 2);
  for (let i = 0; i < N; i++) { const x = (rnd() - .5) * 40, y = rnd() * 22, z = (rnd() - .5) * 40; p.set([x, y, z, x, y + 1, z], i * 6); s[i * 2] = s[i * 2 + 1] = rnd(); }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aS', new THREE.BufferAttribute(s, 1));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uC: { value: new THREE.Vector3() } },
    vertexShader: `attribute float aS; uniform float uTime; uniform vec3 uC; varying float vA;
      void main(){ vec3 p=position; float sp=22.+aS*8.; p.y=mod(p.y-uTime*sp,22.); p.x+=uTime*2.;
        p=vec3(mod(p.x-uC.x+20.,40.)-20.+uC.x, p.y, mod(p.z-uC.z+20.,40.)-20.+uC.z); vA=.5; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
    fragmentShader: `varying float vA; void main(){ gl_FragColor=vec4(vec3(.45,.55,.8)*vA,vA*.55); }` });
  const l = new THREE.LineSegments(g, m); l.frustumCulled = false; return { l, m };
}
export function fireflies(N = 70) {
  const g = new THREE.BufferGeometry(), p = new Float32Array(N * 3), s = new Float32Array(N);
  for (let i = 0; i < N; i++) { p.set([(rnd() - .5) * 40, .4 + rnd() * 2.2, -14 + rnd() * 28], i * 3); s[i] = rnd() * 9; }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aS', new THREE.BufferAttribute(s, 1));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 } },
    vertexShader: `attribute float aS; uniform float uTime; varying float vA;
      void main(){ vec3 p=position; p.x+=sin(uTime*.5+aS)*1.3; p.y+=sin(uTime*.8+aS*2.)*.35; p.z+=cos(uTime*.4+aS)*1.3; vA=.35+.65*pow(.5+.5*sin(uTime*2.+aS*5.),3.);
        vec4 mv=viewMatrix*vec4(p,1.); gl_PointSize=(70./-mv.z)*(.6+vA); gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `varying float vA; void main(){ float d=length(gl_PointCoord-.5); if(d>.5) discard; float f=(1.-d*2.); gl_FragColor=vec4(vec3(1.,.9,.35)*vA*2., clamp(f*f*vA*1.4,0.,1.)); }` });
  return new THREE.Points(g, m);
}

// ---------- interior (separate room parked far to the east) ----------
export const INTERIOR = { x: 200, z: 0, w: 11, d: 9 };
function interior() {
  const G = new THREE.Group(); G.position.set(INTERIOR.x, 0, INTERIOR.z);
  const { w, d } = INTERIOR, H = 4.2;
  const wood = new THREE.MeshStandardMaterial({ map: woodCarved(), roughness: .85 });
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(w + 6, d + 6), new THREE.MeshStandardMaterial({ map: planks(), roughness: .75, side: THREE.DoubleSide })); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; G.add(fl);
  const wall = (ww, x, z, ry, rx) => { const m = wood.clone(); m.map = wood.map.clone(); m.map.needsUpdate = true; m.map.repeat.set(rx, 1.2); m.side = THREE.DoubleSide; const p = new THREE.Mesh(new THREE.PlaneGeometry(ww, H), m); p.position.set(x, H / 2, z); p.rotation.y = ry; G.add(p); };
  wall(w, 0, -d / 2, 0, 5); wall(d, -w / 2, 0, Math.PI / 2, 4); wall(d, w / 2, 0, -Math.PI / 2, 4);
  const FRONT = [];
  const n0 = G.children.length;
  const seg = (w - 2.4) / 2; wall(seg, -(1.2 + seg / 2), d / 2, Math.PI, 2.4); wall(seg, 1.2 + seg / 2, d / 2, Math.PI, 2.4);   // front wall with a 2.4 m doorway
  const lin = new THREE.Mesh(new THREE.BoxGeometry(2.6, .5, .3), new THREE.MeshStandardMaterial({ color: 0x3b2514, roughness: .9 })); lin.position.set(0, 2.45, d / 2); G.add(lin);
  const doorGlow = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), new THREE.MeshBasicMaterial({ color: 0x6f86c8 })); doorGlow.position.set(0, 1.2, d / 2 + .6); doorGlow.rotation.y = Math.PI; G.add(doorGlow);
  for (let i = n0; i < G.children.length; i++) FRONT.push(G.children[i]);   // front wall pieces: hidden when the camera is outside them
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ color: 0x2a1a0e, roughness: 1, side: THREE.DoubleSide })); ceil.rotation.x = Math.PI / 2; ceil.position.y = H; G.add(ceil);
  const beamM = new THREE.MeshStandardMaterial({ color: 0x3b2514, roughness: .9 });
  for (let x = -4.5; x <= 4.5; x += 3) { const b = new THREE.Mesh(new THREE.BoxGeometry(.3, .3, d), beamM); b.position.set(x, H - .15, 0); G.add(b); }
  for (const x of [-4.8, 0, 4.8]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.2, .22, H, 8), beamM); p.position.set(x, H / 2, -d / 2 + .25); G.add(p); }
  const mat = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 3.2), new THREE.MeshStandardMaterial({ map: matTex(), roughness: 1 })); mat.rotation.x = -Math.PI / 2; mat.position.set(0, .02, .2); mat.receiveShadow = true; G.add(mat);
  // windows on back wall
  const latt = canvasTex(128, 128, (g, ww, hh) => { g.fillStyle = '#9fb7ff'; g.fillRect(0, 0, ww, hh); g.strokeStyle = '#2a170a'; g.lineWidth = 7; for (let i = -hh; i < ww + hh; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + hh, hh); g.moveTo(i + hh, 0); g.lineTo(i, hh); g.stroke(); } g.strokeRect(0, 0, ww, hh); });
  for (const x of [-3.2, 3.2]) { const wn = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.4), new THREE.MeshBasicMaterial({ map: latt })); wn.position.set(x, 2.2, -d / 2 + .02); G.add(wn); }
  // chest (peti)
  const chest = new THREE.Group(); const cm = new THREE.MeshStandardMaterial({ color: 0x7b4a22, roughness: .8 });
  const cb = new THREE.Mesh(new THREE.BoxGeometry(1.5, .8, .8), cm); cb.position.y = .4; chest.add(cb);
  const cl = new THREE.Mesh(new THREE.CylinderGeometry(.4, .4, 1.5, 12, 1, false, 0, Math.PI), cm); cl.rotation.z = Math.PI / 2; cl.rotation.y = Math.PI / 2; cl.position.y = .8; chest.add(cl);
  const band = new THREE.MeshStandardMaterial({ color: 0xd9a441, metalness: .6, roughness: .4 });
  for (const x of [-.55, .55]) { const b = new THREE.Mesh(new THREE.BoxGeometry(.1, .84, .84), band); b.position.set(x, .4, 0); chest.add(b); }
  chest.position.set(-4.0, 0, -3.0); chest.traverse(o => o.castShadow = true); G.add(chest);
  // pelita lamps
  const lamps = [];
  const mkLamp = (x, y, z) => { const lg = new THREE.Group(); lg.position.set(x, y, z);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(.14, .18, .22, 8), new THREE.MeshStandardMaterial({ color: 0xb8863a, metalness: .7, roughness: .4 })); lg.add(base);
    const fl = new THREE.Mesh(new THREE.SphereGeometry(.09, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffd27a })); fl.position.y = .22; fl.scale.y = 1.6; lg.add(fl);
    const L = new THREE.PointLight(0xff9d3a, 18, 13, 1.7); L.position.y = .3; lg.add(L); G.add(lg); lamps.push({ L, fl }); };
  mkLamp(-4.8, 1.0, -3.8); mkLamp(4.8, 1.0, -3.8); mkLamp(-2, .12, 2.4); mkLamp(3.5, .12, 1.8);
  const roomLight = new THREE.PointLight(0xffb060, 14, 22, 1.2); roomLight.position.set(0, 3.6, 0); G.add(roomLight);
  // elder (Tok Penghulu)
  const elder = new THREE.Group(); elder.position.set(2.8, 0, -2.2); elder.rotation.y = -.4;
  const bodyM = new THREE.MeshStandardMaterial({ color: 0xe9e2cf, roughness: .9 }), skin = new THREE.MeshStandardMaterial({ color: 0xc89472, roughness: .7 });
  const sit = new THREE.Mesh(new THREE.CylinderGeometry(.5, .7, .55, 10), new THREE.MeshStandardMaterial({ color: 0xb48a2a, roughness: .5 })); sit.position.y = .28; elder.add(sit);
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(.33, .45, .9, 10), bodyM); torso.position.y = 1.0; elder.add(torso);
  const head = new THREE.Mesh(new THREE.SphereGeometry(.24, 12, 10), skin); head.position.y = 1.65; elder.add(head);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(.22, .25, .2, 12), new THREE.MeshStandardMaterial({ color: 0x15151a, roughness: .9 })); cap.position.y = 1.85; elder.add(cap);
  const beard = new THREE.Mesh(new THREE.ConeGeometry(.15, .3, 8), new THREE.MeshStandardMaterial({ color: 0xeeeeee })); beard.position.set(0, 1.45, .14); beard.rotation.x = Math.PI; elder.add(beard);
  elder.traverse(o => o.castShadow = true); G.add(elder);
  return { G, lamps, elder, chest, front: FRONT, roof: [ceil, ...G.children.filter(o => o.geometry && o.geometry.type === 'BoxGeometry' && o.position.y > 3.9)] };
}

// ---------- assemble ----------
export function buildWorld(scene) {
  const yard = new THREE.Group(); scene.add(yard);   // everything outdoors lives here so the area manager can hide it
  const skyMesh = sky(); scene.add(skyMesh);
  const exclude = (x, z) => (x > -5.6 && x < 5.6 && z < -6.0) || (Math.abs(x) < 1.35 && z > -6.5 && z < 18) || (Math.abs(x - 3.3) < .9 && Math.abs(z + 6.8) < .9);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(48, 34), new THREE.MeshStandardMaterial({ map: groundTex(), roughness: 1 }));
  ground.rotation.x = -Math.PI / 2; ground.position.set(0, 0, -1); ground.receiveShadow = true; yard.add(ground);
  const far = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ color: 0x07140f, roughness: 1 })); far.rotation.x = -Math.PI / 2; far.position.y = -.02; yard.add(far);
  const gr = grass(exclude); yard.add(gr.mesh);
  flowers(exclude).forEach(f => yard.add(f));
  const hs = house(); yard.add(hs);
  const palms = [[-9, -9, 1, 1.15], [9.5, -10, -1, 1.2], [-14, -3, 1, 1.0], [14, -2, -1, 1.1], [-8, 4, -1, .95], [17, 6, 1, 1.05], [-17, 8, 1, 1.0]];
  palms.forEach(([x, z, l, s]) => yard.add(palm(x, z, l, s)));
  yard.add(fence(-18, 2, -6, 2), fence(6, 2, 18, 2));
  // distant treeline silhouette
  const tl = new THREE.MeshBasicMaterial({ color: 0x030a08 });
  for (let i = 0; i < 40; i++) { const t = new THREE.Mesh(new THREE.ConeGeometry(2 + rnd() * 2, 8 + rnd() * 8, 6), tl); t.position.set(-40 + i * 2.1, 3, -34 - rnd() * 4); yard.add(t); }
  const r = rain(); yard.add(r.l);
  const ff = fireflies(); yard.add(ff);
  // lights
  const moon = new THREE.DirectionalLight(0x7f9bff, .55); moon.position.set(-14, 26, 10); moon.castShadow = true;
  moon.shadow.mapSize.set(MOBILE ? 1024 : 2048, MOBILE ? 1024 : 2048); const sc = moon.shadow.camera; sc.left = -24; sc.right = 24; sc.top = 24; sc.bottom = -24; sc.near = 1; sc.far = 80; moon.shadow.bias = -.0006;
  yard.add(moon, moon.target);
  const hemi = new THREE.HemisphereLight(0x2a3a70, 0x050c08, .16); yard.add(hemi);
  const warm = [[0, 3.3, -9], [-2.5, 3.4, -10.4], [2.5, 3.4, -10.4], [0, 1.2, -11]].map(([x, y, z]) => { const L = new THREE.PointLight(0xff9a3c, 46, 18, 1.5); L.position.set(x, y, z); yard.add(L); return L; });
  const flames = [];
  const lantern = (x, y, z, I) => { const g = new THREE.Group(); g.position.set(x, y, z);
    const cage = new THREE.Mesh(new THREE.CylinderGeometry(.11, .14, .34, 6), new THREE.MeshStandardMaterial({ color: 0x2a1a0e, roughness: .8 })); g.add(cage);
    const fl = new THREE.Mesh(new THREE.SphereGeometry(.09, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffc46a })); fl.scale.y = 1.5; g.add(fl); flames.push(fl);
    const L = new THREE.PointLight(0xff9a3c, I, 12, 1.6); L.position.y = .1; g.add(L); yard.add(g); warm.push(L); return L; };
  lantern(-1.35, 3.0, -8.5, 40); lantern(1.35, 3.0, -8.5, 40); lantern(3.3, 1.9, -6.8, 22);
  const room = interior(); scene.add(room.G);
  const sceneRef = scene;

  // collision: rects [x0,z0,x1,z1] and circles [x,z,r]
  const rects = [[-4.7, -11.0, -4.45, -8.45], [4.45, -11.0, 4.7, -8.45], [-4.7, -8.6, -1.2, -8.4], [1.2, -8.6, 4.7, -8.4],
    [-5, -18, -4.4, -11], [4.4, -18, 5, -11], [-5, -18, 5, -16.8], [-4.7, -11.3, -0.95, -10.95], [0.95, -11.3, 4.7, -10.95]];
  const circles = [[3.3, -6.8, .6], ...palms.map(([x, z]) => [x, z, .5])];
  const BOUNDS = [-21, -19, 21, 16];
  function blocked(x, z) {
    if (x < BOUNDS[0] || x > BOUNDS[2] || z < BOUNDS[1] || z > BOUNDS[3]) return true;
    for (const r of rects) if (x > r[0] && x < r[2] && z > r[1] && z < r[3]) return true;
    for (const c of circles) if ((x - c[0]) ** 2 + (z - c[1]) ** 2 < c[2] * c[2]) return true;
    // fences
    if (Math.abs(z - 2) < .15 && ((x > -18 && x < -6) || (x > 6 && x < 18))) return true;
    return false;
  }
  function groundY(x, z) {
    if (Math.abs(x) < 1.1 && z > -8.5 && z < -6.1) return Math.max(0, 1.7 * (z + 6.1) / -2.4);
    if (Math.abs(x) < 4.5 && z <= -8.5 && z > -11.1) return 1.7;
    return 0;
  }
  const PR = .32;                                   // hero radius
  const ICIRC = [[-4.0, -3.0, .95], [2.8, -2.2, .85], [-2, 2.4, .35], [3.5, 1.8, .35], [-4.8, -3.8, .3], [4.8, -3.8, .3]];   // chest, elder, 4 lamps (room-local)
  function interiorBlocked(x, z) {
    const lx = x - INTERIOR.x, lz = z - INTERIOR.z, hw = INTERIOR.w / 2, hd = INTERIOR.d / 2;
    const inDoor = Math.abs(lx) < 1.2 - PR * .5;
    if (lz > hd + 1.0 || lz < -hd + PR + .2) return true;                    // back wall / past the doorway
    if (lz > hd - PR && !inDoor) return true;                                // front wall beside the doorway
    if (Math.abs(lx) > hw - PR - .1) return true;                            // side walls
    for (const c of ICIRC) if ((lx - c[0]) ** 2 + (lz - c[1]) ** 2 < (c[2] + PR) ** 2) return true;
    return false;
  }
  function cutAt(x, z) { gr.hits[gr.hitI % 6].set(x, z, 0, 1); gr.hitI++; }
  function update(t, dt, player, cam, inside) {
    gr.mat.uniforms.uTime.value = t; gr.mat.uniforms.uPlayer.value.copy(player); gr.mat.uniforms.uCam.value.copy(cam);
    for (const h of gr.hits) h.z += dt;
    r.m.uniforms.uTime.value = t; r.m.uniforms.uC.value.copy(player); ff.material.uniforms.uTime.value = t;
    moon.target.position.set(player.x, 0, player.z); moon.position.set(player.x - 14, 26, player.z + 10);
    moon.intensity = inside ? 0.0 : .55; hemi.intensity = inside ? .22 : .16; r.l.visible = !inside; ff.visible = !inside;
    warm.forEach((L, i) => { const base = i < 4 ? 46 : (i === 4 || i === 5 ? 34 : 18); L.intensity = (inside ? 0 : base) + Math.sin(t * 7 + i * 2.1) * 3; });
    room.lamps.forEach((l, i) => { const f = Math.sin(t * 9 + i * 3) * .5 + Math.sin(t * 17 + i) * .3; l.L.intensity = 8 + f * 2; l.fl.scale.y = 1.6 + f * .3; });
    room.elder.position.y = Math.sin(t * 1.4) * .012;
  }
  return { yard, skyMesh, update, blocked, groundY, interiorBlocked, cutAt, room, INTERIOR, maskables: [ff, ...flames, ...room.lamps.map(l => l.fl)], glowables: [ff, ...flames, ...room.lamps.map(l => l.fl)] };
}
