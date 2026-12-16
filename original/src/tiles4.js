/* ===== PARTI 7: kyst, hav, højhuse, pension, Superkilen - nye tiles og tabelaer ===== */
const HICOL=['#d8a03a','#c8584a','#5a8fc8','#6aa85a','#c87ab0','#e0c050','#58b0b0'];
function tile4(c,x,y,px,py,h){
 switch(c){
 case 'd':{R('#e8d49a',px,py,16,16);R('#f2e2b0',px+(h&7),py+((h>>3)&7),3,1);R('#d6bf82',px+((h>>6)&7)+6,py+((h>>9)&7)+6,2,1);if(nb(x,y+1)==='i'){const w=Math.sin(TIME*2+x*.7)*1.5;R('#f8f4ea',px,py+13+w,16,2);R('#cbb67e',px,py+15,16,1);}break;}
 case 'i':{R('#2a6ea8',px,py,16,16);const t=TIME*1.6+x*.9+y*.6;R('#3c84c0',px+((t*3)|0)%16,py+3+(h&3),6,1);R('#4a94cc',px+((t*2+8)|0)%16,py+10,5,1);if((h&15)===3)R('#cfe6f6',px+((t*4)|0)%14,py+7,2,1);if(nb(x,y-1)==='d'||nb(x-1,y)==='d'){R('rgba(248,244,234,.7)',px,py,16,1+((Math.sin(TIME*2+x)+1)|0));}break;}
 case '%':{R('#d8c48a',px,py,16,16);for(let i=0;i<4;i++){const ox=((h>>(i*3))&11),sw=Math.sin(TIME*2+x+i)*1;R('#8aa25a',px+ox+sw,py+3+i*3,1,5);R('#a6b86a',px+ox+2+sw,py+4+i*3,1,4);}break;}
 case '-':{R(nb(x,y)==='-'&&(nb(x,y-1)==='d'||nb(x-1,y)==='d'||nb(x+1,y)==='d')?'#e8d49a':'#2a6ea8',px,py,16,16);const hor=nb(x-1,y)==='-'||nb(x+1,y)==='-';
   if(hor){R('#8a6238',px,py+3,16,10);for(let i=0;i<16;i+=4)R('#6e4a28',px+i,py+3,1,10);R('#4a3018',px+2,py+13,2,3);R('#4a3018',px+12,py+13,2,3);}
   else{R('#8a6238',px+3,py,10,16);for(let i=0;i<16;i+=4)R('#6e4a28',px+3,py+i,10,1);}break;}
 case '9':{const id=MAPID==='brondby'?((x/6|0)+(y>8?3:0))%7:0;const col=HICOL[id];const top=nb(x,y-1)!=='9',bot=nb(x,y+1)!=='9',lf=nb(x-1,y)!=='9',rt=nb(x+1,y)!=='9';
   R('#b8b4ac',px,py,16,16);for(let r=0;r<4;r++){R('#5a6070',px+2,py+1+r*4,5,2);R('#5a6070',px+9,py+1+r*4,5,2);if(((h>>r)&3)===0)R(col,px+2,py+3+r*4,5,1);if(((h>>(r+4))&3)===1)R('#7a9a4a',px+9,py+3+r*4,5,1);}
   if(isNight()&&((h>>3)&3)===0)R('#ffe08a',px+2,py+5,5,2);R(col,lf?px:px+15,py,1,16);if(lf)R(col,px+1,py,1,16);if(rt)R('#8a867e',px+15,py,1,16);
   if(top){R('#7a766e',px,py,16,3);R(col,px,py+3,16,1);}if(bot){R('#4a4e58',px+5,py+10,6,6);R('#9fc8e0',px+6,py+11,4,5);}break;}
 case ',':{R('#8a7a5a',px,py,16,16);R('#7a6a4a',px+(h&7),py+((h>>3)&7)+3,4,2);if(nb(x,y-1)!==','){R('#c8c8c8',px,py,16,2);for(let i=0;i<16;i+=4)R('#888',px+i,py-6,1,8);R('rgba(220,220,220,.6)',px,py-5,16,1);}if((h&31)===7){R('#ff8a1a',px+6,py+6,4,6);R('#fff',px+6,py+8,4,1);}if((h&63)===12){R('#d8a03a',px+2,py+4,12,6);R('#2a2a2a',px+3,py+10,3,3);R('#2a2a2a',px+10,py+10,3,3);}break;}
 case '0':{const top=nb(x,y-1)!=='0',bot=nb(x,y+1)!=='0'&&nb(x,y+1)!=='D';R('#f4f0e6',px,py,16,16);
   if(top){R('#a8392b',px,py,16,6);R('#8a2a1e',px,py+5,16,1);if(x%3===0){R('#a8392b',px+3,py-6,10,6);R('#f4f0e6',px+5,py-3,6,3);}}
   else{R('#e8e2d2',px,py+15,16,1);R('#3a4a5c',px+3,py+3,4,7);R('#3a4a5c',px+9,py+3,4,7);R('#7ea3c4',px+4,py+4,2,3);R('#7ea3c4',px+10,py+4,2,3);if(isNight()&&(h&3)===1){R('#ffe08a',px+4,py+4,2,5);}}
   if(bot){R('#c8c0aa',px,py+13,16,3);}break;}
 case '*':{R('#2a6ea8',px,py,16,16);R('#3a2a1e',px+2,py+12,2,4);R('#3a2a1e',px+12,py+12,2,4);const top=nb(x,y-1)!=='*';R('#3fb0b0',px,py+(top?4:0),16,top?8:12);for(let i=0;i<16;i+=3)R('#2f9090',px+i,py+(top?4:0),1,top?8:12);
   if(top){R('#f4f0e6',px,py+2,16,2);R('#3fb0b0',px+2,py,12,2);}R('#7a5232',px,py+12,16,1);break;}
 case '+':{tile4('d',x,y,px,py,h);R('#c8102e',px+3,py-14,10,8);R('#fff',px+3,py-10,10,1);R('#f4f0e6',px+4,py-6,8,4);R('#8a6238',px+4,py-2,2,16);R('#8a6238',px+10,py-2,2,16);R('#8a6238',px+4,py+6,8,1);break;}
 case '$':{R('#d8c48a',px,py,16,16);R('#f4f0e6',px,py+2,16,13);R('#2a6ea8',px,py,16,4);if(nb(x,y+1)!=='$'){R('#3a2a1e',px+5,py+8,6,7);}else{R('#9fc8e0',px+3,py+6,10,5);}break;}
 case ';':{R('#4f9a3c',px,py,16,16);R('#8a8a92',px+4,py+3,8,10);R('#a8a8b0',px+5,py+2,6,2);R('#6a6a72',px+5,py+6,6,1);R('#6a6a72',px+5,py+8,4,1);R('rgba(0,0,0,.25)',px+4,py+13,9,2);if((h&7)===2){R('#e83a5a',px+2,py+12,2,2);R('#ffe36e',px+12,py+12,2,2);}break;}
 case 'æ':{R('#c8304a',px,py,16,16);R('#d84a5a',px+(h&7),py+((h>>3)&7),5,4);R('#a82038',px+((h>>5)&7)+7,py+((h>>8)&7)+7,4,3);if((x+y)%7===0){R('#3a3a42',px+3,py+3,10,2);}break;}
 case 'ø':{R('#2a2a30',px,py,16,16);const k=(x*2+y*3)%7;g.fillStyle='#f4f4f4';for(let i=0;i<16;i++){const yy=py+((i+k*2+Math.sin((x*16+i)*.18)*4)%16+16)%16;g.fillRect(px+i,yy|0,1,1);}if((h&31)===5){R('#f4f4f4',px+4,py+6,8,4);R('#2a2a30',px+5,py+7,6,2);}break;}
 default:R('#000',px,py,16,16);}
}
const _mo4=mapOverlay3;mapOverlay3=function(cx,cy){_mo4(cx,cy);const S16=v=>v*16;
 if(MAPID==='brondby'){sign('BRØNDBY STRAND PARKERNE',S16(14)-cx,S16(2)+4-cy,'#4a5262');sign('BRØNDBY STRAND CENTRUM',S16(10.5)-cx,S16(18)+2-cy,'#c8102e');sign('BRØNDBY STRAND ST.',S16(26)-cx,S16(18)+2-cy,'#1d4fa3');
  sign('BRØNDEN',S16(43.5)-cx,S16(3)+2-cy,'#62307a');sign('PENSION BRØNDBYHUS',S16(12)-cx,S16(29)-12-cy,'#2f5f3a');sign('KØGE BUGT STRANDPARK',S16(22)-cx,S16(34)-cy,'#c08a3a');sign('BRØNDBY LYSTBÅDEHAVN',S16(51)-cx,S16(28)+2-cy,'#1d4fa3');sign('ESPLANADEPARKEN',S16(30)-cx,S16(15)+3-cy,'#2f6b3a');
  sign(T('bs_pcb'),S16(32)-cx,S16(10)+4-cy,'#ff8a1a','#10142a');
  // pensionens flag og have-bænke
  const fx=S16(18)+8-cx,fy=S16(29)-cy;R('#d8dde2',fx,fy-20,2,24);R('#c8102e',fx+2,fy-20+Math.sin(TIME*5),10,7);R('#fff',fx+5,fy-20+Math.sin(TIME*5),2,7);R('#fff',fx+2,fy-17+Math.sin(TIME*5),10,1);}
 if(MAPID==='amager'){sign('AMAGER STRAND ST.',S16(3)-cx,S16(12)-10-cy,'#e8b800','#10142a');sign('AMAGER STRANDPARK',S16(22.5)-cx,S16(11)+2-cy,'#2a6ea8');sign('HELGOLAND',S16(41)-cx,S16(1)-10-cy,'#3fb0b0');sign('LAGUNEN',S16(15)-cx,S16(12)-cy,'#2a6ea8');
  for(let i=0;i<5;i++){const wx=S16(45+((i*2)%5))-cx,wy=S16(4+i*7)-cy;R('#e8eef2',wx+7,wy-26,2,30);const a=TIME*2+i;for(let k=0;k<3;k++){const an=a+k*2.094;g.strokeStyle='#f4f8fa';g.lineWidth=2;g.beginPath();g.moveTo(wx+8,wy-26);g.lineTo(wx+8+Math.cos(an)*12,wy-26+Math.sin(an)*12);g.stroke();}}
  const kx=S16(40)+Math.sin(TIME*.4)*60-cx,ky=S16(16)-cy;g.fillStyle='#ff4a9a';g.beginPath();g.moveTo(kx-14,ky-40);g.quadraticCurveTo(kx,ky-52,kx+14,ky-40);g.lineTo(kx,ky-36);g.fill();g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=1;g.beginPath();g.moveTo(kx,ky-36);g.lineTo(kx+2,ky);g.stroke();R('#1a1a24',kx,ky,3,6);R('#ffe36e',kx-3,ky+6,10,2);}
 if(MAPID==='vedbaek'){sign('VEDBÆK ST.',S16(9.5)-cx,S16(12)-10-cy,'#7a3a2a');sign('VEDBÆK STRANDVEJ',S16(26)-cx,S16(10)-cy,'#4a5262');sign('VEDBÆK HAVN',S16(36)-cx,S16(13)+3-cy,'#1d4fa3');sign('NORDSTRAND',S16(33)-cx,S16(1)-cy,'#c08a3a');sign('SYDSTRAND',S16(33)-cx,S16(23)-cy,'#c08a3a');sign('TRØRØD SKOV',S16(2)-cx,S16(6)-cy,'#2f6b3a');
  for(let i=0;i<3;i++){const sx=S16(38+i*2)-cx+Math.sin(TIME*.5+i)*8,sy=S16(3+i*12)-cy;R('#f4f4f4',sx,sy+6,14,3);R('#8a6238',sx+6,sy-10,1,16);g.fillStyle='#fff';g.beginPath();g.moveTo(sx+7,sy-10);g.lineTo(sx+14,sy+4);g.lineTo(sx+7,sy+4);g.fill();}}
 if(MAPID==='christiania'){sign('CHRISTIANSHAVN ST.',S16(5)-cx,S16(4)+4-cy,'#e8b800','#10142a');const gx=S16(20)-cx,gy=S16(3)-cy;R('#5a3a24',gx-34,gy-6,68,16);R('#e83a5a',gx-33,gy-5,66,14);txt('CHRISTIANIA',gx-31,gy-2,'#ffe36e',0);
  R('#2a2a30',gx-34,gy+50,68,12);txt(T('ch_eu'),gx-txtW(T('ch_eu'))/2,gy+53,'#fff',0);
  sign('DEN GRÅ HAL',S16(29.5)-cx,S16(8)+2-cy,'#6a6a72');sign('STADSGRAVEN',S16(40)-cx,S16(12)-cy,'#2a6ea8');
  for(let i=0;i<6;i++){const mx=S16(2+i*2.3)-cx,my=S16(9)-cy;R(['#e83a5a','#ffe36e','#62e07a','#4aa8ff','#ff9a3a','#c87ab0'][i],mx+2,my+4,20,6);R('#fff',mx+6,my+6,4,2);}}
 if(MAPID==='norrebro'){sign('NØRREBROGADE',S16(24)-cx,S16(2)+3-cy,'#4a5262');sign('NØRREBRO ST.',S16(44)-cx,S16(6)+2-cy,'#1d4fa3');sign('ASSISTENS KIRKEGÅRD',S16(8)-cx,S16(6)+3-cy,'#2f6b3a');
  sign('SUPERKILEN',S16(28.5)-cx,S16(7)+2-cy,'#c8304a');sign(T('nb_red'),S16(28.5)-cx,S16(12)+4-cy,'#a82038');sign(T('nb_black'),S16(28.5)-cx,S16(18)-cy,'#10142a');sign(T('nb_green'),S16(28.5)-cx,S16(23)+4-cy,'#2f6b3a');
  const nt=isNight();const neon=[['#ff4a9a','HOTEL'],['#62e07a','PHARMACY'],['#ffe36e','DONUTS'],['#4aa8ff','CAFE']];neon.forEach((n,i)=>{const nx=S16(20+i*5)-cx,ny=S16(8)-cy;R('#2a2a30',nx+8,ny-2,2,20);R('#10142a',nx-2,ny-14,txtW(n[1])+6,11);txt(n[1],nx+1,ny-12,nt||((TIME*2+i)|0)%3?n[0]:'#555',0);});
  // blæksprutterutsjebane og springvand
  const ox=S16(33)-cx,oy=S16(26)-cy;R('#e83a5a',ox,oy,22,14);R('#e83a5a',ox+4,oy-8,14,10);R('#fff',ox+7,oy-5,3,3);R('#fff',ox+13,oy-5,3,3);for(let i=0;i<4;i++)R('#c8304a',ox+i*6,oy+14,3,8+Math.sin(TIME*3+i)*2);
  const fx=S16(24)-cx,fy=S16(19)-cy;R('#d8c8a0',fx,fy,18,8);R('#9fc8e0',fx+2,fy+1,14,5);for(let i=0;i<3;i++)R('#cfe6f6',fx+8+Math.sin(TIME*4+i)*2,fy-4-i*2,2,2);}
};
