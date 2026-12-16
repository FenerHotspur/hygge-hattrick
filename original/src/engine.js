/* ===== HYGGE HATTRICK - motor: ekran, girdi, font, ses, dil ===== */
const SW=256,SH=224,TS=16;
const cv=document.getElementById('c'),g=cv.getContext('2d');g.imageSmoothingEnabled=false;
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
/* --- dil: metinler kodda degil, lang/*.json sozluklerinde --- */
const LANGS={da:/*LANG_DA*/,en:/*LANG_EN*/,tr:/*LANG_TR*/};const LANGL=['da','en','tr'];function nextLang(){return LANGL[(LANGL.indexOf(LANG)+1)%LANGL.length];}
let LANG=LS.get('hh_lang','da');if(!LANGS[LANG])LANG='da';
const T=k=>(LANGS[LANG][k]!=null?LANGS[LANG][k]:(LANG==='tr'&&LANGS.en[k]!=null?LANGS.en[k]:(LANGS.da[k]!=null?LANGS.da[k]:'#'+k)));
function setLang(l){LANG=l;LS.set('hh_lang',l);document.documentElement.lang=l;const b=document.getElementById('bLang');if(b)b.textContent=l.toUpperCase();}
/* --- font: 5x7, buyuk harf, Danca ÆØÅ dahil --- */
const FONT=/*FONT*/;
const up=s=>String(s).toLocaleUpperCase(LANG==='da'?'da-DK':LANG==='tr'?'tr-TR':'en-US');
function txtW(s){return up(s).length*6-1;}
function txt(s,x,y,c,sh){s=up(s);x=Math.round(x);y=Math.round(y);const dr=(x0,y0,col)=>{g.fillStyle=col;let xx=x0;for(const ch of s){const gl=FONT[ch];if(gl)for(let r=0;r<gl.length;r++){const b=gl[r];for(let k=0;k<5;k++)if(b&(16>>k))g.fillRect(xx+k,y0+r-(gl.length-7),1,1);}xx+=6;}};
 if(sh!==0)dr(x+1,y+1,sh||'#10142a');dr(x,y,c||'#fff');}
function txtC(s,y,c,sh){txt(s,(SW-txtW(s))/2,y,c,sh);}
function wrap(s,w){const out=[];let line='';for(const word of String(s).split(' ')){const t=line?line+' '+word:word;if(txtW(t)>w&&line){out.push(line);line=word;}else line=t;}if(line)out.push(line);return out;}
/* --- 16-bit panel (SNES RPG kutusu) --- */
function panel(x,y,w,h){g.fillStyle='#0b1030';g.fillRect(x,y,w,h);const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,'#2b4fb8');gr.addColorStop(1,'#13226a');g.fillStyle=gr;g.fillRect(x+2,y+2,w-4,h-4);
 g.fillStyle='#e8ecff';g.fillRect(x+1,y+1,w-2,1);g.fillRect(x+1,y+h-2,w-2,1);g.fillRect(x+1,y+1,1,h-2);g.fillRect(x+w-2,y+1,1,h-2);g.fillStyle='#8fa4e8';g.fillRect(x+2,y+2,w-4,1);g.fillRect(x+2,y+2,1,h-4);}
/* --- girdi --- */
const KEYS={arrowleft:'l',arrowright:'r',arrowup:'u',arrowdown:'d',a:'l',d:'r',w:'u',s:'d',z:'a',j:'a',' ':'a',x:'b',k:'b',enter:'st',shift:'se',l:'lang',f:'fs',m:'snd'};
const HOLD={},PRESS={};
function kd(k){if(!HOLD[k])PRESS[k]=1;HOLD[k]=1;audioInit();}
function ku(k){HOLD[k]=0;}
addEventListener('keydown',e=>{const k=KEYS[e.key.toLowerCase()];if(k){e.preventDefault();kd(k);}});
addEventListener('keyup',e=>{const k=KEYS[e.key.toLowerCase()];if(k)ku(k);});
const P=k=>!!PRESS[k],Hd=k=>!!HOLD[k];
function eat(){for(const k in PRESS)PRESS[k]=0;}
/* --- oyun kolu: standart esleme, analog cubuk, titresim, takilinca dokunmatik pad gizlenir --- */
let padPrev={},PADON=false,PADNAME='',padIdle=0;
const PADMAP={0:'a',1:'b',2:'b',3:'st',4:'lang',5:'se',8:'se',9:'st',12:'u',13:'d',14:'l',15:'r'};
function padSet(on,name){if(on===PADON)return;PADON=on;PADNAME=name||'';document.body.classList.toggle('gp',on);dispatchEvent(new Event('resize'));if(typeof onPad==='function')onPad(on);}
addEventListener('gamepadconnected',e=>{padSet(true,e.gamepad&&e.gamepad.id);});
addEventListener('gamepaddisconnected',()=>{const any=navigator.getGamepads&&[...navigator.getGamepads()].some(x=>x);if(!any){padSet(false);for(const k in padPrev)if(padPrev[k])ku(k);padPrev={};}});
function padPoll(){if(!navigator.getGamepads)return;const pads=[...navigator.getGamepads()].filter(x=>x&&x.connected!==false);if(!pads.length)return;const gp=pads[0];if(!PADON)padSet(true,gp.id);
 const b=i=>gp.buttons[i]&&(gp.buttons[i].pressed||gp.buttons[i].value>.5);const ax=gp.axes||[0,0],DZ=.45;const st={};
 for(const i in PADMAP){if(b(+i))st[PADMAP[i]]=1;}
 if(ax[0]<-DZ)st.l=1;if(ax[0]>DZ)st.r=1;if(ax[1]<-DZ)st.u=1;if(ax[1]>DZ)st.d=1;
 for(const k of ['a','b','st','se','lang','u','d','l','r']){if(st[k]&&!padPrev[k])kd(k);if(!st[k]&&padPrev[k])ku(k);}padPrev=st;}
