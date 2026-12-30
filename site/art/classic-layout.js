import { actor, canvas, piece } from './classic-motion.js'

const leftActor = new Set([
  'rabbits','squirrels','bird-nest','beaver-dam','penguin-fishing',
  'trains','puzzles','robot-workshop','toy-crane','bubble-maker'
])
const leaveLeft = new Set(['turtles','frogs','ladybugs','penguins','crabs'])
const vertical = new Set(['balloons','rockets'])
const floating = new Set(['butterflies','bees','dragonflies','fish','boats','kites','bubble-maker'])
const settle = new Set([...floating,'balloons','pinwheels'])
const smallFood = new Set(['grape','blueberry','banana-piece','potato-piece','tomato-slice'])
const oneTrip = new Set(['toy-crane','bird-nest','rabbits','beaver-dam'])

// Each story has one layout for its entire duration. The places near the
// point of entry/exit are the ones that change. Counting order is always
// left to right, reading the upper row first.
export function layout(story,stage) {
  const {scene,start,answer,change}=story
  const {id,theme,asset}=scene
  const n=Math.max(start,answer)
  const adding=answer>start
  const rows=n<=5?1:2
  const columns=Math.ceil(n/rows)
  const food=theme==='food'
  const fromLeft=food || leftActor.has(id) || leaveLeft.has(id)
  const narrow=food || leftActor.has(id) || id==='cars'
  const middle=narrow?(id==='cars'?700:1094):888
  const width=narrow?(food?1104:1190):1510
  const step=Math.min(narrow?450:514,width/columns)
  const cap=rows===2?(food?238:270):food?(smallFood.has(asset)?272:345):375
  const size=Math.floor(Math.min(step*(narrow?.863:.85),cap)*(id==='rabbits'?.85:1))
  const heights=rows===2?(food?[337,628]:id==='bubble-maker'?[169,538]:[235,606]):[food?479:439]
  const slots=[]
  for(let i=0;i<n;i++) {
    const row=Math.floor(i/columns)
    const col=i%columns
    const count=Math.min(columns,n-row*columns)
    const x=middle+step*(col-(count-1)*.5)
    let y=heights[row]
    let angle=0
    if(floating.has(id)) {
      y+=[-.11,.09,-.06,.05,-.02][i%5]*size
      angle=[-.045,.049,-.032,.022,-.012][(i+row)%5]
    }
    if(id==='rabbits') angle=[-.61,-.8,-.95][i%3]
    if(id==='squirrels') angle=[-.16,.09,-.06][i%3]
    if(id==='oranges' || id==='apples' || id==='pears' || id==='berries') angle=[-.09,.07,-.06][i%3]
    if(id==='tops') angle=[.1,-.09,.07][i%3]
    slots.push({i,row,col,x,y,angle})
  }
  const ranked=[...slots].sort((a,b)=>{
    if(vertical.has(id)) return a.row-b.row||a.x-b.x
    return (fromLeft?a.x-b.x:b.x-a.x)||a.row-b.row
  })
  const active=ranked.slice(0,change)
  if(adding) active.reverse()
  const still=slots.filter(p=>!active.includes(p))
  const counted=adding?slots:still
  const loose=settle.has(id)?still.filter(p=>p.i<3):[]
  const sideTravel=!food && !leftActor.has(id) && !vertical.has(id) && scene.motion!=='dive'
  const delay=oneTrip.has(id)?0:sideTravel?Math.min(.106,.34/change):Math.min(.19,.62/Math.max(1,change-1))
  // The paper toolkit scales the grain and drop shadows to the sheet
  // width. Cut the resting figure on the same width as the live actors.
  const flip=false
  const span=size+56
  const sprite=canvas(span,span)
  const panel=canvas(1776,888)
  const brush=panel.getContext('2d')
  actor(brush,asset,span/2,span/2,size,{},0,flip)
  sprite.getContext('2d').drawImage(panel,0,0,span,span,0,0,span,span)
  brush.clearRect(0,0,1776,888)
  const s={...scene,n,change,adding,size,rows,columns,middle,width,step,heights,slots,active,
    still,loose,counted,delay,flip,sprite,stage}
  stage.back(brush,s)
  for(const p of still) {
    if(!loose.includes(p)) piece(brush,s,p.x,p.y,size,p.angle)
  }
  s.panel=panel
  return s
}
