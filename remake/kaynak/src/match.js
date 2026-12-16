/* ===== canli ustten bakis 5'e 5 futbol (panna kafesi: kenarlar duvar) ===== */
const PW=640,PH=400,GH=92,GOALY0=PH/2-GH/2,GOALY1=PH/2+GH/2;
let M=null;
const TEAMS={
 us:{name:'lg_us',ring:'#3a8ae8'},
 haven:{name:'tm_haven',kit:'k_haven',ring:'#f08c28',st:{spd:.86,shot:3,pass:3,tack:2,gk:3}},
 valby:{name:'tm_valby',kit:'k_valby',ring:'#3c8cdc',st:{spd:.95,shot:4,pass:4,tack:4,gk:4}},
 frb:{name:'tm_frb',kit:'k_frb',ring:'#f0c83c',st:{spd:.98,shot:5,pass:5,tack:4,gk:5}},
 nor:{name:'tm_nor',kit:'k_nor',ring:'#dc3c3c',st:{spd:1.02,shot:5,pass:5,tack:5,gk:5}},
 fri:{name:'tm_fri',kit:'k_fri',ring:'#50aa5a',st:{spd:1.0,shot:6,pass:5,tack:5,gk:5}},
 krag:{name:'tm_krag',kit:'k_krag',ring:'#222',st:{spd:1.1,shot:7,pass:7,tack:7,gk:7}}};
const ROLES=['gk','df','mf','mf','fw'];
const HOME={gk:[26,.5],df:[150,.5],mf:[260,.28],mf2:[260,.72],fw:[380,.5]};
function homeOf(p){const h=p.role==='mf'&&p.slot===3?HOME.mf2:HOME[p.role];let x=h[0],y=h[1]*PH;
 const shift=(M.ball.x-PW/2)*(p.team===0?1:-1)*.38;if(p.role!=='gk')x+=shift+(M.poss===p.team?50:-10);
 x=Math.max(20,Math.min(PW-20,x));if(p.team===1)x=PW-x;if(p.role!=='gk')y+=(M.ball.y-PH/2)*.3;return [x,y];}
function mkPlayer(team,slot,id,st){return {team,slot,id,role:ROLES[slot],x:0,y:0,dir:team?2:3,ft:0,cd:0,slide:0,stun:0,st,sdx:0,sdy:0,stam:100};}
function startMatch(opp,venue,cb){const v=venue||{};const us=S.lineup.map((id,i)=>mkPlayer(0,i,id,squadStat(id)));
 const ot=TEAMS[opp];const them=ROLES.map((r,i)=>mkPlayer(1,i,null,Object.assign({},ot.st,{spd:ot.st.spd*(1+(S.lgSeason||0)*.03)})));
 M={opp,venue:v,cb,P:us.concat(them),ball:{x:PW/2,y:PH/2,z:0,vx:0,vy:0,vz:0,own:null,last:null},score:[0,0],t:0,half:1,poss:0,ctrl:null,
  cam:{x:PW/2-VW/2,y:PH/2-VH/2},ev:null,evT:0,charge:-1,cmt:'',cmtT:0,shots:[0,0],end:false,goalT:0,kick:0,stamina:100};
 M.pitch=pitchCanvas(v);kickoff(0);state='match';musMode='match';SFX.whistle&&SFX.whistle();cmt('cm_start');}
