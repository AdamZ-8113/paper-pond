import { line, oval, rect, place } from './paper.js';
import { animal } from './focused-animals.js';
import { item } from './focused-items.js';
import { clamp, ease, layer, mark, mix, pack, phase, pi, pulse, seam } from './focused-layout.js';
import { approach, carryTo, coast, shadow } from './focused-motion.js';
import { meadow, strawNest, trail, stream, plot, hollow, bed, quilt, bank, raft, table } from './focused-valley.js';

// For these stories change is the capacity, while start is the number
// arriving. Always lay out the places first. Help counts only unfilled
// places OR only the separate group of extras.
function dino(c,x,y,size,pose,flip=false) {
  place(c,x,y,size,p=>animal(p,'dinosaur',pose),0,flip);
}

function prop(c,kind,x,y,size,angle=0) {
  place(c,x,y,size,p=>item(p,kind),angle);
}

function stride(distance,size,p,index) {
  const cycles=Math.min(6,Math.ceil(Math.abs(distance)/(size*.86)));
  const phase=2*pi*cycles*p + 1.71*index;
  const amount=ease(p/.055)*ease((1-p)/.084);
  return {step:Math.sin(phase)*amount,lift:Math.cos(phase)*amount};
}

function host(c,group,frame,story) {
  const {intro,action}=frame;
  const size=Math.min(474,1642-group.box.w-130);
  const walk=ease(intro);
  const work=story.scene.setting!=='dino-nest';
  const bend=work ? Math.sin(pi*action*story.start)**2 : pulse(action);
  const step=.73*Math.sin(2*pi*walk);
  const lift=pulse(walk)*Math.cos(2*pi*walk);
  const x=group.box.x-96-size*.5-102*(1-walk);
  const y=494-6*Math.abs(lift)+7*bend;
  const nod=.1*pulse(intro)+.12*pulse(action)+.16*bend;
  oval(c,x-10,494+size*.41,size*.38,size*.041,'#a3b28b',.36);
  dino(c,x,y,size,{step,lift,nod});
}

function ring(c,x,y,rx,ry,dash,ink) {
  if(!dash) return;
  const width = Math.max(3.4,rx*.034);
  c.save();
  c.beginPath();
  c.ellipse(x,y,rx-width*1.9,ry-width*1.9,0,0,2*pi);
  c.strokeStyle = ink;
  c.lineWidth = width;
  c.setLineDash([width*3,width*2.15]);
  c.stroke();
  c.restore();
}

function egg(c,group,n,i,time) {
  const {x,y,p,t,distance}=approach(group,n,i,time);
  const size=group.size*.86;
  if (x>1776+size*.5) return;
  const tilt=i%2===0 ? -.11 : .08;
  const rock=.18*pulse(ease((t-.8)/.2));
  const roll=-.83*distance*(1-p)/(size*.42)+tilt+rock;
  // The egg rolls on its curved edge and rocks into the hollow. Its
  // centre rises over the long axis and lowers on the flatter side.
  const radius=Math.hypot(.35*Math.sin(roll),.44*Math.cos(roll));
  prop(c,'dino-egg',x,y+size*(.44-radius-.1*pulse(p)),size,roll);
}

