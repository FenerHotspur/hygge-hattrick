/* ===== Parti 2: semt tile'lari ===== */
let MAPID='nyhavn';
const isW=c=>c==='W'||c==='R'||c==='j';
function nb(x,y){return MAP[y]&&MAP[y][x];}
function tile2(c,x,y,px,py,h){
 switch(c){
 case 'I':{R('#8e3b2b',px,py,16,16);for(let i=0;i<16;i+=4){R('#7a3124',px,py+i+3,16,1);R('#7a3124',px+((i/4)%2?4:12),py+i,1,3);}
  if(nb(x,y-1)==='I'&&x%3===1){R('#2b2a33',px+3,py+1,10,14);R('#5d7896',px+4,py+3,8,11);R('#8fb0cc',px+4,py+3,3,4);R('#2b2a33',px+7,py+3,1,11);R('#2b2a33',px+4,py+8,8,1);g.fillStyle='#8e3b2b';g.beginPath();g.arc(px+8,py+2,5,Math.PI,0);g.fill();}
  if(nb(x,y+1)!=='I'&&nb(x,y+1)!=='O')R('#5a2219',px,py+14,16,2);break;}
 case 'J':case 'C':{R('#4b4f58',px,py,16,16);for(let i=0;i<16;i+=3)R('#5c616b',px+i,py,1,16);R('#353840',px,py+14,16,2);break;}
 case 'O':{tile2('I',x,y,px,py,h);R('#2b2a33',px+2,py+2,12,14);R('#9cc7e8',px+3,py+3,10,13);R('#2b2a33',px+7,py+3,1,13);R('#f4f4f4',px-6,py-12,28,10);R('#1b5fae',px-5,py-11,26,8);g.save();g.translate(px-3,py-11);g.scale(.85,.85);txt('SPORT',0,1,'#fff',0);g.restore();break;}
 case 'a':{R('#4a4d55',px,py,16,16);if(h&1)R('#53565f',px+(h>>3)%14,py+(h>>7)%14,2,2);
  if(MAPID==='vestegnen'){if(x%3===0)R('#e8e8e8',px,py+2,1,12);if(y===11)R('#e8e8e8',px,py,16,1);}
  else{const A=k=>k==='a';if(A(nb(x-1,y))&&A(nb(x+1,y))&&A(nb(x,y+1))&&!A(nb(x,y-1))&&!A(nb(x,y+2)))R('#e8e8e8',px+(x%2?0:8),py+15,6,1);
   if(A(nb(x,y-1))&&A(nb(x,y+1))&&!A(nb(x-2,y))&&A(nb(x+1,y))&&A(nb(x+2,y))&&!A(nb(x+3,y))&&!A(nb(x-1,y))===false)0;
   if(MAPID==='frederiksberg'&&x===20&&y<4)R('#e8e8e8',px,py+(y%2?0:8),1,6);
   if(MAPID==='valby'&&x===23&&(y<12||y>15))R('#e8e8e8',px+8,py+(y%2?0:8),1,6);}
  break;}
 case 'q':{R('#b9b4aa',px,py,16,16);R('#a9a499',px,py+7,16,1);R('#a9a499',px+7,py,1,16);R('#c8c3b9',px+1,py+1,6,6);if(h&1)R('#c8c3b9',px+9,py+9,6,6);if((h&127)===3){R('#6b6f78',px+5,py+2,6,11);R('#8d9199',px+6,py+3,4,9);}break;}
 case 'r':{R('#7d7466',px,py,16,16);for(let i=0;i<16;i+=2)if((h>>i)&1)R('#8e8577',px+i,py+((h>>(i+3))%14),1,1);for(let i=1;i<16;i+=5)R('#5a3a24',px+i,py+2,3,12);
  const vert=!(nb(x-1,y)==='r'&&nb(x+1,y)==='r')&&(nb(x-1,y)==='r'||nb(x+1,y)==='r');if(vert){const lf=nb(x-1,y)!=='r';R('#7d7466',px,py,16,16);for(let i=1;i<16;i+=5)R('#5a3a24',px+2,py+i,12,3);R('#b8bcc4',px+(lf?5:3),py,1,16);R('#b8bcc4',px+(lf?11:9),py,1,16);break;}
  const top=nb(x,y-1)!=='r';R('#b8bcc4',px,py+(top?5:3),16,1);R('#b8bcc4',px,py+(top?11:9),16,1);R('#6a6e76',px,py+(top?6:4),16,1);R('#6a6e76',px,py+(top?12:10),16,1);break;}
 case 'M':{R('#4f9a3c',px,py,16,16);R('rgba(0,0,0,.25)',px,py+12,16,4);R('#b02a2a',px+3,py+2,10,12);R('#e8c040',px+3,py+5,10,1);R('#3a1a10',px+6,py+8,4,6);break;}
 case 'm':{R('#d6c08a',px,py,16,16);break;}
 case 'z':{R('#d6c08a',px,py,16,16);if(h&1)R('#c7b07a',px+(h>>3)%14,py+(h>>7)%14,3,2);if((h&15)===4)R('#7a8a4a',px+(h>>5)%12,py+(h>>9)%12,4,3);break;}
 case 'L':{R('#bfb9ad',px,py,16,16);const k=(y)%3;R('#3f7fb0',px+1,py+2,14,10);R('#7fb4dc',px+1,py+2+((TIME*8+k*3|0)%10),14,2);R('#e8f4ff',px+1,py+12,14,2);R('#9a948a',px,py+14,16,2);break;}
 case '!':{R('#8d8676',px,py,16,16);R('rgba(0,0,0,.25)',px+2,py+12,13,4);R('#d9cfb8',px+3,py-2,10,15);R('#c4b99f',px+3,py+10,10,3);R('#bdb197',px+4,py-10,8,9);R('#d9cfb8',px+5,py-12,6,3);break;}
 case 'Ø':{R('#4f9a3c',px,py,16,16);R('#9fb7c6',px+2,py+3,12,11);R('#d9ecf5',px+3,py+4,4,9);R('#58707e',px+2,py+3,12,1);R('#58707e',px+8,py+3,1,11);break;}
 case 'G':case 'N':{const st=(x>>1)%2;R(st?'#4aa045':'#58ad4f',px,py,16,16);const L='#eef4ee';
  if(nb(x-1,y)!=='G'&&nb(x-1,y)!=='N')R(L,px,py,1,16);if(nb(x+1,y)!=='G'&&nb(x+1,y)!=='N')R(L,px+15,py,1,16);if(nb(x,y-1)!=='G'&&nb(x,y-1)!=='N')R(L,px,py,16,1);if(nb(x,y+1)!=='G'&&nb(x,y+1)!=='N')R(L,px,py+15,16,1);
  if(x===11)R(L,px+8,py,1,16);
  if(c==='N'){const left=nb(x-1,y)!=='G';R('rgba(255,255,255,.35)',px,py,16,16);g.fillStyle='rgba(255,255,255,.6)';for(let i=0;i<16;i+=3){g.fillRect(px,py+i,16,1);g.fillRect(px+i,py,1,16);}R('#fff',left?px+12:px+2,py,2,16);if(nb(x,y-1)!=='N')R('#fff',px,py,16,2);if(nb(x,y+1)!=='N')R('#fff',px,py+14,16,2);}
  break;}
 case 'W':case 'R':case 'j':{R('#2c6a8f',px,py,16,16);const t=(TIME*1.5+x*0.5+y)%4;R('#4a8db3',px+((h>>2)%11),py+((h>>5)%13)+((t|0)%2),5,1);if(h&16)R('#6aa9c9',px+((h>>9)%13),py+((h>>12)%13),2,1);
  if(!isW(nb(x,y-1))){R('#c9b48a',px,py,16,3);R('#9a8a66',px,py+3,16,1);}if(!isW(nb(x-1,y))&&nb(x-1,y)){R('#c9b48a',px,py,3,16);}
  if(c==='R'){for(let i=0;i<5;i++){const rx=px+1+i*3+((h>>i)&1),rh=8+((h>>(i+3))&7);R('#5d7f2e',rx,py+14-rh,1,rh);R('#6b4a24',rx,py+14-rh-3,2,4);}}
  if(c==='j'){R('#8a5c34',px+1,py,14,16);for(let i=0;i<16;i+=4){R('#a0703f',px+1,py+i,14,3);R('#5e3c22',px+1,py+i+3,14,1);}R('#4a2e18',px+1,py,1,16);R('#4a2e18',px+14,py,1,16);if(!isW(nb(x,y+1))||nb(x,y+1)!=='j'){R('#3a2414',px+2,py+14,2,3);R('#3a2414',px+12,py+14,2,3);}}
  break;}
 case 'P':case 'X':case 'Q':{R('#4f9a3c',px,py,16,16);if(h&3)R('#3f8730',px+(h>>4)%14,py+(h>>8)%14,2,1);
  if(c==='X'){R('rgba(0,0,0,.25)',px+2,py+12,13,4);R('#8a8d92',px+3,py-6,10,19);R('#a3a6ab',px+4,py-5,5,17);R('#55585e',px+6,py-2,1,8);R('#55585e',px+6,py-2,4,1);R('#55585e',px+9,py+2,1,5);R('#55585e',px+5,py+6,4,1);}
  break;}
 case 'V':{R('#f2efe6',px,py,16,16);if((x+y)%2===0||nb(x,y+1)!=='V'){if(nb(x,y+1)==='V'){R('#7a2a20',px+4,py+3,8,9);R('#7ea3c4',px+5,py+4,6,7);R('#f2efe6',px+7,py+4,1,7);}else{R('#3d5a3a',px+5,py+4,6,12);R('#e0c35a',px+9,py+10,1,1);}}R('#d8d3c4',px,py+15,16,1);break;}
 case 'v':{R('#a8392b',px,py,16,16);for(let i=0;i<16;i+=4)R('#8f2f23',px,py+i+2,16,2);R('#6e231a',px,py+14,16,2);break;}
 case 'Y':{R('#efd27a',px,py,16,16);R('#e2c262',px,py+15,16,1);if(nb(x,y-1)==='Z')R('#fff6dc',px,py,16,3);
  if(nb(x,y+1)!=='Y'){if(x===19||x===20){R('#5a3a24',px+(x===19?4:0),py+2,12,14);R('#7a5232',px+(x===19?5:0),py+3,10,13);}else R('#d9bb5c',px,py+12,16,4);}
  else if(x%2===0){R('#fffdf4',px+4,py+2,8,11);R('#6f8fae',px+5,py+3,6,9);R('#fffdf4',px+5,py+7,6,1);}else{R('#fff6dc',px+6,py,4,16);}break;}
 case 'Z':{R('#5d9c8a',px,py,16,16);for(let i=0;i<16;i+=4)R('#4f8a78',px+i,py,1,16);R('#3f7364',px,py+14,16,2);if(x===19||x===20){R('#4f8a78',px+(x===19?8:0),py-4,8,6);}break;}
 case 'h':{R('#2f6b2b',px,py,16,16);R('#3c8236',px+1,py+1,14,10);R('#2a5f27',px,py+12,16,4);if(h&4)R('#4b9a42',px+(h>>5)%12+2,py+2+(h>>9)%6,2,2);break;}
 case 'f':{R('#6b4a2c',px,py,16,16);const cols=['#e33b4a','#f0c838','#9a5ad6','#f4f0e6'];for(let i=0;i<6;i++){const fx=px+1+((h>>(i*3))%13),fy=py+1+((h>>(i*3+7))%12);R('#3f8730',fx,fy+2,1,2);R(cols[(h>>i)&3],fx-1,fy,3,2);}break;}
 case 'w':{R('#c9b48a',px,py,16,16);const tl=nb(x-1,y)!=='w',tr=nb(x+1,y)!=='w',tt=nb(x,y-1)!=='w',bb=nb(x,y+1)!=='w';R('#b6b0a4',px,py,16,16);R('#3f7fb0',px+(tl?4:0),py+(tt?4:0),16-(tl?4:0)-(tr?4:0),16-(tt?4:0)-(bb?4:0));
  const t=(TIME*3+x+y)%3;R('#7fb4dc',px+6+(t|0),py+7,3,1);if(tt)R('#d8d3c8',px,py,16,2);break;}
 case 'A':{R('#a7a9ad',px,py,16,16);if(nb(x,y-1)!=='A'){R('#7c7f85',px,py,16,4);break;}R('#3b4a5c',px+3,py+3,10,7);R('#6d86a3',px+4,py+4,4,5);R('#c9ccd1',px+1,py+11,14,3);R('#8a8d93',px+1,py+14,14,1);if(h&8)R('#ffd77a',px+9,py+4,3,5);
  if((x===6||x===32)&&nb(x,y+1)!=='A'){R('#2a2a33',px+3,py+3,10,13);R('#4c5566',px+4,py+4,8,12);}break;}
 case 'T':{const top=nb(x,y-1)!=='T',bot=nb(x,y+1)!=='T'&&nb(x,y+1)!=='U';R('#c3c6cc',px,py,16,16);if(top){R('#8d9097',px,py,16,5);R(x%2?'#f0c838':'#1d4fa3',px,py+5,16,3);}
  else if(bot){R('#9fa2a8',px,py+10,16,6);}else{R('#b3b6bc',px,py+((x+y)%2?0:8),16,8);if(y===4){R('#1d4fa3',px,py+4,16,8);}}break;}
 case 'U':{R('#3a3d45',px,py,16,16);for(let i=1;i<16;i+=3)R('#8d9097',px+i,py+2,1,14);R('#8d9097',px,py+2,16,1);R('#f0c838',px,py,16,2);break;}
 case 'E':{const bag=MAPID==='bageri';R(bag?'#e8d2a8':'#c9d6ea',px,py,16,16);if(y===0){R(bag?'#8a5a34':'#2b4f8f',px,py,16,16);R(bag?'#a4703f':'#3d65aa',px,py+10,16,6);}
  else if(y===1&&x>0&&x<MW-1){R('#7a4a26',px,py+4,16,10);R('#5a3418',px,py+13,16,3);if(bag){for(let i=0;i<3;i++){R('#d99a4e',px+1+i*5,py+5,4,3);R('#b8752e',px+1+i*5,py+9,4,3);}}else{R('#f4f4f4',px+2,py+6,4,4);R('#222',px+3,py+7,2,2);R('#c8102e',px+8,py+5,6,6);R('#fff',px+10,py+5,2,6);}}
  else if(y>0&&y<MH-1&&x>0&&x<MW-1){R('#5a3418',px+1,py+1,14,14);R(bag?'#d99a4e':'#1b5fae',px+3,py+3,10,10);}
  else{R(bag?'#c9b083':'#9aaccc',px,py+12,16,4);}break;}
 case 'e':{R('#a8763f',px,py,16,16);for(let i=0;i<16;i+=4){R('#946634',px,py+i+3,16,1);R('#946634',px+((i/4+x)%2?5:11),py+i,1,3);}break;}
 case 'n':{R('#6b3d1e',px,py+4,16,12);R('#8a5428',px,py+4,16,3);R('#cfe6f2',px+1,py,14,6);R('rgba(255,255,255,.6)',px+2,py+1,3,4);
  if(MAPID==='bageri'){R('#d99a4e',px+3,py+3,4,3);R('#8a5426',px+4,py+4,2,1);R('#e8b33a',px+9,py+2,4,4);}else{R('#fff',px+4,py+2,4,4);R('#222',px+5,py+3,2,2);R('#f0c838',px+10,py+2,3,4);}break;}
 case 'x':{tile('e',x,y,px,py);R('#b52a3a',px+2,py+3,12,10);R('#d24456',px+3,py+4,10,8);break;}
 default:tile3(c,x,y,px,py,h);}
}
function tileTop2(c,x,y,px,py){
 if(c==='P'){R('rgba(0,0,0,.25)',px+1,py+11,15,5);R('#4a2e18',px+7,py+8,3,7);g.fillStyle='#1f4f2a';g.beginPath();g.moveTo(px+8,py-20);g.lineTo(px-1,py+10);g.lineTo(px+17,py+10);g.fill();g.fillStyle='#2b6a36';g.beginPath();g.moveTo(px+8,py-16);g.lineTo(px+2,py+2);g.lineTo(px+13,py+2);g.fill();}
 if(c==='Q'){R('#9aa0a8',px+7,py-34,3,48);R('#5a5f66',px+1,py-42,15,10);for(let i=0;i<4;i++)R('#fff8d0',px+2+i*4-1+1,py-41,3,8);}
 if(c==='M'){R('#2f7a4f',px-4,py-12,24,6);R('#3f9a62',px-2,py-16,20,5);R('#2f7a4f',px+1,py-20,14,5);R('#e8c040',px+7,py-26,2,7);R('#e8c040',px-4,py-7,24,1);for(const ex of [-5,18])R('#e8c040',ex,py-13+0,3,2);}
 if(c==='m'&&nb(x-1,y)!=='m'&&nb(x,y-1)!=='m'){g.fillStyle='rgba(180,220,235,.85)';g.beginPath();g.arc(px+16,py+44,30,Math.PI,0);g.fill();g.strokeStyle='#58707e';g.lineWidth=1;g.beginPath();g.arc(px+16,py+44,30,Math.PI,0);g.stroke();for(let i=1;i<4;i++){g.beginPath();g.arc(px+16,py+44,30*i/4,Math.PI,0);g.stroke();}}
 if(c==='C'){R('#7a3124',px+4,py-18,8,30);R('#5a2219',px+3,py-20,10,3);const s=(TIME*10)%20;R('rgba(220,220,220,.5)',px+6+Math.sin(TIME*2)*2,py-24-s,5,4);}
}
/* harita ustu buyuk detaylar */
function mapOverlay(cx,cy){mapOverlay3(cx,cy);
 if(MAPID==='valby'){g.strokeStyle='#eef4ee';g.lineWidth=1;g.beginPath();g.arc(11*16+8-cx,29.5*16-cy,22,0,7);g.stroke();R('#eef4ee',11*16+7-cx,29.5*16-cy-1,2,2);
  const sg=T('valby_sign');panel(12*16-cx,17*16-cy-12,txtW(sg)+8,12);txt(sg,12*16+4-cx,17*16-cy-9,'#fff',0);}
 if(MAPID==='vestegnen'){const x=12*16-cx,y=3*16-cy;R('#1d4fa3',x,y-2,16*16,14);R('#f0c838',x,y-2,16*16,2);R('#f0c838',x,y+10,16*16,2);txt(T('stadium_sign'),x+(256-txtW(T('stadium_sign')))/2,y+2,'#fff',0);}
 if(MAPID==='frederiksberg'){
  // zoo filleri (bahceden gorunur)
  for(let i=0;i<2;i++){const ex=(8+Math.sin(TIME*.3+i*2)*14+i*18)-cx,ey=(14+i*2)*16-cy,fl=Math.cos(TIME*.3+i*2)<0;R('rgba(0,0,0,.2)',ex,ey+12,22,4);R('#8e8f96',ex,ey,22,12);R('#a3a4ab',ex+2,ey+1,16,4);R('#7c7d84',ex+(fl?-6:18),ey+1,9,9);R('#7c7d84',ex+(fl?-7:25),ey+8,3,8);R('#7c7d84',ex+2,ey+11,4,4);R('#7c7d84',ex+15,ey+11,4,4);R('#fff',ex+(fl?-3:22),ey+4,2,1);}
  // kanalda kayik
  const bx=(10+((TIME*.8)%18))*16-cx,by=(13+2.2*Math.sin((10+((TIME*.8)%18))/4.0))*16+6-cy;R('#6b3b1f',bx,by,18,6);R('#9a5a2c',bx+1,by,16,2);person(bx+1,by-10,2,0,PALS.gard);
  // balikcillar
  for(const [hx,hy] of [[13,12],[36,15]]){const px=hx*16-cx,py=hy*16-cy;R('#9aa3ad',px+5,py-2,6,6);R('#9aa3ad',px+9,py-8,2,7);R('#d8dde2',px+9,py-10,4,3);R('#e8c040',px+13,py-9,4,1);R('#5a5f66',px+6,py+4,1,6);R('#5a5f66',px+9,py+4,1,6);}
 }
}
