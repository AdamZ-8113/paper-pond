import { cut, line, oval, rect, sheet } from './paper.js'
import { hinge } from './objects-joints.js'
import { arc, clamp, ease, mix, piece } from './classic-motion.js'
import { biteEdge } from './objects-food.js'
import { station, surface } from './classic-snack-kitchen.js'

const skin='#ca865e'
const light='#d89b70'
const hair='#4b382e'
const cuff='#91a894'
const tunic='#557a6b'
const milk='#f3ead5'
const wood='#d8b88d'

export const snack={back,drawActive}

function back(c,s) {
  const picnic=s.setting==='picnic' || s.setting==='picnicbox'
  sheet(c,picnic?'#cbcfaa':'#d6ddd0')
  if(picnic) {
    cut(c,'M-20 450H270Q415 448 453 215L482 88L1800 80V900H-20Z','#ad6852',1.3)
    cut(c,'M-20 463H279Q428 455 468 224L498 105L1800 97V900H-20Z','#eacfb0',.65)
    const plaid='#cb9079'
    for(let x=600;x<=1800;x+=330) rect(c,x,101,55,801,0,'#e2c2a4',0)
    for(let y=242;y<=900;y+=310) rect(c,455,y,1340,51,0,'#e2c2a4',0)
    rect(c,524,104,24,796,0,plaid,.16)
    rect(c,510,104,6,796,0,plaid,.16)
    for(const y of [118,826]) {
      rect(c,495,y,1300,22,0,plaid,.16)
      rect(c,495,y+30,1300,5,0,plaid,.16)
    }
    return
  }
  cut(c,'M-20 450H270Q415 448 453 215L482 88Q490 70 530 70H1800V900H-20Z','#b18b63',1.36)
  cut(c,'M-20 465H288Q425 456 468 219L495 104Q500 84 539 84H1800V900H-20Z',wood,.57)
  line(c,'M527 102H1768M60 859Q436 848 849 854M1021 852L1606 859','#c6a175',4)
  for(const y of [280,516,748]) {
    const x=y<465?464:0
    line(c,`M${x} ${y}q665 -11 1800 -5`,'#c7a278',2.5)
    line(c,`M${x} ${y+4}q665 -11 1800 -5`,'#e3c59b',1.6)
  }
  const x=s.middle
  const w=Math.max(750,s.step*(s.columns-1)+s.size*1.07+104)
  const h=s.rows===1?Math.max(478,s.size+162):697
  const y=482
  switch(s.setting) {
    case 'bowl': case 'breakfast': case 'plate': {
      const bowl=s.setting!=='plate'
      const round=s.rows===1
      const rim=(inset,pigment,depth)=>{
        if(round) oval(c,x,y,w*.515-inset,h*.565-inset,pigment,depth)
        else rect(c,x-w/2+inset,y-h/2+inset,w-2*inset,h-2*inset,h*.35-inset,pigment,depth)
      }
      if(bowl) {
        if(round) {
          oval(c,x,y+66,w*.474,h*.57,'#638683',1.25)
          oval(c,x,y+54,w*.485,h*.555,'#86aba0',.64)
        } else {
          rect(c,x-w/2+12,y-h/2+33,w-24,h,211,'#638683',1.24)
          rect(c,x-w/2+6,y-h/2+21,w-12,h,221,'#86aba0',.7)
        }
        rim(0,'#a4bfbb',1.06)
        rim(11,'#6d9891',.43)
        rim(24,'#98b5ae',.37)
        rim(43,s.setting==='breakfast'?'#e5dbc2':'#d3decd',.4)
      } else {
        rim(0,milk,1.47)
        rim(14,'#bd7951',.33)
        rim(21,milk,.49)
        rim(42,'#e4ddca',.39)
      }
      break
    }
    case 'basket': {
      const loop=`M${x-w*.41} ${y-h/2+34}Q${x} ${y-h/2-224} ${x+w*.41} ${y-h/2+34}`
      line(c,loop,'#986739',39)
      line(c,loop,'#c9955b',26)
      c.save()
      c.setLineDash([24,36])
      line(c,loop,'#dfb377',19)
      c.restore()
      rect(c,x-w/2,y-h/2,w,h,134,'#96663e',1.41)
      rect(c,x-w/2+23,y-h/2+24,w-46,h-48,117,'#b88b55',.4)
      for(let i=-4;i<=4;i++) {
        const dx=i*w/11
        for(const side of [-1,1]) rect(c,x+dx-17,y+side*(h/2-21)-14,35,28,9,'#cea465',.62)
      }
      rect(c,x-w/2+46,y-h/2+46,w-92,h-92,91,'#ece1be',.98)
      break
    }
    case 'board':
      rect(c,x-w/2,y-h/2+13,w,h,65,'#8c5f42',1.3)
      rect(c,x-w/2,y-h/2,w,h,65,'#bc8357',.98)
      rect(c,x-w/2+19,y-h/2+18,w-38,h-36,52,'#925f41',.34)
      rect(c,x-w/2+26,y-h/2+25,w-52,h-50,45,'#c99263',.44)
      break
    case 'tray': case 'tin': {
      const tin=s.setting==='tin'
      rect(c,x-w/2,y-h/2,w,h,72,tin?'#73898a':'#9f6a42',1.39)
      rect(c,x-w/2+10,y-h/2+10,w-20,h-20,64,tin?'#c3cec5':'#c19161',.69)
      rect(c,x-w/2+26,y-h/2+26,w-52,h-52,48,tin?'#aabcb7':'#efe0bb',.51)
      if(tin) for(const p of s.slots) {
        oval(c,p.x,p.y+8,s.size*.45,s.size*.414,'#bdcac1',.3)
        oval(c,p.x,p.y+8,s.size*.423,s.size*.39,'#879d9c',0)
      }
      break
    }
    case 'top-pizza-scene':
      rect(c,x-w/2,y-h/2,w,h,h*.37,'#bd733a',1.54)
      rect(c,x-w/2+13,y-h/2+10,w-26,h-24,h*.36,'#e8b268',.82)
      rect(c,x-w/2+34,y-h/2+30,w-68,h-60,h*.3,'#ad5037',.51)
      rect(c,x-w/2+48,y-h/2+44,w-96,h-88,h*.29,'#ecd18a',.45)
      break
  }
}

