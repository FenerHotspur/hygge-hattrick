/* ===== dunya: tile, sprite, harita, NPC, diyalog, gorev, HUD ===== */
const MAPS=/*MAPS*/,SOLID=/*SOLID*/;let MAP=MAPS.nyhavn,MW=MAP[0].length,MH=MAP.length;
const hsh=(x,y)=>{let h=(x*374761393+y*668265263)|0;h=(h^(h>>>13))*1274126177|0;return (h^(h>>>16))>>>0;};
const R=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h);};
const FAC=['#c8463a','#f0b43a','#3f7cc0','#e3842e','#5c9e62','#efdcb4','#b9536f','#f2d35b'];
let TIME=0;
function tile(c,x,y,px,py){const h=hsh(x,y);
 switch(c){
 case '.':case 'l':case 'k':case 'u':{R('#8d8676',px,py,16,16);for(let i=0;i<4;i++){const ox=(i%2)*8+((y%2)*4),oy=(i>>1)*8;const cc=['#a29b8a','#978f7e','#a8a190','#9a9381'][(h>>i*2)&3];R(cc,px+(ox%16)+1,py+oy+1,6,6);R('#b8b19f',px+(ox%16)+1,py+oy+1,6,1);}
  if(c==='l'){R('#2b2b33',px+7,py-10,2,24);R('#2b2b33',px+5,py+12,6,3);R('#2b2b33',px+4,py-14,8,5);R('#ffe9a0',px+5,py-13,6,3);}
  if(c==='k'){R('#3a3a44',px+1,py+9,14,2);for(const bx of [2,9]){R('#1f1f27',px+bx-1,py+4,5,5);g.strokeStyle='#222';R('#d33',px+bx,py+6,4,1);}R('#555',px+2,py+3,12,1);}
  if(c==='u'){R('#7a4b2a',px+1,py+4,14,9);R('#c98b4e',px+2,py+5,12,3);R('#f3e3c0',px+1,py+1,14,3);R('#c8463a',px+1,py+1,14,1);R('#d99a4e',px+5,py+9,6,3);R('#8a5426',px+7,py+10,2,1);}
  break;}
 case '=':{R('#4a5262',px,py,16,16);if(h&1)R('#525a6b',px+(h>>3)%14,py+(h>>7)%14,2,2);if(MAP[y-1]&&MAP[y-1][x]!=='=')R('#e9edf2',px,py,16,2);if(MAP[y+1]&&MAP[y+1][x]!=='=')R('#e9edf2',px,py+14,16,2);
  if(x%12===3&&MAP[y-1][x]==='='){g.strokeStyle='#dfe6ee';g.lineWidth=1;g.beginPath();g.arc(px+3,py+5,3,0,7);g.arc(px+12,py+5,3,0,7);g.stroke();R('#dfe6ee',px+4,py+2,8,1);}break;}
 case '~':case 'b':case 'c':{R('#24547f',px,py,16,16);const t=(TIME*2+x*0.7+y*1.3)%6;R('#3a76a6',px+((h>>2)%10),py+((h>>5)%12)+((t|0)%2),5,1);R('#4f8fbf',px+((h>>9)%12),py+((h>>12)%12),3,1);
  if(MAP[y-1]&&MAP[y-1][x]!=='~'&&MAP[y-1][x]!=='b'&&MAP[y-1][x]!=='c'&&MAP[y-1][x]!==':'){R('#5a5446',px,py,16,3);R('#7a7262',px,py,16,1);}
  if(c==='b'){R('#6b3b1f',px+4,py+4,12,9);R('#9a5a2c',px+5,py+5,11,3);R('#f0e8d8',px+6,py+9,10,2);R('#2a1a10',px+10,py-14,2,20);R('#f4f0e6',px+12,py-12,8,10);}
  if(c==='c'){R('#6b3b1f',px,py+4,10,9);R('#9a5a2c',px,py+5,9,3);R('#f0e8d8',px,py+9,8,2);R('#c8463a',px+8,py+5,2,2);}
  break;}
 case ':':{R('#7b5230',px,py,16,16);for(let i=0;i<16;i+=4){R('#94663d',px,py+i,16,3);R('#5e3c22',px,py+i+3,16,1);}R('#4a2e18',px,py,1,16);R('#4a2e18',px+15,py,1,16);if(x===22)R('#3a2414',px,py,3,16);if(x===24)R('#3a2414',px+13,py,3,16);break;}
 case '^':{const fc=FAC[(x>>2)%FAC.length];R('#7e2f26',px,py,16,16);for(let i=0;i<16;i+=4)R('#963a2f',px,py+i,16,2);if((x&3)===1){R(fc,px+2,py+6,12,10);R('#fff6e0',px+6,py+9,4,5);}break;}
 case 'H':case 'D':case 'K':{const seg=x>>2,fc=FAC[seg%FAC.length];R(fc,px,py,16,16);if((x&3)===0)R('rgba(0,0,0,.25)',px,py,1,16);
  if(y===1){R('rgba(255,255,255,.25)',px,py+13,16,2);}
  if(y>=2&&y<=4||(y===5&&c==='H')){R('#f6f1e4',px+4,py+3,8,10);R('#1e3a66',px+5,py+4,6,8);R('#f6f1e4',px+7,py+4,2,8);R('#f6f1e4',px+5,py+7,6,1);if(h&4||(isNight()&&(h&3)))R('#ffd77a',px+5,py+4,(isNight()&&(h&3))?6:2,(isNight()&&(h&3))?8:3);R('rgba(0,0,0,.2)',px+4,py+13,8,1);}
  if(y===5)R('rgba(0,0,0,.18)',px,py+14,16,2);
  if(c==='D'){R('#21402c',px+3,py+3,10,13);R('#2f5c3f',px+4,py+4,8,12);R('#d8b44a',px+10,py+10,1,1);}
  if(c==='K'){R('#5a3418',px+3,py+3,10,13);R('#7a4a26',px+4,py+4,8,12);R('#f4f0e6',px+4,py+5,8,4);R('#5a3418',px+7,py+5,2,4);
   g.strokeStyle='#e8b33a';g.lineWidth=2;g.beginPath();g.arc(px+5,py-4,3,0,7);g.arc(px+11,py-4,3,0,7);g.stroke();}
  break;}
 case 'g':case 't':case 'F':case 'B':{R('#4f9a3c',px,py,16,16);if(h&3)R('#5fae48',px+(h>>4)%14,py+(h>>8)%14,2,1);if(h&8)R('#3f8730',px+(h>>12)%14,py+(h>>16)%14,1,2);if((h&63)===5){R('#f4f0e6',px+6,py+6,2,2);R('#f0c838',px+6,py+6,1,1);}
  if(c==='B'){R('#7a4a26',px,py+5,16,3);R('#7a4a26',px,py+9,16,2);R('#3a2414',px+2,py+11,2,4);R('#3a2414',px+12,py+11,2,4);}
  break;}
 case 'p':{R('#c9b48a',px,py,16,16);if(h&1)R('#b8a377',px+(h>>3)%14,py+(h>>7)%14,2,1);if(h&2)R('#d8c69e',px+(h>>11)%14,py+(h>>15)%14,1,1);break;}
 case 'S':case 's':{R('#a8432f',px,py,16,16);for(let i=0;i<16;i+=4)R('#943a28',px,py+i+3,16,1);R('#943a28',px+((y&1)?4:12),py,1,16);
  const sT=nb(x,y-1)!=='S',sB=nb(x,y+1)!=='S'&&nb(x,y+1)!=='s';if(sT){R('#3b3f4a',px,py,16,4);}
  if(sT&&x%4===2){R('#c8102e',px+1,py-6,14,9);R('#fff',px+2,py-5,12,7);R('#c8102e',px+3,py-4,10,5);}
  if(c==='S'&&!sT&&!sB&&(x&1)){R('#d9e3ea',px+3,py+3,10,10);R('#7fa8c6',px+4,py+4,8,8);}
  if(c==='s'){R('#2a2a33',px+2,py+2,12,14);R('#4c5566',px+3,py+3,10,13);}
  break;}
 case '#':{R('#4f9a3c',px,py,16,16);R('#6a6f77',px,py,16,16);g.fillStyle='#9aa1aa';for(let i=0;i<16;i+=3)for(let j=0;j<16;j+=3)g.fillRect(px+i+((j/3)&1),py+j,1,1);R('#3c4048',px,py,16,1);R('#3c4048',px,py,1,16);break;}
 case 'o':{R('#2e8a4a',px,py,16,16);if((x+y)&1)R('#339350',px,py,16,16);if(x===38||x===39){if(y===22||y===23)R('#eef',px+(x===38?15:0),py,1,16);}if(y===20)R('#e9f0ea',px,py,16,1);if(y===25)R('#e9f0ea',px,py+15,16,1);if(x===35)R('#e9f0ea',px,py,1,16);if(x===42)R('#e9f0ea',px+15,py,1,16);
  if(y===19){R('#6a6f77',px,py,16,2);}
  break;}
 default:tile2(c,x,y,px,py,h);}
}
function tileTop(c,x,y,px,py){ // ust katman: agac, bayrak
 if(c==='t'){R('rgba(0,0,0,.22)',px+1,py+10,15,5);R('#5a3a1e',px+6,py+6,4,9);R('#2f6e2a',px-2,py-12,20,18);R('#3d8a33',px,py-14,15,14);R('#56a645',px+2,py-12,8,6);R('#2a5f25',px+10,py-4,6,6);}
 tileTop2(c,x,y,px,py);
 if(c==='F'){R('#d8dde2',px+7,py-26,2,40);R('#bfc5cc',px+5,py+12,6,3);const w=Math.sin(TIME*6)*1;R('#c8102e',px+9,py-26+w,14,10);R('#fff',px+13,py-26+w,2,10);R('#fff',px+9,py-22+w,14,2);}
}
/* --- karakter sprite (16-bit chibi) --- */
function person(px,py,dir,fr,pal,pose){px=Math.round(px);py=Math.round(py);const s=pal;
 if(pose==='down'){g.save();g.translate(px+8,py+11);g.rotate(Math.PI/2);person(-8,-8,0,-1,pal,'ko');g.restore();R('rgba(0,0,0,.25)',px-4,py+14,24,3);return;}
 if(pose==='dive'){g.save();g.translate(px+8,py+8);g.rotate(dir===1?-Math.PI/2:Math.PI/2);person(-8,-8,0,0,pal,'cheer');g.restore();R('rgba(0,0,0,.25)',px-2,py+14,20,3);return;}
 const sl=pose==='slide'?4:0;
 R('rgba(0,0,0,.25)',px+3-(sl?2:0),py+14,10+(sl?4:0),3);
 const idle=fr<0,f4=idle?1:fr&3,bob=idle?((((TIME*1.7+px*.07)|0)%2)?0:1):(f4%2?0:1)*0;
 const lo=[[-1,1],[0,0],[1,-1],[0,0]][f4],side=dir===1||dir===2,fw=dir===1?-1:1;
 py+=sl;
 // bacaklar
 if(pose==='kick'){R(s.sk,px+4,py+10,3,3);R(s.sh,px+4,py+12,3,3);R(s.sk,px+(fw>0?10:1),py+9,5,3);R(s.sh,px+(fw>0?13:0),py+9,3,3);}
 else if(sl){R(s.sk,px+(fw>0?9:1),py+9,6,3);R(s.sh,px+(fw>0?13:0),py+9,3,3);R(s.sk,px+5,py+10,3,2);}
 else if(side){R(s.sk,px+5+lo[0]*2*fw,py+10,3,3);R(s.sh,px+5+lo[0]*2*fw,py+12,3,3);R(s.sk,px+8+lo[1]*2*fw,py+10,3,3);R(s.sh,px+8+lo[1]*2*fw,py+12,3,3);}
 else{R(s.sh,px+4,py+12+lo[0],3,3);R(s.sh,px+9,py+12+lo[1],3,3);R(s.sk,px+4,py+10,3,3+Math.min(0,lo[0]));R(s.sk,px+9,py+10,3,3+Math.min(0,lo[1]));}
 R(s.pt,px+4,py+9+bob,8,3);
 // govde
 R(s.tc,px+3,py+4+bob,10,6);if(s.st)R(s.st,px+7,py+4+bob,2,6);if(s.st2)R(s.st2,px+3,py+6+bob,10,2);R('rgba(0,0,0,.15)',px+3,py+9+bob,10,1);
 // kollar
 if(pose==='cheer'){R(s.sk,px+1,py-3,2,7);R(s.sk,px+13,py-3,2,7);R(s.tc,px+1,py+3,2,3);R(s.tc,px+13,py+3,2,3);}
 else if(side){R(s.sk,px+(fw>0?3:11),py+5+bob-lo[0],2,4);R(s.sk,px+(fw>0?11:3),py+5+bob+lo[0],2,4);}
 else{R(s.sk,px+2,py+5+bob+lo[0],2,4);R(s.sk,px+12,py+5+bob-lo[0],2,4);}
 // bas
 const hy=py-3+bob;R(s.sk,px+4,hy,8,8);R('rgba(0,0,0,.12)',px+4,hy+7,8,1);
 if(dir===1){R(s.hr,px+4,hy-1,8,4);R(s.hr,px+9,hy-1,3,7);R('#1a1a24',px+5,hy+4,1,2);}
 else if(dir===0&&pose==='ko'){R(s.hr,px+3,hy-1,10,4);for(const ex of [5,10]){R('#1a1a24',ex+px-1,hy+3,1,1);R('#1a1a24',ex+px+1,hy+3,1,1);R('#1a1a24',ex+px,hy+4,1,1);R('#1a1a24',ex+px-1,hy+5,1,1);R('#1a1a24',ex+px+1,hy+5,1,1);}R('#7a2a2a',px+7,hy+6,2,1);}
 else if(dir===0){R(s.hr,px+3,hy-1,10,4);R(s.hr,px+3,hy+1,1,4);R(s.hr,px+12,hy+1,1,4);const bl=((TIME*0.5+px*.013)%4)<0.08;R('#1a1a24',px+5,hy+4,1,bl?1:2);R('#1a1a24',px+10,hy+4,1,bl?1:2);R('#e89a8a',px+7,hy+6,2,1);if(pose==='cheer')R('#7a2a2a',px+7,hy+6,2,2);}
 else if(dir===3){R(s.hr,px+3,hy-1,10,9);}
 else {R(s.hr,px+4,hy-1,8,4);R(s.hr,px+4,hy-1,3,7);R('#1a1a24',px+10,hy+4,1,2);}
 if(s.hat){R(s.hat,px+3,hy-3,10,4);if(s.hat2)R(s.hat2,px+3,hy,10,1);}
 if(s.ball){const b=(TIME*4|0)%2;R('#fff',px+12,py+11-b,4,4);R('#222',px+13,py+12-b,2,2);}
}
const PALS={
 hero:{sk:'#f2c4a0',hr:'#d9a441',tc:'#c8102e',st:'#fff',pt:'#f4f4f4',sh:'#222'},
 coach:{sk:'#e8b896',hr:'#8a8a8a',tc:'#1d3266',st2:'#ffffff',pt:'#1d3266',sh:'#fff'},
 baker:{sk:'#f0c8a8',hr:'#6b4226',tc:'#f6f3ec',pt:'#ddd6c8',sh:'#5a3a1e',hat:'#ffffff'},
 sailor:{sk:'#d9a582',hr:'#e8e8e8',tc:'#22314f',pt:'#22314f',sh:'#111',hat:'#22314f',hat2:'#e8e8e8'},
 kid:{sk:'#c98d66',hr:'#2a1a12',tc:'#f0c838',pt:'#1b5fae',sh:'#e33',ball:1},
 cyc:{sk:'#f2c4a0',hr:'#b5651d',tc:'#5aa36a',pt:'#333',sh:'#222'}};
