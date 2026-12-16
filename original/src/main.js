/* ===== durumlar: baslik, dunya, duraklat, tren, hat haritasi ===== */
let state='title',tRow=0,TR=null;
function solidAt(px,py){const tx=px>>4,ty=py>>4;if(tx<0||ty<0||tx>=MW||ty>=MH)return true;return SOLID.includes(MAP[ty][tx]);}
function blocked(x,y){const pts=[[x+3,y+10],[x+12,y+10],[x+3,y+15],[x+12,y+15]];if(pts.some(p=>solidAt(p[0],p[1])))return true;
 for(const n of NPCS){if(n.bike||n.gone||n.hid)continue;if(Math.abs(n.x-x)<11&&Math.abs(n.y-y)<8)return true;}return false;}
const DIRV=[[0,1],[-1,0],[1,0],[0,-1]];
function facing(ext){const [dx,dy]=DIRV[S.dir];const e=ext||0;return {x:S.x+8+dx*(13+e),y:S.y+12+dy*(dy<0?16+e:11+e)};}
function npcAt(f){return NPCS.find(n=>!n.bike&&!n.gone&&!n.hid&&Math.abs(n.x+8-f.x)<10&&Math.abs(n.y+10-f.y)<16);}
function tileAt(f){return MAP[f.y>>4]&&MAP[f.y>>4][f.x>>4];}
function interact(){let f=facing(),n=npcAt(f);
 if(!n&&tileAt(f)==='n'){f=facing(18);n=npcAt(f);}
 if(n){n.dir=[3,2,1,0][S.dir];talk(n);return;}
 const c=tileAt(f),dm=DOORS[MAPID]&&DOORS[MAPID][c];
 if(dm){SFX.ok();if(dm==='cinema')MAPDEF.cinema.out=[MAPID,(f.x>>4),(f.y>>4)+1];fade(()=>{const sp=MAPDEF[dm].spawn;setMap(dm,sp[0],sp[1],3);});return;}
 if(c==='1'){startBowl();return;}if(c==='3'){say('npc_nfguard',['d_nf_gate'],()=>startAct());return;}if(c==='8'){say(null,['d_midtpunkt'],()=>openShop());return;}
 if(c==='s'||c==='S'){if(S.q<3){say(null,['d_stog_locked']);}else openTrain();return;}
 const k={'4':'d_elephantgate','5':'d_holtekollen','6':'d_holtekirke','7':'d_raadhus',y:MAPID==='holte'?'d_midtpunkt_glass':'d_spinderiet',D:MAPID==='valby'?'d_spinderiet':null,r:'d_rail',M:'d_pavilion',m:'d_elephant',z:'d_elephant',L:'d_cascade','!':'d_gate_frb','Ø':'d_cistern',q:null,F:'d_flag','#':'d_cage',X:'d_rune',U:'d_gate',w:'d_fountain',N:'d_goal',Y:'d_palace',A:MAPID==='holte'?'d_midtpunkt_glass':MAPID==='valby'?'d_kulturhus':'d_block',V:'d_villa_w',I:MAPID==='valby'?'d_kino':MAPID==='holte'?'d_reprise':'d_factory',C:MAPID==='valby'?'d_carlsberg':null,W:MAPID==='holte'?'d_vejlesoe':null,j:MAPID==='holte'?'d_havn':null,T:'d_stadium'}[c];
 if(k)say(null,[k]);}
