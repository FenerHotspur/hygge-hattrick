/* ===== PARTI 7b: kanalrundfart, speaker, dagens udfordring, klistermærkealbum, fotomode, årstider, sidemissioner, Reprise-film, eksport ===== */
/* ========== KANALRUNDFART (Nyhavn -> Operaen -> Havfruen -> Amalienborg -> Christianshavn -> Diamanten -> Christiansborg -> Børsen) ========== */
const CANAL=[{x:0,k:'cn_nyhavn',d:'nyhavn'},{x:340,k:'cn_skuespil',d:'skuespil'},{x:640,k:'cn_opera',d:'opera'},{x:980,k:'cn_havfrue',d:'havfrue'},{x:1300,k:'cn_amalienborg',d:'amalienborg'},{x:1640,k:'cn_christianshavn',d:'chavn'},{x:1960,k:'cn_frelser',d:'frelser'},{x:2280,k:'cn_diamant',d:'diamant'},{x:2620,k:'cn_borg',d:'borg'},{x:2960,k:'cn_borsen',d:'borsen'},{x:3300,k:'cn_end',d:'nyhavn'}];
const BRIDGES=[520,1180,1820,2460,3120];
let CN=null;
function startCanal(){CN={x:0,t:0,duck:0,hits:0,ok:0,said:-1,sub:null,subT:0,splash:0,done:0};state='canal';eat();}
function canalUpd(dt){const c=CN;c.t+=dt;if(c.done){c.done+=dt;if(c.done>1.2&&(P('a')||P('st'))){state='world';eat();}return;}
 c.x+=dt*62;c.duck=Hd('d')?Math.min(1,c.duck+dt*6):Math.max(0,c.duck-dt*4);if(c.splash>0)c.splash-=dt;
 const i=CANAL.findIndex((s,j)=>c.x>=s.x-60&&(!CANAL[j+1]||c.x<CANAL[j+1].x-60));if(i!==c.said&&i>=0){c.said=i;c.sub=CANAL[i].k;c.subT=0;SFX.txt();}c.subT+=dt;
 for(const b of BRIDGES){const dx=b-c.x;if(Math.abs(dx)<4&&!c['b'+b]){c['b'+b]=1;if(c.duck>.6){c.ok++;SFX.ok();popText(T('cn_duck_ok'),'#62e07a',1.2);}else{c.hits++;SFX.no();shake(3,.3);c.splash=.5;popText(T('cn_bonk'),'#ff8080',1.4);}}}
 if(P('st')&&c.x>200){c.x=3300;}
 if(c.x>=3360){c.done=.01;const kr=c.ok*8;S.kr+=kr;c.kr=kr;addXP(20+c.ok*4);if(c.hits===0){S.en=S.enMax;}dcAdd('canal',1);stickerAdd('canal');SFX.quest();if(c.hits===0)confetti();SAVE();}
 fxUpd(dt);}