/* --- NPC'ler: her harita kendi listesi --- */
Object.assign(PALS,{
 worker:{sk:'#e0b08c',hr:'#3a2a1e',tc:'#e8862e',st2:'#f4f0e6',pt:'#2d3e5c',sh:'#222',hat:'#f0c838'},
 keeper:{sk:'#d9a582',hr:'#1a1a24',tc:'#2fa04f',st:'#1a5c2e',pt:'#1a1a24',sh:'#111'},
 freja:{sk:'#f2c4a0',hr:'#e8c25a',tc:'#7a3fa8',st:'#f4f0e6',pt:'#2a2a3a',sh:'#fff'},
 gard:{sk:'#e8b896',hr:'#6b6b6b',tc:'#3d6b3a',pt:'#6b4a2c',sh:'#3a2414',hat:'#6b4a2c'},
 oskar:{sk:'#f2c4a0',hr:'#c66a2a',tc:'#1ea0c8',st2:'#fff',pt:'#1a1a24',sh:'#e33'},
 hiker:{sk:'#d9a582',hr:'#4a3424',tc:'#c84a2a',pt:'#4a5a3a',sh:'#3a2414',hat:'#2f6b2b'},
 fan:{sk:'#c98d66',hr:'#1a1a24',tc:'#f0c838',st2:'#1d4fa3',pt:'#1d4fa3',sh:'#fff'},
 sami:{sk:'#a8754f',hr:'#120c08',tc:'#1d4fa3',st:'#f0c838',pt:'#f4f4f4',sh:'#111'},
 granny:{sk:'#f0c8a8',hr:'#e8e8e8',tc:'#b9536f',pt:'#5a4a6a',sh:'#3a2a1e'},
 clerk:{sk:'#f2c4a0',hr:'#3a2a1e',tc:'#1b5fae',st:'#f4f4f4',pt:'#1a1a24',sh:'#111'}});
