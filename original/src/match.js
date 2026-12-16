/* ===== PARTI 3: mac motoru (5v5 sokak / 3v3 panna), statlar, XP, magaza ===== */
/* --- oyuncu statlari: FART SKUD AFL DRIB UDH (+KPR keeper) --- */
const BASE={hero:{fart:5,skud:5,afl:5,drib:6,udh:5,kpr:3},
 mads:{fart:3,skud:2,afl:4,drib:2,udh:5,kpr:7},freja:{fart:5,skud:4,afl:8,drib:6,udh:5,kpr:2},
 oskar:{fart:8,skud:4,afl:5,drib:5,udh:8,kpr:2},sami:{fart:6,skud:8,afl:4,drib:6,udh:4,kpr:2},
 gade:{fart:4,skud:4,afl:4,drib:4,udh:4,kpr:4}};
const ITEMS=[{id:'stovler',k:'it_boots',p:40,eff:'hero:fart+1'},{id:'skud',k:'it_shotboots',p:60,eff:'hero:skud+1'},
 {id:'handsker',k:'it_gloves',p:50,eff:'gk:kpr+2'},{id:'troje',k:'it_shirts',p:80,eff:'hygge+2'},{id:'saft',k:'it_saft',p:10,cons:1}];
function lvBonus(){return Math.floor((S.lv-1)/2);}
function hygge(){return 3+(S.gear.includes('troje')?2:0)+Math.floor(S.lv/3)+(S.badge_swim?1:0);}
function stats(id){const b=Object.assign({},BASE[id]||BASE.gade),L=lvBonus();for(const k of ['fart','skud','afl','drib','udh','kpr'])b[k]+=L;
 if(id==='hero'){if(S.gear.includes('stovler'))b.fart++;if(S.gear.includes('skud'))b.skud++;b.drib+=Math.floor((S.lv-1)/3);}
 if(id==='mads'&&S.gear.includes('handsker'))b.kpr+=2;return b;}
const xpNeed=()=>S.lv*50;
function addXP(n){S.xp=(S.xp||0)+n;let up=0;while(S.xp>=xpNeed()){S.xp-=xpNeed();S.lv++;up++;}return up;}
/* --- rakipler --- */
const OPP={
 panna:{k:'opp_panna',lv:3,n:3,kr:20,xp:30,col:['#2a2a33','#f0c838','#1a1a24'],venue:'cage',style:'bal'},
 valby:{k:'opp_valby',lv:4,n:7,kr:30,xp:40,col:['#e8862e','#2d3e5c','#2d3e5c'],venue:'grass',style:'press'},
 frederiksberg:{k:'opp_frb',lv:5,n:7,kr:40,xp:50,col:['#efd27a','#3d6b3a','#3d6b3a'],venue:'park',tilt:{afl:2,udh:1},style:'short'},
 lyngby:{k:'opp_lyngby',lv:6,n:7,kr:50,xp:60,col:['#1ea0c8','#f4f4f4','#1a1a24'],venue:'lake',tilt:{fart:2,udh:2},style:'counter'},
 vestegnen:{k:'opp_vest',lv:8,n:7,kr:100,xp:100,col:['#f0c838','#1d4fa3','#1d4fa3'],venue:'stadium',tilt:{skud:1,drib:1},style:'press'}};
const OPPNAMES=['ANDERSEN','JENSEN','NIELSEN','HANSEN','PEDERSEN','LARSEN','KRISTENSEN','RASMUSSEN','POULSEN','MØLLER'];
/* --- JUICE: sarsinti, donma, parcaciklar, buyuk yazilar --- */
const FX={sh:0,shT:0,stop:0,slow:0,parts:[],pops:[],conf:[]};
function shake(m,t){FX.sh=Math.max(FX.sh,m);FX.shT=Math.max(FX.shT,t);rumble(m/5,t*1000);}
function hitstop(t){FX.stop=Math.max(FX.stop,t);}
function slowmo(t){FX.slow=Math.max(FX.slow,t);}
function burst(x,y,cols,n,sp,up){for(let i=0;i<n;i++){const a=Math.random()*6.28,v=sp*(.3+Math.random()*.7);FX.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(up||0),life:.4+Math.random()*.4,c:cols[i%cols.length],s:1+(Math.random()*2|0)});}}
function popText(t,c,big){FX.pops.push({t,c:c||'#ffe36e',life:1.1,big:big||2});}
function confetti(){for(let i=0;i<70;i++)FX.conf.push({x:Math.random()*SW,y:-Math.random()*60,vx:(Math.random()-.5)*30,vy:30+Math.random()*50,c:['#c8102e','#fff','#ffe36e','#8fd0ff','#62e07a'][i%5],life:3,w:Math.random()*6.28});}
function fxUpd(dt){if(FX.shT>0){FX.shT-=dt;if(FX.shT<=0)FX.sh=0;}
 for(const p of FX.parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=120*dt;p.life-=dt;}FX.parts=FX.parts.filter(p=>p.life>0);
 for(const p of FX.pops)p.life-=dt;FX.pops=FX.pops.filter(p=>p.life>0);
 for(const p of FX.conf){p.x+=p.vx*dt+Math.sin(p.w+TIME*4)*.4;p.y+=p.vy*dt;p.life-=dt;}FX.conf=FX.conf.filter(p=>p.life>0&&p.y<SH+10);}
function fxDrawWorld(cx){for(const p of FX.parts)R(p.c,p.x-cx,p.y,p.s,p.s);}
function fxDrawScreen(){for(const p of FX.conf){R(p.c,p.x,p.y,3,(Math.sin(p.w+TIME*8)>0?3:1));}
 for(const p of FX.pops){const k=1-p.life/1.1,sc=p.big*(k<.15?k/.15*1.3:1.3-Math.min(.3,(k-.15)*.6));g.save();g.globalAlpha=Math.min(1,p.life*2);g.translate(SW/2,80);g.scale(sc,sc);txt(p.t,-txtW(p.t)/2,-4,p.c,'#10142a');g.restore();}}
/* --- mac durumu --- */
let M=null,afterMatch=null;
const FW=480,FT=36,FB=212,CY=124;
function FWm(){return M&&M.n===3?320:FW;}
function mkPl(id,team,i,n,opp){const st=team===0?stats(id):(()=>{const o={};for(const k of ['fart','skud','afl','drib','udh','kpr'])o[k]=opp.lv+((i*7+k.length)%3)-1+((opp.tilt||{})[k]||0);return o;})();
 const forms5=[[24,CY],[110,CY],[190,CY-46],[205,CY+50],[290,CY]],forms3=[[70,CY],[150,CY-36],[150,CY+36]];
 const forms7=[[24,CY],[105,CY-40],[105,CY+40],[190,CY-58],[190,CY+58],[280,CY-14],[290,CY+44]];const f=(n===3?forms3:n===7?forms7:forms5)[i];const W=n===3?320:FW;const hx=team===0?f[0]:W-f[0];
 let pal;if(team===0){const b=PALS[id==='hero'?'hero':(id==='gade'?'cyc':(id==='mads'?'keeper':id))]||PALS.cyc;pal=Object.assign({},b,id==='mads'&&n>=5?{}:{tc:'#c8102e',st:'#fff',st2:null,pt:'#f4f4f4',hat:null,ball:0});}
 else{const c=opp.col;pal={sk:['#f2c4a0','#c98d66','#e0b08c','#a8754f'][i%4],hr:['#3a2a1e','#d9a441','#1a1a24','#8a5a2a'][(i+1)%4],tc:i===0&&n>=5?'#555b70':c[0],st2:i===0&&n>=5?null:c[1],pt:c[2],sh:'#111'};}
 return {id,team,x:hx,y:f[1],hx,hy:f[1],st,pal,gk:n>=5&&i===0,name:team===0?(id==='gade'?T('npc_gade'):T('npc_'+id)):OPPNAMES[(i*3+opp.lv)%OPPNAMES.length],dir:team===0?2:1,fr:0,ft:0,pose:null,poseT:0};}
