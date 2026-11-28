import { createRequire } from 'module';
const require = createRequire('C:/Users/user/.claude/skills/teardown/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch({ executablePath: 'C:/Users/user/AppData/Local/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-win64/chrome-headless-shell.exe', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 320, height: 180 } });
await p.goto('http://localhost:8124/index.html?scale=0.3');
await p.waitForFunction(() => window.__game, null, { timeout: 60000 });
console.log(JSON.stringify(await p.evaluate(() => {
  const g = window.__game, I = g.W.INTERIOR, out = {};
  const hold = (ks, n) => { ks.forEach(k => g.keys[k] = 1); g.step(n); ks.forEach(k => g.keys[k] = 0); };
  const loc = () => [+(g.P.x - I.x).toFixed(2), +(g.P.z - I.z).toFixed(2), g.inside];
  for (const [n, sx, ks] of [['SW', -3, ['s', 'a']], ['SE', 3, ['s', 'd']], ['S-left-of-door', -2.5, ['s']], ['S-right-of-door', 2.5, ['s']]]) { g.tp(I.x + sx, I.z + 2.5, true); g.step(5); hold(ks, 300); out[n] = loc(); }
  // doorway width: walk S at several x offsets; which exit?
  out.door = {}; for (const x of [-1.3, -1.0, 0, 1.0, 1.3]) { g.tp(I.x + x, I.z + 3, true); g.step(5); hold(['s'], 60); g.step(40); out.door[x] = g.inside ? 'blocked' : 'exited'; }
  return out;
})));
await b.close();