function canalDraw(){const c=CN;const cx=c.x-60;g.setTransform(1,0,0,1,0,0);const ni=isNight();
 const sky=g.createLinearGradient(0,0,0,120);sky.addColorStop(0,ni?'#0b1030':'#6aa8e8');sky.addColorStop(1,ni?'#2a2a5a':'#cfe6f6');g.fillStyle=sky;g.fillRect(0,0,SW,130);
 // fjerne bygninger
 for(let i=0;i<40;i++){const bx=(i*90-cx*.4)%(SW+90);const xx=bx<-90?bx+SW+180:bx;R(ni?'#1a2048':'#9aaec4',xx,70+hsh(i,3)%20,60,60);}
 for(const s of CANAL){const sx=s.x-cx+80;if(sx<-200||sx>SW+200)continue;landmark(s.d,sx,ni);}
 // vand
 R(ni?'#14305a':'#2a6ea8',0,130,SW,94);for(let i=0;i<30;i++){const wx=((i*37-c.x*1.3)%SW+SW)%SW;R(ni?'#2a4a7a':'#4a94cc',wx,138+(i%6)*13,10,1);}
 // broer
 for(const b of BRIDGES){const bx=b-cx;if(bx<-80||bx>SW+80)continue;R('#8a8a92',bx-40,96,80,12);R('#6a6a72',bx-40,108,80,4);g.fillStyle=ni?'#14305a':'#2a6ea8';g.beginPath();g.ellipse(bx,130,30,20,0,Math.PI,0);g.fill();R('#7a7a82',bx-44,96,6,40);R('#7a7a82',bx+38,96,6,40);if(Math.abs(b-c.x)<120&&c.x<b){txt(T('cn_duck'),bx-txtW(T('cn_duck'))/2,82,((TIME*6)|0)%2?'#ffe36e':'#ff8080');}}
 // båden
 const by=140+Math.sin(TIME*2)*1.5,bx=60;R('#1d3266',bx-10,by+10,110,14);R('#f4f4f4',bx-10,by+8,110,3);R('#9fc8e0',bx+6,by-4,80,12);R('#1d3266',bx+6,by-6,80,2);
 const dk=c.duck*6;for(const [i,id] of [[0,'hero'],[1,'alpis'],[2,'bayram']]){person(bx+16+i*22,by-14+dk,0,-1,PALS[id],c.splash>0&&i===0?'down':null);}
 person(bx+80,by-14,1,-1,{sk:'#e8b896',hr:'#d9a441',tc:'#1d3266',st2:'#fff',pt:'#1d3266',sh:'#111',hat:'#fff'});
 if(c.splash>0)for(let i=0;i<6;i++)R('#cfe6f6',bx+20+Math.random()*40,by-20+Math.random()*10,2,2);
 // guide-undertekster
 panel(4,4,248,50);txt(T('npc_canal'),10,9,'#ffe36e',0);const sc_=T('cn_score').replace('%',c.ok).replace('#',c.hits);txt(sc_,246-txtW(sc_),9,'#62e07a',0);if(c.sub){let left=(c.subT*45|0);wrap(T(c.sub),236).slice(0,3).forEach((l,i)=>{txt(l.slice(0,Math.max(0,left)),10,20+i*10,'#fff',0);left-=l.length;});}
 txtC(T('cn_hint'),SH-10,'#c8d4ff',0);
 for(const p of FX.pops){const k=p.life;txt(p.t,SW/2-txtW(p.t)/2,96-(1.1-k)*20,p.c,'#10142a');}
 if(c.done){panel(40,60,176,64);txtC(T('cn_done'),70,'#ffe36e');txtC('+'+c.kr+' '+T('hud_dkk'),86,'#62e07a');txtC(T(c.hits===0?'cn_perfect':'cn_bumps').replace('#',c.hits),100,'#c8d4ff',0);}}
function landmark(d,x,ni){const L=ni?'#ffe08a':'#9fc8e0';
 if(d==='nyhavn'){const cols=['#e8862e','#c8102e','#efd27a','#3a8ac8','#62a85a','#e8c25a'];for(let i=0;i<6;i++){R(cols[i],x+i*26,60,24,70);g.fillStyle=cols[i];g.beginPath();g.moveTo(x+i*26,60);g.lineTo(x+i*26+12,48);g.lineTo(x+i*26+24,60);g.fill();for(let r=0;r<3;r++){R(L,x+i*26+4,68+r*18,5,8);R(L,x+i*26+14,68+r*18,5,8);}}R('#4a3018',x+40,96,2,34);R('#4a3018',x+110,92,2,38);}
 if(d==='skuespil'){R('#3a3a42',x,80,150,50);R('#6a6e76',x-10,76,170,6);R('#9fc8e0',x+90,60,50,20);R('#7a5232',x-10,124,170,6);}
 if(d==='opera'){R('#d8d4cc',x,96,180,34);R('#c8c4bc',x-20,88,220,10);R('#9fc8e0',x+60,98,60,32);for(let i=0;i<8;i++)R('#bab6ae',x+62+i*7,98,1,32);}
 if(d==='havfrue'){R('#7a7468',x+70,112,26,18);R('#5a564e',x+76,106,14,8);R('#2a4a3a',x+81,100,4,7);for(let i=0;i<16;i++){const tx=x+30+i*7,ty=104+(i%3)*3;person(tx-8,ty-8,i%2?2:1,-1,{sk:['#f2c4a0','#e0b08c','#c98d66'][i%3],hr:['#3a2a1e','#d9a441','#1a1a24'][i%3],tc:['#c8102e','#1d4fa3','#62e07a','#ffe36e'][i%4],pt:'#2a2a33',sh:'#111'});}}
 if(d==='amalienborg'){for(let i=0;i<4;i++){R('#d8c8a8',x+i*48,74,40,56);R('#7a8a6a',x+i*48,68,40,8);for(let r=0;r<2;r++)for(let k=0;k<4;k++)R(L,x+i*48+4+k*9,82+r*20,5,9);}R('#2a8a5a',x+84,40,16,30);R('#d8c8a8',x+88,70,8,10);R('#3a3a42',x+40,110,6,20);R('#1a1a24',x+39,100,8,10);}
 if(d==='chavn'){for(let i=0;i<5;i++){R(['#e8c25a','#c8584a','#5a8fc8','#f4f0e6','#62a85a'][i],x+i*34,74,32,56);for(let r=0;r<3;r++)R(L,x+i*34+6,80+r*16,6,8);}R('#7a5232',x+10,120,60,8);R('#8a6238',x+20,110,40,10);}
 if(d==='frelser'){R('#8a6a4a',x+50,60,40,70);R('#3a3a42',x+56,30,28,30);g.strokeStyle='#d8b040';g.lineWidth=2;g.beginPath();for(let i=0;i<40;i++){const a=i*.6,yy=30-i;g.lineTo(x+70+Math.cos(a)*(10-i/4),yy);}g.stroke();R('#d8b040',x+69,-12,2,6);}
 if(d==='diamant'){g.fillStyle='#14161c';g.beginPath();g.moveTo(x,130);g.lineTo(x+20,64);g.lineTo(x+150,64);g.lineTo(x+170,130);g.fill();g.fillStyle='rgba(120,140,170,.25)';g.beginPath();g.moveTo(x+60,64);g.lineTo(x+80,130);g.lineTo(x+60,130);g.fill();R('#3a4a5a',x+70,90,30,40);}
 if(d==='borg'){R('#9a968e',x,70,200,60);for(let k=0;k<12;k++)R(L,x+8+k*16,80,6,10);R('#9a968e',x+86,20,28,50);R('#4a7a6a',x+90,0,20,22);R('#d8b040',x+96,-6,8,6);}
 if(d==='borsen'){R('#a8584a',x,80,190,50);for(let k=0;k<10;k++)R(L,x+8+k*18,90,6,10);R('#6a6e76',x+80,40,30,40);for(let i=0;i<6;i++){R('#8a8a92',x+78+i*6,30,1,52);R('#8a8a92',x+76,32+i*8,36,1);}txt(T('cn_borsen_sign'),x+40,66,'#ffe36e',0);}}
