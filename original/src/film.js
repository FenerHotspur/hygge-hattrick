/* ===== PARTI 6b: biograf ('Mikkelsen-Banden'), Big Bowl, Nordisk Film statist ===== */
/* --- filmens figurer (original bande - ingen kopi) --- */
const FP={ejnar:{sk:'#e8c4a8',hr:'#6a6a6a',tc:'#3a3a44',st:'#e8e8e8',pt:'#3a3a44',sh:'#111',hat:'#4a4a52'},
 preben:{sk:'#f0c8a8',hr:'#c66a2a',tc:'#8a6a3a',st2:'#c8b890',pt:'#5a4a3a',sh:'#3a2414'},
 lillemor:{sk:'#f2c4a0',hr:'#e8c25a',tc:'#b9536f',st2:'#f4f4f4',pt:'#5a4a6a',sh:'#3a2a1e'},
 bager:{sk:'#f0c8a8',hr:'#e8e8e8',tc:'#f6f3ec',pt:'#ddd6c8',sh:'#5a3a1e',hat:'#ffffff'},
 betjent:{sk:'#e0b08c',hr:'#1a1a24',tc:'#1d3266',st2:'#f0c838',pt:'#1d3266',sh:'#111',hat:'#1d3266',hat2:'#f0c838'},
 vagt:{sk:'#d9a582',hr:'#1a1a24',tc:'#1a1a24',st:'#e8e8e8',pt:'#1a1a24',sh:'#111'}};
// baggrunde
function fbPrison(){R('#5a5a62',0,0,SW,SH);for(let x=0;x<SW;x+=32){R('#4a4a52',x,0,2,150);}R('#3a3a42',0,150,SW,74);R('#2b2b33',96,40,64,90);for(let i=0;i<5;i++)R('#1a1a24',100+i*13,44,3,82);R('#f4f0e6',28,60,50,24);txt('VESTRE',34,66,'#3a3a42',0);txt('FÆNGSEL',34,76,'#3a3a42',0);}
function fbFlat(){R('#8a6a4a',0,0,SW,150);for(let x=0;x<SW;x+=24)R('#7a5a3a',x,0,12,150);R('#5a3a24',0,150,SW,74);R('#c8b890',150,40,60,46);R('#8fd0ff',154,44,52,38);R('#fff',176,44,2,38);R('#3a2414',40,110,70,26);R('#c8102e',44,104,62,8);R('#f4f0e6',60,88,30,16);txt('PLAN',63,93,'#c8102e',0);}
function fbStreet(){R('#8fb8d8',0,0,SW,90);R('#b88a6a',0,40,SW,70);for(let x=0;x<SW;x+=40){R('#a07a5a',x,40,38,70);R('#f4e8c8',x+8,52,10,14);R('#f4e8c8',x+22,52,10,14);R('#f4e8c8',x+8,78,10,14);}R('#6a6a72',0,110,SW,60);R('#ddd',0,138,SW,2);R('#3a3a42',0,170,SW,54);
 R('#f6f3ec',150,62,70,48);R('#c8102e',150,56,70,8);txt('BAGERI',164,58,'#fff',0);R('#5a3a24',176,86,18,24);}
function fbBakery(){R('#f4e8c8',0,0,SW,150);for(let x=0;x<SW;x+=16)R('#e8dcb8',x,0,8,150);R('#8a6a4a',0,150,SW,74);R('#5a3a24',20,96,120,40);for(let i=0;i<6;i++){R('#c8843a',28+i*18,88,12,8);R('#8a5020',30+i*18,90,8,2);}
 R('#4a4a52',176,70,52,64);R('#6a6a72',180,74,44,56);R('#c8c8d0',214,96,6,10);R('#c8102e',196,88,12,12);txt('1957',189,120,'#c8c8d0',0);}
