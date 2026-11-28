// ---- canvas / grid ----
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
const CW=8,CH=12,TW=6,TH=4,TPX=TW*CW,TPY=TH*CH; // tile = 6x4 chars = 48x48px
let W,H,cols,rows;
function resize(){W=cv.width=innerWidth;H=cv.height=innerHeight;cols=Math.ceil(W/CW)+2;rows=Math.ceil(H/CH)+2}
addEventListener('resize',resize);resize();

// ---- noise ----
function h2(x,y){let n=Math.imul(x|0,374761393)+Math.imul(y|0,668265263);n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296}
function vn(x,y){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,a=xf*xf*(3-2*xf),b=yf*yf*(3-2*yf);
 return h2(xi,yi)*(1-a)*(1-b)+h2(xi+1,yi)*a*(1-b)+h2(xi,yi+1)*(1-a)*b+h2(xi+1,yi+1)*a*b}
const clamp=(v,a,b)=>v<a?a:v>b?b:v;

// ---- glyph atlas: pre-rendered coloured characters, drawn with drawImage ----
const atlas=new Map();
function glyph(ch,r,g,b){
 r=clamp(r|0,0,255)>>4;g=clamp(g|0,0,255)>>4;b=clamp(b|0,0,255)>>4;
 const k=(ch.charCodeAt(0)<<12)|(r<<8)|(g<<4)|b;
 let c=atlas.get(k);
 if(!c){c=document.createElement('canvas');c.width=CW;c.height=CH;const x=c.getContext('2d');
  x.font="bold 11px monospace";x.textBaseline="top";x.fillStyle=`rgb(${r*17},${g*17},${b*17})`;x.fillText(ch,0,1);atlas.set(k,c)}
 return c}
function put(ch,px,py,r,g,b){ctx.drawImage(glyph(ch,r,g,b),Math.round(px),Math.round(py))}

// soft additive light
function glow(x,y,rad,c,a){const g=ctx.createRadialGradient(x,y,0,x,y,rad);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(1,`rgba(${c},0)`);ctx.fillStyle=g;ctx.fillRect(x-rad,y-rad,rad*2,rad*2)}

// ---- input ----
const keys={},pressed={};let joy=null;
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(!keys[k])pressed[k]=1;keys[k]=1;if([' ','arrowup','arrowdown','arrowleft','arrowright'].includes(k))e.preventDefault()});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=0);
cv.addEventListener('pointerdown',e=>{joy={sx:e.clientX,sy:e.clientY,dx:0,dy:0}});
cv.addEventListener('pointermove',e=>{if(joy){joy.dx=e.clientX-joy.sx;joy.dy=e.clientY-joy.sy}});
addEventListener('pointerup',()=>joy=null);
document.getElementById('bA').addEventListener('pointerdown',e=>{e.stopPropagation();pressed['j']=1});
document.getElementById('bE').addEventListener('pointerdown',e=>{e.stopPropagation();pressed['e']=1});
function axis(){
 let x=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),y=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0);
 if(joy){const m=Math.hypot(joy.dx,joy.dy);if(m>10){x=joy.dx/Math.max(m,45);y=joy.dy/Math.max(m,45)}}
 const m=Math.hypot(x,y);if(m>1){x/=m;y/=m}return{x,y}}
