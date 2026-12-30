import { getStock } from './paper.js';
import { pondAnimator, pondTiming } from './pond.js';

let animator;
function actors() { return animator ??= pondAnimator(getStock()); }

export function duckIcon(c) {
  c.save();
  c.translate(6,12);
  c.scale(.255,.255);
  actors().bird(c,0,0,268,0,0,.02,0,0,0);
  c.restore();
}

const clamp = n => Math.min(1,Math.max(0,n));
const ease = n => n*n*(3-2*n);

export function drawDucks(c, story, frame) {
  const {intro,action,count} = frame;
  const {answer,start} = story;
  const {paint,bird} = actors();
  // Preserve the exact timing, joints and resting pose of the approved study.
  if (start === 2 && answer === 3) {
    const t = action ? pondTiming.action+(pondTiming.still-pondTiming.action)*action
      : intro*pondTiming.action;
    paint(c,t,count);
    return;
  }
  c.drawImage(getStock().pond,0,0);
  const u = action;
  // A line of swimmers shares a velocity so no pair can overtake or
  // overlap. Each row coasts to rest in its own lane on the pond.
  const push = 1-ease(clamp((u-.55)/.39));
  const wake = 1-ease(clamp((u-.65)/.35));
  const drift = 1-ease(intro);
  for (const {i,arrives,scale,homeX,x,y,phase} of swimmers(story,frame)) {
    const strength = arrives ? push : drift*.52;
    c.save();
    c.translate(x,y);
    c.scale(scale,scale);
    const pitch = strength*1.6*Math.sin(phase-.6);
    const angle = [1,-11,5,-3,6][i%5];
    bird(c,i%3,-171,0,6.2*strength*Math.sin(phase-1.1),pitch,
      angle + 4*strength*Math.sin(phase+.44),pitch+2*strength*Math.sin(phase-1.34),
      arrives ? wake : drift*.22,phase);
    c.restore();
    if (count===i+1) {
      c.font = '54px Georgia, serif';
      c.textAlign = 'center';
      c.fillStyle = '#254c43';
      c.fillText(String(count),homeX,y+106);
    }
  }
}

// For every layout except the original pair, swim along one or two lanes.
export function swimmers({answer,start},{intro,action:u}) {
  const rows=answer>4 ? 2 : 1;
  const columns=Math.ceil(answer/rows);
  const spacing=Math.min(550,1540/columns);
  const scale=Math.min(1,(spacing-46)/342,rows===2 ? .87 : 1);
  const travel=u<.58 ? u : u-(u-.58)**2/.84;
  const push=1-ease(clamp((u-.55)/.39));
  const positions=[];
  for(let i=0;i<answer;i++) {
    const arrives=i>=start;
    if (arrives && u===0) continue;
    const row=Math.floor(i/columns);
    const n=Math.min(answer-row*columns,columns);
    const left=888-spacing*(n-1)/2;
    const homeX=left+(i%columns)*spacing;
    const firstNewX=left+Math.max(start-row*columns,0)*spacing;
    const phase=arrives?u*22+i*1.2:intro*6.8+i*2.4;
    const x=arrives?homeX+(1990-firstNewX)*(1-travel/.79)-5*push*Math.sin(phase)
      :homeX+36*(1-ease(intro));
    if (x>2000) continue;
    const y=(rows===2 ? (row ? 737 : 350) : 566)+(i%2)*13-(arrives ? 34*(1-u)**2 : 0);
    positions.push({i,arrives,scale,homeX,x,y,phase});
  }
  return positions;
}
