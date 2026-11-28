import { createRequire } from 'module';
const require = createRequire('C:/Users/user/.claude/skills/teardown/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch({ executablePath: 'C:/Users/user/AppData/Local/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-win64/chrome-headless-shell.exe', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148' }); const p = await ctx.newPage();
await p.goto('http://localhost:8124/index.html?scale=0.3'); await p.waitForFunction(() => window.__game);
console.log(JSON.stringify(await p.evaluate(() => { window.__paused = true; const g = window.__game; g.start(false); g.step(5); const ids = ['#bTang', '#bPuk', '#bSep', '#bCtx', '#dlg2', '#joyzone']; const r = {}; ids.forEach(i => { const e = document.querySelector(i); r[i] = e ? Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height) : 'MISSING'; }); r.body = document.body.className; r.phase = g.quest.phase(); return r; })));
await b.close();