/* titresim: kol + telefon (APK icinde Android koprusu) */
let RUMBLE=LS.get('hh_rumble',1);
function rumble(str,ms){if(!RUMBLE)return;try{const gp=navigator.getGamepads&&[...navigator.getGamepads()].find(x=>x);const va=gp&&gp.vibrationActuator;if(va&&va.playEffect)va.playEffect('dual-rumble',{duration:ms,strongMagnitude:Math.min(1,str),weakMagnitude:Math.min(1,str*.6)});else if(window.HHAndroid&&HHAndroid.vibrate)HHAndroid.vibrate(ms|0);else if(navigator.vibrate&&!PADON&&matchMedia('(pointer:coarse)').matches)navigator.vibrate(ms|0);}catch(e){}}
/* APK icinden gelen tuslar (Android oyun kolu / klavye) */
window.HHpad={kd:k=>{kd(k);if(!PADON)padSet(true,'android');},ku:k=>ku(k),off:()=>padSet(false)};
document.querySelectorAll('[data-k]').forEach(el=>{const k=el.dataset.k;const on=e=>{e.preventDefault();kd(k);el.classList.add('on');},off=e=>{e.preventDefault();ku(k);el.classList.remove('on');};
 el.addEventListener('touchstart',on,{passive:false});el.addEventListener('touchend',off,{passive:false});el.addEventListener('touchcancel',off,{passive:false});el.addEventListener('mousedown',on);el.addEventListener('mouseup',off);el.addEventListener('mouseleave',off);});
/* --- SNES tarzi dokunmatik yon tusu: dokunulan noktaya gore 8 yon --- */
(()=>{const dp=document.getElementById('dpad');if(!dp)return;const cr=dp.querySelector('.cross');let cur={};
 const set=n=>{for(const k of ['l','r','u','d']){if(n[k]&&!cur[k])kd(k);if(!n[k]&&cur[k])ku(k);}cur=n;cr.classList.toggle('on',Object.values(n).some(v=>v));};
 const mv=e=>{e.preventDefault();const t=e.touches?e.touches[0]:e;if(!t){set({});return;}const r=dp.getBoundingClientRect(),x=t.clientX-r.left-r.width/2,y=t.clientY-r.top-r.height/2;
  if(Math.hypot(x,y)<r.width*.1){set({});return;}const a=Math.atan2(y,x),s8=Math.round(a/(Math.PI/4));const n={r:[-1,0,1].includes(s8),d:[1,2,3].includes(s8),l:[3,4,-4,-3].includes(s8),u:[-3,-2,-1].includes(s8)};set(n);};
 dp.addEventListener('touchstart',mv,{passive:false});dp.addEventListener('touchmove',mv,{passive:false});dp.addEventListener('touchend',e=>{e.preventDefault();set({});},{passive:false});dp.addEventListener('touchcancel',()=>set({}));
 let md=0;dp.addEventListener('mousedown',e=>{md=1;mv(e);});addEventListener('mousemove',e=>{if(md)mv(e);});addEventListener('mouseup',()=>{if(md){md=0;set({});}});
 const rf=document.getElementById('rFs');if(rf){rf.addEventListener('touchstart',e=>{e.preventDefault();rf.classList.add('on');fullscreen();},{passive:false});rf.addEventListener('touchend',()=>rf.classList.remove('on'));rf.addEventListener('click',fullscreen);}})();
/* --- ses: basit chip sesleri (muzik Parti 5) --- */
let AC=null,SND=LS.get('hh_snd',1);
function audioInit(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();}
function beep(f,d,type,v){if(!AC||!SND)return;const o=AC.createOscillator(),gn=AC.createGain();o.type=type||'square';o.frequency.value=f;gn.gain.value=v||.05;gn.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+d);o.connect(gn).connect(AC.destination);o.start();o.stop(AC.currentTime+d);}
const SFX={sel:()=>beep(880,.06),ok:()=>{beep(660,.06);setTimeout(()=>beep(990,.08),60);},txt:()=>beep(1400,.02,'square',.02),coin:()=>{beep(988,.06);setTimeout(()=>beep(1319,.12),70);},quest:()=>{[523,659,784,1047].forEach((f,i)=>setTimeout(()=>beep(f,.12,'square',.05),i*90));},no:()=>beep(160,.15,'sawtooth',.05),bell:()=>{beep(1760,.08,'triangle',.06);setTimeout(()=>beep(1760,.08,'triangle',.06),120);}};
/* --- tam ekran --- */
function fullscreen(){const el=document.documentElement;try{if(document.fullscreenElement)document.exitFullscreen();else (el.requestFullscreen||el.webkitRequestFullscreen).call(el);}catch(e){}}