function startMatch(key){const opp=OPP[key];const n=opp.n;
 M={key,opp,n,A:[],B:[],score:[0,0],clock:0,half:1,sp:20,phase:'run',menu:null,msg:null,cd:0,ball:{x:0,y:CY,own:0,p:0,anim:null},aiT:0,edrain:0,aT:0,aDown:0,ctrl:-1,contact:0,
  st:{sh:[0,0],ot:[0,0],pa:[0,0],pc:[0,0],tk:0,own:[0,0]},rec:[],zoom:1,tut:{},tip:null,scorers:[],chem:{}};
 FX.parts=[];FX.pops=[];FX.conf=[];
 let ids=n===3?['hero','alpis','bayram']:n===7?((typeof squadIds==='function'&&squadIds())||['mads','bayram','oskar','freja','alpis','hero','sami']):['mads','hero','freja','oskar','sami'];ids=ids.map(id=>id==='hero'||((id==='alpis'||id==='bayram')&&S.duo)||S.rec.includes(id)||(S.rec2||[]).includes(id)?id:'gade');
 M.A=ids.map((id,i)=>mkPl(id,0,i,n,opp));M.B=ids.map((_,i)=>mkPl('opp',1,i,n,opp));kickoff(0);state='match';
 M.haz=[];const W0=n===3?320:FW,rr=i=>hsh(i,key.length*7+3);
 if(opp.venue==='grass')for(let i=0;i<4;i++)M.haz.push({k:'mud',x:70+rr(i)%(W0-140),y:FT+24+rr(i+9)%(FB-FT-48),rx:20+rr(i+3)%10,ry:9});
 if(opp.venue==='lake'||S.wx===1)for(let i=0;i<4;i++)M.haz.push({k:'puddle',x:60+rr(i+20)%(W0-120),y:FT+20+rr(i+29)%(FB-FT-40),rx:16,ry:7});
 M.phase='vs';M.vsT=0;M.capPal=(()=>{for(const k in NPCM)for(const q of NPCM[k])if(q.match===key)return q.pal;return PALS.kid;})();
 MSG(T(opp.k),2);SFX.bell();eat();}
function MSG(t,d,c){M.msg={t,d:d||1.4,c:c||'#ffe36e'};(M.log=M.log||[]).push(Math.floor(M.clock)+':'+t);}
function tip(k){if(S.tutDone||M.tut[k])return;M.tut[k]=1;M.tip={k,t:4.5};}
function kickoff(team){const W=FWm();for(const p of M.A.concat(M.B)){p.x=p.hx;p.y=p.hy;p.stun=0;p.pose=null;p.down=0;p.dash=0;p.inv=0;}const T_=team===0?M.A:M.B;const k=T_[M.n===3?1:M.n===7?5:4];k.x=team===0?W/2-10:W/2+10;k.y=CY;
 M.ball.own=team;M.ball.p=T_.indexOf(k);M.ball.x=k.x;M.ball.y=k.y;M.ball.anim=null;M.phase='run';M.cd=2;M.aiT=1.6;M.aT=0;M.aDown=0;M.rec=[];}
const carrier=()=>(M.ball.own===0?M.A:M.B)[M.ball.p];
const goalX=team=>team===0?FWm()-6:6;
function dist(a,b){return Math.hypot(a.x-b.x,a.y-b.y);}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
const ef=()=>(S.en<=3?-0.12:0)+hygge()*0.01+(chemBonus());
function chemBonus(){return 0;}
function pose(p,k,t){p.pose=k;p.poseT=t;}
/* --- menu + QTE --- */
function openMenu(title,items,cb){M.menu={title,items,sel:Math.max(0,items.findIndex(i=>!i.dis)),cb,t:0};}
function qte(cb){M.qte={t:0,d:.75,cb};M.phase='qte';}
function duelMenu(d){const c=carrier();const gd=Math.abs(goalX(0)-c.x);const it=[{k:'drib',l:T('m_drib')},{k:'pass',l:T('m_pass')},{k:'shot',l:T('m_shot'),dis:gd>(M.n===3?220:260)}];
 const sp=specFor(c);if(sp)it.push({k:'spec',l:T('sp_'+sp.k)+' '+sp.c,dis:M.sp<sp.c});
 openMenu(T('m_rival'),it,k=>{M.menu=null;if(k==='drib'){qte(q=>dribble(c,d,q));return;}if(k==='pass'){doPass(c,passTarget(c));return;}if(k==='shot'){doShot(c,.6,0,0);return;}special(c);});M.phase='menu';}
function specFor(p){if(p.id==='sami'||p.id==='hero')return {k:'nord',c:40,shot:1};if(p.id==='freja'||p.id==='oskar')return {k:'panna',c:25};return null;}
function special(c){const s=specFor(c);if(!s||M.sp<s.c){SFX.no();return;}M.sp-=s.c;
 if(s.k==='nord'){popText(T('sp_nord')+'!','#8fd0ff',1.4);doShot(c,.9,.3,0,1);}else{popText(T('sp_panna')+'!','#8fd0ff',2);slowmo(.6);for(const b of M.B)if(dist(b,c)<60)b.stun=2;c.x+=34;burst(c.x,c.y+8,['#8fd0ff','#fff'],16,60);SFX.quest();M.cd=1.5;M.phase='run';}}
/* --- hucum cozumlemeleri --- */
function dribble(c,d,q){M.clock+=.3;const p=clamp(.5+(c.st.drib-(d.st.udh+d.st.fart)/2)*.07+ef()+q*.3,.1,.95);
 if(Math.random()<p){const perf=q>.8;popText(perf?T('r_perfect'):T('r_drib_ok'),perf?'#8fd0ff':'#ffe36e',perf?2:1.6);if(perf)slowmo(.45);M.sp=Math.min(100,M.sp+8+hygge()+(perf?6:0));c.x+=20;d.stun=1.3;pose(d,'slide',.4);burst(c.x,c.y+10,['#58ad4f','#8a6a3a'],10,50);SFX.ok();M.cd=1;}
 else{lose(d,T('r_drib_bad'));pose(c,'slide',.4);}
 M.phase='run';}
function lose(d,txt){MSG(txt,1.2,'#ff8080');SFX.no();M.ball.own=1;M.ball.p=M.B.indexOf(d);M.cd=1.2;M.aiT=.8;for(const a of M.A)a.stun=Math.max(a.stun||0,.3);shake(1.5,.15);}
function passTarget(c){const mv=c.mv||{x:1,y:0};const mates=M.A.filter(p=>p!==c&&!p.gk);let best=null,bs=-9;for(const p of mates){const dx=p.x-c.x,dy=p.y-c.y,d=Math.hypot(dx,dy)||1;const s=(dx*mv.x+dy*mv.y)/d*1.2-d/300+(dx>0?.15:0);if(s>bs){bs=s;best=p;}}return best||mates[0];}
function doPass(c,to){M.menu=null;M.clock+=.2;M.st.pa[0]++;const mid={x:(c.x+to.x)/2,y:(c.y+to.y)/2};const ic=M.B.filter(b=>!b.gk).reduce((a,b)=>dist(b,mid)<dist(a,mid)?b:a);const dd=dist(c,to);
 const pair=[c.id,to.id].sort().join('+');let p=clamp(.86+(c.st.afl-5)*.05-dd/1400-(dist(ic,mid)<30?.18+(ic.st.udh-5)*.03:0)+ef()+chemPair(pair),.25,.98);
 const ok=Math.random()<p;pose(c,'kick',.25);burst(c.x,c.y+12,['#58ad4f'],5,30);
 M.ball.anim={fx:c.x,fy:c.y,tx:ok?to.x:ic.x,ty:ok?to.y:ic.y,t:0,d:.32+dd/900,h:6,end:()=>{if(ok){M.ball.p=M.A.indexOf(to);M.st.pc[0]++;M.sp=Math.min(100,M.sp+4+hygge()/2);M.cd=Math.max(M.cd,.5);chemAdd(pair);tip('tip_shoot');}else lose(ic,T('r_pass_bad'));}};M.phase='anim';SFX.sel();}
