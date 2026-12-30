import { place } from './paper.js';
import { item } from './focused-items.js';
import { clamp, ease, layer, mark, mix, pack, phase, pi, pulse } from './focused-layout.js';
import { approach, carryTo, coast, shadow } from './focused-motion.js';
import {
  basket, beach, carry, chest, cloth, cove, dock, lagoon, lid, rowboat, surf
} from './focused-island.js';

const LEFT = 455;
const RIGHT = 1321;
const hold = (cx,w=654,h=450,y=247)=>({x:cx-w/2,y,w,h});

function inventory(c,kind,x,y,size,angle=0) {
  place(c,x,y,size,p=>item(p,kind),angle);
}

// Select stories ask about the first group. Combine stories count through
// both groups in one sequence, without resetting the spoken number at the gap.
function pairHint(c,story,count,left,right,size) {
  const point=count<=story.start ? left.cells[count-1] :
    story.scene.operation==='combine' ? right.cells[count-story.start-1] : null;
  if(point) mark(c,{...point,size},count);
}

function goods(c,group,kind,size,carried=0) {
  for(const [i,{x,y}] of group.cells.entries()) {
    const shift=pulse(ease((carried-.69)/.31))*(i%2 ? 1 : -1);
    const angle=kind==='shell' ? [-.13,.2,.035][i%3]+.076*shift : 0;
    inventory(c,kind,x+shift*size*.037,y-Math.abs(shift)*size*.029,size,angle);
  }
}

function spill(c,group,size,t) {
  // The farthest pieces clear the rim first. A narrow mask behind the
  // chest wall reveals each gem continuously at its actual size.
  const ordered=[...group.cells].sort((a,b)=>b.x-a.x || a.y-b.y);
  c.save();
  c.beginPath();
  c.rect(794,0,982,888);
  c.clip();
  for (const [i,cell] of ordered.entries()) {
    const local=phase(t,i,ordered.length,ordered.length<4 ? .67 : .47);
    if(local<=0) continue;
    const p=coast(local/.87);
    const x=mix(794-size*.61,cell.x,p);
    const floor=mix(cell.y-size*.06,cell.y,p);
    const lift=pulse(p);
    const settle=pulse(ease((local-.87)/.13));
    const arc=cell.row===0 ? Math.min(127,size*.7) : size*.19;
    const y=floor-arc*lift-.043*size*settle;
    const side=i%2 ? -1 : 1;
    shadow(c,x,floor+size*.37,size,lift);
    inventory(c,'blue-gem',x,y,size,side*(1.1*(1-p)-.092*settle));
  }
  c.restore();
}

function opening(c,story,{intro,action,count}) {
  const {scene,start,change}=story;
  const one=scene.operation==='empty';
  const two=scene.operation==='combine';
  const first=one ? hold(888,967) : hold(LEFT);
  const second=hold(RIGHT);
  const a=pack(start,first,one ? 1.11 : 1,one ? 384 : 345,5);
  const b=pack(change,second,two ? 1 : 1.09,343,4);
  const size=.919*Math.min(a.size,one ? Infinity : b.size);
  layer(c,[scene.id,start,change].join('/'),paper=>{
    cove(paper);
    chest(paper,first);
    goods(paper,a,scene.asset,size);
    if(two) {
      lid(paper,first,1);
      chest(paper,second);
      goods(paper,b,scene.secondaryAsset,size);
    }
  });
  if(two) lid(c,second,action);
  else {
    lid(c,first,one ? action : intro);
    if(!one) spill(c,b,size,action);
  }
  if(!one) pairHint(c,story,count,a,b,size);
}

function baskets(c,story,{intro,action,count}) {
  const first=hold(LEFT,594,416,262),second=hold(RIGHT,594,416,262);
  const a=pack(story.start,first,1.1,337,4);
  const b=pack(story.change,second,1.1,337,4);
  const size=.93*Math.min(a.size,b.size);
  const ready=intro===1;
  layer(c,['baskets',story.start,story.change,ready].join('/'),paper=>{
    cove(paper);
    if(ready) {
      basket(paper,first);
      goods(paper,a,'shell',size);
    }
  });
  if(!ready) carry(c,LEFT,intro,true,()=>{
    basket(c,first);
    goods(c,a,'shell',size,intro);
  });
  if(action>0) carry(c,RIGHT,action,false,()=>{
    basket(c,second);
    goods(c,b,'shell',size,action);
  });
  pairHint(c,story,count,a,b,size);
}

function movingRow(c,kind,group,size,time) {
  const shore=kind==='stone';
  const rope=kind==='rope';
  const t=shore ? clamp(time/.69) : time;
  const n=group.cells.length;
  for(const [i,cell] of group.cells.entries()) {
    const route=approach(group,n,i,t);
    if(route.x>1776+size*.64) continue;
    const {p}=route;
    const side=i%2 ? 1 : -1;
    let {x,y}=route;
    let turn;
    if(shore) {
      // The retreating wash nudges a stone back towards the water.
      const wash=pulse(ease((time-.45)/.54));
      x-=size*.17*wash;
      y-=size*(.16*pulse(p)+side*.064*wash);
      turn=side*.13+.86*(1-p)-.086*wash;
    } else if(rope) {
      // The coil rolls to a stop with its free end resting on the pier.
      const check=pulse(ease((route.t-.7)/.3));
      turn=2.86*(1-p)-.101*check;
      y-=size*(.12*pulse(p)+.016*check);
    } else {
      // Gentle diagonal slide and a small turn against the woven mat.
      const catchEdge=pulse(ease((route.t-.68)/.32));
      y+=side*size*(.56*(1-p)-.08*catchEdge);
      turn=side*(.75*(1-p)-.098*catchEdge);
    }
    inventory(c,kind,x,y,size,turn);
  }
}

