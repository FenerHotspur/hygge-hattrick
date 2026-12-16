/* ===== oyuncu (sehirde): yurume, kosma, yuvarlanma, tirmanma, yuzme; parcaciklar ===== */
const PL={x:0,y:0,dir:0,mode:'walk',fr:0,ft:0,lv:0,z:0,inv:0,roll:0,rx:0,ry:0,bTime:0,exh:false,stamT:0,safe:{x:0,y:0},kx:0,ky:0};
const DIRV=[[0,1],[0,-1],[-1,0],[1,0]];
function pbox(x,y){return {x:(x==null?PL.x:x)-5,y:(y==null?PL.y:y)-4,w:10,h:6};}
function feetTile(){return tileAt(0,Math.floor(PL.x/16),Math.floor((PL.y-1)/16));}
let PARTS=[],POPS=[];
function popText(txt,x,y,c){POPS.push({txt,x,y,c:c||'#fff',t:1.4});}
function burst(x,y,col,n,sp){for(let i=0;i<(n||8);i++){const a=Math.random()*6.28,s=(sp||60)*(.4+Math.random());PARTS.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-20,t:.4+Math.random()*.4,c:col});}}
function okStair(b){for(let ty=Math.floor(b.y/16);ty<=Math.floor((b.y+b.h-1)/16);ty++)for(let tx=Math.floor(b.x/16);tx<=Math.floor((b.x+b.w-1)/16);tx++){const c=tileAt(0,tx,ty);if(SOLIDT.includes(c)||c==='c'||c==='W')return false;}return true;}
function tryMove(dx,dy,lv){const any=feetTile()==='s';let moved=false;
 if(dx){const nb=pbox(PL.x+dx,PL.y);const s=solidAt(0,nb,any?-1:lv);if(!s||(any&&s==='L'&&okStair(nb)))PL.x+=dx,moved=true;else PL.blk=s;}
 if(dy){const nb=pbox(PL.x,PL.y+dy);const s=solidAt(0,nb,any?-1:lv);if(!s||(any&&s==='L'&&okStair(nb)))PL.y+=dy,moved=true;else PL.blk=s;}
 return moved;}
function stamUse(n){PL.stamT=.7;S.stam=Math.max(0,S.stam-n);if(S.stam<=0&&!PL.exh){PL.exh=true;SFX.no();}}
function playerUpd(dt){PL.stamT=Math.max(0,PL.stamT-dt);PL.inv=Math.max(0,PL.inv-dt);
 const ix=(Hd('r')?1:0)-(Hd('l')?1:0),iy=(Hd('d')?1:0)-(Hd('u')?1:0);
 const using=PL.mode==='climb'||PL.mode==='swim'||(PL.mode==='walk'&&Hd('b')&&(ix||iy));
 if(!using&&PL.stamT<=0){S.stam=Math.min(S.stamMax,S.stam+(PL.exh?38:60)*dt);if(PL.exh&&S.stam>=S.stamMax*.35)PL.exh=false;}
 if(Math.abs(PL.kx)+Math.abs(PL.ky)>1){tryMove(PL.kx*dt,0,PL.lv);tryMove(0,PL.ky*dt,PL.lv);PL.kx*=.82;PL.ky*=.82;}
 if(PL.mode==='walk')walkUpd(dt,ix,iy);else if(PL.mode==='climb')climbUpd(dt,ix,iy);else if(PL.mode==='swim')swimUpd(dt,ix,iy);else if(PL.mode==='fall')fallUpd(dt);
 if(PL.mode==='walk'&&feetTile()!=='w'&&feetTile()!=='c'){PL.safeT=(PL.safeT||0)+dt;if(PL.safeT>1){PL.safe={x:PL.x,y:PL.y};PL.safeT=0;}}}
function walkUpd(dt,ix,iy){if(P('b'))PL.bTime=0;if(Hd('b'))PL.bTime+=dt;
 if(Rl('b')&&PL.bTime<.18&&(ix||iy)&&PL.roll<=0&&!PL.exh&&S.stam>8){PL.roll=.28;PL.rx=ix;PL.ry=iy;stamUse(12);SFX.swing();}
 const sprint=Hd('b')&&PL.bTime>=.18&&!PL.exh&&(ix||iy);let sp=PL.exh?44:sprint?125:80;
 let dx=ix,dy=iy;if(PL.roll>0){PL.roll-=dt;dx=PL.rx;dy=PL.ry;sp=170;}
 if(dx||dy){const d=Math.hypot(dx,dy);if(PL.roll<=0)PL.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0);
  PL.blk=null;const ox0=PL.x,oy0=PL.y;const m1=tryMove(dx/d*sp*dt,0,PL.lv),m2=tryMove(0,dy/d*sp*dt,PL.lv);PL.ft+=dt*(sprint?14:9);PL.fr=(PL.ft|0)%4;
  if(sprint)stamUse(20*dt);
  const fx=Math.floor(PL.x/16);
  if(!m2&&dy<0&&PL.lv===0){const c=tileAt(0,fx,Math.floor((PL.y-6)/16));if(c==='c'&&!PL.exh){PL.mode='climb';PL.dir=1;PL.y-=2;SFX.sel();}}
  if(dy>0&&PL.lv===1){const c=tileAt(0,fx,Math.floor((PL.y+3)/16));if(level(c)===2)startDrop();}
  if(PL.lv===1&&PL.mode==='walk'&&((dx&&!m1)||(dy&&!m2))&&PL.blk==='L'){const c=tileAt(0,Math.floor((PL.x+dx*12)/16),Math.floor((PL.y-2+dy*12)/16));if(level(c)===0&&!SOLIDT.includes(c)&&!WATERS.includes(c)){PL.hopT=(PL.hopT||0)+dt;if(PL.hopT>.15){hopDown(dx,dy);PL.hopT=0;}}}
  if(PL.blk==='W'&&!PL.coldT){popText(T('p_cold'),PL.x,PL.y-26,'#cfe6f6');PL.coldT=2.5;}
 }else PL.fr=-1;
 if(PL.coldT)PL.coldT=Math.max(0,PL.coldT-dt);
 const ft=feetTile();if(ft==='h')PL.lv=1;else if(ft!=='s'&&level(ft)===0)PL.lv=0;
 if(ft==='w'&&PL.lv===0){PL.mode='swim';SFX.splash();burst(PL.x,PL.y,'#cfe6f6',10,50);}
 if(P('a'))tryInteract();}