function chemPair(){return 0;}function chemAdd(){}
const STYPE={hero:'thunder',sami:'zigzag',freja:'curve',oskar:'rocket',alpis:'saks',bayram:'bull'};
function doShot(c,power,bonus,aim,isSpec){M.clock+=.2;M.st.sh[0]++;M.lastA=c;const gx=goalX(0),gd=Math.abs(gx-c.x)+Math.abs(c.y-CY)*.5;const gk=M.B.find(b=>b.gk);
 const perf=power>=.72&&power<=.92;const over=power>.97;const pw=perf?1:power;
 const stp=(perf&&gd<300)||isSpec?(STYPE[c.id]||'rocket'):null;
 const lane=M.B.filter(b=>!b.gk&&!(b.down>0)&&Math.abs(b.y-c.y)<16&&(b.x-c.x)*(gx-c.x)>0&&Math.abs(b.x-c.x)<Math.abs(gx-c.x)).length;
 let on=clamp(.86-gd/300+(c.st.skud-5)*.05+bonus+ef()+(perf?.08:0)-(over?.35:0)+(pw-.6)*.15-lane*.18-(M.opp.lv-4)*.03,.06,.97);
 let save=gk?clamp(.4+(gk.st.kpr-c.st.skud)*.06-bonus-(perf?.12:0)-(pw-.5)*.2+Math.abs(aim)*(-.08),.05,.85):clamp(.34+(M.B[0].st.udh-c.st.skud)*.05-bonus,.06,.7);
 const r=Math.random();let goal=r<on*(1-save);const saved=!goal&&r<on;const blown=stp&&saved&&gk&&Math.random()<.45;if(blown)goal=true;const ty=CY+(aim?aim*14:(Math.random()*24-12));
 if(goal||saved)M.st.ot[0]++;
 pose(c,'kick',.35);burst(c.x,c.y+12,['#58ad4f','#8a6a3a','#fff'],perf?18:10,perf?90:60);
 if(stp){popText(T('ss_'+stp)+'!','#ff9a3a',1.3);M.zoomT=.7;hitstop(.12);slowmo(.25);}else if(perf){popText(T('r_perfect'),'#8fd0ff',1.4);M.zoomT=.6;hitstop(.08);}
 if(saved&&gk&&!blown){pose(gk,'dive',.6);gk.dir=ty<CY?1:2;}
 M.ball.anim={fx:c.x,fy:c.y,tx:goal?gx+(gx>100?8:-8):(saved&&gk?gk.x:gx),ty:goal?ty:(saved&&gk?ty:CY+(Math.random()<.5?-36:36)),t:0,d:(stp?.62:.42)-pw*.15,h:stp?0:(goal?4:10),fast:pw>.8||isSpec,stp,sgn:Math.random()<.5?-1:1,end:()=>{
  if(blown){gk.down=1.4;pose(gk,'down',1.4);gk.x=gx+(gx>100?4:-4);popText(T('r_blown'),'#ff9a3a',1.1);shake(5,.5);}
  if(goal){scored(0,c);}else{MSG(saved?T('r_saved'):T('r_miss'),1.2,'#ff8080');if(saved)shake(1.5,.2);SFX.no();const g2=gk||M.B[0];M.ball.own=1;M.ball.p=M.B.indexOf(g2);M.cd=1.4;M.aiT=1;}}};M.phase='anim';beep(stp?140:220,stp?.3:.12,'sawtooth',.07);}
function scored(team,who){M.score[team]++;M.lastGoal={team,who:who.name};M.bubble={p:who,t:1.8,k:'bub'+(1+((Math.random()*5)|0))};if(team===0){popText(T('r_goal'),'#ffe36e',3.2);confetti();SFX.quest();M.sp=Math.min(100,M.sp+15);M.scorers.push(who.name);for(const a of M.A)pose(a,'cheer',2);}else{popText(T('r_goal_b'),'#ff8080',1.6);SFX.no();for(const b of M.B)pose(b,'cheer',2);}
 shake(4,.45);hitstop(.14);burst(goalX(team),CY,['#fff','#ffe36e'],24,120,40);M.phase='pause';M.t=1.6;M.after=()=>{if(M.rec.length>40){M.replay={buf:M.rec.slice(),i:0};M.phase='replay';}else kickoff(team===0?1:0);};M.nextKick=team===0?1:0;}
/* --- rakip AI ve savunma --- */
function defMenu(d,c,aiAct){const tell=Math.random()<.65?aiAct:['drib','pass','shot'][(Math.random()*3)|0];MSG(c.name+' '+T('tell_'+tell),2.2,'#c8d4ff');
 openMenu(T('m_def')+': '+c.name,[{k:'tak',l:T('m_tackle')},{k:'blok',l:T('m_block')},{k:'pres',l:T('m_press')},{k:'viking',l:T('sp_viking')+' 30',dis:M.sp<30}],k=>{
 M.menu=null;M.clock+=.4;const go=q=>{let p;const tbl={tak:{drib:.55,pass:.18,shot:.15},blok:{drib:.22,pass:.5,shot:.55},pres:{drib:.38,pass:.38,shot:.35}};
  if(k==='viking'){M.sp-=30;p=.9;popText(T('sp_viking')+'!','#8fd0ff',1.4);}else p=clamp(tbl[k][aiAct]+((d.st.udh+d.st.fart)/2-(aiAct==='drib'?c.st.drib:aiAct==='pass'?c.st.afl:c.st.skud))*.05+ef()+q*.2,.08,.95);
  if(k==='tak')pose(d,'slide',.4);
  if(Math.random()<p){winBall(d,c);}
  else{if(aiAct==='drib'){MSG(T('r_beaten'),1,'#ff8080');d.stun=1.2;c.x-=20;M.cd=1;M.aiT=.6;M.phase='run';}else if(aiAct==='pass'){M.phase='run';aiPass();}else{M.phase='run';aiShot();}}
  if(M.phase==='menu')M.phase='run';};
 if(k==='tak')qte(go);else go(0);});M.phase='menu';}
function winBall(d,c){MSG(T('r_win_ball'),1);SFX.ok();M.st.tk++;M.sp=Math.min(100,M.sp+8+hygge());M.ball.own=0;M.ball.p=M.A.indexOf(d);M.cd=1.2;c.stun=1;shake(1.5,.15);burst(d.x,d.y+10,['#58ad4f','#8a6a3a'],10,60);M.phase='run';}
function aiPass(){const c=carrier();const fwd=M.B.filter(b=>b!==c&&!b.gk&&b.x<c.x+20);const to=fwd.length?fwd[(Math.random()*fwd.length)|0]:M.B.find(b=>b!==c&&!b.gk);if(!to)return;M.st.pa[1]++;
 const mid={x:(c.x+to.x)/2,y:(c.y+to.y)/2};const ic=M.A.filter(a=>!a.gk).reduce((a,b)=>dist(b,mid)<dist(a,mid)?b:a);const p=clamp(.88+(c.st.afl-5)*.04-(dist(ic,mid)<26?.16+(ic.st.udh-5)*.03:0),.35,.96);const ok=Math.random()<p;pose(c,'kick',.25);
 M.ball.anim={fx:c.x,fy:c.y,tx:ok?to.x:ic.x,ty:ok?to.y:ic.y,t:0,d:.4,h:6,end:()=>{if(ok){M.st.pc[1]++;M.ball.p=M.B.indexOf(to);M.aiT=.8;M.cd=.6;}else{MSG(T('r_intercept'),1);M.ball.own=0;M.ball.p=M.A.indexOf(ic);M.cd=1;SFX.ok();}}};M.phase='anim';SFX.sel();}
function aiShot(){const c=carrier();const gk=M.A.find(a=>a.gk);M.st.sh[1]++;pose(c,'kick',.35);
 const sup=M.opp.lv>=5&&Math.random()<.3+(M.opp.lv-5)*.05;if(sup){popText(T('ss_opp'),'#ff6060',1.2);hitstop(.1);}
 if(gk){M.phase='menu';openMenu(T('m_keeper'),[{k:0,l:T('m_left')},{k:1,l:T('m_mid')},{k:2,l:T('m_right')}],k=>{M.menu=null;const aim=(Math.random()*3)|0;const gy=CY+[-16,0,16][aim];
  let guess=k===aim;const blown=sup&&guess&&Math.random()<.5;if(blown)guess=false;let pg=guess?clamp(.15-(gk.st.kpr-5)*.03,.02,.3):clamp(.78+(c.st.skud-gk.st.kpr)*.05,.35,.92);if(Math.abs(c.x-6)>200)pg*=.6;pg=clamp(pg+(M.opp.lv-5)*.03+(sup?.1:0),.02,.95);const goal=blown||Math.random()<pg;if(blown){setTimeout(()=>{if(M){gk.down=1.3;pose(gk,'down',1.3);popText(T('r_blown'),'#ff6060',1.1);}},420);}if(!goal||guess)M.st.ot[1]++;
  gk.dir=[1,0,2][k]===0?0:[1,0,2][k];pose(gk,k===1?'cheer':'dive',.6);gk.y=CY+[-14,0,14][k];
  M.ball.anim={fx:c.x,fy:c.y,tx:goal?-2:gk.x+4,ty:goal?gy:gk.y,t:0,d:sup?.6:.45,h:sup?0:5,fast:1,stp:sup?'rocket':null,sgn:1,end:()=>{if(goal)scored(1,c);else{MSG(guess?T('r_great_save'):T('r_saved'),1.2);shake(2,.2);SFX.ok();M.sp=Math.min(100,M.sp+10);M.ball.own=0;M.ball.p=M.A.indexOf(gk);M.cd=1.4;}}};M.phase='anim';});}
 else{const blk=M.A.reduce((a,b)=>dist(b,c)<dist(a,c)?b:a);const pg=clamp(.55+(c.st.skud-blk.st.udh)*.05,.2,.85);const goal=Math.random()<pg;
  M.ball.anim={fx:c.x,fy:c.y,tx:goal?-2:blk.x,ty:goal?CY:blk.y,t:0,d:.45,h:5,end:()=>{if(goal)scored(1,c);else{MSG(T('r_blocked'),1);M.ball.own=0;M.ball.p=M.A.indexOf(blk);M.cd=1.2;}}};M.phase='anim';}
 beep(220,.12,'sawtooth',.06);}
