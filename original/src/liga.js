/* ===== PARTI 7a: nye bydele (NPC, døre, tog), nye hold, trup + træthed, træning, HYGGELIGAEN, Krag-finalen, 2-spiller ===== */
/* --- nye kort --- */
Object.assign(MAPDEF,{brondby:{zone:'zone_brondby',st:[25,22],gulls:1},amager:{zone:'zone_amager',st:[3,16],gulls:1},vedbaek:{zone:'zone_vedbaek',st:[9,16],gulls:1},
 christiania:{zone:'zone_christiania',st:[4,7]},norrebro:{zone:'zone_norrebro',st:[43,10]}});
LINE.splice(0,LINE.length,'nyhavn','christiania','amager','norrebro','frederiksberg','valby','vestegnen','brondby','lyngby','holte','vedbaek');
Object.assign(STXY,{holte:[116,34],lyngby:[124,64],vedbaek:[168,24],nyhavn:[152,116],norrebro:[126,100],christiania:[164,128],amager:[190,146],frederiksberg:[110,122],valby:[90,140],vestegnen:[56,158],brondby:[64,194]});
const LINES=[['#c8102e',['holte','lyngby','norrebro','nyhavn','frederiksberg','valby','vestegnen']],['#1d6fd8',['valby','brondby']],['#3a9a4a',['nyhavn','vedbaek']],['#e8b800',['nyhavn','christiania','amager']]];
drawLine=function(sel,cur){R('#d9e6c8',0,0,SW,SH);for(let i=0;i<60;i++)R('#c9dbb5',hsh(i,7)%SW,hsh(i,9)%SH,8,4);
 R('#9cc7e8',178,0,78,SH);R('#9cc7e8',0,204,120,20);R('#9cc7e8',120,212,40,12);R('#d9e6c8',158,126,48,80);R('#c9dbb5',170,150,20,30);R('#9cc7e8',108,26,18,12);R('#9cc7e8',150,108,6,30);
 txt('ØRESUND',206,90,'#5a8ab8',0);txt('KØGE BUGT',8,212,'#5a8ab8',0);
 for(const [col,st] of LINES){g.lineWidth=4;g.strokeStyle=col;g.beginPath();g.moveTo(...STXY[st[0]]);for(const s of st.slice(1))g.lineTo(...STXY[s]);g.stroke();}
 const LO={holte:'r',lyngby:'r',vedbaek:'l',norrebro:'l',nyhavn:'u',christiania:'r',amager:'d',frederiksberg:'l',valby:'l',vestegnen:'d',brondby:'r'};
 for(const id of LINE){const [x,y]=STXY[id];R('#fff',x-5,y-5,10,10);R(id===sel?'#ffe36e':'#10142a',x-3,y-3,6,6);}
 for(const id of LINE){const [x,y]=STXY[id],on=id===sel;const nm=T('st_'+id),w=txtW(nm)+8,o=LO[id];let lx=o==='r'?x+8:o==='l'?x-8-w:x-w/2,ly=o==='u'?y-19:o==='d'?y+7:y-6;lx=Math.max(1,Math.min(SW-w-1,lx));
  if(on){R('#ffe36e',lx-1,ly-1,w+2,15);}panel(lx,ly,w,13);txt(nm,lx+4,ly+3,on?'#ffe36e':(S.seen.includes(id)?'#fff':'#8fa4e8'),0);}
 if(cur&&STXY[cur]){const [x,y]=STXY[cur];person(x-26,y-18+Math.sin(TIME*6)*1,0,0,PALS.hero);}};
/* --- nye figurer --- */
Object.assign(PALS,{kim:{sk:'#e0b08c',hr:'#6a6a6a',tc:'#2f5f3a',st:'#e8e8e8',pt:'#2a2a33',sh:'#111',bd:'#6a6a6a'},
 laerke:{sk:'#f2c4a0',hr:'#e8c25a',tc:'#ff6a5a',st2:'#fff',pt:'#2a6ea8',sh:'#fff'},
 viggo:{sk:'#f2c4a0',hr:'#e8d8a0',tc:'#f4f4f4',st2:'#22314f',pt:'#c8b890',sh:'#5a3a1e'},
 frode:{sk:'#e8b896',hr:'#b5651d',tc:'#8a5ab0',st:'#62e07a',pt:'#5a4a3a',sh:'#3a2414',bd:'#b5651d'},
 yasmin:{sk:'#c98d66',hr:'#120c08',tc:'#1a1a24',st:'#ff4a9a',pt:'#1a1a24',sh:'#fff'},
 forst:{sk:'#f0c8a8',hr:'#8a8a8a',tc:'#5a6a8a',pt:'#2a2a33',sh:'#111',gl:'#1a1a24'},
 res:{sk:'#d9a582',hr:'#3a2a1e',tc:'#6a7a5a',pt:'#3a3a42',sh:'#111'},
 life:{sk:'#e0a07a',hr:'#e8c25a',tc:'#c8102e',pt:'#c8102e',sh:'#e0a07a'},
 swim:{sk:'#f0c8a8',hr:'#e8e8e8',tc:'#2a6ea8',pt:'#2a6ea8',sh:'#f0c8a8',hat:'#ff6a5a'},
 posh:{sk:'#f2c4a0',hr:'#e8d8a0',tc:'#c8b890',st2:'#f4f4f4',pt:'#22314f',sh:'#5a3a1e'},
 punk:{sk:'#f2c4a0',hr:'#62e07a',tc:'#1a1a24',st:'#e83a5a',pt:'#3a3a5a',sh:'#111'},
 krag:{sk:'#f0c8a8',hr:'#3a3a42',tc:'#2a2a33',st2:'#c8a040',pt:'#2a2a33',sh:'#111'}});