/* ========== SPEAKER (dansk kommentator) ========== */
let CMT=null;function cmt(k,force){if(!M||M.two&&!force&&Math.random()<.5)return;const n=+T(k+'_n')||3;CMT={t:3.2,txt:T(k+'_'+(1+((Math.random()*n)|0)))};}
function cmtDraw(){if(!M||!CMT)return;CMT.t-=1/60;if(CMT.t<=0){CMT=null;return;}const a=Math.min(1,CMT.t*3);g.save();g.globalAlpha=a;const w=Math.min(250,txtW(CMT.txt)+30);R('#10142a',(SW-w)/2,SH-26,w,14);R('#c8102e',(SW-w)/2,SH-26,18,14);txt('TV',(SW-w)/2+3,SH-23,'#fff',0);txt(CMT.txt.slice(0,40),(SW-w)/2+22,SH-23,'#fff',0);g.restore();}
const _scd7=scored;scored=function(team,who){_scd7(team,who);cmt(team===0?'cm_goal':'cm_goal_opp');dcAdd('goals',team===0?1:0);};
const _wb7=winBall;winBall=function(d,c){_wb7(d,c);if(Math.random()<.5)cmt('cm_tackle');dcAdd('tackles',1);};
const _sp7=special;special=function(c){_sp7(c);cmt('cm_special');dcAdd('special',1);};
const _hm7=halfMenu;halfMenu=function(){_hm7();cmt('cm_half',1);};
let cmtIdle=0;const _mu7b=UPD.match;UPD.match=function(dt){_mu7b(dt);if(M&&M.phase==='run'){cmtIdle+=dt;if(cmtIdle>11){cmtIdle=0;cmt(M.opp.venue==='sand'?'cm_sand':M.opp.venue==='red'?'cm_night':isNight()?'cm_night':S.wx===1?'cm_rain':S.wx===3?'cm_snow':'cm_fill');}}};
const _vsStart=startMatch;startMatch=function(k){_vsStart(k);CMT=null;cmtIdle=0;setTimeout(()=>{if(M)cmt('cm_open',1);},4200);};
/* ========== DAGENS UDFORDRING ========== */
const DCS=[['dc_goals','goals',3],['dc_tackles','tackles',4],['dc_special','special',2],['dc_win','win',1],['dc_canal','canal',1],['dc_film','film',1],['dc_league','league',1],['dc_visit','visit',3],['dc_sticker','sticker',3]];
function dcGet(){const d=S.day||0;if(!S.daily||S.daily.day!==d){const c=DCS[hsh(d,321)%DCS.length];S.daily={day:d,k:c[1],need:c[2],key:c[0],prog:0,done:0,seen:[]};}return S.daily;}
function dcAdd(k,n){const D=dcGet();if(D.done||D.k!==k||!n)return;D.prog=Math.min(D.need,D.prog+n);if(D.prog>=D.need){D.done=1;S.badges=(S.badges||0)+1;S.kr+=40;toast('dc_done','#62e07a');SFX.quest();}}
const _am8=afterMatch;afterMatch=function(Mx,res){_am8&&_am8(Mx,res);if(!Mx.two&&res==='w')dcAdd('win',1);};
const _fe8=filmEnd;filmEnd=function(full){_fe8(full);if(full)dcAdd('film',1);};
/* ========== KLISTERMÆRKEALBUM (alle personer og steder) ========== */
function stickerList(){const L=[];for(const m in NPCM)for(const n of NPCM[m]){if(n.bike||L.some(x=>x[0]==='p:'+n.id))continue;L.push(['p:'+n.id,n.name,n.pal]);}
 for(const m of Object.keys(MAPDEF))if(!MAPDEF[m].in)L.push(['m:'+m,MAPDEF[m].zone,null]);L.push(['m:canal','cn_title',null]);return L;}
