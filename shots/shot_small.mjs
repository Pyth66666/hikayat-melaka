import {createRequire} from 'module';
const require=createRequire('C:/Users/user/.claude/skills/teardown/package.json');
const {chromium}=require('playwright');
const b=await chromium.launch({executablePath:'C:/Users/user/AppData/Local/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-win64/chrome-headless-shell.exe',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:640,height:360}});
const logs=[];p.on('console',m=>logs.push(m.type()+': '+m.text()));p.on('pageerror',e=>logs.push('PAGEERR '+e.message));
await p.goto('http://localhost:8124/index.html');await p.waitForTimeout(15000);
await p.screenshot({timeout:120000,path:'C:/Users/user/Documents/gamejam/shots/small.png'});
console.log(logs.slice(0,15).join('\n'));await b.close();
