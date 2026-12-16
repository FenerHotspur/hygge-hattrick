/* ===== dunya: tek Kopenhag haritasi, karo onbellegi, binalar, carpisma, isik, hava ===== */
const MW=MAPDATA.w,MH=MAPDATA.h;
const BASE=MAPDATA.map.map(r=>r.split(''));
let ERA='now';let S;
const TBL=ASSETS.table;
function tileAt(era,x,y){if(x<0||y<0||x>=MW||y>=MH)return 'E';return BASE[y][x];}
const WATERS='wWb',SOLIDT='EFCGHT';
function level(c){return c==='h'?1:(c==='c'||c==='C')?2:0;}
const GROUND={};
function rnd(x,y,k){let h=(x*374761393+y*668265263+(k||0)*2147483647)|0;h=(h^(h>>>13))*1274126177;return ((h^(h>>>16))>>>0)/4294967295;}
function blob(img,ctx,px,py,mask){const t=TBL[mask];ctx.drawImage(img,t[0]*16,t[1]*16,16,16,px,py,16,16);}
function maskOf(era,x,y,set){const D=[[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1]];let m=0;D.forEach(([dx,dy],i)=>{const c=tileAt(era,x+dx,y+dy);if(set.includes(c)||c==='E')m|=1<<i;});return m;}
function grassTile(ctx,x,y,px,py){const im=IMG.t_now_path;const r=rnd(x,y,1);
 const v=r<.82?[0,5]:r<.88?[1,5]:r<.92?[2,5]:r<.95?[3,5]:r<.98?[4,5]:[2,4];ctx.drawImage(im,v[0]*16,v[1]*16,16,16,px,py,16,16);
 if(BASE[y][x]!=='.')return;const r2=rnd(x,y,7);const fl=['n_f0','n_f1','n_f2','n_f3','n_f6','n_f7'];if(r2<.03)ctx.drawImage(IMG[fl[(rnd(x,y,8)*fl.length)|0]],px+((rnd(x,y,9)*4)|0)-2,py+((rnd(x,y,10)*4)|0)-2);}
