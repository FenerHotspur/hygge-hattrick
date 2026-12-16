/* ===== DALGA 2: atmosfer, isik, hava, gecisler, detaylar, NPC rutinleri, portreler ===== */
/* --- gunun saati ve hava --- */
// S.tod: dakika (0-1440), S.day: gun sayaci, S.wx: 0 acik 1 yagmur 2 sis 3 kar
function todUpd(dt){S.tod=(S.tod==null?540:S.tod)+dt*2;if(S.tod>=1440){S.tod-=1440;S.day=(S.day||0)+1;newWeather();}}
function newWeather(){const r=hsh(S.day||0,77)%100;S.wx=r<55?0:r<75?1:r<88?2:3;}
function todStr(){const m=Math.floor(S.tod||540);return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');}
function nightK(){const h=(S.tod||540)/60;if(h>=21||h<5)return 1;if(h>=18)return (h-18)/3;if(h<7)return 1-(h-5)/2;return 0;}
function duskK(){const h=(S.tod||540)/60;if(h>=16.5&&h<20.5)return Math.sin((h-16.5)/4*Math.PI);if(h>=5&&h<7.5)return Math.sin((h-5)/2.5*Math.PI)*.6;return 0;}
let LIGHTS=[];
function lightAt(x,y,r,c){LIGHTS.push({x,y,r,c});}
const isNight=()=>nightK()>.35;
/* --- atmosfer katmani (dunya cizildikten sonra) --- */
const RAIN=[],SNOW=[];for(let i=0;i<90;i++){RAIN.push({x:Math.random()*SW,y:Math.random()*SH,v:180+Math.random()*80});SNOW.push({x:Math.random()*SW,y:Math.random()*SH,v:12+Math.random()*16,w:Math.random()*6});}
function atmosDraw(indoor,noNight){
 if(indoor){LIGHTS=[];return;}
 const nk=noNight?0:nightK(),dk=noNight?0:duskK(),wx=S.wx||0;
 if(dk>0){g.fillStyle=`rgba(255,140,60,${.18*dk})`;g.fillRect(0,0,SW,SH);}
 if(wx===1){g.fillStyle='rgba(40,50,80,.22)';g.fillRect(0,0,SW,SH);}
 if(wx===3){g.fillStyle='rgba(220,230,255,.12)';g.fillRect(0,0,SW,SH);}
 if(nk>0){g.fillStyle=`rgba(10,16,48,${.55*nk})`;g.fillRect(0,0,SW,SH);
  g.globalCompositeOperation='lighter';for(const l of LIGHTS){const gr=g.createRadialGradient(l.x,l.y,0,l.x,l.y,l.r);gr.addColorStop(0,l.c.replace('A',(.55*nk).toFixed(2)));gr.addColorStop(1,l.c.replace('A','0'));g.fillStyle=gr;g.fillRect(l.x-l.r,l.y-l.r,l.r*2,l.r*2);}g.globalCompositeOperation='source-over';}
 LIGHTS=[];
 const dt=1/60;
 if(wx===1){g.strokeStyle='rgba(180,200,240,.55)';g.lineWidth=1;g.beginPath();for(const d of RAIN){d.y+=d.v*dt;d.x-=d.v*dt*.25;if(d.y>SH){d.y=-8;d.x=Math.random()*(SW+40);}g.moveTo(d.x,d.y);g.lineTo(d.x+2,d.y-7);}g.stroke();
  for(let i=0;i<6;i++){const t=(TIME*3+i*.37)%1;R(`rgba(200,220,255,${.5*(1-t)})`,(hsh(i,(TIME*3+i*.37)|0)%SW),(hsh(i+9,(TIME*3+i*.37)|0)%SH),2+t*6,1);}}
 if(wx===2){for(let i=0;i<5;i++){const y=30+i*42,x=((TIME*6*(i%2?1:-1)+i*90)%(SW+160))-80;g.fillStyle='rgba(230,236,245,.18)';g.fillRect(x-60,y,SW,22);g.fillRect(x+40,y+8,SW,14);}g.fillStyle='rgba(220,226,236,.18)';g.fillRect(0,0,SW,SH);}
 if(wx===3){for(const f of SNOW){f.y+=f.v*dt;f.x+=Math.sin(TIME+f.w)*.3;if(f.y>SH){f.y=-4;f.x=Math.random()*SW;}R('#f4f8ff',f.x,f.y,(f.w>3)?2:1,(f.w>3)?2:1);}}
}
/* --- zemin gecisleri ve detay katmani --- */
const PATHY=c=>c==='p'||c==='.'||c==='q'||c==='a'||c==='='||c==='l'||c==='k'||c==='u';
const GRASSY=c=>c==='g'||c==='t'||c==='B'||c==='F'||c==='P'||c==='X'||c==='Q';
function edgeDeco(c,x,y,px,py,h){
 if(GRASSY(c)){ // cimin yol tarafinda yumusak kenar
  const u=nb(x,y-1),d=nb(x,y+1),l=nb(x-1,y),r=nb(x+1,y);
  if(PATHY(u)){for(let i=0;i<16;i+=2)R(((h>>i)&1)?'#3f8730':'#6cb852',px+i,py,2,1+((h>>(i+1))&1));}
  if(PATHY(d)){R('#3f8730',px,py+15,16,1);for(let i=1;i<16;i+=3)R('#6cb852',px+i,py+14-((h>>i)&1),1,2);}
  if(PATHY(l)){for(let i=0;i<16;i+=2)R(((h>>i)&1)?'#3f8730':'#6cb852',px,py+i,1+((h>>(i+2))&1),2);}
  if(PATHY(r)){for(let i=0;i<16;i+=2)R(((h>>i)&1)?'#3f8730':'#6cb852',px+15-((h>>(i+2))&1),py+i,1+((h>>(i+2))&1),2);}
 }
 if((c==='.'||c==='q'||c==='p')){ // detaylar
  const k=h%41;
  if(k===3){R('#6b675c',px+3,py+9,7,1);R('#6b675c',px+9,py+10,3,1);}                      // catlak
  else if(k===7&&c!=='p'){R('#5a5f66',px+4,py+4,8,8);R('#7a7f86',px+5,py+5,6,6);R('#5a5f66',px+6,py+7,4,1);} // rogar kapagi
  else if(k===11){R('#c8822a',px+5,py+6,2,1);R('#d9a441',px+10,py+11,2,1);R('#a8652a',px+2,py+12,1,1);} // yapraklar
  else if(k===13&&(S.wx===1)){R('rgba(140,170,210,.5)',px+2,py+8,10,4);}                  // su birikintisi
  if(c==='.'&&(nb(x,y-1)==='H'||nb(x,y-1)==='I'||nb(x,y-1)==='V')){
   const kk=h%7;if(kk===1){R('#7a4a26',px+2,py+1,5,5);R('#c8463a',px+2,py-1,2,2);R('#f0c838',px+5,py-1,2,2);R('#3f8730',px+3,py,3,2);}   // saksi
   else if(kk===4){R('#2f6b3a',px+9,py,5,8);R('#3d8a4a',px+9,py,5,2);}                                   // yesil cop kutusu
   else if(kk===5){g.strokeStyle='#222';g.lineWidth=1;g.beginPath();g.arc(px+4,py+6,3,0,7);g.arc(px+12,py+6,3,0,7);g.stroke();R('#1b5fae',px+4,py+4,8,1);R('#1b5fae',px+7,py+2,1,3);} // duvara dayali bisiklet
  }
 }
 // gece isiklari
 if(c==='l')lightAt(px+8,py-10,34,'rgba(255,220,140,A)');
 if((c==='H'||c==='I'||c==='V'||c==='A'||c==='Y')&&(h&3)&&isNight()&&nb(x,y-1)!==undefined)lightAt(px+8,py+8,10,'rgba(255,200,110,A)');
 if(c==='Q')lightAt(px+8,py-38,60,'rgba(255,255,220,A)');
 if(c==='s')lightAt(px+8,py+6,18,'rgba(255,240,200,A)');
}
/* --- NPC rutinleri: dolasma, etrafa bakma, sevinme --- */
const WANDER={kid:22,worker:30,hiker:28,villa:18,zoo:16,gard:20,granny:6,fan:10,fan2:10,sailor:0};
function npcRoutine(dt){for(const n of NPCS){if(n.bike||n.gone)continue;n.ox=n.ox??n.x;n.oy=n.oy??n.y;n.rt=(n.rt||Math.random()*3)-dt;
 const r=WANDER[n.id];
 if(n.rt<=0){n.rt=2+Math.random()*3;if(r==null){if(Math.random()<.4)n.dir=[0,1,2,0][(Math.random()*4)|0];continue;}
  if(r===0){n.dir=[0,1,2,3][(Math.random()*4)|0];continue;}
  if((n.id==='fan'||n.id==='fan2')&&Math.random()<.5){n.cheer=1.2;continue;}
  n.tx=n.ox+(Math.random()*2-1)*r;n.ty=n.oy+(Math.random()*2-1)*r*.6;}
 if(n.cheer>0)n.cheer-=dt;
 if(n.tx!=null&&!DLG){const dx=n.tx-n.x,dy=n.ty-n.y,d=Math.hypot(dx,dy);if(d<1){n.tx=null;n.walk=0;}else{const s=Math.min(d,22*dt),nx=n.x+dx/d*s,ny=n.y+dy/d*s;
  if(solidAt(nx+3,ny+12)||solidAt(nx+12,ny+15)||(Math.abs(nx-S.x)<12&&Math.abs(ny-S.y)<10)){n.tx=null;n.walk=0;}else{n.x=nx;n.y=ny;n.walk=(n.walk||0)+dt*8;n.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?1:2):(dy<0?3:0);}}}}}
