// Plays the whole game from a NEW GAME to the ending, steering ONLY by the guide arrow's direction (guide.state.dir),
// using the same inputs a player has (keyboard keys, or the real touch joystick + buttons). Records every phase and where the arrow led.
// usage: node follow.mjs keyboard | node follow.mjs touch <w> <h>
import { createRequire } from 'module';
const require = createRequire('C:/Users/user/.claude/skills/teardown/package.json');
const { chromium } = require('playwright');
const mode = process.argv[2] || 'keyboard', W = +process.argv[3] || 844, H = +process.argv[4] || 390;
const touch = mode === 'touch';
const b = await chromium.launch({ executablePath: 'C:/Users/user/AppData/Local/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-win64/chrome-headless-shell.exe', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: { width: W, height: H }, ...(touch ? { isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148' } : {}) });
const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto('http://localhost:8124/index.html?scale=0.3'); await p.waitForFunction(() => window.__game, null, { timeout: 90000 });
const cdp = touch ? await ctx.newCDPSession(p) : null;
await p.exposeFunction('touchEv', (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(q => ({ x: q[0], y: q[1], id: q[2] })) }));
const T0 = Date.now();
const res = await p.evaluate(async ({ touch, W, H }) => {
  window.__paused = true; const g = window.__game, S = g.S, log = [], sleep = ms => new Promise(r => setTimeout(r, ms));
  const L = (m) => log.push(m);
  // ---- input layer: keyboard keys or real touch joystick ----
  const rect = s => document.querySelector(s).getBoundingClientRect();
  const ctr = s => { const r = rect(s); return [r.x + r.width / 2, r.y + r.height / 2]; };
  let joyDown = false; const JC = [90, H - 110];
  async function steer(dx, dz, run = false, power = 1) {
    if (!touch) { g.hold('w', dz < -.2); g.hold('s', dz > .2); g.hold('a', dx < -.1); g.hold('d', dx > .1); g.hold('shift', run); return; }
    const m = Math.hypot(dx, dz) || 1, r = (run ? 58 : 34) * power;
    const pts = [[JC[0], JC[1], 1]], mv = [[JC[0] + dx / m * r, JC[1] + dz / m * r, 1]];
    if (!joyDown) { await window.touchEv('touchStart', pts); joyDown = true; }
    await window.touchEv('touchMove', mv);
  }
  async function release() { if (!touch) { ['w', 'a', 's', 'd', 'shift'].forEach(k => g.hold(k, false)); return; } if (joyDown) { await window.touchEv('touchEnd', []); joyDown = false; } }
  async function tapBtn(sel) { const c = ctr(sel); await window.touchEv('touchStart', [[c[0], c[1], 9]]); await sleep(40); await window.touchEv('touchEnd', []); await sleep(40); }
  const press = async k => { if (touch) await tapBtn('#bCtx'); else g.press(k); };
  const silat = async kind => { kind = Math.max(0, Math.min(2, kind | 0)); if (touch) await tapBtn(['#bTang', '#bPuk', '#bSep'][kind]); else { if (kind === 1) g.hold('w', true); if (kind === 2) g.hold('a', true); g.press(' '); g.step(1); g.hold('w', false); g.hold('a', false); } };
  async function talk(max = 60) { for (let i = 0; i < max && g.ui.D.active; i++) { const l = g.ui.D.lines[g.ui.D.i]; if (l && l.choices) { const ri = l.choices.findIndex(c => c.fx && c.fx.right); g.press(String((ri < 0 ? 0 : ri) + 1)); } else if (touch) { const c = ctr('#dlg2'); await window.touchEv('touchStart', [[c[0], c[1] - 20, 8]]); await sleep(20); await window.touchEv('touchEnd', []); } else g.press('e'); g.step(3); await sleep(8); } await sleep(40); g.step(40); }
  const phases = []; let guard = 0;
  const near = () => { const s = g.guide.state; return s.dest && s.final && s.dist < (s.dest.r || 2) - .15 && s.dest.id !== 'firefly'; };
  // wait helper that lets timers (setTimeout-driven beats) fire
  const idle = async (n) => { for (let i = 0; i < n; i++) { g.step(12); await sleep(20); } };
  g.start(false); g.step(30); await idle(2);
  L('start: area=' + g.area + ' phase=' + g.quest.phase());
  if (!touch) { /* title -> game already started via API (same as pressing Start) */ }
  let last = '', stuck = 0;
  while (guard++ < 9000) {
    if (S.step >= 11 && g.ui.endingOpen()) break;
    g.step(6); await sleep(0);
    if (g.ui.D.active) { await release(); await talk(); continue; }
    const ph = g.quest.phase(); const s = g.guide.state;
    if (ph !== last) { phases.push({ phase: ph, area: g.area, dest: s.dest ? [+s.dest.x.toFixed(1), +s.dest.z.toFixed(1), s.dest.final ? 'target' : 'exit ' + (s.dest.exit || '')] : null, dist: +s.dist.toFixed(1), shown: s.shown }); last = ph; stuck = 0; }
    stuck++;
    if (stuck > 1400) { L('STUCK at phase ' + ph + ' in ' + g.area + ' pos=' + [g.P.x.toFixed(1), g.P.z.toFixed(1)] + ' dest=' + JSON.stringify(s.dest) + ' dir=' + s.dir.map(v => +v.toFixed(2))); break; }
    const dest = s.dest; if (!dest) { await release(); g.step(30); await sleep(10); continue; }
    // ---- at the target? do what the objective says ----
    if (near()) {
      await release(); g.step(8);
      if (ph === 'practice') { const k = g.quest.practice.i; await silat(k); g.step(45); await sleep(30); continue; }
      if (ph === 'thief') { await silat(0); g.step(30); await sleep(300); continue; }
      if (ph === 'wait_call') { await idle(40); continue; }
      await press('e'); g.step(3); await sleep(10); continue;
    }
    if (ph === 'thief' && !near()) { /* chase: keep following the arrow, it points at the thief */ }
    // ---- follow the arrow ----
    const d = s.dir, running = s.dist > 14 && g.area !== 'balairung';
    if (s.dist < 3.2 && dest.final && !touch) { g.hold('shift', false); }
    await steer(d[0], d[1], running, s.dist < 3.2 && dest.final ? .55 : 1);
    if (ph === 'wait_call') { await release(); await idle(10); }
  }
  await release();
  L('ended: step=' + S.step + ' ending=' + g.ui.endingOpen() + ' elapsed(s)=' + Math.round(S.elapsed));
  return { log, phases, step: S.step, ending: g.ui.endingOpen(), words: S.words.length, customs: S.customs, secrets: S.secrets, fps: g.fps };
}, { touch, W, H });
const secs = Math.round((Date.now() - T0) / 1000);
console.log('MODE', mode, W + 'x' + H, 'wall-clock', secs + 's');
res.log.forEach(l => console.log(l));
res.phases.forEach(x => console.log(JSON.stringify(x)));
console.log(JSON.stringify({ step: res.step, ending: res.ending, words: res.words, customs: res.customs.length, secrets: res.secrets.length }));
console.log(errs.join('\n') || 'no page errors'); await b.close();
