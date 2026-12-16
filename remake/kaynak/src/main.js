/* ===== Hygge Hattrick Remake: durum, hikaye, lig, istasyonlar, kanal turu, cizim ===== */
let state='title';
let NPCS=[],CYC=[];
SFX.kick=()=>play('kick',.55,.9+Math.random()*.2);SFX.whistle=()=>play('whistle',.6);SFX.goal=()=>play('goal',.8);
const BASEST={alpis:{spd:1.05,shot:6,pass:5,tack:4,gk:2},bayram:{spd:.95,shot:4,pass:6,tack:6,gk:2},mads:{spd:1.0,shot:5,pass:4,tack:5,gk:2},freja:{spd:1.08,shot:5,pass:5,tack:3,gk:2},
 oskar:{spd:.9,shot:2,pass:4,tack:3,gk:6},frode:{spd:1.0,shot:6,pass:6,tack:5,gk:3},yasmin:{spd:1.12,shot:6,pass:6,tack:4,gk:2}};
function squadStat(id){const b=Object.assign({},BASEST[id]||BASEST.mads);const t=S.train||0;b.shot+=Math.floor((t+3)/4);b.pass+=Math.floor((t+2)/4);b.tack+=Math.floor((t+1)/4);b.spd+=Math.floor(t/4)*.03;return b;}
function freshState(){return {v:2,stam:100,stamMax:100,dkk:100,q:0,f:{},gone:{},time:150,wx:{now:'clear'},wxT:80,lineup:['oskar','bayram','freja','mads','alpis'],squad:['alpis','bayram','mads','freja','oskar'],won:{},stations:{kgn:1},stickers:{},lg:null,lgSeason:0,train:0};}
S=freshState();
function autoLineup(){const out=S.squad.filter(i=>i!=='oskar'&&i!=='alpis').sort((a,b)=>{const A=squadStat(a),B=squadStat(b);return (B.shot+B.pass+B.tack+B.spd*10)-(A.shot+A.pass+A.tack+A.spd*10);});S.lineup=['oskar',out[0],out[1],out[2],'alpis'];}
/* --- NPC'ler --- */
function initNPCs(){NPCS=[];for(const n of MAPDATA.npcs){const o={id:n.id,img:n.img||n.id,x:n.x*16+8,y:n.y*16+8,hx:n.x*16+8,hy:n.y*16+8,dir:0,ft:0,t0:Math.random()*3,wx:0,wy:0,r:n.team?14:0};
  if(n.id==='krag')o.hidden=()=>!(S.q===0&&!S.f.intro)&&S.q!==6;
  if(n.id==='bayram'||n.id==='mads'||n.id==='freja'||n.id==='oskar')o.r=20;
  NPCS.push(o);}
 for(const p of MAPDATA.peds)NPCS.push({id:'ped',ped:true,img:p.img,x:p.x*16+8,y:p.y*16+8,hx:p.x*16+8,hy:p.y*16+8,dir:0,ft:0,t0:Math.random()*3,wx:0,wy:0,r:90,line:(Math.random()*8)|0});
 // bisikletliler: ana yollarin bisiklet seritleri
 CYC=[];const HR=[[44,1,96],[76,1,106],[120,1,178],[30,56,178]],VR=[[40,1,142],[90,1,142],[150,32,142]];
 for(let i=0;i<34;i++){if(i%2){const [y,a,b]=HR[i%HR.length];const dir=i%4<2?1:-1;CYC.push({h:1,y:(y+(dir>0?1.75:.25))*16,a:a*16,b:b*16,x:(a+Math.random()*(b-a))*16,v:dir*(70+Math.random()*30),img:'ped'+(1+i%5),ft:0});}
  else{const [x,a,b]=VR[i%VR.length];const dir=i%4<2?1:-1;CYC.push({h:0,x:(x+(dir>0?.25:1.75))*16,a:a*16,b:b*16,y:(a+Math.random()*(b-a))*16,v:dir*(70+Math.random()*30),img:'ped'+(1+i%5),ft:0});}}}