function stickerAdd(id){S.stk=S.stk||[];if(S.stk.includes(id))return;S.stk.push(id);dcAdd('sticker',1);const n=S.stk.length,tot=stickerList().length;if(n===Math.ceil(tot/2)||n===tot){S.kr+=n===tot?300:100;toast(n===tot?'stk_full':'stk_half','#ffe36e');SFX.quest();}}
const _talk8=talk;talk=function(n){stickerAdd('p:'+n.id);_talk8(n);};
const _setMap8=setMap;setMap=function(id,tx,ty,dir){_setMap8(id,tx,ty,dir);if(MAPDEF[id]&&!MAPDEF[id].in){stickerAdd('m:'+id);const D=dcGet();if(D.k==='visit'&&!D.seen.includes(id)){D.seen.push(id);dcAdd('visit',1);}}};
let AL=null;function openAlbum(){AL={page:0};state='album';eat();}
function albumUpd(){const L=stickerList(),pages=Math.ceil(L.length/12);if(P('l')){AL.page=(AL.page+pages-1)%pages;SFX.sel();}if(P('r')){AL.page=(AL.page+1)%pages;SFX.sel();}if(P('b')||P('st')||P('a')){state='pause';eat();}}
function albumDraw(){const L=stickerList(),have=S.stk||[],pages=Math.ceil(L.length/12);R('#5a3a24',0,0,SW,SH);R('#f4ecd8',6,6,SW-12,SH-12);R('#e8dcc0',SW/2-1,6,2,SH-12);
 txt(T('al_title'),14,12,'#5a3a24');txt(have.length+'/'+L.length,200,12,'#c8102e');
 L.slice(AL.page*12,AL.page*12+12).forEach((s,i)=>{const x=14+(i%4)*60,y=28+((i/4)|0)*60,got=have.includes(s[0]);R('#d8ccb0',x,y,52,52);
  if(got){R('#fff',x+2,y+2,48,48);R(s[0].startsWith('m:')?'#9fc8e0':'#ffe8a0',x+4,y+4,44,30);if(s[2]){g.save();g.translate(x+18,y+8);person(0,0,0,-1,s[2]);g.restore();}else{const m=s[0].slice(2);R('#62a85a',x+4,y+24,44,10);R(['#c8102e','#e8862e','#1d4fa3','#62e07a'][m.length%4],x+14,y+10,22,16);}
   const nm=T(s[1]).slice(0,9);txt(nm,x+26-txtW(nm)/2,y+38,'#3a2a1e',0);txt('#'+(AL.page*12+i+1),x+4,y+4,'#8a6a4a',0);}
  else{txt('?',x+22,y+20,'#a89878');txt('#'+(AL.page*12+i+1),x+4,y+4,'#a89878',0);}});
 txtC(T('al_hint').replace('%',(AL.page+1)+'/'+pages),SH-16,'#5a3a24',0);}