/* --- guncelleme --- */
function matchUpd(dt){if(P('lang'))setLang(nextLang());
 fxUpd(dt);if(M.tip){M.tip.t-=dt;if(M.tip.t<=0)M.tip=null;}
 if(FX.stop>0){FX.stop-=dt;eat();return;}
 if(FX.slow>0){FX.slow-=dt;dt*=.35;}
 if(M.msg){M.msg.d-=dt;if(M.msg.d<=0)M.msg=null;}
 M.zoomT=Math.max(0,(M.zoomT||0)-dt);M.zoom+=((M.zoomT>0?1.14:1)-M.zoom)*Math.min(1,dt*8);
 for(const p of M.A.concat(M.B)){if(p.poseT>0){p.poseT-=dt;if(p.poseT<=0)p.pose=null;}}
 if(M.menu){const m=M.menu;m.t+=dt;if(P('u')){do m.sel=(m.sel+m.items.length-1)%m.items.length;while(m.items[m.sel].dis);SFX.sel();}if(P('d')){do m.sel=(m.sel+1)%m.items.length;while(m.items[m.sel].dis);SFX.sel();}
  if(P('a')&&!m.items[m.sel].dis&&m.t>.12){SFX.sel();const cb=m.cb,k=m.items[m.sel].k;cb(k);}
  else if(m.title===T('m_keeper')&&m.t>1.6){const cb=m.cb;cb((Math.random()*3)|0);}eat();return;}
 if(M.phase==='qte'){const q=M.qte;q.t+=dt;if(P('a')||q.t>=q.d){const r=26*(1-Math.min(1,q.t/q.d));const qual=q.t>=q.d&&!P('a')?0:clamp(1-Math.abs(r-7)/9,0,1);M.qte=null;M.phase='run';if(qual>.8)SFX.quest();q.cb(qual);}eat();return;}
 if(M.phase==='half'||M.phase==='end')return endUpd(dt);
 if(M.phase==='replay'){const r=M.replay;r.i+=.5;if(r.i>=r.buf.length-1||P('a')){M.replay=null;kickoff(M.nextKick);eat();return;}eat();camRep();return;}
 if(M.phase==='anim'){const a=M.ball.anim;a.t+=dt;const k=Math.min(1,a.t/a.d);M.ball.x=a.fx+(a.tx-a.fx)*k;M.ball.y=a.fy+(a.ty-a.fy)*k-Math.sin(k*Math.PI)*(a.h||8);if(a.stp==='zigzag')M.ball.y+=Math.sin(k*Math.PI*5)*12*(1-k);if(a.stp==='curve')M.ball.y+=Math.sin(k*Math.PI)*30*a.sgn;if(a.stp==='thunder'&&Math.random()<.3)M.flash=.06;if(a.stp==='saks')M.ball.y-=Math.sin(k*Math.PI)*26;recFrame();
 if(a.stp){const col={thunder:['#fff8a0','#ffe36e'],zigzag:['#8fd0ff','#62e07a','#ff9ad0'],curve:['#8fd0ff','#fff'],rocket:['#ff9a3a','#ff4a2a','#ffe36e'],saks:['#fff','#ff9ad0','#8fd0ff'],bull:['#ff9a3a','#c84a2a','#fff']}[a.stp]||['#fff'];for(let i=0;i<3;i++)FX.parts.push({x:M.ball.x+(Math.random()-.5)*4,y:M.ball.y+(Math.random()-.5)*4,vx:(Math.random()-.5)*20,vy:(Math.random()-.5)*20,life:.35,c:col[i%col.length],s:2});}
 else if(a.fast&&Math.random()<.7)FX.parts.push({x:M.ball.x,y:M.ball.y,vx:0,vy:0,life:.2,c:'#fff',s:1});if(k>=1){M.ball.anim=null;M.phase='run';a.end();}camM();return;}
 if(M.bubble){M.bubble.t-=dt;if(M.bubble.t<=0)M.bubble=null;}
 if(M.phase==='vs'){M.vsT+=dt;if(M.vsT>4||(M.vsT>.7&&(P('a')||P('st')))){M.phase='run';SFX.bell();popText(T('m_kickoff'),'#ffe36e',1.6);}eat();return;}
 if(M.phase==='pause'){M.t-=dt;for(const p of M.A.concat(M.B))if(p.pose==='cheer'){p.ft+=dt*6;}if(M.t<=0){M.phase='run';M.after&&M.after();}camM();return;}
 M.clock+=dt/1.5;M.edrain+=dt/1.5;if(M.edrain>=10){M.edrain=0;S.en=Math.max(0,S.en-1);}
 if(M.ball.own>=0)M.st.own[M.ball.own]+=dt;
 if(M.half===1&&M.clock>=20){M.half=2;M.phase='half';halfMenu();return;}
 if(M.clock>=40){M.phase='end';finish();return;}
 M.cd=Math.max(0,M.cd-dt);
 const W=FWm(),all=M.A.concat(M.B);
 for(const p of all){p.stun=Math.max(0,(p.stun||0)-dt);p.tCd=Math.max(0,(p.tCd||0)-dt);p.inv=Math.max(0,(p.inv||0)-dt);p.fCd=Math.max(0,(p.fCd||0)-dt);
  if(p.down>0){p.down-=dt;if(p.down<=0&&p.pose==='down')p.pose=null;}
  if(p.dash>0){p.dash-=dt;p.x=clamp(p.x+p.dvx*dt,4,W-4);p.y=clamp(p.y+p.dvy*dt,FT+4,FB-4);if(Math.random()<.5)FX.parts.push({x:p.x,y:p.y+10,vx:0,vy:-6,life:.25,c:'rgba(255,255,255,.6)',s:2});}}
 const inHaz=p=>{for(const h of M.haz)if(Math.hypot((p.x-h.x)/h.rx,(p.y+10-h.y)/h.ry)<1)return h.k;return null;};
 const spd=p=>{if(p.down>0||p.dash>0)return 0;const hz=inHaz(p);return (38+p.st.fart*5)*(p.stun?0.2:1)*(p.team===0&&S.en<=3?.85:1)*(hz==='mud'?.55:1)*(S.wx===3?.9:1)*_spdV();};
 const mv=(p,tx,ty,s)=>{if(s<=0)return;const dx=tx-p.x,dy=ty-p.y,d=Math.hypot(dx,dy);if(d<1.5){p.fr=-1;return;}const st=Math.min(d,s*dt);p.x+=dx/d*st;p.y+=dy/d*st;p.x=clamp(p.x,4,W-4);p.y=clamp(p.y,FT+4,FB-4);p.ft+=dt*s/7;p.fr=(p.ft|0)%4;if(!p.pose||p.pose==='slide')p.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?1:2):(dy<0?3:0);};
 const near=(L,b)=>L.filter(p=>!(p.down>0)&&!p.gk).reduce((a,q)=>!a||dist(q,b)<dist(a,b)?q:a,null);
 const sty=M.opp.style;let c=carrier();
 const loose=(x,y,vx,vy)=>{M.ball.own=-1;M.ball.x=x;M.ball.y=y+3;M.ball.vx=vx;M.ball.vy=vy;M.cd=.25;};
 const knock=(p,vx,vy,txt)=>{p.down=1.1;pose(p,'down',1.1);p.stun=1.1;shake(2.5,.25);hitstop(.06);burst(p.x,p.y+6,['#fff8a0','#fff','#c8b98a'],12,70,20);if(txt)popText(txt,p.team===0?'#ff8080':'#ffe36e',1.3);if(c===p&&M.ball.own>=0)loose(p.x,p.y,vx,vy);};
 // kaygan su birikintisi
 for(const p of all){if(p.down>0||p.gk)continue;if(inHaz(p)==='puddle'&&(p.dash>0||(p===c&&M.bDown&&M.bT>.18)||Math.hypot(p.vx||0,p.vy||0)>0)&&Math.random()<dt*(p.dash>0?6:1.2)){knock(p,(Math.random()-.5)*80,(Math.random()-.5)*80,T('r_slip'));c=carrier();}}
 if(M.ball.own===-1){
  const b=M.ball;b.x+=b.vx*dt;b.y+=b.vy*dt;const fz=Math.exp(-dt*(inHaz({x:b.x,y:b.y-10})==='mud'?4:S.wx===3?2.6:1.6));b.vx*=fz;b.vy*=fz;
  if(b.y<FT+3){b.y=FT+3;b.vy=Math.abs(b.vy)*.6;}if(b.y>FB-3){b.y=FB-3;b.vy=-Math.abs(b.vy)*.6;}
  const gh=M.n===3?12:20;
  if(b.x<4){if(Math.abs(b.y-CY)<gh){scored(1,M.lastB||M.B[1]);return;}b.x=4;b.vx=Math.abs(b.vx)*.6;}
  if(b.x>W-4){if(Math.abs(b.y-CY)<gh){scored(0,M.lastA||M.A[1]);return;}b.x=W-4;b.vx=-Math.abs(b.vx)*.6;}
  const nA=near(M.A,b),nB=near(M.B,b);
  let dx=(Hd('r')?1:0)-(Hd('l')?1:0),dy=(Hd('d')?1:0)-(Hd('u')?1:0);
  if(nA){if(dx||dy){const d=Math.hypot(dx,dy);mv(nA,nA.x+dx/d*40,nA.y+dy/d*40,spd(nA)*1.1);}else mv(nA,b.x,b.y-3,spd(nA));M.ctrl=M.A.indexOf(nA);}
  if(nB)mv(nB,b.x,b.y-3,spd(nB)*.95);
  for(const p of all){if(p===nA||p===nB)continue;if(p.gk)mv(p,p.hx,clamp(b.y,CY-24,CY+24),40);else mv(p,clamp(p.hx+(b.x-W/2)*.5,10,W-10),p.hy,spd(p)*.6);}
  if(M.cd<=0)for(const p of all){if(p.down>0||p.stun>.3)continue;if(Math.hypot(p.x-b.x,p.y+3-b.y)<9){M.ball.own=p.team;M.ball.p=(p.team?M.B:M.A).indexOf(p);M.cd=.5;M.aiT=.6;SFX.sel();burst(b.x,b.y,['#fff'],5,30);break;}}
 }else if(M.ball.own===0){
  tip('tip_move');
  let dx=(Hd('r')?1:0)-(Hd('l')?1:0),dy=(Hd('d')?1:0)-(Hd('u')?1:0);
  if(P('b')){M.bDown=1;M.bT=0;}
  if(M.bDown){if(Hd('b'))M.bT+=dt;else{M.bDown=0;if(M.bT<.18&&c.fCd<=0&&!(c.down>0)){const mvv=c.mv||{x:1,y:0};const side=Math.random()<.5?-1:1;c.inv=.45;c.fCd=1.1;c.dash=.22;c.dvx=mvv.x*120-mvv.y*side*70;c.dvy=mvv.y*120+mvv.x*side*70;popText(T('r_feint'),'#8fd0ff',1);SFX.ok();tip('tip_charge');}}}
  const sprint=M.bDown&&M.bT>=.18;
  if(dx||dy){const d=Math.hypot(dx,dy);c.mv={x:dx/d,y:dy/d};c.vx=dx;c.vy=dy;mv(c,c.x+dx/d*40,c.y+dy/d*40,spd(c)*(sprint?1.25:1));}else{c.fr=-1;c.vx=0;c.vy=0;if(!c.mv)c.mv={x:1,y:0};}
  if(P('a')&&!M.aDown&&M.cd<=.3&&!(c.down>0)){M.aDown=1;M.aT=0;}
  if(M.aDown){if(Hd('a')){M.aT+=dt;if(M.aT>.22){tip('tip_power');}}else{M.aDown=0;if(M.aT<=.22){doPass(c,passTarget(c));tip('tip_shoot');}else{const pw=Math.min(1,(M.aT-.22)/.7);doShot(c,pw,0,(Hd('u')?-1:0)+(Hd('d')?1:0));}M.aT=0;return;}}
  if(P('se')&&specFor(c)){special(c);eat();return;}if(specFor(c)&&M.sp>=specFor(c).c)tip('tip_special');
  M.lastA=c;
  for(const p of M.A)if(p!==c)mv(p,p.gk?p.hx:clamp(p.hx+(c.x-W/2)*.55+40,10,W-30),p.hy+(p.hy-CY)*.2+Math.sin(TIME+p.hx)*6,spd(p)*.8);
  const others=M.B.filter(b=>!b.gk&&!(b.down>0)).sort((a,b)=>dist(a,c)-dist(b,c));const chasers=sty==='press'?others.slice(0,2):others.slice(0,1);
  for(const b of M.B){if(chasers[0]===b)mv(b,c.x+6,c.y,spd(b)*.95);else if(chasers[1]===b)mv(b,c.x+30,c.y+(b.hy<CY?-18:18),spd(b)*.8);else if(b.gk)mv(b,b.hx,clamp(c.y,CY-24,CY+24),40);else mv(b,clamp(b.hx+(c.x-W/2)*.55-30,20,W-10),b.hy+(c.y-CY)*.3,spd(b)*.7);}
  // rakip AI: omuz ve kayarak mudahale
  for(const ch of chasers){if(ch.stun||ch.down>0||ch.tCd>0||M.cd>0||c.down>0)continue;if(dist(ch,c)<18){ch.tCd=.9+Math.random()*.7;const charge=Math.random()<.5;
   const p=clamp(.26+((ch.st.udh+ch.st.fart)/2-c.st.drib)*.05+(M.opp.lv-4)*.02+(OPT.diff-1)*.06-ef(),.08,.8);
   if(charge){ch.dash=.18;ch.dvx=(c.x-ch.x)*6;ch.dvy=(c.y-ch.y)*6;pose(ch,'kick',.2);}else pose(ch,'slide',.4);
   if(c.inv>0){popText(T('r_dodge'),'#8fd0ff',1);ch.stun=.7;M.sp=Math.min(100,M.sp+6);continue;}
   if(Math.random()<p){if(charge){knock(c,(c.x-ch.x)*4,(c.y-ch.y)*4,T('r_charged'));}else{lose(ch,T('r_drib_bad'));c.down=.6;pose(c,'down',.6);}M.cd=.4;break;}
   else{ch.stun=.5;if(!charge){ch.down=.4;pose(ch,'down',.4);}}}}
 }else{
  M.aiT-=dt;const gx=goalX(1);const fast=sty==='counter'?1.05:.85;if(!(c.down>0))mv(c,gx+60,CY+(c.hy-CY)*.4,spd(c)*fast);M.lastB=c;
  for(const b of M.B)if(b!==c)mv(b,b.gk?b.hx:clamp(b.hx+(c.x-W/2)*.55-(sty==='counter'?50:30),20,W-10),b.hy,spd(b)*.75);
  const cand=M.A.filter(a=>!a.gk&&!(a.down>0));let me=M.A[M.ctrl];if(!me||me.gk||me.down>0||M.ctrlOwn!==M.ball.p+'_'+M.ball.own){me=cand.reduce((a,b)=>dist(b,c)<dist(a,c)?b:a,cand[0]);M.ctrl=M.A.indexOf(me);M.ctrlOwn=M.ball.p+'_'+M.ball.own;}
  else{const nn=cand.reduce((a,b)=>dist(b,c)<dist(a,c)?b:a,cand[0]);if(nn&&dist(nn,c)+30<dist(me,c)){me=nn;M.ctrl=M.A.indexOf(me);}}
  tip('tip_tackle');
  if(me){let dx=(Hd('r')?1:0)-(Hd('l')?1:0),dy=(Hd('d')?1:0)-(Hd('u')?1:0);
   if(dx||dy){const d=Math.hypot(dx,dy);mv(me,me.x+dx/d*40,me.y+dy/d*40,spd(me));}else mv(me,c.x-8,c.y,spd(me)*.55);
   if(P('a')&&!me.stun&&me.pose!=='slide'&&!(me.dash>0)){pose(me,'slide',.35);const d=dist(me,c);if(d<24){const p=clamp(.42+((me.st.udh+me.st.fart)/2-c.st.drib)*.05+ef()-(d>16?.12:0),.08,.85);if(Math.random()<p){popText(T('r_tackle_ok'),'#ffe36e',1.6);c.down=.6;pose(c,'down',.6);winBall(me,c);return;}else{MSG(T('r_tackle_miss'),1,'#ff8080');me.stun=1;}}else{me.stun=.6;}}
   if(P('b')&&!(me.dash>0)&&!me.stun){const dx2=c.x-me.x,dy2=c.y-me.y,d=Math.hypot(dx2,dy2)||1;me.dash=.22;me.dvx=dx2/d*170;me.dvy=dy2/d*170;pose(me,'kick',.22);me.charging=1;SFX.sel();}
   if(me.charging&&me.dash>0&&dist(me,c)<15&&!(c.down>0)){me.charging=0;const p=clamp(.5+((me.st.fart+me.st.udh)/2-c.st.drib)*.05+ef(),.1,.9);if(Math.random()<p){M.st.tk++;knock(c,me.dvx*.5,me.dvy*.5,T('r_charge_ok'));M.sp=Math.min(100,M.sp+8);}else{MSG(T('r_charge_miss'),1,'#ff8080');me.down=.5;pose(me,'down',.5);}}
   if(!(me.dash>0))me.charging=0;}
  for(const a of M.A){if(a===me)continue;if(a.gk)mv(a,a.hx,clamp(c.y,CY-24,CY+24),40);else mv(a,clamp(a.hx+(c.x-W/2)*.55,10,W-30),a.hy+(c.y-CY)*.25,spd(a)*.75);}
  if(me&&dist(me,c)<22&&!(c.dash>0)&&Math.random()<dt*1.5){const sd=me.y<c.y?1:-1;c.dash=.2;c.dvx=-60;c.dvy=sd*110;}
  const nr=Math.abs(c.x-gx)<(M.n===3?130:190);
  if(M.aiT<=0&&!(c.down>0)){M.aiT=(sty==='short'?1.1:1.6)+Math.random();if(nr&&Math.random()<.55)aiShot();else if(Math.random()<(sty==='short'?.6:.35))aiPass();}
 }
 if(!M.ball.anim&&M.ball.own>=0){const k=carrier();const off=k.mv&&k.team===0?k.mv:{x:k.dir===1?-1:1,y:0};M.ball.x=k.x+off.x*6;M.ball.y=k.y+3+off.y*3;}
 recFrame();camM();}