const NPCM={
 nyhavn:[{id:'coach',x:38*16,y:21*16,dir:0,pal:PALS.coach,name:'npc_coach'},
  {id:'sailor',x:23*16,y:13*16,dir:0,pal:PALS.sailor,name:'npc_sailor'},
  {id:'kid',x:24*16,y:22*16,dir:2,pal:PALS.kid,name:'npc_kid'},
  {id:'cyc',x:0,y:15*16+4,dir:1,pal:PALS.cyc,name:'npc_cyclist',bike:1,vx:70}],
 bageri:[{id:'baker',x:6*16,y:2*16,dir:0,pal:PALS.baker,name:'npc_baker'}],
 valby:[{id:'mads',x:3*16,y:33*16,dir:2,pal:PALS.keeper,name:'npc_mads',rec:1},
  {id:'worker',x:42*16,y:22*16,dir:0,pal:PALS.worker,name:'npc_worker'},
  {id:'granny',x:36*16,y:34*16,dir:2,pal:PALS.granny,name:'npc_granny'},
  {id:'usher',x:41*16,y:9*16,dir:1,pal:{sk:'#e0b08c',hr:'#c66a2a',tc:'#c8102e',st2:'#ffe36e',pt:'#1a1a24',sh:'#111'},name:'npc_usher'},
  {id:'nfguard',x:10*16,y:4*16-6,dir:0,pal:{sk:'#d9a582',hr:'#1a1a24',tc:'#1a1a24',st:'#e8e8e8',pt:'#1a1a24',sh:'#111',hat:'#1a1a24'},name:'npc_nfguard'},
  {id:'park',x:53*16,y:8*16,dir:2,pal:PALS.gard,name:'npc_park'},
  {id:'cyc',x:0,y:19*16-4,dir:1,pal:PALS.cyc,name:'npc_cyclist',bike:1,vx:-80},
  {id:'vcap',x:12*16,y:29*16,dir:0,pal:{sk:'#e0b08c',hr:'#3a2a1e',tc:'#e8862e',st2:'#2d3e5c',pt:'#2d3e5c',sh:'#222'},name:'npc_vcap',match:'valby'}],
 sport:[{id:'clerk',x:6*16,y:2*16,dir:0,pal:PALS.clerk,name:'npc_clerk'}],
 frederiksberg:[{id:'freja',x:23*16,y:22*16,dir:1,pal:PALS.freja,name:'npc_freja',rec:1},
  {id:'gard',x:13*16,y:23*16,dir:0,pal:PALS.gard,name:'npc_gard'},
  {id:'guard',x:24*16,y:5*16,dir:0,pal:PALS.coach,name:'npc_guide'},
  {id:'zoo',x:5*16,y:9*16,dir:1,pal:PALS.worker,name:'npc_zoo'},
  {id:'fcap',x:30*16,y:22*16,dir:1,pal:{sk:'#f2c4a0',hr:'#6b4226',tc:'#efd27a',st2:'#3d6b3a',pt:'#3d6b3a',sh:'#222'},name:'npc_fcap',match:'frederiksberg'}],
 lyngby:[{id:'oskar',x:22*16+8,y:17*16,dir:3,pal:PALS.oskar,name:'npc_oskar',rec:1},
  {id:'hiker',x:10*16,y:20*16,dir:3,pal:PALS.hiker,name:'npc_hiker'},
  {id:'villa',x:12*16,y:5*16+4,dir:0,pal:PALS.granny,name:'npc_villa'},
  {id:'lcap',x:11*16,y:22*16,dir:3,pal:{sk:'#f2c4a0',hr:'#d9a441',tc:'#1ea0c8',st2:'#f4f4f4',pt:'#1a1a24',sh:'#e33'},name:'npc_lcap',match:'lyngby'}],
 holte:[{id:'skipper',x:14*16,y:17*16,dir:0,pal:{sk:'#e8b896',hr:'#e8e8e8',tc:'#22314f',pt:'#22314f',sh:'#111',hat:'#22314f',hat2:'#e8e8e8'},name:'npc_skipper',mg:'boat'},
  {id:'holteguide',x:30*16,y:11*16,dir:2,pal:PALS.granny,name:'npc_holteguide'},
  {id:'skier',x:37*16,y:22*16,dir:0,pal:PALS.hiker,name:'npc_skier'},
  {id:'commuter',x:17*16,y:13*16,dir:1,pal:PALS.clerk,name:'npc_commuter'}],
 cinema:[{id:'popcorn',x:2*16,y:7*16,dir:2,pal:{sk:'#f2c4a0',hr:'#d9a441',tc:'#c8102e',st2:'#fff',pt:'#1a1a24',sh:'#111'},name:'npc_popcorn'}],
 vestegnen:[{id:'sami',x:30*16,y:13*16,dir:1,pal:PALS.sami,name:'npc_sami',rec:1},
  {id:'fan',x:16*16,y:10*16,dir:0,pal:PALS.fan,name:'npc_fan'},
  {id:'fan2',x:23*16,y:9*16+8,dir:0,pal:PALS.fan,name:'npc_fan2'},
  {id:'lion',x:20*16,y:9*16,dir:0,pal:{sk:'#a8754f',hr:'#120c08',tc:'#f0c838',st2:'#1d4fa3',pt:'#1d4fa3',sh:'#111'},name:'npc_lion',match:'vestegnen'}]};
