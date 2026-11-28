import { createRequire } from 'module';
const require = createRequire('C:/Users/user/.claude/skills/teardown/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch({ executablePath: 'C:/Users/user/AppData/Local/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell.exe'.replace('chrome-headless-shell.exe','chrome-headless-shell-win64/chrome-headless-shell.exe'), args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 960, height: 540 } }); const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto('http://localhost:8124/index.html?scale=0.4'); await p.waitForFunction(() => window.__game, null, { timeout: 90000 });
const r = await p.evaluate(() => { window.__paused = true; const g = window.__game; g.start(false); g.step(60); const s = g.guide.state; return { area: g.area, phase: g.quest.phase(), dest: s.dest && [s.dest.x, s.dest.z, s.dest.final], dist: +s.dist.toFixed(1), dir: s.dir.map(v => +v.toFixed(2)), shown: s.shown, signs: g.guide.signs.length, arrowVisible: g.guide.arrow.visible, op: +g.guide.arrow.material.opacity.toFixed(2) }; });
console.log(JSON.stringify(r)); console.log(errs.join('\n') || 'no page errors'); await b.close();