/* ========== FOTOMODE ========== */
let PH=null;const PHF=['flt_none','flt_crt','flt_vhs','flt_gb','flt_sepia'],PHFR=['ph_fr0','ph_fr1','ph_fr2','ph_fr3'];
function openPhoto(){PH={f:OPT.flt||0,fr:1,flash:0,saved:0,keep:OPT.flt||0};state='photo';eat();}
function photoUpd(dt){if(PH.flash>0)PH.flash-=dt;if(P('l')){PH.f=(PH.f+PHF.length-1)%PHF.length;OPT.flt=PH.f;}if(P('r')){PH.f=(PH.f+1)%PHF.length;OPT.flt=PH.f;}if(P('u')||P('d')){PH.fr=(PH.fr+1)%PHFR.length;SFX.sel();}
 if(P('a')){PH.shoot=1;}if(P('b')||P('st')){OPT.flt=PH.keep;state='pause';eat();}}
function photoDraw(){worldDraw();const fr=PH.fr;if(fr===1){R('#fff',0,0,SW,8);R('#fff',0,SH-28,SW,28);R('#fff',0,0,8,SH);R('#fff',SW-8,0,8,SH);txt(T('ph_caption'),12,SH-22,'#3a2a1e',0);txt(T(MAPDEF[MAPID].zone)+' - '+T(WD[weekday()])+' '+todStr(),12,SH-12,'#8a6a4a',0);}
 if(fr===2){R('#10142a',0,0,SW,18);R('#10142a',0,SH-18,SW,18);txt('HYGGE HATTRICK',8,5,'#ffe36e',0);txt(T(MAPDEF[MAPID].zone),SW-txtW(T(MAPDEF[MAPID].zone))-8,SH-13,'#fff',0);}
 if(fr===3){for(let i=0;i<14;i++){const a=i/14*6.28;R(['#c8102e','#fff'][i%2],SW/2+Math.cos(a+TIME*.3)*120-4,SH/2+Math.sin(a+TIME*.3)*100-4,8,8);}person(SW-40,SH-50,0,-1,PALS.alpis,'cheer');person(SW-24,SH-50,0,-1,PALS.bayram,'cheer');}
 if(!PH.shoot){R('rgba(0,0,0,.55)',0,SH/2-14,SW,0);panel(4,4,150,24);txt(T('ph_title')+': '+T(PHF[PH.f]),10,9,'#ffe36e',0);txt(T('ph_hint'),10,18,'#c8d4ff',0);}
 if(PH.flash>0)R('rgba(255,255,255,'+(PH.flash*2)+')',0,0,SW,SH);}
function photoAfter(){if(state!=='photo'||!PH.shoot)return;PH.shoot=0;PH.flash=.4;SFX.ok();dcAdd('photo',1);try{const u=cv.toDataURL('image/png');const a=document.createElement('a');a.href=u;a.download='hygge-hattrick-'+Date.now()+'.png';document.body.appendChild(a);a.click();a.remove();toast('ph_saved','#62e07a');}catch(e){toast('ph_fail','#ff8080');}}
const _pmd8=padMsgDraw;padMsgDraw=function(dt){_pmd8(dt);photoAfter();};
/* ========== ÅRSTIDER OG HØJTIDER (40-dages cyklus) ========== */
function seasonOf(){const d=(S.day||0)%40;const s=d<10?'autumn':d<20?'winter':d<30?'spring':'summer';const h=d>=13&&d<=16?'jul':d>=22&&d<=23?'fastelavn':d>=33&&d<=34?'sanktHans':null;return {s,h,d};}
const _nw8=newWeather;newWeather=function(){_nw8();const so=seasonOf();if(so.s==='winter'&&Math.random()<.5)S.wx=3;if(so.s==='summer'&&S.wx===3)S.wx=0;if(so.h)toast('hol_'+so.h,'#ffe36e');};
const _mo8=mapOverlay3;mapOverlay3=function(cx,cy){_mo8(cx,cy);const so=seasonOf();
 if(so.h==='jul'&&(MAPID==='nyhavn'||MAPID==='frederiksberg'||MAPID==='valby')){for(let x=0;x<MW;x++){const px=x*16-cx,py=16-cy;if(px<-16||px>SW)continue;for(let i=0;i<4;i++)R(['#ff4a4a','#ffe36e','#62e07a','#4aa8ff'][(i+x+((TIME*3)|0))%4],px+i*4+1,py+((i%2)?2:0),2,2);}}
 if(so.h==='sanktHans'&&isNight()&&(MAPID==='vedbaek'||MAPID==='amager'||MAPID==='brondby')){const bx=(MAPID==='vedbaek'?33:MAPID==='amager'?29:20)*16-cx,by=(MAPID==='vedbaek'?25:MAPID==='amager'?14:36)*16-cy;R('#5a3a24',bx-10,by,20,6);for(let i=0;i<10;i++){const f=Math.sin(TIME*9+i)*3;R(['#ff9a3a','#ffe36e','#ff4a2a'][i%3],bx-8+i*1.6,by-6-((i*7)%14)+f,3,6);}R('rgba(255,160,60,.12)',bx-60,by-50,120,90);}
 if(so.h==='fastelavn'&&MAPID==='nyhavn'){const tx=20*16-cx,ty=24*16-cy;R('#8a6238',tx,ty-30,2,30);R('#8a6238',tx+30,ty-30,2,30);R('#8a6238',tx,ty-30,32,2);R('#a87a48',tx+8,ty-24,16,14);R('#c8102e',tx+8,ty-20,16,2);}};