function talk(n){const nm=n.name;
 if(n.id==='coach'){
  if(S.q===0)say(nm,['d_coach_1','d_coach_2','d_coach_3'],()=>{S.q=1;SFX.ok();SAVE();});
  else if(S.q===1)say(nm,['d_coach_wait']);
  else if(S.q===2)say(nm,['d_coach_done','d_coach_rec1','d_coach_rec2'],()=>{S.q=3;S.lv=2;SFX.quest();toast('q_done','#ffe36e');SAVE();});
  else if(S.q===3)say(nm,['d_coach_rec_wait']);
  else if(S.q===4)say(nm,['d_coach_team1','d_coach_team2'],()=>{S.q=5;S.lv=Math.max(S.lv,3);S.kr+=50;SFX.quest();toast('q_team_done','#ffe36e');SAVE();});
  else if(S.q===5)say(nm,['d_coach_m1','d_coach_m2','d_coach_m3'],()=>{S.q=6;SFX.ok();SAVE();});
  else if(S.q===6)say(nm,['d_coach_m3']);
  else if(S.q===7)say(nm,['d_coach_tour']);
  else if(S.q===8)say(nm,['d_coach_final']);
  else say(nm,['d_coach_champ']);}
 else if(n.id==='kid'){if(S.q>=6)say(nm,[S.won.includes('panna')?'d_kid_again':'d_kid_m1'],()=>startMatch('panna'));else say(nm,['d_kid']);}
 else if(n.match){const ok=n.match==='vestegnen'?S.q>=8:S.q>=7;if(!ok){say(nm,['d_'+n.id+'_early']);return;}say(nm,[S.won.includes(n.match)?'d_cap_again':'d_'+n.id+'_m'],()=>startMatch(n.match));}
 else if(n.id==='clerk'){say(nm,['d_clerk_shop'],()=>openShop());}
 else if(n.mg){mgTalk(n);}
 else if(n.id==='krag'){say(nm,[S.won.includes('lyngby')?'d_krag2':'d_krag']);}
 else if(n.id==='baker'){
  if(S.q===1)say(nm,['d_baker_1'],()=>{if(S.kr<15){SFX.no();toast('no_money','#ff8080');return;}S.kr-=15;S.en=S.enMax;S.snegl++;S.q=2;SFX.coin();toast('got_snegl','#ffe36e');SAVE();});
  else if(weekday()===6&&S.q>=2&&S.en<S.enMax)say(nm,['d_baker_sunday'],()=>{S.en=S.enMax;SFX.coin();toast('energy_full','#62e07a');SAVE();});
  else if(S.en<S.enMax&&S.q>=2)say(nm,['d_baker_more'],()=>{if(S.kr<15){SFX.no();toast('no_money','#ff8080');return;}S.kr-=15;S.en=S.enMax;SFX.coin();toast('energy_full','#62e07a');SAVE();});
  else say(nm,[S.q>=2?'d_baker_after':'d_baker_1']);}
 else if(n.rec){
  if(S.q<3)say(nm,['d_'+n.id+'_early']);
  else say(nm,['d_'+n.id+'_1','d_'+n.id+'_2'],()=>{S.rec.push(n.id);n.gone=1;SFX.quest();toast('rec_joined','#ffe36e');if(S.rec.length>=4)S.q=4;SAVE();});}
 else say(nm,['d_'+n.id]);}
