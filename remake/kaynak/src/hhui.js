/* ===== HH arayuz uzerine yazilanlar: HUD, duraklat (lig tablosu), harita, baslik, son ===== */
function questText(){const q=S.q;if(q===4)return T('q4',Object.keys(S.won).length);if(q===6){if(!S.lg)return T('q6x');if(lgDone())return T(lgTop2()?'q6f':'q6x');return T('q6',T(TEAMS[lgNext()].name),S.lg.r+1);}return T('q'+Math.min(7,q));}
function questTarget(){const q=S.q;const n=id=>{const o=NPCS.find(x=>x.id===id);return o?{x:o.x/16,y:o.y/16}:null;};
 if(q===0||q===2||q===5)return n('holm');if(q===1)return n('baker');if(q===3)return n('cap_haven');
 if(q===4){for(const [t,id] of [['valby','cap_valby'],['frb','cap_frb'],['nor','yasmin'],['fri','frode']])if(!S.won[t])return n(id);}
 if(q===6){if(lgDone())return lgTop2()?n('krag'):n('holm');const t=lgNext();return n({haven:'cap_haven',valby:'cap_valby',frb:'cap_frb',nor:'yasmin',fri:'frode'}[t]);}return null;}
function hudDraw(dt){const k=US,W=ui.width,H=ui.height;FS=Math.max(1,Math.round(k));
 QFLASH=Math.max(0,QFLASH-dt);const qy=8*k;const qs=questText();const qw=tw(qs)+14*k;
 u.fillStyle=QFLASH>0?`rgba(255,227,110,${.25+QFLASH*.3})`:'rgba(20,27,27,.55)';u.fillRect(6*k,qy-2*k,qw,12*k);u.fillStyle='#e8c440';u.fillRect(6*k,qy-2*k,2*k,12*k);tx(qs,12*k,qy+1*k);
 // pusula oku: hedef
 const qt=questTarget();if(qt&&state==='play'){const dx=qt.x*16-PL.x,dy=qt.y*16-PL.y,d=Math.hypot(dx,dy);if(d>140){const a=Math.atan2(dy,dx);const ax=6*k+qw+10*k,ay=qy+4*k;u.save();u.translate(ax,ay);u.rotate(a);u.fillStyle='#ffe36e';u.beginPath();u.moveTo(6*k,0);u.lineTo(-4*k,-4*k);u.lineTo(-2*k,0);u.lineTo(-4*k,4*k);u.fill();u.restore();tx(Math.round(d/16)+'m',ax+9*k,qy+1*k,{c:'#c8c2b4'});}}
 // sag ust: semt + saat + para
 const ds=T(district(Math.floor(PL.x/16),Math.floor(PL.y/16)));const hh=Math.floor(((S.time%480)/480*24+6)%24),mm=Math.floor(((S.time%20)/20)*6)*10;const clk=(hh<10?'0':'')+hh+':'+(mm<10?'0':'')+mm;
 const top=ds+'  ·  '+clk;const ew=tw(top)+16*k;u.fillStyle='rgba(40,90,140,.82)';u.fillRect(W-ew-8*k,7*k,ew,13*k);u.fillStyle='#141b1b';u.fillRect(W-ew-8*k,20*k,ew,k);tx(top,W-ew,10*k,{c:'#fff'});
 const mon=S.dkk+' kr';const mw=tw(mon)+14*k;u.fillStyle='rgba(20,27,27,.6)';u.fillRect(W-mw-8*k,23*k,mw,12*k);tx(mon,W-mw-1*k,26*k,{c:'#ffe36e'});
 if(state==='play'&&!document.body.classList.contains('touch')){let hx=W-8*k;const hs=[];const c=contextA();if(c)hs.push(['a',c]);hs.push(['b',T('h_sprint')]);hs.push(['se',T('h_map')]);
  for(const [b,l] of hs.reverse()){const w=tw(l)+26*k;hx-=w;hint(b,l,hx,H-17*k);}}
 if(TIPT>0){TIPT-=dt;const s=T(TIP,Object.keys(S.stickers).length,MAPDATA.stickers.length);u.globalAlpha=Math.min(1,TIPT);const w=tw(s)+16*k;u.fillStyle='rgba(20,27,27,.75)';u.fillRect(W/2-w/2,44*k,w,13*k);tx(s,W/2,47*k,{al:'c',c:'#ffe36e'});u.globalAlpha=1;}}
