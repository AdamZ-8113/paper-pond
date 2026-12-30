import { sheet, cut, oval, rect, place } from './paper.js';
import { ease, layer, mix, pulse, pi } from './focused-layout.js';
import { animal, animalKinds } from './focused-animals.js';
import { item } from './focused-items.js';

// These rectangles also position the browser's three accessible buttons.
export const choiceBoxes = [296,888,1480].map(cx => ({ x:cx-249, y:440, w:498, h:396 }));

function landscape(c,id) {
  const dry = id==='cheetah' || id==='lion' || id==='snake';
  sheet(c,dry?'#e9ddbe':'#d2dfd9');
  cut(c,'M0 186 Q342 95 688 243 Q1290 408 1776 133 L1776 888 L0 888Z',
    dry?'#d9c9a1':'#b1c3ad',.5);
  cut(c,'M0 352 Q409 236 956 321 Q1466 222 1776 295 L1776 888 L0 888Z',
    dry?'#c6bd94':'#a4ba99',.78);
  cut(c,'M0 385 Q664 327 1193 364 Q1560 390 1776 360 L1776 888 L0 888Z',
    dry?'#e3d3ad':'#cbd5b9',.7);
}

function choice(c,box,kind,hint) {
  const { x,y,w,h } = box;
  if(hint) rect(c,x-11,y-11,w+22,h+22,48,'#466750',.78);
  rect(c,x,y,w,h,38,hint?'#ecf1de':'#f6efdb',1.16);
  place(c,x+w/2,y+h/2,354,p=>{
    if (animalKinds.has(kind)) animal(p,kind);
    else item(p,kind);
  });
}

// Give each line a physical response while the cards stay still. The
// waiting position and the listening pose never depend on the answer.
function guide(c,scene,slot,{intro,action,success}) {
  const kind=scene.asset==='lion' ? 'cub' : scene.asset;
  const snake=kind==='snake';
  const sleepy=scene.id==='adventure-bear-den' || scene.id==='adventure-dino-nest';
  const searching=scene.setting==='path' || scene.id==='adventure-pup-kitten' ||
    scene.id==='adventure-lion-family';
  const hungry=scene.setting==='food';
  const arriving=ease(intro/.93);
  const listen=pulse(ease(action));
  const investigate=pulse(ease((action-.22)/.74));
  const nose=hungry ? .32 : searching ? -.14 : sleepy ? .34 : .16;
  const anticipate=pulse(ease(success/.21));
  const walk=ease((success-.092)/.76);
  const settle=ease((success-.71)/.29);
  const goal=slot===0 ? 325 : 266+592*slot;
  const x=mix(mix(9,230,arriving),goal,walk)+29*investigate-15*anticipate;
  const strides=slot===0 ? 1 : slot===1 ? 2.5 : 4;
  const phase=2*pi*(arriving+walk*strides);
  const moving=.91*pulse(arriving)+(slot===0 ? .68 : 1)*pulse(walk);
  const step=Math.sin(phase)*moving;
  const lift=Math.cos(phase)*moving;
  const dip=hungry || sleepy ? .42 : .25;
  const nod=.067*step+nose*investigate+.12*listen+.1*anticipate+dip*settle;
  const wag=kind==='pup' ? 1.45*listen*Math.sin(action*4*pi) : .64*listen;
  const paw=searching ? .89*investigate : 0;
  const asleep=sleepy && ((action>.48 && action<.77) || settle>.74);
  const weight=snake ? 0 : 8*Math.abs(lift);
  const y=202-weight+8*anticipate+24*settle;
  oval(c,x,365+24*settle,168,16,'#acae85',.08);
  place(c,x,y,382,p=>{
    // Lean from the planted hind foot, keeping all the paper pieces rigid.
    p.translate(26,90);
    p.rotate(.068*investigate+.09*settle+.02*step);
    p.translate(-26,-90);
    animal(p,kind,{step,lift,nod,wag,paw,asleep});
  });
}

export function drawAdventure(c,{scene,answer},frame) {
  const highlight = frame.help || frame.success>0;
  layer(c,[scene.id,answer,highlight].join('/'),b=>{
    landscape(b,scene.asset);
    for(let slot=0;slot<3;slot++) {
      const kind=scene.choices[(slot-answer+3)%3].asset;
      choice(b,choiceBoxes[slot],kind,slot===answer && highlight);
    }
  });
  guide(c,scene,answer,frame);
}