/* --- gecis karartmasi --- */
let FADE=null;function fade(cb){FADE={t:0,cb,done:0};}
const GULLS=[0,1,2].map(i=>({x:i*140,y:150+i*12,v:22+i*6,p:i}));
function worldUpd(dt){
 for(const n of NPCS)n.hid=!npcVisible(n);storyCheck();
 if(FADE){FADE.t+=dt;if(FADE.t>.25&&!FADE.done){FADE.done=1;FADE.cb();}if(FADE.t>.5)FADE=null;return;}
 if(DLG){dlgUpd(dt);return;}
 if(P('st')){SFX.sel();state='pause';eat();return;}
 if(P('se')){SFX.sel();state='linemap';eat();return;}
 if(P('a')){interact();eat();return;}
 let dx=(Hd('r')?1:0)-(Hd('l')?1:0),dy=(Hd('d')?1:0)-(Hd('u')?1:0);
 const sp=(Hd('b')?105:62)*dt;pl.moving=!!(dx||dy);
 if(dx)S.dir=dx<0?1:2;else if(dy)S.dir=dy<0?3:0;
 if(dx&&dy){dx*=.707;dy*=.707;}
 if(dx&&!blocked(S.x+dx*sp,S.y))S.x+=dx*sp;
 if(dy&&!blocked(S.x,S.y+dy*sp))S.y+=dy*sp;
 if(pl.moving){pl.ft+=dt*(Hd('b')?14:9);pl.fr=(pl.ft|0)%4;}else pl.fr=-1;
 // ic mekandan cikis
 if(MAPDEF[MAPID].in&&MAP[(S.y+13)>>4]&&MAP[(S.y+13)>>4][(S.x+8)>>4]==='x'){const o=MAPDEF[MAPID].out;SFX.sel();fade(()=>setMap(o[0],o[1],o[2],0));}
 for(const n of NPCS)if(n.bike){n.x+=n.vx*dt;if(n.x>MW*16+40)n.x=-40;if(n.x<-40)n.x=MW*16+40;if(Math.abs(n.x-S.x)<14&&Math.abs(n.y-S.y)<10){if(!blocked(S.x,n.y+(S.y>n.y?12:-14)))S.y=n.y+(S.y>n.y?12:-14);if(!n.rang){SFX.bell();n.rang=1;}}else if(Math.abs(n.x-S.x)>60)n.rang=0;}
 for(const gl of GULLS){gl.x+=gl.v*dt;if(gl.x>MW*16+30)gl.x=-30;}
 todUpd(dt);npcRoutine(dt);ticketUpd();
 camUpd();
 if(P('lang')){setLang(nextLang());toast('lang_changed');}
 if(ZONE)ZONE.t-=dt;if(TOAST){TOAST.t-=dt;if(TOAST.t<=0)TOAST=null;}
}
function camUpd(){cam.x=MW*16<=SW?(MW*16-SW)/2:Math.max(0,Math.min(MW*16-SW,S.x+8-SW/2));cam.y=MH*16<=SH?(MH*16-SH)/2:Math.max(0,Math.min(MH*16-SH,S.y+8-SH/2));}
function worldDraw(){const cx=Math.round(cam.x),cy=Math.round(cam.y),x0=Math.floor(cx/16),y0=Math.floor(cy/16);
 R(MAPDEF[MAPID].in?'#1a1014':'#000',0,0,SW,SH);
 for(let y=Math.max(0,y0);y<=y0+14&&y<MH;y++)for(let x=Math.max(0,x0);x<=x0+16&&x<MW;x++){const c=MAP[y][x];tile(c,x,y,x*16-cx,y*16-cy);edgeDeco(c,x,y,x*16-cx,y*16-cy,hsh(x,y));}
 mapOverlay(cx,cy);ticketDraw(cx,cy);
 const spr=[];
 for(const n of NPCS){if(n.gone||n.hid)continue;spr.push({y:n.y,f:()=>{if(n.bike){const px=n.x-cx,py=n.y-cy;g.strokeStyle='#222';g.lineWidth=2;g.beginPath();g.arc(px+2,py+13,4,0,7);g.arc(px+16,py+13,4,0,7);g.stroke();R('#c8102e',px+3,py+8,13,2);person(px+2,py-2,n.vx<0?1:2,(TIME*8|0)%4,n.pal);}else person(n.x-cx,n.y-cy,n.dir,n.tx!=null?((n.walk|0)%4):-1,n.pal,n.cheer>0?'cheer':null);}});}
 spr.push({y:S.y,f:()=>person(S.x-cx,S.y-cy,S.dir,pl.fr,PALS.hero)});
 for(let y=Math.max(0,y0);y<=y0+16&&y<MH;y++)for(let x=Math.max(0,x0);x<=x0+16&&x<MW;x++){const c=MAP[y][x];if('tFPQCXMm!'.includes(c))spr.push({y:y*16+(c==='X'?2:0),f:()=>{if(c==='X')tile2('X',x,y,x*16-cx,y*16-cy,0);else if(c==='!')tile2('!',x,y,x*16-cx,y*16-cy,0);else tileTop(c,x,y,x*16-cx,y*16-cy);}});}
 spr.sort((a,b)=>a.y-b.y).forEach(s=>s.f());
 if(MAPDEF[MAPID].gulls)for(const gl of GULLS){const px=gl.x-cx,py=gl.y-cy+Math.sin(TIME*2+gl.p)*4,w=(TIME*8+gl.p|0)%2;R('rgba(0,0,0,.18)',px+2,py+30,6,2);R('#f4f4f4',px+3,py,4,2);R('#f4f4f4',px,py-(w?2:0),3,1);R('#f4f4f4',px+7,py-(w?2:0),3,1);R('#f0a030',px+7,py+1,1,1);}
 atmosDraw(!!MAPDEF[MAPID].in);
 // gorev isareti
 const qt=questTarget();if(qt&&qt.npc&&!DLG){const n=qt.npc,bob=Math.sin(TIME*5)*2;R('#ffe36e',n.x-cx+6,n.y-cy-16+bob,4,6);R('#ffe36e',n.x-cx+6,n.y-cy-8+bob,4,2);}
 for(const n of NPCS)if(n.rec&&!n.gone&&!n.hid&&S.q>=3&&!(qt&&qt.npc===n)){R('#8fd0ff',n.x-cx+6,n.y-cy-14+Math.sin(TIME*5)*2,4,4);}
 hud();
 if(DLG)dlgDraw();
 if(ZONE&&ZONE.t>0){const a=Math.min(1,ZONE.t,(2.6-ZONE.t)*3),zt=T(ZONE.k),w=Math.max(100,txtW(zt)+20);g.globalAlpha=Math.max(0,a);panel((SW-w)/2,92,w,22);txtC(zt,99,'#ffe36e');g.globalAlpha=1;}
 if(TOAST){const w=Math.max(136,txtW(T(TOAST.k))+16);panel((SW-w)/2,128,w,16);txtC(T(TOAST.k),132,TOAST.c||'#fff');}
 if(FADE){g.globalAlpha=Math.min(1,1-Math.abs(FADE.t-.25)*4);R('#000',0,0,SW,SH);g.globalAlpha=1;}
}
function hud(){
 panel(3,3,118,34);R('#0b1030',7,7,20,20);R('#5a8fd0',8,8,18,18);
 g.save();g.beginPath();g.rect(8,8,18,18);g.clip();person(9,13,0,0,PALS.hero);g.restore();
 txt(T('hud_lvl')+' '+S.lv,31,8,'#ffe36e');R('#e8b33a',31,27,5,5);R('#ffe36e',32,28,2,2);txt(String(S.kr),38,26,'#fff');
 if(S.rec.length){txt('+'+S.rec.length,74,8,'#8fd0ff',0);}
 if(!MAPDEF[MAPID].in){txt(T(WD[weekday()]),66,26,'#c8d4ff',0);txt(todStr(),88,26,'#8fd0ff',0);const wx=S.wx||0,ix=106;if(wx===1){R('#8fa4e8',ix,9,1,4);R('#8fa4e8',ix+3,8,1,4);R('#8fa4e8',ix+6,9,1,4);}else if(wx===3){R('#fff',ix+1,9,2,2);R('#fff',ix+5,11,2,2);}else if(wx===2){R('#c8d4ff',ix,10,9,1);R('#c8d4ff',ix+1,12,8,1);}else if(isNight()){R('#ffe9a0',ix+2,8,4,4);R('#13226a',ix+4,8,2,3);}else{R('#ffe36e',ix+2,9,4,4);}}
 for(let i=0;i<S.enMax;i++){R('#0b1030',31+i*7,17,6,6);R(i<S.en?(S.en<=3?'#ff6060':'#62e07a'):'#2a3a6a',32+i*7,18,4,4);}
 const q=QUESTS[S.q];
 if(q){const stx=T(q.s).replace('%n',S.q===7?TOUR.filter(k=>S.won.includes(k)).length:S.rec.length);const lines=wrap(stx,110).slice(0,3);const h=26+lines.length*9;panel(SW-129,3,126,h);txt(T('hud_quest'),SW-122,8,'#8fd0ff',0);txt(T(q.t),SW-122,17,'#ffe36e');lines.forEach((l,i)=>txt(l,SW-122,27+i*9,'#fff',0));
  const tg=questTarget();if(tg){const a=Math.atan2(tg.y-S.y,tg.x-S.x),ax=SW-14,ay=10;R('#0b1030',ax-5,ay-4,11,10);g.fillStyle='#ffe36e';g.beginPath();g.moveTo(ax+Math.cos(a)*4,ay+1+Math.sin(a)*4);g.lineTo(ax+Math.cos(a+2.4)*4,ay+1+Math.sin(a+2.4)*4);g.lineTo(ax+Math.cos(a-2.4)*4,ay+1+Math.sin(a-2.4)*4);g.fill();}}
 const lx=4,ly=SH-15;panel(lx,ly,62,12);['da','en','tr'].forEach((l,i)=>{txt(l.toUpperCase(),lx+6+i*19,ly+3,LANG===l?'#ffe36e':'#6a7ab8',0);if(i)txt('|',lx+i*19,ly+3,'#8fa4e8',0);});
 if(!MAPDEF[MAPID].in){const sl=T('hud_select');panel(SW-txtW(sl)-14,ly,txtW(sl)+10,12);txt(sl,SW-txtW(sl)-9,ly+3,'#c8d4ff',0);}
}
function pauseUpd(){if(P('se')){openOpts('pause');return;}if(P('st')||P('b')){SFX.sel();state='world';eat();}if(P('lang')||P('a')){setLang(nextLang());SFX.sel();eat();}}
function pauseDraw(){worldDraw();teamDraw();}
/* --- tren: istasyon menusu, yolculuk sahnesi --- */
const STXY={nyhavn:[150,120],frederiksberg:[112,128],valby:[84,146],vestegnen:[48,168],lyngby:[136,76],holte:[128,40]};
function drawLine(sel,cur){R('#d9e6c8',0,0,SW,SH);for(let i=0;i<60;i++)R('#c9dbb5',hsh(i,7)%SW,hsh(i,9)%SH,8,4);
 R('#9cc7e8',176,0,80,SH);R('#9cc7e8',150,150,106,74);R('#9cc7e8',118,34,22,14);
 g.lineWidth=4;g.strokeStyle='#c8102e';g.beginPath();g.moveTo(...STXY.holte);g.lineTo(...STXY.lyngby);g.lineTo(...STXY.nyhavn);g.lineTo(...STXY.frederiksberg);g.lineTo(...STXY.valby);g.lineTo(...STXY.vestegnen);g.stroke();
 for(const id of LINE){const [x,y]=STXY[id],on=id===sel;R('#fff',x-5,y-5,10,10);R(on?'#ffe36e':'#c8102e',x-3,y-3,6,6);const nm=T('st_'+id);const lx=x+8+(x>200?-txtW(nm)-18:0);panel(lx-3,y-6,txtW(nm)+8,13);txt(nm,lx+1,y-3,on?'#ffe36e':(S.seen.includes(id)?'#fff':'#8fa4e8'),0);}
 if(cur){const [x,y]=STXY[cur];person(x-26,y-18+Math.sin(TIME*6)*1,0,0,PALS.hero);}}
