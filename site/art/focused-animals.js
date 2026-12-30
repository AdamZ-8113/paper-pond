import { cut, oval, line, rect } from './paper.js';
import { pivot } from './focused-layout.js';

export const animalKinds = new Set([
  'dinosaur','pup','dog','cat','kitten','bear','lion','cub','cheetah','leopard','snake'
]);

const ink = '#39382f';
const cream = '#f4deb4';
function eye(c,x,y,size,asleep=false) {
  if (asleep) {
    line(c,'M'+(x-size*1.3)+' '+y+' q'+size*1.3+' '+size*1.2+' '+size*2.6+' 0',ink,1.2);
  } else {
    oval(c,x,y,size,size*1.04,ink,.18);
  }
}

// Opposite feet share one contact cycle. On the return stroke the sole
// lifts clear of the floor before that leg swings forwards again.
function leg(c,x,y,angle,raise,draw) {
  pivot(c,x,y,angle,()=>{
    c.translate(0,-5*Math.max(0,raise));
    draw();
  });
}

function dinosaur(c, {step=0,lift=0,sit=0,nod=0,asleep=false,variant=0,layer='all'}) {
  const [dark,main,neck,light] = [
    ['#597d68','#78a88c','#85b39a','#dedba6'],
    ['#587e78','#76a49c','#82b5aa','#e3d8a7'],
    ['#718453','#93ab73','#a0b77f','#f0dfa7']
  ][variant % 3];

  // Diners may have a stationary body behind a moving head.
  if(layer!=='head') dinosaurBody(c,step,lift,sit,dark,main,neck,light);
  if(layer!=='body') dinosaurHead(c,nod,asleep,dark,neck,light);
}

function dinosaurBody(c,step,lift,sit,dark,main,neck,light) {
  // Far feet connect behind the belly. Visible feet rotate about the hips.
  leg(c,34,68,-step*.45-.95*sit,lift,()=>rect(c,30,64,10,25,4,dark,.7));
  leg(c,64,66,step*.45+.79*sit,-lift,()=>rect(c,59,63,10,26,4,dark,.7));
  pivot(c,20,64,-step*.12+.092*lift-.19*sit,()=>{
    cut(c,'M4 49 Q10 62 28 59 L31 73 Q4 76 4 49Z',main,.85);
  });
  cut(c,'M16 60 Q14 44 28 51 Q28 32 40 46 Q47 29 54 47 L53 58Z',dark,.8);
  cut(c,'M12 61 Q21 60 25 53 Q36 40 52 45 L63 47 Q80 61 70 76 Q62 86 41 83 C26 81 21 71 12 71Z',main,1.1);
  cut(c,'M41 57 Q53 58 55 33 Q59 16 72 26 C76 43 85 78 59 82 Q43 82 41 57Z',main,.32);
  cut(c,'M68 38 Q76 59 63 72 Q54 81 32 77 Q43 86 62 82 Q82 77 76 38Z',light,.38);
  for (const [x,y,r] of [[24,61,2.4],[33,54,3],[42,53,1.9],[37,61,2.1]]) {
    oval(c,x,y,r,r,'#b8cf98',.23);
  }
  leg(c,27,70,step*.43-.9*sit,-lift,()=>{
    cut(c,'M22 64 Q28 59 34 65 L33 83 Q39 85 37 92 L23 92 Q19 89 22 64Z',neck,.85);
    oval(c,33,90,2.8,1.5,light,.15);
  });
  leg(c,53,70,-step*.43-.81*sit,lift,()=>{
    cut(c,'M48 65 Q54 60 60 65 L60 84 Q67 86 65 92 L50 92 Q47 91 48 65Z',neck,1);
    oval(c,61,90,2.8,1.5,light,.15);
  });
}

