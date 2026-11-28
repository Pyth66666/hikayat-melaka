// usage: node tour.mjs  -> screenshots of each area & key moment into shots/
import { createRequire } from 'module';
const require = createRequire('C:/Users/user/.claude/skills/teardown/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch({ executablePath: 'C:/Users/user/AppData/Local/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-win64/chrome-headless-shell.exe', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 960, height: 540 } });
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto('http://localhost:8124/index.html'); await p.waitForFunction(() => window.__game, null, { timeout: 60000 });
const shot = async (name, js) => { if (js) await p.evaluate(js); await p.waitForTimeout(2500); await p.screenshot({ path: `C:/Users/user/Documents/gamejam/shots/${name}.png`, timeout: 120000 }); console.log('shot', name); };
const pre = `window.__paused = false; const g = window.__game;`;
const jobs = JSON.parse(process.argv[2]);
await p.evaluate("window.__game.start(false)");
for (const [name, js] of jobs) await shot(name, pre + js);
console.log(errs.join('\n') || 'no page errors'); await b.close();