function contextA(){const f=frontPoint(14);for(const n of NPCS){if(n.hidden&&n.hidden())continue;if(Math.hypot(n.x-f.x,n.y-f.y)<17)return T('h_talk');}
 for(const o of OBJS){if(!o.d.talk||!objHere(o))continue;if(Math.abs(o.x-f.x)>340||Math.abs(o.y-f.y)>270)continue;const fr=footRect(o)||{x:o.x,y:o.y,w:64,h:28};if(f.x>fr.x-8&&f.x<fr.x+fr.w+8&&f.y>fr.y-8&&f.y<fr.y+fr.h+8)return T(o.t==='station'?'h_train':'h_look');}return null;}
function worldUi(cx,cy,dt){const fx=ui.width/VW,fy=ui.height/VH;const show=S.stam<S.stamMax-0.5||PL.exh;STW.a+=((show?1:0)-STW.a)*Math.min(1,dt*(show?10:2));
 if(STW.a>.02){const x=(PL.x-cx+11)*fx,y=(PL.y-cy-22)*fy,r=6.5*US;u.globalAlpha=STW.a;u.lineWidth=2.6*US;u.strokeStyle='rgba(20,27,27,.7)';u.beginPath();u.arc(x,y,r,0,7);u.stroke();
  const p=S.stam/S.stamMax;u.lineWidth=1.8*US;u.strokeStyle=PL.exh?(Math.sin(S.time*20)>0?'#ff5040':'#c03020'):p<.25?'#ffb040':'#7ee068';u.beginPath();u.arc(x,y,r,-Math.PI/2,-Math.PI/2+p*Math.PI*2);u.stroke();u.globalAlpha=1;}
 for(const p of POPS){u.globalAlpha=Math.min(1,p.t*2);tx(p.txt,(p.x-cx)*fx,(p.y-cy)*fy,{al:'c',c:p.c});u.globalAlpha=1;}
 const qt=questTarget();for(const n of NPCS){if(n.ped||(n.hidden&&n.hidden()))continue;if(n.x<cx||n.x>cx+VW||n.y<cy||n.y>cy+VH)continue;const isT=qt&&Math.abs(qt.x*16-n.x)<2&&Math.abs(qt.y*16-n.y)<2;
  if(isT)tx('!',(n.x-cx)*fx,(n.y-cy-26+Math.sin(S.time*4)*1.5)*fy,{al:'c',c:'#ffe36e',sc:1.6});
  if(Math.hypot(PL.x-n.x,PL.y-n.y)<60&&!isT){const nm=n.id.startsWith('cap_')||n.img==='captain'?T('nm_captain'):T('nm_'+n.id);u.globalAlpha=.85;tx(nm,(n.x-cx)*fx,(n.y-cy-24)*fy,{al:'c',c:'#cfe6f6'});u.globalAlpha=1;}}}
/* --- duraklat: solda ayarlar, sagda Hyggeligaen + kadro --- */
const PIT2=['m_resume','m_map','m_lang','m_music','m_sfx','m_full','m_title'];
function pauseUpd(){if(P('u')){PM.i=(PM.i+PIT2.length-1)%PIT2.length;SFX.sel();}if(P('d')){PM.i=(PM.i+1)%PIT2.length;SFX.sel();}
 const it=PIT2[PM.i];const lr=P('l')?-1:P('r')?1:0;
 if(it==='m_lang'&&(lr||P('a'))){const i=LANGL.indexOf(LANG);setLang(LANGL[(i+(lr||1)+3)%3]);SFX.ok();}
 if(it==='m_music'&&lr){MUS.vol=Math.max(0,Math.min(1,Math.round((MUS.vol+lr*.1)*10)/10));LS.set('hhr_mus',MUS.vol);SFX.sel();}
 if(it==='m_sfx'&&lr){SFXV=Math.max(0,Math.min(1,Math.round((SFXV+lr*.1)*10)/10));LS.set('hhr_sfx',SFXV);SFX.sel();}
 if(P('a')){if(it==='m_resume'){state='play';}else if(it==='m_map'){state='map';}else if(it==='m_full')toggleFull();else if(it==='m_title'){save();state='title';TM.i=0;}SFX.ok();}
 if(P('st')||P('b')){state='play';SFX.sel();}}