Object.assign(BASE,{kim:{fart:4,skud:4,afl:6,drib:3,udh:7,kpr:9},laerke:{fart:9,skud:5,afl:4,drib:6,udh:7,kpr:2},viggo:{fart:5,skud:8,afl:6,drib:5,udh:5,kpr:3},
 frode:{fart:5,skud:5,afl:8,drib:7,udh:6,kpr:3},yasmin:{fart:7,skud:6,afl:5,drib:9,udh:5,kpr:2}});
const _sf7=specFor;specFor=function(p){if(p.id==='laerke'||p.id==='yasmin')return {k:'panna',c:25};if(p.id==='viggo'||p.id==='frode')return {k:'nord',c:40,shot:1};return _sf7(p);};
Object.assign(COMBOS,{'kim+mads':{k:'cb_wall',shot:.2},'laerke+yasmin':{k:'cb_lyn',shot:.3},'frode+viggo':{k:'cb_klasse',shot:.3}});
/* --- nye modstandere --- */
Object.assign(OPP,{pension:{k:'opp_pension',lv:6,n:7,kr:60,xp:70,col:['#2f5f3a','#e8e8e8','#2a2a33'],venue:'grass',tilt:{udh:2,afl:1},style:'press'},
 strand:{k:'opp_strand',lv:6,n:7,kr:60,xp:70,col:['#ff6a5a','#ffe36e','#2a6ea8'],venue:'sand',tilt:{fart:2},style:'counter'},
 superkilen:{k:'opp_superkilen',lv:7,n:7,kr:70,xp:80,col:['#1a1a24','#ff4a9a','#1a1a24'],venue:'red',tilt:{drib:2},style:'short'},
 christiania:{k:'opp_christiania',lv:7,n:7,kr:70,xp:80,col:['#8a5ab0','#62e07a','#5a4a3a'],venue:'gravel',tilt:{afl:2,drib:1},style:'bal'},
 vedbaek:{k:'opp_vedbaek',lv:7,n:7,kr:90,xp:80,col:['#f4f4f4','#22314f','#c8b890'],venue:'grass',tilt:{skud:2},style:'short'},
 krag:{k:'opp_krag',lv:10,n:7,kr:300,xp:300,col:['#2a2a33','#c8a040','#2a2a33'],venue:'stadium',tilt:{fart:1,skud:1,afl:1},style:'press'},
 versus:{k:'opp_versus',lv:6,n:7,kr:0,xp:0,col:['#1d4fa3','#f0c838','#1d4fa3'],venue:'grass',style:'bal'}});
const REC2={pension:'kim',strand:'laerke',vedbaek:'viggo',christiania:'frode',superkilen:'yasmin'};
/* NPC'er i de nye bydele */
Object.assign(NPCM,{
 brondby:[{id:'kim',x:23*16,y:31*16,dir:0,pal:PALS.kim,name:'npc_kim',match2:'pension'},
  {id:'forst',x:12*16,y:33*16,dir:0,pal:PALS.forst,name:'npc_forst'},
  {id:'res1',x:30*16,y:30*16,dir:1,pal:PALS.res,name:'npc_res1'},
  {id:'bsmor',x:6*16,y:8*16,dir:0,pal:{sk:'#a8754f',hr:'#120c08',tc:'#e8862e',st2:'#ffe36e',pt:'#5a3a6a',sh:'#3a2a1e',hat:'#e8862e'},name:'npc_bsmor'},
  {id:'pcb',x:31*16,y:8*16,dir:0,pal:PALS.worker,name:'npc_pcb'},
  {id:'dsb',x:27*16,y:22*16,dir:0,pal:{sk:'#e8b896',hr:'#3a2a1e',tc:'#c8102e',st2:'#fff',pt:'#1a1a24',sh:'#111',hat:'#c8102e'},name:'npc_dsb'},
  {id:'bsail',x:48*16,y:29*16-4,dir:0,pal:PALS.sailor,name:'npc_bsail'}],
 amager:[{id:'laerke',x:30*16,y:18*16,dir:1,pal:PALS.laerke,name:'npc_laerke',match2:'strand'},
  {id:'life',x:29*16,y:11*16+4,dir:0,pal:PALS.life,name:'npc_life'},
  {id:'helgo',x:33*16,y:3*16,dir:2,pal:PALS.swim,name:'npc_helgo',mg:'swim'},
  {id:'kite',x:31*16,y:26*16,dir:2,pal:PALS.cyc,name:'npc_kite'},
  {id:'icekid',x:22*16,y:6*16+8,dir:0,pal:PALS.kid,name:'npc_icekid'}],
 vedbaek:[{id:'viggo',x:28*16,y:18*16,dir:2,pal:PALS.viggo,name:'npc_viggo',match2:'vedbaek'},
  {id:'jante',x:9*16,y:5*16,dir:0,pal:PALS.posh,name:'npc_jante'},
  {id:'fisher',x:37*16,y:28*16-6,dir:0,pal:PALS.sailor,name:'npc_fisher'},
  {id:'vbpend',x:11*16,y:16*16,dir:1,pal:PALS.clerk,name:'npc_vbpend'},
  {id:'bonfire',x:29*16,y:25*16,dir:2,pal:PALS.hiker,name:'npc_bonfire'}],
 christiania:[{id:'frode',x:8*16,y:18*16,dir:0,pal:PALS.frode,name:'npc_frode',match2:'christiania'},
  {id:'smith',x:10*16,y:14*16,dir:0,pal:PALS.punk,name:'npc_smith'},
  {id:'artist',x:4*16,y:14*16,dir:3,pal:{sk:'#e0b08c',hr:'#c66a2a',tc:'#ffe36e',st2:'#e83a5a',pt:'#4aa8ff',sh:'#111'},name:'npc_artist'},
  {id:'chguide',x:22*16,y:8*16,dir:1,pal:PALS.gard,name:'npc_chguide'}],
 norrebro:[{id:'yasmin',x:28*16,y:9*16,dir:0,pal:PALS.yasmin,name:'npc_yasmin',match2:'superkilen'},
  {id:'scoot',x:41*16,y:11*16,dir:1,pal:PALS.cyc,name:'npc_scoot'},
  {id:'graves',x:8*16,y:19*16,dir:0,pal:PALS.granny,name:'npc_graves'},
  {id:'grill',x:24*16,y:17*16,dir:0,pal:PALS.baker,name:'npc_grill'},
  {id:'ncyc1',x:0,y:4*16,dir:2,pal:PALS.cyc,name:'npc_cyclist',bike:1,vx:110},{id:'ncyc2',x:30*16,y:5*16-4,dir:1,pal:PALS.oskar,name:'npc_cyclist',bike:1,vx:-95},{id:'ncyc3',x:10*16,y:4*16+6,dir:2,pal:PALS.hiker,name:'npc_cyclist',bike:1,vx:130}]});