let NPCS=NPCM.nyhavn;
/* --- haritalar, kapilar, istasyonlar --- */
const MAPDEF={
 nyhavn:{zone:'zone_nyhavn',st:[5,22],gulls:1},
 valby:{zone:'zone_valby',st:[31,9]},
 holte:{zone:'zone_holte',st:[21,13]},
 cinema:{zone:'zone_cinema',in:1,out:['valby',39,9],spawn:[7,8]},
 frederiksberg:{zone:'zone_frb',st:[5,4]},
 lyngby:{zone:'zone_lyngby',st:[27,5],gulls:1},
 vestegnen:{zone:'zone_vest',st:[17,25]},
 bageri:{zone:'zone_bageri',in:1,out:['nyhavn',15,6],spawn:[6,7]},
 sport:{zone:'zone_sport',in:1,out:['valby',5,26],spawn:[6,7]}};
const DOORS={nyhavn:{K:'bageri'},valby:{O:'sport','2':'cinema'},holte:{'2':'cinema'}};
const LINE=['nyhavn','frederiksberg','valby','vestegnen','lyngby','holte'];
const RECS=['mads','freja','oskar','sami'];
const RECMAP={mads:'valby',freja:'frederiksberg',oskar:'lyngby',sami:'vestegnen'};
/* --- oyun durumu --- */
const S0=()=>({map:'nyhavn',x:21*16,y:8*16,dir:0,kr:40,en:6,enMax:10,lv:1,xp:0,q:0,snegl:0,rec:[],seen:['nyhavn'],gear:[],won:[],saft:0});
let S=S0(),pl={fr:0,ft:0,moving:0},cam={x:0,y:0};
const SAVE=()=>{LS.set('hh_save',S);};
function setMap(id,tx,ty,dir){MAPID=id;MAP=MAPS[id];MW=MAP[0].length;MH=MAP.length;NPCS=NPCM[id]||[];S.map=id;S.x=tx*16;S.y=ty*16;if(dir!=null)S.dir=dir;
 if(!S.seen.includes(id)&&!MAPDEF[id].in)S.seen.push(id);ZONE={t:2.6,k:MAPDEF[id].zone};for(const n of NPCS)if(n.rec&&S.rec.includes(n.id))n.gone=1;}