function fbSewer(){R('#2a3a2a',0,0,SW,SH);for(let y=0;y<150;y+=12)for(let x=(y/12%2)*12;x<SW;x+=24)R('#344a34',x,y,22,10);R('#1a2a3a',0,150,SW,40);for(let x=0;x<SW;x+=8)R('#3a5a7a',x+((TIME*20)%8),160+(x%3)*6,4,1);R('#4a3a2a',0,190,SW,34);}
function fbBowl(){R('#1a1040',0,0,SW,SH);for(let i=0;i<8;i++){const c=['#ff4a9a','#8fd0ff','#ffe36e','#62e07a'][i%4];R(c,i*34,0,2,120);}R('#c8a060',30,120,196,104);for(let i=0;i<5;i++)R('#b08850',40+i*38,120,2,104);for(let i=0;i<4;i++)R('#fff',112+i*8-(i%2)*4,124+(i>>1)*6,3,6);txt('BIG BOWL',100,20,'#ffe36e');}
function fbPolice(){R('#c8d0d8',0,0,SW,150);R('#1d3266',0,0,SW,20);txt('POLITI',100,6,'#fff');R('#8a8a92',0,150,SW,74);R('#5a3a24',60,110,140,30);R('#f4f4f4',100,100,40,10);}
// mellemtekster/faser: [baggrund, figurer, undertekst, publikum-kommentar]
const FILMSC=[
 {bg:'card',t:'fl_title'},
 {bg:fbPrison,cast:[['ejnar',112,132,0]],sub:['fl_s1a','fl_s1b']},
 {bg:fbPrison,cast:[['ejnar',170,132,1],['preben',100,134,2],['lillemor',50,134,2]],sub:['fl_s2a','fl_s2b','fl_s2c'],aud:['alpis','fa_1']},
 {bg:fbFlat,cast:[['ejnar',40,134,0],['preben',120,136,0],['lillemor',180,136,0]],sub:['fl_s3a','fl_s3b','fl_s3c','fl_s3d'],aud:['bayram','fa_2']},
 {bg:fbStreet,cast:[['ejnar',60,140,2],['preben',16,142,2],['bager',196,140,1]],sub:['fl_s4a','fl_s4b','fl_s4c']},
 {bg:fbSewer,cast:[['ejnar',120,136,2],['preben',74,138,2],['lillemor',28,138,2]],sub:['fl_s5a','fl_s5b','fl_s5c'],aud:['alpis','fa_3']},
 {bg:fbBakery,cast:[['ejnar',140,134,2],['preben',96,136,2]],sub:['fl_s6a','fl_s6b','fl_s6c','fl_s6d'],safe:1},
 {bg:fbBowl,cast:[['lillemor',70,150,0],['vagt',160,150,1]],sub:['fl_s7a','fl_s7b'],aud:['bayram','fa_4']},
 {bg:fbPolice,cast:[['ejnar',40,134,0],['preben',90,136,0],['betjent',180,132,1]],sub:['fl_s8a','fl_s8b','fl_s8c']},
 {bg:fbPrison,cast:[['ejnar',96,132,2],['preben',150,134,1]],sub:['fl_s9a','fl_s9b','fl_s9c']},
 {bg:'card',t:'fl_end',aud:['alpis','fa_5']}];
let FILM=null;
function startFilm(){FILM={i:0,j:0,t:0,ch:0,aud:0,quiet:0};state='film';eat();}
function filmUpd(dt){const f=FILM,s=FILMSC[f.i];f.t+=dt;if(P('st')){filmEnd(0);return;}
 if(f.aud){f.ch+=dt*55;if(P('a')||P('b')){if(f.ch<T(s.aud[1]).length)f.ch=999;else{f.aud=0;f.i++;f.j=0;f.t=0;f.ch=0;if(f.i>=FILMSC.length){filmEnd(1);return;}}SFX.sel();}return;}
 const n=s.sub?s.sub.length:1;f.ch+=dt*50;
 if(P('a')||P('b')||(f.t>(s.sub?3.6:3.2)&&f.ch>(s.sub?T(s.sub[f.j]).length+70:90))){SFX.txt();f.j++;f.t=0;f.ch=0;if(f.j>=n){if(s.aud){f.aud=1;f.ch=0;return;}f.i++;f.j=0;if(f.i>=FILMSC.length){filmEnd(1);return;}}}}