NPCM.nyhavn.push({id:'canal',x:33*16,y:8*16-4,dir:0,pal:{sk:'#e8b896',hr:'#d9a441',tc:'#1d3266',st2:'#fff',pt:'#1d3266',sh:'#111',hat:'#fff'},name:'npc_canal'},
 {id:'lone',x:17*16,y:20*16,dir:2,pal:{sk:'#f2c4a0',hr:'#3a2a1e',tc:'#62e07a',st2:'#1a1a24',pt:'#1a1a24',sh:'#fff'},name:'npc_lone'});
/* tile-tekster i de nye bydele */
const TTXT={brondby:{'9':'d_bs_tower',',':'d_bs_pcb','0':'d_pension',D:'d_pension_door',A:'d_bs_centrum','%':'d_dune',d:'d_beach',i:'d_sea',b:'d_boat'},
 amager:{'*':'d_helgoland','$':'d_kiosk','+':'d_lifetower',W:'d_lagoon',i:'d_sea','%':'d_dune',I:'d_amager_block'},
 vedbaek:{'6':'d_vb_kirke',V:'d_landsted',v:'d_landsted',i:'d_sea',A:'d_vb_havn',d:'d_beach'},
 christiania:{H:'d_ch_house',D:'d_ch_house',I:'d_ch_hal','2':'d_ch_hal',W:'d_stadsgraven',',':'d_gravel'},
 norrebro:{';':'d_grave','æ':'d_redsq','ø':'d_blacksq',I:'d_nb_block',D:'d_nb_door',H:'d_nb_block'}};
const _int7=interact;interact=function(){const f=facing(),n=npcAt(f);if(!n){const c=tileAt(f),k=TTXT[MAPID]&&TTXT[MAPID][c];if(k){say(null,[k]);return;}}_int7();};
/* --- samtaler med de nye NPC'er --- */
const _talk7=talk;talk=function(n){const nm=n.name;
 if(n.match2){const k=n.match2;if(S.q<7){say(nm,['d_'+n.id+'_early']);return;}const won=S.won.includes(k);say(nm,[won?'d_'+n.id+'_again':'d_'+n.id+'_m'],()=>startMatch(k));return;}
 if(n.id==='canal'){say(nm,['d_canal'],()=>{if(S.kr<40){SFX.no();toast('no_money','#ff8080');return;}S.kr-=40;SFX.coin();startCanal();});return;}
 if(n.id==='lone'){if(S.q<4){say(nm,['d_lone_early']);return;}if(S.drillDay===(S.day||0)){say(nm,['d_lone_done']);return;}say(nm,['d_lone'],()=>openDrill());return;}
 if(n.id==='helgo'){if(S.q<3){say(nm,['d_mg_early']);return;}if((S.mgDay||{}).swim===(S.day||0)){say(nm,['d_mg_done']);return;}say(nm,['d_helgo'],()=>startMini('swim'));return;}
 if(SQ_TALK(n))return;
 _talk7(n);};
/* sejr over et nyt hold -> kaptajnen slutter sig til truppen */
const _am7=afterMatch;afterMatch=function(Mx,res){_am7&&_am7(Mx,res);
 if(Mx.two)return;
 // træthed
 S.fat=S.fat||{};const played=Mx.A.map(p=>p.id).filter(i=>i!=='gade');for(const id of rosterAll()){S.fat[id]=Math.max(0,Math.min(100,(S.fat[id]||0)+(played.includes(id)?(Mx.n===3?12:22):-10)));}
 if(res==='w'&&REC2[Mx.key]&&!(S.rec2||[]).includes(REC2[Mx.key])){S.rec2=(S.rec2||[]).concat(REC2[Mx.key]);S.pendingJoin=REC2[Mx.key];}
 if(Mx.league)leagueResult(Mx,res);
 if(Mx.key==='krag')S.pendingFinal=res;};