/* --- gorevler: ana ekranda takip edilir --- */
const QUESTS=[{t:'q_meet_title',s:'q_meet_step',tgt:['nyhavn','coach']},{t:'q_snegl_title',s:'q_snegl_step',tgt:['bageri','baker']},{t:'q_meet_title',s:'q_back_step',tgt:['nyhavn','coach']},
 {t:'q_rec_title',s:'q_rec_step',tgt:null},{t:'q_meet_title',s:'q_rec_back',tgt:['nyhavn','coach']},
 {t:'q_meet_title',s:'q_coach_again',tgt:['nyhavn','coach']},{t:'q_panna_title',s:'q_panna_step',tgt:['nyhavn','kid']},
 {t:'q_tour_title',s:'q_tour_step',tgt:null},{t:'q_final_title',s:'q_final_step',tgt:['vestegnen','lion']}];
const CAPS={valby:'vcap',frederiksberg:'fcap',lyngby:'lcap'};const TOUR=['valby','frederiksberg','lyngby'];
function questTarget(){const q=QUESTS[S.q];if(!q)return null;let tg=q.tgt;
 if(!tg){if(S.q===7){const k=TOUR.find(k=>!S.won.includes(k));if(!k)return null;tg=[k,CAPS[k]];}else{const r=RECS.find(id=>!S.rec.includes(id));if(!r)return null;tg=[RECMAP[r],r];}}
 const [m,id]=tg;
 if(m===MAPID){const n=NPCS.find(k=>k.id===id);return n?{x:n.x,y:n.y,npc:n}:null;}
 if(MAPDEF[MAPID].in){const o=MAPDEF[MAPID].out;return {x:MAPDEF[MAPID].spawn[0]*16,y:(MH-1)*16};}
 for(const k in DOORS[MAPID]||{})if(DOORS[MAPID][k]===m){for(let y=0;y<MH;y++){const x=MAP[y].indexOf(k);if(x>=0)return {x:x*16,y:y*16};}}
 const st=MAPDEF[MAPID].st;return {x:st[0]*16,y:st[1]*16-16};}
