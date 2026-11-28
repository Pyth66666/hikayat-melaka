// usage: node cap.mjs <port> <out.png> <w> <h> "<js to evaluate first>" [query]
import { createRequire } from 'module';
const require = createRequire('C:/Users/user/.claude/skills/teardown/package.json');
const { chromium } = require('playwright');
const [port, out, w, h, js = '', query = ''] = process.argv.slice(2);
const b = await chromium.launch({
  executablePath: 'C:/Users/user/AppData/Local/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-win64/chrome-headless-shell.exe',
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
});
const p = await b.newPage({ viewport: { width: +w, height: +h } });
const logs = [];
p.on('console', m => logs.push(m.type() + ': ' + m.text()));
p.on('pageerror', e => logs.push('PAGEERR ' + e.message));
await p.goto(`http://localhost:${port}/index.html${query}`);
await p.waitForFunction(() => window.__game, null, { timeout: 60000 });
if (js) { const r = await p.evaluate(js); if (r !== undefined) console.log('EVAL:', JSON.stringify(r)); }
await p.waitForTimeout(4000);
await p.screenshot({ path: out, timeout: 120000 });
const fps = await p.evaluate(() => document.getElementById('hud').textContent);
console.log('HUD:', fps.replace(/\n/g, ' | '));
console.log(logs.slice(0, 10).join('\n'));
await b.close();