const _sc7=storyCheck;storyCheck=function(){if(DLG||state!=='world')return;
 if(S.pendingJoin){const id=S.pendingJoin;S.pendingJoin=null;say('npc_'+id,['d_'+id+'_join'],()=>{SFX.quest();toast('rec_joined','#ffe36e');SAVE();});return;}
 if(S.pendingFinal){const r=S.pendingFinal;S.pendingFinal=null;finalEnding(r);return;}
 if(S.q>=9&&!S.lgIntro){S.lgIntro=1;playStory('liga');return;}
 _sc7();};
/* ========== TRUP, TRÆTHED, TRÆNING ========== */
function rosterAll(){return ['hero'].concat(S.duo?['alpis','bayram']:[],S.rec||[],S.rec2||[]);}
const _st7=stats;stats=function(id){const b=_st7(id);const f=((S.fat||{})[id])||0;b.fart-=Math.floor(f/40);b.skud-=Math.floor(f/50);b.udh-=Math.floor(f/34);
 const tb=(S.tb||{})[id];if(tb)for(const k in tb)b[k]+=tb[k];for(const k in b)b[k]=Math.max(1,b[k]);return b;};
function squadIds(){const R0=rosterAll();const sq=(S.squad||[]).filter(i=>R0.includes(i));if(sq.length!==7)return null;return sq;}
const _nw7=newWeather;newWeather=function(){_nw7();S.fat=S.fat||{};for(const k in S.fat)S.fat[k]=Math.max(0,S.fat[k]-30);};
function advanceDay(){S.day=(S.day||0)+1;S.tod=8*60;newWeather();}
// Trup-skærm: vælg 7 (første = målmand)
let SQ=null;
function openSquad(from){const R0=rosterAll();if(!S.squad||S.squad.length!==7)S.squad=defaultSquad();SQ={from,sel:0,R:R0};state='squad';eat();}
function defaultSquad(){const R0=rosterAll();const gk=R0.includes('kim')?'kim':R0.includes('mads')?'mads':R0[R0.length-1];const rest=R0.filter(i=>i!==gk).sort((a,b)=>((S.fat||{})[a]||0)-((S.fat||{})[b]||0));const out=[gk].concat(rest.slice(0,6));while(out.length<7)out.push('gade');return out.filter(i=>i!=='gade').length===7?out:null||out;}
function squadUpd(){const n=SQ.R.length;if(P('u')){SQ.sel=(SQ.sel+n-1)%n;SFX.sel();}if(P('d')){SQ.sel=(SQ.sel+1)%n;SFX.sel();}
 const id=SQ.R[SQ.sel];
 if(P('a')){const i=S.squad.indexOf(id);if(i>=0){if(S.squad.length>1){S.squad.splice(i,1);SFX.sel();}}else if(S.squad.length<7){S.squad.push(id);SFX.ok();}else SFX.no();}
 if(P('se')){const i=S.squad.indexOf(id);if(i>0){S.squad.splice(i,1);S.squad.unshift(id);SFX.ok();}}
 if(P('r')){S.squad=defaultSquad();SFX.ok();}
 if(P('b')||P('st')){if(S.squad.length!==7)S.squad=defaultSquad();state=SQ.from;SFX.sel();eat();SAVE();}}
function squadDraw(){if(SQ.from==='liga')ligaDraw();else worldDraw();R('rgba(8,12,40,.75)',0,0,SW,SH);panel(4,4,248,216);txt(T('sq_title'),12,10,'#ffe36e');txt(S.squad.length+'/7',220,10,S.squad.length===7?'#62e07a':'#ff8080',0);
 const top=Math.max(0,Math.min(SQ.sel-8,SQ.R.length-12));SQ.R.slice(top,top+12).forEach((id,j)=>{const i=top+j,y=24+j*14,sel=i===SQ.sel,inS=S.squad.indexOf(id);if(sel)R('#2b4fb8',8,y-3,240,13);
  const pal=PALS[id==='mads'?'keeper':id]||PALS.hero;g.save();g.translate(12,y-6);g.scale(.7,.7);person(0,0,0,-1,pal);g.restore();
  txt(T('npc_'+id),28,y,inS>=0?'#fff':'#8fa4e8',0);if(inS===0)txt(T('sq_gk'),96,y,'#62e07a',0);else if(inS>0)txt('#'+(inS+1),96,y,'#ffe36e',0);
  const st=stats(id),ov=Math.round((st.fart+st.skud+st.afl+st.drib+st.udh)/5*10)/10;txt(T('sq_ovr')+' '+ov,120,y,'#c8d4ff',0);
  const f=((S.fat||{})[id])||0;R('#0b1030',182,y,52,6);R(f>70?'#ff6060':f>40?'#ffe36e':'#62e07a',182,y,52*(1-f/100),6);});
 txt(T('sq_fat'),182,212-4,'#8fa4e8',0);txtC(T('sq_hint'),200,'#8fa4e8',0);}
