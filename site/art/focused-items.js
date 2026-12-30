import { cut, line, oval, rect, place } from './paper.js';
import { object } from './objects.js';

// Simple, distinct silhouettes stay legible with ten pieces on the stage.
// Draw all props in the same 100 by 100 space used by the puppets.
function egg(c) {
  cut(c,'M15 57 C16 37 29 6 50 6 C72 6 85 42 85 60 Q84 94 50 94 Q16 94 15 57Z','#f0dfa9',1.25);
  cut(c,'M28 87 Q82 96 80 37 C92 65 83 95 49 94 Q37 94 28 87Z','#e0c78b',.16);
  oval(c,46,25,10,8.9,'#90a778',.22,-.51);
  oval(c,67,48,8,10,'#87a475',.25,-.58);
  oval(c,32,57,10,12,'#8da979',.2,-.35);
  oval(c,54,79,7.2,6,'#87a475',.24,-.12);
}

function leaf(c) {
  cut(c,'M16 78 C-2 31 34 10 92 10 Q80 98 16 78Z','#679561',1.1);
  cut(c,'M16 78 Q53 43 92 10 Q80 98 16 78Z','#82aa6a',.42);
  line(c,'M8 89 Q37 57 74 27','#d1d896',3.9);
  line(c,'M37 60 L37 37 M53 44 L69 43','#d1d896',2);
}

function leaves(c) {
  line(c,'M37 94 Q39 59 56 30 M47 55 L27 43 M40 75 L59 65','#56774e',4.4);
  cut(c,'M40 54 Q44 28 5 21 Q6 56 40 54Z','#85aa6a',.96);
  cut(c,'M50 44 Q38 9 86 4 Q86 41 50 44Z','#649366',1.1);
  cut(c,'M47 72 Q55 42 95 50 Q84 84 47 72Z','#72a06b',1.12);
  line(c,'M17 32 L35 49 M56 36 L74 16 M54 69 L81 55','#cbd992',1.85);
}

function flower(c) {
  line(c,'M48 93 Q56 71 49 33','#658656',5.2);
  cut(c,'M51 79 Q43 58 16 60 Q25 81 51 79Z','#70945c',.78);
  cut(c,'M52 69 Q55 51 79 51 Q76 70 52 69Z','#80a269',.82);
  for (let i=0;i<6;i++) {
    const angle = i*Math.PI/3;
    oval(c,49+18*Math.sin(angle),32-16*Math.cos(angle),11.6,14.7,
      i%2 ? '#d68a72' : '#df9b80',.83,angle);
  }
  oval(c,49,32,12,12,'#f1cc80',.91);
}

function bowl(c,water) {
  cut(c,'M4 46 L96 46 Q89 86 50 86 Q12 86 4 46Z','#bc714d',1.07);
  oval(c,50,46,46,17,'#e2a977',.64);
  oval(c,50,46,40,12,'#864e37',.2);
  if (water) {
    oval(c,50,47,39,11,'#629eb9',.22);
    line(c,'M27 45 Q41 39 55 42 M54 51 Q68 52 74 48','#c0d9d8',2);
  } else {
    for(const [x,y] of [[27,33],[44,26],[61,26],[76,34],[20,42],[36,40],[55,40],[73,45],[45,49],[62,50]]) {
      const shade = (x+y)%2===0;
      oval(c,x,y,9,9,shade?'#786082':'#705073',.48);
      oval(c,x-2,y-3,2.45,2,shade?'#ae93b4':'#a587a5',.16);
    }
  }
  cut(c,'M4 46 Q50 77 96 46 Q96 53 93 58 Q52 83 7 58Z','#dc9769',.62);
  line(c,'M16 66 Q49 83 84 66','#f1cb9a',1.95);
}

function hat(c) {
  cut(c,'M50 10 L91 83 Q55 101 9 83Z','#548697',1.17);
  cut(c,'M29 46 L35 36 L75 58 L83 71Z M16 70 L21 60 L81 87 Q68 91 53 91Z','#e6bf73',.43);
  oval(c,50,11,8,8,'#d48760',.92);
  cut(c,'M9 79 Q48 95 91 79 L93 87 Q50 103 7 87Z','#85b3b3',.81);
}