function npcUpd(dt){for(const n of NPCS){if(n.id==='yasmin'||n.id==='frode')n.img=S.squad.includes(n.id)?'captain':n.id;if(n.hidden&&n.hidden())continue;if(Math.abs(n.x-PL.x)>700||Math.abs(n.y-PL.y)>500)continue;n.t0-=dt;const d=Math.hypot(PL.x-n.x,PL.y-n.y);
  if(d<30){n.dir=Math.abs(PL.x-n.x)>Math.abs(PL.y-n.y)?(PL.x<n.x?2:3):(PL.y<n.y?1:0);n.wx=n.wy=0;continue;}
  if(!n.r)continue;
  if(n.t0<=0){if(Math.random()<.4){n.wx=0;n.wy=0;}else{const a=[0,1,2,3][(Math.random()*4)|0];n.wx=[0,0,-1,1][a];n.wy=[1,-1,0,0][a];}n.t0=1+Math.random()*3;}
  if(n.wx||n.wy){const nx=n.x+n.wx*26*dt,ny=n.y+n.wy*26*dt;const c=tileAt(0,Math.floor(nx/16),Math.floor(ny/16));
   if(Math.hypot(nx-n.hx,ny-n.hy)<n.r&&'ko.ps'.includes(c)&&!solidAt(0,{x:nx-5,y:ny-4,w:10,h:6},0)){n.x=nx;n.y=ny;n.ft+=dt*6;n.dir=n.wx?(n.wx<0?2:3):(n.wy<0?1:0);}else{n.wx=-n.wx;n.wy=-n.wy;}}}
 for(const c of CYC){if(c.h){c.x+=c.v*dt;if(c.x>c.b)c.x=c.a;if(c.x<c.a)c.x=c.b;}else{c.y+=c.v*dt;if(c.y>c.b)c.y=c.a;if(c.y<c.a)c.y=c.b;}c.ft+=dt*8;
  const d=Math.hypot(c.x-PL.x,c.y-PL.y);if(d<70&&!c.rang&&PL.mode==='walk'){c.rang=1;tone(1900,.08,'triangle',.05);setTimeout(()=>tone(1900,.08,'triangle',.05),120);}if(d>120)c.rang=0;
  if(d<9&&PL.inv<=0){PL.inv=1;PL.kx=(c.h?0:(PL.x<c.x?-1:1))*160;PL.ky=(c.h?(PL.y<c.y?-1:1):0)*160;popText(T('p_bike'),PL.x,PL.y-26,'#ffb040');SFX.hurt();shake(1.5,.15);}}}