let ZONE={t:2.6,k:'zone_nyhavn'};
/* --- diyalog --- */
let DLG=null;
function say(name,keys,done){const n=NPCS.find(k=>k.name===name);DLG={name,keys,i:0,ch:0,done,pal:n?n.pal:(name==='npc_coach'?PALS.coach:null)};}
function dlgUpd(dt){const full=T(DLG.keys[DLG.i]);if(DLG.ch<full.length){const n=DLG.ch;DLG.ch=Math.min(full.length,DLG.ch+dt*(OPT.txt===0?30:OPT.txt===2?999:60));if((DLG.ch|0)!==(n|0)&&((DLG.ch|0)%2===0))SFX.txt();if(P('a')||P('b'))DLG.ch=full.length;}
 else if(P('a')||P('b')){SFX.sel();DLG.i++;DLG.ch=0;if(DLG.i>=DLG.keys.length){const d=DLG.done;DLG=null;if(d)d();}}}
function dlgDraw(){if(DLG.lines){DLG.name=DLG.lines[DLG.i][0];DLG.pal=DLG.lines[DLG.i][2];}if(DLG.cine){R('#000',0,0,SW,16);}const full=T(DLG.keys[DLG.i]),shown=full.slice(0,DLG.ch|0);panel(6,158,244,60);const lines=wrap(full,228);let y=170,n=0;
 for(const ln of lines){const vis=shown.length-n;if(vis<=0)break;txt(ln.slice(0,vis),14,y);n+=ln.length+1;y+=11;}
 if(DLG.pal)portrait(8,112,DLG.pal,exprOf(full));
 if(DLG.name){const nm=T(DLG.name),w=txtW(nm)+12,nx=DLG.pal?46:10;panel(nx,148,w,15);txt(nm,nx+6,152,'#ffe36e');}
 if(DLG.ch>=full.length&&((TIME*3)|0)%2)R('#fff',236,208,6,3);}
/* --- toast / bant --- */
let TOAST=null;
const toast=(k,c)=>{TOAST={k,t:2,c};};
