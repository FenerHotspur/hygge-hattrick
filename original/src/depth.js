/* ===== DALGA 3: kimya, antrenman, takvim, yan aktiviteler, koleksiyon ===== */
/* --- Hygge kimyasi: birbirine pas veren ikililer baglanir --- */
const COMBOS={'freja+sami':{k:'cb_kanal',shot:.35},'hero+oskar':{k:'cb_nordvest',shot:.25},'freja+hero':{k:'cb_slot',shot:.3}};
function chemLv(pair){return Math.min(3,Math.floor(((S.chem||{})[pair]||0)/8));}
chemPair=function(pair){return chemLv(pair)*.03;};
chemAdd=function(pair){S.chem=S.chem||{};const b=chemLv(pair);S.chem[pair]=(S.chem[pair]||0)+1;if(chemLv(pair)>b){M.chemUp=(M.chemUp||[]).concat(pair);popText(T('chem_up'),'#ff9ad0',1.4);}};
chemBonus=function(){if(!M)return 0;let s=0;for(const k in (S.chem||{}))s+=chemLv(k);return Math.min(.06,s*.006);};
function comboFor(c){for(const k in COMBOS){if(chemLv(k)<2)continue;const [a,b]=k.split('+');const other=c.id===a?b:c.id===b?a:null;if(!other)continue;const p=M.A.find(x=>x.id===other);if(p)return {k,p,...COMBOS[k]};}return null;}
const _special=special;
special=function(c){const cb=comboFor(c);if(cb&&M.sp>=50){M.sp-=50;popText(T(cb.k)+'!','#ff9ad0',1.3);slowmo(.5);const p=cb.p;pose(c,'kick',.25);
  M.ball.anim={fx:c.x,fy:c.y,tx:p.x,ty:p.y,t:0,d:.3,h:8,end:()=>{M.ball.p=M.A.indexOf(p);M.phase='run';doShot(p,.82,cb.shot,0,1);}};M.phase='anim';return;}
 _special(c);};
const _tipSp=specFor;
specFor=function(p){const cb=M&&comboFor(p);if(cb&&M.sp>=50)return {k:'combo',c:50,shot:1};return _tipSp(p);};
afterMatch=function(Mx,res){if(Mx.chemUp&&Mx.chemUp.length){Mx.res.chem=T('chem_up')+': '+Mx.chemUp.map(p=>p.split('+').map(i=>T('npc_'+i)).join(' + ')).join(', ');}
 const wd=weekday();if(res==='w'&&wd===5){const extra=Math.round(Mx.res.kr*.5);S.kr+=extra;Mx.res.kr+=extra;}};
/* --- takvim --- */
const WD=['wd_man','wd_tir','wd_ons','wd_tor','wd_fre','wd_lor','wd_son'];
function weekday(){return (S.day||0)%7;}
function dayNote(){const w=weekday();return w===1||w===3?'day_train':w===5?'day_match':w===6?'day_sunday':null;}
/* --- antrenman bonusu statlara --- */
const _stats=stats;
stats=function(id){const b=_stats(id);const tr=S.train||{};for(const k in tr)b[k]+=tr[k];return b;};
/* --- koleksiyon: eski mac biletleri --- */
const TICKETS={holte:[[40,30],[3,13]],nyhavn:[[3,7],[44,27]],valby:[[30,24],[55,10]],frederiksberg:[[35,21],[8,27]],lyngby:[[11,9],[37,9]],vestegnen:[[3,16],[36,26]]};
function ticketUpd(){const L=TICKETS[MAPID];if(!L)return;S.tix=S.tix||[];L.forEach(([x,y],i)=>{const id=MAPID+i;if(S.tix.includes(id))return;if(Math.abs(S.x-x*16)<10&&Math.abs(S.y-y*16)<10){S.tix.push(id);SFX.coin();toast('tix_found','#ffe36e');
 if(S.tix.length===5){S.kr+=50;setTimeout(()=>toast('tix_5','#62e07a'),1500);}if(S.tix.length===12){S.enMax=12;setTimeout(()=>toast('tix_10','#62e07a'),1500);}SAVE();}});}
