import { createRequire } from 'module';
const require = createRequire('C:/Users/user/.claude/skills/teardown/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch({ executablePath: 'C:/Users/user/AppData/Local/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-win64/chrome-headless-shell.exe', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148' }); const p = await ctx.newPage();
const cdp = await ctx.newCDPSession(p); await p.exposeFunction('touchEv', (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(q => ({ x: q[0], y: q[1], id: q[2] })) }));
await p.goto('http://localhost:8124/index.html?scale=0.3'); await p.waitForFunction(() => window.__game);
console.log((await p.evaluate(async () => {
  window.__paused = true; const g = window.__game, out = [], sleep = ms => new Promise(r => setTimeout(r, ms));
  g.start(false); g.S.step = 9; g.S.flags.entered = true; g.goto('istana', 'hill'); g.step(3);
  const JC = [90, 280]; await window.touchEv('touchStart', [[JC[0], JC[1], 1]]);
  for (let i = 0; i < 60; i++) {
    const s = g.guide.state; const m = Math.hypot(s.dir[0], s.dir[1]) || 1;
    await window.touchEv('touchMove', [[JC[0] + s.dir[0] / m * 58, JC[1] + s.dir[1] / m * 58, 1]]); g.step(8); await sleep(5);
    if (i % 4 === 0) out.push([+g.P.x.toFixed(1), +g.P.z.toFixed(1), 'dir', +s.dir[0].toFixed(2), +s.dir[1].toFixed(2), 'joy', +g.ui.joy.x.toFixed(2), +g.ui.joy.y.toFixed(2), +g.ui.joy.mag.toFixed(2), 'd=' + s.dist.toFixed(1)].join(' '));
  }
  await window.touchEv('touchEnd', []); return out.join('\n');
})));
await b.close();
