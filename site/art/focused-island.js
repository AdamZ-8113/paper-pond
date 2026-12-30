import { sheet, rect, oval, line, cut } from './paper.js';
import { ease, mix, pi, pulse, seam } from './focused-layout.js';
import { coast } from './focused-motion.js';

export function cove(c) {
  sheet(c,'#e7d4ad');
  cut(c,'M0 132 Q225 34 522 87 C1095 171 1378 -29 1776 148 L1776 0 L0 0Z','#f1e5c9',.53);
  cut(c,'M0 92 Q236 15 545 64 C1107 133 1425 -46 1776 110 L1776 0 L0 0Z','#abcac6',.57);
  line(c,'M31 62 Q151 24 274 29 M1340 39 Q1482 25 1578 46','#d1e1d5',5);
  cut(c,'M0 794 Q531 906 970 822 Q1340 766 1776 810 L1776 888 L0 888Z','#dcc69b',.32);
}

export function beach(c) {
  sheet(c,'#e2cba3');
  cut(c,'M0 154 Q362 308 805 130 Q1010 33 1776 37 L1776 0 L0 0Z','#edd8b0',.41);
  cut(c,'M0 809 Q501 842 988 746 Q1417 675 1776 815 L1776 888 L0 888Z','#dabe8f',.37);
}

export function surf(c,t) {
  const reach=pulse(ease(t));
  const curl=74*Math.sin(2*pi*t)*reach;
  c.save();
  c.translate(1669-638*reach,0);
  // The upper part of the wave breaks first. Its foam bends back as the
  // lower part comes ashore, then the water drains behind the pebbles.
  const edge=(dx,width,color,depth)=>{
    cut(c,'M'+dx+' 0 C'+(dx-124-curl)+' 190 '+(dx+12-curl)+' 258 '+(dx-width)+' 419 Q'+
      (dx-width-33+curl)+' 525 '+(dx-29+curl)+' 640 Q'+(dx+12+curl)+' 730 '+(dx-23)+
      ' 888 L1800 888 L1800 0Z',color,depth);
  };
  edge(-18,70+14*reach,'#f3e6c0',.7);
  edge(15,64,'#a6c8c5',.75);
  edge(175,101,'#8fb7ba',.46);
  line(c,'M'+(14-curl*.65)+' 77 q-29 67 -21 145 M11 391 Q'+(-40+curl)+' 493 1 557 M'+
    (58+curl)+' 692 q32 76 -6 168','#d9e6d6',5);
  c.restore();
}

export function cloth(c,{x,y,w,h}) {
  for (const side of [x-66,x+w+43]) {
    for(let i=y-4;i<=y+h+4;i+=26) {
      rect(c,side,i,26,16,4,'#c39a67',.41);
    }
  }
  rect(c,x-51,y-50,w+102,h+100,19,'#f5e4bd',.95);
  for(const end of [x-39,x+w+28]){
    rect(c,end,y-50,11,h+100,1,'#88a498',.44);
  }
  seam(c,x-18,y-30,w+36,h+60,7,'#cea97c',3.5);
}

export function chest(c,{x,y,w,h}) {
  c.save();
  c.translate(x,y);
  // The inventory is inset from the edges of the wooden tray.
  rect(c,-48,-40,w+96,h+144,24,'#8d5336',1.32);
  rect(c,-48,h+37,w+96,57,16,'#ad7047',.6);
  for (const side of [2,w-49]) {
    rect(c,side,h+21,47,84,2,'#c89f68',.67);
    for(const v of [59,87]) oval(c,side+23.5,h+v,4.8,4.8,'#8f643f',.17);
  }
  rect(c,-48,-43,w+96,h+88,23,'#c68a55',.83);
  rect(c,-26,-22,w+52,h+43,16,'#67432d',.58);
  rect(c,-9,-7,w+18,h+14,12,'#836048',.17);
  for (const side of [2,w-49]) {
    rect(c,side,-45,47,24,4,'#caa878',.59);
    rect(c,side,h+20,47,25,3,'#ddba81',.66);
  }
  rect(c,w/2-40,h+25,80,66,8,'#dab780',.95);
  oval(c,w/2,h+50,11,11,'#513b2c',.23);
  rect(c,w/2-5,h+53,10,22,3,'#513b2c',.16);
  c.restore();
}

export function lid(c,{x,y,w,h},t) {
  // Project the rigid planks about the rear hinge. Advancing the front
  // edge at a steady pace keeps the actual reveal spread over the line.
  const tilt=ease(t/.93);
  const projection=1-1.263*tilt-.026*pulse(ease((t-.78)/.22));
  const height=h+91;
  const edge=height*projection;
  const thickness=16+15*Math.sqrt(Math.max(0,1-projection*projection));
  c.save();
  c.translate(x,y-44);
  const panel=(u,v,width,length,r,color,depth)=>{
    const start=v*projection;
    const end=(v+length)*projection;
    if(Math.abs(end-start)<1) return;
    rect(c,u,Math.min(start,end),width,Math.abs(end-start),r,color,depth);
  };
  panel(-49,0,w+98,height,23,'#9d5d39',1.3);
  if(projection>0) {
    panel(-42,7,w+84,height-17,19,'#b77647',.65);
    for(let j=1;j<5;j++) line(c,'M-43 '+edge*j/5+' h'+(w+86),'#975f3c',4*projection);
    for(const side of [2,w-49]) {
      panel(side,0,47,height,3,'#d4b27c',.86);
      for(const f of [.09,.51,.91]) oval(c,side+23.5,edge*f,6,6*projection,'#8d633f',.21);
    }
    panel(w/2-40,height-59,80,55,9,'#dbb77e',.82);
  } else {
    panel(-26,51,w+52,height-129,43,'#6c4831',.39);
    panel(-12,73,w+24,height-169,19,'#96623f',.29);
    for(const side of [2,w-49]) panel(side,height-75,47,77,4,'#dcb77e',.59);
    panel(w/2-40,height-53,80,74,7,'#c79966',.61);
  }
  rect(c,-47,edge-thickness/2,w+94,thickness,6,'#bc8053',.78);
  c.restore();
}