function pitchCanvas(v){const c=document.createElement('canvas');c.width=PW+80;c.height=PH+120;const x=c.getContext('2d');const ox=40,oy=80;
 // tribun / cevre
 x.fillStyle=v.night?'#1c1a2a':'#5c6470';x.fillRect(0,0,c.width,c.height);
 for(let r=0;r<4;r++)for(let i=0;i<c.width;i+=7){const col=['#e0523f','#3a8ae8','#e8c440','#f4f1e8','#57b85a','#c86aff'][(i*7+r*13)%6];x.fillStyle=v.night?'#2a2838':'#7a828e';x.fillRect(i,14+r*14,7,12);x.fillStyle=col;x.fillRect(i+2,16+r*14,3,3);x.fillStyle='#e8c8a0';x.fillRect(i+2,14+r*14,3,2);}
 const base=v.gravel?['#b09a78','#a48e6c']:v.night?['#c04a44','#b4443e']:['#5ea84a','#54983f'];
 for(let i=0;i<PW;i+=32){x.fillStyle=base[(i/32)%2];x.fillRect(ox+i,oy,32,PH);}
 if(v.gravel)for(let i=0;i<900;i++){x.fillStyle=Math.random()<.5?'#8a7658':'#cbb894';x.fillRect(ox+Math.random()*PW,oy+Math.random()*PH,2,1);}
 x.strokeStyle=v.night?'#f4e8c0':'rgba(255,255,255,.85)';x.lineWidth=2;x.strokeRect(ox+4,oy+4,PW-8,PH-8);x.beginPath();x.moveTo(ox+PW/2,oy+4);x.lineTo(ox+PW/2,oy+PH-4);x.stroke();x.beginPath();x.arc(ox+PW/2,oy+PH/2,44,0,7);x.stroke();
 x.strokeRect(ox+4,oy+PH/2-80,60,160);x.strokeRect(ox+PW-64,oy+PH/2-80,60,160);x.fillStyle=x.strokeStyle;x.beginPath();x.arc(ox+PW/2,oy+PH/2,3,0,7);x.fill();
 // duvarlar (kafes)
 x.fillStyle='#2a2e36';x.fillRect(ox-6,oy-6,PW+12,6);x.fillRect(ox-6,oy+PH,PW+12,6);x.fillRect(ox-6,oy-6,6,GOALY0+6);x.fillRect(ox-6,oy+GOALY1,6,PH-GOALY1+6);x.fillRect(ox+PW,oy-6,6,GOALY0+6);x.fillRect(ox+PW,oy+GOALY1,6,PH-GOALY1+6);
 x.fillStyle='#e8c440';for(let i=0;i<PW+12;i+=24){x.fillRect(ox-6+i,oy-5,10,2);x.fillRect(ox-6+i,oy+PH+2,10,2);}
 // kaleler
 for(const gx of [ox-22,ox+PW]){x.fillStyle='rgba(240,240,240,.35)';x.fillRect(gx,oy+GOALY0,22,GH);x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=1;for(let i=0;i<GH;i+=5){x.beginPath();x.moveTo(gx,oy+GOALY0+i);x.lineTo(gx+22,oy+GOALY0+i);x.stroke();}x.fillStyle='#f4f4f4';x.fillRect(gx,oy+GOALY0-3,22,3);x.fillRect(gx,oy+GOALY1,22,3);}
 return c;}
function kickoff(team){const b=M.ball;b.x=PW/2;b.y=PH/2;b.z=b.vx=b.vy=b.vz=0;b.own=null;
 for(const p of M.P){const h=HOME[p.role==='mf'&&p.slot===3?'mf2':p.role];p.x=h[0]*(p.role==='gk'?1:.7);p.y=h[1]*PH;if(p.team===1)p.x=PW-p.x;p.cd=0;p.slide=0;p.stun=0;}
 const k=M.P.find(p=>p.team===team&&p.role==='fw');k.x=team?PW/2+10:PW/2-10;k.y=PH/2;b.own=k;M.poss=team;M.kick=1.2;
 M.ctrl=M.P.find(p=>p.team===0&&p.role==='fw');}
