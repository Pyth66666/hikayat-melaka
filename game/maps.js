// ---- maps: build from code so nothing is miscounted ----
const SOLID=new Set("TFwRrWSGNCLY");
function mk(w,h,fill){return{w,h,t:Array.from({length:h},()=>Array(w).fill(fill))}}
function box(m,x0,y0,x1,y1,c){for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)m.t[y][x]=c}

// YARD 28x18: house top-centre, path down to the gate, pond, palms, fence
const yard=mk(28,18,'.');
for(let y=0;y<18;y++)for(let x=0;x<28;x++){
 if(x==0||y==0||x==27||y==17)yard.t[y][x]='T';
 else if(h2(x,y)<.2)yard.t[y][x]=',';          // tall grass patches
}
box(yard,10,1,17,1,'r');box(yard,10,2,17,2,'R');
"WGWDDWGW".split('').forEach((c,i)=>yard.t[3][10+i]=c);
"SSSUUSSS".split('').forEach((c,i)=>yard.t[4][10+i]=c);
box(yard,13,5,14,16,'p');box(yard,12,5,12,5,'p');box(yard,15,5,15,5,'p');
box(yard,4,11,8,14,'w');yard.t[11][4]=yard.t[14][4]=yard.t[11][8]=yard.t[14][8]='.';   // pond (rounded)
for(let x=19;x<=25;x++)yard.t[8][x]='F';                                                  // fence
for(let x=2;x<=8;x++)yard.t[7][x]='F';
[[3,2],[6,3],[21,2],[24,4],[2,16],[22,14],[25,11],[19,16],[7,9],[24,15]].forEach(([x,y])=>yard.t[y][x]='T');
yard.t[1][1]='T';yard.t[1][26]='T';

// HOUSE INTERIOR 14x10
const hse=mk(14,10,'k');
box(hse,0,0,13,1,'W');box(hse,0,0,0,9,'W');box(hse,13,0,13,9,'W');box(hse,0,9,13,9,'W');
hse.t[1][3]='G';hse.t[1][10]='G';hse.t[9][6]='X';hse.t[9][7]='X';
box(hse,4,4,9,7,'M');                        // tikar mengkuang mat
hse.t[2][6]='N';hse.t[2][11]='C';hse.t[2][2]='L';hse.t[2][12-1]='k';hse.t[7][11]='L';hse.t[7][2]='L';
const MAPS={yard,house:hse};

// ---- tile shader: writes into OUT = [ch,r,g,b] ----
const OUT=['.',0,0,0];
function o(c,r,g,b){OUT[0]=c;OUT[1]=r;OUT[2]=g;OUT[3]=b}
const BLADE="|/\\!iI'";
function grass(wx,wy,t,tall,night){
 const lean=Math.sin(t*1.7+wx*.31+wy*.17)+Math.sin(t*2.9+wx*.13)*.4;
 const n=vn(wx*.42,wy*.55)*.6+vn(wx*1.7,wy*1.9)*.45+(tall?.2:0);
 const hgt=h2(wx,wy);
 let ch=lean>.45?'/':lean<-.45?'\\':'|';
 if(hgt<.18)ch="'";else if(hgt>.93)ch='"';else if(hgt>.86)ch=',';
 const light=.45+n*.7;
 let r=10+light*14,g=60+light*95,b=50+light*40;
 if(lean>.6)g+=25;                                      // wind-swept highlight
 if(hgt<.05){ch='.';r=70;g=55;b=35}                      // dirt speck
 if(hgt>.975){ch=(wx&1)?'*':'o';r=240;g=230;b=210}       // tiny daisies in the blades
 o(ch,r*night,g*night,b*night)}