function recFrame(){M.rec.push({p:M.A.concat(M.B).map(p=>[p.x,p.y,p.dir,p.fr,p.pose]),b:[M.ball.x,M.ball.y]});if(M.rec.length>170)M.rec.shift();}
let mcam=0;function camM(){const W=FWm();mcam=W<=SW?(W-SW)/2:clamp(M.ball.x-SW/2,0,W-SW);}
function camRep(){const r=M.replay;const f=r.buf[Math.floor(r.i)];const W=FWm();mcam=W<=SW?(W-SW)/2:clamp(f.b[0]-SW/2,0,W-SW);}
function halfMenu(){const it=[{k:'go',l:T('m_continue')},{k:'saft',l:T('it_saft')+' x'+(S.saft||0),dis:!(S.saft>0)}];openMenu(T('m_halftime'),it,k=>{if(k==='saft'){S.saft--;S.en=Math.min(S.enMax,S.en+4);MSG(T('energy_up'),1.2,'#62e07a');SFX.coin();halfMenu();return;}M.menu=null;M.phase='run';kickoff(1);popText(T('m_second'),'#ffe36e',1.4);});}
function finish(){const [a,b]=M.score,o=M.opp;const res=a>b?'w':a===b?'d':'l';const xp=res==='w'?o.xp:res==='d'?Math.round(o.xp/2):Math.round(o.xp/4);const kr=res==='w'?o.kr:res==='d'?Math.round(o.kr/3):0;
 S.kr+=kr;const up=addXP(xp);if(res==='w'&&!S.won.includes(M.key))S.won.push(M.key);M.res={res,xp,kr,up};S.tutDone=1;if(res==='w'){SFX.quest();confetti();for(const p of M.A)pose(p,'cheer',99);}else SFX.no();
 if(res==='w'){if(M.key==='panna'&&S.q===6)S.q=7;if(S.q===7&&['valby','frederiksberg','lyngby'].every(k=>S.won.includes(k)))S.q=8;if(M.key==='vestegnen'&&S.q===8)S.q=9;}
 if(typeof afterMatch==='function')afterMatch(M,res);SAVE();}