const isTeam=id=>['bayram','mads','freja','oskar'].includes(id);
function setQ(q){if(q>S.q){S.q=q;QFLASH=1.6;SFX.ok();save();}}
function reward(r){if(r==='w'){S.dkk+=60;popText('+60 kr',PL.x,PL.y-30,'#ffe36e');SFX.coin();}else if(r==='d'){S.dkk+=20;popText('+20 kr',PL.x,PL.y-30,'#ffe36e');}}
const VEN={};for(const v of MAPDATA.venues)VEN[v.id]=v;
function playVenue(opp,vid,after){startMatch(opp,VEN[vid]||{},(r,sc)=>{reward(r);after&&after(r,sc);save();});}
function talkNPC(n){const id=n.id;n.dir=Math.abs(PL.x-n.x)>Math.abs(PL.y-n.y)?(PL.x<n.x?2:3):(PL.y<n.y?1:0);
 if(n.ped){say(null,['ped_'+n.line]);n.line=(n.line+3)%8;return;}
 if(id==='holm'){
  if(S.q===0){S.f.intro=1;say('krag',['st_krag1'],()=>say('holm',['st_krag2'],()=>say('krag',['st_krag3'],()=>say('alpis',['st_krag4'],()=>say('krag',['st_krag5'],()=>say('holm',['h_snegl'],()=>setQ(1)))))));return;}
  if(S.q===1){say('holm',['h_snegl']);return;}
  if(S.q===2){say('holm',['h_first'],()=>setQ(3));return;}
  if(S.q===3){say('holm',['h_first']);return;}
  if(S.q===4){say('holm',['h_tour','h_train']);return;}
  if(S.q===5){say('holm',['st_liga1','st_liga2','st_liga4'],()=>{lgNew();setQ(6);});return;}
  if(S.q===6){say('holm',[lgDone()?(lgTop2()?'h_final':'h_lgfail'):'h_league']);if(lgDone()&&!lgTop2()){lgNew();S.lgSeason++;}return;}
  say('holm',['h_done']);return;}
 if(isTeam(id)){say(id,['t_'+id]);return;}
 if(id==='baker'){if(S.q===1){if(S.dkk>=25){S.dkk-=25;S.f.snegl=1;SFX.coin();say('baker',['b_sell'],()=>setQ(2));}else say('baker',['b_poor']);}
  else{if(S.dkk>=15){S.dkk-=15;S.stam=S.stamMax;SFX.heal();say('baker',['b_again']);}else say('baker',['b_poor']);}return;}
 if(id==='lone'){if(S.q<4){say('lone',['l_early']);return;}const cost=40;if(S.dkk<cost){say('lone',['l_poor']);return;}S.dkk-=cost;S.train++;SFX.item();say('lone',['l_tr'+(S.train%4)]);autoLineup();save();return;}
 if(id==='guide'){if(S.dkk<30){say('guide',['g_poor']);return;}say('guide',['g_tour'],()=>{S.dkk-=30;startBoat();});return;}
 if(id==='krag'){if(S.q===6&&lgDone()&&lgTop2()){say('krag',['d_krag_challenge'],()=>startMatch('krag',{final:true},(r,sc)=>{reward(r);if(r==='w'){S.q=7;state='end';END.t=0;musMode='final';}else say('krag',['k_win']);save();}));}else say('krag',['d_krag']);return;}
 if(id==='cap_haven'){if(S.q<3){say('captain',['c_haven_early']);return;}
  if(S.q===3){say('captain',['c_haven'],()=>playVenue('haven','haven',r=>{if(r==='w'){setQ(4);say('holm',['h_after1']);}else say('holm',['h_retry']);}));return;}
  if(S.q===6&&lgNext()==='haven'){lgPlay('haven','haven');return;}say('captain',['c_haven_again'],()=>playVenue('haven','haven'));return;}
 for(const [cid,team,vid] of [['cap_valby','valby','valby'],['cap_frb','frb','frb'],['yasmin','nor','nor'],['frode','fri','fri']]){
  if(id!==cid)continue;const who=cid.startsWith('cap')||S.squad.includes(cid)?'captain':cid;
  if(S.q<4){say(who,[(cid==='yasmin'?'d_yasmin_early':cid==='frode'?'d_frode_early':'c_early')]);return;}
  if(S.q===6&&lgNext()===team){lgPlay(team,vid);return;}
  const joined=S.squad.includes(cid);const intro=joined?'c_'+team:cid==='yasmin'?'d_yasmin_m':cid==='frode'?'d_frode_m':'c_'+team;
  say(who,[intro],()=>playVenue(team,vid,r=>{if(r!=='w'){say(who,['c_again']);return;}
   if(!S.won[team]){S.won[team]=1;popText(T('p_tour',Object.keys(S.won).length),PL.x,PL.y-36,'#ffe36e');}
   if((cid==='yasmin'||cid==='frode')&&!S.squad.includes(cid)){say(cid,['d_'+cid+'_join'],()=>{S.squad.push(cid);autoLineup();SFX.item();popText(T('p_join',T('nm_'+cid)),PL.x,PL.y-30,'#7ee068');if(Object.keys(S.won).length>=4)setQ(5);});}
   else if(Object.keys(S.won).length>=4)setQ(5);}));return;}
 if(id.startsWith('cap_'))say('captain',['c_early']);}
function talkObj(o){
 if(o.t==='sign')say(null,[o.txt||'sg_valbybakke']);
 else if(o.t==='cistdoor')say(null,['d_cist']);
 else if(o.t==='roundtower')say(null,['d_rt']);
 else if(o.t==='station'){S.stations[o.sid]=1;state='travel';TR.i=0;SFX.sel();}
 else if(o.t==='boatdock')talkNPC(NPCS.find(n=>n.id==='guide'));}