/* --- portreler ve ifadeler --- */
function exprOf(t){if(/!$/.test(t.trim()))return 'happy';if(/\?$/.test(t.trim()))return 'ask';if(/\.\.\.|Desværre|sorry|tabt|lost/i.test(t))return 'sad';return 'calm';}
function portrait(x,y,pal,expr){panel(x,y,36,36);R('#5a8fd0',x+3,y+3,30,30);R('#79a8e0',x+3,y+3,30,10);const s=pal;
 g.save();g.beginPath();g.rect(x+3,y+3,30,30);g.clip();
 const X=x+6,Y=y+8;R(s.tc,X-2,Y+20,28,12);if(s.st)R(s.st,X+10,Y+20,4,12);if(s.st2)R(s.st2,X-2,Y+24,28,3);
 R(s.sk,X+3,Y,18,20);R('rgba(0,0,0,.1)',X+3,Y+17,18,3);R(s.sk,X+9,Y+19,6,3);
 R(s.hr,X+1,Y-3,22,7);R(s.hr,X+1,Y+2,3,9);R(s.hr,X+20,Y+2,3,9);if(s.hat){R(s.hat,X,Y-6,24,6);if(s.hat2)R(s.hat2,X,Y-1,24,2);}
 const bl=((TIME*.6)%3)<.1;
 if(expr==='happy'){R('#1a1a24',X+6,Y+8,3,1);R('#1a1a24',X+15,Y+8,3,1);R('#1a1a24',X+6,Y+7,1,1);R('#1a1a24',X+8,Y+7,1,1);R('#1a1a24',X+15,Y+7,1,1);R('#1a1a24',X+17,Y+7,1,1);R('#7a2a2a',X+8,Y+13,8,3);R('#fff',X+9,Y+13,6,1);R('#f2a0a0',X+4,Y+11,3,2);R('#f2a0a0',X+17,Y+11,3,2);}
 else if(expr==='ask'){R('#1a1a24',X+6,Y+7,3,bl?1:3);R('#1a1a24',X+15,Y+7,3,bl?1:3);R('#1a1a24',X+5,Y+4,4,1);R('#1a1a24',X+15,Y+3,4,1);R('#7a2a2a',X+10,Y+13,3,3);}
 else if(expr==='sad'){R('#1a1a24',X+6,Y+8,3,bl?1:2);R('#1a1a24',X+15,Y+8,3,bl?1:2);R('#1a1a24',X+5,Y+6,4,1);R('#1a1a24',X+15,Y+6,4,1);R('#7a2a2a',X+9,Y+14,6,1);R('#7a2a2a',X+8,Y+15,1,1);R('#7a2a2a',X+15,Y+15,1,1);}
 else{R('#1a1a24',X+6,Y+7,3,bl?1:3);R('#1a1a24',X+15,Y+7,3,bl?1:3);R('#fff',X+7,Y+7,1,1);R('#fff',X+16,Y+7,1,1);R('#7a2a2a',X+9,Y+14,6,1);}
 g.restore();}
/* --- ekran gecisi (durum degisiminde) --- */
let TRANS={t:1,last:'title'};
function transCheck(){if(state!==TRANS.last){TRANS.last=state;TRANS.t=0;}}
function transDraw(dt){if(TRANS.t<1){TRANS.t+=dt*4;const a=1-Math.min(1,TRANS.t);g.fillStyle=`rgba(0,0,0,${a})`;g.fillRect(0,0,SW,SH);
 const w=Math.floor((1-Math.min(1,TRANS.t))*SW/2);R('#0b1030',0,0,w,SH);R('#0b1030',SW-w,0,w,SH);}}