function filmEnd(full){S.films=(S.films||0)+1;state='world';FILM=null;eat();if(full){if((S.filmDay)!==(S.day||0)){S.filmDay=S.day||0;S.en=S.enMax;const up=addXP(25);toast(up?'res_levelup':'film_done','#ff9ad0');S.chem=S.chem||{};S.chem['alpis+bayram']=(S.chem['alpis+bayram']||0)+3;}else toast('film_again','#ffe36e');SFX.quest();}SAVE();}
function filmDraw(){const f=FILM,s=FILMSC[f.i];g.setTransform(1,0,0,1,0,0);R('#000',0,0,SW,SH);
 g.save();g.beginPath();g.rect(0,16,SW,162);g.clip();
 if(s.bg==='card'){R('#111',0,0,SW,SH);for(let i=0;i<12;i++)R('#1c1c1c',0,24+i*16,SW,1);const ln=wrap(T(s.t),200);ln.forEach((l,i)=>txtC(l,90+i*12-ln.length*6,i===0?'#fff':'#c8c8c8'));R('#fff',60,70,136,1);R('#fff',60,134,136,1);}
 else{const ox=Math.sin(f.t*.4)*4;g.save();g.translate(ox,0);s.bg();
  if(s.safe){const k=Math.min(1,f.j/3);R('#2b2b33',182,76,40*(1-k),52);}
  for(const [id,x,y,dir] of s.cast){const bob=((f.t*2+x)|0)%2;const talk=s.sub&&((id==='ejnar'&&f.j%2===0)||(id!=='ejnar'&&f.j%2===1));g.save();g.translate(x,y-12-(talk?bob*2:0));g.scale(2,2);person(0,0,dir,talk?((f.t*6)|0):-1,FP[id],null);g.restore();}
  g.restore();if(s.bg===fbSewer||s.bg===fbBowl)R('rgba(0,0,0,.2)',0,0,SW,SH);}
 g.restore();
 // undertekster
 if(s.sub&&!f.aud){const full=T(s.sub[f.j]);const sh=full.slice(0,f.ch|0);const ln=wrap(sh,236);ln.slice(0,4).forEach((l,i)=>txtC(l,184+i*10,'#fff'));}
 if(f.aud){const who=s.aud[0],full=T(s.aud[1]),sh=full.slice(0,f.ch|0);R('rgba(0,0,0,.75)',0,148,SW,76);portrait(6,160,PALS[who],'happy');txt(T('npc_'+who),48,156,'#ffe36e',0);wrap(sh,200).slice(0,5).forEach((l,i)=>txt(l,48,168+i*10,'#fff',0));}
 txt(T('fl_skip'),SW-txtW(T('fl_skip'))-4,4,'#666',0);}
function filmGrain(){if(!FILM)return;for(let i=0;i<14;i++)R('rgba(255,255,240,'+(Math.random()*.25)+')',Math.random()*SW,16+Math.random()*162,1,1);
 if(Math.random()<.25){const x=Math.random()*SW;R('rgba(255,255,240,.18)',x,16,1,162);}if(Math.random()<.06)R('rgba(255,255,255,.06)',0,16,SW,162);
 const fl=Math.sin(TIME*40)*.04+.04;R('rgba(0,0,0,'+fl+')',0,16,SW,162);}