function pauseDraw(){const k=US,W=ui.width,H=ui.height;FS=Math.max(1,Math.round(k));u.fillStyle='rgba(10,14,20,.55)';u.fillRect(0,0,W,H);
 const pw=Math.min(W-20*k,440*k),ph=200*k,px=W/2-pw/2,py=H/2-ph/2;panel(px,py,pw,ph);tx(T('paused'),px+16*k,py+10*k,{c:'#e8c440',sc:2});
 const lx=px+16*k,col=px+pw*.42;
 PIT2.forEach((it,i)=>{const y=py+38*k+i*18*k;const on=i===PM.i;if(on){u.fillStyle='rgba(232,196,64,.18)';u.fillRect(lx-6*k,y-4*k,col-lx-4*k,15*k);tx('→',lx-4*k,y,{c:'#e8c440'});}
  let s=T(it);if(it==='m_lang')s+=': '+{da:'DANSK',en:'ENGLISH',tr:'TÜRKÇE'}[LANG];tx(s,lx+8*k,y,{c:on?'#fff':'#c8c2b4'});
  if(it==='m_music')bar(lx+8*k+tw(s)+6*k,y,40*k,MUS.vol);if(it==='m_sfx')bar(lx+8*k+tw(s)+6*k,y,40*k,SFXV);});
 const ix=col+8*k;let iy=py+12*k;
 if(S.lg){tx(T('lg_title')+(S.lgSeason?' · '+(S.lgSeason+1):''),ix,iy,{c:'#e8c440'});iy+=14*k;tx(T('lg_head'),ix,iy,{c:'#9aa0aa'});iy+=12*k;
  lgSort().forEach(([t,r],i)=>{const us=t==='us';const nm=T(TEAMS[t].name);tx((i+1)+'. '+nm,ix,iy,{c:us?'#ffe36e':'#e8dcc0'});tx(r.p+'  '+(r.gf-r.ga>=0?'+':'')+(r.gf-r.ga)+'  '+r.pts,px+pw-14*k,iy,{al:'r',c:us?'#ffe36e':'#e8dcc0'});iy+=12*k;});iy+=6*k;}
 else{tx(T('m_tour'),ix,iy,{c:'#e8c440'});iy+=14*k;for(const t of ['valby','frb','nor','fri']){tx((S.won[t]?'★ ':'· ')+T(TEAMS[t].name),ix,iy,{c:S.won[t]?'#7ee068':'#c8c2b4'});iy+=12*k;}iy+=6*k;}
 tx(T('m_squad'),ix,iy,{c:'#e8c440'});iy+=13*k;tx(S.lineup.map(i=>T('nm_'+i)).join(', '),ix,iy,{c:'#cfe6f6'});iy+=13*k;
 tx(T('m_stickers')+': '+Object.keys(S.stickers).length+'/'+MAPDATA.stickers.length+'   ·   '+S.dkk+' kr',ix,iy,{c:'#e8dcc0'});
 let hx=px+pw-8*k;for(const [b,l] of [['b',T('h_back')],['a',T('h_ok')]]){const w=tw(l)+26*k;hx-=w;hint(b,l,hx,py+ph-14*k);}}
/* --- harita: tum sehir --- */
function mapDraw(){const k=US,W=ui.width,H=ui.height;FS=Math.max(1,Math.round(k));u.fillStyle='rgba(10,14,20,.75)';u.fillRect(0,0,W,H);
 const sc=Math.min((W-50*k)/(MW*16),(H-60*k)/(MH*16));const mw=MW*16*sc,mh=MH*16*sc,mx=W/2-mw/2,my=H/2-mh/2+10*k;panel(mx-5*k,my-5*k,mw+10*k,mh+10*k);
 u.imageSmoothingEnabled=true;u.drawImage(GROUND.now,mx,my,mw,mh);
 for(const o of OBJS){if(o.t==='bld'){u.fillStyle=ROOF[o.b.roof][0];u.fillRect(mx+o.x*sc,my+o.y*sc,o.b.w*16*sc,o.b.h*16*sc);}else if(o.d.lm&&o.t!=='sticker'){const im=objImg(o);if(im)u.drawImage(im,mx+o.x*sc,my+o.y*sc,im.width*sc,im.height*sc);}}
 u.imageSmoothingEnabled=false;
 const lab=[['dist_valby',20,40],['dist_frb',70,100],['dist_nor',110,12],['dist_city',138,52],['dist_chv',196,72],['dist_christiania',214,132],['dist_holmen',205,40]];
 for(const [kk,x,y] of lab)tx(T(kk),mx+x*16*sc,my+y*16*sc,{al:'c',c:'#fff'});
 for(const s of MAPDATA.stations){if(!S.stations[s.id])continue;const x=mx+s.x*16*sc,y=my+s.y*16*sc;u.fillStyle='#c8102e';u.beginPath();u.arc(x,y,4*k,0,7);u.fill();}
 for(const v of MAPDATA.venues){const x=mx+(v.x+v.w/2)*16*sc,y=my+(v.y+v.h/2)*16*sc;u.fillStyle='#141b1b';u.beginPath();u.arc(x,y,4.5*k,0,7);u.fill();u.fillStyle='#fff';u.beginPath();u.arc(x,y,3.2*k,0,7);u.fill();u.fillStyle='#141b1b';u.fillRect(x-k,y-k,2*k,2*k);}
 const qt=questTarget();if(qt&&Math.sin(S.time*6)>-.3)tx('★',mx+qt.x*16*sc,my+qt.y*16*sc-6*k,{al:'c',c:'#ffe36e',sc:1.5});
 const px=mx+PL.x*sc,py=my+PL.y*sc;u.fillStyle='#141b1b';u.beginPath();u.arc(px,py,5*k,0,7);u.fill();u.fillStyle='#3a8ae8';u.beginPath();u.arc(px,py,3.5*k,0,7);u.fill();
 tx(T('m_mapt'),W/2,my-18*k,{al:'c',c:'#e8c440',sc:1.5});hint('b',T('h_back'),W-tw(T('h_back'))-36*k,H-18*k);}