function dinosaurHead(c,nod,asleep,dark,neck,light) {
  pivot(c,66,37,nod,()=>{
    cut(c,'M54 33 C52 15 64 9 77 13 Q86 16 88 24 Q98 25 97 34 Q97 43 85 44 L70 44 Q55 45 54 33Z',neck,1.05);
    cut(c,'M74 36 Q88 39 96 35 Q96 44 83 44 L74 44 Q68 41 74 36Z',light,.3);
    eye(c,73,26,2.45,asleep);
    oval(c,91,30,1.3,1.12,dark,.1);
  });
}

const fur = {
  bear: ['#80583e','#a46f47','#b47e52','#e6c290'],
  dog: ['#865338','#c28e58','#dda96e','#f3dbad'],
  cat: ['#76665b','#9d8b7c','#ad9a8d','#f6e7d6'],
  lion: ['#a86a3a','#da9f51','#e4b55f','#f1d398'],
  cheetah: ['#9a6239','#d6a04f','#e7ba6a','#f9e7c6'],
  leopard: ['#835838','#c18b52','#e2aa60','#f6d6a9']
};
const identity = {pup:'dog',kitten:'cat',cub:'lion'};

function tail(c, species, step, main, dark) {
  pivot(c,24,59,.16*step,()=>{
    switch (species) {
      case 'bear': oval(c,12,44,4,4,dark,.55); break;
      case 'dog':
        cut(c,'M24 57 C13 60 10 44 5 42 Q1 58 19 65Z',main,.7);
        cut(c,'M5 42 Q10 44 12 50 L6 53 Q3 48 5 42Z',cream,.2);
        break;
      case 'lion':
        cut(c,'M26 54 C2 58 18 30 8 29 C9 43 1 62 24 59Z',main,.6);
        cut(c,'M10 37 Q0 27 11 21 Q18 30 10 37Z',dark,.7);
        break;
      case 'cat':
        cut(c,'M26 55 C11 68 12 45 13 35 Q12 29 7 32 C2 58 13 71 26 63Z',main,.7);
        cut(c,'M7 32 Q12 29 13 35 L13 40 L6 39Z',dark,.3);
        cut(c,'M6 44 L13 45 L13 49 L6 48Z',dark,.3);
        break;
      default:
        cut(c,'M30 48 C6 64 1 40 4 29 C7 16 19 13 20 24 C19 28 16 26 15 24 Q11 22 10 32 C8 44 15 51 29 40Z',main,.75);
        cut(c,'M10 20 Q20 13 20 24 Q19 29 15 24 Q13 23 12 26Z M5 27 L11 30 L10 34 L4 32Z M4 37 L10 38 L12 42 L5 42Z M8 48 L14 45 L18 46 L15 52Z','#594136',.22);
    }
  });
}

function patches(c, spots, isLeopard) {
  for (const [x,y] of spots) {
    if (isLeopard) {
      oval(c,x,y,2.95,2.55,'#6d482e',.1,.4);
      oval(c,x+.2,y,1.52,1.2,'#d3a264',0,.4);
    } else oval(c,x,y,1.84,1.68,'#6c4d35',.14,-.4);
  }
}

function coat(c) {
  cut(c,'M34 43 L65 43 L71 71 Q64 82 47 77 L33 75 Q37 60 34 43Z','#517f9a',1);
  cut(c,'M34 43 L38 43 L37 75 L33 75Z','#91b9cc',.45);
  cut(c,'M39 60 L49 60 L49 66 Q48 70 44 72 Q40 70 39 66Z','#edc76d',.55);
  line(c,'M42 65L44 67L47 63','#795536',1);
}

function ears(c,species,light,dark) {
  if (species === 'cat') {
    cut(c,'M54 35 L49 9 Q60 10 69 22 L73 23 Q85 11 94 11 L91 37Z',light,.8);
    cut(c,'M55 27 L54 16 Q63 20 64 25Z M82 27 L90 17 L88 28Z','#d49b83',.3);
    return;
  }
  if (species === 'dog') {
    cut(c,'M81 24 Q94 20 94 50 L84 49Z',dark,.6);
    return;
  }
  const large = species === 'bear';
  for (const x of [55,84]) {
    oval(c,x,25,large ? 9 : 6.5,large ? 9 : 7,large?light:dark,.75);
    oval(c,x,25,large ? 5 : 3.5,large?5:4,large?'#765138':'#c58956',.2);
  }
}