/* --- Hyggeligaen: 6 takim, tek devre --- */
const LGT=['us','haven','valby','frb','nor','fri'];
function lgNew(){const sch=[];const t=LGT.slice();for(let r=0;r<5;r++){const ps=[];for(let i=0;i<3;i++)ps.push([t[i],t[5-i]]);sch.push(ps);t.splice(1,0,t.pop());}
 S.lg={r:0,sch,tab:Object.fromEntries(LGT.map(k=>[k,{p:0,w:0,d:0,l:0,gf:0,ga:0,pts:0}]))};}
function lgNext(){if(!S.lg||S.lg.r>=5)return null;const m=S.lg.sch[S.lg.r].find(p=>p.includes('us'));return m[0]==='us'?m[1]:m[0];}
function lgDone(){return S.lg&&S.lg.r>=5;}
function lgSort(){return Object.entries(S.lg.tab).sort((a,b)=>b[1].pts-a[1].pts||(b[1].gf-b[1].ga)-(a[1].gf-a[1].ga)||b[1].gf-a[1].gf);}
function lgTop2(){return lgSort().slice(0,2).some(e=>e[0]==='us');}
function lgRes(a,b,ga,gb){const A=S.lg.tab[a],B=S.lg.tab[b];A.p++;B.p++;A.gf+=ga;A.ga+=gb;B.gf+=gb;B.ga+=ga;if(ga>gb){A.w++;B.l++;A.pts+=3;}else if(ga<gb){B.w++;A.l++;B.pts+=3;}else{A.d++;B.d++;A.pts++;B.pts++;}}
function simScore(a,b){const s=t=>t==='us'?5:TEAMS[t].st.shot;const ga=Math.max(0,Math.round(Math.random()*3+(s(a)-s(b))*.3)),gb=Math.max(0,Math.round(Math.random()*3+(s(b)-s(a))*.3));return [ga,gb];}
function lgPlay(team,vid){playVenue(team,vid,(r,sc)=>{const rd=S.lg.sch[S.lg.r];for(const [a,b] of rd){if(a==='us')lgRes('us',b,sc[0],sc[1]);else if(b==='us')lgRes(a,'us',sc[1],sc[0]);else{const [x,y]=simScore(a,b);lgRes(a,b,x,y);}}
 S.lg.r++;QFLASH=1.5;if(lgDone())tip(lgTop2()?'tip_top2':'tip_lgfail',6);save();});}
/* --- istasyon menusu (DSB / S-tog) --- */
let TR={i:0};
function trList(){return MAPDATA.stations.filter(s=>S.stations[s.id]);}
function travelUpd(){const L=trList();if(P('u')){TR.i=(TR.i+L.length-1)%L.length;SFX.sel();}if(P('d')){TR.i=(TR.i+1)%L.length;SFX.sel();}if(P('b')||P('st')){state='play';SFX.sel();}
 if(P('a')){const s=L[TR.i];PL.x=s.x*16+8;PL.y=(s.y+3)*16+8;PL.lv=0;PL.mode='walk';CAM.init=false;FADE=1;state='play';SFX.ok();}}
function travelDraw(){const k=US,W=ui.width,H=ui.height;FS=Math.max(1,Math.round(k));u.fillStyle='rgba(10,14,20,.55)';u.fillRect(0,0,W,H);const L=trList();
 const pw=260*k,ph=(40+L.length*17)*k,px=W/2-pw/2,py=H/2-ph/2;panel(px,py,pw,ph);u.fillStyle='#c8102e';u.beginPath();u.arc(px+18*k,py+15*k,8*k,0,7);u.fill();tx('S',px+18*k,py+12*k,{al:'c',sh:false});
 tx(T('tr_title'),px+32*k,py+11*k,{c:'#e8c440',sc:1.3});L.forEach((s,i)=>{const y=py+32*k+i*17*k,on=i===TR.i;if(on){u.fillStyle='rgba(232,196,64,.18)';u.fillRect(px+8*k,y-4*k,pw-16*k,15*k);}tx((on?'→ ':'  ')+T(s.name),px+12*k,y,{c:on?'#fff':'#c8c2b4'});});}