function R2(ctx,x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h);}
function cobble(ctx,x,y,px,py,base,dark,lite){R2(ctx,px,py,16,16,base);for(let j=0;j<4;j++){R2(ctx,px,py+j*4+3,16,1,dark);const off=j%2?2:0;for(let i=0;i<5;i++){const bx=px+off+i*4-2;if(bx>=px&&bx<px+16)R2(ctx,bx,py+j*4,1,3,dark);}if(rnd(x,y,j)<.4)R2(ctx,px+((rnd(x,y,j+5)*12)|0),py+j*4,3,1,lite);}}
function drawTile(ctx,x,y){const c=tileAt(0,x,y),px=x*16,py=y*16;
 if('.hmpFEs'.includes(c))grassTile(ctx,x,y,px,py);
 if(c==='p')blob(IMG.t_now_path,ctx,px,py,maskOf(0,x,y,'psob'));
 if(c==='w'){grassTile(ctx,x,y,px,py);blob(IMG.t_now_water,ctx,px,py,maskOf(0,x,y,'wb'));}
 if(c==='W'||(c==='b'&&false)){R2(ctx,px,py,16,16,'#3d74b8');for(let i=0;i<3;i++){const sx=px+(rnd(x,y,i)*12|0),sy=py+(rnd(x,y,i+4)*14|0);R2(ctx,sx,sy,4,1,'#5d94d0');}
  const q=(dx,dy)=>{const n=tileAt(0,x+dx,y+dy);return n!=='W'&&n!=='b'&&n!=='w';};
  if(q(0,-1)){R2(ctx,px,py,16,4,'#8a8678');R2(ctx,px,py,16,1,'#b4b0a2');R2(ctx,px,py+4,16,2,'#2a5a90');}
  if(q(0,1)){R2(ctx,px,py+14,16,2,'#8a8678');R2(ctx,px,py+13,16,1,'#2a5a90');}
  if(q(-1,0)){R2(ctx,px,py,3,16,'#8a8678');R2(ctx,px+3,py,1,16,'#2a5a90');}
  if(q(1,0)){R2(ctx,px+13,py,3,16,'#8a8678');R2(ctx,px+12,py,1,16,'#2a5a90');}}
 if(c==='h'){const rk=['#6e7a6a','#4e5a4e','#8a9686'];
  if(level(tileAt(0,x-1,y))===0){R2(ctx,px,py,5,16,rk[0]);R2(ctx,px+1,py,1,16,rk[2]);R2(ctx,px+5,py,1,16,'#141b1b');}
  if(level(tileAt(0,x+1,y))===0&&tileAt(0,x+1,y)!=='s'){R2(ctx,px+11,py,5,16,rk[0]);R2(ctx,px+10,py,1,16,'#141b1b');}
  if(level(tileAt(0,x,y-1))===0){R2(ctx,px,py,16,4,rk[0]);R2(ctx,px,py+4,16,1,'#141b1b');}}
 if(c==='c'){const top=level(tileAt(0,x,y-1))!==2,bot=level(tileAt(0,x,y+1))!==2,lf=level(tileAt(0,x-1,y))!==2,rt=level(tileAt(0,x+1,y))!==2;ctx.drawImage(IMG.r_face_now,(lf?0:rt?2:1)*16,(top?0:bot?2:1)*16,16,16,px,py,16,16);}
 if(c==='r'||c==='x'){R2(ctx,px,py,16,16,'#4a4e58');for(let i=0;i<5;i++)R2(ctx,px+rnd(x,y,i)*15|0,py+rnd(x,y,i+9)*15|0,1,1,'#5c606a');
  if(c==='x'){const vert=tileAt(0,x,y-1)==='r'||tileAt(0,x,y+1)==='r';for(let i=1;i<16;i+=4){if(vert)R2(ctx,px+1,py+i,14,2,'#e8e8e8');else R2(ctx,px+i,py+1,2,14,'#e8e8e8');}}
  else{const h=tileAt(0,x,y-1)==='k',v=tileAt(0,x-1,y)==='k';if(h&&x%3===0)R2(ctx,px,py+15,8,1,'#e8d27a');if(v&&y%3===0)R2(ctx,px+15,py,1,8,'#e8d27a');
   // cykelsti: kaldirim yaninda mavi seritli bisiklet yolu
   if(h)R2(ctx,px,py,16,4,'#5a7690');if(tileAt(0,x,y+1)==='k')R2(ctx,px,py+12,16,4,'#5a7690');if(v)R2(ctx,px,py,4,16,'#5a7690');if(tileAt(0,x+1,y)==='k')R2(ctx,px+12,py,4,16,'#5a7690');}}
 if(c==='k'||c==='H'){R2(ctx,px,py,16,16,'#bdb8ae');R2(ctx,px,py+7,16,1,'#a29d93');R2(ctx,px+7,py,1,7,'#a29d93');R2(ctx,px+3,py+8,1,8,'#a29d93');R2(ctx,px+11,py+8,1,8,'#a29d93');if(rnd(x,y,3)<.06)R2(ctx,px+4,py+3,2,1,'#8a857c');}
 if(c==='o')cobble(ctx,x,y,px,py,'#b09a7a','#7a6650','#c8b494');
 if(c==='R'){R2(ctx,px,py,16,16,'#c04a44');if(rnd(x,y,5)<.3)R2(ctx,px+(rnd(x,y,6)*14|0),py+(rnd(x,y,7)*14|0),2,1,'#d86a60');}
 if(c==='g'){R2(ctx,px,py,16,16,'#b09a78');for(let i=0;i<6;i++)R2(ctx,px+(rnd(x,y,i)*15|0),py+(rnd(x,y,i+7)*15|0),2,1,i%2?'#8a7658':'#cbb894');}
 if(c==='P'){R2(ctx,px,py,16,16,(x%4<2)?'#5ea84a':'#54983f');}
 if(c==='T'){R2(ctx,px,py,16,16,'#6a5e52');for(let i=0;i<16;i+=4)R2(ctx,px+i,py+2,2,12,'#4a3a2e');R2(ctx,px,py+4,16,2,'#a8a8b0');R2(ctx,px,py+10,16,2,'#a8a8b0');}
 if(c==='b'){R2(ctx,px,py,16,16,'#8a6238');const vert=WATERS.includes(tileAt(0,x,y-1))&&tileAt(0,x,y-1)!=='b'||tileAt(0,x,y-1)==='b'&&tileAt(0,x,y+1)==='b';
  for(let i=0;i<16;i+=4){if(vert)R2(ctx,px,py+i,16,1,'#5f3d24');else R2(ctx,px+i,py,1,16,'#5f3d24');}
  if(!vert){if(tileAt(0,x,y-1)!=='b')R2(ctx,px,py,16,2,'#4a2e1a');if(tileAt(0,x,y+1)!=='b')R2(ctx,px,py+14,16,2,'#4a2e1a');}else{if(tileAt(0,x-1,y)!=='b')R2(ctx,px,py,2,16,'#4a2e1a');if(tileAt(0,x+1,y)!=='b')R2(ctx,px+14,py,2,16,'#4a2e1a');}}
 if(c==='s'){R2(ctx,px,py,16,16,'#a8a49c');for(let i=0;i<16;i+=4){R2(ctx,px+i,py,1,16,'#d6d2ca');R2(ctx,px+i+3,py,1,16,'#77736c');}}
 if(c==='E'){R2(ctx,px,py,16,16,'#2e5428');ctx.fillStyle='#3a6e2e';ctx.beginPath();ctx.arc(px+8,py+8,7,0,7);ctx.fill();}}
