/* ===== DALGA 4: hikaye, kotu karakter, ara sahneler, ayarlar ===== */
/* --- ayarlar (erisilebilirlik) --- */
const OPT=Object.assign({diff:1,txt:1,cb:0,shake:1},LS.get('hh_opt',{}));
const _shake=shake;shake=function(m,t){if(OPT.shake)_shake(m,t);};
/* --- coklu konusmaci sahne --- */
PALS.krag={sk:'#e8c4a8',hr:'#2a2a33',tc:'#2b2b33',st:'#c8102e',pt:'#2b2b33',sh:'#111'};
function scene(lines,done){const keys=lines.map(l=>l[1]);DLG={name:lines[0][0],keys,i:0,ch:0,done,pal:lines[0][2],lines,cine:1};}
function spk(id){const m={coach:['npc_coach',PALS.coach],krag:['npc_krag',PALS.krag],hero:['npc_hero',PALS.hero],mads:['npc_mads',PALS.keeper],freja:['npc_freja',PALS.freja],oskar:['npc_oskar',PALS.oskar],sami:['npc_sami',PALS.sami]};return m[id];}
function sc(arr){return arr.map(([who,k])=>{const s=spk(who);return [s[0],k,s[1]];});}
const STORY={
 krag_intro:sc([['krag','st_krag1'],['coach','st_krag2'],['krag','st_krag3'],['hero','st_krag4'],['krag','st_krag5']]),
 mads:sc([['mads','st_mads1'],['hero','st_mads2'],['mads','st_mads3']]),
 freja:sc([['freja','st_freja1'],['freja','st_freja2'],['hero','st_freja3']]),
 oskar:sc([['oskar','st_oskar1'],['oskar','st_oskar2']]),
 sami:sc([['krag','st_sami1'],['sami','st_sami2'],['krag','st_sami3'],['sami','st_sami4']]),
 krag_end:sc([['krag','st_kend1'],['coach','st_kend2'],['krag','st_kend3'],['hero','st_kend4']])};
const REWARD={mads:['mads','kpr'],freja:['freja','afl'],oskar:['oskar','udh'],sami:['sami','skud']};
function playStory(k){if((S.story||[]).includes(k))return false;S.story=(S.story||[]).concat(k);scene(STORY[k],()=>{const r=REWARD[k];if(r){S.arc=S.arc||{};S.arc[r[0]]=r[1];toast('arc_'+k,'#ff9ad0');}SFX.quest();SAVE();});return true;}
// mac sonu hikaye kuyrugu
const _after=afterMatch;
afterMatch=function(Mx,res){_after&&_after(Mx,res);if(res!=='w')return;const q={panna:'krag_intro',valby:'mads',frederiksberg:'freja',lyngby:'sami',vestegnen:'krag_end'}[Mx.key];S.pendingStory=q;if(Mx.key==='lyngby'&&!(S.story||[]).includes('oskar'))S.pendingStory2='oskar';};
function storyCheck(){if(DLG||state!=='world')return;if(S.pendingStory){const k=S.pendingStory;S.pendingStory=null;playStory(k);return;}if(S.pendingStory2){const k=S.pendingStory2;S.pendingStory2=null;playStory(k);}}
// hikaye odulleri statlara
const _stats2=stats;stats=function(id){const b=_stats2(id);if(S.arc&&S.arc[id])b[S.arc[id]]+=1;return b;};
// zorluk: rakip seviyesi
const _mk=mkPl;mkPl=function(id,team,i,n,opp){if(team===1){const o=Object.assign({},opp,{lv:opp.lv+(OPT.diff-1)});return _mk(id,team,i,n,o);}return _mk(id,team,i,n,opp);};
const _qte=qte;qte=function(cb){_qte(cb);M.qte.d=OPT.diff===0?1:OPT.diff===2?.62:.75;};
// Krag Nyhavn'da (turnuva sirasinda)
NPCM.nyhavn.push({id:'krag',x:33*16,y:18*16,dir:0,pal:PALS.krag,name:'npc_krag',hideUnless:()=>S.q>=7&&S.q<9});
function npcVisible(n){return !n.hideUnless||n.hideUnless();}
/* --- ayarlar ekrani --- */
let OPS=null;
function openOpts(from){OPS={sel:0,from};state='opts';eat();}
const OPTL=[['opt_diff','diff',['opt_easy','opt_normal','opt_hard']],['opt_txt','txt',['opt_slow','opt_normal','opt_fast']],['opt_cb','cb',['opt_off','opt_on']],['opt_shake','shake',['opt_off','opt_on']],['opt_rumble','rumble',['opt_off','opt_on']]];
OPT.rumble=RUMBLE;
function optsUpd(){const n=OPTL.length+1;if(P('u')){OPS.sel=(OPS.sel+n-1)%n;SFX.sel();}if(P('d')){OPS.sel=(OPS.sel+1)%n;SFX.sel();}
 if(OPS.sel<OPTL.length&&(P('l')||P('r')||P('a'))){const o=OPTL[OPS.sel];const len=o[2].length;OPT[o[1]]=(OPT[o[1]]+(P('l')?len-1:1))%len;LS.set('hh_opt',OPT);if(o[1]==='rumble'){RUMBLE=OPT.rumble;LS.set('hh_rumble',RUMBLE);rumble(.8,200);}SFX.sel();}
 else if((P('a')&&OPS.sel===OPTL.length)||P('b')||P('st')){state=OPS.from;SFX.sel();eat();}
 if(P('lang'))setLang(nextLang());}
function optsDraw(){if(OPS.from==='pause')worldDraw();else titleDraw();R('rgba(8,12,40,.65)',0,0,SW,SH);panel(16,34,224,160);txt(T('menu_opts'),26,48,'#ffe36e');
 OPTL.forEach((o,i)=>{const y=66+i*20,sel=OPS.sel===i;txt(T(o[0]),34,y,sel?'#ffe36e':'#fff',0);const v=T(o[2][OPT[o[1]]]);txt('< '+v+' >',226-txtW('< '+v+' >'),y,sel?'#ffe36e':'#8fd0ff',0);if(sel)txt('>',24,y,'#ffe36e',0);});
 const y=66+OPTL.length*20-4;txt(T('m_back'),34,y,OPS.sel===OPTL.length?'#ffe36e':'#fff',0);if(OPS.sel===OPTL.length)txt('>',24,y,'#ffe36e',0);txtC(T('opt_hint'),182,'#8fa4e8',0);}
/* kol takilinca/cikinca bildirim; cikinca oyunu duraklat */
let PADMSG=null;function onPad(on){PADMSG={k:on?'pad_on':'pad_off',t:2.5};if(!on&&state==='world'){state='pause';}if(!on&&state==='match'&&M&&M.phase==='run'){M.phase='run';}}
function padMsgDraw(dt){if(!PADMSG)return;PADMSG.t-=dt;if(PADMSG.t<=0){PADMSG=null;return;}const t=T(PADMSG.k),w=txtW(t)+30;panel((SW-w)/2,SH-40,w,16);R('#55536a',(SW-w)/2+6,SH-36,12,8);R('#d6303c',(SW-w)/2+14,SH-35,3,3);R('#efb81f',(SW-w)/2+11,SH-33,3,3);txt(t,(SW-w)/2+22,SH-36,'#fff',0);}
