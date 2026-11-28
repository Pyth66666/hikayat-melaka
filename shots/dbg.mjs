import { createRequire } from 'module';
const require = createRequire('C:/Users/user/.claude/skills/teardown/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch({ executablePath: 'C:/Users/user/AppData/Local/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-win64/chrome-headless-shell.exe', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 320, height: 180 } });
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto('http://localhost:8124/index.html?scale=0.25'); await p.waitForFunction(() => window.__game);
console.log(JSON.stringify(await p.evaluate(async () => {
  const g = window.__game, S = g.S, out = {}; const sleep = ms => new Promise(r => setTimeout(r, ms));
  const talk = async () => { for (let i = 0; i < 40 && g.ui.D.active; i++) { const l = g.ui.D.lines[g.ui.D.i]; if (l && l.choices) g.press('1'); else g.press('e'); g.step(2); await sleep(0); } await sleep(0); g.step(20); };
  g.start(false); g.step(5); S.step = 5; S.items.push('benang'); g.goto('port', 'kampung'); g.step(5);
  const at = (x, z) => { g.tp(x, z); g.step(3); };
  at(10, 2.3); g.press('e'); g.step(2); await talk(); out.afterGu0 = { flags: { ...S.flags }, items: [...S.items] };
  at(0.4, -13.3); g.press('e'); g.step(2); await talk(); out.afterAr = { flags: { ...S.flags }, items: [...S.items] };
  at(10, 2.3); out.nearest = g.areas.port.interactables.filter(i => { const x = i.pos ? i.pos.x : i.x, z = i.pos ? i.pos.z : i.z; return Math.hypot(g.P.x - x, g.P.z - z) < i.r; }).map(i => i.id);
  g.press('e'); g.step(2); out.dlgActive = g.ui.D.active; out.line = g.ui.D.lines[0] && g.ui.D.lines[0].ms; await talk(); out.afterGu1 = { flags: { ...S.flags }, items: [...S.items], thief: g.areas.port.thief.active };
  return out;
}), null, 1)); console.log(errs.join('\n') || 'no errors'); await b.close();