function endUpd(){window.__l=(M.log||[]).join(' | ')+' SC '+M.score;if(M.phase==='end'&&(P('a')||P('st'))){state='world';const k=M.key,r=M.res.res;M=null;eat();if(r==='w'&&k==='vestegnen')setTimeout(()=>say('npc_coach',['d_final_win1','d_final_win2']),300);}}
/* --- cizim --- */
function vsDraw(){const k=Math.min(1,M.vsT*3);R('#0b1030',0,0,SW,SH);
 g.fillStyle='#c8102e';g.beginPath();g.moveTo(0,0);g.lineTo(150*k,0);g.lineTo(106*k,SH);g.lineTo(0,SH);g.fill();
 g.fillStyle=M.opp.col[0];g.beginPath();g.moveTo(SW,0);g.lineTo(SW-106*k,0);g.lineTo(SW-150*k,SH);g.lineTo(SW,SH);g.fill();
 for(let i=0;i<14;i++)R('rgba(255,255,255,.15)',((i*37+M.vsT*200)%SW),20+i*14,30,1);
 g.save();g.translate(-60+80*k,40);g.scale(2,2);portrait(0,0,PALS.hero,'happy');g.restore();
 g.save();g.translate(SW+60-80*k-72,40);g.scale(2,2);portrait(0,0,M.capPal,'calm');g.restore();
 txt(T('team_name'),14,118,'#fff');const on=T(M.opp.k);txt(on,SW-14-txtW(on),118,'#fff');
 const vs=Math.max(0,1-Math.abs(M.vsT-.5)*1.5);g.save();g.translate(SW/2,74);g.scale(4+vs*2,4+vs*2);txt('VS',-5.5,-3.5,'#ffe36e','#7a3a10');g.restore();
 const vn=T('venue_'+M.key)+'  -  '+T('wx_'+(S.wx||0));txtC(vn,136,'#8fd0ff');
 const ln=wrap(T('vs_'+M.key),220);panel(12,150,232,14+ln.length*10);ln.forEach((l,i)=>txt(l,20,156+i*10,'#fff',0));
 if(M.vsT>.7&&((TIME*2)|0)%2)txtC(T('m_cont_a'),206,'#fff');}