// The changing places are the ones nearest Sam. Visit one column at a
// time, two hands at a time only for long stories. No food is rearranged.
function plan(s) {
  const trips=[]
  const hands=s.change>5?2:1
  for(let i=0;i<s.change;i+=hands) {
    const load=s.active.slice(i,i+hands).sort((a,b)=>a.y-b.y || a.x-b.x)
    const nearest=Math.min(...load.map(p=>p.x))
    trips.push({load,dx:Math.max(0,nearest-456-s.size*.48)})
  }
  const first=trips[0].dx
  const last=trips.at(-1).dx
  const lead=.13+first/1550
  const tail=.25+last/1420
  return {trips,lead,tail,total:lead+trips.length+tail}
}

function moment(s,action) {
  const {trips,lead,tail,total}=s.serving??=plan(s)
  const t=action*total-lead
  const index=Math.max(0,Math.min(trips.length-1,Math.floor(t)))
  const group=trips[index]
  let dx=group.dx
  // Move between the reaches, never during a pickup or release.
  if(t<.19) dx*=ease(t,-lead,.19)
  if(index && t-index<.19) dx=mix(trips[index-1].dx,dx,ease(t-index,-.14,.19))
  if(t-index>.86) {
    const next=trips[index+1]
    dx=next ? mix(dx,next.dx,ease(t-index,.86,1.19))
      : dx*(1-ease(t-index,.86,1+tail))
  }
  const local=clamp(t-index)
  const close=ease(t,trips.length-.14,trips.length+tail*.78)
  let count=0
  const waiting=[]
  for(const [i,{load}] of trips.entries()) {
    if(i<index) count+=load.length
    if(s.adding ? i<index : i>index) waiting.push(...load)
  }
  const paired=group.load.length===2
  const times=group.load.map((_,i)=>paired?clamp((local-.085*i)/.915):local)
  const impact=s.motion==='squeeze'?.604:s.motion==='blend'?.74:.752
  const poured=times.map(u=>s.motion==='squeeze'?ease(u,.68,.91):ease(u,impact,.857))
  const filled=(count+poured.reduce((a,b)=>a+b,0))/s.change
  const spots=group.load.map((_,i)=>({
    x:targetX(s,paired,i),
    ripple:arc(ease(times[i],impact,.94))
  }))
  const splash=Math.max(...spots.map(({ripple})=>ripple))
  const reaching=s.adding?ease(local,.26,.6)*(1-ease(local,.77,1)):
    ease(local,0,.24)*(1-ease(local,.27,.58))
  return {dx,local,close,index,paired,filled,spots,splash,times,waiting,load:group.load,lean:reaching*65}
}

