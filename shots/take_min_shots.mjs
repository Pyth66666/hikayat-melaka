import { createRequire } from 'module';
const require = createRequire('C:/Users/user/.claude/skills/teardown/package.json');
const { chromium } = require('playwright');

const b = await chromium.launch({
  executablePath: 'C:/Users/user/AppData/Local/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-win64/chrome-headless-shell.exe',
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
});

async function capture(w, h, isMob, outName, setupFn) {
  const ctx = await b.newContext({
    viewport: { width: w, height: h },
    ...(isMob ? { isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148' } : {})
  });
  const p = await ctx.newPage();
  await p.goto('http://localhost:8124/index.html?scale=0.5');
  await p.waitForFunction(() => window.__game, null, { timeout: 90000 });
  await p.evaluate(setupFn);
  await p.waitForTimeout(600);
  await p.screenshot({ path: `C:/Users/user/Documents/gamejam/shots/${outName}.png`, timeout: 120000 });
  console.log('Saved', outName);
  await ctx.close();
}

// 1. Desktop screenshots (1280x720)
// Kampung: start of game outside (shows area card, hero, firefly, clean world)
await capture(1280, 720, false, 'min_desk_kampung', () => {
  window.__paused = true;
  const g = window.__game;
  g.start(false);
  g.step(30);
});

// House: inside house with elder
await capture(1280, 720, false, 'min_desk_house', () => {
  window.__paused = true;
  const g = window.__game;
  g.start(false);
  g.goto('house', 'enter');
  g.S.flags.entered = true;
  g.step(30);
});

// Port: port showing wooden signpost, clean market stalls, firefly companion
await capture(1280, 720, false, 'min_desk_port', () => {
  window.__paused = true;
  const g = window.__game;
  g.start(false);
  g.S.step = 5;
  g.goto('port', 'kampung');
  g.tp(0, 8);
  g.step(40);
});

// Hill: hill path, mist, fireflies
await capture(1280, 720, false, 'min_desk_hill', () => {
  window.__paused = true;
  const g = window.__game;
  g.start(false);
  g.S.step = 7;
  g.goto('hill', 'port');
  g.tp(-5, 4);
  g.step(40);
});

// Istana: courtyard showing shoe spot pad and palace
await capture(1280, 720, false, 'min_desk_istana', () => {
  window.__paused = true;
  const g = window.__game;
  g.start(false);
  g.S.step = 9;
  g.goto('istana', 'hill');
  g.tp(0, 8);
  g.step(40);
});

// 2. Mobile screenshots
// Mobile landscape outside (joystick only, no combat clutter)
await capture(844, 390, true, 'min_mob_land_kampung', () => {
  window.__paused = true;
  const g = window.__game;
  g.start(false);
  g.step(40);
});

// Mobile landscape combat (during practice, silat buttons active & pulsing)
await capture(844, 390, true, 'min_mob_land_combat', () => {
  window.__paused = true;
  const g = window.__game;
  g.start(false);
  g.goto('house', 'enter');
  g.S.flags.entered = true;
  g.S.step = 1;
  g.quest.practice.active = true;
  g.tp(200, 0);
  g.step(30);
});

// Mobile portrait outside
await capture(390, 844, true, 'min_mob_port_kampung', () => {
  window.__paused = true;
  const g = window.__game;
  g.start(false);
  g.step(40);
});

// Mobile portrait inside house
await capture(390, 844, true, 'min_mob_port_house', () => {
  window.__paused = true;
  const g = window.__game;
  g.start(false);
  g.goto('house', 'enter');
  g.S.flags.entered = true;
  g.step(40);
});

console.log('All min shots captured!');
await b.close();