function cmt(k){M.cmt=k;M.cmtT=2.6;}
function nearest(team,x,y,noGk){let best=null,bd=1e9;for(const p of M.P){if(p.team!==team||(noGk&&p.role==='gk'))continue;const d=Math.hypot(p.x-x,p.y-y);if(d<bd){bd=d;best=p;}}return best;}
function goalX(team){return team===0?PW+10:-10;}
function kickBall(p,tx,ty,spd,lift){const b=M.ball;const d=Math.hypot(tx-b.x,ty-b.y)||1;b.own=null;b.vx=(tx-b.x)/d*spd;b.vy=(ty-b.y)/d*spd;b.vz=lift||0;b.last=p;p.cd=.35;SFX.kick&&SFX.kick();}
function passTo(p,q){const lead=.25;const tx=q.x+(q.vx||0)*lead,ty=q.y+(q.vy||0)*lead;const d=Math.hypot(tx-p.x,ty-p.y);kickBall(p,tx,ty,Math.min(330,150+d*.9+p.st.pass*8),d>180?60:0);M.passTo=q;}
function shoot(p,power,aim){const gx=goalX(p.team),err=(Math.random()-.5)*(62-p.st.shot*6)*(power>.95?1.8:1);const ty=PH/2+aim*GH*.42+err;kickBall(p,gx,ty,260+power*230+p.st.shot*10,30+power*70);M.shots[p.team]++;M.shotBy=p;}
function bestPass(p,dirx,diry){let best=null,bs=-1e9;for(const q of M.P){if(q.team!==p.team||q===p)continue;const dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy)||1;let sc=(dirx*dx+diry*dy)/d*120-d*.15;
  if(!dirx&&!diry)sc=(p.team===0?dx:-dx)*.5-d*.2;for(const o of M.P){if(o.team===p.team)continue;const t=((o.x-p.x)*dx+(o.y-p.y)*dy)/(d*d);if(t>0&&t<1){const px=p.x+dx*t,py=p.y+dy*t;if(Math.hypot(o.x-px,o.y-py)<14)sc-=80;}}
  if(q.role==='gk')sc-=60;if(sc>bs){bs=sc;best=q;}}return best;}
function movePlayer(p,tx,ty,dt,sprint){const dx=tx-p.x,dy=ty-p.y,d=Math.hypot(dx,dy);if(d<2){p.vx=p.vy=0;return;}
 let sp=88*p.st.spd*(sprint?1.38:1)*(M.ball.own===p?.86:1);if(p.stun>0)sp*=.3;const s=Math.min(sp,d/dt);p.vx=dx/d*s;p.vy=dy/d*s;p.x+=p.vx*dt;p.y+=p.vy*dt;
 p.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0);p.ft+=dt*(sprint?13:9);clampP(p);}
function clampP(p){p.x=Math.max(6,Math.min(PW-6,p.x));p.y=Math.max(8,Math.min(PH-4,p.y));}
/* --- yapay zeka --- */
function aiPlayer(p,dt){const b=M.ball;if(p.stun>0){p.stun-=dt;}
 if(p.role==='gk'){aiGk(p,dt);return;}
 if(b.own===p){const gx=goalX(p.team),dg=Math.hypot(gx-p.x,PH/2-p.y);const press=M.P.some(o=>o.team!==p.team&&Math.hypot(o.x-p.x,o.y-p.y)<26);
  p.think=(p.think||0)-dt;if(p.think<=0){p.think=.25+Math.random()*.25;
   if(dg<190&&Math.random()<.5+p.st.shot*.04){shoot(p,.55+Math.random()*.4,(Math.random()-.5)*1.6);return;}
   if(press&&Math.random()<.45+p.st.pass*.05){const q=bestPass(p,0,0);if(q){passTo(p,q);return;}}}
  let ty=PH/2+(p.y-PH/2)*.6;for(const o of M.P){if(o.team!==p.team&&Math.abs(o.x-p.x)<40&&Math.abs(o.y-p.y)<30)ty+=(p.y<o.y?-40:40);}
  movePlayer(p,gx,ty,dt,false);return;}
 const myBall=b.own&&b.own.team===p.team;
 const chasers=[...M.P].filter(q=>q.team===p.team&&q.role!=='gk'&&!(q.team===0&&q===M.ctrl&&!M.auto)).sort((a,c)=>Math.hypot(a.x-b.x,a.y-b.y)-Math.hypot(c.x-b.x,c.y-b.y));
 if(!myBall&&chasers[0]===p&&!(p.team===0&&!M.auto&&M.ctrl&&Math.hypot(M.ctrl.x-b.x,M.ctrl.y-b.y)<Math.hypot(p.x-b.x,p.y-b.y))){
  const tx=b.x+b.vx*.25,ty=b.y+b.vy*.25;movePlayer(p,tx,ty,dt,true);
  if(M.kick<=0&&b.own&&b.own.team!==p.team&&Math.hypot(b.own.x-p.x,b.own.y-p.y)<11&&p.cd<=0){p.cd=.7;if(Math.random()<.1+p.st.tack*.04-(b.own.st.spd-1)*.5-(b.own===M.ctrl&&!M.auto?.06:0)){steal(p);}}
  return;}
 const [hx,hy]=homeOf(p);movePlayer(p,hx+(Math.sin(M.t+p.slot)*6),hy,dt,false);}
