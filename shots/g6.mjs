import { createRequire } from 'module';
const require = createRequire('C:/Users/user/.claude/skills/teardown/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch({ executablePath: 'C:/Users/user/AppData/Local/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-win64/chrome-headless-shell.exe', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 320, height: 180 } });
await p.goto('http://localhost:8124/index.html?scale=0.25'); await p.waitForFunction(() => window.__game);
console.log(JSON.stringify(await p.evaluate(() => {
  window.__paused = true; const g = window.__game, a = g.areas.istana; g.start(false); g.S.step = 9; g.S.flags.entered = true; g.goto('istana', 'hill'); g.step(3);
  const rows = []; for (let z = 7; z >= -1; z -= .5) { let r = (z.toFixed(1) + '   ').slice(0, 5); for (let x = -6; x <= 6; x += .5) r += a.blocked(x, z) ? '#' : '.'; rows.push(r); }
  return { rows, guards: g.areas.istana.npcs.slice(0, 4).map(h => [+h.root.position.x.toFixed(1), +h.root.position.z.toFixed(1)]), bd: [+g.areas.istana.bd.root.position.x.toFixed(1), +g.areas.istana.bd.root.position.z.toFixed(1)] };
}), null, 0).replace(/","/g, '\n').replace(/\["/, '\n["'));
await b.close();