// Træning med Lone: vælg spiller + øvelse, ramm feltet
let DR=null;const DRILLS=[['dr_skud','skud'],['dr_pas','afl'],['dr_fart','fart'],['dr_drib','drib'],['dr_keep','kpr']];
function openDrill(){DR={ph:'pick',sel:0,dsel:0,R:rosterAll(),hits:0,tries:0,pos:0,dir:1,zone:.5,flash:0};state='drill';eat();}
function drillUpd(dt){const d=DR;if(d.flash>0)d.flash-=dt;
 if(d.ph==='pick'){const n=d.R.length;if(P('u')){d.sel=(d.sel+n-1)%n;SFX.sel();}if(P('d')){d.sel=(d.sel+1)%n;SFX.sel();}if(P('a')){d.ph='kind';SFX.ok();}if(P('b')){state='world';eat();}return;}
 if(d.ph==='kind'){const n=DRILLS.length;if(P('u')){d.dsel=(d.dsel+n-1)%n;SFX.sel();}if(P('d')){d.dsel=(d.dsel+1)%n;SFX.sel();}if(P('a')){d.ph='go';d.zone=.2+Math.random()*.6;SFX.ok();}if(P('b')){d.ph='pick';}return;}
 if(d.ph==='go'){const sp=.9+d.tries*.18;d.pos+=d.dir*dt*sp;if(d.pos>1){d.pos=1;d.dir=-1;}if(d.pos<0){d.pos=0;d.dir=1;}
  if(P('a')){d.tries++;const ok=Math.abs(d.pos-d.zone)<.07;if(ok){d.hits++;SFX.ok();d.flash=.25;}else SFX.no();d.zone=.15+Math.random()*.7;if(d.tries>=5){d.ph='end';const id=d.R[d.sel],k=DRILLS[d.dsel][1];S.tb=S.tb||{};S.tb[id]=S.tb[id]||{};const cur=S.tb[id][k]||0;d.gain=d.hits>=4&&cur<3?1:0;if(d.gain)S.tb[id][k]=cur+1;S.fat=S.fat||{};S.fat[id]=Math.min(100,(S.fat[id]||0)+15);S.drillDay=S.day||0;addXP(10+d.hits*3);if(d.gain){SFX.quest();confetti();}SAVE();}}return;}
 if(d.ph==='end'&&(P('a')||P('b'))){state='world';eat();}}
function drillDraw(){const d=DR;worldDraw();R('rgba(8,12,40,.72)',0,0,SW,SH);panel(16,16,224,190);txt(T('dr_title'),24,22,'#ffe36e');
 if(d.ph==='pick'){txt(T('dr_pick'),24,36,'#c8d4ff',0);const top=Math.max(0,d.sel-9);d.R.slice(top,top+11).forEach((id,j)=>{const i=top+j,y=50+j*13;if(i===d.sel)R('#2b4fb8',20,y-3,216,12);txt(T('npc_'+id),30,y,i===d.sel?'#ffe36e':'#fff',0);const tb=(S.tb||{})[id]||{};txt(Object.keys(tb).map(k=>k.toUpperCase()+'+'+tb[k]).join(' '),120,y,'#62e07a',0);});return;}
 if(d.ph==='kind'){txt(T('npc_'+d.R[d.sel]),24,36,'#fff');DRILLS.forEach((k,i)=>{const y=54+i*16;if(i===d.dsel)R('#2b4fb8',20,y-4,216,14);txt(T(k[0]),30,y,i===d.dsel?'#ffe36e':'#fff');});return;}
 const id=d.R[d.sel];person(40,70,2,(TIME*8|0)%4,PALS[id==='mads'?'keeper':id]||PALS.hero);txt(T(DRILLS[d.dsel][0]),70,50,'#fff');
 R('#0b1030',30,120,196,16);R('#62e07a',30+d.zone*196-14,120,28,16);R('#ffe36e',30+d.zone*196-2,120,4,16);R('#fff',30+d.pos*196-1,116,3,24);
 for(let i=0;i<5;i++)R(i<d.hits?'#62e07a':i<d.tries?'#ff6060':'#3a4a7a',96+i*14,146,10,10);
 if(d.flash>0)R('rgba(98,224,122,'+d.flash+')',16,16,224,190);
 if(d.ph==='end'){txtC(d.gain?T('dr_gain').replace('%',T('npc_'+id)):T(d.hits>=4?'dr_max':'dr_fail'),166,d.gain?'#62e07a':'#ffe36e',0);txtC(T('dr_tired'),178,'#8fa4e8',0);}else txtC(T('dr_hint'),170,'#c8d4ff',0);}
/* ========== HYGGELIGAEN: 10 hold, 9 runder, tabel ========== */
const LTEAMS=['us','valby','frederiksberg','lyngby','vestegnen','pension','strand','superkilen','christiania','vedbaek'];
function lgNew(){const t=LTEAMS.slice();const rounds=[];const n=t.length;let arr=t.slice(1);for(let r=0;r<n-1;r++){const all=[t[0]].concat(arr);const pr=[];for(let i=0;i<n/2;i++)pr.push([all[i],all[n-1-i]]);rounds.push(pr);arr.unshift(arr.pop());}
 const tab={};for(const k of t)tab[k]={p:0,w:0,d:0,l:0,gf:0,ga:0,pts:0};const season=S.lg?S.lg.season+1:1;S.lg={season,round:0,rounds,tab,res:[],done:0,champ:null};}
