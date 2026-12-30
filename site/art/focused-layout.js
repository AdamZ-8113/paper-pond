import { cut, oval, line } from './paper.js';

export const pi = Math.PI;
export const clamp = t => Math.max(0, Math.min(1, t));
export function ease(t) {
  const u = clamp(t);
  return u*u*(3-2*u);
}
export const mix = (a,b,t) => a+(b-a)*t;
export const pulse = t => t > 0 && t < 1 ? Math.sin(pi*t) : 0;

// Keep one full-resolution backing sheet across stories. It uses the same
// textured drawing tools as the live puppets, so a stationary layer needs
// painting only when the layout changes. No animation frames are retained.
let backing, lastKey;
export function layer(c,key,draw) {
  if(!backing) {
    if(typeof document!=='undefined') {
      backing=Object.assign(document.createElement('canvas'),{width:1776,height:888});
    } else if (typeof OffscreenCanvas!=='undefined') {
      backing=new OffscreenCanvas(1776,888);
    } else return draw(c);
  }
  if(lastKey!==key) {
    const b=backing.getContext('2d');
    b.clearRect(0,0,1776,888);
    b.save();
    try { draw(b); } finally { b.restore(); }
    lastKey=key;
  }
  c.drawImage(backing,0,0);
}

// Stagger arrivals but leave enough of the story for each individual movement.
export function phase(time, i, n, span = .64) {
  if (time >= 1 || n < 2) return time;
  return clamp((time - (1-span)*i/(n-1))/span);
}

// Transform a rigid paper layer about its paper fastener.
export function pivot(c, x, y, angle, draw) {
  c.save();
  c.translate(x,y);
  c.rotate(angle);
  c.translate(-x,-y);
  draw();
  c.restore();
}

// A grid keeps the last line centred. Prefer five across for tens, and
// two short rows over long thin rows when a group only fills half a page.
export function grid(n, box, cols, rows = Math.ceil(n/cols)) {
  if (!n) return [];
  const columns = Math.min(cols,n);
  const w = box.w / columns, h = box.h / rows;
  return Array.from({length:n}, (_,i) => {
    const row = Math.floor(i/columns);
    const inRow = Math.min(n-row*columns,columns);
    const x = box.x + box.w/2 + (i%columns - (inRow-1)/2) * w;
    const y = box.y + (row+.5) * h;
    return {x,y,w,h};
  });
}

// Pick the largest equal cells that fit the available paper. If two
// grids are almost equal, use fewer rows for easier left-to-right counting.
export function pack(n, box, aspect=1, limit=490, maxCols=5) {
  let best = 0, cols = 1, rows = 1, size = 0;
  for(let i=1;i<=Math.min(maxCols,n);i++) {
    const r = Math.ceil(n/i);
    const width = Math.min(limit,box.w/i,box.h*aspect/r);
    const score = width*(1-.033*(r-1));
    if (score>best) {
      size = width;
      best = score;
      cols = i;
      rows = r;
    }
  }
  const w = size*cols, h = size*rows/aspect;
  const used = {x:box.x+(box.w-w)/2,y:box.y+(box.h-h)/2,w,h};
  const cells = grid(n,used,cols,rows).map((p,i)=>({...p,row:Math.floor(i/cols)}));
  return {box:used,cells,rows,cols,size};
}

export function seam(c,x,y,w,h,r,color,width=3) {
  c.save();
  c.beginPath();
  c.roundRect(x,y,w,h,r);
  c.strokeStyle = color;
  c.lineWidth = width;
  c.setLineDash([3*width,2*width]);
  c.stroke();
  c.restore();
}

// Keep the child's attention on the current object, including an empty
// socket or place. This is the only number on the paper stage.
export function mark(c, target, ordinal) {
  if (!target || !ordinal) return;
  const {x,y,size} = target;
  const radius = Math.min(39, Math.max(29, size*.21));
  const cx = x + size*.34;
  const cy = y + size*.34;
  oval(c,cx,cy,radius,radius,'#fff8df',1);
  c.save();
  c.lineWidth = 3;
  c.strokeStyle = '#405d50';
  c.beginPath();
  c.arc(cx,cy,radius-1.5,0,2*pi);
  c.stroke();
  c.font = Math.round(radius*(ordinal>9 ? 1.19 : 1.41))+'px Georgia, serif';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillStyle = '#254c43';
  c.fillText(String(ordinal),cx,cy);
  c.restore();
}

// Quiet corner grass, with no countable flowers or berries.
export function grass(c, shade='#94a582', lighter='#aeba96') {
  c.save();
  c.translate(-3,889);
  cut(c, 'M0 0 C3 -123 24 -189 78 -244 C36 -174 21 -114 28 0Z', shade, .6);
  line(c,'M8 0 Q12 -137 70 -230',lighter,3);
  cut(c, 'M25 0 Q76 -128 158 -167 Q80 -91 54 0Z', lighter, .6);
  c.restore();
}
