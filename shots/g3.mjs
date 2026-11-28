import { createRequire } from 'module';
const require = createRequire('C:/Users/user/.claude/skills/teardown/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch({ executablePath: 'C:/Users/user/AppData/Local/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-win64/chrome-headless-shell.exe', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: { width: 844, height: 390 } }); const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto('http://localhost:8124/index.html?scale=0.3'); await p.waitForFunction(() => window.__game);
const R = await p.evaluate(async () => {
  window.__paused = true; const g = window.__game, S = g.S, out = {}, toast = () => document.getElementById('toast2'), tx = () => toast().style.display === 'block' ? toast().innerText.replace(/\n/g, ' / ') : '';
  const set = (area, spawn, step, flags, items) => { g.start(false); g.step(2); Object.keys(S.flags).forEach(k => delete S.flags[k]); Object.assign(S.flags, { entered: true, ...flags }); S.items.length = 0; S.items.push(...(items || [])); S.step = step; g.goto(area, spawn); g.step(3); toast().style.display = 'none'; };
  const idle = (secs) => { const before = tx(); let got = ''; for (let i = 0; i < secs * 60; i++) { g.step(1); if (!got && tx().startsWith('Petunjuk')) { got = tx(); out._at = (i / 60).toFixed(1) + 's'; break; } } return got; };
  set('house', 'enter', 2, {}, []); out.chestStep = { phase: g.quest.phase(), hint: idle(44) }; const t1 = out._at; out.chestStep.after44sNoHint = out.chestStep.hint === ''; out.chestStep.hint = idle(3); out.chestStep.hintAt = out._at;
  set('port', 'kampung', 5, {}, ['songket']); g.tp(0, 8); out.cnStep = { phase: g.quest.phase(), early: idle(44) === '' ? 'none at 44s (correct)' : 'EARLY', hint: idle(3) };
  set('istana', 'hill', 9, { shoes: false }, []); out.shoesStep = { phase: g.quest.phase(), early: idle(44) === '' ? 'none at 44s (correct)' : 'EARLY', hint: idle(3) };
  // progress resets the timer
  set('house', 'enter', 2, {}, []); idle(30); S.items.push('songket'); S.step = 3; idle(30); out.progressReset = tx() === '' ? 'timer reset on progress (no hint 60s total)' : 'FAILED';
  return out;
});
console.log(JSON.stringify(R, null, 1)); console.log(errs.join('\n') || 'no page errors'); await b.close();