function ticketDraw(cx,cy){const L=TICKETS[MAPID];if(!L)return;S.tix=S.tix||[];L.forEach(([x,y],i)=>{if(S.tix.includes(MAPID+i))return;const px=x*16-cx,py=y*16-cy+Math.sin(TIME*3+i)*2;R('#f4ead2',px+3,py+5,10,7);R('#c8102e',px+3,py+5,10,2);R('#8a6a3a',px+5,py+9,6,1);if(((TIME*4+i)|0)%3===0){R('#fff',px+13,py+3,2,2);}});}
/* --- yeni NPC'ler: antrenman ve aktiviteler --- */
NPCM.nyhavn.push({id:'cones',x:28*16,y:22*16,dir:2,pal:{sk:'#e0b08c',hr:'#c66a2a',tc:'#1d3266',st2:'#fff',pt:'#1d3266',sh:'#fff'},name:'npc_cones',mg:'cones'},
 {id:'bike',x:8*16,y:13*16,dir:0,pal:{sk:'#f2c4a0',hr:'#2a1a12',tc:'#62e07a',pt:'#333',sh:'#222',hat:'#222'},name:'npc_bike',mg:'bike'});
NPCM.valby.push({id:'wall',x:8*16,y:29*16,dir:0,pal:{sk:'#d9a582',hr:'#8a8a8a',tc:'#3d6b3a',pt:'#2d3e5c',sh:'#222',hat:'#3d6b3a'},name:'npc_wall',mg:'wall'});
NPCM.frederiksberg.push({id:'boat',x:21*16,y:10*16,dir:0,pal:{sk:'#e8b896',hr:'#e8e8e8',tc:'#f4f4f4',st2:'#1b5fae',pt:'#22314f',sh:'#111',hat:'#f4f4f4',hat2:'#1b5fae'},name:'npc_boat',mg:'boat'});
NPCM.lyngby.push({id:'run',x:12*16,y:13*16,dir:0,pal:{sk:'#f2c4a0',hr:'#d9a441',tc:'#e33b4a',st2:'#fff',pt:'#1a1a24',sh:'#fff'},name:'npc_run',mg:'run'},
 {id:'swim',x:23*16,y:13*16,dir:0,pal:{sk:'#f0c8a8',hr:'#e8e8e8',tc:'#c8102e',pt:'#c8102e',sh:'#f0c8a8',hat:'#c8102e'},name:'npc_swim',mg:'swim'});
const MGINFO={cones:{st:'drib'},wall:{st:'afl'},run:{st:'udh'},bike:{rew:'kr'},boat:{rew:'kr'},swim:{rew:'hyg'}};
function mgTalk(n){const k=n.mg;if(S.q<3){say(n.name,['d_mg_early']);return;}const done=(S.mgDay||{})[k]===(S.day||0);if(done){say(n.name,['d_mg_done']);return;}say(n.name,['d_'+k+'_1'],()=>startMini(k));}
/* --- mini oyun motoru --- */
let MG=null;
function startMini(k){MG={k,t:0,score:0,done:0};const W=SW,H=SH;
 if(k==='run'||k==='bike'){MG.dur=k==='bike'?14:18;MG.v=0;MG.d=0;MG.last=null;MG.goal=k==='bike'?260:320;MG.rival=0;}
 if(k==='cones'){MG.dur=22;MG.px=20;MG.py=112;MG.cones=[];for(let i=0;i<6;i++)MG.cones.push({x:60+i*30,y:112});MG.gate=0;MG.gates=MG.cones.map((c,i)=>({x:c.x,y:c.y+(i%2?-22:22)}));MG.hit=0;}
 if(k==='wall'){MG.n=0;MG.ok=0;MG.pos=0;MG.dir=1;MG.zone=.22;MG.cool=0;}
 if(k==='boat'){MG.dur=25;MG.bx=128;MG.sc=0;MG.items=[];MG.got=0;}
 if(k==='swim'){MG.n=0;MG.ok=0;MG.cold=0;MG.hold=0;}
 state='mini';eat();}