function matchDraw(){if(M.phase==='vs'){vsDraw();return;}const W=FWm(),v=M.opp.venue,rep=M.phase==='replay'?M.replay.buf[Math.floor(M.replay.i)]:null;
 const sx=FX.sh?(Math.random()-.5)*FX.sh*2:0,sy=FX.sh?(Math.random()-.5)*FX.sh*2:0;const cx=Math.round(mcam);
 g.save();const z=M.zoom||1;g.translate(SW/2+sx,124+sy);g.scale(z,z);g.translate(-SW/2,-124);
 R(v==='stadium'?'#1d4fa3':v==='cage'?'#3a3d45':v==='lake'?'#2c6a8f':v==='sand'?'#2a6ea8':v==='red'?'#1a1a24':v==='gravel'?'#5a4a3a':'#3f8730',-20,-20,SW+40,SH+40);
 if(v==='stadium'){const wave=(M.phase==='pause'||M.phase==='end')&&M.lastGoal&&M.lastGoal.team===0;for(let i=0;i<300;i++){const x=(hsh(i,1)%(W+40))-cx,y=hsh(i,2)%28+2-(wave&&Math.sin(TIME*10+x*.05)>.3?3:0);R(['#f0c838','#1d4fa3','#fff','#c8102e'][i%4],x,y,2,3);}}
 if(v==='park'||v==='lake'||v==='grass'){for(let i=0;i<20;i++){const x=i*30-cx%30;R('#2f6e2a',x,6,22,22);R('#3d8a33',x+3,3,16,14);}}
 const vc=VCOL[v];for(let x=0;x<W;x+=32)R(vc?vc[(x/32)%2]:(((x/32)%2)?'#4aa045':'#58ad4f'),x-cx,FT,32,FB-FT);
 for(let i=0;i<60;i++){const x=hsh(i,5)%W,y=FT+hsh(i,6)%(FB-FT);R(vc?vc[2]:'#3f8f3a',x-cx,y,1,2);}
 if(v==='red'){for(let i=0;i<8;i++){const x=i*70-cx%70;R('#2a2a30',x,0,3,34);R('#fff8d0',x-4,0,11,4);}}
 const L='#eef4ee';R(L,-cx,FT,W,1);R(L,-cx,FB-1,W,1);R(L,-cx,FT,1,FB-FT);R(L,W-1-cx,FT,1,FB-FT);R(L,W/2-cx,FT,1,FB-FT);g.strokeStyle=L;g.lineWidth=1;g.beginPath();g.arc(W/2-cx,CY,M.n===3?18:26,0,7);g.stroke();
 if(M.n===5){g.strokeRect(-cx+.5,CY-40.5,48,81);g.strokeRect(W-48-cx-.5,CY-40.5,48,81);}
 for(const h of M.haz){g.fillStyle=h.k==='mud'?'#6b4a2c':'rgba(120,150,190,.85)';g.beginPath();g.ellipse(h.x-cx,h.y,h.rx,h.ry,0,0,7);g.fill();if(h.k==='mud'){for(let i=0;i<6;i++)R('#5a3a20',h.x-cx-h.rx/2+hsh(i,h.x|0)%h.rx,h.y-3+hsh(i,h.y|0)%6,3,2);}else{R('rgba(230,240,255,.7)',h.x-cx-6+Math.sin(TIME*2)*3,h.y-2,8,1);}}
 const gh=M.n===3?12:20;for(const gx of [0,W-6]){R('rgba(255,255,255,.35)',gx-cx,CY-gh,6,gh*2);R('#fff',gx-cx+(gx?0:5),CY-gh,1,gh*2);R('#fff',gx-cx,CY-gh,6,2);R('#fff',gx-cx,CY+gh-2,6,2);}
 if(v==='cage'){R('#6a6f77',-cx,FT-6,W,6);R('#6a6f77',-cx,FB,W,6);g.fillStyle='rgba(160,166,174,.5)';for(let x=0;x<W;x+=4){g.fillRect(x-cx,FT-6,1,6);g.fillRect(x-cx,FB,1,6);}}
 // oyuncular
 const all=M.A.concat(M.B);const list=all.map((p,i)=>rep?{p,x:rep.p[i][0],y:rep.p[i][1],dir:rep.p[i][2],fr:rep.p[i][3],pose:rep.p[i][4]}:{p,x:p.x,y:p.y,dir:p.dir,fr:p.fr,pose:p.pose}).sort((a,b)=>a.y-b.y);
 const c=carrier();
 if(!rep&&M.ball.own===0&&M.phase==='run'&&!M.aDown){const t=passTarget(c);if(t){g.globalAlpha=.6;const n=Math.floor(dist(c,t)/8);for(let i=1;i<n;i++){if((i+Math.floor(TIME*8))%2)R('#fff',c.x+(t.x-c.x)*i/n-cx,c.y+6+(t.y-c.y)*i/n,2,1);}g.globalAlpha=1;g.strokeStyle='#ffe36e';g.beginPath();g.ellipse(t.x-cx,t.y+13,8,3,0,0,7);g.stroke();}}
 if(!rep&&M.ball.own!==0&&M.A[M.ctrl]){const me=M.A[M.ctrl];g.strokeStyle='#8fd0ff';g.beginPath();g.ellipse(me.x-cx,me.y+13,8,3,0,0,7);g.stroke();}
 for(const o of list){g.save();g.translate(o.x-cx,o.y+2);g.scale(1.25,1.25);person(-8,-16,o.dir,o.fr,o.p.pal,o.pose);g.restore();if(!rep&&o.p.inv>0)R('rgba(143,208,255,.5)',o.x-cx-8,o.y-18,16,22);if(OPT.cb){if(o.p.team===0){R('#fff',o.x-2-cx,o.y-21,4,4);R('#0b1030',o.x-1-cx,o.y-20,2,2);}else{R('#000',o.x-3-cx,o.y-21,7,2);R('#000',o.x-2-cx,o.y-19,5,1);R('#000',o.x-1-cx,o.y-18,3,1);}}if(!rep&&o.p.stun&&o.p.pose!=='slide')for(let i=0;i<3;i++)R('#fff8a0',o.x-cx+Math.cos(TIME*6+i*2)*6,o.y-24+Math.sin(TIME*6+i*2)*2,2,2);}
 if(!rep&&c&&!M.ball.anim&&M.phase!=='pause'){R(M.ball.own===0?'#ffe36e':'#ff8080',c.x-2-cx,c.y-32+Math.sin(TIME*6)*1.5,5,4);R(M.ball.own===0?'#ffe36e':'#ff8080',c.x-1-cx,c.y-28+Math.sin(TIME*6)*1.5,3,1);}
 const bx=(rep?rep.b[0]:M.ball.x)-cx,by=rep?rep.b[1]:M.ball.y;R('rgba(0,0,0,.3)',bx-2,(M.ball.anim&&!rep?M.ball.anim.fy+(M.ball.anim.ty-M.ball.anim.fy)*Math.min(1,M.ball.anim.t/M.ball.anim.d):by)+5,6,2);R('#fff',bx-2,by-1,5,5);R('#222',bx-1+((TIME*12|0)%2),by,2,2);
 fxDrawWorld(cx);
 if(M.bubble&&!rep){const p=M.bubble.p,t=T(M.bubble.k),w=txtW(t)+8,bx2=clamp(p.x-cx-w/2,2,SW-w-2),by2=p.y-46;R('#fff',bx2,by2,w,12);R('#0b1030',bx2,by2+11,w,1);R('#fff',p.x-cx-1,by2+12,3,3);txt(t,bx2+4,by2+3,'#0b1030',0);}
 // sut gucu
 if(M.aDown&&M.aT>.22&&c){const pw=Math.min(1,(M.aT-.22)/.7);R('#0b1030',c.x-14-cx,c.y-34,28,5);R('#2a3a6a',c.x-13-cx,c.y-33,26,3);R('rgba(143,208,255,.5)',c.x-13+26*.72-cx,c.y-33,26*.2,3);R(pw>.97?'#ff6060':pw>=.72?'#8fd0ff':'#ffe36e',c.x-13-cx,c.y-33,26*pw,3);}
 // QTE halkasi
 if(M.qte&&c){const r=26*(1-Math.min(1,M.qte.t/M.qte.d));g.strokeStyle='rgba(143,208,255,.9)';g.lineWidth=2;g.beginPath();g.arc(c.x-cx,c.y,7,0,7);g.stroke();g.strokeStyle='#ffe36e';g.lineWidth=1;g.beginPath();g.arc(c.x-cx,c.y,Math.max(1,r),0,7);g.stroke();}
 g.restore();
 if(M.flash>0){M.flash-=1/60;R('rgba(255,255,230,.55)',0,0,SW,SH);}
 atmosDraw(false,true);
 // yayin skor tabelasi
 const ab=T('team_abbr'),ob=T(M.opp.k).replace(/[^A-ZÆØÅ ]/g,'').split(' ').filter(Boolean).map(w=>w[0]).join('').slice(0,3)||'OPP';
 R('#0b1030',4,4,118,13);R('#c8102e',6,6,3,9);txt(ab,12,7,'#fff',0);R('#f4f4f4',46,5,26,11);txt(M.score[0]+'-'+M.score[1],49,7,'#0b1030',0);R(M.opp.col[0],75,6,3,9);txt(ob,81,7,'#fff',0);R('#2b4fb8',102,5,19,11);txt(Math.floor(M.clock)+"'",104,7,'#fff',0);
 txt('SP',128,7,'#8fd0ff');R('#0b1030',142,7,52,6);R(M.sp>=40?'#8fd0ff':'#5a8fd0',143,8,50*M.sp/100,4);
 for(let i=0;i<S.enMax;i++)R(i<S.en?(S.en<=3?'#ff6060':'#62e07a'):'#2a3a6a',200+i*5,8,4,4);
 if(M.phase==='replay'){R('#000',0,0,SW,18);R('#000',0,SH-18,SW,18);if(((TIME*2)|0)%2)txt(T('replay'),8,SH-13,'#ff6060',0);txt(T('replay_skip'),SW-txtW(T('replay_skip'))-6,SH-13,'#c8d4ff',0);}
 if(M.msg){const w=txtW(M.msg.t)+16;panel((SW-w)/2,100,w,16);txtC(M.msg.t,104,M.msg.c);}
 if(M.lastGoal&&M.phase==='pause'){const k=Math.min(1,(1.6-M.t)*4);const x=-200+k*206;panel(x,150,196,20);R(M.lastGoal.team===0?'#c8102e':M.opp.col[0],x+4,154,4,12);txt((M.lastGoal.team===0?T('r_goal')+' ':'')+M.lastGoal.who+'  '+Math.floor(M.clock)+"'",x+12,156,'#fff',0);}
 fxDrawScreen();
 if(M.tip&&!M.menu){const tt=T(M.tip.k),w=txtW(tt)+14;panel((SW-w)/2,SH-36,w,14);txtC(tt,SH-33,'#8fd0ff',0);}
 if(M.menu){const m=M.menu,h=16+m.items.length*11,w=Math.max(130,...m.items.map(i=>txtW(i.l)+28),txtW(m.title)+16);const sl=Math.min(1,m.t*8),xx=SW-w-4+(1-sl)*(w+8);panel(xx,SH-h-4,w,h);txt(m.title,xx+8,SH-h+1,'#8fd0ff',0);
  m.items.forEach((it,i)=>{const y=SH-h+12+i*11;txt(it.l,xx+18,y,it.dis?'#5a6a9a':(i===m.sel?'#ffe36e':'#fff'),0);if(i===m.sel)txt('>',xx+9+Math.sin(TIME*10),y,'#ffe36e',0);});}
 else if(M.phase==='run'&&!M.tip){txt(M.ball.own===0?T('m_hint'):T('m_hint_def'),4,SH-9,'#fff');}
 if(M.phase==='qte'){txtC(T('qte_hint'),SH-20,'#ffe36e');}
 if(M.phase==='end'&&M.res){R('rgba(8,12,40,.6)',0,0,SW,SH);fxDrawScreen();panel(20,26,216,172);const r=M.res;txtC(T(r.res==='w'?'res_win':r.res==='d'?'res_draw':'res_loss'),34,r.res==='w'?'#ffe36e':'#fff');
  txtC(T('team_name')+'  '+M.score[0]+' - '+M.score[1],48,'#fff',0);txtC(T(M.opp.k),58,'#c8d4ff',0);
  const tot=M.st.own[0]+M.st.own[1]||1,row=(lab,a,b,y)=>{txt(String(a),28,y,'#fff',0);txtC(lab,y,'#8fd0ff',0);txt(String(b),229-txtW(String(b)),y,'#fff',0);};
  row(T('ms_poss'),Math.round(M.st.own[0]/tot*100)+'%',Math.round(M.st.own[1]/tot*100)+'%',74);row(T('ms_shots'),M.st.sh[0]+' ('+M.st.ot[0]+')',M.st.sh[1]+' ('+M.st.ot[1]+')',86);row(T('ms_pass'),M.st.pc[0]+'/'+M.st.pa[0],M.st.pc[1]+'/'+M.st.pa[1],98);row(T('ms_tackles'),M.st.tk,'-',110);
  txtC('+'+r.xp+' XP   +'+r.kr+' '+T('hud_dkk'),126,'#62e07a',0);
  if(M.scorers.length)txtC(T('res_scorers')+': '+[...new Set(M.scorers)].join(', ').slice(0,32),140,'#c8d4ff',0);
  if(r.up)txtC(T('res_levelup')+' '+T('hud_lvl')+' '+S.lv,156,'#62e07a');if(r.chem)txtC(r.chem,168,'#ff9ad0',0);txtC(T('m_cont_a'),184,'#fff',0);}
}
/* --- kadro ekrani (START) --- */
function teamDraw(){R('rgba(8,12,40,.7)',0,0,SW,SH);panel(6,6,244,212);txt(T('team_title'),14,12,'#ffe36e');txt(T('hud_lvl')+' '+S.lv+'  XP '+(S.xp||0)+'/'+xpNeed()+'  '+T('hygge_label')+' '+hygge(),14,24,'#8fd0ff',0);
 const cols=['fart','skud','afl','drib','udh'];cols.forEach((k,i)=>txt(T('st_'+k),104+i*28,38,'#8fd0ff',0));
 const ids=['hero'].concat(S.duo?['alpis','bayram']:[],S.rec).slice(0,7);ids.forEach((id,r)=>{const y=50+r*14,s=stats(id);R('#0b1030',12,y-3,16,14);g.save();g.beginPath();g.rect(12,y-3,16,14);g.clip();person(12,y+1,0,0,PALS[id==='hero'?'hero':id==='mads'?'keeper':id]);g.restore();
  txt(T('npc_'+id),32,y,'#fff',0);cols.forEach((k,i)=>txt(String(s[k]),108+i*28,y,'#fff',0));if(id==='mads')txt('K'+s.kpr,232,y,'#62e07a',0);});
 const gy=143;txt(T('gear_title'),14,gy,'#ffe36e');const gl=S.gear.length?S.gear.map(g=>T(ITEMS.find(i=>i.id===g).k)).join(', '):'-';wrap(gl,228).slice(0,2).forEach((l,i)=>txt(l,14,gy+11+i*10,'#fff',0));
 txt(T('it_saft')+': '+(S.saft||0)+'   '+T('wins_label')+': '+S.won.length+'/5   '+T('tix_label')+': '+((S.tix||[]).length)+'/12',14,gy+34,'#c8d4ff',0);
 const ch=Object.keys(S.chem||{}).filter(k=>chemLv(k)>0);txt(T('chem_title')+': '+(ch.length?ch.map(k=>k.split('+').map(i=>T('npc_'+i)).join('+')+' '+'♥'.repeat(chemLv(k))).join('  '):'-').slice(0,40),14,gy+45,'#ff9ad0',0);
 const dn=dayNote();txt(T(WD[weekday()])+' '+todStr()+(dn?'  '+T(dn):''),14,gy+56,'#8fd0ff',0);
 txtC(T('pause_hint'),207,'#8fa4e8',0);}
