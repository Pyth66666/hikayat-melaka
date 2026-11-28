import { createRequire } from 'module';
const require = createRequire('C:/Users/user/.claude/skills/teardown/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch({ executablePath: 'C:/Users/user/AppData/Local/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-win64/chrome-headless-shell.exe', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 320, height: 180 } });
const logs = []; p.on('pageerror', e => logs.push('PAGEERR ' + e.message));
await p.goto('http://localhost:8124/index.html?scale=0.3');
await p.waitForFunction(() => window.__game, null, { timeout: 60000 });
const res = await p.evaluate(() => {
  const g = window.__game, I = g.W.INTERIOR, out = {};
  const hold = (ks, n) => { ks.forEach(k => g.keys[k] = 1); g.step(n); ks.forEach(k => g.keys[k] = 0); };
  const loc = () => [+(g.P.x - I.x).toFixed(2), +(g.P.z - I.z).toFixed(2)];
  const spawn = () => { g.tp(I.x, I.z + 3.3, true); g.step(5); };
  // 1. every wall + corner: hold a direction for 6 s, record extreme position
  out.walls = {};
  for (const [name, ks] of [['W(back)', ['w']], ['A(left)', ['a']], ['D(right)', ['d']], ['NW', ['w', 'a']], ['NE', ['w', 'd']], ['SW', ['s', 'a']], ['SE', ['s', 'd']]]) {
    spawn(); hold(ks, 360); out.walls[name] = loc();
  }
  // 2. lamps / chest / elder: walk straight at each from the open floor, check we get stopped outside the prop radius
  const probe = (name, sx, sz, ks) => { g.tp(I.x + sx, I.z + sz, true); g.step(3); const a = loc(); hold(ks, 240); out[name] = { start: a, end: loc() }; };
  probe('chest(-4,-3) from east', -2.0, -3.0, ['a']);
  probe('chest(-4,-3) from south', -4.0, -1.0, ['w']);
  probe('elder(2.8,-2.2) from west', 1.0, -2.2, ['d']);
  probe('elder(2.8,-2.2) from south', 2.8, 0.0, ['w']);
  probe('lamp(-2,2.4) from east', 0.0, 2.4, ['a']);
  probe('lamp(3.5,1.8) from west', 1.0, 1.8, ['d']);
  // 3. interact ranges from the closest reachable spot
  const dist = (c) => Math.hypot(g.P.x - I.x - c[0], g.P.z - I.z - c[1]);
  g.tp(I.x + 1.0, I.z - 2.2, true); g.step(3); hold(['d'], 240); out.elderReach = +dist([2.8, -2.2]).toFixed(2) + ' (<2.6 ok)';
  g.tp(I.x - 2.0, I.z - 3.0, true); g.step(3); hold(['a'], 240); out.chestReach = +dist([-4, -3]).toFixed(2) + ' (<2.4 ok)';
  // 4. exit + re-enter twice via the real triggers
  out.cycles = [];
  for (let c = 0; c < 2; c++) {
    spawn(); const spawnLoc = loc();
    hold(['s'], 120);                    // walk out the doorway
    g.step(60);                          // let the fade finish
    const outside = !g.inside, pos = [+g.P.x.toFixed(2), +g.P.z.toFixed(2)];
    g.step(90);                          // stand still for 1.5 s: must NOT re-trigger the door
    const stayed = !g.inside;
    hold(['w'], 200); g.step(80);        // walk up the steps and in
    out.cycles.push({ spawnLoc, outside, exitPos: pos, stayedOutside: stayed, reEntered: g.inside, nowAt: g.inside ? loc() : [+g.P.x.toFixed(2), +g.P.z.toFixed(2)] });
  }
  // 5. camera sanity at the corners: camera must stay inside x in [I.x-3.5, I.x+3.5], y<4.2 and the hero must be in frame
  out.cam = [];
  for (const [sx, sz] of [[-4.6, -3.9], [4.6, -3.9], [-4.6, 4.0], [4.6, 4.0], [0, -3.9], [0, 4.2]]) {
    g.tp(I.x + sx, I.z + sz, true); g.step(90);
    const v = g.P.clone().add({ x: 0, y: 1.2, z: 0, isVector3: true }); const pr = g.P.clone(); pr.y += 1.2; pr.project(g.cam);
    out.cam.push({ at: [sx, sz], camLocal: [+(g.cam.position.x - I.x).toFixed(1), +g.cam.position.y.toFixed(1), +(g.cam.position.z - I.z).toFixed(1)], heroNDC: [+pr.x.toFixed(2), +pr.y.toFixed(2)], inFrame: Math.abs(pr.x) < .95 && Math.abs(pr.y) < .95 && pr.z < 1 });
  }
  return out;
});
console.log(JSON.stringify(res, null, 1)); console.log(logs.join('\n'));
await b.close();