function rock(c) {
  cut(c,'M4 64 L19 38 Q23 31 35 27 L67 23 L90 43 L97 68 L78 80 L23 79 L5 73Z','#737975',1.1);
  cut(c,'M4 64 L19 38 L35 27 L67 23 L70 49 L53 66 L5 73Z','#999c90',.37);
  cut(c,'M17 41 L21 35 L35 27 L67 23 L79 34 L41 45Z','#b0b3a1',.21);
  cut(c,'M70 49 L79 34 L90 43 L97 68 L78 80Z','#898e83',.26);
}

// The stepping stones and the pebbles are smooth. Angular rocks obstruct
// the path in a separate story.
function stone(c) {
  cut(c,'M4 55 Q7 27 42 22 Q84 15 95 44 Q104 78 55 81 Q4 83 4 55Z','#737d7a',1.12);
  cut(c,'M4 55 Q7 27 42 22 Q84 15 95 44 Q94 69 47 70 Q7 70 4 55Z','#929c98',.55);
  cut(c,'M16 46 Q29 23 60 26 Q28 35 23 48Z','#aeb7ab',.23);
}

function footprint(c) {
  cut(c,'M35 80 Q34 69 24 53 Q8 31 13 26 Q21 20 40 44 Q38 7 49 5 Q59 5 59 43 Q81 16 87 24 Q93 32 73 55 Q65 66 65 79 Q65 94 49 94 Q35 94 35 80Z','#80543c',.8);
  cut(c,'M43 73 Q42 63 36 58 Q51 62 62 54 Q57 63 56 75 Q50 84 43 73Z','#9b6848',.2);
}

function coin(c) {
  oval(c,50,52,42,42,'#ad7031',1.2);
  oval(c,50,48,42,42,'#e9b851',.61);
  oval(c,50,48,35.5,35.5,'#c0883b',.41);
  oval(c,50,48,32.5,32.5,'#edc467',.35);
  // One pressed compass rose.
  cut(c,'M50 19 L56 42 L77 48 L56 54 L50 77 L44 54 L23 48 L44 42Z','#bf8634',.47);
  cut(c,'M50 19 L56 42 L50 48Z M77 48 L56 54 L50 48Z M50 77 L44 54 L50 48Z M23 48 L44 42 L50 48Z','#f5d58b',.18);
}

function gem(c,red) {
  const [shadow,mid,body,face,light] = red
    ? ['#943f3a','#b4564e','#c66859','#de8576','#e8a495']
    : ['#355d76','#467999','#6498b5','#82b3c6','#a7cdd1'];
  cut(c,'M5 37 L24 13 L76 13 L95 37 L50 91Z',shadow,1.25);
  cut(c,'M5 37 L24 13 L32 37 L50 91Z',body,.28);
  cut(c,'M32 37 L68 37 L50 91Z',mid,.15);
  cut(c,'M24 13 L76 13 L95 37 L32 37Z',face,.25);
  cut(c,'M24 13 L50 13 L32 37Z',light,.1);
  cut(c,'M50 13 L76 13 L68 37Z',body,.15);
}

function shell(c) {
  cut(c,'M50 88 C38 79 10 66 7 51 Q2 40 15 36 Q12 23 30 22 Q32 10 50 14 Q67 10 70 22 Q88 23 85 36 Q99 40 93 51 Q88 65 50 88Z','#dd957b',1.25);
  cut(c,'M50 88 Q29 54 30 22 Q33 10 50 14 Q67 10 70 22 Q70 51 50 88Z','#efb59b',.39);
  cut(c,'M50 88 Q25 58 15 36 Q12 23 30 22 Q33 53 50 88Z M50 88 Q76 58 85 36 Q88 23 70 22 Q68 53 50 88Z','#e9a58b',.32);
  line(c,'M44 73 Q19 50 17 36 M47 75 Q32 43 31 22 M50 77 L50 15 M53 75 Q67 46 70 22 M56 73 Q81 50 84 36','#f6d8b5',2.6);
  cut(c,'M38 86 Q32 73 50 73 Q68 73 62 86 L50 83Z','#e6a58d',.6);
}

function crate(c) {
  rect(c,7,7,86,86,4,'#8c5435',1.22);
  for (const x of [16,39,62]) rect(c,x,14,21,70,1,'#b87847',.4);
  cut(c,'M12 72 L72 12 L87 25 L27 85Z','#d79d64',.58);
  cut(c,'M12 25 L25 12 L85 72 L72 85Z','#e4ac6e',.62);
  for(const x of [7,82]) rect(c,x,7,11,85,1.8,'#ce925b',.64);
  for(const y of [7,81]) rect(c,7,y,86,12,1.8,'#e2af78',.7);
  for(const x of [13,87]) for(const y of [13,87]) oval(c,x,y,2,2,'#685144',.16);
}