/* ========== BIG BOWL: 5 runder bowling ========== */
let BW=null;
function pinsNew(){const p=[];for(let r=0;r<4;r++)for(let c=0;c<=r;c++)p.push({x:128+(c-r/2)*14,y:46-r*10,up:1,vx:0,vy:0,a:0});return p;}
function startBowl(){if(S.kr<20){say(null,['d_bowl_poor']);return;}say(null,['d_bowl_in'],()=>{S.kr-=20;SFX.coin();BW={fr:0,roll:0,pins:pinsNew(),ph:'aim',ax:128,ad:1,pw:0,pd:1,ball:null,scores:[],cur:[],t:0,msg:null};state='bowl';eat();});}
function bowlUpd(dt){const b=BW;b.t+=dt;if(b.msg){b.msg.t-=dt;if(b.msg.t<=0)b.msg=null;}
 if(b.ph==='aim'){b.ax+=b.ad*dt*70;if(b.ax>170||b.ax<86)b.ad*=-1;if(P('a')){b.ph='pow';SFX.sel();}if(P('b')||P('st')){bowlQuit();return;}}
 else if(b.ph==='pow'){b.pw+=b.pd*dt*1.6;if(b.pw>1){b.pw=1;b.pd=-1;}if(b.pw<0){b.pw=0;b.pd=1;}if(P('a')){b.ph='roll';const spin=(Math.random()-.5)*(1.2-b.pw)*30;b.ball={x:b.ax,y:196,vy:-(120+b.pw*170),vx:spin*.3};SFX.ok();}}
 else if(b.ph==='roll'){const bl=b.ball;bl.x+=bl.vx*dt;bl.y+=bl.vy*dt;if(bl.x<84||bl.x>172){bl.vx=0;bl.gut=1;bl.x=Math.max(80,Math.min(176,bl.x));}
  for(const p of b.pins){if(p.up&&!bl.gut&&Math.hypot(p.x-bl.x,p.y-bl.y)<9){p.up=0;const pw=-bl.vy/290;p.vx=(p.x-bl.x)*6+(Math.random()-.5)*40;p.vy=-60*pw-20;SFX.no();shake(1,.1);}}
  for(const p of b.pins)if(!p.up&&p.vy){p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=dt*8;p.vy*=.94;p.vx*=.94;for(const q of b.pins)if(q.up&&Math.hypot(q.x-p.x,q.y-p.y)<8&&Math.random()<.6){q.up=0;q.vx=p.vx*.7+(Math.random()-.5)*30;q.vy=p.vy*.8;}if(Math.abs(p.vy)<2)p.vy=0;}
  if(bl.y<-10){b.ph='done';b.t=0;}}
 else if(b.ph==='done'){if(b.t>.9){const down=b.pins.filter(p=>!p.up).length-(b.prev||0);b.cur.push(down);const tot=b.pins.filter(p=>!p.up).length;
   const strike=b.roll===0&&tot===10,spare=b.roll===1&&tot===10;if(strike){b.msg={k:'bw_strike',t:1.4};confetti();SFX.quest();}else if(spare){b.msg={k:'bw_spare',t:1.4};SFX.quest();}else if(tot===0&&b.roll===0){b.msg={k:'bw_gutter',t:1.2};}
   if(b.roll===0&&!strike){b.roll=1;b.prev=tot;b.pins=b.pins.filter(p=>p.up).concat(b.pins.filter(p=>!p.up).map(p=>Object.assign(p,{gone:1})));}
   else{b.scores.push({r:b.cur.slice(),x:strike,s:spare});b.cur=[];b.roll=0;b.prev=0;b.fr++;b.pins=pinsNew();if(b.fr>=5){b.ph='end';b.t=0;bowlScore();return;}}
   b.ph='aim';b.pw=0;b.ball=null;}}
 else if(b.ph==='end'){if(b.t>1&&(P('a')||P('st')))bowlQuit();}}
function bowlScore(){const b=BW;let s=0;b.scores.forEach((f,i)=>{let v=f.r.reduce((a,c)=>a+c,0);const nx=b.scores[i+1],nx2=b.scores[i+2];if(f.x&&nx){v+=nx.r[0]+(nx.r[1]!=null?nx.r[1]:(nx2?nx2.r[0]:0));}else if(f.s&&nx)v+=nx.r[0];s+=v;f.tot=s;});b.total=s;
 const kr=Math.round(s/3);b.kr=kr;S.kr+=kr;const best=S.bowlBest||0;b.best=s>best;if(s>best)S.bowlBest=s;const up=addXP(Math.round(s/4));SAVE();}
