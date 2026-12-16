/* ===== Valby (genis) + Holte + sinema: yeni tile'lar ve tabelalar ===== */
function tile3(c,x,y,px,py,h){
 switch(c){
 case 'y':{R('#9fc8e0',px,py,16,16);R('#c8e4f2',px+1,py+1,6,6);R('#c8e4f2',px+9,py+9,6,6);R('#5d7f96',px,py+7,16,1);R('#5d7f96',px+7,py,1,16);if(nb(x,y-1)!=='y'){R('#e8f4fa',px,py,16,2);}if(nb(x,y+1)!=='y'&&nb(x,y+1)!=='D')R('#7a8a96',px,py+14,16,2);break;}
 case '1':case '2':case '3':case '8':{
  if(MAPID==='cinema'&&c==='2'){R('#5a1a24',px,py,16,16);for(let i=0;i<2;i++){R('#a8243a',px+1+i*8,py+3,6,10);R('#c8304a',px+1+i*8,py+3,6,3);R('#3a0e16',px+1+i*8,py+13,6,2);}break;}
  const base=c==='8'?'A':'I';tile2(base,x,y,px,py,h);
  if(c==='8'){R('#2a2a33',px+2,py+2,12,14);R('#9fc8e0',px+3,py+3,10,13);R('#2a2a33',px+7,py+3,1,13);break;}
  if(c==='3'){R('#3a2414',px,py+2,16,14);R('#5a3a20',px+1,py+3,14,13);for(let i=2;i<16;i+=3)R('#3a2414',px+i,py+3,1,13);break;}
  R('#1a1a24',px+2,py+2,12,14);R('#3b4a6a',px+3,py+3,10,13);R('#ffe36e',px+3,py+3,10,1);R('#2a2a33',px+7,py+3,1,13);break;}
 case '4':{R('#b9b4aa',px,py,16,16);R('#3a2a1e',px+2,py,12,16);break;}
 case '5':{R('#4f9a3c',px,py,16,16);const k=(x-38)+(y-23);R('#7a5232',px+2,py+14-k*4-4,14,3);R('#5e3c22',px+4,py+14-k*4,2,4+k*2);R('#5e3c22',px+12,py+14-k*4,2,4+k*2);break;}
 case '6':{R('#f4f0e6',px,py,16,16);R('#e0d8c8',px,py+14,16,2);if((x+y)%2===0){R('#7ea3c4',px+5,py+3,6,8);g.fillStyle='#f4f0e6';}if(nb(x,y-1)!=='6')R('#a8392b',px,py,16,5);break;}
 case '7':{R('#efe6cc',px,py,16,16);R('#d8ccaa',px,py+15,16,1);if(nb(x,y-1)!=='7'){R('#b9ad8a',px,py,16,3);}else{R('#3b4a5c',px+1,py+4,14,5);R('#6d86a3',px+2,py+5,5,3);R('#6d86a3',px+9,py+5,5,3);}if(nb(x,y+1)!=='7'&&x===34){R('#3a2a1e',px+4,py+4,8,12);}break;}
 default:tile4(c,x,y,px,py,h);}
}
function sign(t,x,y,bg,fg){const w=txtW(t)+8;R('#10142a',x-w/2-1,y-1,w+2,12);R(bg||'#1b5fae',x-w/2,y,w,10);txt(t,x-w/2+4,y+2,fg||'#fff',0);}
function mapOverlay3(cx,cy){
 const S16=v=>v*16;
 if(MAPID==='valby'){
  sign('NORDISK FILM',S16(7.5)-cx,S16(5)+4-cy,'#8e1e24');
  sign('SPINDERIET',S16(22)-cx,S16(6)-cy,'#2b4f8f');
  // biograf markizi
  const bx=S16(39.5)-cx,by=S16(5)+2-cy;R('#10142a',bx-26,by-1,52,14);R('#c8102e',bx-25,by,50,12);txt('BIOGRAF',bx-20,by+3,'#ffe36e',0);for(let i=0;i<8;i++)R(((TIME*6+i)|0)%2?'#fff8a0':'#7a5a20',bx-24+i*7,by+12,2,2);
  sign(T('bowl_sign'),S16(21.5)-cx,S16(12)+3-cy,'#62307a','#ffe36e');
  sign('CARLSBERG BYEN',S16(53)-cx,S16(19)+2-cy,'#2f6b3a');
  sign('SØNDERMARKEN',S16(52)-cx,S16(13)+3-cy,'#2f6b3a');
  sign('VALBY LANGGADE',S16(30)-cx,S16(2)+2-cy,'#4a5262');
  sign('TOFTEGÅRDS PLADS',S16(16)-cx,S16(23)-cy,'#4a5262');
  sign('VALBY IDRÆTSPARK',S16(12)-cx,S16(29)+2-cy,'#4a5262');
  // Elefantporten: kule + dort fil
  const ex=S16(52)-cx,ey=S16(26)-cy;R('#8e3b2b',ex-14,ey-46,28,40);R('#7a3124',ex-14,ey-46,28,4);R('#5d9c8a',ex-10,ey-62,20,16);R('#4f8a78',ex-2,ey-70,4,8);R('#c8b98a',ex-6,ey-38,12,10);R('#3a2414',ex-5,ey-37,10,9);
  for(const fx of [-16,-6,6,16]){R('#c9c2b0',fx+ex-4,ey-6,9,10);R('#b0a994',fx+ex-4,ey+2,2,4);R('#b0a994',fx+ex+3,ey+2,2,4);R('#c9c2b0',fx+ex+(fx<0?-3:4),ey-4,3,8);}
  // Nordisk Film kirmizi cephe kiris
  for(let i=0;i<14;i++){R('#a8243a',S16(i)-cx,S16(9)-cy,16,2);}
 }
 if(MAPID==='holte'){
  sign('HOLTE MIDTPUNKT',S16(10)-cx,S16(8)-cy,'#4a5262');
  sign('REPRISE',S16(6.5)-cx,S16(14)+2-cy,'#7a1a2a','#ffe36e');
  sign('HOLTE HAVN',S16(13)-cx,S16(17)-cy,'#1b5fae');
  sign('GEELS SKOV',S16(36)-cx,S16(16)+4-cy,'#2f6b3a');
  sign('KONGEVEJEN',S16(14)-cx,S16(4)+2-cy,'#4a5262');
  // raadhus saat kulesi
  const tx=S16(34)-cx,ty=S16(6)-cy;R('#efe6cc',tx,ty-34,16,34);R('#b9ad8a',tx,ty-36,16,3);R('#fff',tx+3,ty-30,10,10);R('#3a2a1e',tx+7,ty-29,1,5);R('#3a2a1e',tx+7,ty-25,4,1);
  // kilise kulesi
  const kx=S16(35)-cx,ky=S16(13)-cy;R('#f4f0e6',kx+2,ky-28,12,28);R('#a8392b',kx,ky-34,16,7);R('#e8c040',kx+7,ky-40,2,7);
  // Vejleso'de tekneler
  for(const [bx,by] of [[6,23],[18,21],[15,26]]){const px=S16(bx)-cx,py=S16(by)-cy+Math.sin(TIME+bx)*1;R('#f4f4f4',px,py,20,6);R('#c8102e',px,py+5,20,2);R('#2a1a10',px+9,py-16,2,16);R('#fff',px+11,py-14,8,12);}
 }
 if(MAPID==='cinema'){const w=MW*16;R('#f4f0e6',S16(2)-cx,S16(0)+4-cy,S16(10),20);R('#e0dccc',S16(2)-cx,S16(0)+22-cy,S16(10),2);R('#5a1a24',0-cx,0-cy,S16(2),S16(2));R('#5a1a24',S16(12)-cx,0-cy,S16(2),S16(2));txt(T('cin_screen'),S16(7)-cx-txtW(T('cin_screen'))/2,S16(0)+11-cy,'#7a6a5a',0);}
}
