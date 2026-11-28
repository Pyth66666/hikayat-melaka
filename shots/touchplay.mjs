// Touch-only run of the opening: real pointer events on the real buttons / joystick, no keyboard.
import { createRequire } from 'module';
const require = createRequire('C:/Users/user/.claude/skills/teardown/package.json');
const { chromium } = require('playwright');
const [w, h, pre] = [+process.argv[2] || 844, +process.argv[3] || 390, process.argv[4] || 'm_land'];
const b = await chromium.launch({ executablePath: 'C:/Users/user/AppData/Local/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-win64/chrome-headless-shell.exe', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148' });
const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto('http://localhost:8124/index.html?scale=0.35'); await p.waitForFunction(() => window.__game, null, { timeout: 90000 });
const shot = n => p.screenshot({ path: `C:/Users/user/Documents/gamejam/shots/${pre}_${n}.png`, timeout: 120000 });
const out = [];
const L = (k, v) => out.push(k + ': ' + (typeof v === 'string' ? v : JSON.stringify(v)));
// raw touch via CDP so pointer events are real touch pointers
const cdp = await ctx.newCDPSession(p);
const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map((q, i) => ({ x: q[0], y: q[1], id: q[2] ?? i })) });
const tap = async (x, y, ms = 60) => { await touch('touchStart', [[x, y, 7]]); await p.waitForTimeout(ms); await touch('touchEnd', []); await p.waitForTimeout(80); };
const center = async sel => p.evaluate(s => { const r = document.querySelector(s).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, sel);
const run = n => p.evaluate(n => window.__game.step(n), n);
const state = () => p.evaluate(() => ({ step: window.__game.S.step, practice: window.__game.S.practice, area: window.__game.area, items: window.__game.S.items, inDlg: window.__game.ui.D.active }));
await p.evaluate(() => { window.__paused = true; });
// title: tap the canvas to start (title-only behaviour)
const sb = await center('#bStart'); await tap(...sb); await run(5); L('after tapping Start', await p.evaluate(() => window.__game.mode));
await shot('1_start');
// jump to the elder inside the house and use the real [E] button
await p.evaluate(() => { const g = window.__game; g.goto('house', 'enter'); g.S.flags.entered = true; g.tp(201, -2.2); g.step(30); });
await p.evaluate(() => window.__game.step(5));
const ctxE = await center('#bCtx'); await tap(...ctxE); await run(2);
const talk = async () => { for (let i = 0; i < 12; i++) { if (!(await state()).inDlg) break; const d = await center('#dlg2'); await tap(d[0], d[1] - 30); await run(3); } await run(60); };
await talk(); L('after elder talk (touch [E] + tap-to-advance)', await state());
// onto the mat; the three silat buttons by real touch
await p.evaluate(() => { window.__game.tp(200, 0); window.__game.step(20); });
await shot('2_practice_pulse');
const bT = await center('#bTang'), bP = await center('#bPuk'), bS = await center('#bSep');
L('pulse on', await p.evaluate(() => [...document.querySelectorAll('#acts button')].map(b => b.id + ':' + b.classList.contains('pulse')).join(' ')));
await tap(...bT); await run(40); L('after TANGKIS tap', (await state()).practice);
L('pulse on', await p.evaluate(() => [...document.querySelectorAll('#acts button')].map(b => b.id + ':' + b.classList.contains('pulse')).join(' ')));
await tap(...bP); await run(40); L('after PUKULAN tap', (await state()).practice);
await tap(...bS); await run(40); L('after SEPAK tap', (await state()).practice);
await p.waitForTimeout(1200); await run(10); await talk(); L('step after practice', (await state()).step);
// joystick + silat at the same time (multi-touch): hold the joystick on the left, tap a button on the right
const before = await p.evaluate(() => [window.__game.P.x, window.__game.P.z]);
await touch('touchStart', [[80, h - 90, 1]]);
await touch('touchMove', [[80, h - 90 - 60, 1]]);   // push up (north)
await run(30);
await touch('touchStart', [[80, h - 150, 1], [bP[0], bP[1], 2]]); await p.waitForTimeout(60);
await touch('touchEnd', [[80, h - 150, 1]]); await p.waitForTimeout(60);
const mid = await p.evaluate(() => [window.__game.P.x, window.__game.P.z]);
L('joystick moved hero (z decreased)', { before, mid, moved: mid[1] < before[1] - .3 });
await touch('touchEnd', []); await run(5);
await shot('3_joystick');
console.log(out.join('\n')); console.log(errs.join('\n') || 'no page errors'); await b.close();
