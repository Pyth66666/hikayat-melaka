import * as THREE from './lib/three.module.js';

function songket() {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  g.fillStyle = '#7a1424'; g.fillRect(0, 0, 128, 128);
  g.strokeStyle = '#f0c24a'; g.lineWidth = 3;
  for (let y = 0; y < 128; y += 32) for (let x = 0; x < 128; x += 32) {
    g.beginPath(); g.moveTo(x + 16, y + 4); g.lineTo(x + 28, y + 16); g.lineTo(x + 16, y + 28); g.lineTo(x + 4, y + 16); g.closePath(); g.stroke();
    g.fillStyle = '#f0c24a'; g.fillRect(x + 14, y + 14, 4, 4);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}

export function createHero() {
  const root = new THREE.Group();            // position/yaw
  const body = new THREE.Group(); root.add(body);
  const std = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: .75, ...extra });
  const skin = std(0xd9a07a, { roughness: .6 }), baju = std(0xa01e34), seluar = std(0x2a2433);
  const sk = songket(); const samping = new THREE.MeshStandardMaterial({ map: sk, roughness: .5, metalness: .15 });
  const add = (parent, geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; parent.add(m); return m; };

  // legs (pivot at hip)
  const mkLeg = x => { const p = new THREE.Group(); p.position.set(x, .95, 0); body.add(p);
    add(p, new THREE.CylinderGeometry(.13, .11, .95, 8), seluar, 0, -.47, 0); add(p, new THREE.BoxGeometry(.22, .1, .36), std(0x15121a), 0, -.97, .06); return p; };
  const legL = mkLeg(-.17), legR = mkLeg(.17);
  // torso + samping (songket sarong, short, over trousers)
  add(body, new THREE.CylinderGeometry(.34, .30, .72, 10), baju, 0, 1.38, 0);
  const sam = add(body, new THREE.CylinderGeometry(.34, .40, .42, 12), samping, 0, 1.0, 0);
  add(body, new THREE.TorusGeometry(.33, .05, 6, 14), std(0xf0c24a, { metalness: .6, roughness: .35 }), 0, 1.2, 0).rotation.x = Math.PI / 2;
  // arms
  const mkArm = x => { const p = new THREE.Group(); p.position.set(x, 1.68, 0); body.add(p);
    add(p, new THREE.CylinderGeometry(.09, .08, .7, 8), baju, 0, -.33, 0); add(p, new THREE.SphereGeometry(.085, 8, 6), skin, 0, -.72, 0); return p; };
  const armL = mkArm(-.42), armR = mkArm(.42);
  // head, tengkolok (folded songket headcloth with peak), halo
  const head = add(body, new THREE.SphereGeometry(.2, 14, 12), skin, 0, 1.95, 0);
  add(body, new THREE.CylinderGeometry(.22, .23, .17, 12), samping, 0, 2.1, 0);
  const peak = add(body, new THREE.ConeGeometry(.17, .34, 4), samping, -.05, 2.3, 0); peak.rotation.z = .25;
  add(body, new THREE.SphereGeometry(.035, 6, 6), std(0xffd24a, { metalness: .8, roughness: .3 }), -.12, 2.42, 0);
  const halo = new THREE.Mesh(new THREE.TorusGeometry(.42, .028, 8, 36), new THREE.MeshBasicMaterial({ color: 0xfff6dd })); halo.position.y = 2.72; halo.rotation.x = Math.PI / 2; body.add(halo);
  const haloLight = new THREE.PointLight(0xfff0cc, 22, 9, 1.6); haloLight.position.y = 2.9; body.add(haloLight);
  // keris at the waist (wavy blade, curved hilt)
  const keris = new THREE.Group(); keris.position.set(.26, 1.02, .22); keris.rotation.set(.2, .1, -.7); body.add(keris);
  add(keris, new THREE.ConeGeometry(.04, .55, 5), std(0xdfe6f2, { metalness: .9, roughness: .25 }), 0, .32, 0);
  add(keris, new THREE.CylinderGeometry(.04, .05, .2, 6), std(0x6a4020), 0, -.08, 0);
  add(keris, new THREE.SphereGeometry(.06, 6, 6), std(0xd4a640, { metalness: .7, roughness: .3 }), .02, -.2, 0);
  // red beam skill (like the reference): glowing vertical sword of light
  const beamMat = new THREE.MeshBasicMaterial({ color: 0xff2030, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(.05, .22, 3.2, 10, 1, true), beamMat); beam.position.set(0, 1.5, 1.7); beam.rotation.x = Math.PI / 2; root.add(beam);
  const beamCore = new THREE.Mesh(new THREE.CylinderGeometry(.015, .07, 3.2, 6, 1, true), new THREE.MeshBasicMaterial({ color: 0xffd8c0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); beamCore.position.set(0, 1.5, 1.7); beamCore.rotation.x = Math.PI / 2; root.add(beamCore);
  const beamLight = new THREE.PointLight(0xff3020, 0, 9, 1.8); beamLight.position.set(0, 1.5, 1.4); root.add(beamLight);
  // slash arc that follows the swing
  const arc = new THREE.Mesh(new THREE.RingGeometry(.9, 1.6, 24, 1, -1.2, 2.4), new THREE.MeshBasicMaterial({ color: 0xff4a3a, side: THREE.DoubleSide, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
  arc.rotation.x = -Math.PI / 2; arc.position.set(0, 1.2, 0); root.add(arc);

  let walk = 0, atk = 0, speed = 0, kind = 0, kneel = false;
  return {
    root, halo, fx: [halo, beam, beamCore, arc],
    attack(k = 0) { if (atk <= 0) { atk = .5; kind = k; return true; } return false; },
    set kneeling(v) { kneel = v; },
    get kneeling() { return kneel; },
    get kind() { return kind; },
    get attacking() { return atk > 0; },
    update(dt, vel, t) {
      speed += (Math.min(1, vel) - speed) * Math.min(1, dt * 10);
      walk += dt * (4 + vel * 3.2);
      const sw = Math.sin(walk) * speed;
      legL.rotation.x = sw * .85; legR.rotation.x = -sw * .85;
      armL.rotation.x = -sw * .6; armR.rotation.x = sw * .6;
      body.position.y = Math.abs(Math.cos(walk)) * .06 * speed + Math.sin(t * 2) * .01;
      body.rotation.z = Math.sin(walk) * .03 * speed;
      halo.rotation.z = t * 1.2; halo.position.y = 2.72 + Math.sin(t * 2.4) * .03;
      if (atk > 0) { atk -= dt; const k = 1 - atk / .5;
        const e = Math.sin(k * 3.14);
        if (kind === 0) { armL.rotation.x = armR.rotation.x = -1.7 * e; armL.rotation.z = .35 * e; armR.rotation.z = -.35 * e; legL.rotation.x = .45 * e; legR.rotation.x = -.45 * e; body.position.y = -.12 * e; }          // tangkis: crossed block, low stance
        else if (kind === 1) { armR.rotation.x = -1.65 * e; armL.rotation.x = .7 * e; body.rotation.y = -.55 * e; legL.rotation.x = .5 * e; legR.rotation.x = -.5 * e; }                                           // pukulan: straight strike
        else { legR.rotation.x = -1.55 * e; legL.rotation.x = .15 * e; armL.rotation.z = .9 * e; armR.rotation.z = -.9 * e; armL.rotation.x = armR.rotation.x = -.2 * e; body.rotation.x = -.18 * e; }          // sepak: high front kick
        beamMat.opacity = Math.sin(k * 3.14) * (kind === 0 ? .75 : .35); beamCore.material.opacity = Math.sin(k * 3.14); beamLight.intensity = Math.sin(k * 3.14) * 28;
        beam.scale.set(1 + Math.sin(k * 3.14) * .5, 1, 1 + Math.sin(k * 3.14) * .5); beamCore.scale.copy(beam.scale);
        arc.material.opacity = Math.sin(k * 3.14) * .9; arc.rotation.z = -1.4 + k * 2.8; arc.scale.setScalar(1 + k * .8);
      } else { armR.rotation.z = 0; armL.rotation.z = 0; body.rotation.y = 0; body.rotation.x = 0; beamMat.opacity = beamCore.material.opacity = arc.material.opacity = 0; beamLight.intensity = 0 }
      if (kneel) { body.position.y = -.55; legL.rotation.x = legR.rotation.x = -1.4; armL.rotation.x = armR.rotation.x = -.45; }
    }
  };
}
