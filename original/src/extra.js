/* ===== PARTI 6: Alpis & Bayram, Holte, musik, gem/indlaes, indstillinger, skaermfiltre ===== */
/* --- nye hovedpersoner --- */
PALS.alpis={sk:'#e0b08c',hr:'#1a1a24',tc:'#2a6fd0',st2:'#f4f4f4',pt:'#2a2a3a',sh:'#fff',gl:'#1a1a24'};
PALS.bayram={sk:'#c98d66',hr:'#120c08',tc:'#3d6b3a',st:'#f0c838',pt:'#1a1a24',sh:'#111',bd:'#2a1a12'};
BASE.alpis={fart:6,skud:5,afl:6,drib:8,udh:5,kpr:2};
BASE.bayram={fart:5,skud:7,afl:5,drib:4,udh:8,kpr:3};
COMBOS['alpis+bayram']={k:'cb_holte',shot:.35};COMBOS['alpis+hero']={k:'cb_film',shot:.25};COMBOS['bayram+hero']={k:'cb_plan',shot:.25};
// skaeg og briller (person + portraet)
const _person=person;person=function(px,py,dir,fr,pal,pose){_person(px,py,dir,fr,pal,pose);
 if(!pal||!(pal.bd||pal.gl)||pose==='down'||pose==='dive'||pose==='ko'||dir===3)return;px=Math.round(px);py=Math.round(py)+(pose==='slide'?4:0);
 const idle=fr<0,bob=idle?((((TIME*1.7+px*.07)|0)%2)?0:1):0,hy=py-3+bob;
 if(pal.bd){if(dir===0){R(pal.bd,px+4,hy+5,1,3);R(pal.bd,px+11,hy+5,1,3);R(pal.bd,px+5,hy+7,6,1);R(pal.bd,px+6,hy+6,1,1);R(pal.bd,px+9,hy+6,1,1);}else if(dir===2){R(pal.bd,px+6,hy+5,6,3);}else R(pal.bd,px+4,hy+5,6,3);}
 if(pal.gl){if(dir===0){R(pal.gl,px+4,hy+3,8,1);R(pal.gl,px+4,hy+4,1,2);R(pal.gl,px+11,hy+4,1,2);R(pal.gl,px+7,hy+4,2,1);}else if(dir===2){R(pal.gl,px+8,hy+3,4,1);R(pal.gl,px+11,hy+4,1,2);}else{R(pal.gl,px+4,hy+3,4,1);R(pal.gl,px+4,hy+4,1,2);}}};
const _portrait=portrait;portrait=function(x,y,pal,expr){_portrait(x,y,pal,expr);if(!pal)return;const X=x+6,Y=y+8;
 if(pal.bd){g.save();g.beginPath();g.rect(x+3,y+3,30,30);g.clip();R(pal.bd,X+3,Y+11,3,9);R(pal.bd,X+18,Y+11,3,9);R(pal.bd,X+3,Y+16,18,4);R(pal.bd,X+7,Y+12,10,2);R('#7a2a2a',X+9,Y+14,6,1);g.restore();}
 if(pal.gl){R(pal.gl,X+4,Y+5,7,1);R(pal.gl,X+13,Y+5,7,1);R(pal.gl,X+4,Y+10,7,1);R(pal.gl,X+13,Y+10,7,1);R(pal.gl,X+4,Y+5,1,6);R(pal.gl,X+10,Y+5,1,6);R(pal.gl,X+13,Y+5,1,6);R(pal.gl,X+19,Y+5,1,6);R(pal.gl,X+11,Y+6,2,1);}};