const _hud8=hud;hud=function(){_hud8();const so=seasonOf();if(MAPDEF[MAPID]&&!MAPDEF[MAPID].in){const t=T('se_'+so.s)+(so.h?' - '+T('hol_'+so.h+'_s'):'');txt(t,126,6,so.h?'#ffe36e':'#c8d4ff',0);}};
/* fastelavn: slå katten af tønden (Nyhavn) og gløgg til jul */
const _int8=interact;interact=function(){const so=seasonOf(),f=facing();if(MAPID==='nyhavn'&&so.h==='fastelavn'&&Math.abs((f.x>>4)-20.5)<2&&Math.abs((f.y>>4)-23)<2&&!npcAt(f)){S.tonde=(S.tonde||0)+1;SFX.no();shake(1,.1);if(S.tonde>=8){S.tonde=0;S.kr+=50;toast('hol_cat','#ffe36e');confetti();SFX.quest();}else popText('BONK '+S.tonde+'/8','#ffe36e',1);return;}_int8();};
/* ========== SIDEMISSIONER ========== */
const SQS={
 dsb:{giver:'dsb',steps:['form'],reward:60},
 jante:{giver:'jante',steps:['talk'],reward:40},
 scoot:{giver:'scoot',item:{map:'christiania',x:37,y:30,k:'it_scooter'},reward:50},
 smith:{giver:'smith',parts:[{map:'brondby',x:49,y:29,k:'it_wheel'},{map:'vedbaek',x:42,y:13,k:'it_box'},{map:'amager',x:8,y:20,k:'it_chain'}],reward:120},
 res1:{giver:'res1',item:{map:'norrebro',x:22,y:30,k:'it_suit'},reward:80}};
function sqState(k){S.sq=S.sq||{};return S.sq[k]||(S.sq[k]={st:0,got:[]});}
function SQ_TALK(n){const q=SQS[n.id];if(!q)return false;const s=sqState(n.id),nm=n.name;
 if(s.st===2){say(nm,['d_'+n.id+'_after']);return true;}
 if(n.id==='dsb'){say(nm,['d_dsb_1','d_dsb_2'],()=>openForm());return true;}
 if(n.id==='jante'){say(nm,['d_jante_1','d_jante_2','d_jante_3','d_jante_4'],()=>{s.st=2;S.kr+=q.reward;toast('sq_done','#62e07a');SFX.quest();addXP(30);SAVE();});return true;}
 const need=q.parts||[q.item];const have=s.got.length;
 if(s.st===0){say(nm,['d_'+n.id+'_1','d_'+n.id+'_2'],()=>{s.st=1;toast('sq_new','#ffe36e');SFX.bell();SAVE();});return true;}
 if(have<need.length){say(nm,['d_'+n.id+'_wait']);return true;}
 say(nm,['d_'+n.id+'_done'],()=>{s.st=2;S.kr+=q.reward;addXP(50);toast('sq_done','#62e07a');SFX.quest();confetti();SAVE();});return true;}
