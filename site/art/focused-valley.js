import { cut, sheet, rect, line, oval } from './paper.js';
import { grass, seam } from './focused-layout.js';

// Broad, quiet pieces of scenery. Details stay at the edges, leaving the
// middle free for counting. Every drawing on this sheet uses stage units.
export function meadow(c) {
  sheet(c,'#dae1c9');
  cut(c,'M0 218 Q252 112 579 182 Q1010 291 1776 91 L1776 888 L0 888Z','#c8d4b3',.52);
  cut(c,'M0 385 Q318 284 789 353 Q1298 420 1776 278 L1776 888 L0 888Z','#bccaab',.73);
  grass(c,'#8f9e73','#a5b27c');
}

export function strawNest(c,{w,h}) {
  // Taper the outer straw bands, keeping the central hollows distinct.
  const rim=(e,color,depth)=>{
    c.save();
    c.translate(w/2,h/2);
    c.scale((w+e*2)/100,(h+e*2)/100);
    cut(c,'M-50 -1 C-50 -47 -41 -50 0 -50 C38 -50 50 -47 50 -1 C50 45 41 50 0 50 C-42 50 -50 46 -50 -1Z',color,depth);
    c.restore();
  };
  rim(72,'#ad7852',1.26);
  rim(52,'#dba968',.71);
  rim(28,'#c38852',.47);
  rim(15,'#d4a667',.29);
  for (const bottom of [false,true]) {
    c.save();
    if (bottom) { c.translate(w,h); c.rotate(Math.PI); }
    cut(c,'M-29 28 Q31 -57 246 -52 Q104 -31 -29 28Z','#e2b47c',.56);
    line(c,'M6 12 Q40 -21 153 -18','#ab7850',5);
    for(let i=0;i<3;i++) {
      c.save();
      c.translate(w*(.19+i*.24),i===1 ? -59 : -47);
      c.rotate(i===1 ? .067 : -.073);
      cut(c,'M-77 -12 Q39 -4 195 22 Q45 19 -77 -12Z','#e6b879',.56);
      cut(c,'M-49 25 Q63 -15 163 -25 Q82 -13 -49 25Z','#c48850',.47);
      c.restore();
    }
    c.translate(w,0);
    cut(c,'M-175 -11 Q-71 -42 37 12 Q-60 -17 -175 -11Z','#e9bc7c',.53);
    cut(c,'M-143 -52 Q21 -35 58 103 Q-4 2 -143 -52Z','#cf9457',.48);
    c.restore();
  }
}

export function trail(c,{w,h}) {
  // A winding strip passes under the guide and out beyond the right edge.
  c.save();
  c.scale(w/100,h/100);
  cut(c,'M-260 61 C-51 105 -41 86 -17 29 C-2 -13 9 -16 47 -11 C95 -2 130 -39 260 -14 L260 120 C127 87 87 133 36 109 Q7 100 -12 113 Q-30 135 -260 110Z','#d8bf8f',.82);
  cut(c,'M-17 29 Q-9 -7 19 -13 Q-7 -2 -17 29Z M56 -5 Q82 -10 111 -19 Q101 -9 56 -5Z','#e3cc9f',.4);
  cut(c,'M-34 117 Q-14 92 15 104 Q-15 99 -34 117Z M53 110 Q93 114 140 107 Q79 122 53 110Z','#c4a876',.32);
  c.restore();
}

export function plot(c,{w,h}) {
  rect(c,-60,-35,w+120,h+103,142,'#ab805b',1);
  rect(c,-45,-29,w+90,h+80,136,'#c99f72',.49);
  for(const bottom of [false,true]) {
    c.save();
    if(bottom){ c.translate(w,h+22); c.rotate(Math.PI); }
    cut(c,'M-16 25 Q26 -41 290 -18 Q106 -4 -16 25Z','#d6b184',.34);
    line(c,'M-21 54 Q-1 23 74 11','#b48c64',4);
    c.restore();
  }
}

export function stream(c,{w}) {
  c.save();
  c.translate(0,-444);
  rect(c,-86,0,w+172,888,0,'#a7c8c8',.66);
  for (const far of [false,true]) {
    c.save();
    if (far) { c.translate(w,888); c.rotate(Math.PI); }
    cut(c,'M-103 0 L-47 0 C-89 253 -18 608 -53 888 L-101 888Z','#ced8b4',.59);
    cut(c,'M-101 0 L-66 0 C-104 274 -40 611 -72 888 L-101 888Z','#a8b681',.57);
    line(c,'M-27 81 Q-33 147 -22 215 M6 611 Q16 732 1 819','#dfebd4',5.1);
    line(c,'M-7 140 Q-11 197 1 272 M25 692 L20 788','#85acb3',3.2);
    c.restore();
  }
  c.restore();
}

