// usage: node gshot.mjs <w> <h> <out> "<js>"   (desktop or mobile emulation via env M=1)
import { createRequire } from 'module';
const require = createRequire('C:/Users/user/.claude/skills/teardown/package.json');
const { chromium } = require('playwright');
const [w, h, out, js] = [+process.argv[2], +process.argv[3], process.argv[4], process.argv[5]];
const mobile = !!process.env.M;
const b = await chromium.launch({ executablePath: 'C:/Users/user/AppData/Local/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-win64/chrome-headless-shell.exe', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: { width: w, height: h }, ...(mobile ? { isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148' } : {}) });
const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto('http://localhost:8124/index.html?scale=0.5'); await p.waitForFunction(() => window.__game, null, { timeout: 90000 });
const r = await p.evaluate(`(async () => { window.__paused = true; const g = window.__game; ${js} })()`);
if (r !== undefined) console.log('R:', JSON.stringify(r));
await p.waitForTimeout(400); await p.screenshot({ path: 'C:/Users/user/Documents/gamejam/shots/' + out + '.png', timeout: 120000 });
console.log(errs.join('\n') || 'no page errors'); await b.close();