// genstande på kortet
const _mo9=mapOverlay3;mapOverlay3=function(cx,cy){_mo9(cx,cy);for(const k in SQS){const q=SQS[k],s=(S.sq||{})[k];if(!s||s.st!==1)continue;for(const it of (q.parts||[q.item])){if(it.map!==MAPID||s.got.includes(it.k))continue;const x=it.x*16-cx,y=it.y*16-cy+Math.sin(TIME*4)*2;R('rgba(0,0,0,.3)',x+3,it.y*16-cy+12,10,3);R('#ffe36e',x+2,y,12,10);R('#c8102e',x+4,y+2,8,6);if(((TIME*4)|0)%2)R('#fff',x+6,y-6,4,4);}}};
const _wu9=UPD.world;UPD.world=function(dt){_wu9(dt);if(state!=='world'||!S.sq)return;for(const k in SQS){const q=SQS[k],s=S.sq[k];if(!s||s.st!==1)continue;for(const it of (q.parts||[q.item])){if(it.map!==MAPID||s.got.includes(it.k))continue;if(Math.abs(S.x-it.x*16)<12&&Math.abs(S.y-it.y*16)<12){s.got.push(it.k);toast(it.k,'#ffe36e');SFX.coin();SAVE();}}}};
// DSB rejsetidsgaranti-blanket
let FM=null;const FQ=[['fm_q1',['fm_a1a','fm_a1b','fm_a1c'],1],['fm_q2',['fm_a2a','fm_a2b','fm_a2c'],2],['fm_q3',['fm_a3a','fm_a3b','fm_a3c'],0]];
function openForm(){FM={i:0,sel:0,ok:0,end:0};state='form';eat();}
function formUpd(){if(FM.end){if(P('a')||P('b')){state='world';eat();}return;}if(P('u')){FM.sel=(FM.sel+2)%3;SFX.sel();}if(P('d')){FM.sel=(FM.sel+1)%3;SFX.sel();}
 if(P('a')){if(FM.sel===FQ[FM.i][2]){FM.ok++;SFX.ok();}else SFX.no();FM.i++;FM.sel=0;if(FM.i>=FQ.length){FM.end=1;const s=sqState('dsb');if(FM.ok===3){s.st=2;S.kr+=SQS.dsb.reward;toast('sq_done','#62e07a');SFX.quest();addXP(30);}SAVE();}}if(P('b')){state='world';eat();}}
function formDraw(){worldDraw();R('rgba(8,12,40,.6)',0,0,SW,SH);R('#f4f0e6',24,14,208,196);R('#c8102e',24,14,208,16);txt(T('fm_title'),30,18,'#fff',0);
 if(FM.end){wrap(T(FM.ok===3?'fm_ok':'fm_fail'),190).forEach((l,i)=>txt(l,32,60+i*11,'#1a1a24',0));return;}
 const q=FQ[FM.i];txt(T('fm_page')+' '+(FM.i+1)+'/3',30,36,'#8a6a4a',0);wrap(T(q[0]),190).forEach((l,i)=>txt(l,32,50+i*11,'#1a1a24',0));
 q[1].forEach((a,i)=>{const y=110+i*26;R(i===FM.sel?'#ffe36e':'#e8e2d2',32,y-4,192,22);R('#1a1a24',36,y,8,8);if(i===FM.sel)R('#c8102e',38,y+2,4,4);wrap(T(a),170).slice(0,2).forEach((l,j)=>txt(l,50,y+j*9,'#1a1a24',0));});}
/* ========== REPRISE TEATRET (Holte): sort-hvid stumfilm ========== */
const FILMSC2=[{bg:'card',t:'f2_title'},{bg:fbFlat,cast:[['ejnar',90,134,0]],sub:['f2_s1a','f2_s1b']},{bg:fbStreet,cast:[['ejnar',70,140,2],['bager',196,140,1]],sub:['f2_s2a','f2_s2b']},{bg:fbSewer,cast:[['ejnar',110,136,2]],sub:['f2_s3a','f2_s3b'],aud:['alpis','fa2_1']},{bg:fbPolice,cast:[['ejnar',60,134,0],['betjent',170,132,1]],sub:['f2_s4a','f2_s4b','f2_s4c']},{bg:'card',t:'f2_end',aud:['bayram','fa2_2']}];
const FILMSC1=FILMSC.slice();
const _sf8=startFilm;startFilm=function(){const rep=MAPDEF.cinema.out&&MAPDEF.cinema.out[0]==='holte';FILMSC.splice(0,FILMSC.length,...(rep?FILMSC2:FILMSC1));_sf8();FILM.bw=rep;};
const _pf8=pxFilter;pxFilter=function(k){if(k==='sepia'&&FILM&&FILM.bw){let id;try{id=g.getImageData(0,0,SW,SH);}catch(e){return;}const d=id.data;for(let i=0;i<d.length;i+=4){const l=d[i]*.3+d[i+1]*.59+d[i+2]*.11+(Math.random()*30-15);d[i]=d[i+1]=d[i+2]=l;}g.putImageData(id,0,0);return;}_pf8(k);};
/* ========== GEMT SPIL: eksport / import ========== */
function exportSave(){const data=JSON.stringify({v:7,S});const code=btoa(unescape(encodeURIComponent(data)));try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}));a.download='hygge-hattrick-gem.json';document.body.appendChild(a);a.click();a.remove();}catch(e){}
 try{navigator.clipboard&&navigator.clipboard.writeText(code);}catch(e){}LS.set('hh_export',code);toast('ex_done','#62e07a');}