function startDrop(){PL.mode='fall';let y=PL.y;while(level(tileAt(0,Math.floor(PL.x/16),Math.floor((y+2)/16)))===2)y+=4;PL.ty=y+10;PL.dir=0;SFX.jump();}
function hopDown(dx,dy){const d=Math.hypot(dx,dy)||1;PL.mode='fall';PL.hx=dx/d;PL.hy=dy/d;PL.ht=0;PL.ty=null;SFX.jump();}
function fallUpd(dt){if(PL.ty==null){PL.ht+=dt;PL.x+=PL.hx*80*dt;PL.y+=PL.hy*80*dt;PL.z=Math.sin(Math.min(1,PL.ht/.3)*Math.PI)*10;if(PL.ht>=.3){PL.z=0;PL.mode='walk';PL.lv=level(feetTile())===1?1:0;shake(1,.1);}return;}
 PL.y+=dt*170;if(PL.y>=PL.ty){PL.y=PL.ty;PL.mode='walk';PL.lv=0;shake(1.5,.12);burst(PL.x,PL.y,'#d8c48a',6,40);}}
function climbUpd(dt,ix,iy){PL.dir=1;const sp=PL.exh?0:36;
 if(iy||ix){stamUse(13*dt);PL.ft+=dt*7;PL.fr=(PL.ft|0)%4;}else{stamUse(3*dt);PL.fr=-1;}
 if(!PL.exh){PL.y+=iy*sp*dt;PL.x+=ix*sp*.6*dt;}
 const tx=Math.floor(PL.x/16),c=tileAt(0,tx,Math.floor((PL.y-6)/16));
 if(c==='h'){PL.mode='walk';PL.lv=1;PL.y-=8;SFX.ok();return;}
 if(level(tileAt(0,tx,Math.floor((PL.y-2)/16)))!==2&&level(tileAt(0,tx,Math.floor((PL.y-8)/16)))!==2){PL.mode='walk';PL.lv=0;return;}
 if(PL.exh||S.stam<=0){startDrop();popText(T('p_fell'),PL.x,PL.y-20,'#ff8080');}}
function swimUpd(dt,ix,iy){const fast=Hd('b')&&!PL.exh&&(ix||iy);const sp=fast?62:40;
 if(ix||iy){const d=Math.hypot(ix,iy);PL.dir=Math.abs(ix)>Math.abs(iy)?(ix<0?2:3):(iy<0?1:0);tryMove(ix/d*sp*dt,0,0);tryMove(0,iy/d*sp*dt,0);PL.ft+=dt*5;PL.fr=(PL.ft|0)%4;}
 stamUse((fast?24:8)*dt);if(feetTile()!=='w'){PL.mode='walk';return;}
 if(S.stam<=0){SFX.splash();PL.x=PL.safe.x;PL.y=PL.safe.y;PL.mode='walk';popText(T('p_sank'),PL.x,PL.y-20,'#8fd0ff');}}
function frontPoint(r){const [dx,dy]=DIRV[PL.dir];return {x:PL.x+dx*(r||14),y:PL.y-3+dy*(r||14)};}
function tryInteract(){const f=frontPoint(14);
 for(const n of NPCS){if(n.hidden&&n.hidden())continue;if(Math.hypot(n.x-f.x,n.y-f.y)<17){talkNPC(n);return true;}}
 for(const o of OBJS){if(!o.d.talk||!objHere(o))continue;if(Math.abs(o.x-f.x)>340||Math.abs(o.y-f.y)>270)continue;const fr=footRect(o)||{x:o.x,y:o.y,w:64,h:28};const r={x:fr.x-8,y:fr.y-8,w:fr.w+16,h:fr.h+16};if(f.x>r.x&&f.x<r.x+r.w&&f.y>r.y&&f.y<r.y+r.h){talkObj(o);return true;}}
 return false;}
function partsUpd(dt){for(const p of PARTS){p.t-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=160*dt;}PARTS=PARTS.filter(p=>p.t>0);for(const p of POPS){p.t-=dt;p.y-=18*dt;}POPS=POPS.filter(p=>p.t>0);}
let SHK={m:0,t:0},HSTOP=0;function shake(m,t){SHK.m=Math.max(SHK.m,m);SHK.t=Math.max(SHK.t,t);}function hitstop(t){HSTOP=Math.max(HSTOP,t);}