function flag(c) {
  rect(c,14,7,5.5,88,2.75,'#6b4e39',.98);
  cut(c,'M17 13 Q42 5 59 15 Q77 24 96 12 L80 35 L94 56 Q74 67 56 58 Q40 49 17 56Z','#ba5f4d',1.05);
  cut(c,'M17 26 Q41 18 58 28 Q75 37 87 28 L80 35 L84 41 Q75 50 56 40 Q40 32 17 39Z','#f0d8aa',.41);
  oval(c,16.7,7,4.4,4.4,'#d9ad69',.55);
}

function rope(c) {
  const d='M44 51 C52 41 68 53 55 64 C37 75 19 49 36 35 C59 17 88 46 71 69 C51 95 4 69 19 33 C40 -8 107 20 88 70 Q85 77 95 87';
  c.save();
  c.shadowColor='rgba(48,34,14,.38)';
  c.shadowBlur=7;
  c.shadowOffsetX=3;
  c.shadowOffsetY=5;
  line(c,d,'#875433',14);
  c.restore();
  line(c,d,'#dfad6a',10.8);
  c.save();
  c.setLineDash([1.2,8]);
  c.lineCap='butt';
  c.strokeStyle='#a97549';
  c.lineWidth=9;
  c.stroke(new Path2D(d));
  c.restore();
}

function ball(c) {
  object(c,'ball');
}

function nest(c) {
  oval(c,50,62,46,22,'#bd8e57',.96);
  oval(c,50,62,41,17,'#805238',.36);
  place(c,50,41,72,egg,-.17);
  cut(c,'M4 56 Q50 81 96 56 Q92 93 51 93 Q12 92 4 56Z','#ab7248',1.2);
  cut(c,'M6 54 Q55 79 96 58 Q92 68 88 71 Q45 82 8 62Z','#d19f68',.56);
  cut(c,'M16 79 Q54 84 88 66 L88 73 Q44 96 20 83Z','#c38b59',.46);
  line(c,'M15 66 Q42 86 71 86 M33 67 Q67 83 89 70','#e1b57c',1.9);
}

function pond(c) {
  cut(c,'M4 58 Q8 41 34 38 C53 36 65 27 80 36 Q109 52 86 71 Q69 90 32 82 Q0 80 4 58Z','#80b0be',.91);
  cut(c,'M27 62 Q46 60 60 50 Q86 44 92 49 Q77 46 60 56 Q45 67 27 62Z','#a6cbd1',.34);
  cut(c,'M38 74 Q52 71 64 66 Q76 62 89 62 Q77 65 64 71 Q48 77 38 74Z','#6399a8',.3);
  line(c,'M12 60 Q27 55 31 56 M45 49 L57 44','#dfebd9',1.7);
  cut(c,'M22 54 Q19 32 4 24 Q10 39 14 56Z M23 55 Q21 29 30 16 Q30 41 26 53Z M27 55 Q30 43 44 35 Q40 46 34 53Z','#769064',.85);
}

function tree(c) {
  oval(c,53,83,44,11,'#7a8b6b',.55);
  cut(c,'M31 85 Q43 73 40 54 L24 38 L31 34 L43 43 L47 28 L54 28 L54 49 L72 35 L75 43 L54 60 Q54 77 61 85Z','#925f40',.95);
  cut(c,'M6 37 Q6 21 22 19 Q28 4 47 5 Q70 -1 79 17 Q95 21 94 38 Q94 55 74 56 Q59 68 43 57 Q32 63 22 56 Q6 55 6 37Z','#608865',1.16);
  cut(c,'M13 32 Q4 21 24 16 Q30 4 47 5 Q72 0 80 21 Q67 37 45 30 Q28 42 13 32Z','#82a367',.59);
  cut(c,'M41 60 L29 48 Q41 51 47 59 L63 45 L54 62Z','#925f40',.25);
  line(c,'M41 79 Q45 69 44 63','#bd8960',1.85);
}

function sunRock(c) {
  for (let i=0;i<9;i++) {
    const a=i*2*Math.PI/9;
    oval(c,65+24*Math.cos(a),28+24*Math.sin(a),4.15,1.8,'#dba341',.36,a);
  }
  oval(c,65,28,16.5,16.5,'#eab94c',.92);
  place(c,44,68,86,rock);
}

