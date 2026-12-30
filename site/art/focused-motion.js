import { clamp, ease, mix, phase, pulse } from './focused-layout.js';

// Paper coming from outside the frame is already moving as it crosses
// the edge. Slow into the destination instead of waiting just offstage.
export function coast(time) {
  const t = clamp(time);
  return t===1 ? 1 : t*(1.16+.68*t-.84*t*t);
}

// The leading animal travels farthest and stops first. The small lag
// between followers keeps each lane in order from entrance to rest.
export function approach(group,n,index,time,fromLeft=false) {
  const {cells,cols} = group;
  const cell=cells[index];
  const {row,x,y,w}=cell;
  const first=row*cols;
  const last=Math.min(n,first+cols)-1;
  const lead=cells[fromLeft ? last : first];
  const following=fromLeft ? last-index : index-first;
  const order=first+following;
  const t=phase(time,order,n,.72);
  const p=coast(t);
  const distance=(fromLeft ? -1 : 1)*(w*.52+(fromLeft ? lead.x : 1776-lead.x));
  return {x:x+distance*(1-p),y,p,t,distance};
}

// A carried piece casts a shadow on the surface below it. The permanent
// contact shadow is drawn by the paper tools after the piece settles.
export function shadow(c,x,y,size,lift) {
  if(lift<=0) return;
  c.save();
  c.fillStyle='rgba(74,49,24,'+(.18*lift)+')';
  c.beginPath();
  c.ellipse(x,y,size*(.34+.042*lift),size*.074,0,0,Math.PI*2);
  c.fill();
  c.restore();
}

// Lift clear of a rim, travel, then lower into the receiving surface.
// A brief rocking motion dies away while the object is already grounded.
export function carryTo(start,end,t,height) {
  const liftOff=ease(t/.25);
  const land=ease((t-.66)/.26);
  const flight=ease((t-.033)/.91);
  const lift=liftOff-land;
  const rest=pulse(ease((t-.845)/.155));
  const x=mix(start.x,end.x,flight);
  const floor=mix(start.y,end.y,flight);
  return {x,y:floor-height*lift*(.68+.32*pulse(flight)),floor,lift,flight,rest};
}