function lgTeamName(k){return k==='us'?T('lg_us'):T(OPP[k].k);}
function lgStr(k){return k==='us'?6+S.lv*.3:OPP[k].lv+(S.lg.season-1)*.6;}
function lgSim(a,b){const sa=lgStr(a),sb=lgStr(b);const r=(i)=>(hsh(S.lg.season*97+S.lg.round*13+i,a.length*7+b.length)%100)/100;let ga=Math.max(0,Math.round(r(1)*3+(sa-sb)*.35-.3)),gb=Math.max(0,Math.round(r(2)*3+(sb-sa)*.35-.3));return [ga,gb];}
function lgApply(a,b,ga,gb){const T_=S.lg.tab;for(const [k,f,ag] of [[a,ga,gb],[b,gb,ga]]){const t=T_[k];t.p++;t.gf+=f;t.ga+=ag;if(f>ag){t.w++;t.pts+=3;}else if(f===ag){t.d++;t.pts+=1;}else t.l++;}}
function lgSorted(){return Object.keys(S.lg.tab).sort((x,y)=>{const a=S.lg.tab[x],b=S.lg.tab[y];return b.pts-a.pts||(b.gf-b.ga)-(a.gf-a.ga)||b.gf-a.gf;});}
function lgOurFix(){const r=S.lg.rounds[S.lg.round];if(!r)return null;const p=r.find(f=>f[0]==='us'||f[1]==='us');return p[0]==='us'?p[1]:p[0];}
function leagueResult(Mx,res){const opp=Mx.key;const [ga,gb]=Mx.score;lgApply('us',opp,ga,gb);const out=[[T('lg_us'),lgTeamName(opp),ga,gb]];
 for(const [a,b] of S.lg.rounds[S.lg.round]){if(a==='us'||b==='us')continue;const [x,y]=lgSim(a,b);lgApply(a,b,x,y);out.push([lgTeamName(a),lgTeamName(b),x,y]);}
 S.lg.res=out;S.lg.round++;S.daily&&dcAdd('league',1);if(S.lg.round>=S.lg.rounds.length){S.lg.done=1;S.lg.champ=lgSorted()[0];}SAVE();}
let LG=null;
function openLiga(from){if(!S.lg)lgNew();LG={from,view:0};state='liga';eat();}
function ligaUpd(){const L=S.lg;if(P('l')||P('r')){LG.view=1-LG.view;SFX.sel();}
 if(P('se')){openSquad('liga');return;}
 if(P('a')){if(L.done){const top2=lgSorted().slice(0,2).includes('us');if(top2&&!L.finalPlayed){state='world';eat();playStory('krag_final_pre');S.pendingKrag=1;return;}lgNew();SFX.quest();toast('lg_newseason','#ffe36e');return;}
  const opp=lgOurFix();if(!opp)return;if(S.lgDay!==(S.day||0)){S.lgDay=S.day||0;S.lgToday=0;}if(S.lgToday>=2){SFX.no();LG.msg=T('lg_tired');return;}S.lgToday++;
  state='world';eat();startMatch(opp);M.league=1;return;}
 if(P('d')){advanceDay();S.lgToday=0;SFX.ok();LG.msg=T('lg_rested');SAVE();}
 if(P('b')||P('st')){state=LG.from;SFX.sel();eat();}}
function ligaDraw(){const L=S.lg;R('#0b1030',0,0,SW,SH);for(let i=0;i<10;i++)R('#10184a',0,i*24,SW,12);panel(2,2,252,220);txt(T('lg_title')+' - '+T('lg_season')+' '+L.season,8,8,'#ffe36e');
 txt(L.done?T('lg_done'):T('lg_round')+' '+(L.round+1)+'/'+L.rounds.length,170,8,'#8fd0ff',0);
 if(LG.view===0){txt('#',8,22,'#8fa4e8',0);txt(T('lg_team'),20,22,'#8fa4e8',0);['K','V','U','T','+/-','P'].forEach((h,i)=>txt(h,142+i*18,22,'#8fa4e8',0));
  lgSorted().forEach((k,i)=>{const t=L.tab[k],y=33+i*13,us=k==='us';if(us)R('#2b4fb8',6,y-3,244,12);if(i<2)R('#62e07a',4,y-3,2,12);
   txt(String(i+1),8,y,'#fff',0);txt(lgTeamName(k).slice(0,19),22,y,us?'#ffe36e':'#fff',0);[t.p,t.w,t.d,t.l,(t.gf-t.ga>0?'+':'')+(t.gf-t.ga),t.pts].forEach((v,j)=>txt(String(v),142+j*18,y,j===5?'#ffe36e':'#c8d4ff',0));});}
 else{txt(T('lg_last'),8,22,'#8fa4e8',0);(L.res||[]).forEach((r,i)=>{const y=34+i*12;txt(r[0].slice(0,17),8,y,'#fff',0);txt(r[2]+'-'+r[3],114,y,'#ffe36e',0);txt(r[1].slice(0,17),144,y,'#fff',0);});if(!(L.res||[]).length)txt(T('lg_none'),8,40,'#c8d4ff',0);}
 const opp=lgOurFix();const nx=L.done?(lgSorted().slice(0,2).includes('us')&&!L.finalPlayed?T('lg_final_ready'):T('lg_again')):T('lg_next')+': '+lgTeamName(opp);
 panel(6,168,244,26);txt(nx,12,174,'#ffe36e',0);txt(LG.msg||T('lg_hint2'),12,184,'#c8d4ff',0);txtC(T('lg_hint'),204,'#8fa4e8',0);}
/* ========== KRAG-FINALEN ========== */
const _sc7b=storyCheck;storyCheck=function(){if(!DLG&&state==='world'&&S.pendingKrag){S.pendingKrag=0;say('npc_krag',['d_krag_challenge'],()=>{startMatch('krag');M.final=1;});return;}_sc7b();};
function finalEnding(r){S.lg.finalPlayed=1;const diff=r;let k;if(r==='w'){const sd=(S.lastFinal||[0,0]);k=sd[0]-sd[1]>=3?'end_hygge':'end_close';}else k='end_lose';S.endings=S.endings||[];if(!S.endings.includes(k))S.endings.push(k);
 playStory(k);S.credits=1;SAVE();}
