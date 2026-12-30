import { ease, piece, timeline, wave } from './classic-motion.js'
import { ripple } from './classic-outdoors.js'
import { layout } from './classic-layout.js'
import { snack } from './classic-snack.js'
import { garden } from './classic-garden.js'
import { play } from './classic-play.js'

const stages = { food: snack, nature: garden, toys: play }
let lastKey, cached

// A few airborne or floating pieces settle while the question is set up.
// No idle clock runs. Each piece reaches its exact resting place before
// the named action, including when reduced motion skips the setup.
function settle(c,s,p,frame) {
  const u=frame.reduced?1:frame.intro
  const drift=1-ease(u)
  const stroke=wave(u,1.45+p.i*.25)*drift
  const {x,y,angle}=p
  const r=s.size
  if(drift===0 && s.id!=='boats') return piece(c,s,x,y,r,angle)
  if(s.id==='pinwheels' || s.id==='balloons') {
    if(s.id==='pinwheels') piece(c,s,x,y,r,angle,{turn:-.82*drift})
    else piece(c,s,x+11*stroke,y+5*stroke,r,.05*stroke,{stroke:.51*stroke})
    return
  }
  if(s.id==='boats') {
    const X=x+r*.078*drift
    const Y=y+6*stroke
    piece(c,s,X,Y,r,angle+.028*stroke)
    ripple(c,X,Y+r*.296,r)
    return
  }
  const swim=s.id==='fish'
  const slide=(swim?.088:.036)*r*drift
  const pose=drift>0 && s.id!=='bubble-maker'?{stroke:stroke*.63}:undefined
  piece(c,s,x+slide,y+stroke*(swim?7:13),r,angle+.041*stroke,pose)
}

function hint(c,s,count) {
  const p=s.counted[count-1]
  if(!p) return
  const x=p.x
  const y=p.hintY??Math.min(855,p.y+s.size*.46+53)
  c.save()
  c.font='56px Georgia, serif'
  c.textAlign='center'
  c.textBaseline='alphabetic'
  c.lineWidth=6
  c.lineJoin='round'
  c.strokeStyle='#f7f1dd'
  c.fillStyle='#254c43'
  c.strokeText(String(count),x,y)
  c.fillText(String(count),x,y)
  c.restore()
}

// Only the current story has a cached backing sheet. Unchanged items are
// already there. Each moving item is either at rest, in transit, or absent.
export function drawClassic(c, story, frame) {
  const key = [story.scene.id, story.start, story.change].join('/')
  if (key !== lastKey) {
    cached = layout(story, stages[story.scene.theme])
    lastKey = key
  }
  const s = cached
  c.drawImage(s.panel, 0, 0)
  for (const p of s.loose) settle(c,s,p,frame)
  s.stage.actor?.(c,s,frame)
  // Sam has to draw the food between his hands, including paired trips.
  if (s.stage.drawActive) s.stage.drawActive(c,s,frame)
  else for (const [i,p] of s.active.entries()) {
    const t = timeline(s,frame.action,i)
    if (t > 0 && t < 1) {
      s.stage.move(c,s,p,t,i,frame)
      continue
    }
    if ((t === 1) !== s.adding) continue
    const drifts = s.id === 'balloons' || s.id === 'pinwheels'
    if (drifts && p.i < 3 && frame.intro < 1) settle(c,s,p,frame)
    else piece(c,s,p.x,p.y,s.size,p.angle)
  }
  s.stage.front?.(c,s,frame)
  if (frame.count) hint(c,s,frame.count)
}