function importSave(){const take=txt0=>{try{let t=txt0.trim();if(!t.startsWith('{'))t=decodeURIComponent(escape(atob(t)));const o=JSON.parse(t);if(!o.S||!o.S.map)throw 0;S=Object.assign(S0(),o.S);start();toast('im_done','#62e07a');SFX.quest();}catch(e){toast('im_fail','#ff8080');SFX.no();}};
 const inp=document.createElement('input');inp.type='file';inp.accept='.json,application/json,text/plain';inp.onchange=()=>{const f=inp.files[0];if(!f)return;f.text().then(take);};
 if(window.HHAndroid){const c=prompt(T('im_prompt'));if(c)take(c);return;}inp.click();setTimeout(()=>{},0);}
/* ========== PAUSEMENU (udvidet) + titel ========== */
PMI.splice(0,PMI.length,['pm_resume',()=>{state='world';}],['pm_team',()=>{state='team';}],['pm_squad',()=>openSquad('pause')],['pm_liga',()=>{if(S.q<9){SFX.no();toast('lg_locked','#ff8080');return;}openLiga('pause');}],['pm_album',()=>openAlbum()],['pm_photo',()=>openPhoto()],
 ['pm_save',()=>openSlots('save','pause')],['pm_load',()=>openSlots('load','pause')],['pm_export',()=>exportSave()],['pm_import',()=>importSave()],['pm_opts',()=>openOpts('pause')],['pm_title',()=>{SAVE();state='title';}]);
DRW.pause=function(){worldDraw();R('rgba(8,12,40,.6)',0,0,SW,SH);const w=124,x=6,y=6,h=18+PMI.length*13;panel(x,y,w,h);txt(T('pm_title_h'),x+8,y+6,'#ffe36e');
 PMI.forEach((m,i)=>{const yy=y+18+i*13,sel=i===PM.sel;txt(T(m[0]),x+16,yy,sel?'#ffe36e':(m[0]==='pm_liga'&&S.q<9?'#5a6aa8':'#fff'),0);if(sel)txt('>',x+7,yy,'#ffe36e',0);});
 const D=dcGet();panel(134,6,116,60);txt(T('dc_title'),140,11,'#ffe36e',0);wrap(T(D.key).replace('#',D.need),104).slice(0,3).forEach((l,i)=>txt(l,140,22+i*9,'#fff',0));R('#0b1030',140,53,104,6);R(D.done?'#62e07a':'#ffe36e',140,53,104*D.prog/D.need,6);
 panel(134,70,116,40);const so=seasonOf();txt(T(WD[weekday()])+' '+todStr(),140,76,'#8fd0ff',0);txt(T('se_'+so.s)+(so.h?' - '+T('hol_'+so.h+'_s'):''),140,86,so.h?'#ffe36e':'#c8d4ff',0);txt(T('dc_badges')+' '+(S.badges||0)+'  '+T('al_short')+' '+(S.stk||[]).length,140,96,'#c8d4ff',0);
 panel(134,114,116,30);txt(T('hud_lvl')+' '+S.lv+'  '+S.kr+' '+T('hud_dkk'),140,120,'#c8d4ff',0);txt(T('sl_wins')+' '+S.won.length,140,130,'#c8d4ff',0);};
const _ti8=titleItems;titleItems=function(){const it=_ti8();const ix=it.findIndex(m=>m[0]==='menu_opts');it.splice(ix<0?it.length:ix,0,['menu_vs',()=>openVersus()]);return it;};
Object.assign(UPD,{canal:canalUpd,album:albumUpd,photo:photoUpd,form:formUpd});Object.assign(DRW,{canal:canalDraw,album:albumDraw,photo:photoDraw,form:formDraw});
/* Android TV: dokunmatik pedi gizle */
try{if(window.HHAndroid&&HHAndroid.isTV&&HHAndroid.isTV())document.body.classList.add('gp','tv');}catch(e){}