/* --- kanal turu --- */
let BOAT=null;const TOURWP=[[170,64,'tour_1'],[179,64,null],[181,72,'tour_2'],[181,96,'tour_3'],[181,104,'tour_4'],[181,126,null],[181,84,null],[181,40,'tour_5'],[181,66,null],[170,64,null]];
function startBoat(){BOAT={i:0,x:TOURWP[0][0]*16,y:TOURWP[0][1]*16,cap:null,capT:0,px:PL.x,py:PL.y,dir:3};state='boat';musMode='boat';}
function boatUpd(dt){const w=TOURWP[BOAT.i+1];if(!w||P('b')){PL.x=BOAT.px;PL.y=BOAT.py;BOAT=null;state='play';musMode='city';CAM.init=false;return;}
 const tx0=w[0]*16,ty0=w[1]*16,dx=tx0-BOAT.x,dy=ty0-BOAT.y,d=Math.hypot(dx,dy);const sp=48;if(d<2){BOAT.i++;if(w[2]){BOAT.cap=w[2];BOAT.capT=7;SFX.sel();}return;}
 BOAT.x+=dx/d*Math.min(d,sp*dt);BOAT.y+=dy/d*Math.min(d,sp*dt);BOAT.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0);if(BOAT.capT>0)BOAT.capT-=dt;
 if(Math.random()<dt*8)PARTS.push({x:BOAT.x-dx/d*30+Math.random()*6,y:BOAT.y+10,vx:0,vy:0,t:.8,c:'rgba(255,255,255,.7)'});PL.x=BOAT.x;PL.y=BOAT.y;}
/* --- hava, kayit --- */
function weatherUpd(dt){S.wxT-=dt;if(S.wxT<=0){S.wxT=70+Math.random()*70;const r=Math.random();S.wx.now=r<.6?'clear':r<.85?'rain':'fog';}}
function newGame(){S=freshState();PL.x=MAPDATA.start[0]*16+8;PL.y=MAPDATA.start[1]*16+8;PL.dir=1;PL.mode='walk';PL.lv=0;PL.safe={x:PL.x,y:PL.y};initObjs();initNPCs();state='play';LS.set('hhr_save',null);QFLASH=2;CAM.init=false;}
function save(){if(state==='title')return;S.px=PL.safe.x;S.py=PL.safe.y;LS.set('hhr_save',S);}
function load(){const s=LS.get('hhr_save',null);if(!s){newGame();return;}S=Object.assign(freshState(),s);PL.x=S.px;PL.y=S.py;PL.mode='walk';PL.lv=tileAt(0,Math.floor(PL.x/16),Math.floor(PL.y/16))==='h'?1:0;PL.safe={x:PL.x,y:PL.y};initObjs();initNPCs();state='play';CAM.init=false;}
/* --- guncelleme --- */
let saveT=0,FADE=0;
function update(dt){S.time+=dt;
 if(state==='title'){titleUpd(dt);return;}if(state==='dlg'){dlgUpd(dt);return;}if(state==='pause'){pauseUpd();return;}if(state==='map'){mapUpd();return;}
 if(state==='end'){endUpd(dt);return;}if(state==='travel'){travelUpd();return;}if(state==='match'){matchUpd(dt);return;}if(state==='mpause'){if(P('st')||P('a')||P('b'))state='match';return;}
 if(state==='boat'){boatUpd(dt);partsUpd(dt);return;}
 if(P('st')){state='pause';PM.i=0;SFX.sel();return;}if(P('se')){state='map';SFX.sel();return;}
 playerUpd(dt);npcUpd(dt);partsUpd(dt);weatherUpd(dt);
 for(const o of OBJS){if(o.d.pick&&!S.gone[o.id]&&Math.abs(o.x+6-PL.x)<10&&Math.abs(o.y+8-PL.y)<10){S.gone[o.id]=1;S.stickers[o.id]=1;SFX.item();popText(T(o.id),PL.x,PL.y-30,'#ffe36e');
   const n=Object.keys(S.stickers).length;tip('p_stk',4);if(n===MAPDATA.stickers.length){S.dkk+=200;tip('p_stk_all',6);}save();}}
 for(const s of MAPDATA.stations){if(!S.stations[s.id]&&Math.abs(s.x*16-PL.x)<100&&Math.abs(s.y*16-PL.y)<80){S.stations[s.id]=1;tip('p_station',4);}}
 saveT+=dt;if(saveT>12){saveT=0;save();}}
