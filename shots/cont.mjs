import { createRequire } from 'module';
const require = createRequire('C:/Users/user/.claude/skills/teardown/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch({ executablePath: 'C:/Users/user/AppData/Local/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-win64/chrome-headless-shell.exe', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: { width: 960, height: 540 } }); const p = await ctx.newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto('http://localhost:8124/index.html?scale=0.4'); await p.waitForFunction(() => window.__game);
await p.evaluate(() => { const g = window.__game; g.start(false); g.S.step = 7; g.S.words.push('salam', 'songket'); g.S.items.push('songket', 'benang'); g.goto('hill', 'port'); g.step(10); });
await p.waitForTimeout(300);
await p.reload(); await p.waitForFunction(() => window.__game);
const title = await p.evaluate(() => document.getElementById('title').innerText.replace(/\n+/g, ' | '));
console.log('title after refresh:', title);
await p.evaluate(() => window.__game.start(true)); await p.waitForTimeout(500);
console.log(JSON.stringify(await p.evaluate(() => ({ area: window.__game.area, step: window.__game.S.step, items: window.__game.S.items, words: window.__game.S.words }))));
// kitab in this area
await p.evaluate(() => { window.__paused = true; const g = window.__game; g.press('j'); g.step(2); });
console.log('kitab open:', await p.evaluate(() => window.__game.ui.kitabOpen()));
await p.screenshot({ path: 'C:/Users/user/Documents/gamejam/shots/a_kitab.png', timeout: 120000 });
// shadow play
await p.evaluate(async () => { const g = window.__game; g.press('j'); g.step(2); g.areas.hill.play(3); g.step(120); });
await p.waitForTimeout(1500); await p.screenshot({ path: 'C:/Users/user/Documents/gamejam/shots/a_wayang.png', timeout: 120000 });
console.log(errs.join('\n') || 'no page errors'); await b.close();