function miniEnd(win){const k=MG.k;MG.done=1;MG.win=win;S.mgDay=S.mgDay||{};S.mgDay[k]=S.day||0;const dbl=dayNote()==='day_train';MG.msg=[];
 if(win){const inf=MGINFO[k];if(inf.st){S.train=S.train||{};const cur=S.train[inf.st]||0;if(cur<3){S.train[inf.st]=Math.min(3,cur+(dbl?2:1));MG.msg.push(T('mg_stat')+' '+T('st_'+inf.st)+' +'+(S.train[inf.st]-cur));}else MG.msg.push(T('mg_max'));}
  if(inf.rew==='kr'){const kr=dbl?30:20;S.kr+=kr;MG.msg.push('+'+kr+' '+T('hud_dkk'));}
  if(inf.rew==='hyg'){if(!S.badge_swim){S.badge_swim=1;MG.msg.push(T('mg_swimbadge'));}else{S.en=S.enMax;MG.msg.push(T('energy_full'));}}
  SFX.quest();} else {MG.msg.push(T('mg_try'));SFX.no();}
 S.xp=(S.xp||0)+(win?15:5);addXP(0);SAVE();}
function miniUpd(dt){const m=MG;if(P('lang'))setLang(nextLang());
 if(m.done){if(P('a')||P('b')||P('st')){state='world';MG=null;eat();}return;}
 m.t+=dt;
 if(m.k==='run'||m.k==='bike'){const L=P('l')||P('a'),Rr=P('r')||P('b');if(L||Rr){const s=L?'L':'R';if(s!==m.last){m.v=Math.min(m.k==='bike'?34:26,m.v+3.2);m.last=s;}else m.v=Math.max(0,m.v-4);}
  m.v=Math.max(0,m.v-dt*6);m.d+=m.v*dt;m.rival+=(m.k==='bike'?17:0)*dt;if(m.d>=m.goal)miniEnd(m.k==='bike'?m.d>m.rival:true);else if(m.t>=m.dur)miniEnd(false);}
 if(m.k==='cones'){const sp=70*dt;if(Hd('l'))m.px-=sp;if(Hd('r'))m.px+=sp;if(Hd('u'))m.py-=sp;if(Hd('d'))m.py+=sp;m.px=clamp(m.px,8,248);m.py=clamp(m.py,56,200);
  for(const c of m.cones)if(Math.hypot(c.x-m.px,c.y-m.py)<7&&m.cool<=0){m.t+=1;m.cool=.6;SFX.no();m.hit++;shake(1,.15);}m.cool=(m.cool||0)-dt;
  const gt=m.gates[m.gate];if(gt&&Math.hypot(gt.x-m.px,gt.y-m.py)<12){m.gate++;SFX.sel();burst(m.px,m.py,['#ffe36e'],6,40);}
  if(m.gate>=m.gates.length&&m.px>236)miniEnd(true);else if(m.t>=m.dur)miniEnd(false);}
 if(m.k==='wall'){m.cool-=dt;m.pos+=m.dir*dt*(1.1+m.n*.08);if(m.pos>1){m.pos=1;m.dir=-1;}if(m.pos<0){m.pos=0;m.dir=1;}
  if(P('a')&&m.cool<=0){m.n++;m.cool=.35;const z=Math.abs(m.pos-.5)<m.zone/2;if(z){m.ok++;SFX.ok();burst(200,112,['#fff'],8,50);}else SFX.no();m.zone=Math.max(.1,m.zone-.012);if(m.n>=10)miniEnd(m.ok>=7);}}
 if(m.k==='boat'){if(Hd('l'))m.bx-=80*dt;if(Hd('r'))m.bx+=80*dt;m.sc+=dt*50;const bank=x=>48+Math.sin(x/40)*22;const lb=bank(m.sc+170),rb=SW-bank(m.sc+90+170);if(m.bx<lb+8||m.bx>rb-8){m.bx=clamp(m.bx,lb+8,rb-8);m.t+=dt*1.5;}
  if(Math.random()<dt*1.1){const y=-10,b=bank(m.sc+170+180);m.items.push({x:b+20+Math.random()*(SW-2*b-40),y});}
  for(const it of m.items){it.y+=50*dt;if(!it.got&&Math.abs(it.x-m.bx)<10&&Math.abs(it.y-170)<10){it.got=1;m.got++;SFX.coin();burst(it.x,it.y,['#fff','#ffe36e'],8,40);}}
  m.items=m.items.filter(i=>i.y<SH+10&&!i.got);if(m.got>=6)miniEnd(true);else if(m.t>=m.dur)miniEnd(false);}
 if(m.k==='swim'){if(Hd('a')){m.hold=1;m.cold=Math.min(1.05,m.cold+dt*.55);}else if(m.hold){m.hold=0;m.n++;const ok=m.cold>=.7&&m.cold<=.9;if(ok){m.ok++;SFX.ok();burst(128,150,['#bfe0f5','#fff'],14,60,30);}else{SFX.no();}m.cold=0;if(m.n>=3)miniEnd(m.ok>=2);}
  if(m.cold>1){m.cold=0;m.hold=0;m.n++;SFX.no();shake(2,.2);if(m.n>=3)miniEnd(m.ok>=2);}}
 fxUpd(dt);}