/* --- cizim --- */
let CAM={x:0,y:0,init:false};
function sprite(img,col,row,x,y,flip){if(!img||!img.height)return;row=row%Math.max(1,(img.height/16)|0);g.drawImage(img,col*16,row*16,16,16,x,y,16,16);}
function shadowAt(x,y,w){const s=IMG.shadow;g.globalAlpha=.55;g.drawImage(s,Math.round(x-(w||12)/2),Math.round(y-3),w||12,(w||12)*2/3);g.globalAlpha=1;}
function district(tx,ty){if(ty<28&&tx>=56&&tx<176)return 'dist_nor';if(tx<48)return 'dist_valby';if(tx<96)return 'dist_frb';if(tx<176)return 'dist_city';if(ty<60)return 'dist_holmen';if(tx>=207&&ty>=76)return 'dist_christiania';return 'dist_chv';}
let VENLIGHT=[];
function render(dt){u.clearRect(0,0,ui.width,ui.height);
 if(state==='title'){const t=S.time;const gx=(Math.sin(t*.04)*.5+.5)*(MW*16-VW),gy=900+Math.sin(t*.06)*400;drawWorld(gx|0,gy|0,dt,true);g.fillStyle='rgba(20,16,40,.45)';g.fillRect(0,0,VW,VH);titleDraw();return;}
 if(state==='match'||state==='mpause'){matchDraw(dt);if(state==='mpause'){const k=US;panel(ui.width/2-80*k,ui.height/2-20*k,160*k,40*k);tx(T('paused'),ui.width/2,ui.height/2-6*k,{al:'c',c:'#ffe36e',sc:1.5});}return;}
 let tx0=PL.x-VW/2,ty0=PL.y-PL.z-VH/2;tx0=Math.max(0,Math.min(MW*16-VW,tx0));ty0=Math.max(0,Math.min(MH*16-VH,ty0));
 if(!CAM.init){CAM.x=tx0;CAM.y=ty0;CAM.init=true;}CAM.x+=(tx0-CAM.x)*Math.min(1,dt*10);CAM.y+=(ty0-CAM.y)*Math.min(1,dt*10);
 if(SHK.t>0)SHK.t-=dt;const sx=SHK.t>0?(Math.random()*2-1)*SHK.m:0,sy=SHK.t>0?(Math.random()*2-1)*SHK.m:0;if(SHK.t<=0)SHK.m=0;
 const cx=Math.round(CAM.x+sx),cy=Math.round(CAM.y+sy);
 drawWorld(cx,cy,dt,false);
 if(FADE>0){g.fillStyle=`rgba(0,0,0,${FADE})`;g.fillRect(0,0,VW,VH);FADE=Math.max(0,FADE-dt*1.5);}
 worldUi(cx,cy,dt);hudDraw(dt);
 if(state==='boat'&&BOAT.cap&&BOAT.capT>0){const k=US,W=ui.width,H=ui.height;const lines=wrap(T(BOAT.cap),Math.min(W-40*k,380*k)-24*k,1);const bh=(lines.length*15+14)*k,bw=Math.min(W-40*k,380*k);panel(W/2-bw/2,H-bh-12*k,bw,bh);lines.forEach((l,i)=>tx(l,W/2-bw/2+12*k,H-bh-12*k+9*k+i*15*k));tx(T('tour_skip'),W/2+bw/2,H-bh-24*k,{al:'r',c:'#c8c2b4'});}
 if(state==='dlg')dlgDraw();else if(state==='pause')pauseDraw();else if(state==='map')mapDraw();else if(state==='end')endDraw();else if(state==='travel')travelDraw();}
