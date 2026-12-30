import { place } from './paper.js'
import { object } from './objects.js'

export const clamp = u=>Math.max(0,Math.min(1,u))
export const mix = (a,b,u)=>a+u*(b-a)
export function ease(u,from=0,to=1) {
  const t=clamp((u-from)/(to-from))
  return t*t*(3-2*t)
}

export const arc = u=>Math.sin(Math.PI*clamp(u))
export const wave = (u,n)=>Math.sin(Math.PI*2*n*u)
export const envelope = u=>ease(u,0,.19)*(1-ease(u,.68,1))

// Enter with speed and coast to rest. All arrivals in a row travel the
// same distance so the spaces between them do not collapse at the edge.
export function travel(s,p,u,rightEdge=s.adding) {
  const left=s.active[0].x
  const right=s.active.at(-1).x
  const distance=rightEdge?1776-Math.min(left,right):Math.max(left,right)
  const remaining=s.adding?(1-u)**1.64:u**1.64
  return p.x+(rightEdge?1:-1)*(distance+s.size*.48)*remaining
}

export function canvas(w,h) {
  if(typeof OffscreenCanvas!=='undefined') return new OffscreenCanvas(w,h)
  return Object.assign(document.createElement('canvas'),{width:w,height:h})
}

export function actor(c,id,x,y,size,pose,angle=0,flip=false) {
  place(c,x,y,size,ctx=>object(ctx,id,pose),angle,flip)
}

// A static figure has its own little sheet. Reuse its original shadows and
// grain for rotation and travel. A moving wing or foot needs the live puppet.
export function piece(c,s,x,y,size=s.size,angle=0,pose) {
  if(size<.55 || x+size<0 || x-size>1776 || y+size<0 || y-size>888) return
  if(pose) {
    actor(c,s.asset,x,y,size,pose,angle,s.flip)
    return
  }
  const sprite=s.sprite
  c.save()
  c.translate(x,y)
  if(angle) c.rotate(angle)
  const span=sprite.width*size/s.size
  c.drawImage(sprite,-span/2,-span/2,span,span)
  c.restore()
}

// Motion staggered in the order of departure or arrival, with a finite
// settling period. u=0 and u=1 always match the non-animated composition.
export function timeline(s,t,index) {
  const delay=s.delay*index
  return clamp((t-delay)/(1-s.delay*(s.change-1)))
}

export function amount(s,t,from=.66,to=.86) {
  let delivered = 0
  for(let i=0;i<s.change;i++) delivered+=ease(timeline(s,t,i),from,to)
  return delivered/s.change
}