function miniDraw(){const m=MG,k=m.k;
 if(k==='run'||k==='bike'){const lake=k==='run';const gr=g.createLinearGradient(0,0,0,120);gr.addColorStop(0,lake?'#9cc7e8':'#7fb4dc');gr.addColorStop(1,'#e8f4ff');g.fillStyle=gr;g.fillRect(0,0,SW,120);
  for(let i=0;i<12;i++){const x=((i*40-m.d*1.2)%(SW+80)+SW+80)%(SW+80)-40;if(lake){R('#1f4f2a',x,80,24,40);R('#2b6a36',x+4,70,16,30);}else{R(['#c8463a','#f0b43a','#3f7cc0','#efdcb4'][i%4],x,70,34,50);R('#7e2f26',x-2,66,38,4);}}
  R(lake?'#2c6a8f':'#4a5262',0,120,SW,30);R(lake?'#c9b48a':'#e9edf2',0,150,SW,4);R(lake?'#c9b48a':'#4a5262',0,154,SW,40);for(let i=0;i<10;i++){const x=((i*30-m.d*4)%SW+SW)%SW;R(lake?'#b8a377':'#e9edf2',x,168,10,2);}
  R('#4f9a3c',0,194,SW,30);
  const px=60;if(k==='bike'){g.strokeStyle='#222';g.lineWidth=2;g.beginPath();g.arc(px+2,170,5,0,7);g.arc(px+18,170,5,0,7);g.stroke();R('#c8102e',px+2,164,16,2);person(px+2,148,2,(m.d/6|0)%4,PALS.hero);
   const rx=px+(m.rival-m.d)*1.5;if(rx>-30&&rx<SW+30){g.beginPath();g.arc(rx+2,174,5,0,7);g.arc(rx+18,174,5,0,7);g.stroke();R('#62e07a',rx+2,168,16,2);person(rx+2,152,2,(m.rival/6|0)%4,NPCS.find(n=>n.id==='bike').pal);}}
  else person(px,150,2,(m.d/5|0)%4,PALS.hero);
  panel(4,4,248,26);txt(T('mg_'+k),10,9,'#ffe36e');txt(Math.floor(m.d)+'/'+m.goal+' M',10,19,'#fff',0);txt(Math.max(0,Math.ceil(m.dur-m.t))+'S',220,19,'#fff',0);R('#0b1030',90,20,100,5);R('#62e07a',91,21,98*m.v/(k==='bike'?34:26),3);
  if(!m.done)txtC(T('mg_alt'),208,'#fff');}
 if(k==='cones'){R('#2e8a4a',0,0,SW,SH);for(let x=0;x<SW;x+=32)R(((x/32)%2)?'#339350':'#2e8a4a',x,40,32,184);R('#e9f0ea',0,40,SW,1);
  m.gates.forEach((gt,i)=>{if(i>=m.gate){g.strokeStyle=i===m.gate?'#ffe36e':'rgba(255,255,255,.4)';g.beginPath();g.arc(gt.x,gt.y,8,0,7);g.stroke();}});
  for(const c of m.cones){R('#e8862e',c.x-3,c.y-6,6,8);R('#fff',c.x-2,c.y-3,4,1);R('#c8602a',c.x-4,c.y+1,8,2);}
  R('#fff',238,90,2,44);person(m.px-8,m.py-14,(Hd('l')?1:Hd('u')?3:Hd('d')?0:2),Hd('l')||Hd('r')||Hd('u')||Hd('d')?((TIME*10)|0)%4:-1,PALS.hero);R('#fff',m.px+3,m.py+2,4,4);
  panel(4,4,248,26);txt(T('mg_cones'),10,9,'#ffe36e');txt(T('mg_gates')+' '+m.gate+'/'+m.gates.length,10,19,'#fff',0);txt(Math.max(0,Math.ceil(m.dur-m.t))+'S',220,19,'#fff',0);
  if(!m.done)txtC(T('mg_cones_hint'),210,'#fff');}
 if(k==='wall'){R('#8e3b2b',0,0,SW,SH);for(let y=0;y<SH;y+=8)for(let x=(y/8)%2*8;x<SW;x+=16)R('#7a3124',x,y,15,7);R('#4aa045',0,150,SW,74);R('#fff',196,60,40,40);R('#d8d8d8',198,62,36,36);
  person(60,140,2,-1,PALS.hero);const bx=80+(m.cool>0?(.35-m.cool)/.35*110:0);R('#fff',bx,150,5,5);
  panel(28,30,200,22);const zx=36+184*(.5-m.zone/2);R('#2a3a6a',36,38,184,8);R('#62e07a',zx,38,184*m.zone,8);R('#ffe36e',36+184*m.pos-1,35,3,14);
  panel(4,4,248,22);txt(T('mg_wall')+'  '+m.ok+'/'+m.n+'  ('+T('mg_need7')+')',10,10,'#ffe36e',0);if(!m.done)txtC(T('mg_wall_hint'),208,'#fff');}
 if(k==='boat'){const bank=x=>48+Math.sin(x/40)*22;R('#2c6a8f',0,0,SW,SH);for(let y=0;y<SH;y+=4){const lb=bank(m.sc+(SH-y)),rb=bank(m.sc+90+(SH-y));R('#4f9a3c',0,y,lb,4);R('#4f9a3c',SW-rb,y,rb,4);R('#c9b48a',lb-3,y,3,4);R('#c9b48a',SW-rb,y,3,4);}
  for(let i=0;i<10;i++){const y=((i*30+m.sc*1.2)%SH);R('#4a8db3',90+hsh(i,3)%80,y,6,1);}
  for(const it of m.items){R('#fff',it.x-3,it.y-3,6,6);R('#222',it.x-1,it.y-1,2,2);}
  R('#6b3b1f',m.bx-8,162,16,22);R('#9a5a2c',m.bx-7,163,14,4);person(m.bx-8,160,3,((TIME*4)|0)%2?0:2,PALS.hero);R('#8a5c34',m.bx-14+Math.sin(TIME*6)*3,172,28,2);
  panel(4,4,248,22);txt(T('mg_boat')+'  '+m.got+'/6',10,10,'#ffe36e',0);txt(Math.max(0,Math.ceil(m.dur-m.t))+'S',220,10,'#fff',0);if(!m.done)txtC(T('mg_boat_hint'),208,'#fff');}
 if(k==='swim'){const gr=g.createLinearGradient(0,0,0,130);gr.addColorStop(0,'#b8c8d8');gr.addColorStop(1,'#e8eef4');g.fillStyle=gr;g.fillRect(0,0,SW,130);R('#1f4f2a',0,96,SW,34);R('#2c6a8f',0,130,SW,94);R('#8a5c34',0,120,140,8);
  const dip=m.hold?m.cold*18:0;person(110,108+dip,0,-1,{sk:'#f0c8a8',hr:'#d9a441',tc:'#f0c8a8',pt:'#c8102e',sh:'#f0c8a8'},m.hold?null:'cheer');R('#2c6a8f',90,132,60,30);for(let i=0;i<6;i++)R('#4a8db3',96+i*9,133+Math.sin(TIME*4+i)*1,6,1);
  panel(28,30,200,22);R('#2a3a6a',36,38,184,8);R('#8fd0ff',36+184*.7,38,184*.2,8);R(m.cold>.9?'#ff6060':'#ffe36e',36,38,184*Math.min(1,m.cold),8);
  panel(4,4,248,22);txt(T('mg_swim')+'  '+m.ok+'/'+m.n,10,10,'#ffe36e',0);if(!m.done)txtC(T('mg_swim_hint'),208,'#fff');}
 fxDrawScreen();for(const p of FX.parts)R(p.c,p.x,p.y,p.s,p.s);
 if(m.done){panel(40,80,176,70);txtC(T(m.win?'mg_win':'mg_lose'),90,m.win?'#ffe36e':'#ff8080');(m.msg||[]).forEach((l,i)=>txtC(l,106+i*11,'#fff',0));txtC(T('m_cont_a'),138,'#c8d4ff',0);}}