export function hollow(c) {
  sheet(c,'#aeb5a0');
  cut(c,'M-12 497 L91 192 Q271 8 532 32 Q967 -61 1389 52 L1610 144 L1776 357 L1776 888 L0 888Z','#797d73',.74);
  cut(c,'M0 502 L84 200 L275 73 L541 31 L612 86 L240 232Z M1055 12 L1389 52 L1610 144 L1746 426 L1490 189Z','#969a89',.62);
  cut(c,'M57 815 Q66 234 339 144 C544 44 1234 62 1435 135 Q1710 190 1725 824 L1682 888 L94 888Z','#655d55',.8);
  cut(c,'M83 783 Q196 305 402 296 Q895 178 1395 281 Q1663 374 1712 813 L1678 888 L87 888Z','#817768',.44);
  cut(c,'M1 771 Q844 815 1776 747 L1776 888 L1 888Z','#9e927b',.61);
}

export function bed(c,x,y,size) {
  const w = size*.93;
  rect(c,x-w/2,y-w*.25,w,w*.66,w*.19,'#b57e50',.96);
  rect(c,x-w/2,y-w*.28,w,w*.62,w*.2,'#efdaa7',.84);
  seam(c,x-w*.46,y-w*.24,w*.92,w*.54,w*.16,'#bf985d',Math.max(2.8,size*.009));
  rect(c,x+w*.096,y-w*.14,w*.33,w*.35,w*.09,'#fff0ce',.7);
}

export function quilt(c,x,y,size,t) {
  if(!t) return;
  c.save();
  c.translate(x,y+size*.422);
  c.scale(size/100,size/100);
  const depth=26*t;
  rect(c,-45,-depth,90,depth,Math.min(11,depth/2),'#7d9d9c',.95);
  rect(c,-45,-depth,90,depth*.33,depth*.16,'#a6c0b6',.73);
  c.restore();
}

export function table(c,{x,y,w,h}) {
  rect(c,x,y+15,w,h,32,'#8c6649',.96);
  rect(c,x,y,w,h,32,'#d1a677',.91);
  const boards = Math.ceil(h/158);
  for(let i=1;i<boards;i++) {
    line(c,'M'+x+' '+(y+h*i/boards)+' h'+w,'#ba9269',3.3);
  }
}

export function bank(c,x) {
  sheet(c,'#afcbc7');
  c.save();
  c.translate(x,0);
  // The water's edge separates the passengers from the waiting group.
  cut(c,'M11 0 C-112 297 62 567 -22 888 L1776 888 L1776 0Z','#d8dfc3',.71);
  cut(c,'M43 0 C-53 279 93 590 22 888 L1776 888 L1776 0Z','#e2cea3',.9);
  cut(c,'M122 0 Q219 81 324 97 Q683 177 1362 127 L1776 0Z','#bbc398',.71);
  line(c,'M-45 14 Q-78 145 -66 252 M-54 772 Q-57 820 -66 875','#e3ead0',5.1);
  c.restore();
}

export function raft(c,{x,y,w,h}) {
  const logs = Math.max(3,Math.round((h+50)/94));
  const gap = (h+50)/logs;
  for(let i=0;i<logs;i++) {
    const top = y-25+gap*i;
    rect(c,x-52,top,w+104,gap-2,gap*.33,i%2?'#b8804e':'#c89159',.84);
    line(c,'M'+(x+4)+' '+(top+gap*.19)+' h'+(w-12),'#dfac71',4);
    oval(c,x-28,top+gap*.5,16,gap*.405,'#845b3d',.43);
    oval(c,x-28,top+gap*.5,12,gap*.33,'#dfa466',.28);
  }
  for (const right of [false,true]) {
    const stake = right ? x+w+16 : x+8;
    rect(c,stake,y-26,13,h+50,6,'#eee1b3',.92);
    for(const top of [y-1,y+h-22]) rect(c,stake-6,top,26,18,5,'#d4ba87',.74);
  }
}
