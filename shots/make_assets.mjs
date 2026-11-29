import { createRequire } from 'module';
const require = createRequire('C:/Users/user/.claude/skills/teardown/package.json');
const { chromium } = require('playwright');
const fs = require('fs');

const b = await chromium.launch({
  executablePath: 'C:/Users/user/AppData/Local/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-win64/chrome-headless-shell.exe',
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
});

// 1. Cover: 1360x850
{
  const p = await b.newPage({ viewport: { width: 1360, height: 850 } });
  await p.goto('http://localhost:8124/index.html?scale=0.5');
  await p.waitForFunction(() => window.__game, null, { timeout: 90000 });
  // Start game in kampung, step forward a bit
  await p.evaluate(() => {
    window.__paused = true;
    const g = window.__game;
    g.start(false);
    g.step(60);
  });
  await p.waitForTimeout(600);
  await p.screenshot({ path: 'C:/Users/user/Documents/gamejam/cover.png', timeout: 120000 });
  console.log('Cover created:', fs.statSync('C:/Users/user/Documents/gamejam/cover.png').size, 'bytes');
  await p.close();
}

// 2. Icon: 512x512 square focusing on the title / hero
{
  const p = await b.newPage({ viewport: { width: 512, height: 512 } });
  await p.goto('http://localhost:8124/index.html?scale=0.5');
  await p.waitForFunction(() => window.__game, null, { timeout: 90000 });
  await p.evaluate(() => {
    window.__paused = true;
    const g = window.__game;
    g.start(false);
    g.step(45);
  });
  await p.waitForTimeout(600);
  await p.screenshot({ path: 'C:/Users/user/Documents/gamejam/icon.png', timeout: 120000 });
  console.log('Icon created:', fs.statSync('C:/Users/user/Documents/gamejam/icon.png').size, 'bytes');
  await p.close();
}

await b.close();