function footprints(c,{start,change},{intro,action,count}) {
  // One continuous trail lets the dinosaur actually cross every mark.
  // After the last stamp it steps onto the verge, clear of all targets.
  const path=pack(change,{x:277,y:338,w:1360,h:1360/change},1,326,10);
  const size=Math.min(331,path.size*1.66);
  const cells=path.cells;
  for (const [i,q] of cells.entries()) {
    q.y=557+Math.sin(q.x/208)*38+(i%2 ? 11 : -11);
  }
  layer(c,'trail/'+change,b=>{
    meadow(b);
    b.save();
    b.translate(129,332);
    trail(b,{w:1572,h:424});
    b.restore();
    for(const {x,y,w} of cells) oval(b,x,y,.447*w,.447*w,'#ead4ad',.52);
  });

  const beat=(start+.97)*action;
  for(const [i,cell] of cells.entries()){
    const {x,y,w}=cell;
    const contact=i<start ? ease((beat-i-.73)/.29) : 0;
    ring(c,x,y,.447*w,.447*w,contact<.42,'#9c7b51');
    if(contact<=0) continue;
    // Reveal the imprint heel first as weight rolls onto the toes.
    c.save();
    c.beginPath();
    c.ellipse(x-.12*w*(1-contact),y,.56*w*contact,.54*w*contact,0,0,2*pi);
    c.clip();
    prop(c,'footprint',x,y,w*.78,1.06+(i%2 ? .12 : -.12));
    c.restore();
  }
  const first=cells[0];
  const before={x:first.x-Math.min(354,first.x-171),y:first.y+15};
  const last=cells[start-1];
  const beyond={x:Math.min(1574,last.x+size*.65),y:last.y-path.size*.52-30};
  const i=Math.min(Math.floor(beat),start);
  const a=i ? cells[i-1] : before;
  const b=i<start ? cells[i] : beyond;
  const local=beat-i;
  const step=ease(local/.84);
  const contact=pulse(ease((local-.71)/.29));
  const walk=ease(intro);
  const swing=Math.sin(2*pi*step)+.73*Math.sin(2*pi*walk);
  const up=Math.cos(2*pi*step)*pulse(step);
  const x=mix(a.x,b.x,step)-size*.058-65*(1-walk);
  const floor=mix(a.y,b.y,step);
  const y=floor-size*(.405+.077*pulse(step)-.038*contact);
  const nod=.095*pulse(intro)+.18*contact+.16*ease((beat-start)/.93);
  oval(c,x,floor,size*.34,size*.042,'#b69c70',.22);
  dino(c,x,y,size,{step:swing,lift:up,nod});
  const target=cells[start+count-1];
  if(target) mark(c,{...target,size:path.size*.78},count);
}

function stone(c,cell,t,i,bankX) {
  const {x,y,w}=cell;
  const size=w*.87;
  const p=clamp(t/.77);
  // Throw from below the near bank. A ballistic arc reaches a low apex
  // over the stream and enters the water before the ripple travels out.
  const start=888+size*.48;
  const rise=Math.min(109,y-size*.39-21);
  const height=mix(Math.sqrt(start-y+rise),-Math.sqrt(rise),p);
  const drop=y+height*height-rise;
  const impact=ease((t-.77)/.23);
  const ripple=pulse(impact);
  const center=mix(bankX,x,p);
  if(impact>0 && impact<1){
    c.save();
    c.globalAlpha*=ripple;
    c.beginPath();
    c.ellipse(x,y+w*.07,w*(.31+.19*impact),w*(.17+.19*impact),0,0,2*pi);
    c.strokeStyle='#f2f3de';
    c.lineWidth=5;
    c.stroke();
    c.restore();
  }
  const angle=(i%2 ? .15 : -.08)-.8*(1-p)+.065*ripple;
  prop(c,'stone',center,drop+w*.038*ripple,size,angle);
}

function planting(c,cell,t,i) {
  const {x,y,w}=cell;
  const size=w*.84;
  const down=coast(t/.83);
  const turn=i%2 ? 1 : -1;
  const settle=pulse(ease((t-.65)/.35));
  const angle=turn*(.046+.39*(1-down)-.12*settle);
  // The stem leads, then loose soil slides inward around its base.
  const top=mix(-.54*size,y-w*.055,down);
  prop(c,'flower',x+turn*w*.22*pulse(down),top,size,angle);
  const soil=ease((t-.71)/.29);
  if(soil>0){
    c.save();
    c.beginPath();
    c.rect(x-w*.33,y+w*(.425-.262*soil),w*.66,.27*w);
    c.clip();
    oval(c,x,y+w*.3,w*.314,w*.118,'#b7875a',.53);
    oval(c,x-w*.06,y+w*.27,w*.184,w*.057,'#c09463',.36);
    c.restore();
  }
}

