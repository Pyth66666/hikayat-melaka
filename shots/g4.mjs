import { createRequire } from 'module';
const require = createRequire('C:/Users/user/.claude/skills/teardown/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch({ executablePath: 'C:/Users/user/AppData/Local/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-win64/chrome-headless-shell.exe', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: { width: 844, height: 390 } }); const p = await ctx.newPage();
await p.goto('http://localhost:8124/index.html?scale=0.3'); await p.waitForFunction(() => window.__game);
const info = () => p.evaluate(() => { const g = window.__game; return { guideShown: g.guide.state.shown, arrowOp: +g.guide.arrow.material.opacity.toFixed(2), marker: document.getElementById('gmark').style.display, stored: localStorage.getItem('hikayat-melaka-settings') }; });
console.log('default (new browser):', JSON.stringify(await p.evaluate(() => { window.__paused = true; const g = window.__game; g.start(false); g.step(60); return { shown: g.guide.state.shown, stored: localStorage.getItem('hikayat-melaka-settings') }; })));
// turn it OFF by clicking the real Kitab button
await p.evaluate(() => { const g = window.__game; g.press('j'); g.step(3); });
console.log('kitab toggle text:', await p.evaluate(() => document.getElementById('kGuide').innerText.replace(/\n/g, ' ')));
await p.click('#kGuide'); console.log('after click:', await p.evaluate(() => document.getElementById('kGuide').innerText.replace(/\n/g, ' ')));
await p.evaluate(() => { const g = window.__game; g.press('j'); g.step(3); g.step(60); });
console.log('guide OFF:', JSON.stringify(await info()));
await p.reload(); await p.waitForFunction(() => window.__game);
console.log('after refresh, stored:', await p.evaluate(() => localStorage.getItem('hikayat-melaka-settings')));
console.log('after refresh, guide:', JSON.stringify(await p.evaluate(() => { window.__paused = true; const g = window.__game; g.start(false); g.step(60); return { shown: g.guide.state.shown, arrowOp: +g.guide.arrow.material.opacity.toFixed(2), marker: document.getElementById('gmark').style.display, edge: document.getElementById('gedge').style.display }; })));
console.log('target still tracked for hints even when off:', await p.evaluate(() => !!window.__game.guide.state.dest));
await b.close();