function bowlQuit(){state='world';BW=null;eat();SAVE();}
function bowlDraw(){const b=BW;g.setTransform(1,0,0,1,0,0);R('#1a1040',0,0,SW,SH);for(let i=0;i<10;i++){const c=['#ff4a9a','#8fd0ff','#ffe36e','#62e07a'][i%4];R(c,i*28+((TIME*20)%28),0,3,SH);}R('rgba(10,6,30,.7)',0,0,SW,SH);
 R('#c8a060',84,10,88,206);for(let i=0;i<6;i++)R('#b08850',84+i*17,10,1,206);R('#2a2040',78,10,6,206);R('#2a2040',172,10,6,206);for(let i=0;i<7;i++)R('#5a3a24',96+i*10,150,3,4);
 for(const p of BW.pins){if(p.gone)continue;if(p.up){R('#fff',p.x-2,p.y-4,5,9);R('#c8102e',p.x-2,p.y-1,5,1);R('rgba(0,0,0,.3)',p.x-2,p.y+5,5,1);}else{g.save();g.translate(p.x,p.y);g.rotate(p.a);R('#ddd',-2,-4,5,9);R('#c8102e',-2,-1,5,1);g.restore();}}
 if(b.ph==='aim'||b.ph==='pow'){R('#3050c0',b.ax-4,192,9,9);R('#8fd0ff',b.ax-2,193,2,2);for(let y=180;y>60;y-=10)R('rgba(255,255,255,.25)',b.ax,y,1,4);}
 if(b.ball){R('#3050c0',b.ball.x-4,b.ball.y-4,9,9);R('#8fd0ff',b.ball.x-2,b.ball.y-3,2,2);}
 if(b.ph==='pow'){panel(186,60,22,110);const h=Math.round(b.pw*100);R(b.pw>.75?'#62e07a':b.pw>.4?'#ffe36e':'#ff8080',190,164-h,14,h);txt(T('bw_pow'),182,174,'#fff',0);}
 // score-tavle
 panel(4,4,72,24+5*14);txt(T('bw_title'),10,9,'#ffe36e',0);for(let i=0;i<5;i++){const f=b.scores[i],y=22+i*14;txt(String(i+1),10,y,i===b.fr?'#ffe36e':'#8fa4e8',0);
  if(f){txt(f.x?'X':f.s?f.r[0]+' /':f.r.join(' '),24,y,'#fff',0);if(f.tot!=null)txt(String(f.tot),54,y,'#62e07a',0);}else if(i===b.fr&&b.cur.length)txt(b.cur.join(' '),24,y,'#fff',0);}
 panel(180,4,72,32);txt(T('bw_best'),186,9,'#8fd0ff',0);txt(String(S.bowlBest||0),186,20,'#fff',0);
 txtC(T(b.ph==='aim'?'bw_hint_aim':b.ph==='pow'?'bw_hint_pow':''),SH-10,'#c8d4ff',0);
 if(b.msg){const t=T(b.msg.k);g.save();g.translate(SW/2,100);g.scale(2,2);txt(t,-txtW(t)/2,-4,'#ffe36e','#10142a');g.restore();}
 if(b.ph==='end'){panel(44,70,168,86);txtC(T('bw_final'),78,'#ffe36e');txtC(String(b.total),94,'#fff');txtC('+'+b.kr+' '+T('hud_dkk'),108,'#62e07a',0);if(b.best)txtC(T('bw_record'),120,'#ff9ad0',0);wrap(T(b.total>=100?'bw_c_hi':b.total>=50?'bw_c_mid':'bw_c_lo'),150).slice(0,2).forEach((l,i)=>txtC(l,132+i*9,'#c8d4ff',0));}}
/* ========== NORDISK FILM: statist-casting (reaktionsspil) ========== */
const ACTP=[['ac_sad','d'],['ac_run','r'],['ac_jump','a'],['ac_scream','b'],['ac_look','u'],['ac_back','l'],['ac_hygge','a'],['ac_dogme','d'],['ac_viking','b'],['ac_kiss','u'],['ac_rain','l'],['ac_pause','r']];
let ACT=null;
function startAct(){if((S.actDay)===(S.day||0)){say(null,['d_act_done']);return;}ACT={i:0,t:0,lim:2.2,ok:0,list:[],res:null,flash:0};for(let i=0;i<10;i++)ACT.list.push(ACTP[hsh(i+(S.day||0)*13,91)%ACTP.length]);ACT.ph='intro';state='act';eat();}
function actUpd(dt){const a=ACT;a.t+=dt;if(a.flash>0)a.flash-=dt;
 if(a.ph==='intro'){if(a.t>1.2&&(P('a')||P('st'))){a.ph='go';a.t=0;eat();}return;}
 if(a.ph==='end'){if(a.t>1&&(P('a')||P('st'))){state='world';ACT=null;eat();}return;}
 if(a.ph==='res'){if(a.t>.7){a.i++;a.t=0;a.ph='go';a.lim=Math.max(1.05,a.lim-.12);if(a.i>=a.list.length){actFinish();}}return;}
 const want=a.list[a.i][1];let hit=null;for(const k of ['u','d','l','r','a','b'])if(P(k)){hit=k;break;}
 if(hit){a.res=hit===want?'ok':'bad';if(a.res==='ok'){a.ok++;SFX.ok();a.flash=.3;}else{SFX.no();shake(2,.2);}a.ph='res';a.t=0;}
 else if(a.t>a.lim){a.res='late';SFX.no();a.ph='res';a.t=0;}}
