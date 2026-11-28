import { createRequire } from 'module';
const require = createRequire('C:/Users/user/.claude/skills/teardown/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch({ executablePath: 'C:/Users/user/AppData/Local/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-win64/chrome-headless-shell.exe', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 320, height: 180 } });
await p.goto('http://localhost:8124/index.html?scale=0.25'); await p.waitForFunction(() => window.__game);
console.log(JSON.stringify(await p.evaluate(() => {
  window.__paused = true; const g = window.__game; g.start(false); g.S.step = 5; g.S.flags.entered = true; g.S.flags.cn_done = true; g.S.flags.gu_packet = true; g.goto('port', 'kampung'); g.step(5);
  const a = g.areas.port, out = { cells: [] };
  for (const z of [-6.0, -6.4, -6.8, -7.2, -8, -10]) { const row = []; for (let x = -2; x <= 2; x += .5) row.push(a.blocked(x, z) ? '#' : '.'); out.cells.push(z + ' ' + row.join('')); }
  g.tp(0, -5); g.step(3); const s = g.guide.state; out.dest = s.dest; out.dir = s.dir; out.dist = s.dist; return out;
})));
await b.close();