const _fin7=finish;finish=function(){if(M&&M.key==='krag')S.lastFinal=M.score.slice();if(M&&M.two){const [a,b]=M.score;M.res={res:a>b?'w':a===b?'d':'l',xp:0,kr:0,up:0,two:1};SFX.quest();confetti();return;}_fin7();};
Object.assign(STORY,{
 liga:sc([['coach','st_liga1'],['bayram','st_liga2'],['coach','st_liga3'],['alpis','st_liga4']]),
 krag_final_pre:sc([['krag','st_kf1'],['hero','st_kf2'],['krag','st_kf3'],['bayram','st_kf4']]),
 end_hygge:sc([['krag','st_eh1'],['coach','st_eh2'],['bayram','st_eh3'],['alpis','st_eh4'],['krag','st_eh5']]),
 end_close:sc([['krag','st_ec1'],['coach','st_ec2'],['alpis','st_ec3'],['bayram','st_ec4']]),
 end_lose:sc([['krag','st_el1'],['coach','st_el2'],['hero','st_el3'],['bayram','st_el4']])});
const _spk7=spk;spk=function(id){if(id==='krag')return ['npc_krag',PALS.krag];if(PALS[id]&&['kim','laerke','viggo','frode','yasmin'].includes(id))return ['npc_'+id,PALS[id]];return _spk7(id);};
// rulletekster efter finalen
let CR=null;function creditsUpd(dt){CR.t+=dt;if(CR.t>2&&(P('a')||P('st'))){state='world';CR=null;eat();}}
function creditsDraw(){R('#0b1030',0,0,SW,SH);const L=T('credits').split('|');L.forEach((l,i)=>{const y=SH+20+i*16-CR.t*22;if(y>-10&&y<SH+10)txtC(l,y,i%3===0?'#ffe36e':'#fff');});const y0=SH+20+L.length*16-CR.t*22;if(y0<SH/2){person(100,SH/2+10,0,(TIME*6|0)%4,PALS.hero);person(120,SH/2+10,0,(TIME*6|0)%4,PALS.alpis);person(140,SH/2+10,0,(TIME*6|0)%4,PALS.bayram);}}
const _sc7c=storyCheck;storyCheck=function(){if(!DLG&&state==='world'&&S.credits){S.credits=0;CR={t:0};state='credits';eat();return;}_sc7c();};
/* ========== FELTER: sand, grus, rød plads (natkamp) ========== */
const VCOL={sand:['#e0c88a','#d6bd7c','#c8b070'],gravel:['#a8946a','#9c8860','#8a7650'],red:['#c8304a','#b82840','#a82038']};
/* ========== 2-SPILLER (VERSUS) ========== */
const KEYS1=Object.assign({},KEYS);
function twoKeys(on){if(on){Object.assign(KEYS,{arrowleft:'l2',arrowright:'r2',arrowup:'u2',arrowdown:'d2','.':'a2',',':'b2','-':'b2','0':'a2','1':'a2','2':'b2'});}else{for(const k of Object.keys(KEYS))delete KEYS[k];Object.assign(KEYS,KEYS1);}}
const _pp7=padPoll;let pad2Prev={};padPoll=function(){_pp7();if(!(M&&M.two)||!navigator.getGamepads)return;const pads=[...navigator.getGamepads()].filter(x=>x&&x.connected!==false);const gp=pads[1];if(!gp)return;
 const b=i=>gp.buttons[i]&&(gp.buttons[i].pressed||gp.buttons[i].value>.5);const ax=gp.axes||[0,0],st={};if(b(0))st.a2=1;if(b(1)||b(2))st.b2=1;if(b(12)||ax[1]<-.45)st.u2=1;if(b(13)||ax[1]>.45)st.d2=1;if(b(14)||ax[0]<-.45)st.l2=1;if(b(15)||ax[0]>.45)st.r2=1;
 for(const k of ['a2','b2','u2','d2','l2','r2']){if(st[k]&&!pad2Prev[k])kd(k);if(!st[k]&&pad2Prev[k])ku(k);}pad2Prev=st;};
let VS2=null;
function openVersus(){VS2={sel:0,keys:['valby','frederiksberg','lyngby','vestegnen','pension','strand','superkilen','christiania','vedbaek']};state='vs2';eat();}
function vs2Upd(){const n=VS2.keys.length;if(P('u')||P('l')){VS2.sel=(VS2.sel+n-1)%n;SFX.sel();}if(P('d')||P('r')){VS2.sel=(VS2.sel+1)%n;SFX.sel();}
 if(P('b')){state='title';eat();return;}
 if(P('a')||P('st')){const k=VS2.keys[VS2.sel];const o=OPP[k];OPP.versus=Object.assign({},o,{k:o.k,lv:Math.max(5,S.lv+2),kr:0,xp:0});twoKeys(true);if(!S.duo){S.duo=1;}startMatch('versus');M.two=1;M.vkey=k;SFX.bell();}}
function vs2Draw(){titleDraw();R('rgba(8,12,40,.8)',0,0,SW,SH);panel(20,16,216,192);txtC(T('vs2_title'),24,'#ffe36e');txtC(T('vs2_sub'),36,'#c8d4ff',0);
 VS2.keys.forEach((k,i)=>{const y=52+i*13;if(i===VS2.sel)R('#2b4fb8',26,y-3,204,12);const c=OPP[k].col;R(c[0],32,y-2,8,8);R(c[1],34,y,4,4);txt(T(OPP[k].k),46,y,i===VS2.sel?'#ffe36e':'#fff',0);});const vn=T('venue_'+VS2.keys[VS2.sel]);txtC(vn.slice(0,36),164,'#8fd0ff',0);
 txt(T('vs2_keys1'),28,176,'#fff',0);txt(T('vs2_keys2'),28,186,'#ff9a9a',0);txtC(T('vs2_hint'),198,'#8fa4e8',0);}