/* --- baslik --- */
function titleItems(){const a=[];if(LS.get('hhr_save',null))a.push('t_continue');a.push('t_new','t_lang');return a;}
function titleUpd(dt){TM.t+=dt;const it=titleItems();if(P('u')){TM.i=(TM.i+it.length-1)%it.length;TM.warn=false;SFX.sel();}if(P('d')){TM.i=(TM.i+1)%it.length;TM.warn=false;SFX.sel();}
 const c=it[TM.i];if(c==='t_lang'&&(P('l')||P('r')||P('a'))){const i=LANGL.indexOf(LANG);setLang(LANGL[(i+(P('l')?-1:1)+3)%3]);SFX.ok();return;}
 if(P('a')||P('st')){if(c==='t_continue'){load();SFX.ok();}else if(c==='t_new'){if(LS.get('hhr_save',null)&&!TM.warn){TM.warn=true;SFX.no();return;}newGame();SFX.ok();}}}
function titleDraw(){const k=US,W=ui.width,H=ui.height;FS=Math.max(1,Math.round(k));u.globalAlpha=Math.min(1,TM.t/1.2);
 tx('HYGGE',W/2,H*.16,{al:'c',c:'#f4f1e8',sc:5,shc:'#2a1a40'});tx('HATTRICK',W/2,H*.16+34*k,{al:'c',c:'#e0523f',sc:5,shc:'#2a1a40'});
 tx(T('title_sub'),W/2,H*.16+70*k,{al:'c',c:'#ffe36e',sc:1.2});
 const it=titleItems();it.forEach((c,i)=>{const y=H*.6+i*18*k,on=i===TM.i;let s=T(c);if(c==='t_lang')s='← '+s+' →';if(on){const w=tw(s)+30*k;u.fillStyle='rgba(20,27,27,.6)';u.fillRect(W/2-w/2,y-4*k,w,16*k);}tx(s,W/2,y,{al:'c',c:on?'#ffe36e':'#e8dcc0'});});
 if(TM.warn)tx(T('t_newwarn'),W/2,H*.6+it.length*18*k+6*k,{al:'c',c:'#ff8080'});u.globalAlpha=1;tx(T('cred'),W/2,H-14*k,{al:'c',c:'#9aa0aa'});tx('v0.1',8*k,8*k,{c:'#6a7080'});}
function endUpd(dt){END.t+=dt;if(END.t>6&&(P('a')||P('st'))){state='play';musMode='city';save();tip('end5',6);}}
function endDraw(){const k=US,W=ui.width,H=ui.height;FS=Math.max(1,Math.round(k));const a=Math.min(1,END.t/1.5);u.fillStyle=`rgba(8,10,16,${a*.9})`;u.fillRect(0,0,W,H);
 ['end1','end2','end3'].forEach((s,i)=>{u.globalAlpha=Math.max(0,Math.min(1,END.t-1-i*1.2));tx(T(s),W/2,H*.26+i*20*k,{al:'c',c:'#e8dcc0',sc:1.2});});
 u.globalAlpha=Math.max(0,Math.min(1,END.t-4.6));tx(T('end4'),W/2,H*.55,{al:'c',c:'#ffe36e',sc:3});tx(T('cred'),W/2,H*.7,{al:'c',c:'#9aa0aa'});
 if(END.t>6&&Math.sin(END.t*4)>0)tx(T('t_press'),W/2,H*.82,{al:'c'});u.globalAlpha=1;
 if(END.t>1)for(let i=0;i<3;i++)if(Math.random()<.5)PARTS.push({x:PL.x+(Math.random()-.5)*VW,y:PL.y-VH/2,vx:(Math.random()-.5)*30,vy:40,t:3,c:['#ffe36e','#e0523f','#3a8ae8','#fff'][i]});}