function actFinish(){const a=ACT;a.ph='end';a.t=0;S.actDay=S.day||0;a.kr=a.ok*6+(a.ok>=9?30:0);S.kr+=a.kr;addXP(a.ok*3);a.rank=a.ok>=9?'ac_r3':a.ok>=6?'ac_r2':'ac_r1';if(a.ok>=9){confetti();S.actStar=1;}SFX.quest();SAVE();}
function keyIcon(k,x,y,c){R('#0b1030',x-1,y-1,20,20);R(c,x,y,18,18);const d='#0b1030';
 if(k==='a'||k==='b'){txt(k.toUpperCase(),x+6,y+6,d,0);return;}
 if(k==='u'){R(d,x+8,y+4,2,10);R(d,x+6,y+6,6,2);R(d,x+5,y+8,2,1);R(d,x+11,y+8,2,1);}if(k==='d'){R(d,x+8,y+4,2,10);R(d,x+6,y+10,6,2);R(d,x+5,y+9,2,1);R(d,x+11,y+9,2,1);}
 if(k==='l'){R(d,x+4,y+8,10,2);R(d,x+6,y+6,2,6);R(d,x+8,y+5,1,2);R(d,x+8,y+11,1,2);}if(k==='r'){R(d,x+4,y+8,10,2);R(d,x+10,y+6,2,6);R(d,x+9,y+5,1,2);R(d,x+9,y+11,1,2);}}
function actDraw(){const a=ACT;g.setTransform(1,0,0,1,0,0);R('#2a1a1a',0,0,SW,SH);R('#3a2a2a',0,130,SW,94);for(let i=0;i<5;i++){R('#555',20+i*50,20,2,70);R('#ffe36e',14+i*50,14,14,8);}
 R('rgba(255,240,200,.08)',60,20,140,120);R('#c8102e',0,0,SW,6);
 const p=a.ph==='go'&&a.list[a.i]?a.list[a.i]:null;const ok=a.ph==='res'&&a.res==='ok';
 person(120,118,0,ok?-1:((a.t*6)|0),PALS.hero,ok?'cheer':a.res==='bad'&&a.ph==='res'?'slide':null);person(200,122,1,-1,{sk:'#e8c4a8',hr:'#d0d0d0',tc:'#1a1a24',st2:'#c8102e',pt:'#1a1a24',sh:'#111',hat:'#1a1a24'});R('#1a1a24',212,126,8,2);R('#888',190,104,4,20);R('#333',186,100,12,6);
 panel(4,4,248,20);txt(T('ac_title'),10,9,'#ffe36e',0);const sc_=T('ac_score')+' '+a.ok+'/'+a.list.length;txt(sc_,246-txtW(sc_),9,'#62e07a',0);
 if(a.ph==='intro'){panel(20,40,216,70);wrap(T('ac_intro'),200).slice(0,5).forEach((l,i)=>txt(l,28,48+i*11,'#fff',0));return;}
 if(p){panel(30,150,196,44);txtC(T(p[0]),158,'#ffe36e');keyIcon(p[1],119,170,'#fff');const k=1-a.t/a.lim;R('#0b1030',40,196,176,5);R(k>.4?'#62e07a':'#ff8080',40,196,176*Math.max(0,k),5);}
 if(a.ph==='res'){const m={ok:'ac_ok',bad:'ac_bad',late:'ac_late'}[a.res];txtC(T(m+((a.i%3)+1)),164,a.res==='ok'?'#62e07a':'#ff8080');}
 if(a.flash>0)R('rgba(255,255,255,'+a.flash+')',0,0,SW,SH);
 if(a.ph==='end'){panel(24,40,208,96);txtC(T('ac_end'),48,'#ffe36e');txtC(a.ok+'/'+a.list.length,62,'#fff');txtC('+'+a.kr+' '+T('hud_dkk'),74,'#62e07a',0);wrap(T(a.rank),190).slice(0,4).forEach((l,i)=>txtC(l,90+i*10,'#c8d4ff',0));}}
Object.assign(UPD,{film:filmUpd,bowl:bowlUpd,act:actUpd});Object.assign(DRW,{film:filmDraw,bowl:bowlDraw,act:actDraw});