function drawWorld(cx,cy,dt,title){g.drawImage(GROUND.now,cx,cy,VW,VH,0,0,VW,VH);
 g.fillStyle='rgba(255,255,255,.7)';for(let ty=Math.floor(cy/16);ty<=Math.floor((cy+VH)/16);ty++)for(let x1=Math.floor(cx/16);x1<=Math.floor((cx+VW)/16);x1++){const c=tileAt(0,x1,ty);if((c==='w'||c==='W')&&rnd(x1,ty,3)<.18){const ph=(S.time*1.5+rnd(x1,ty,4)*6)%3;if(ph<1.2)g.fillRect(x1*16-cx+4+(rnd(x1,ty,5)*8|0),ty*16-cy+5+(rnd(x1,ty,6)*8|0),ph<.6?3:2,1);}}
 const L=[];
 for(const o of OBJS){if(!objHere(o))continue;const im=objImg(o);const w=im?im.width:16,h=im?im.height:16;if(o.x>cx+VW||o.y>cy+VH||o.x+w<cx||o.y+h<cy)continue;
  let base;if(o.t==='bld')base=o.y+o.b.h*16;else{const f=footRect(o);base=f?f.y+f.h:o.y+h;}
  if(o.t==='sticker'){L.push([o.y+10,()=>{const bob=Math.sin(S.time*4+o.x)*2;g.drawImage(im,o.x-cx,Math.round(o.y-cy+bob));if(Math.sin(S.time*6+o.y)>.7){g.fillStyle='#fff';g.fillRect(o.x-cx+9,o.y-cy-2+bob,2,2);}}]);continue;}
  if(o.t==='cistdoor'){L.push([o.y+16,()=>{const x=o.x-cx,y=o.y-cy;g.fillStyle='#55585e';g.fillRect(x-2,y-6,36,24);g.fillStyle='#3a3c40';g.fillRect(x,y-4,32,20);}]);continue;}
  if(o.t==='boatdock'){L.push([o.y-20,()=>{g.drawImage(im,o.x-cx-8,o.y-cy-2+Math.sin(S.time*2)*1);}]);continue;}
  if(!im)continue;const sway=['tree','cherry','oak48','autumn'].includes(o.t)?Math.sin(S.time*1.3+o.x*.05)*.5:0;
  L.push([base,()=>g.drawImage(im,Math.round(o.x-cx+sway),Math.round(o.y-cy))]);}
 if(!title){for(const n of NPCS){if(n.hidden&&n.hidden())continue;if(n.x<cx-20||n.x>cx+VW+20||n.y<cy-20||n.y>cy+VH+30)continue;const im=IMG['c_'+n.img];const moving=n.wx||n.wy;L.push([n.y,()=>{shadowAt(n.x-cx,n.y-cy+1);sprite(im,n.dir,moving?((n.ft|0)%4):0,Math.round(n.x-cx-8),Math.round(n.y-cy-15));}]);}
  for(const c of CYC){if(c.x<cx-20||c.x>cx+VW+20||c.y<cy-20||c.y>cy+VH+30)continue;L.push([c.y,()=>drawBike(c,cx,cy)]);}
  if(state!=='boat')L.push([PL.y+.5,()=>drawPlayer(cx,cy)]);}
 L.sort((a,b)=>a[0]-b[0]);for(const [,f] of L)f();
 if(state==='boat'&&BOAT){const im=LM.boat;g.save();g.translate(Math.round(BOAT.x-cx),Math.round(BOAT.y-cy));if(BOAT.dir===2)g.scale(-1,1);g.drawImage(im,-32,-14+Math.sin(S.time*2));g.restore();sprite(IMG.c_alpis,BOAT.dir,0,Math.round(BOAT.x-cx-4),Math.round(BOAT.y-cy-22));}
 for(const p of PARTS){g.fillStyle=p.c;g.fillRect(Math.round(p.x-cx),Math.round(p.y-cy),2,2);}
 VENLIGHT=[];for(const v of MAPDATA.venues){for(const [fx,fy] of [[0,0],[1,0],[0,1],[1,1]])VENLIGHT.push([(v.x+fx*v.w)*16,(v.y+fy*v.h)*16,90]);}
 drawLights(cx,cy);weatherDraw(dt,cx,cy);}
function drawBike(c,cx,cy){const x=Math.round(c.x-cx),y=Math.round(c.y-cy);const dir=c.h?(c.v<0?2:3):(c.v<0?1:0);
 shadowAt(x,y+1,14);g.fillStyle='#141b1b';if(c.h){g.beginPath();g.arc(x-6,y-3,3.5,0,7);g.arc(x+6,y-3,3.5,0,7);g.fill();g.fillStyle='#c0c4cc';g.fillRect(x-6,y-5,12,1);g.fillRect(x-1,y-8,1,5);}
 else{g.fillRect(x-1,y-12,2,14);g.fillStyle='#c0c4cc';g.fillRect(x-4,y-8,8,1);}
 sprite(IMG['c_'+c.img],dir,0,x-8,y-20);}
