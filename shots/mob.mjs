// usage: node mob.mjs <w> <h> <out-prefix>   (touch emulation: iPhone-like)
import { createRequire } from 'module';
const require = createRequire('C:/Users/user/.claude/skills/teardown/package.json');
const { chromium } = require('playwright');
const [w, h, pre] = [+process.argv[2], +process.argv[3], process.argv[4]];
const b = await chromium.launch({ executablePath: 'C:/Users/user/AppData/Local/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-win64/chrome-headless-shell.exe', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148' });
const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
await p.goto('http://localhost:8124/index.html'); await p.waitForFunction(() => window.__game, null, { timeout: 90000 });
await p.waitForTimeout(1500);
const S = n => p.screenshot({ path: `C:/Users/user/Documents/gamejam/shots/${pre}_${n}.png`, timeout: 120000 });
console.log('mobile body class:', await p.evaluate(() => document.body.className), '| title shown:', await p.evaluate(() => getComputedStyle(document.getElementById('title')).display));
await S('title');
await p.evaluate(() => { window.__paused = false; window.__game.start(false); });
await p.waitForTimeout(3500);
console.log('area:', await p.evaluate(() => window.__game.area), '| objective:', await p.evaluate(() => document.getElementById('objective').innerText.replace(/\n/g, ' / ')));
await S('start');
console.log(errs.join('\n') || 'no page errors'); await b.close();