function cave(c) {
  cut(c,'M3 79 L10 49 L23 25 L52 14 L80 25 L95 58 L98 81 L82 85 L13 85Z','#787a70',1.09);
  cut(c,'M3 79 L10 49 L23 25 L52 14 L80 25 L84 38 L59 32 L30 44 L16 83Z','#a2a198',.46);
  cut(c,'M28 85 Q27 36 52 36 Q76 36 75 85Z','#413d38',.44);
  cut(c,'M28 85 Q31 36 52 36 Q35 35 31 43 Q18 59 20 84Z M52 36 Q76 36 75 85 L85 84 Q85 27 52 36Z','#888b7d',.55);
  line(c,'M32 84 Q50 79 71 84','#a87e56',2.6);
}

function bridge(c,gap) {
  cut(c,'M22 6 L78 6 Q70 32 81 49 Q94 71 77 94 L21 94 Q36 71 24 50 Q11 27 22 6Z','#7eafbb',.63);
  line(c,'M31 13 Q26 19 28 25 M66 70 Q70 75 66 86','#c9ddd8',2);
  cut(c,'M0 6 L22 6 Q14 30 26 52 Q39 74 21 94 L0 94Z M78 6 L100 6 L100 94 L77 94 Q92 71 81 49 Q70 32 78 6Z','#acb889',.63);
  for(const y of [35,64]) {
    if(gap) {
      rect(c,4,y,30,3,1,'#805237',.77);
      rect(c,66,y,30,3,1,'#805237',.77);
    } else rect(c,4,y,92,3,1,'#805237',.77);
  }
  for (let i=0;i<8;i++) {
    if(gap && i>=3 && i<5) continue;
    const x=6+11*i;
    rect(c,x,30+i%2,10,40,1.2,i%2?'#ba7e4e':'#c88f58',.77);
    for(const y of [36,65]) oval(c,x+5,y,1.15,1.15,'#765139',.2);
  }
}

function path(c,kind) {
  rect(c,4,6,92,88,9,'#b3be90',.65);
  cut(c,'M41 6 L82 6 C60 33 86 67 56 94 L13 94 Q43 63 37 42 Q33 26 41 6Z','#dfc495',.71);
  line(c,'M15 30 L18 36 L21 27 M79 75 L82 81 L87 71','#809464',2.25);
  if(kind==='blocked-path') {
    place(c,48,47,58,rock,-.1);
    place(c,30,62,37,rock,.11);
    place(c,62,60,40,rock,.16);
  } else if (kind==='puddle-path') {
    cut(c,'M23 51 C27 42 37 45 47 36 Q65 23 76 41 Q92 59 65 60 C43 60 44 71 29 64 Q20 59 23 51Z','#6197b1',.83);
    line(c,'M29 53 Q31 49 41 48 M53 54 Q60 50 71 50','#c3d9d5',2.3);
  } else if(kind!=='clear-path') {
    for (const [x,y,tilt] of [[36,79,.22],[58,61,-.02],[46,40,-.19],[62,20,.2]]) {
      if(kind==='paw-path') {
        oval(c,x,y+3,8,6,'#735139',.61,tilt);
        for(const [dx,dy] of [[-9,-4],[-3,-8],[4,-8],[9,-3]]) {
          oval(c,x+dx,y+dy,2.55,3.3,'#735139',.39,tilt);
        }
      } else place(c,x,y,kind==='leaf-path'?22:26,kind==='leaf-path'?leaf:shell,tilt);
    }
  }
}

const props = {
  'dino-egg':egg, 'berry-bowl': c=>bowl(c,false), berries:c=>bowl(c,false),
  water:c=>bowl(c,true), 'party-hat':hat, 'red-gem':c=>gem(c,true),
  'blue-gem':c=>gem(c,false), 'sun-rock':sunRock, bridge:c=>bridge(c,false),
  'broken-bridge':c=>bridge(c,true),
  leaf,leaves,flower,footprint,rock,stone,coin,shell,crate,flag,rope,ball,nest,pond,tree,cave
};
export function item(c,kind) {
  if (kind.endsWith('-path')) path(c,kind);
  else if(props[kind]) props[kind](c);
  else throw new RangeError('Unknown story prop ' + kind);
}