// specialer: Alpis' saksespark, Bayrams tyr-tackling
const _sf6=specFor;specFor=function(p){const cb=M&&comboFor(p);if(cb&&M.sp>=50)return _sf6(p);if(p.id==='alpis')return {k:'saks',c:40,shot:1};if(p.id==='bayram')return {k:'bull',c:30};return _sf6(p);};
const _sp6=special;special=function(c){const cb=comboFor(c);if(!(cb&&M.sp>=50)&&(c.id==='alpis'||c.id==='bayram')){const s=specFor(c);if(M.sp<s.c){SFX.no();return;}M.sp-=s.c;
  if(s.k==='saks'){popText(T('sp_saks')+'!','#ff9ad0',1.4);pose(c,'kick',.4);doShot(c,.9,.38,0,1);return;}
  popText(T('sp_bull')+'!','#ff9a3a',1.6);slowmo(.5);shake(4,.4);let n=0;for(const b of M.B)if(!b.gk&&dist(b,c)<74){b.down=1.4;b.stun=2;n++;burst(b.x,b.y+8,['#ff9a3a','#fff'],8,50);}
  c.x=Math.min(FWm()-30,c.x+40);SFX.quest();M.cd=1.5;M.phase='run';if(n>1)MSG(T('r_bull_multi'),1.3,'#ff9a3a');return;}
 return _sp6(c);};
// talere i mellemsekvenser
const _spk6=spk;spk=function(id){if(id==='alpis')return ['npc_alpis',PALS.alpis];if(id==='bayram')return ['npc_bayram',PALS.bayram];if(id==='skipper')return ['npc_skipper',NPCM.holte[0].pal];return _spk6(id);};
Object.assign(STORY,{
 duo:sc([['alpis','st_duo1'],['bayram','st_duo2'],['hero','st_duo3'],['alpis','st_duo4'],['bayram','st_duo5'],['alpis','st_duo6']]),
 holte:sc([['alpis','st_holte1'],['bayram','st_holte2'],['alpis','st_holte3'],['bayram','st_holte4']]),
 kino:sc([['alpis','st_kino1'],['bayram','st_kino2'],['alpis','st_kino3']]),
 duo_win:sc([['bayram','st_dwin1'],['alpis','st_dwin2'],['bayram','st_dwin3']])});
Object.assign(REWARD,{holte:['bayram','udh'],kino:['alpis','drib']});
const _sc6=storyCheck;storyCheck=function(){if(DLG||state!=='world')return;
 if(!S.duo){S.duo=1;playStory('duo');return;}
 if(MAPID==='holte'&&playStory('holte'))return;if(MAPID==='cinema'&&playStory('kino'))return;
 if(S.won.length>=2&&playStory('duo_win'))return;_sc6();};
/* --- nye NPC-replikker / interaktioner --- */
const _talk6=talk;talk=function(n){
 if(n.id==='popcorn'){const seen=(S.films||0)>0;say(n.name,[seen?'d_popcorn_again':'d_popcorn'],()=>{if(S.kr<30){SFX.no();toast('no_money','#ff8080');return;}S.kr-=30;SFX.coin();startFilm();});return;}
 if(n.id==='skipper'){if(S.q<3){say(n.name,['d_mg_early']);return;}if((S.mgDay||{}).boat===(S.day||0)){say(n.name,['d_mg_done']);return;}say(n.name,['d_skipper'],()=>startMini('boat'));return;}
 if(n.id==='usher'){say(n.name,['d_usher','d_usher2']);return;}
 _talk6(n);};
/* --- kommentarer fra Alpis & Bayram ved nye steder (ikke-blokerende) --- */
let QUIP=null;const QMAPS=['nyhavn','valby','frederiksberg','lyngby','holte','vestegnen'];
const _setMap6=setMap;setMap=function(id,tx,ty,dir){_setMap6(id,tx,ty,dir);S.qp=S.qp||[];if(S.duo&&QMAPS.includes(id)&&!S.qp.includes(id)&&S.seen.length>1){S.qp.push(id);QUIP={k:['qp_'+id+'_a','qp_'+id+'_b'],t:0};}};
function quipDraw(dt){if(!QUIP||state!=='world'||DLG)return;QUIP.t+=dt;const i=QUIP.t<4.5?0:1;if(QUIP.t>9){QUIP=null;return;}
 const who=i?PALS.bayram:PALS.alpis,nm=T(i?'npc_bayram':'npc_alpis'),ln=wrap(T(QUIP.k[i]),150).slice(0,3),h=14+ln.length*9;const y=SH-h-26;
 g.save();g.globalAlpha=Math.min(1,QUIP.t*4,(9-QUIP.t)*2);panel(44,y,170,h);txt(nm,50,y+4,'#ffe36e',0);ln.forEach((l,j)=>txt(l,50,y+14+j*9,'#fff',0));
 g.save();g.translate(6,y-6);g.scale(.9,.9);portrait(0,0,who,'happy');g.restore();g.restore();}