function head(c, kind, species, dark, light, muzzle, asleep,ear) {
  const bigCat = species === 'cheetah' || species === 'leopard';
  if (kind === 'lion') {
    cut(c,'M43 26 Q36 12 53 12 Q60 -1 71 8 Q84 0 89 15 Q102 16 96 32 Q103 48 94 54 Q94 70 80 69 Q69 82 57 70 Q43 75 41 60 Q28 56 36 42 Q31 30 43 26Z','#a75e34',1.2);
    cut(c,'M43 27 Q43 17 56 17 Q64 6 72 15 Q86 9 90 23 L94 46 Q91 59 80 61 Q69 72 57 62 Q40 62 42 47Z','#c77b41',.55);
  }
  ears(c,species,light,dark);
  cut(c,'M49 40 Q48 19 69 18 Q88 17 92 34 L95 46 Q96 60 76 63 Q55 65 49 50Z',light,1);
  if (species === 'dog') {
    pivot(c,58,23,ear,()=>cut(c,'M65 23 C48 10 36 38 43 56 Q47 65 56 56 Q63 50 65 23Z',dark,1.1));
    cut(c,'M74 19 L81 20 Q76 32 84 48 L70 49 Q77 34 74 19Z',muzzle,.25);
  }
  if (kind === 'pup') {
    cut(c,'M47 27 Q51 5 69 6 Q89 4 94 27Z','#6694ac',1);
    cut(c,'M65 7 Q72 3 75 8 L79 26 L69 26Z','#8fb8c9',.38);
    rect(c,44,24,54,6,2.8,'#37677f',.75);
  }
  if (species === 'cat') {
    cut(c,'M57 22 L64 19 L67 30Z M68 18 L75 18 L72 28Z M79 20 L85 23 L78 31Z',dark,.2);
  }
  if (bigCat) {
    patches(c,[[57,31],[66,25],[76,24],[85,28],[55,43],[60,49]],species==='leopard');
    if (species==='cheetah') {
      cut(c,'M67 38 Q64 47 71 54 Q68 45 71 38Z M86 38 Q89 47 86 52 Q93 47 89 38Z','#46392e',.1);
    }
  }
  eye(c,69,38,bigCat ? 2.8 : 2.36,asleep);
  eye(c,87,38,bigCat ? 2.55 : 2.12,asleep);
  oval(c,78,51,12.6,8.7,muzzle,.55);
  cut(c,'M73 46 Q78 43 84 46 Q84 51 78.5 51.5 Q74 51 73 46Z',ink,.3);
  line(c,'M78.5 51 L78.5 54 Q76 56 74 54 M78.5 54 Q81 56 83 54',ink,1);
  if (species==='cat') {
    line(c,'M68 50 L57 48 M68 53 L57 54 M89 49 L98 47 M89 52 L98 54',ink,.8);
  }
}