function openTrain(){TR={sel:Math.max(0,LINE.indexOf(MAPID)),t:0,mode:'menu'};state='train';SFX.bell();eat();}
function trainUpd(dt){TR.t+=dt;
 if(TR.mode==='menu'){if(P('u')||P('l')){TR.sel=(TR.sel+LINE.length-1)%LINE.length;SFX.sel();}if(P('d')||P('r')){TR.sel=(TR.sel+1)%LINE.length;SFX.sel();}
  if(P('b')){state='world';SFX.sel();eat();return;}
  if(P('a')){const to=LINE[TR.sel];if(to===MAPID){state='world';eat();return;}TR.mode='ride';TR.to=to;TR.from=MAPID;TR.t=0;SFX.ok();eat();}}
 else{if(TR.t>3.2||(TR.t>.6&&P('a'))){const st=MAPDEF[TR.to].st;setMap(TR.to,st[0],st[1],0);camUpd();state='world';S.en=Math.max(1,S.en);SAVE();eat();}}
 if(P('lang'))setLang(nextLang());}
function trainDraw(){
 if(TR.mode==='menu'){drawLine(LINE[TR.sel],MAPID);panel(6,4,Math.max(150,txtW(T('train_hint'))+16),26);txt(T('train_title'),12,9,'#ffe36e');txt(T('train_hint'),12,19,'#c8d4ff',0);
  const to=LINE[TR.sel];const d=T('st_desc_'+to);const ln=wrap(d,232);panel(6,SH-14-ln.length*10,244,10+ln.length*10);ln.forEach((l,i)=>txt(l,12,SH-9-ln.length*10+i*10,'#fff',0));return;}
 // yolculuk: yandan gorunum
 const t=TR.t,gr=g.createLinearGradient(0,0,0,140);gr.addColorStop(0,'#6fa8e8');gr.addColorStop(1,'#d7ecff');g.fillStyle=gr;g.fillRect(0,0,SW,140);
 for(let i=0;i<4;i++){const x=(SW+40-((t*14+i*90)%(SW+80)));R('#fff',x,20+i*9,26,5);R('#fff',x+5,16+i*9,14,4);}
 for(let i=0;i<14;i++){const x=((i*34-t*18)%(SW+68)+SW+68)%(SW+68)-34,h=24+(hsh(i,4)%30);R('#8fa8c8',x,140-h-12,30,h+12);if(i%4===1){R('#8fa8c8',x+12,140-h-30,6,20);R('#8fa8c8',x+14,140-h-40,2,12);}}
 for(let i=0;i<12;i++){const x=((i*40-t*60)%(SW+80)+SW+80)%(SW+80)-40,h=20+(hsh(i,2)%28);R(['#c8463a','#f0b43a','#3f7cc0','#efdcb4','#a7a9ad'][i%5],x,140-h,30,h);R('#7e2f26',x-2,140-h-4,34,4);for(let w=0;w<3;w++)R('#1e3a66',x+4+w*9,140-h+6,5,6);}
 R('#4f9a3c',0,140,SW,84);for(let i=0;i<14;i++){const x=((i*30-t*140)%(SW+60)+SW+60)%(SW+60)-30;R('#2f6e2a',x,128,14,14);R('#3d8a33',x+2,124,10,8);}
 R('#6b6b6b',0,170,SW,4);for(let i=0;i<20;i++){const x=((i*16-t*300)%SW+SW)%SW;R('#5a3a1e',x,174,8,3);}R('#8a8a8a',0,168,SW,2);
 const tx=Math.min(30,-200+t*400)+Math.sin(t*20)*0.5;for(let c=0;c<2;c++){const x=tx+c*104;R('#b01a26',x,136,100,32);R('#d8232f',x,136,100,6);R('#6a0c14',x,164,100,4);for(let w=0;w<5;w++){R('#1b2a44',x+8+w*18,144,12,10);R('#7fa8c6',x+9+w*18,145,5,4);}R('#f4f4f4',x+2,158,96,2);R('#222',x+10,166,10,6);R('#222',x+80,166,10,6);}
 R('#f0c838',tx+205,144,3,3);
 panel(28,190,200,26);txtC(T('train_next'),196,'#c8d4ff',0);txtC(T('st_'+TR.to),206,'#ffe36e');}
