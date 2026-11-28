import { createRequire } from 'module';
const require = createRequire('C:/Users/user/.claude/skills/teardown/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch({ executablePath: 'C:/Users/user/AppData/Local/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-win64/chrome-headless-shell.exe', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 480, height: 270 } });
const errs = []; p.on('pageerror', e => errs.push('PAGEERR ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text()); });
await p.goto('http://localhost:8124/index.html?scale=0.25'); await p.waitForFunction(() => window.__game, null, { timeout: 60000 });
const log = [];
const R = await p.evaluate(async () => {
  window.__paused = true; const g = window.__game, S = g.S, I = 200, out = [];
  const L = (k, v) => out.push(k + ': ' + (typeof v === 'string' ? v : JSON.stringify(v)));
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const talk = async (n = 40) => { for (let i = 0; i < n && g.ui.D.active; i++) { const l = g.ui.D.lines[g.ui.D.i]; if (l && l.choices) { const right = l.choices.findIndex(c => c.fx && c.fx.right); g.press(String((right < 0 ? 0 : right) + 1)); } else g.press('e'); g.step(2); await sleep(0); } await sleep(0); g.step(70); };
  
  const at = (x, z) => { g.tp(x, z); g.step(3); };
  const wait = n => g.step(n);
  const dlgCount = () => g.ui.D.active;
  L('mode0', g.mode);
  // ---- start fresh ----
  g.start(false); wait(30); L('start area (should be kampung)', g.area); L('objective', document.getElementById('objective').innerText.split(String.fromCharCode(10))[0]); g.goto('house','enter'); g.S.flags.entered = true; wait(10); L('step', S.step);
  // ---- Mission 1 ----
  at(I + 1.0, -2.2); g.press('e'); wait(2); await talk(); L('after elder intro step', S.step); L('practice active', g.quest.practice.active);
  // try leaving early through the doorway
  at(I, 4.15); wait(5); g.hold('s', 1); wait(40); g.hold('s', 0); wait(10); L('early exit blocked (still house?)', g.area); await talk(); 
  // practice: tangkis, pukulan, sepak on the mat
  at(I, 0); g.press(' '); wait(35); L('practice after SPACE', S.practice);
  g.hold('w', 1); g.press(' '); wait(3); g.hold('w', 0); wait(35); L('practice after W+SPACE', S.practice);
  g.hold('a', 1); g.press(' '); wait(3); g.hold('a', 0); wait(35); L('practice after A+SPACE', S.practice); await sleep(1000); wait(10); await talk(); L('step after practice', S.step);
  // chest
  at(I - 2.6, -3.0); g.press('e'); wait(2); await talk(); L('has songket', S.items.includes('songket')); L('step after chest', S.step);
  // leave without salam -> elder calls back
  at(I, 4.15); g.hold('s', 1); wait(40); g.hold('s', 0); wait(10); L('left w/o salam, area', g.area); await talk();
  // salam
  at(I + 1.0, -2.2); g.press('e'); wait(2); await talk(); L('step after salam', S.step); L('customs', S.customs);
  // exit house, walk out yard to port
  at(I, 4.2); g.hold('s', 1); wait(60); g.hold('s', 0); wait(60); L('area after house exit', g.area);
  g.tp(0, 14.8); g.hold('s', 1); wait(30); g.hold('s', 0); wait(70); L('area after yard exit', g.area); L('step at port', S.step);
  // ---- Mission 2: port ----
  at(-10, 2.3); g.press('e'); wait(2); await talk(); L('cn gave benang', S.items.includes('benang'));
  at(10, 2.3); L('pre-gu1', { active: g.ui.D.active, step: S.step, near: g.areas.port.interactables.filter(i => { const x = i.pos ? i.pos.x : i.x, z = i.pos ? i.pos.z : i.z; return Math.hypot(g.P.x - x, g.P.z - z) < i.r; }).map(i => i.id), fadeBusy: g.mode }); g.press('e'); wait(2); L('post-gu1', { active: g.ui.D.active, line: g.ui.D.lines[0] && g.ui.D.lines[0].ms }); await talk(); L('gu gave lada', { items: [...S.items], flags: { ...S.flags } });
  at(0.4, -13.3); g.press('e'); wait(2); await talk(); L('ar gave attar', { items: [...S.items], flags: { ...S.flags }, active: g.ui.D.active });
  at(10, 2.3); L('pre-gu2', { active: g.ui.D.active, kit: g.ui.kitabOpen(), fade: g.A && 0, flags: { ...S.flags }, items: [...S.items], area: g.area, P: [g.P.x, g.P.z], pend: Object.keys(g.pressed) }); g.press('e'); wait(2); L('post-press', { active: g.ui.D.active, line: g.ui.D.lines[0] && g.ui.D.lines[0].ms }); await talk(); L('gu_done', !!S.flags.gu_done); await sleep(300); wait(5); await talk(); L('kotak snatched (not held)', !S.items.includes('kotak'));
  wait(20); L('thief active', g.areas.port.thief.active);
  // chase: follow the thief and use silat when close
  let caught = false; for (let i = 0; i < 1500 && !caught; i++) { const th = g.areas.port.thief; if (!th.active) { caught = true; break; } const d = Math.hypot(g.P.x - th.pos.x, g.P.z - th.pos.z); if (d > 2.2) { g.tp(th.pos.x - 1.4, th.pos.z - 1.4); } if (d < 2.8) { g.press(' '); wait(2); await sleep(400); } wait(2); }
  wait(40); await talk(); L('thief caught', !g.areas.port.thief.active && !!S.flags.thief_done); L('has kotak again', S.items.includes('kotak')); wait(100); await talk(); L('step after port', S.step);
  // early exit check for the hill is by quest step; now exit east
  g.tp(20.4, 5); g.hold('d', 1); wait(30); g.hold('d', 0); wait(70); L('area', g.area); L('step', S.step);
  // ---- Mission 3: hill ----
  const gd = g.areas.hill.guide;
  for (let k = 0; k < 6; k++) { if (gd.done) break; g.tp(gd.pos.x, gd.pos.z); wait(6); }
  L('fireflies', S.fireflies); L('guide done', gd.done); await sleep(2200); wait(10); await talk(80); L('legend heard', S.legends); L('flag legend_done', !!S.flags.legend_done);
  at(0, -15.0); g.press('e'); wait(2); await talk(); L('has daun', S.items.includes('daun')); L('step', S.step);
  L('hill pos before exit', [g.P.x, g.P.z]); g.tp(3, -17.8); g.hold('w', 1); wait(30); g.hold('w', 0); L('hill pos after walk', [+g.P.x.toFixed(2), +g.P.z.toFixed(2)]); wait(70); L('area', g.area);
  // ---- Mission 4: istana ----
  // early hall attempt (before bendahara)
  g.tp(0, -3.0); g.hold('w', 1); wait(20); g.hold('w', 0); wait(10); await talk(); L('hall blocked before Bendahara', g.area);
  at(4.4 - 1.2, 2.4); g.press('e'); wait(2); await talk(); L('step after bendahara', S.step);
  g.tp(0, -3.0); g.hold('w', 1); wait(20); g.hold('w', 0); wait(10); await talk(); L('hall blocked w/o shoes', g.area);
  at(-3.1, 1.2); g.press('e'); wait(2); await talk(); L('shoes flag', !!S.flags.shoes); for (let i = 0; i < 10; i++) { wait(60); await sleep(50); } await talk(); L('called flag', !!S.flags.called); L('step', S.step);
  g.tp(0, -3.0); g.hold('w', 1); wait(30); g.hold('w', 0); wait(80); L('area', g.area);
  // hall: running warning
  g.tp(300, 6); g.hold('shift', 1); wait(5); g.hold('shift', 0); wait(10); L('warn customs', S.customs);
  at(300, -5.0); g.press('e'); wait(2); await talk(40); wait(60); L('step end', S.step); L('ending open', g.ui.endingOpen());
  L('words', S.words.length); L('customs', S.customs); L('secrets', S.secrets); L('time s', Math.round(S.elapsed));
  return out;
});
console.log(R.join('\n')); console.log(errs.slice(0, 8).join('\n') || 'no page errors');
await p.screenshot({ path: 'C:/Users/user/Documents/gamejam/shots/s2_end.png', timeout: 120000 });
await b.close();