function mammal(c,kind,{step=0,lift=0,nod=0,wag=0,paw=0,asleep=false}) {
  const species=identity[kind] ?? kind;
  const [dark,main,light,muzzle]=fur[species];
  const bigCat=species==='cheetah' || species==='leopard';
  const stout=species==='bear';
  const hip=bigCat ? 54 : 68;
  tail(c,species,step+.48*lift+wag,main,dark);
  for(const [x,side] of [[33,-1],[67,1]]) {
    leg(c,x,hip,.39*step*side,-side*lift,()=>{
      c.translate(x,0);
      if(bigCat) cut(c,'M-5 49 L4 49 L4 83 Q10 83 9 90 L-3 90Z',dark,.7);
      else cut(c,'M-6 60 L5 60 L5 79 Q10 80 10 88 L-3 88Z',dark,.7);
    });
  }
  if(stout) {
    cut(c,'M6 52 C10 29 37 20 67 37 Q89 48 78 70 Q67 87 36 81 Q2 80 6 52Z',main,1.05);
  } else if (bigCat) {
    cut(c,'M17 48 Q18 32 35 34 Q52 35 66 35 Q80 55 68 62 C54 70 43 51 30 62 Q15 67 17 48Z',main,1.05);
  } else {
    cut(c,'M17 58 Q19 43 32 43 Q55 45 66 42 Q78 57 71 70 C58 83 47 69 31 75 Q13 75 17 58Z',main,1.05);
  }
  if(bigCat) {
    cut(c,'M31 61 Q44 51 69 49 L75 53 Q72 68 57 65 Q41 55 31 61Z',muzzle,.36);
    patches(c,[[23,46],[32,41],[42,41],[52,45],[28,54],[37,49],[47,51]],species==='leopard');
  } else cut(c,'M33 74 Q57 67 64 51 L74 48 Q81 68 67 76 Q58 82 33 74Z',muzzle,.45);
  if(kind==='pup') coat(c);
  for (const [x,side] of [[24,1],[55,-1]]) {
    const reach=side<0 ? paw : 0;
    leg(c,x,hip,.39*step*side-.65*reach,-side*lift+.7*reach,()=>{
      c.translate(x,0);
      if(stout) cut(c,'M-11 59 Q-4 52 7 61 L9 83 Q15 84 13 91 L-9 91 Q-12 71 -11 59Z',light,.84);
      else if(bigCat) cut(c,'M-6 53 Q0 46 6 53 L4 86 Q11 87 11 94 L-4 94 Q-3 77 -6 53Z',light,.84);
      else cut(c,'M-5 64 Q0 57 6 64 L6 83 Q13 84 11 91 L-4 91 Q-6 71 -5 64Z',light,.84);
      if(species==='cat'||species==='dog') cut(c,'M-4 84 Q11 81 11 91 L-4 91Z',muzzle,.2);
      if(bigCat) patches(c,[[-2,58],[1,65],[0,73]],false);
    });
  }
  pivot(c,64,53,nod,()=>{
    if(bigCat) { c.translate(9,-5); c.scale(.9,.9); }
    head(c,kind,species,dark,light,muzzle,asleep,.16*lift+.3*nod);
  });
}

function snake(c,{step=0,lift=0,nod=0,asleep=false}) {
  pivot(c,39,71,.11*step,()=>{
    cut(c,'M3 76 Q17 78 27 65 Q40 51 62 60 Q79 68 77 80 Q44 98 3 76Z','#638661',1.06);
    cut(c,'M32 80 Q38 55 58 60 L60 66 Q43 68 42 83Z','#b2c67b',.38);
  });
  oval(c,48,81,32,9,'#91aa70',.84,-.04);
  c.save();
  c.translate(64,78);
  c.rotate(.13*lift+.21*nod);
  c.translate(-64,-78);
  cut(c,'M31 84 C36 72 67 86 62 60 C61 51 53 43 56 32 L78 34 C74 49 97 76 72 85 Q52 93 31 84Z','#80a66e',1);
  cut(c,'M57 85 Q82 74 67 45 L76 37 C76 53 97 81 57 85Z','#e4d697',.48);
  cut(c,'M61 55 L72 51 L74 57 L62 61Z M61 67 L72 66 L70 71 L57 73Z','#aec482',.25);
  pivot(c,67,39,nod,()=>{
    cut(c,'M52 30 Q54 13 73 14 Q94 13 96 31 Q98 42 85 46 Q52 54 52 30Z','#97b778',1.15);
    cut(c,'M65 39 Q78 42 95 36 Q92 46 75 47 Q65 47 65 39Z','#e0d699',.25);
    eye(c,73,28,2.65,asleep);
    oval(c,90,30,1.4,1.1,'#5a774d',.1);
  });
  c.restore();
}

// A pose is a time sample: no idle loops run once a story settles.
export function animal(c, kind, pose={}) {
  c.save();
  if (kind==='dinosaur') dinosaur(c,pose);
  else if (kind==='snake') snake(c,pose);
  else mammal(c,kind,pose);
  c.restore();
}