function buildGround(){const c=document.createElement('canvas');c.width=MW*16;c.height=MH*16;const ctx=c.getContext('2d');ctx.imageSmoothingEnabled=false;
 for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)drawTile(ctx,x,y);
 // saha cizgileri zemine
 for(const v of MAPDATA.venues)pitchLines(ctx,v.x*16,v.y*16,v.w*16,v.h*16,v);
 GROUND.now=c;GROUND.past=c;}
function rebuildGround(){buildGround();}
function pitchLines(ctx,x,y,w,h,v){ctx.strokeStyle=v.night?'#f4e8c0':'rgba(255,255,255,.85)';ctx.lineWidth=2;ctx.strokeRect(x+3,y+3,w-6,h-6);ctx.beginPath();ctx.moveTo(x+w/2,y+3);ctx.lineTo(x+w/2,y+h-3);ctx.stroke();ctx.beginPath();ctx.arc(x+w/2,y+h/2,Math.min(28,h/5),0,7);ctx.stroke();
 const gh=Math.min(64,h*.36);for(const gx of [x+3,x+w-3]){ctx.strokeRect(gx-(gx>x+w/2?30:0),y+h/2-gh,30,gh*2);ctx.fillStyle='#e8e8e8';ctx.fillRect(gx-(gx>x+w/2?0:4)-(gx>x+w/2?-0:0),y+h/2-18,4,36);}
 if(v.cage){ctx.fillStyle='#2a2e36';for(let i=0;i<w;i+=6){ctx.fillRect(x+i,y,1,3);ctx.fillRect(x+i,y+h-3,1,3);}ctx.fillRect(x,y,w,1);ctx.fillRect(x,y+h-1,w,1);}}