function targetX(s,paired,i) {
  const center=s.adding?215:s.motion==='soup'?267:s.motion==='blend'?253:238
  return center+(paired?(i?-1:1)*(s.motion==='blend'?46:68):0)
}

function facePose(s,state,intro) {
  const {local,lean,paired}=state
  const eat=s.motion==='eat'
  const mouths=state.load.map((_,i)=>{
    if(!eat) return {open:0,nod:0,bite:0}
    const from=paired?(i?.64:.415):.49
    const to=paired?(i?.89:.64):.855
    const u=clamp((local-from)/(to-from))
    const grape=s.asset==='grape'
    const first=grape?0:.31
    const bite=first*ease(u,.02,.26)+(1-first)*ease(u,grape?.13:.58,.97)
    const open=ease(local,from-.09,from)*(1-ease(u,.81,1))*(1-.88*arc(ease(u,.15,.5)))
    const nod=arc(ease(u,0,.44))*.047+arc(ease(u,.56,1))*.064
    const withdraw=grape?0:arc(ease(u,.24,.61))
    return {from,to,open,nod,bite,withdraw}
  })
  const open=Math.max(...mouths.map(m=>m.open))
  const nod=mouths.reduce((n,m)=>n+m.nod,0)
  const tilt=arc(intro)*.074+lean*.0014+nod+arc(local)*(eat?-.043:.057)
  const x=203+lean+107*Math.cos(tilt)+24*Math.sin(tilt)
  const y=284+107*Math.sin(tilt)-24*Math.cos(tilt)
  return {x,y,tilt,open,mouths}
}

function sam(c,state,face) {
  const {lean}=state
  const {tilt,open}=face
  c.save()
  const k=lean/140
  c.transform(1,0,-k,1,k*448,0)
  cut(c,'M47 453Q53 315 130 300L234 296Q283 301 320 382L328 456Z',tunic,1.26)
  cut(c,'M74 456Q73 341 144 311L163 322Q121 354 139 457Z','#6a8977',.47)
  cut(c,'M158 266L228 264L233 320Q193 345 153 312Z',skin,.85)
  cut(c,'M139 302Q186 345 238 307L251 319Q194 370 128 316Z',cuff,.46)
  c.restore()
  c.save()
  c.translate(lean,0)
  hinge(c,203,284,tilt,()=>{
    oval(c,199,166,127,132,hair,1.19)
    cut(c,'M153 77Q286 50 323 155L328 208L351 233L328 240Q324 301 239 303Q122 297 112 189Z',light,1)
    oval(c,135,223,33,36,light,.75)
    line(c,'M124 219Q134 204 147 224','#a76149',4.2)
    cut(c,'M83 207Q54 177 80 117Q69 65 131 65Q141 17 199 39Q240 6 278 49Q344 39 342 103Q333 143 275 149L286 128Q249 161 206 145Q164 162 160 211L143 195L123 193L116 254Q88 243 83 207Z',hair,1.1)
    cut(c,'M111 124Q130 59 195 67Q152 80 157 129Q134 105 111 124Z','#684938',.32)
    cut(c,'M201 56Q251 32 274 77Q230 55 199 79Z','#684938',.28)
    oval(c,282,195+lean*.065,8.8,10.1,'#39302a',.34)
    line(c,'M267 170Q279 164 294 170',hair,5.6)
    oval(c,256,239,24,12,'#cd8261',.2,-.13)
    line(c,`M291 255Q303 ${267+8*open} 320 258`,'#834731',4.8)
    if(open>0) oval(c,310,260,14*open,12*open,'#763f30',.25)
  })
  c.restore()
}