function lineUpd(){if(P('se')||P('b')||P('st')||P('a')){state='world';SFX.sel();eat();}if(P('lang'))setLang(nextLang());}
function lineDraw(){drawLine(MAPDEF[MAPID].in?MAPDEF[MAPID].out[0]:MAPID,MAPDEF[MAPID].in?MAPDEF[MAPID].out[0]:MAPID);panel(6,4,170,26);txt(T('linemap_title'),12,9,'#ffe36e');txt(T('linemap_hint'),12,19,'#c8d4ff',0);
 const n=S.rec.length;panel(6,SH-30,244,26);txt(T('team_label')+': '+(S.duo?T('npc_alpis')+', '+T('npc_bayram')+(n?', ':''):'')+(n?S.rec.map(r=>T('npc_'+r)).join(', '):(S.duo?'':'-')),12,SH-25,'#fff',0);txt(T('found_label')+' '+S.seen.length+'/6',12,SH-15,'#8fd0ff',0);}
/* --- baslik ekrani --- */
function big(s,x,y,sc,c,o){s=up(s);for(const [dx,dy,col] of [[-1,0,o],[1,0,o],[0,-1,o],[0,1,o],[2,2,'#10142a'],[0,0,c]]){g.fillStyle=col;let xx=x;for(const ch of s){const gl=FONT[ch];if(gl)for(let r=0;r<gl.length;r++)for(let k=0;k<5;k++)if(gl[r]&(16>>k))g.fillRect(xx+k*sc+dx*sc/2,y+(r-(gl.length-7))*sc+dy*sc/2,sc,sc);xx+=6*sc;}}}
function titleItems(){const it=[['menu_new',()=>{S=S0();start();}]];if(LS.get('hh_save',null))it.unshift(['menu_continue',()=>{S=Object.assign(S0(),LS.get('hh_save',{}));start();}]);
 it.push(['menu_lang',()=>setLang(nextLang())]);it.push(['menu_opts',()=>openOpts('title')]);it.push(['menu_full',fullscreen]);return it;}