/* --- binalar: calisma aninda boyanir (3/4 bakis: cati + on cephe) --- */
const BCOL={yellow:['#e8c060','#c89a40'],red:['#c8563c','#a04030'],white:['#eae4d4','#c8c0ac'],brick:['#a85a44','#844436'],ochre:['#d89a48','#b07a36'],green:['#6aa070','#4e8056'],blue:['#5a8ac0','#456c9a'],grey:['#9a9a96','#7a7a76']};
const ROOF={red:['#a8483a','#7e3228','#c25a48'],slate:['#4a5266','#353c4c','#5e6880'],copper:['#5fa08a','#468070','#7cbca4']};
const BIMG={};
function paintBld(b,night){const key=b.w+'_'+b.h+'_'+b.s+'_'+b.roof+'_'+(night?1:0)+'_'+(b.seed||0);if(BIMG[key])return BIMG[key];
 const W=b.w*16,Hh=b.h*16,c=document.createElement('canvas');c.width=W;c.height=Hh;const x=c.getContext('2d');const col=BCOL[b.s]||BCOL.yellow,rf=ROOF[b.roof]||ROOF.red;
 const fh=Math.min(26,Hh-14),rh=Hh-fh; // cati yuksekligi, cephe yuksekligi
 // cati
 x.fillStyle=rf[0];x.fillRect(0,0,W,rh);for(let yy=2;yy<rh;yy+=4){x.fillStyle=rf[1];x.fillRect(0,yy,W,1);}x.fillStyle=rf[2];x.fillRect(0,0,W,2);x.fillStyle=rf[1];x.fillRect(0,(rh/2)|0,W,1);
 for(let i=8;i<W-6;i+=26){x.fillStyle='#5a4a44';x.fillRect(i,3,4,6);x.fillStyle='#3a2e2a';x.fillRect(i,3,4,1);}
 if(b.roof==='copper'&&W>48){x.fillStyle=rf[2];x.fillRect((W/2|0)-6,rh-10,12,8);x.fillStyle=rf[1];x.fillRect((W/2|0)-6,rh-3,12,1);}
 // cephe
 x.fillStyle=col[0];x.fillRect(0,rh,W,fh);x.fillStyle=col[1];x.fillRect(0,rh,W,2);x.fillRect(0,Hh-2,W,2);
 // panjurlu pencereler
 const n=Math.max(1,Math.floor((W-6)/12));const gap=(W-n*8)/(n+1);const door=b.w>=3?Math.floor(n/2):-1;
 for(let i=0;i<n;i++){const wx=Math.round(gap+i*(8+gap));for(let row=0;row<(fh>20?2:1);row++){const wy=rh+4+row*11;if(i===door&&row===(fh>20?1:0))continue;
   x.fillStyle='#2a2a34';x.fillRect(wx,wy,8,8);x.fillStyle=night?(rnd(b.x+i,b.y+row,3)<.6?'#ffd77a':'#3a4458'):'#7fb0d8';x.fillRect(wx+1,wy+1,6,6);x.fillStyle=night?'rgba(255,240,180,.6)':'#c8e0f0';x.fillRect(wx+1,wy+1,2,2);x.fillStyle='#2a2a34';x.fillRect(wx+3,wy+1,1,6);x.fillRect(wx+1,wy+4,6,1);x.fillStyle=col[1];x.fillRect(wx-1,wy+8,10,1);}}
 if(door>=0){const dx=Math.round(gap+door*(8+gap));x.fillStyle='#5a3a26';x.fillRect(dx,Hh-14,8,12);x.fillStyle='#7a5236';x.fillRect(dx+1,Hh-13,6,11);x.fillStyle='#e8c060';x.fillRect(dx+5,Hh-8,1,1);}
 x.fillStyle='#141b1b';x.fillRect(0,0,W,1);x.fillRect(0,0,1,Hh);x.fillRect(W-1,0,1,Hh);x.fillRect(0,rh-1,W,1);
 BIMG[key]=c;return c;}