function aiGk(p,dt){const b=M.ball;const lineX=p.team===0?16:PW-16;
 if(b.own===p){p.hold=(p.hold||0)+dt;if(p.hold>.9){p.hold=0;const q=bestPass(p,0,0);if(q)passTo(p,q);else kickBall(p,PW/2,PH/2,300,60);}return;}
 const toward=(p.team===0&&b.vx<-40)||(p.team===1&&b.vx>40);let ty=Math.max(GOALY0+6,Math.min(GOALY1-6,b.y));let tx=lineX;
 if(Math.abs(b.x-lineX)<90&&!b.own)tx=lineX+(p.team===0?1:-1)*Math.min(40,Math.abs(b.x-lineX)*.5);
 movePlayer(p,tx,ty,dt,toward);
 const d=Math.hypot(b.x-p.x,b.y-p.y);
 if(!b.own&&d<10+p.st.gk&&b.z<24&&p.cd<=0){const sp=Math.hypot(b.vx,b.vy);const ch=sp<160?1:.16+p.st.gk*.07-(M.shotBy?M.shotBy.st.shot*.03:0);p.cd=.4;
  if(Math.random()<ch){b.own=p;b.vx=b.vy=b.vz=0;b.z=0;M.poss=p.team;p.hold=0;if(sp>200){cmt('cm_save');SFX.hit();}}else{b.vx*=-.4;b.vy+= (Math.random()-.5)*160;cmt('cm_parry');}}}