function sorting(c,story,{action,count}) {
  const {scene,start,change}=story;
  const sand=scene.id==='treasure-shells';
  const timber=scene.id==='treasure-flags';
  const first=sand ? hold(444,738,581,151) : timber ? hold(461,703,510,189) : hold(LEFT);
  const second=sand ? hold(1234,628,578,154) : timber ? hold(1315,703,510,189) : hold(RIGHT);
  const a=pack(start,first,timber ? 1 : 1.12,342,4);
  const b=pack(change,second,sand ? 1.27 : timber ? 1 : 1.12,342,4);
  const size=.9*Math.min(a.size,b.size);
  layer(c,[scene.id,start,change].join('/'),paper=>{
    if(sand) {
      beach(paper);
    } else if(timber) {
      lagoon(paper);
      dock(paper,true);
    } else {
      cove(paper);
      cloth(paper,first);
      cloth(paper,second);
    }
    goods(paper,a,scene.asset,size);
  });
  if(sand) surf(c,action);
  movingRow(c,scene.secondaryAsset,b,size,action);
  pairHint(c,story,count,a,b,size);
}

// Divide each row at its right edge. The rightmost piece goes first so
// pieces keep their order, and their count, all the way across the gap.
// Things left behind stay in the exact spot where the story began.
function dividingRows(group,start,remaining) {
  const rows=[];
  let taken=0,kept=0;
  for(let i=0;i<group.rows;i++) {
    const cells=group.cells.slice(i*group.cols,(i+1)*group.cols);
    taken+=cells.length;
    const end=Math.round(remaining*taken/start);
    const keep=end-kept;
    rows.push({left:cells.slice(0,keep),right:cells.slice(keep)});
    kept=end;
  }
  return rows;
}

function cargo(c,story,{action,count},leftBox,rightBox) {
  const {scene,start,change,answer}=story;
  const source=pack(start,leftBox,scene.asset==='blue-gem' ? 1.10 : 1,348,4);
  const size=source.size*.898;
  const rows=dividingRows(source,start,answer);
  let order=0,ordinal=0;
  for(const {left} of rows) {
    for(const {x,y} of left) {
      inventory(c,scene.asset,x,y,size);
      if(++ordinal===count) mark(c,{x,y,size},count);
    }
  }
  const occupied=rows.map(r=>r.right).filter(r=>r.length);
  const crates=scene.asset==='crate';
  const cx=rightBox.x+rightBox.w/2;
  const cy=rightBox.y+rightBox.h/2;
  for(const [row,cells] of occupied.entries()) {
    for(let i=cells.length-1;i>=0;i--) {
      const cell=cells[i];
      const goal={
        x:cx+(i-(cells.length-1)/2)*cell.w,
        y:cy+(row-(occupied.length-1)/2)*cell.h
      };
      const t=phase(action,order++,change,change<4 ? .65 : .47);
      const height=Math.min(size*.78,crates ? 89 : 118);
      const move=carryTo(cell,goal,t,height);
      const {x,floor,lift,flight,rest}=move;
      const pitch=scene.asset==='coin' ? 1.5 : crates ? .132 : .36;
      const angle=pitch*lift*Math.cos(pi*flight)+.062*rest;
      // Use separate arcs for the front and back rows. Cargo on its
      // way to the dock stays clear of pieces already set down.
      const lane=source.rows===1 ? 0 : cell.row/(source.rows-1);
      const bend=(floor-move.y)*(.37+.63*pulse(flight));
      const y=floor+(1.68*lane-1)*bend-.027*size*rest;
      shadow(c,x,y+size*.36+bend*.87,size,lift);
      inventory(c,scene.asset,x,y,size,angle);
    }
  }
}

function loading(c,story,frame) {
  const boat=story.scene.id==='treasure-crates';
  const first=boat ? hold(402,547,411,238.5) : hold(LEFT);
  const second=boat ? hold(1354) : hold(RIGHT);
  const approaching=boat && frame.intro<1;
  layer(c,[story.scene.id,approaching].join('/'),paper=>{
    if(boat) {
      lagoon(paper);
      dock(paper,false);
      if(!approaching) rowboat(paper,1);
    } else {
      cove(paper);
      cloth(paper,first);
      chest(paper,second);
      lid(paper,second,1);
    }
  });
  c.save();
  if(approaching) {
    const p=coast(frame.intro/.89);
    const gentle=pulse(ease((frame.intro-.74)/.26));
    c.translate(402-473*(1-p)-8*gentle,444+39*(1-p)-24*pulse(p)+5*gentle);
    c.rotate(-.13*(1-p)+.033*pulse(p)-.008*gentle);
    c.translate(-402,-444);
    rowboat(c,p);
  }
  cargo(c,story,frame,first,second);
  c.restore();
}

export function drawIsland(c,story,frame) {
  switch(story.scene.id) {
    case 'treasure-coins': case 'treasure-chests': case 'treasure-no-gems':
      opening(c,story,frame);
      break;
    case 'treasure-baskets': baskets(c,story,frame); break;
    case 'treasure-pack': case 'treasure-all-packed': case 'treasure-crates':
      loading(c,story,frame);
      break;
    default: sorting(c,story,frame);
  }
}
