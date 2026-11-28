// ---- state ----
let mapId='yard',M=MAPS.yard,t=0;
const P={x:13.5,y:8,fx:0,fy:1,walk:0,atk:0,moving:false};
let fade=0,fadeTo=null,dlg=null,dlgI=0,toast='',toastT=0,cut=0;
const LINES=["Tok Penghulu: Assalamualaikum, anak muda.","Rumah ini sudah berusia seratus tahun.\n(This house is a hundred years old.)","Tiang tinggi jauh dari banjir, atap atap\nmenahan hujan. Tanpa sebatang paku!","Bawalah semangat pendekar. Jaga kampung kita.\n(Carry a warrior's spirit. Guard our village.)"];
const flies=Array.from({length:22},(_,i)=>({x:2+h2(i,1)*24,y:2+h2(i,2)*14,ph:h2(i,3)*9}));
const solidAt=(x,y)=>{const tx=Math.floor(x),ty=Math.floor(y);if(tx<0||ty<0||tx>=M.w||ty>=M.h)return true;return SOLID.has(M.t[ty][tx])};
const blocked=(x,y)=>solidAt(x-.28,y)||solidAt(x+.28,y)||solidAt(x-.28,y-.3)||solidAt(x+.28,y-.3);
function go(map,x,y){fadeTo={map,x,y}}

function update(dt){
 t+=dt;
 if(fadeTo){fade+=dt*4;if(fade>=1){mapId=fadeTo.map;M=MAPS[mapId];P.x=fadeTo.x;P.y=fadeTo.y;fadeTo=null;dlg=null}}
 else if(fade>0)fade=Math.max(0,fade-dt*4);
 toastT-=dt;P.atk-=dt;
 if(dlg){if(pressed.e||pressed[' ']||pressed.j||pressed.enter){dlgI++;if(dlgI>=LINES.length)dlg=null}return}
 const a=axis(),sp=(keys.shift?5.5:3.6);
 P.moving=Math.hypot(a.x,a.y)>.05;
 if(P.moving){P.fx=a.x;P.fy=a.y;P.walk+=dt*9;
  const nx=P.x+a.x*sp*dt,ny=P.y+a.y*sp*dt;
  if(!blocked(nx,P.y))P.x=nx;if(!blocked(P.x,ny))P.y=ny}
 const tx=Math.floor(P.x),ty=Math.floor(P.y-.1);
 if(!fadeTo){const c=M.t[ty]&&M.t[ty][tx];
  if(mapId==='yard'&&c==='D')go('house',6.9,8.3);
  if(mapId==='house'&&c==='X')go('yard',14,5.2)}
 if(pressed.j||pressed[' ']){if(P.atk<=0){P.atk=.3;cutGrass()}}
 if(pressed.e){ // talk / inspect
  if(mapId==='house'&&Math.hypot(P.x-6.5,P.y-3.1)<2.4){dlg=1;dlgI=0}
  else if(mapId==='house'&&Math.hypot(P.x-11.5,P.y-3.1)<2){toast='Peti kayu berisi kain songket lama.';toastT=3}
  else if(mapId==='yard'&&Math.abs(P.x-14)<2.2&&P.y<6.5){toast='Walk up the steps (naik tangga) to enter.';toastT=3}}
 for(const k in pressed)delete pressed[k];
 for(const f of flies){f.ph+=dt;f.x+=Math.sin(f.ph*1.1)*dt*.6;f.y+=Math.cos(f.ph*.8)*dt*.4}
}
function cutGrass(){
 if(mapId!=='yard')return;
 const dir=Math.abs(P.fx)>Math.abs(P.fy)?{x:Math.sign(P.fx),y:0}:{x:0,y:Math.sign(P.fy)||1};
 for(let s=0;s<=1.6;s+=.4)for(let w=-1;w<=1;w++){
  const x=Math.floor(P.x+dir.x*s+dir.y*w*.6),y=Math.floor(P.y-.4+dir.y*s+dir.x*w*.6);
  if(M.t[y]&&M.t[y][x]===','){M.t[y][x]='.';cut++}}}

// ---- sprite ----
const SPR={
 down:[" _SSS_ "," (SSS) ","  ._.  "," /###\\ ","/|#$#|\\"," |$$$| "," |/ \\| "," _/ \\_ "],
 up:[" _SSS_ "," (SSS) ","  SSS  "," /###\\ ","/|###|\\"," |$$$| "," |/ \\| "," _/ \\_ "],
 side:[" _SSS_ "," (SSS) ","  .o   "," /##\\  ","/|#$|k "," |$$|  "," |/\\|  "," _/\\_  "]};
function spriteCol(row,ch){
 if(ch==='k')return[240,245,255];
 if(row<=1)return[255,205,70];if(row===2)return[230,175,135];
 if(ch==='$')return[245,195,60];
 if(row<=4)return[185,35,60];if(row===5)return[240,190,60];return[70,55,80]}