// returns OUT for char (lx,ly) of tile (tx,ty)
function shade(m,id,tx,ty,lx,ly,t,night){
 const c=m.t[ty][tx],wx=tx*TW+lx,wy=ty*TH+ly;
 if(id==='yard'){
  // ----- ground first -----
  const g0=c==='p'?0:1;
  if(c==='p'){const n=h2(wx,wy);o(n<.3?'.':n<.6?':':',',120*night,92*night,60*night);
   if(n>.93)o('o',150*night,140*night,130*night)}
  else if(c==='w'){
   const sh=Math.sin(t*2+wx*.5+wy*1.3);
   o(sh>.4?'~':sh>-.2?'-':'.',30+sh*10,90+sh*30,150+sh*30);
   if(h2(wx>>1,wy+(t*2|0))>.96)o('*',230,240,255)}
  else if(c==='R'||c==='r'||c==='W'||c==='G'||c==='D'||c==='S'||c==='U'){houseTile(c,lx,ly,wx,wy,t,night)}
  else grass(wx,wy,t,c===',',night);
  // ----- overlays -----
  if(c==='.'||c===','){ // flowers per tile
   const fh=h2(tx*7+1,ty*13+5);
   if(fh<.09){const fx=1+(fh*100|0)%4,fy=1+((fh*1000)|0)%2;
    if(lx===fx&&ly===fy)o('@',235,45,70);                              // bunga raya (hibiscus)
    else if((lx===fx-1||lx===fx+1)&&ly===fy)o('*',255,110,130);
    else if(lx===fx&&ly===fy+1)o('|',30,110,50)}
   else if(fh>.95&&lx===3&&ly===2)o('*',255,250,210)}                 // daisy
  if(c==='T')palm(tx,ty,lx,ly,t,night);
  if(c==='F'){ // wooden fence
   if(ly===1||ly===2)o('=',150*night,100*night,60*night);
   else if(lx===1||lx===4)o('#',120*night,80*night,48*night)}
 }else{ // ---------- interior ----------
  const n=h2(wx,wy);
  if(c==='k'||c==='X'||c==='M'||c==='C'||c==='N'||c==='L'){
   if(c==='X'){o(ly===0?'#':'.',90,200,120);return}
   const plank=(wy>>1)&1;                                            // plank rows
   o(ly===0?'-':(lx===0?'|':n<.1?'.':'='),150+plank*14+n*20,100+plank*10+n*14,58+n*10);
   if(c==='M'){const d=Math.abs(lx-2.5)+Math.abs(ly-1.5);                // woven mat diamond
    o(((lx+ly)&1)?'X':'+',(d<2.2?200:150)+n*20,(d<2.2?60:40),(d<2.2?60:50))}
   if(c==='L')lamp(lx,ly,t);
   if(c==='N')elder(lx,ly,t);
   if(c==='C')chest(lx,ly)}
  else if(c==='W'||c==='G'){
   if(c==='G'){const lat=(lx+ly)&1;o(lat?'#':'+',255,190+n*30,90)}
   else if(ly===0)o('=',120,80,44);
   else if(ly===3)o('_',80,52,30);
   else{const q=(lx+tx*2)%6;                                          // carved ukiran panels
    if(ly===1)o(q<2?'<':q<4?'>':'*',190,130,60);
    else o(q%3===1?'@':'%',150,95,45)}}
 }
}
function houseTile(c,lx,ly,wx,wy,t,night){
 if(c==='r'){ // ridge with finial (tunjuk langit)
  if(ly<2)o((lx===1||lx===4)&&ly===0?'X':'^',110*night,90*night,60*night);else o('=',70*night,60*night,48*night);
  if(ly===3)o('_',60,50,40);return}
 if(c==='R'){ // atap thatch: overlapping strands
  const row=(ly+((wy>>2)&1))&1,ch=(lx+row)&1?'/':'\\',n=h2(wx,wy);
  o(n<.12?'#':ch,(54+ly*12)*night,(42+ly*10)*night,(30+ly*6)*night);
  if(ly===3)o('=',40*night,32*night,22*night);return}
 if(c==='W'){
  if(ly===0)o('=',130*night,86*night,48*night);
  else if(ly===3)o('_',90*night,58*night,32*night);
  else{const q=lx%3;if(ly===1)o(q===0?'<':q===1?'>':'*',200*night,140*night,64*night);
   else o(q===1?'@':'%',160*night,100*night,46*night)}return}
 if(c==='G'){ // lit window with lattice
  const edge=lx===0||lx===5||ly===0||ly===3;
  o(edge?'#':((lx+ly)&1)?'+':'x',edge?120:255,edge?80:190+Math.sin(t*5)*15,edge?40:80);return}
 if(c==='D'){ // open doorway glowing warm
  const edge=ly===0;o(edge?'=':((lx+ly+(t*3|0))&1)?'[':']',edge?140:255,edge?90:150,edge?50:50);return}
 if(c==='S'){ // stilts
  if(lx===0||lx===5)o('H',70*night,46*night,30*night);
  else if(ly===0)o('=',90*night,60*night,36*night);
  else o('.',20*night,16*night,14*night);return}
 if(c==='U'){ // steps
  o(ly&1?'=':'#',150*night,105*night,66*night);if(lx===0||lx===5)o('|',100*night,70*night,44*night)}
}
function palm(tx,ty,lx,ly,t,night){
 const sw=Math.sin(t*1.3+tx)*.6,cx=2.5+sw*(3-ly)*.15,cy=1.2;
 // trunk (bottom) ring-segmented
 if((ly===3||ly===2)&&(lx===2||lx===3)){o(ly&1?'|':'!',95*night,70*night,45*night);return}
 const dx=(lx-cx),dy=(ly-cy)*1.7,d=Math.hypot(dx,dy),a=Math.atan2(dy,dx);
 const fr=Math.sin(a*5+tx*1.7+t*.8)+.5;
 if(d<3.4&&fr>-.1&&d>.2){o('\\/-Y~'[(Math.floor((a+7)*1.3)+lx)%5],18*night,(80+fr*60)*night,36*night)}
 else if(lx===2&&ly<2)o('o',110*night,80*night,40*night)       // coconuts
}
function lamp(lx,ly,t){ // pelita oil lamp
 const f=Math.sin(t*9+lx)*.5;
 if(ly===0&&lx>=2&&lx<=3)o(f>0?'^':'*',255,200+f*40,70);
 else if(ly===1&&(lx===2||lx===3))o('U',230,150,60);
 else if(ly===2&&(lx===2||lx===3))o('|',130,90,50);
 else if(ly===3&&lx>=1&&lx<=4)o('=',110,80,50)}
function chest(lx,ly){ // peti kayu
 if(ly===0)o('_',150,100,50);
 else if(ly<3&&lx>=0&&lx<=5)o(lx===0||lx===5?'|':(lx===2||lx===3)&&ly===1?'O':'#',170,110,52)}
function elder(lx,ly,t){ // tok penghulu: songkok, white baju, songket
 const bob=Math.sin(t*2)>.7?1:0;
 const S=["  (=) "," /###\\"," |$$$| ","  /\\  "];
 const ch=S[ly]?S[ly][lx]:' ';if(ch===' ')return;
 o(ch,ly===0?30:ly===1?235:ly===2?230:170,ly===0?30:ly===1?235:ly===2?190:150,ly===0?40:ly===1?235:ly===2?60:130)
}
