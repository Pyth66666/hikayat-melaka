import { createRequire } from 'module';
const require = createRequire('C:/Users/user/.claude/skills/teardown/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch({ executablePath: 'C:/Users/user/AppData/Local/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-win64/chrome-headless-shell.exe', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: { width: 844, height: 390 } }); const p = await ctx.newPage();
await p.goto('http://localhost:8124/index.html?scale=0.3'); await p.waitForFunction(() => window.__game);
console.log((await p.evaluate(async () => {
  window.__paused = true; const g = window.__game, S = g.S, out = [], sleep = ms => new Promise(r => setTimeout(r, ms));
  g.start(false); Object.assign(S.flags, { entered: true, cn_done: true, gu_packet: true, ar_done: true, gu_done: true }); S.items.push('songket', 'benang', 'attar'); S.step = 5; g.goto('port', 'kampung'); g.tp(10, 2.3); g.step(5);
  g.areas.port.thief.start(0); g.step(2);
  for (let i = 0; i < 400; i++) {
    const th = g.areas.port.thief, s = g.guide.state, d = Math.hypot(g.P.x - th.pos.x, g.P.z - th.pos.z);
    g.hold('w', s.dir[1] < -.2); g.hold('s', s.dir[1] > .2); g.hold('a', s.dir[0] < -.1); g.hold('d', s.dir[0] > .1);
    if (d < 2.8) { g.press(' '); }
    g.step(6); await sleep(0);
    if (i % 25 === 0) out.push([i, 'P', +g.P.x.toFixed(1), +g.P.z.toFixed(1), 'thief', +th.pos.x.toFixed(1), +th.pos.z.toFixed(1), 'd=' + d.toFixed(1), 'active=' + th.active, 'phase=' + g.quest.phase()].join(' '));
    if (!th.active) { out.push('CAUGHT at i=' + i); break; }
  }
  return out.join('\n');
})));
await b.close();