function drawPlayer(sx,sy){
 let set=SPR.side,flip=false;
 if(Math.abs(P.fy)>Math.abs(P.fx)+.2){set=P.fy<0?SPR.up:SPR.down}else flip=P.fx<0;
 const step=P.moving&&(Math.floor(P.walk)&1);
 const MIR={'/':'\\','\\':'/','(':')',')':'(','[':']',']':'['};
 set.forEach((line,row)=>{
  let L=line;if(step&&row>=6)L=row===6?" |\\ /| ":" _/ \\_ ".split('').reverse().join('');
  for(let k=0;k<L.length;k++){const ch=L[k];if(ch===' ')continue;
   const kk=flip?L.length-1-k:k,c=flip?(MIR[ch]||ch):ch,[r,g,b]=spriteCol(row,ch);
   put(c,sx+(kk-3.5)*CW,sy+(row-7)*CH-(P.moving&&step&&row<6?2:0),r,g,b)}});
 // soft shadow
 ctx.fillStyle="rgba(0,0,0,.35)";ctx.beginPath();ctx.ellipse(sx,sy+CH-2,22,6,0,0,6.3);ctx.fill()
 if(P.atk>0){const k=P.atk/.3,dx=Math.abs(P.fx)>Math.abs(P.fy)?Math.sign(P.fx):0,dy=dx?0:(Math.sign(P.fy)||1);
  for(let i=0;i<14;i++){const p=i/14,ang=(p-.5)*2.4,rr=40+(1-k)*30;
   const px=sx+dx*Math.cos(ang)*rr+dy*Math.sin(ang)*rr,py=sy-30+dy*Math.cos(ang)*rr*.8+dx*Math.sin(ang)*rr*.8;
   put(p>.7?'#':'%',px,py,255,70+p*140,60)}}
}

// ---- render ----
function draw(){
 const night=mapId==='yard'?1:1.15;
 ctx.fillStyle=mapId==='yard'?"#03060d":"#0b0604";ctx.fillRect(0,0,W,H);
 const mapPW=M.w*TPX,mapPH=M.h*TPY;
 let cpx=P.x*TPX-W/2,cpy=P.y*TPY-H/2-20;
 cpx=mapPW<W?-(W-mapPW)/2:clamp(cpx,0,mapPW-W);cpy=mapPH<H?-(H-mapPH)/2:clamp(cpy,0,mapPH-H);
 const g0x=Math.floor(cpx/CW),g0y=Math.floor(cpy/CH),ox=-(cpx-g0x*CW),oy=-(cpy-g0y*CH);
 for(let cy=0;cy<rows;cy++){const gy=g0y+cy,ty=Math.floor(gy/TH);if(ty<0||ty>=M.h)continue;const ly=gy-ty*TH;
  for(let cx=0;cx<cols;cx++){const gx=g0x+cx,tx=Math.floor(gx/TW);if(tx<0||tx>=M.w)continue;
   shade(M,mapId,tx,ty,gx-tx*TW,ly,t,night);
   const ch=OUT[0];if(ch===' ')continue;
   let r=OUT[1],g=OUT[2],b=OUT[3];
   // moonlight vignette + player lantern
   const dx=(cx*CW+ox)-(P.x*TPX-cpx),dy=(cy*CH+oy)-(P.y*TPY-cpy);
   const L=1+Math.max(0,1-Math.hypot(dx,dy)/160)*.5;
   if(mapId==='yard'){b+=14;r*=.85}
   ctx.drawImage(glyph(ch,r*L,g*L,b*L),cx*CW+ox,cy*CH+oy)}}
 const S=(x,y)=>[x*TPX-cpx,y*TPY-cpy];
 // draw player depth-sorted w/ nothing taller than him except palms (drawn in tiles) — good enough
 const[sx,sy]=S(P.x,P.y);drawPlayer(sx,sy);
 // npc elder name
 // lights
 ctx.globalCompositeOperation="lighter";
 if(mapId==='yard'){
  for(const f of flies){const[x,y]=S(f.x,f.y),a=.5+.5*Math.sin(f.ph*4);glow(x,y,20,"255,240,110",.15+.5*a)}
  [[11,3.5],[16,3.5]].forEach(([x,y])=>{const[a,b]=S(x,y);glow(a,b,110,"255,170,60",.35)});
  const[dx,dy]=S(14,3.6);glow(dx,dy,150,"255,150,40",.45);
  const[mx,my]=S(24,2);glow(mx,my,260,"120,150,255",.12)
 }else{
  [[2.5,2.5],[11,7.5],[2.5,7.5],[3.5,1.5],[10.5,1.5]].forEach(([x,y])=>{const[a,b]=S(x,y);glow(a,b,150+Math.sin(t*8+x)*8,"255,170,70",.4)});
  const[ex,ey]=S(P.x,P.y-.5);glow(ex,ey,110,"255,200,120",.12)}
 ctx.globalCompositeOperation="source-over";
 // HUD
 ctx.font="bold 14px monospace";ctx.textBaseline="top";
 const tx=(s,x,y,c)=>{ctx.fillStyle=c;ctx.fillText(s,x,y)};
 tx(mapId==='yard'?'KAMPUNG \u00b7 Halaman Rumah':'RUMAH \u00b7 Serambi Dalam',14,14,"#fc9");
 tx(`rumput dipotong ${cut}`,14,34,"#8c8");
 tx("WASD/arrows: gerak \u00b7 Shift: lari \u00b7 SPACE/J: jurus \u00b7 E: cakap",14,H-22,"#789");
 if(toastT>0)tx(toast,W/2-toast.length*4.2,H-60,"#fff");
 if(dlg){const lines=LINES[dlgI].split('\n'),bw=Math.min(W-40,560),bx=(W-bw)/2,by=H-150;
  ctx.fillStyle="#120a05ee";ctx.fillRect(bx,by,bw,120);ctx.strokeStyle="#c93";ctx.lineWidth=2;ctx.strokeRect(bx+3,by+3,bw-6,114);
  ctx.font="bold 15px monospace";lines.forEach((l,i)=>tx(l,bx+18,by+18+i*22,"#fde"));
  tx("[E] seterusnya \u25bc",bx+bw-150,by+94,"#c93")}
 if(fade>0){ctx.fillStyle=`rgba(0,0,0,${Math.min(1,fade)})`;ctx.fillRect(0,0,W,H)}
}
let last=performance.now();
(function loop(n){const dt=Math.min(.05,(n-last)/1000);last=n;update(dt);draw();requestAnimationFrame(loop)})(last);