/* --- magaza --- */
let SHOP=null;function openShop(){SHOP={sel:0};state='shop';eat();}
function shopUpd(){const n=ITEMS.length+1;if(P('u')){SHOP.sel=(SHOP.sel+n-1)%n;SFX.sel();}if(P('d')){SHOP.sel=(SHOP.sel+1)%n;SFX.sel();}if(P('b')||(P('a')&&SHOP.sel===ITEMS.length)){state='world';SFX.sel();eat();return;}
 if(P('a')){const it=ITEMS[SHOP.sel];if(!it.cons&&S.gear.includes(it.id)){SFX.no();SHOP.m='shop_owned';}else if(S.kr<it.p){SFX.no();SHOP.m='no_money';}else{S.kr-=it.p;if(it.cons)S.saft=(S.saft||0)+1;else S.gear.push(it.id);SFX.coin();SHOP.m='shop_bought';SAVE();}}
 if(P('lang'))setLang(nextLang());}
function shopDraw(){worldDraw();R('rgba(8,12,40,.55)',0,0,SW,SH);panel(14,20,228,186);txt(T('shop_title'),22,27,'#ffe36e');txt(S.kr+' '+T('hud_dkk'),SW-22-txtW(S.kr+' '+T('hud_dkk')),27,'#fff',0);
 ITEMS.forEach((it,i)=>{const y=44+i*24,sel=i===SHOP.sel,own=!it.cons&&S.gear.includes(it.id);if(sel)R('rgba(255,227,110,.15)',18,y-3,220,22);txt(T(it.k),30,y,own?'#62e07a':(sel?'#ffe36e':'#fff'),0);txt(own?T('shop_own'):it.p+' '+T('hud_dkk'),SW-24-txtW(own?T('shop_own'):it.p+' '+T('hud_dkk')),y,'#fff',0);txt(T(it.k+'_d'),30,y+10,'#8fd0ff',0);if(sel)txt('>',22,y,'#ffe36e',0);});
 const yb=44+ITEMS.length*24;txt(T('menu_exit'),30,yb,SHOP.sel===ITEMS.length?'#ffe36e':'#fff',0);if(SHOP.sel===ITEMS.length)txt('>',22,yb,'#ffe36e',0);
 if(SHOP.m)txtC(T(SHOP.m),192,'#ffe36e');}