function steal(p){const b=M.ball;const o=b.own;b.own=p;M.poss=p.team;o.stun=.5;o.cd=.6;SFX.hit();if(p.team===0)cmt('cm_tackle');}
/* --- guncelleme --- */
let musMode='city';
function matchUpd(dt){const b=M.ball;
 if(M.end){if(P('a')||P('st')){const r=M.score[0]>M.score[1]?'w':M.score[0]===M.score[1]?'d':'l';const cb=M.cb;const sc=M.score.slice();M=null;state='play';musMode='city';if(cb)cb(r,sc);}return;}
 if(M.goalT>0){M.goalT-=dt;for(const pp of PARTS){}partsUpd(dt);if(M.goalT<=0)kickoff(M.lastGoal===0?1:0);return;}
 if(M.half===1.5){M.htT-=dt;if(M.htT<=0||P('a')){M.half=2;kickoff(1);SFX.whistle&&SFX.whistle();}return;}
 if(P('st')){state='mpause';return;}
 M.t+=dt;const HALF=80;
 if(M.half===1&&M.t>=HALF){M.half=1.5;M.htT=3;SFX.whistle&&SFX.whistle();cmt('cm_ht');return;}
 if(M.half===2&&M.t>=HALF*2){M.end=true;SFX.whistle&&SFX.whistle();setTimeout(()=>SFX.whistle&&SFX.whistle(),300);musMode='city';return;}
 if(M.kick>0)M.kick-=dt;
 for(const p of M.P){p.cd=Math.max(0,p.cd-dt);}
 // kontrol edilen oyuncu
 const c=M.ctrl;if(P('y')){const order=M.P.filter(p=>p.team===0&&p.role!=='gk'&&p!==c).sort((a,q)=>Math.hypot(a.x-b.x,a.y-b.y)-Math.hypot(q.x-b.x,q.y-b.y));if(order[0]){M.ctrl=order[0];SFX.sel();}}
 if(b.own&&b.own.team===0&&b.own.role!=='gk')M.ctrl=b.own;
 if(M.passTo&&M.passTo.team===0&&!b.own&&M.passTo.role!=='gk'){M.ctrl=M.passTo;}
 if(!b.own&&!M.passTo&&M.ctrl&&Math.hypot(M.ctrl.x-b.x,M.ctrl.y-b.y)>120){const n=nearest(0,b.x,b.y,true);if(n)M.ctrl=n;}
 const ix=(Hd('r')?1:0)-(Hd('l')?1:0),iy=(Hd('d')?1:0)-(Hd('u')?1:0);
 if(c&&c.role!=='gk'&&!M.auto){const sprint=Hd('b')&&M.stamina>0;if(c.slide>0){c.slide-=dt;c.x+=c.sdx*170*dt;c.y+=c.sdy*170*dt;clampP(c);c.ft+=dt*14;
   if(b.own&&b.own.team===1&&Math.hypot(b.own.x-c.x,b.own.y-c.y)<12){if(Math.random()<.5+c.st.tack*.06)steal(c);else{c.stun=.4;c.slide=0;}}
   else if(!b.own&&Math.hypot(b.x-c.x,b.y-c.y)<10&&b.z<8){b.own=c;M.poss=0;}}
  else if(ix||iy){const d=Math.hypot(ix,iy);movePlayer(c,c.x+ix/d*40,c.y+iy/d*40,dt,sprint);if(sprint)M.stamina=Math.max(0,M.stamina-28*dt);}else{c.vx=c.vy=0;}
  if(!sprint||!(ix||iy))M.stamina=Math.min(100,M.stamina+18*dt);
  const [fdx,fdy]=ix||iy?[ix/Math.hypot(ix,iy),iy/Math.hypot(ix,iy)]:DIRV[c.dir];
  if(b.own===c&&M.kick<=0){if(P('a')){const q=bestPass(c,fdx,fdy);if(q)passTo(c,q);}
   if(P('x'))M.charge=0;if(M.charge>=0&&Hd('x'))M.charge=Math.min(1.1,M.charge+dt*1.4);if(M.charge>=0&&Rl('x')){shoot(c,Math.min(1,M.charge),iy);M.charge=-1;}}
  else{M.charge=-1;if((P('a')||P('x'))&&c.slide<=0&&c.stun<=0){c.slide=.26;c.sdx=fdx;c.sdy=fdy;SFX.swing();}}}
 for(const p of M.P){if(p===c&&p.role!=='gk'&&!M.auto)continue;aiPlayer(p,dt);}
 // oyuncular arasi itme
 for(let i=0;i<M.P.length;i++)for(let j=i+1;j<M.P.length;j++){const a=M.P[i],q=M.P[j];const dx=q.x-a.x,dy=q.y-a.y,d=Math.hypot(dx,dy);if(d>0&&d<10){const o=(10-d)/2;a.x-=dx/d*o;a.y-=dy/d*o;q.x+=dx/d*o;q.y+=dy/d*o;}}
 // top
 if(b.own){const o=b.own;const [dx,dy]=DIRV[o.dir];b.x=o.x+dx*7;b.y=o.y+dy*5+1;b.z=0;b.vx=o.vx||0;b.vy=o.vy||0;M.passTo=null;M.poss=o.team;}
 else{b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;b.vz-=320*dt;if(b.z<0){b.z=0;b.vz=-b.vz*.4;if(b.vz<20)b.vz=0;}const fr=Math.exp(-(b.z>0?.4:1.6)*dt);b.vx*=fr;b.vy*=fr;
  if(b.y<4){b.y=4;b.vy=Math.abs(b.vy)*.7;}if(b.y>PH-2){b.y=PH-2;b.vy=-Math.abs(b.vy)*.7;}
  const inMouth=b.y>GOALY0&&b.y<GOALY1&&b.z<26;
  if(b.x<2){if(inMouth){goal(1);return;}b.x=2;b.vx=Math.abs(b.vx)*.7;}
  if(b.x>PW-2){if(inMouth){goal(0);return;}b.x=PW-2;b.vx=-Math.abs(b.vx)*.7;}
  if(Math.hypot(b.vx,b.vy)<20)M.passTo=null;
  for(const p of M.P){if(p.cd>0||b.z>10||p.stun>0)continue;if(Math.hypot(p.x-b.x,p.y-b.y)<8){if(p.role==='gk')continue;b.own=p;M.poss=p.team;M.passTo=null;break;}}}
 partsUpd(dt);if(M.cmtT>0)M.cmtT-=dt;}
