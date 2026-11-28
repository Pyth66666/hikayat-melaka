import { createRequire } from 'module';
const require = createRequire('C:/Users/user/.claude/skills/teardown/package.json');
const { chromium } = require('playwright');
const [w, h, pre] = [+process.argv[2], +process.argv[3], process.argv[4]];
const b = await chromium.launch({ executablePath: 'C:/Users/user/AppData/Local/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-win64/chrome-headless-shell.exe', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148' });
const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
// plant an OLD (version 1) save made inside the house at step 2, before Continue
await p.addInitScript(() => { if (!localStorage.getItem('hikayat-melaka-save-v1') && !sessionStorage.getItem('planted')) { sessionStorage.setItem('planted', '1'); localStorage.setItem('hikayat-melaka-save-v1', JSON.stringify({ step: 2, area: 'house', items: [], words: ['salam'], legends: [], secrets: [], customs: [], flags: {}, elapsed: 80, practice: 3, fireflies: 0, version: 1 })); } });
await p.goto('http://localhost:8124/index.html?scale=0.35'); await p.waitForFunction(() => window.__game, null, { timeout: 90000 });
await p.evaluate(() => { window.__paused = true; });
const shot = n => p.screenshot({ path: `C:/Users/user/Documents/gamejam/shots/${pre}_${n}.png`, timeout: 120000 });
console.log('title offers Continue:', await p.evaluate(() => !!document.getElementById('bRestart')));
await p.evaluate(() => window.__game.start(true)); await p.evaluate(() => window.__game.step(30));
console.log('old save restored ->', JSON.stringify(await p.evaluate(() => ({ area: window.__game.area, step: window.__game.S.step, entered: window.__game.S.flags.entered, version: window.__game.S.version, phase: window.__game.quest.phase() }))));
// dialogue choice (Chinese trader question) in the port
await p.evaluate(() => { const g = window.__game; g.S.step = 5; g.S.flags.entered = true; g.goto('port', 'kampung'); g.tp(-10, 2.3); g.step(30); g.press('e'); g.step(2); for (let i = 0; i < 6 && !(g.ui.D.lines[g.ui.D.i] && g.ui.D.lines[g.ui.D.i].choices); i++) { g.press('e'); g.step(2); } });
await p.evaluate(() => window.__game.step(10)); await shot('choice');
const btn = await p.evaluate(() => { const r = document.querySelector('#dlg2 .ch button'); const q = r.getBoundingClientRect(); return { h: Math.round(q.height), w: Math.round(q.width) }; });
console.log('choice button size px:', JSON.stringify(btn));
// Kitab
await p.evaluate(() => { const g = window.__game; g.ui.D.active && g.ui.skip(); g.step(3); g.press('j'); g.step(3); });
await p.waitForTimeout(300); await shot('kitab');
console.log('kitab open:', await p.evaluate(() => window.__game.ui.kitabOpen()), '| page scroll:', await p.evaluate(() => [document.scrollingElement.scrollTop, document.scrollingElement.scrollHeight <= innerHeight + 1]));
console.log(errs.join('\n') || 'no page errors'); await b.close();