function markedPlaces(c,story,frame) {
  const {start,change,scene} = story;
  const {action,count} = frame;
  const surface = {
    'dino-nest':strawNest,'dino-garden':plot,'dino-stream':stream
  }[scene.setting];
  const group = pack(change,{x:0,y:120,w:1140,h:648},1,
    surface===plot ? 418 : 442);
  const size = group.size;
  const width = Math.min(474,1642-group.box.w-130);
  const offset = 888+(width+59-group.box.w)/2;
  group.box.x=offset;
  const left = offset-(1140-group.box.w)/2;
  for(const point of group.cells) {
    point.x+=left;
    if(surface===stream) {
      const arc=group.rows===1 ? .17 : .049;
      point.y+=Math.sin((point.x-offset)/group.box.w*2*pi)*arc*size;
    }
  }
  const [rx,ry,base,ink] = surface===stream ? [.45,.33,'#bcd7d3','#5b8586'] :
    [.41,.464,'#ac7951','#f4d8a0'];
  layer(c,scene.id+'/'+change,b=>{
    meadow(b);
    b.save();
    b.translate(offset,surface===stream ? 444 : group.box.y);
    surface(b,group.box);
    b.restore();
    for(const {x,y} of group.cells) {
      if(surface===plot) {
        oval(b,x,y+size*.3,size*.31,size*.115,'#906443',.28);
        oval(b,x,y+size*.28,size*.27,size*.091,'#67462e',.13);
      } else oval(b,x,y,rx*size,ry*size,base,.52);
    }
  });
  host(c,group,frame,story);

  const times = group.cells.map((cell,i)=>{
    if (i>=start) return 0;
    if(surface===strawNest) return approach(group,start,i,action).t;
    // Plant the back of each column last. Place distant stones first.
    const first=cell.row*group.cols;
    const last=Math.min(start,first+group.cols)-1;
    const order=surface===stream ? first+last-i : start-1-i;
    return phase(action,order,start,start<5 ? .59 : .4);
  });
  for(const [i,{x,y}] of group.cells.entries()) {
    if(surface!==plot) ring(c,x,y,rx*size,ry*size,times[i]<.77,ink);
  }

  for(let i=0;i<start;i++) {
    const t = times[i], cell=group.cells[i];
    if(t<=0) continue;
    if(surface===strawNest) egg(c,group,start,i,action);
    else if(surface===stream) stone(c,cell,t,i,offset+size*.04);
    else planting(c,cell,t,i);
  }
  const target=group.cells[start+count-1];
  if (surface===plot && target) {
    mark(c,{x:target.x,y:target.y+size*.24,size:size*.56},count);
  } else if(target) mark(c,{...target,size:size*.82},count);
}

function bedtime(c,{change,start},{action,count}) {
  const group=pack(change,{x:184,y:142,w:1408,h:669},1,471);
  const size=group.size;
  layer(c,'beds/'+change,b=>{
    hollow(b);
    for(const {x,y} of group.cells) bed(b,x,y+size*.095,size);
  });
  for(let i=0;i<start;i++) {
    const route=phase(action,Math.floor(i/group.cols),Math.ceil(start/group.cols),.89);
    const {x,y,p,distance}=approach(group,start,i,clamp(route/.81),true);
    if(x<-size*.5) continue;
    const gait=stride(distance,size*.77,p,i);
    const rest=ease((route-.745)/.225);
    const nod=.07*gait.step+.43*rest;
    dino(c,x,y-size*(.071-.205*rest+.027*Math.abs(gait.lift)),size*.77,
      {variant:i,...gait,nod,sit:rest,asleep:rest>.73});
    quilt(c,x,y,size,ease((route-.815)/.185));
  }
  const target=group.cells[start+count-1];
  if(target) mark(c,{...target,size:size*.79},count);
}

function mat(c,x,y,size,empty) {
  rect(c,x-size*.5,y-size*.285,size,size*.57,size*.107,'#f3dbad',.72);
  if(empty) seam(c,x-size*.457,y-size*.242,size*.914,size*.484,size*.079,
    '#ab7851',Math.max(2.5,size*.012));
  for(const side of [-1,1]) {
    const xx=x+side*size*.4;
    line(c,'M'+xx+' '+(y-size*.207)+' v'+(size*.414),'#cd9966',size*.022);
  }
}

