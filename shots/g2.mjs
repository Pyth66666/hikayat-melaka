import { createRequire } from 'module';
const require = createRequire('C:/Users/user/.claude/skills/teardown/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch({ executablePath: 'C:/Users/user/AppData/Local/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-win64/chrome-headless-shell.exe', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: { width: 844, height: 390 } }); const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto('http://localhost:8124/index.html?scale=0.3'); await p.waitForFunction(() => window.__game);
const R = await p.evaluate(async () => {
  window.__paused = true; const g = window.__game, S = g.S, out = {}, sleep = ms => new Promise(r => setTimeout(r, ms));
  const st = () => { const s = g.guide.state; return { phase: g.quest.phase(), area: g.area, dest: s.dest && [+s.dest.x.toFixed(1), +s.dest.z.toFixed(1), s.dest.final ? 'target:' + s.dest.id : 'exit:' + s.dest.exit], shown: s.shown }; };
  // -- cross-area routing for several (area, phase) pairs: arrow must point at the NEXT exit, then at the target --
  const probe = (area, spawn, step, flags, items) => { g.start(false); g.step(2); Object.keys(S.flags).forEach(k => delete S.flags[k]); Object.assign(S.flags, { entered: true, ...flags }); S.items.length = 0; S.items.push(...(items || [])); S.step = step; g.goto(area, spawn); g.step(4); return st(); };
  out.route = {
    'kampung, going to port': probe('kampung', 'start', 4, {}, ['songket']),
    'house, going to port': probe('house', 'enter', 4, {}, ['songket']),
    'port, going to hill': probe('port', 'kampung', 6, { port_done: true, thief_done: true }, ['songket']),
    'hill, going to istana': probe('hill', 'port', 8, { legend_done: true }, ['daun']),
    'port, going to istana (2 hops)': probe('port', 'kampung', 8, {}, ['daun']),
    'kampung, going to istana (3 hops)': probe('kampung', 'start', 8, {}, ['daun']),
    'istana, going to sultan': probe('istana', 'hill', 10, { shoes: true, called: true }, []),
    'balairung, sultan': probe('balairung', 'gate', 10, { shoes: true, called: true }, []),
    'istana, bendahara target': probe('istana', 'hill', 8, {}, [])
  };
  // -- hidden states --
  g.start(false); g.step(5); const vis = () => ({ shown: g.guide.state.shown, op: +g.guide.arrow.material.opacity.toFixed(2), markerDisp: document.getElementById('gmark').style.display, edge: document.getElementById('gedge').style.display });
  g.step(40); out.visiblePlaying = vis();
  g.press('j'); g.step(3); g.step(20); out.inKitab = vis(); g.press('j'); g.step(3);
  g.ui.dialogue([{ who: 'x', ms: 'a', en: 'b' }]); g.step(30); out.inDialogue = vis(); g.ui.skip(); g.step(30);
  g.areas.hill.play(2); g.goto('hill', 'port'); g.step(30); out.inWayang = vis(); g.areas.hill.stopPlay();
  g.S.step = 11; g.ui.showEnding({ time: 1, words: '', customs: '', legends: '', secrets: 0 }, {}); g.step(30); out.inEnding = vis(); g.ui.hideEnding();
  return out;
});
console.log(JSON.stringify(R, null, 1)); console.log(errs.join('\n') || 'no page errors'); await b.close();