function goal(team){M.score[team]++;M.lastGoal=team;M.goalT=2.6;SFX.goal&&SFX.goal();play('crowd',.8);shake(3,.4);rumble(200);
 const b=M.ball;for(let i=0;i<40;i++)PARTS.push({x:b.x,y:b.y,vx:(Math.random()-.5)*240,vy:-Math.random()*200,t:1+Math.random(),c:['#ffe36e','#e0523f','#3a8ae8','#fff'][i%4]});
 cmt(team===0?'cm_goal':'cm_goal_them');b.vx=b.vy=0;}
/* --- cizim --- */
function matchDraw(dt){const b=M.ball;const tx=b.x-VW/2+40,ty=b.y-VH/2+80;M.cam.x+=(tx-M.cam.x)*Math.min(1,dt*5);M.cam.y+=(ty-M.cam.y)*Math.min(1,dt*5);
 M.cam.x=Math.max(0,Math.min(PW+80-VW,M.cam.x));M.cam.y=Math.max(0,Math.min(PH+120-VH,M.cam.y));
 if(SHK.t>0)SHK.t-=dt;const sx=SHK.t>0?(Math.random()*2-1)*SHK.m:0;const cx=Math.round(M.cam.x+sx),cy=Math.round(M.cam.y);
 g.fillStyle='#141b1b';g.fillRect(0,0,VW,VH);g.drawImage(M.pitch,-cx,-cy);
 const ox=40-cx,oy=80-cy;
 const L=[...M.P].sort((a,q)=>a.y-q.y);
 for(const p of L){const x=Math.round(p.x+ox),y=Math.round(p.y+oy);const ring=p.team===0?TEAMS.us.ring:(p.role==='gk'?'#9a5ac8':TEAMS[M.opp].ring);
  g.globalAlpha=.5;g.fillStyle='#000';g.beginPath();g.ellipse(x,y,6,2.5,0,0,7);g.fill();g.globalAlpha=1;g.strokeStyle=ring;g.lineWidth=1.5;g.beginPath();g.ellipse(x,y,7,3,0,0,7);g.stroke();
  const im=p.team===0?IMG['c_'+p.id]:IMG[p.role==='gk'?'k_gk':TEAMS[M.opp].kit];const moving=Math.abs(p.vx||0)+Math.abs(p.vy||0)>5;
  let row=moving?((p.ft|0)%4):0;if(p.slide>0)row=4;sprite(im,p.dir,row,x-8,y-15);
  if(p===M.ctrl){g.fillStyle='#ffe36e';g.beginPath();g.moveTo(x-4,y-24);g.lineTo(x+4,y-24);g.lineTo(x,y-19);g.fill();}}
 // top
 const bx=Math.round(b.x+ox),by=Math.round(b.y+oy);g.globalAlpha=.45;g.fillStyle='#000';g.beginPath();g.ellipse(bx,by+1,3,1.5,0,0,7);g.fill();g.globalAlpha=1;
 const bz=Math.round(b.z*.5);g.fillStyle='#141b1b';g.beginPath();g.arc(bx,by-2-bz,3.2,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(bx,by-2-bz,2.4,0,7);g.fill();g.fillStyle='#141b1b';g.fillRect(bx-1,by-3-bz,1,1);g.fillRect(bx+1,by-1-bz,1,1);
 for(const p of PARTS){g.fillStyle=p.c;g.fillRect(Math.round(p.x+ox),Math.round(p.y+oy),2,2);}
 if(M.venue.night){g.fillStyle='rgba(10,10,40,.25)';g.fillRect(0,0,VW,VH);}
 if(S.wx.now==='rain')weatherDraw(dt,cx,cy);
 matchHud();}
function matchHud(){const k=US,W=ui.width,H=ui.height;FS=Math.max(1,Math.round(k));
 const t=Math.min(90,Math.floor(M.t/160*90));const s1=T('lg_us'),s2=T(TEAMS[M.opp].name);const mid=` ${M.score[0]} - ${M.score[1]} `;
 const w=tw(s1)+tw(mid,1.5)+tw(s2)+tw(t+"'")+50*k;panel(W/2-w/2,6*k,w,18*k);let x=W/2-w/2+8*k;
 u.fillStyle=TEAMS.us.ring;u.fillRect(x,11*k,4*k,8*k);x+=7*k;x+=tx(s1,x,11*k)+4*k;x+=tx(mid,x,9*k,{sc:1.5,c:'#ffe36e'})+4*k;u.fillStyle=TEAMS[M.opp].ring;u.fillRect(x,11*k,4*k,8*k);x+=7*k;x+=tx(s2,x,11*k)+8*k;tx(t+"'",x,11*k,{c:'#9aa0aa'});
 // kontrol edilen: ad + kosu cubugu + sut gucu
 if(M.ctrl){const nm=T('nm_'+M.ctrl.id);tx(nm,10*k,H-30*k,{c:'#ffe36e'});u.fillStyle='#141b1b';u.fillRect(10*k,H-18*k,62*k,6*k);u.fillStyle=M.stamina<25?'#ff8040':'#7ee068';u.fillRect(11*k,H-17*k,60*k*M.stamina/100,4*k);
  if(M.charge>=0){u.fillStyle='#141b1b';u.fillRect(80*k,H-18*k,62*k,6*k);u.fillStyle=M.charge>.95?'#ff5040':'#ffe36e';u.fillRect(81*k,H-17*k,60*k*Math.min(1,M.charge),4*k);}}
 if(!document.body.classList.contains('touch')){let hx=W-8*k;const own=M.ball.own===M.ctrl;const hs=own?[['a',T('mh_pass')],['x',T('mh_shoot')],['b',T('mh_sprint')]]:[['a',T('mh_tackle')],['y',T('mh_switch')],['b',T('mh_sprint')]];
  for(const [b,l] of hs.reverse()){const ww=tw(l)+26*k;hx-=ww;hint(b,l,hx,H-17*k);}}
 if(M.cmtT>0){u.globalAlpha=Math.min(1,M.cmtT);const s=T(M.cmt);const ww=tw(s)+20*k;u.fillStyle='rgba(20,27,27,.75)';u.fillRect(W/2-ww/2,30*k,ww,13*k);tx(s,W/2,33*k,{al:'c',c:'#fff'});u.globalAlpha=1;}
 if(M.goalT>0){const a=Math.min(1,(2.6-M.goalT)*4);u.globalAlpha=a;tx(T(M.lastGoal===0?'m_goal':'m_goal_them'),W/2,H*.38,{al:'c',sc:5,c:M.lastGoal===0?'#ffe36e':'#ff8080',shc:'#2a1a40'});u.globalAlpha=1;}
 if(M.half===1.5){panel(W/2-90*k,H*.4,180*k,30*k);tx(T('m_ht'),W/2,H*.4+10*k,{al:'c',c:'#ffe36e',sc:1.5});}
 if(M.end){u.fillStyle='rgba(10,14,20,.6)';u.fillRect(0,0,W,H);const r=M.score[0]>M.score[1]?'m_win':M.score[0]===M.score[1]?'m_draw':'m_lose';
  tx(T('m_ft'),W/2,H*.3,{al:'c',c:'#9aa0aa',sc:1.5});tx(`${M.score[0]} - ${M.score[1]}`,W/2,H*.4,{al:'c',sc:4,c:'#fff'});tx(T(r),W/2,H*.58,{al:'c',sc:2,c:r==='m_win'?'#7ee068':r==='m_draw'?'#ffe36e':'#ff8080'});
  if(Math.sin(S.time*5)>0)tx(T('t_press'),W/2,H*.72,{al:'c'});}}