function zones({start,change}) {
  // Allocate enough room even for one rider and nine waiting friends.
  const split = 1776*(.32+.398*change/start);
  const main = {x:63,y:49,w:split-122,h:790};
  const free = {x:split+66,y:88,w:1776-split-128,h:712};
  return {split,main,free};
}

function spareTable(c,box,spare,hats) {
  const h=Math.max(356,spare.box.h+52);
  const tableBox={x:box.x-27,y:444-h/2,w:box.w+54,h};
  if(hats) table(c,tableBox);
  else {
    const {x,y,w}=tableBox;
    rect(c,x,y,w,h,68,'#e9d1a7',1);
    seam(c,x+17,y+17,w-34,h-34,56,'#bc925d',4);
  }
}

function leaf(c,target,size,t,i) {
  if(t<=0) return;
  const p=coast(t/.93);
  const sway=pi*(p*2.35+i*.74);
  const free=1-ease((t-.72)/.28);
  const x=target.x+size*.45*Math.sin(sway)*free;
  const y=mix(-size*.68,target.y,p)-size*.094*pulse(ease((t-.8)/.2));
  const angle=(i%3-1)*.15+.53*Math.cos(sway)*free+.094*pulse(ease((t-.8)/.2));
  prop(c,'leaf',x,y,size,angle);
}

// Serve from the near side of the tray, preferring a piece level with
// the receiving animal. That keeps the moving pieces in separate lanes.
// Leave the extras in reading order for the narrated count afterwards.
function servingOrder(tray,diners,height) {
  const pool=tray.cells.slice();
  const served=diners.cells.map(({y})=>{
    const distance=p=>1.2*p.x+Math.abs(p.y-y-height);
    pool.sort((a,b)=>distance(a)-distance(b));
    return pool.shift();
  });
  return [...served,...pool.sort((a,b)=>a.y-b.y || a.x-b.x)];
}

function picnic(c,story,{intro,action,count}) {
  const {scene,start,change}=story;
  const extra=scene.operation==='extra', hats=scene.asset==='party-hat';
  const {main,free}=extra ? zones(story) : {main:{x:54,y:49,w:1668,h:790}};
  const group=pack(change,main,hats ? .79 : .682,473);
  const body=.898*group.size;
  const served=Math.min(change,start);
  const tray=extra ? pack(start,free,1,324,4) : null;
  const size=Math.min(body*(hats ? .50 : .592),tray ? tray.size*.84 : Infinity);
  const height=body*(hats ? -.38 : .435);
  // Bring the entire supply in on one tray. Each animal receives one of
  // the pieces the player has already seen. The extras never leave it.
  const delivery=coast(action/.32);
  const handingOut=clamp((action-.33)/.67);
  const times=group.cells.map((cell,i)=>{
    if(i>=served) return 0;
    if(extra) return phase(handingOut,i,served,.51);
    // Lower rows first, so a falling leaf never covers a settled one.
    return phase(action,served-1-i,served,served>4 ? .52 : .68);
  });
  layer(c,[scene.id,start,change].join('/'),b=>{
    meadow(b);
    for (const [i,{x,y}] of group.cells.entries()) {
      dino(b,x,y+body*(hats ? .18 : -.31),body,{variant:i,layer:'body'});
    }
  });
  for(const [i,{x,y}] of group.cells.entries()) {
    const t=times[i];
    const look=.15*pulse(phase(intro,i,change,.69));
    const reach=hats ? .17*pulse(ease((t-.34)/.58)) :
      .31*ease((t-.62)/.34)-.095*ease((t-.88)/.12);
    const nod=look+reach;
    dino(c,x,y+body*(hats ? .18 : -.31),body,{variant:i,nod,layer:'head'});
    if(!hats) mat(c,x,y+height,body,t<.84);
  }
  if(!extra) {
    for(let i=0;i<served;i++) {
      const {x,y}=group.cells[i];
      leaf(c,{x,y:y+height},size,times[i],i);
    }
    const target=group.cells[served+count-1];
    if(target) mark(c,{x:target.x,y:target.y+height,size:body*.65},count);
    return;
  }

  const order=servingOrder(tray,group,height);
  c.save();
  c.translate((1776-free.x+54)*(1-delivery),-36*pulse(delivery));
  spareTable(c,free,tray,hats);
  for(const [i,{x,y}] of order.entries()) {
    if(i<served && times[i]>0) continue;
    prop(c,scene.asset,x,y,size,hats ? (i%3-1)*.056 : 0);
  }
  c.restore();

  for(let i=0;i<served;i++) {
    const t=times[i];
    if(!t) continue;
    const seat=group.cells[i];
    const target={x:seat.x+(hats ? body*.222 : 0),y:seat.y+height};
    const high=Math.min(hats ? size*1.05 : size*.68,Math.max(24,target.y-size*.45));
    const {x,y,lift,floor,flight,rest}=carryTo(order[i],target,t,high);
    const tilt=hats ? (i%3-1)*.056+.15*Math.sin(flight*2*pi)-.073*rest :
      -.065*Math.sin(flight*2*pi)+.024*rest;
    shadow(c,x,floor+size*.35,size,lift);
    prop(c,scene.asset,x,mix(floor,y,.16+.84*pulse(flight)),size,tilt);
  }
  const target=order[served+count-1];
  if(target) mark(c,{...target,size},count);
}