/* --- simge yapilar (kendi cizimlerimiz) --- */
function mk(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');f(x,(a,b,cw,ch,col)=>{x.fillStyle=col;x.fillRect(a,b,cw,ch);});return c;}
const LM={};
function landmarks(){
 LM.cityhall=mk(288,128,(x,r)=>{r(0,40,288,88,'#b0503c');for(let i=0;i<288;i+=6)r(i,40,1,88,'#9a4434');r(0,30,288,12,'#4a5266');r(0,40,288,2,'#d8c8a8');for(let i=12;i<280;i+=22){r(i,56,10,16,'#2a2a34');r(i+1,57,8,14,'#7fb0d8');r(i,84,10,18,'#2a2a34');r(i+1,85,8,16,'#7fb0d8');}
  r(126,0,36,44,'#b0503c');r(130,-2,28,6,'#5fa08a');r(136,10,16,16,'#e8d8a8');r(143,13,2,8,'#141b1b');r(144,17,5,1,'#141b1b');r(128,100,32,28,'#5a3a26');r(132,104,24,24,'#7a5236');r(0,126,288,2,'#141b1b');r(0,40,1,88,'#141b1b');r(287,40,1,88,'#141b1b');});
 LM.roundtower=mk(96,112,(x,r)=>{x.fillStyle='#b0563e';x.beginPath();x.ellipse(48,40,40,32,0,0,7);x.fill();x.fillStyle='#c8664a';x.beginPath();x.ellipse(48,36,34,26,0,0,7);x.fill();x.fillStyle='#e8e4dc';x.beginPath();x.ellipse(48,30,14,10,0,0,7);x.fill();r(8,40,80,64,'#b0563e');for(let i=12;i<88;i+=4)r(i,44,1,60,'#9a4434');for(let i=20;i<80;i+=20){r(i,58,8,14,'#2a2a34');r(i+1,59,6,12,'#7fb0d8');}r(38,82,20,22,'#5a3a26');r(8,103,80,2,'#141b1b');});
 LM.christiansborg=mk(304,256,(x,r)=>{r(0,60,304,196,'#9a9a92');r(0,60,304,40,'#5fa08a');for(let i=0;i<304;i+=8)r(i,60,1,40,'#468070');for(let i=10;i<300;i+=18){for(let j=0;j<4;j++){r(i,110+j*34,10,20,'#2a2a34');r(i+1,111+j*34,8,18,'#7fb0d8');}}
  r(132,0,40,100,'#9a9a92');r(136,0,32,40,'#5fa08a');r(146,-4,12,10,'#7cbca4');r(140,40,24,14,'#e8d8a8');r(132,210,40,46,'#5a3a26');r(0,254,304,2,'#141b1b');});
 LM.frelsers=mk(80,160,(x,r)=>{r(16,60,48,100,'#a85a44');for(let i=16;i<64;i+=4)r(i,60,1,100,'#844436');r(28,10,24,52,'#3a3a3e');x.fillStyle='#d8b040';for(let i=0;i<8;i++){x.fillRect(26+(i%2?20:0)-(i%2?0:0),14+i*6,(i%2?4:4),3);x.fillRect(28,16+i*6,24,1);}r(38,0,4,12,'#d8b040');r(36,120,8,40,'#5a3a26');for(let i=24;i<60;i+=14){r(i,80,8,16,'#2a2a34');r(i+1,81,6,14,'#7fb0d8');}r(16,158,48,2,'#141b1b');});
 LM.elephant=mk(128,96,(x,r)=>{r(0,20,128,76,'#c8b494');for(let i=0;i<128;i+=8)r(i,20,1,76,'#a8946e');r(40,30,48,66,'#5a3a26');r(44,34,40,62,'#2a1a14');r(0,16,128,6,'#8a7458');
  for(const ex of [0,96]){r(ex,56,32,34,'#9a9488');r(ex+4,50,24,12,'#9a9488');r(ex+(ex?-4:28),58,8,20,'#9a9488');r(ex+4,88,6,8,'#7a746a');r(ex+20,88,6,8,'#7a746a');r(ex+(ex?6:22),54,2,2,'#141b1b');}r(0,94,128,2,'#141b1b');});
 LM.station=mk(112,80,(x,r)=>{r(0,24,112,56,'#a85a44');for(let i=0;i<112;i+=6)r(i,24,1,56,'#844436');r(0,14,112,12,'#4a5266');r(40,40,32,40,'#2a2a34');r(42,42,28,38,'#7fb0d8');r(8,40,20,16,'#7fb0d8');r(84,40,20,16,'#7fb0d8');
  x.fillStyle='#c8102e';x.beginPath();x.arc(56,12,11,0,7);x.fill();x.fillStyle='#fff';x.font='bold 15px monospace';x.textAlign='center';x.fillText('S',56,17);r(0,78,112,2,'#141b1b');});
 LM.gate=mk(96,72,(x,r)=>{r(0,10,12,62,'#7a5236');r(84,10,12,62,'#7a5236');r(0,4,96,14,'#c04a44');const cs=['#e8c040','#3aa860','#3a7ae0','#e8c040'];for(let i=0;i<8;i++)r(6+i*11,8,6,6,cs[i%4]);r(0,70,96,2,'#141b1b');});
 LM.nyhavn=[];const NC=['#e8b84a','#d9643a','#3f7fb0','#e8d8b0','#b83a3a','#6aa05a','#e89a40','#8a5aa0'];for(let i=0;i<8;i++){const c0=NC[i];LM.nyhavn.push(mk(48,80,(x,r)=>{r(0,26,48,54,c0);x.fillStyle='#7e3228';x.beginPath();x.moveTo(0,28);x.lineTo(24,4);x.lineTo(48,28);x.fill();r(20,0,8,10,'#5a4a44');
   for(let j=0;j<3;j++)for(let k=0;k<3;k++){r(5+k*14,32+j*15,8,9,'#2a2a34');r(6+k*14,33+j*15,6,7,'#7fb0d8');}r(18,64,12,16,'#5a3a26');r(0,78,48,2,'#141b1b');r(0,26,1,54,'#141b1b');}));}
 LM.fountain=mk(64,48,(x,r)=>{x.fillStyle='#8a8678';x.beginPath();x.ellipse(32,28,30,18,0,0,7);x.fill();x.fillStyle='#3d74b8';x.beginPath();x.ellipse(32,28,26,14,0,0,7);x.fill();r(28,6,8,24,'#8a8678');x.fillStyle='#cfe6f6';x.beginPath();x.ellipse(32,8,8,5,0,0,7);x.fill();});
 LM.boat=mk(64,28,(x,r)=>{x.fillStyle='#2a3a5a';x.beginPath();x.moveTo(0,8);x.lineTo(64,8);x.lineTo(56,26);x.lineTo(8,26);x.fill();r(4,10,56,4,'#e8e4dc');r(14,0,36,10,'#c8d8e8');r(14,0,36,2,'#5a6a80');for(let i=0;i<5;i++)r(16+i*7,3,4,5,'#e8c060');});
 LM.sticker=mk(12,12,(x,r)=>{r(1,1,10,10,'#141b1b');r(2,2,8,8,'#ffe36e');r(4,4,4,4,'#e0523f');r(2,2,8,1,'#fff7c0');});
}
/* --- objeler --- */
const ODEF={tree:{img:'s_tree',foot:[8,22,16,10]},oak48:{img:'n_oak48',foot:[16,36,16,10]},cherry:{img:'n_cherry',foot:[16,36,16,10]},autumn:{img:'n_autumn',foot:[16,36,16,10]},
 bush:{img:'s_bush',foot:[1,4,14,11]},tuft:{img:'n_g4'},tuft2:{img:'n_g8'},bench:{img:'p_bench',foot:[1,6,26,8]},lamp:{img:'p_lamp',foot:[2,28,6,6],light:[[5,4,46]]},
 sign:{img:'p_sign',foot:[6,12,8,10],talk:'sign'},pavilion:{img:'p_pavilion',foot:[8,48,48,16]},palace_s:{img:'p_palace',foot:[8,56,160,40],light:[[96,108,40]]},
 statue:{img:'p_statue',foot:[2,28,16,12]},pyramid:{img:'p_pyramid',foot:[2,10,30,15]},cistdoor:{lm:null,foot:[0,4,32,16],talk:'cist'},
 cityhall:{lm:'cityhall',foot:[0,40,288,88],light:[[144,120,60]]},roundtower:{lm:'roundtower',foot:[8,40,80,64],talk:'rt'},christiansborg:{lm:'christiansborg',foot:[0,60,304,196],light:[[152,250,60]]},
 frelsers:{lm:'frelsers',foot:[16,60,48,100]},elephant:{lm:'elephant',foot:[0,56,128,40],gap:[40,88]},station:{lm:'station',foot:[0,24,112,56],light:[[56,76,46]],talk:'station'},
 christiania_gate:{lm:'gate',foot:null},nyhavnhus:{lm:'nyhavn',foot:[0,26,48,54],light:[[24,76,26]]},fountain:{lm:'fountain',foot:[2,10,60,36]},boatdock:{lm:'boat',foot:null,talk:'boat'},sticker:{lm:'sticker',pick:'sticker'}};
let OBJS=[];
function initObjs(){OBJS=[];let i=0;
 for(const o of MAPDATA.objs){const d=ODEF[o.t];if(!d)continue;OBJS.push(Object.assign({},o,{id:o.t+'_'+(i++),x:o.x*16,y:o.y*16,era:'now',d}));}
 for(const b of MAPDATA.bld)OBJS.push({t:'bld',id:'b'+(i++),x:b.x*16,y:b.y*16,era:'now',b,d:{foot:null,bld:true}});
 MAPDATA.stickers.forEach(([k,x,y],j)=>OBJS.push({t:'sticker',id:k,x:x*16+2,y:y*16+2,era:'now',d:ODEF.sticker}));
 // istasyon objelerine kimlik
 for(const o of OBJS)if(o.t==='station')o.sid=o.sid;}
function objImg(o){if(o.t==='bld')return paintBld(o.b,darkness()>.32);const d=o.d;if(d.lm){if(o.t==='nyhavnhus')return LM.nyhavn[(o.col||0)%8];if(o.t==='boatdock')return LM.boat;return LM[d.lm];}
 if(o.t==='cistdoor')return null;return d.img?IMG[d.img]:null;}
function objHere(o){return !S.gone[o.id]&&(!o.cond||o.cond());}
function footRect(o){const f=o.d.foot;return f?{x:o.x+f[0],y:o.y+f[1],w:f[2],h:f[3]}:null;}
function rectHit(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;}
function solidAt(era,box,lv,ignoreObj){
 for(let ty=Math.floor(box.y/16);ty<=Math.floor((box.y+box.h-1)/16);ty++)for(let tx=Math.floor(box.x/16);tx<=Math.floor((box.x+box.w-1)/16);tx++){const c=tileAt(0,tx,ty);
  if(SOLIDT.includes(c))return c;if(c==='W')return 'W';if(c==='c')return 'c';const l=level(c);if(c!=='s'&&l!==lv&&!(lv===1&&c==='s'))return 'L';}
 if(!ignoreObj)for(const o of OBJS){if(o.x>box.x+16||o.y>box.y+16||o.x<box.x-320||o.y<box.y-270)continue;if(!o.d.foot||o.d.pick)continue;const f=footRect(o);if(!rectHit(box,f))continue;
  if(o.d.gap){const gx0=o.x+o.d.gap[0],gx1=o.x+o.d.gap[1];if(box.x>=gx0&&box.x+box.w<=gx1)continue;}return o;}
 return null;}
/* --- isik ve hava --- */
const LC=document.createElement('canvas'),lc=LC.getContext('2d');
function darkness(){const t=(S.time%480)/480;const n=Math.max(0,Math.cos((t-.75)*Math.PI*2));return Math.min(.66,n*.66);}
function drawLights(cx,cy){const dk=darkness();if(dk<.03)return;LC.width=VW;LC.height=VH;lc.fillStyle=`rgba(12,18,52,${dk})`;lc.fillRect(0,0,VW,VH);
 lc.globalCompositeOperation='destination-out';const lit=[];
 for(const o of OBJS){if(!o.d.light||o.x>cx+VW+60||o.x<cx-320||o.y>cy+VH+60||o.y<cy-260)continue;for(const [lx,ly,r] of o.d.light)lit.push([o.x+lx,o.y+ly,r]);}
 if(typeof VENLIGHT!=='undefined')for(const l of VENLIGHT)lit.push(l);
 lit.push([PL.x,PL.y-4,56]);
 for(const [x,y,r0] of lit){const r=r0*(1+Math.sin(S.time*7+x)*.03);const gr=lc.createRadialGradient(x-cx,y-cy,1,x-cx,y-cy,r);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(1,'rgba(0,0,0,0)');lc.fillStyle=gr;lc.fillRect(x-cx-r,y-cy-r,r*2,r*2);}
 lc.globalCompositeOperation='source-over';g.drawImage(LC,0,0);
 g.globalCompositeOperation='lighter';for(const [x,y,r] of lit){if(r>30&&r!==56){const gr=g.createRadialGradient(x-cx,y-cy,1,x-cx,y-cy,r*.6);gr.addColorStop(0,`rgba(255,190,100,${.2*dk})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-cx-r,y-cy-r,r*2,r*2);}}g.globalCompositeOperation='source-over';}
const RAIN=[],LEAVES=[];for(let i=0;i<140;i++)RAIN.push({x:Math.random()*700,y:Math.random()*300,s:180+Math.random()*80});for(let i=0;i<22;i++)LEAVES.push({x:Math.random()*700,y:Math.random()*300,p:Math.random()*7});
function weatherDraw(dt,cx,cy){const w=S.wx.now;
 if(w==='rain'){g.fillStyle='rgba(180,200,230,.55)';for(const r of RAIN){r.y+=r.s*dt;r.x-=r.s*.25*dt;if(r.y>VH){r.y-=VH+20;r.x=Math.random()*(VW+60);}if(r.x<-10)r.x+=VW+40;g.fillRect(r.x|0,r.y|0,1,4);}g.fillStyle='rgba(30,40,70,.12)';g.fillRect(0,0,VW,VH);}
 if(w==='fog'){const im=IMG.fx_fog;g.globalAlpha=.3;const ox=-((S.time*6+cx*.5)%im.width),oy=-((cy*.5)%im.height);for(let x=ox;x<VW;x+=im.width)for(let y=oy;y<VH;y+=im.height)g.drawImage(im,x|0,y|0);g.globalAlpha=1;}
 if(w!=='rain'){const im=IMG.fx_leaf;for(const l of LEAVES){l.y+=14*dt;l.x+=Math.sin(S.time+l.p)*12*dt+6*dt;if(l.y>VH){l.y=-8;l.x=Math.random()*VW;}if(l.x>VW)l.x=-8;const f=((S.time*6+l.p)|0)%8;g.drawImage(im,f*9,0,9,7,l.x|0,l.y|0,9,7);}}
 const cl=IMG.fx_cloud;g.globalAlpha=.1;g.drawImage(cl,((S.time*8-cx*.8)%(VW+300))-150|0,(40-cy*.3)%VH|0,cl.width*2,cl.height*2);g.globalAlpha=1;}