// Each arm is two tapered paper cuts. Bend the elbow away from the food,
// leaving the hand as a true contact point throughout the carry.
function sleeve(c,ax,ay,bx,by,w,h,tone,wrist) {
  const length=Math.hypot(bx-ax,by-ay)
  c.save()
  c.translate(ax,ay)
  c.rotate(Math.atan2(by-ay,bx-ax))
  const end=wrist?`v${2*h}`:`a${h} ${h} 0 0 1 0 ${2*h}`
  cut(c,`M0 ${-w}L${length} ${-h} ${end}
         L0 ${w}a${w} ${w} 0 0 1 0 ${-2*w}Z`,tone,.99)
  if(wrist) rect(c,length-19,-h-2,24,h*2+4,6,cuff,.49)
  c.restore()
}

function arm(c,state,hand,second) {
  const x=hand.x-26*Math.cos(hand.angle)
  const y=hand.y-26*Math.sin(hand.angle)
  const ax=(second?135:239)+state.lean*.77
  const ay=second?359:352
  const vx=x-ax, vy=y-ay
  const d=Math.hypot(vx,vy)
  const bend=116*(1-ease(d,144,407))+19
  const ex=Math.max(46,ax+.46*vx-vy*bend/(d+16))
  const ey=ay+.46*vy+(vx+55)*bend/(d+56)
  sleeve(c,ax,ay,ex,ey,39,33,second?'#557866':'#648671',false)
  sleeve(c,ex,ey,x,y,33,27,second?'#688d76':'#729480',true)
}

function palm(c,{x,y,angle,grip}) {
  c.save()
  c.translate(x,y)
  c.rotate(angle)
  cut(c,'M-34 -19Q-12 -26 24 -16Q44 -12 37 5Q37 22 13 25L-34 19Z',light,.9)
  const closed=grip*13
  cut(c,`M-19 -18Q-3 ${-54+closed} 15 ${-39+closed}Q20 ${-32+closed} 4 -15L-2 -6Z`,light,.59)
  line(c,'M18 4L36 5M14 14L31 15','#b47451',2.4)
  c.restore()
}

const idle=[
  {x:393,y:436,angle:-.06,grip:0},
  {x:150,y:434,angle:.74,grip:0}
]

function hand(i,u,where,start,end,hold,release) {
  const f=ease(u,0,start)*(1-ease(u,end,1))
  const home=idle[i]
  return {
    x:mix(home.x,where.x,f),y:mix(home.y,where.y,f)-arc(f)*49,
    angle:mix(home.angle,where.angle,f),grip:ease(u,start-.045,start)*(1-ease(u,hold,release))
  }
}

function gripOn(s,p,x,y,r) {
  const low=p.row>0
  const tip=s.asset==='carrot' || s.asset==='banana'
  return {x:x-r*(tip?.27:.325),y:y+r*(tip?.21:low?-.045:.154),angle:low?.54:-.18}
}

function sizeInHand(s) {
  const fruit={grape:93,cracker:139,apple:158,orange:145,peach:142,sandwich:163,watermelon:166}
  return Math.min(s.size,fruit[s.asset]??Math.min(158,Math.max(121,s.size*.58)))
}

function placeFood(s,state,p,u,i) {
  const reach=ease(u,.33,.768)
  const lift=ease(u,.12,.37)
  const settle=arc(ease(u,.76,.869))
  const size=mix(sizeInHand(s),s.size,reach)
  const x=mix(state.spots[i].x,p.x-state.dx,reach)
  const y=mix(mix(530,359,lift),p.y,reach)-arc(reach)*(p.y>500?65:40)-settle*6
  const angle=mix(-.14,p.angle,reach)+.09*arc(reach)-settle*.025
  const hold=gripOn(s,p,x,y,size)
  // The wrist dips behind the basket edge before lifting anything out.
  if(lift<1) hold.y=Math.min(hold.y,429)
  const wrist=hand(i,u,hold,.116,.8,.745,.84)
  // The rim occludes only the food passing *through* it from the inside.
  return {x,y,size,angle,wrist,clip:reach<.45?418+reach*390:undefined}
}