/* ========== MUSIK: lille chiptune-sequencer (originale melodier + 'Lille Peter Edderkop', folkemelodi) ========== */
const NT={C:-9,D:-7,E:-5,F:-4,G:-2,A:0,B:2};
function nf(t){const m=/^([A-G])(#|b)?(\d)$/.exec(t);if(!m)return 0;let s=NT[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+(+m[3]-4)*12;return 440*Math.pow(2,s/12);}
const SONGS={
 title:{bpm:150,w:'square',lead:'C5 . G4 . E4 G4 A4 . G4 . E4 . D4 . C4 . F4 . A4 . C5 . A4 . G4 . E4 . G4 . . . C5 . G4 . E4 G4 A4 . B4 . C5 . D5 . E5 . D5 . C5 . A4 . B4 . C5 . . . - -',
  bass:'C3 . C3 . G2 . G2 . A2 . A2 . E2 . E2 . F2 . F2 . F2 . F2 . G2 . G2 . G2 . G2 .',dr:'k - h - s - h - k - h k s - h -'},
 nyhavn:{bpm:112,w:'triangle',lead:'G4 . . A4 B4 . D5 . C5 . B4 . A4 . . . G4 . . E4 G4 . A4 . B4 . A4 . G4 . . . E4 . . G4 A4 . C5 . B4 . A4 . G4 . E4 . D4 . . E4 G4 . A4 . G4 . . . . . - -',
  bass:'G2 . D3 . G2 . D3 . C3 . G3 . C3 . G3 . E2 . B2 . E2 . B2 . D3 . A2 . D3 . A2 .',dr:'k - - h s - - h'},
 valby:{bpm:128,w:'square',lead:'A4 . C5 . E5 . C5 . D5 . . C5 B4 . G4 . A4 . . . E4 . A4 . C5 . B4 . A4 . G4 . E4 . . . A4 . C5 . E5 . G5 . F5 . E5 . D5 . C5 . B4 . G4 . B4 . C5 . A4 . . . . . - -',
  bass:'A2 . A2 E3 A2 . A2 E3 F2 . F2 C3 G2 . G2 D3',dr:'k - h k s - h - k - h k s h s h'},
 frederiksberg:{bpm:96,w:'triangle',lead:'E5 . . D5 C5 . . . D5 . E5 . G5 . . . F5 . E5 . D5 . C5 . D5 . . . . . - - C5 . . D5 E5 . G5 . A5 . G5 . E5 . D5 . C5 . D5 . E5 . C5 . . . . . . . - -',
  bass:'C3 . G3 . E3 . G3 . F2 . C3 . A2 . C3 . G2 . D3 . B2 . D3 . C3 . G3 . E3 . G3 .',dr:'- - h - - - h -'},
 lyngby:{bpm:120,w:'square',lead:'D5 . A4 . F4 . A4 . D5 . E5 . F5 . E5 . D5 . C5 . A4 . . . G4 . A4 . . . F4 . G4 . A4 . C5 . D5 . . . E5 . F5 . E5 . D5 . . . . . - -',
  bass:'D3 . A2 . D3 . A2 . Bb2 . F2 . C3 . G2 .',dr:'k - h - s - h - k k h - s - h h'},
 holte:{bpm:104,w:'triangle',lead:'G4 . B4 . D5 . . . C5 . B4 . A4 . . . B4 . G4 . E4 . G4 . A4 . . . . . - - G4 . B4 . D5 . E5 . G5 . . . F#5 . E5 . D5 . B4 . C5 . A4 . G4 . . . . . - -',
  bass:'G2 . . D3 . . G2 . C3 . . G3 . . C3 . E2 . . B2 . . E2 . D3 . . A2 . . D3 .',dr:'k - - h - - s - - h - -'},
 vestegnen:{bpm:140,w:'sawtooth',lead:'E4 . E4 . G4 . E4 . A4 . G4 . E4 . D4 . E4 . E4 . G4 . B4 . A4 . G4 . A4 . . . E5 . D5 . B4 . G4 . A4 . B4 . G4 . E4 . D4 . E4 . G4 . A4 . E4 . . . . . - -',
  bass:'E2 . E3 . E2 . E3 . A2 . A3 . A2 . A3 . C3 . C4 . D3 . D4 .',dr:'k h s h k k s h'},
 indoor:{bpm:100,w:'triangle',lead:'C5 . E5 . G5 . E5 . F5 . A5 . G5 . . . E5 . C5 . D5 . G4 . C5 . . . . . - -',bass:'C3 . . G2 . . A2 . . F2 . . G2 . . C3 . .',dr:'- - h - - h'},
 kino:{bpm:88,w:'triangle',lead:'A4 . . . C5 . E5 . D5 . C5 . B4 . . . G4 . . . B4 . D5 . C5 . B4 . A4 . . . . . - -',bass:'A2 . E3 . A2 . E3 . G2 . D3 . G2 . D3 .',dr:'- - - - - - - -'},
 match:{bpm:168,w:'square',lead:'E5 . E5 . D5 E5 . G5 . E5 . D5 C5 . D5 . E5 . E5 . D5 E5 . A5 . G5 . E5 . D5 . . . C5 . C5 . B4 C5 . E5 . D5 . C5 A4 . B4 . C5 . D5 . E5 . G5 . A5 . . . - - - -',
  bass:'A2 A3 A2 A3 F2 F3 F2 F3 C3 C4 C3 C4 G2 G3 G2 G3',dr:'k h s h k k s h k h s h k s s s'},
 travel:{bpm:132,w:'square',lead:'C5 . C5 . G4 . C5 . E5 . G5 . E5 . C5 . D5 . D5 . B4 . D5 . F5 . . . D5 . . . C5 . C5 . G4 . C5 . E5 . G5 . E5 . C5 . D5 . G4 . B4 . D5 . C5 . . . . . - -',
  bass:'C3 . G2 . C3 . G2 . C3 . G2 . C3 . G2 . G2 . D3 . G2 . D3 . G2 . D3 . G2 . D3 .',dr:'k - h - k - h - k - h - k - s -'},
 // original vuggevise (i aanden af en elefant-vuggevise, men egen melodi)
 lullaby:{bpm:72,w:'triangle',v:.7,lead:'E4 . G4 . C5 . . . B4 . A4 . G4 . . . A4 . F4 . A4 . G4 . E4 . . . . . D4 . E4 . F4 . . . E4 . D4 . C4 . . . . . . . - - - -',
  bass:'C3 . . . G2 . . . F2 . . . C3 . . . G2 . . . G2 . . . C3 . . . C3 . . .',dr:'- - - - - - - -'},
 // 'Lille Peter Edderkop' - traditionel folkemelodi (fri)
 edderkop:{bpm:190,w:'square',lead:'G4 C5 . C5 C5 . D5 E5 . E5 . . E5 D5 . C5 D5 . E5 C5 . . . . E5 . . F5 G5 . G5 . . . . . G5 F5 . E5 F5 . G5 E5 . . . . C5 . . D5 E5 . E5 . . . . . E5 D5 . C5 D5 . E5 C5 . . . . G4 . G4 C5 . C5 C5 . D5 E5 . E5 E5 D5 . C5 D5 . E5 C5 . . . . - - - - - - - - - - - -',
  bass:'C3 . . G3 . . C3 . . G3 . . C3 . . G3 . . C3 . . G3 . . C3 . . G3 . . F3 . . C4 . . G2 . . D3 . . C3 . . G3 . .',dr:'k - h s - h'},
 film:{bpm:150,w:'square',lead:'A4 . C5 A4 . E4 . A4 B4 . C5 . B4 . A4 . G4 . B4 G4 . D4 . G4 A4 . B4 . A4 . G4 . A4 . C5 A4 . E4 . A4 B4 . C5 . D5 . E5 . F5 . E5 . D5 . C5 B4 . A4 . . . - -',
  bass:'A2 . E2 . A2 . E2 . G2 . D2 . G2 . D2 . F2 . C3 . F2 . C3 . E2 . B2 . E2 . B2 .',dr:'k - s - k k s -'}};
for(const k in SONGS){const s=SONGS[k];for(const v of ['lead','bass','dr'])s[v]=(s[v]||'-').split(/\s+/).filter(Boolean);}
OPT.mus=OPT.mus==null?3:OPT.mus;OPT.sfx=OPT.sfx==null?3:OPT.sfx;OPT.flt=OPT.flt||0;
const _beep6=beep;beep=function(f,d,t,v){if(!OPT.sfx)return;_beep6(f,d,t,(v||.05)*OPT.sfx/3);};
const MUS={song:null,step:0,next:0,gain:null,noise:null,fade:1};
function musGain(){if(!AC)return null;if(!MUS.gain){MUS.gain=AC.createGain();MUS.gain.connect(AC.destination);const b=AC.createBuffer(1,AC.sampleRate*.3,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;MUS.noise=b;}return MUS.gain;}
function mNote(f,t,len,w,v){const o=AC.createOscillator(),gn=AC.createGain();o.type=w;o.frequency.value=f;gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(v,t+.01);gn.gain.setValueAtTime(v,t+len*.7);gn.gain.linearRampToValueAtTime(0,t+len*.95);o.connect(gn).connect(MUS.gain);o.start(t);o.stop(t+len);}
function mDrum(k,t){const s=AC.createBufferSource(),gn=AC.createGain(),fl=AC.createBiquadFilter();s.buffer=MUS.noise;fl.type=k==='k'?'lowpass':k==='s'?'bandpass':'highpass';fl.frequency.value=k==='k'?180:k==='s'?1800:7000;
 const v=k==='k'?.5:k==='s'?.22:.07,d=k==='k'?.12:k==='s'?.1:.04;gn.gain.setValueAtTime(v,t);gn.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(fl).connect(gn).connect(MUS.gain);s.start(t);s.stop(t+d+.01);
 if(k==='k'){const o=AC.createOscillator(),g2=AC.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(40,t+.1);g2.gain.setValueAtTime(.5,t);g2.gain.exponentialRampToValueAtTime(.001,t+.12);o.connect(g2).connect(MUS.gain);o.start(t);o.stop(t+.13);}}
function durOf(arr,i){let n=1;while(arr[(i+n)%arr.length]==='.'&&n<16)n++;return n;}
function curSong(){if(state==='title')return 'title';if(state==='match')return 'match';if(state==='film')return 'film';if(state==='train'||state==='linemap')return 'travel';
 if(state==='mini'||state==='bowl'||state==='act')return 'edderkop';if(state==='opts'||state==='slots')return MUS.song;
 if(MAPID==='cinema')return 'kino';if(MAPDEF[MAPID]&&MAPDEF[MAPID].in)return 'indoor';if(isNight())return 'lullaby';return SONGS[MAPID]?MAPID:'nyhavn';}
function musTick(){if(!AC||!SND||!OPT.mus){if(MUS.gain)MUS.gain.gain.value=0;return;}const gn=musGain();const want=curSong();
 if(want!==MUS.song){MUS.song=want;MUS.step=0;MUS.next=AC.currentTime+.08;}const s=SONGS[MUS.song];if(!s)return;
 gn.gain.value=.11*OPT.mus/4*(s.v||1)*(state==='film'&&FILM&&FILM.quiet?.4:1);const sd=60/s.bpm/2;if(MUS.next<AC.currentTime-.5)MUS.next=AC.currentTime+.05;
 while(MUS.next<AC.currentTime+.15){const i=MUS.step,t=MUS.next;
  const L=s.lead[i%s.lead.length];if(L!=='.'&&L!=='-'){const f=nf(L);if(f)mNote(f,t,sd*durOf(s.lead,i%s.lead.length),s.w,.32);}
  const B=s.bass[i%s.bass.length];if(B!=='.'&&B!=='-'){const f=nf(B);if(f)mNote(f,t,sd*durOf(s.bass,i%s.bass.length)*.9,'triangle',.4);}
  const D=s.dr[i%s.dr.length];if(D==='k'||D==='s'||D==='h')mDrum(D,t);
  MUS.step++;MUS.next+=sd;}}
/* ========== PAUSEMENU, GEM / INDLAES (3 pladser) ========== */
let PM={sel:0},SL=null;
const PMI=[['pm_resume',()=>{state='world';}],['pm_team',()=>{state='team';}],['pm_save',()=>openSlots('save','pause')],['pm_load',()=>openSlots('load','pause')],['pm_opts',()=>openOpts('pause')],['pm_title',()=>{SAVE();state='title';}]];
function pauseUpd6(){const n=PMI.length;if(P('u')){PM.sel=(PM.sel+n-1)%n;SFX.sel();}if(P('d')){PM.sel=(PM.sel+1)%n;SFX.sel();}
 if(P('a')){SFX.ok();const f=PMI[PM.sel][1];eat();f();return;}if(P('st')||P('b')){SFX.sel();state='world';eat();}if(P('se')){openOpts('pause');return;}if(P('lang')){setLang(nextLang());SFX.sel();}}
function pauseDraw6(){worldDraw();R('rgba(8,12,40,.6)',0,0,SW,SH);const w=150,h=22+PMI.length*15,x=(SW-w)/2,y=40;panel(x,y,w,h);txtC(T('pm_title_h'),y+7,'#ffe36e');
 PMI.forEach((m,i)=>{const yy=y+22+i*15,sel=i===PM.sel;txtC(T(m[0]),yy,sel?'#ffe36e':'#fff');if(sel){txt('>',x+10,yy,'#ffe36e');}});
 panel(x,y+h+6,w,24);txtC(T(WD[weekday()])+' '+todStr(),y+h+11,'#8fd0ff',0);txtC(T('hud_lvl')+' '+S.lv+'  '+S.kr+' '+T('hud_dkk'),y+h+20,'#c8d4ff',0);}
function teamUpd(){if(P('st')||P('b')||P('a')){SFX.sel();state='pause';eat();}if(P('lang'))setLang(nextLang());}
function teamDraw6(){worldDraw();teamDraw();}
function slotGet(i){return LS.get('hh_slot'+i,null);}
function openSlots(mode,from){SL={mode,from,sel:0,msg:0};state='slots';eat();}
function loadSlot(d){S=Object.assign(S0(),JSON.parse(JSON.stringify(d.S)));QUIP=null;start();toast('loaded','#62e07a');}
function slotsUpd(dt){if(SL.msg>0)SL.msg-=dt;if(P('u')){SL.sel=(SL.sel+2)%3;SFX.sel();}if(P('d')){SL.sel=(SL.sel+1)%3;SFX.sel();}
 if(P('b')||P('st')){state=SL.from;SFX.sel();eat();return;}
 if(P('a')){const i=SL.sel+1,d=slotGet(i);
  if(SL.mode==='save'){LS.set('hh_slot'+i,{S:JSON.parse(JSON.stringify(S)),t:Date.now()});SAVE();SFX.quest();SL.msg=1.4;eat();}
  else if(d){SFX.ok();eat();loadSlot(d);}else SFX.no();}}
function slotsDraw(){if(SL.from==='pause')worldDraw();else titleDraw();R('rgba(8,12,40,.7)',0,0,SW,SH);panel(14,30,228,150);txtC(T(SL.mode==='save'?'sl_save_h':'sl_load_h'),38,'#ffe36e');
 for(let i=0;i<3;i++){const d=slotGet(i+1),y=56+i*38,sel=SL.sel===i;R(sel?'#2b4fb8':'#0b1030',22,y-4,212,32);if(sel){R('#ffe36e',22,y-4,212,1);R('#ffe36e',22,y+27,212,1);}
  txt(T('sl_slot')+' '+(i+1),30,y,sel?'#ffe36e':'#fff');
  if(d){const s=d.S,dt=new Date(d.t);txt(T(MAPDEF[s.map]&&MAPDEF[s.map].zone||'zone_nyhavn')+'  '+T('hud_lvl')+' '+s.lv+'  '+s.kr+' '+T('hud_dkk'),30,y+10,'#8fd0ff',0);
   txt(String(dt.getDate()).padStart(2,'0')+'.'+String(dt.getMonth()+1).padStart(2,'0')+' '+String(dt.getHours()).padStart(2,'0')+':'+String(dt.getMinutes()).padStart(2,'0')+'  '+T('sl_wins')+' '+s.won.length+'/5',30,y+19,'#c8d4ff',0);
   if(s.duo){person(206,y+6,0,-1,PALS.alpis);person(218,y+6,0,-1,PALS.bayram);}}
  else txt(T('sl_empty'),30,y+12,'#8fa4e8',0);}
 txtC(T('sl_hint'),168,'#8fa4e8',0);if(SL.msg>0){panel(70,94,116,20);txtC(T('saved'),100,'#62e07a');}}
const _ti6=titleItems;titleItems=function(){const it=_ti6();if([1,2,3].some(i=>slotGet(i))){const ix=it.findIndex(m=>m[0]==='menu_new');it.splice(ix+1,0,['menu_load',()=>openSlots('load','title')]);}return it;};
/* ========== INDSTILLINGER: musik, lyd, skaermfilter, sprog ========== */
OPTL.unshift(['opt_mus','mus',['vol0','vol1','vol2','vol3','vol4']],['opt_sfx','sfx',['vol0','vol1','vol2','vol3']],['opt_flt','flt',['flt_none','flt_crt','flt_vhs','flt_gb','flt_sepia']],['opt_lang','lng',['lang_da','lang_en','lang_tr']]);
OPT.lng=LANGL.indexOf(LANG);
const _ou6=optsUpd;optsUpd=function(){OPT.lng=LANGL.indexOf(LANG);_ou6();if(LANGL[OPT.lng]!==LANG)setLang(LANGL[OPT.lng]);OPT.lng=LANGL.indexOf(LANG);};
function optsDraw6(){if(OPS.from==='pause')worldDraw();else titleDraw();R('rgba(8,12,40,.7)',0,0,SW,SH);panel(12,14,232,196);txt(T('menu_opts'),22,22,'#ffe36e');
 OPTL.forEach((o,i)=>{const y=38+i*15,sel=OPS.sel===i;if(sel)R('#2b4fb8',16,y-3,224,13);txt(T(o[0]),30,y,sel?'#ffe36e':'#fff',0);const v=T(o[2][OPT[o[1]]]);txt('< '+v+' >',234-txtW('< '+v+' >'),y,sel?'#ffe36e':'#8fd0ff',0);if(sel)txt('>',20,y,'#ffe36e',0);});
 const y=38+OPTL.length*15;if(OPS.sel===OPTL.length)R('#2b4fb8',16,y-3,224,13);txt(T('m_back'),30,y,OPS.sel===OPTL.length?'#ffe36e':'#fff',0);if(OPS.sel===OPTL.length)txt('>',20,y,'#ffe36e',0);txtC(T('opt_hint'),200,'#8fa4e8',0);}
/* ========== SKAERMFILTRE: CRT, VHS, Game Boy, sepia ========== */
let CRTEL=null;
function crtEl(){if(CRTEL)return CRTEL;CRTEL=document.createElement('div');CRTEL.id='crt';CRTEL.style.cssText='position:fixed;pointer-events:none;z-index:5;border-radius:14px;display:none';document.body.appendChild(CRTEL);return CRTEL;}
function crtSync(on){const e=crtEl();if(!on){if(e.style.display!=='none'){e.style.display='none';cv.style.filter='';cv.style.borderRadius='4px';}return;}
 const r=cv.getBoundingClientRect(),px=r.height/224;e.style.display='block';e.style.left=r.left+'px';e.style.top=r.top+'px';e.style.width=r.width+'px';e.style.height=r.height+'px';
 e.style.background='radial-gradient(ellipse at center,rgba(0,0,0,0) 58%,rgba(0,0,0,.55) 100%),repeating-linear-gradient(to bottom,rgba(0,0,0,.32) 0,rgba(0,0,0,.32) '+(px*.42)+'px,rgba(0,0,0,0) '+(px*.42)+'px,rgba(0,0,0,0) '+px+'px),repeating-linear-gradient(to right,rgba(255,0,0,.05) 0,rgba(0,255,0,.05) '+px+'px,rgba(0,0,255,.05) '+(px*2)+'px)';
 e.style.boxShadow='inset 0 0 '+(px*14)+'px rgba(0,0,0,.7),inset 0 0 '+(px*3)+'px rgba(120,200,255,.15)';cv.style.filter='contrast(1.12) saturate(1.25) brightness(1.06)';cv.style.borderRadius='14px';}
const GBP=[[15,56,15],[48,98,48],[139,172,15],[155,188,15]];
function pxFilter(k){let id;try{id=g.getImageData(0,0,SW,SH);}catch(e){return;}const d=id.data,n=d.length;
 if(k==='gb'){for(let i=0;i<n;i+=4){const l=(d[i]*.3+d[i+1]*.59+d[i+2]*.11)/256,c=GBP[Math.min(3,l*4.2|0)];d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];}}
 else if(k==='sepia'){const gr=state==='film';for(let i=0;i<n;i+=4){const r=d[i],gg=d[i+1],b=d[i+2];let nz=gr?(Math.random()*28-14):0;d[i]=Math.min(255,r*.393+gg*.769+b*.189+nz);d[i+1]=Math.min(255,r*.349+gg*.686+b*.168+nz);d[i+2]=Math.min(255,r*.272+gg*.534+b*.131+nz);}}
 else if(k==='vhs'){const o=new Uint8ClampedArray(d);const band=((TIME*38)%(SH+60))-30;for(let y=0;y<SH;y++){const inB=Math.abs(y-band)<9;const jit=inB?((Math.random()*6-3)|0):(Math.random()<.02?1:0);
   for(let x=0;x<SW;x++){const i=(y*SW+x)*4;const xr=Math.min(SW-1,Math.max(0,x-2+jit)),xb=Math.min(SW-1,Math.max(0,x+1+jit)),xg=Math.min(SW-1,Math.max(0,x+jit));
    d[i]=o[(y*SW+xr)*4];d[i+1]=o[(y*SW+xg)*4+1];d[i+2]=o[(y*SW+xb)*4+2];if(inB){const nz=Math.random()*90;d[i]+=nz;d[i+1]+=nz;d[i+2]+=nz;}else if(y%2){d[i]*=.93;d[i+1]*=.93;d[i+2]*=.93;}}}}
 g.putImageData(id,0,0);}
function vhsOSD(){const blink=((TIME*1.2)|0)%2;txt('> PLAY',10,8,'#fff','#000');if(blink)txt('SP',SW-24,8,'#fff','#000');
 const dd=new Date();txt('NOV. 18 1994',10,SH-26,'#fff','#000');txt(todStr()+':'+String((TIME*7|0)%60).padStart(2,'0'),10,SH-16,'#fff','#000');}
function applyFilter(){const f=state==='film'?'sepia':['none','crt','vhs','gb','sepia'][OPT.flt||0];crtSync(OPT.flt===1);
 g.setTransform(1,0,0,1,0,0);if(f==='gb'||f==='sepia'||f==='vhs')pxFilter(f);if(f==='vhs'&&state!=='film')vhsOSD();if(state==='film')filmGrain();}
/* --- hver frame: musik + filtre + kommentar-bobler (via padMsgDraw, som kaldes sidst) --- */
let _lt6=0;const _pmd6=padMsgDraw;padMsgDraw=function(dt){quipDraw(dt);_pmd6(dt);try{musTick();}catch(e){}applyFilter();};
Object.assign(UPD,{pause:pauseUpd6,team:teamUpd,slots:slotsUpd});Object.assign(DRW,{pause:pauseDraw6,team:teamDraw6,slots:slotsDraw,opts:optsDraw6});
/* --- kurtarma: eski kayitlarda (harita degisti) oyuncu duvar/bina icinde dogarsa en yakin bos kareye tasi --- */
function unstick(){if(!MAP)return;const free=(tx,ty)=>tx>=0&&ty>=0&&tx<MW&&ty<MH&&!blocked(tx*16,ty*16);
 const sx=Math.round(S.x/16),sy=Math.round(S.y/16);if(!blocked(S.x,S.y))return;
 const seen=new Set([sx+','+sy]),q=[[sx,sy]];while(q.length){const [x,y]=q.shift();if(free(x,y)){S.x=x*16;S.y=y*16;return;}
  for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,k=nx+','+ny;if(nx<-1||ny<-1||nx>MW||ny>MH||seen.has(k))continue;seen.add(k);q.push([nx,ny]);}}
 const d=MAPDEF[MAPID];const p=d&&(d.st||d.spawn);if(p){S.x=p[0]*16;S.y=p[1]*16;}}
const _start6=start;start=function(){if(!MAPS[S.map])S.map='nyhavn';_start6();unstick();camUpd();S.mapv=2;};
const _setMap7=setMap;setMap=function(id,tx,ty,dir){_setMap7(id,tx,ty,dir);unstick();};