function drawPlayer(cx,cy){const im=IMG.c_alpis;const x=Math.round(PL.x-cx),y=Math.round(PL.y-cy);if(PL.inv>0&&((PL.inv*20)|0)%2)return;
 if(PL.mode==='swim'){const f=((PL.ft||0)|0)%4;g.save();g.beginPath();g.rect(x-10,y-20,20,14);g.clip();sprite(im,PL.dir,f,x-8,y-13);g.restore();g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=1;const rr=6+Math.sin(S.time*6)*1.5;g.beginPath();g.ellipse(x,y-7,rr,rr*.4,0,0,7);g.stroke();return;}
 shadowAt(x,y+1);if(PL.mode==='climb'){sprite(im,1,PL.fr<0?0:PL.fr,x-8,y-15);return;}
 let row=PL.fr<0?0:PL.fr;if(PL.roll>0)row=((PL.roll*20)|0)%4;sprite(im,PL.dir,row,x-8,y-15-Math.round(PL.z||0));
 // ayaginda top (sehirde de futbolcu)
 const [dx,dy]=DIRV[PL.dir];if(PL.fr>=0&&PL.roll<=0&&S.q>=1){const bx=x+dx*6,by=y+dy*4+1;g.fillStyle='#141b1b';g.beginPath();g.arc(bx,by-2,3,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(bx,by-2,2.2,0,7);g.fill();}}
/* --- muzik: sehir/gece/mac/tekne/final --- */
function audioInit(){if(AC)return;try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}
 for(const k in MUSIC){const a=new Audio(MUSIC[k]);a.loop=true;a.volume=0;MUS[k]=a;}
 if(AC)for(const k in SFXDATA){AC.decodeAudioData(b64buf(SFXDATA[k]),b=>{SB[k]=b;if(k==='rain'||k==='wind')ambStart(k);},()=>{});}}
function musTick(dt){let want=null;if(state==='title')want='title';else if(state==='end')want='final';else if(state==='match'||state==='mpause')want=M&&M.opp==='krag'?'final':'match';else if(state==='boat')want='boat';else if(state!=='title')want=darkness()>.35?'night':'city';
 for(const k in MUSIC){const a=MUS[k];if(!a)continue;const tgt=k===want?MUS.vol*(state==='pause'?.25:.55):0;a.volume=Math.max(0,Math.min(1,a.volume+(tgt-a.volume)*Math.min(1,dt*1.5)));if(tgt>0&&a.paused)a.play().catch(()=>{});if(tgt===0&&a.volume<.01&&!a.paused)a.pause();}
 if(AC&&S){const w=S.wx.now;for(const k in AMB){const tg=state==='play'&&((k==='rain'&&w==='rain')||(k==='wind'&&w==='fog'))?.3*SFXV:0;AMB[k].gain.value+=(tg-AMB[k].gain.value)*Math.min(1,dt);}}}
/* --- dongu --- */
let last=performance.now();
function boot(){if(imgLeft>0||!FIMG.complete){requestAnimationFrame(boot);return;}landmarks();initObjs();initNPCs();S=freshState();buildGround();last=performance.now();requestAnimationFrame(loop);}
function loop(now){requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;try{padPoll();update(dt);render(dt);musTick(dt);}catch(e){console.error(e);}eat();}
document.addEventListener('visibilitychange',()=>{if(document.hidden){save();for(const k in MUS)if(MUS[k]&&MUS[k].pause)MUS[k].pause();}});
addEventListener('pointerdown',()=>audioInit());
window.__hh={get S(){return S},set S(v){S=v},PL,get state(){return state},set state(v){state=v},get M(){return M},newGame,load,save,startMatch,tileAt,NPCS:()=>NPCS,OBJS:()=>OBJS,lgNew,lgNext,talkNPC,startBoat};
boot();