const _mu7=matchUpd;
function matchUpd7(dt){if(!M||!M.two||M.phase!=='run'||M.menu)return _mu7(dt);
 const c=carrier();let p2=null;const bOwn=M.ball.own===1;
 if(bOwn)p2=c;else{const tgt=M.ball.own===0?c:M.ball;const cand=M.B.filter(b=>!b.gk&&!(b.down>0));p2=cand.reduce((a,b)=>!a||dist(b,tgt)<dist(a,tgt)?b:a,null);}
 if(bOwn)M.aiT=9;const save=p2?{x:p2.x,y:p2.y,tc:p2.tCd}:null;if(p2&&!bOwn)p2.tCd=Math.max(p2.tCd||0,.3);
 _mu7(dt);if(!M||state!=='match'||M.phase!=='run'||!p2)return;M.p2=p2;
 if(p2.down>0||p2.dash>0)return;p2.x=save.x;p2.y=save.y;
 const dx=(Hd('r2')?1:0)-(Hd('l2')?1:0),dy=(Hd('d2')?1:0)-(Hd('u2')?1:0),W=FWm();
 const sp=(38+p2.st.fart*5)*(p2.stun?.2:1)*(M.p2spr?1.25:1)*(M.opp.venue==='sand'?.82:1);
 if(dx||dy){const d=Math.hypot(dx,dy);p2.x=clamp(p2.x+dx/d*sp*dt,4,W-4);p2.y=clamp(p2.y+dy/d*sp*dt,FT+4,FB-4);p2.ft+=dt*sp/7;p2.fr=(p2.ft|0)%4;p2.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?1:2):(dy<0?3:0);p2.mv={x:dx/d,y:dy/d};}else p2.fr=-1;
 if(M.ball.own===1&&carrier()===p2){
  if(P('a2')&&!M.a2Down){M.a2Down=1;M.a2T=0;}
  if(M.a2Down){if(Hd('a2'))M.a2T+=dt;else{M.a2Down=0;if(M.a2T<=.22)aiPass();else aiShot();M.a2T=0;}}
  M.p2spr=Hd('b2');if(P('b2')&&!(p2.fCd>0)){p2.inv=.45;p2.fCd=1.1;p2.dash=.2;p2.dvx=-120;p2.dvy=(Math.random()<.5?-1:1)*70;popText(T('r_feint'),'#ff9a9a',1);}}
 else{M.p2spr=0;const a=carrier();if(M.ball.own===0&&a){
  if(P('a2')&&!p2.stun){pose(p2,'slide',.35);if(dist(p2,a)<24){const pr=clamp(.42+((p2.st.udh+p2.st.fart)/2-a.st.drib)*.05,.08,.85);if(Math.random()<pr&&!(a.inv>0)){popText(T('r_p2_tackle'),'#ff9a9a',1.5);a.down=.6;pose(a,'down',.6);M.ball.own=1;M.ball.p=M.B.indexOf(p2);M.cd=1;SFX.ok();}else{p2.stun=1;}}else p2.stun=.5;}
  if(P('b2')&&!p2.stun){const ddx=a.x-p2.x,ddy=a.y-p2.y,d=Math.hypot(ddx,ddy)||1;p2.dash=.22;p2.dvx=ddx/d*170;p2.dvy=ddy/d*170;pose(p2,'kick',.22);if(d<26&&!(a.inv>0)&&Math.random()<.5){a.down=1;pose(a,'down',1);a.stun=1;shake(2.5,.25);popText(T('r_p2_charge'),'#ff9a9a',1.3);M.ball.own=-1;M.ball.vx=ddx*3;M.ball.vy=ddy*3;M.cd=.25;}}}}}
UPD.match=matchUpd7;
const _md7=matchDraw;function matchDraw7(){_md7();if(!M)return;
 if(M.two&&M.p2&&M.phase==='run'){const cx=Math.round(mcam);g.strokeStyle='#ff6060';g.lineWidth=1;g.beginPath();g.ellipse(M.p2.x-cx,M.p2.y+13,8,3,0,0,7);g.stroke();R('#ff6060',M.p2.x-cx-3,M.p2.y-26,7,2);txt('P2',M.p2.x-cx-4,M.p2.y-36,'#ff9a9a',0);}
 if(M.phase==='end'&&M.two&&M.res){panel(60,60,136,50);const [a,b]=M.score;txtC(a>b?T('vs2_p1'):a<b?T('vs2_p2'):T('vs2_draw'),70,'#ffe36e');txtC(a+' - '+b,86,'#fff');}
 cmtDraw();}
DRW.match=matchDraw7;
const _eu7=endUpd;endUpd=function(){if(M&&M.two&&M.phase==='end'&&(P('a')||P('st'))){twoKeys(false);M=null;state='title';eat();return;}_eu7();};
/* felt-farver og -fart: lappes ind i kampens tegning/fysik */
const _spdV=()=>M&&M.opp?(M.opp.venue==='sand'?.82:M.opp.venue==='gravel'?.92:1):1;
Object.assign(UPD,{squad:squadUpd,drill:drillUpd,liga:ligaUpd,credits:creditsUpd,vs2:vs2Upd});Object.assign(DRW,{squad:squadDraw,drill:drillDraw,liga:ligaDraw,credits:creditsDraw,vs2:vs2Draw});