function start(){for(const k in NPCM)for(const n of NPCM[k])n.gone=0;const sx=S.x,sy=S.y;setMap(S.map||'nyhavn',0,0);S.x=sx;S.y=sy;camUpd();state='world';eat();}
function titleUpd(){const it=titleItems();if(P('u')){tRow=(tRow+it.length-1)%it.length;SFX.sel();}if(P('d')){tRow=(tRow+1)%it.length;SFX.sel();}
 if(P('a')||P('st')){SFX.ok();it[tRow][1]();}if(P('lang'))setLang(nextLang());if((P('l')||P('r'))&&it[tRow][0]==='menu_lang'){setLang(nextLang());SFX.sel();}}
function titleDraw(){const gr=g.createLinearGradient(0,0,0,140);gr.addColorStop(0,'#3b6fd1');gr.addColorStop(1,'#f3b27a');R(gr,0,0,SW,140);g.fillStyle=gr;g.fillRect(0,0,SW,140);
 for(let i=0;i<3;i++){const x=((TIME*6+i*110)%320)-40;R('#fff8ee',x,24+i*14,30,5);R('#fff8ee',x+6,20+i*14,18,4);}
 // silüet: kuleler ve nyhavn cati
 g.fillStyle='#2a2550';for(let x=0;x<SW;x+=14){const h=14+(hsh(x,3)%14);g.fillRect(x,140-h,14,h);}
 g.fillRect(40,86,6,40);g.beginPath();g.moveTo(43,64);g.lineTo(38,88);g.lineTo(48,88);g.fill();g.fillRect(180,92,10,40);g.beginPath();g.moveTo(185,70);g.lineTo(178,94);g.lineTo(192,94);g.fill();g.fillRect(118,104,22,30);g.beginPath();g.arc(129,104,11,Math.PI,0);g.fill();
 for(let x=0;x<SW;x+=16)tile('H',x>>4,3,x,124);R('#24547f',0,140,SW,84);for(let i=0;i<14;i++)R('#3a76a6',(hsh(i,1)%SW+TIME*10*(i%3+1))%SW,146+i*5,10,1);
 big('HYGGE',(SW-5*24)/2+2,30,4,'#c8102e','#fff');big('HATTRICK',(SW-8*18)/2+2,64,3,'#ffe36e','#7a3a10');
 panel(20,96,216,15);txtC(T('title_sub'),100,'#fff');for(const fx of [-4,222]){R('#d8dde2',fx+8,98,2,40);R('#c8102e',fx+10,98,14,10);R('#fff',fx+14,98,2,10);R('#fff',fx+10,102,14,2);}
 const it=titleItems();panel(68,180-it.length*5,120,8+it.length*11);it.forEach((m,i)=>{const yy=184-it.length*5+i*11,sel=i===tRow;let s=T(m[0]);txtC(s,yy,sel?'#ffe36e':'#fff');if(sel){txt('>',74,yy,'#ffe36e');}});
 txtC(T('credit'),SH-10,'#c8d4ff');}
const UPD={title:titleUpd,world:worldUpd,pause:pauseUpd,train:trainUpd,linemap:lineUpd,match:matchUpd,shop:shopUpd,mini:miniUpd,opts:optsUpd},DRW={title:titleDraw,world:worldDraw,pause:pauseDraw,train:trainDraw,linemap:lineDraw,match:matchDraw,shop:shopDraw,mini:miniDraw,opts:optsDraw};
let last=0;
function frame(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;TIME+=dt;padPoll();if(P('fs'))fullscreen();if(P('snd')){SND=SND?0:1;LS.set('hh_snd',SND);}
 UPD[state](dt);eat();transCheck();g.setTransform(1,0,0,1,0,0);DRW[state]();transDraw(dt);padMsgDraw(dt);requestAnimationFrame(frame);}
