// Canvas tools shared by the two games. A texture tile moves with its
// paper piece instead of passing over the screen as a static filter.
import { paperTheatre } from './stock.js';

let stock;
function canvas(width, height) {
  if (typeof document === 'undefined') return new OffscreenCanvas(width, height);
  return Object.assign(document.createElement('canvas'), {width, height});
}

export function getStock() {
  return stock ??= paperTheatre(canvas, Path2D);
}

const paths = new Map();
const papers = new Map();
function path(d) {
  if (typeof d !== 'string') return d;
  if (paths.has(d)) return paths.get(d);
  const shape = new Path2D(d);
  if (paths.size >= 2000) paths.delete(paths.keys().next().value);
  paths.set(d, shape);
  return shape;
}

// Fixed-size, bounded swatch cache. Avoid making a full sheet per asset.
function paper(c, color) {
  if (papers.has(color)) return papers.get(color);
  const size = 256;
  const tile = canvas(size,size);
  const surface = tile.getContext('2d');
  surface.fillStyle = color;
  surface.fillRect(0,0,size,size);
  const image = surface.getImageData(0,0,size,size);
  const data = image.data;
  const field = getStock().light;
  for (let y=0; y<size; y++) {
    for (let x=0; x<size; x++) {
      const n = field[(y<<10)+x] * .92 + field[((x+256)<<10)+y+512] * .35;
      const i = 4*(y*size+x);
      data[i] += n*.85;
      data[i+1] += n;
      data[i+2] += n*1.08;
    }
  }
  surface.putImageData(image,0,0);
  const pattern = c.createPattern(tile,'repeat');
  if (papers.size >= 144) papers.delete(papers.keys().next().value);
  papers.set(color,pattern);
  return pattern;
}

function fill(c, shape, color, depth) {
  const m = c.getTransform();
  const sx = Math.hypot(m.a,m.b) || 1;
  const sy = Math.hypot(m.c,m.d) || 1;
  const unit = Math.max(.36, Math.min(1,c.canvas.width/1200));
  const mat = paper(c, color);
  const grain = Math.max(.79,unit);
  mat.setTransform({a:grain/sx,d:grain/sy});
  c.save();
  if (depth>0) {
    const h = depth*unit;
    // Raking light from the top left. A sliver of the pale paper edge
    // remains visible on the lit side of each raised cutout.
    c.save();
    c.setTransform(m.a,m.b,m.c,m.d,m.e-.72*unit,m.f-1.1*unit);
    c.shadowColor = 'rgba(48,34,14,.42)';
    c.shadowOffsetX = 3.7*h;
    c.shadowOffsetY = 6.1*h;
    c.shadowBlur = 8.3*h;
    c.fillStyle = '#fff6da';
    c.fill(shape);
    c.restore();
  }
  c.fillStyle = mat;
  c.fill(shape);
  c.restore();
}

export function cut(c, d, color, depth=1) {
  fill(c,path(d),color,depth);
}

export function rect(c,x,y,w,h,r,color,depth=1) {
  const p = new Path2D();
  p.roundRect(x,y,w,h,r);
  fill(c,p,color,depth);
}

export function oval(c,x,y,rx,ry,color,depth=1,rotation=0) {
  const p = new Path2D();
  p.ellipse(x,y,rx,ry,rotation,0,Math.PI*2);
  fill(c,p,color,depth);
}

export function line(c,d,color,width=1.5) {
  c.save();
  c.lineWidth=width;
  c.strokeStyle=color;
  c.lineJoin='round';
  c.lineCap='round';
  c.stroke(path(d));
  c.restore();
}

export function sheet(c, color, w=1776, h=888) {
  c.save();
  const p = paper(c, color);
  const scale = c.canvas.width>1000 ? 1.15 : 1;
  const m = c.getTransform();
  p.setTransform({a:scale/Math.hypot(m.a,m.b),d:scale/Math.hypot(m.c,m.d)});
  c.fillStyle=p;
  c.fillRect(0,0,w,h);
  const ambient = c.createLinearGradient(0,0,w*.58,h);
  ambient.addColorStop(0,'rgba(255,249,228,.16)');
  ambient.addColorStop(1,'rgba(94,73,52,.045)');
  c.fillStyle=ambient;
  c.fillRect(0,0,w,h);
  c.restore();
}

export function place(c,x,y,size,draw,angle=0,flip=false) {
  c.save();
  c.translate(x,y);
  if (angle) c.rotate(angle);
  c.scale((flip ? -1 : 1)*size/100,size/100);
  c.translate(-50,-50);
  draw(c);
  c.restore();
}