function eatFood(s,state,face,p,u,i) {
  const {local}=state
  const {from,to,withdraw,bite}=face.mouths[i]
  const travel=ease(local,.205+i*.073,from+.022)
  const lift=ease(u,.214,.42)
  const size=mix(s.size,sizeInHand(s),lift)
  // The second hand waits at chest level while the first takes a bite.
  const pause=i?arc(travel)*159:0
  const x=mix(p.x-state.dx,face.x+size*(.455-bite)+withdraw*74,travel)
  const y=mix(p.y,face.y+16+18*withdraw,travel)-arc(travel)*46+pause
  const angle=mix(p.angle,.12,travel)-arc(travel)*.15
  const hold=gripOn(s,p,x,y,size)
  hold.x=mix(hold.x,Math.max(face.x+49,x+size*.13),lift)
  hold.y=mix(hold.y,y+size*.33,lift)
  hold.angle=mix(hold.angle,-1.07,lift)
  const wrist=hand(i,local,hold,.19+i*.075,to,to-.04,to+.03)
  return {x,y,size,angle,wrist,bite}
}

function loadFood(s,state,p,u,i) {
  const squeeze=s.motion==='squeeze'
  const lift=ease(u,.23,.596)
  const drop=clamp((u-.562)/.286)
  const press=ease(u,.565,.852)
  const squash=1-.67*press
  const size=mix(s.size,sizeInHand(s),lift)
  const target=state.spots[i].x
  const x=mix(p.x-state.dx,target,lift)
  const lip={soup:645-state.filled*15,blend:707-state.filled*119,
    pack:655,take:609,pie:681,squeeze:469}[s.motion]
  const start=squeeze?391:s.motion==='blend'?402:454
  const carried=mix(p.y,start,lift)-68*arc(lift)
  const y=carried+
    (squeeze?109*press:(lip+size*.62-start)*drop*drop)
  const angle=mix(p.angle,-.2,lift)+(squeeze?0:drop*.38)
  const hold=gripOn(s,p,x,carried,size)
  // Let go at the top of the arc. After this the item falls independently.
  hold.y=mix(hold.y,squeeze?Math.min(454,y-size*.325*squash):carried+size*.21,lift)
  hold.x=mix(hold.x,x+(squeeze?0:i?-28:19),lift)
  hold.angle=mix(hold.angle,squeeze?1.57:1.28,lift)
  const wrist=hand(i,u,hold,.22,squeeze?.848:.646,.564,.68)
  // Even a large orange from the lower row must completely clear the press
  // on its way up. Enable occlusion only on the downward stroke.
  return {x,y,size,angle,wrist,clip:u>=.562?lip:undefined,sy:squeeze?squash:1}
}

function held(c,s,{x,y,size,angle,clip,sy=1,bite=0}) {
  if(bite>=1 || (clip!==undefined && y-size*.65>clip)) return
  c.save()
  if(clip!==undefined) {
    c.beginPath()
    c.rect(-500,-200,2800,clip+200)
    c.clip()
  }
  c.translate(x,y)
  c.scale(1,sy)
  biteEdge(c,s.asset,size,bite,()=>piece(c,s,0,0,size,angle))
  c.restore()
}

function drawActive(c,s,{intro,action}) {
  const state=moment(s,action)
  const face=facePose(s,state,intro)
  for(const p of state.waiting) piece(c,s,p.x,p.y,s.size,p.angle)
  c.save()
  c.translate(state.dx,0)
  sam(c,state,face)
  station(c,s,state)
  const pieces=state.load.map((p,i)=>{
    const t=state.times[i]
    if(s.adding) return placeFood(s,state,p,t,i)
    if(s.motion==='eat') return eatFood(s,state,face,p,t,i)
    return loadFood(s,state,p,t,i)
  })
  const hands=idle.map((rest,i)=>pieces[i]?.wrist??rest)
  for(const [i,w] of hands.entries()) arm(c,state,w,i>0)
  for(const food of pieces) held(c,s,food)
  for(const w of hands) palm(c,w)
  surface(c,s,state)
  c.restore()
}