export function basket(c,{x,y,w,h}) {
  c.save();
  c.translate(x,y);
  const handle='M-54 216 C-123 -315 '+(w+123)+' -315 '+(w+54)+' 216';
  line(c,handle,'#97623b',52);
  line(c,handle,'#d8a66e',34);
  rect(c,-68,-48,w+136,h+160,177,'#94623c',1.13);
  rect(c,-57,-41,w+114,h+143,164,'#be8353',.58);
  for(let i=55;i<w-10;i+=68) {
    rect(c,i,h+19,37,86,8,'#e0ae72',.52);
  }
  for (const k of [62,87]) {
    rect(c,35,h+k,w-70,10,4,'#ae7041',.4);
  }
  rect(c,-68,-68,w+136,h+121,151,'#e1b072',1.07);
  rect(c,-39,-40,w+78,h+64,117,'#744b32',.88);
  rect(c,-17,-16,w+34,h+29,106,'#916544',.28);
  for(const left of [-76,w+38]) rect(c,left,134,38,88,10,'#a16a3d',.61);
  c.restore();
}

export function lagoon(c) {
  sheet(c,'#a9c9c7');
  cut(c,'M0 148 Q475 68 847 143 C1209 193 1434 69 1776 139 L1776 0 L0 0Z','#8fb8b7',.48);
  cut(c,'M0 781 Q434 706 777 800 Q1130 874 1776 786 L1776 888 L0 888Z','#96b9b8',.52);
  line(c,'M86 85 Q207 61 364 72 M571 823 Q713 843 788 829 M1476 61 Q1612 44 1733 70','#dbe6d6',5);
}

export function dock(c,wide) {
  const x=wide ? -30 : 935;
  const w=1816-x;
  const y=wide ? 130 : 72;
  const n=wide ? 6 : 7;
  const height=888-2*y;
  const gap=height/n;
  rect(c,x+14,y-11,w,height+22,15,'#79664e',1.13);
  for(let i=0;i<n;i++) {
    const top=y+i*gap;
    rect(c,x,top,w,gap-3,5,i%2 ? '#c8b390' : '#cbb997',.75);
    line(c,'M'+(x+26)+' '+(top+12)+' h'+w,'#ddc69e',2.6);
    if(!wide) {
      oval(c,x+24,top+gap*.23,4,4,'#876a4f',.17);
      oval(c,x+24,top+gap*.77,4,4,'#876a4f',.17);
    }
  }
  for(const side of [x+65,1708]) {
    for (const top of [y,y+height]) {
      oval(c,side,top,43,43,'#876a50',1.1);
      oval(c,side,top-8,39,39,'#b58960',.58);
      oval(c,side,top-8,30,30,'#cca97e',.36);
    }
  }
}

export function rowboat(c,t) {
  const swell=pulse(t);
  if(swell) {
    c.save();
    c.globalAlpha*=swell;
    line(c,'M187 73 Q33 113 -73 103 M213 810 Q80 783 -13 809 M809 235 Q914 382 910 446 Q902 494 864 555','#e0ebe2',11);
    c.restore();
  }
  cut(c,'M55 173 Q319 48 640 125 Q816 183 895 444 Q816 701 640 766 Q319 844 55 715 Q-20 444 55 173Z','#73553d',1.11);
  cut(c,'M64 188 Q319 73 636 148 Q802 208 875 444 Q792 696 636 743 Q319 815 64 700 Q-1 444 64 188Z','#d6a36c',.77);
  cut(c,'M95 209 Q326 114 626 183 Q754 225 836 444 Q750 666 626 708 Q326 776 95 677 Q38 444 95 209Z','#885e43',.68);
  cut(c,'M119 234 Q321 157 616 208 Q741 259 801 444 Q741 630 616 678 Q321 732 119 654 Q69 444 119 234Z','#a3aaa0',.46);
  line(c,'M157 255 Q431 225 591 246 M157 635 Q454 659 591 644 M697 307 L769 444 L697 581','#89968e',5);
  for(const y of [165,695]) {
    rect(c,334,y-49,174,64,18,'#845338',.75);
    rect(c,338,y-47,166,56,16,'#e0b886',.66);
  }
}

// Carry a basket by its handle, leaving it still once it is set down.
export function carry(c,center,t,left,draw) {
  const p=coast(t/.87);
  const settling=pulse(ease((t-.77)/.23));
  const tilt=(left ? 1 : -1)*(.084*Math.cos(1.45*pi*p)*(1-p)+.021*settling);
  c.save();
  c.translate(center+mix(left ? -391 : 888,0,p),-41*(1-ease((t-.61)/.31))+8*settling+116);
  c.rotate(tilt);
  c.translate(-center,-116);
  draw();
  c.restore();
}