function passengers(c,group,time,size,shore) {
  const n=group.cells.length;
  for (let i=0;i<n;i++) {
    const {x,y,p,t,distance}=approach(group,n,i,time);
    if(x>1776+size*.56) continue;
    const gait=stride(distance,size,p,i);
    const sit=shore ? ease((t-.83)/.17) : 0;
    const leap=shore ? pulse(ease((shore+size*.44-x)/(size*1.12))) : 0;
    const nod=.074*gait.step+.125*pulse(p)+.145*sit-.17*leap;
    const floor=y-size*(.067+.029*Math.abs(gait.lift)+.194*leap-.098*sit);
    dino(c,x,floor,size,{...gait,nod,sit:sit+.62*leap,variant:i},true);
  }
}

function crossing(c,story,{action,count}) {
  const {change,start,answer}=story;
  const {main,split,free}=zones(story);
  main.x+=30;
  main.w-=73;
  const seats=pack(change,main,1,432);
  const spare=pack(answer,free,1,339,4);
  const size=Math.min(.84*seats.size,answer ? .9*spare.size : Infinity);
  const joined=answer ? .57+.28*change/start : 1;
  const boarding=clamp(action/joined);
  const rock=pulse(boarding)*Math.sin(2*pi*boarding);
  bank(c,split);
  c.save();
  c.translate(split*.5,444+9*pulse(boarding));
  c.rotate(-.015*rock);
  c.translate(-split*.5,-444);
  layer(c,['raft',start,change,boarding===1].join('/'),b=>{
    raft(b,seats.box);
    for(const {x,y} of seats.cells) {
      oval(b,x,y+seats.size*.135,seats.size*.415,seats.size*.28,'#f1d8a5',.52);
    }
    if(boarding===1) passengers(b,seats,1,size,split);
  });
  for(const [i,{x,y}] of seats.cells.entries()) {
    const empty=approach(seats,change,i,boarding).t<.86;
    ring(c,x,y+seats.size*.135,seats.size*.415,seats.size*.28,empty,'#976a46');
  }
  if(boarding!==1) passengers(c,seats,boarding,size,split);
  c.restore();
  const waiting=clamp((action-joined+.12)/(1-joined+.12));
  passengers(c,spare,waiting,size);
  const target=spare.cells[count-1];
  if(target) mark(c,{...target,size},count);
}

export function drawValley(c,story,frame) {
  switch (story.scene.setting) {
    case 'dino-cave': bedtime(c,story,frame); break;
    case 'dino-trail': footprints(c,story,frame); break;
    case 'dino-raft': crossing(c,story,frame); break;
    case 'dino-meal': case 'dino-picnic': case 'dino-party':
      picnic(c,story,frame);
      break;
    default: markedPlaces(c,story,frame);
  }
}
