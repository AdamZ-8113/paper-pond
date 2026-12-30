import { cut, line, oval, rect, sheet } from './paper.js'
import { arc, ease, envelope, mix, piece, timeline, travel, wave } from './classic-motion.js'
import { meadow, reeds, ripple, stride, water } from './classic-outdoors.js'
import { workshop, machine, service, finish } from './classic-workshop.js'
import { hinge } from './objects-joints.js'

export const play={back,actor:machine,move,front}

function front(c,s,{action}) {
  finish(c,s,action)
  if(s.id==='boats') {
    for(const [i,p] of s.active.entries()) {
      if(timeline(s,action,i)===1) ripple(c,p.x,p.y+s.size*.296,s.size)
    }
  }
  if(s.id==='cars') {
    for(const [i,p] of s.active.entries()) {
      const t=timeline(s,action,i)
      const x=travel(s,p,t,true)
      const crossing=(x-1440)/s.size+.5
      if(crossing<=0 || crossing>=1.14) continue
      const floor=p.y+s.size*.308
      const flow=arc(crossing/1.14)
      c.save()
      c.globalAlpha*=flow
      for(let j=0;j<5;j++) {
        const X=1460+j*35
        const drip=(crossing*1.55+j*.64)%1
        const Y=floor-s.size*(.32-.29*drip)
        oval(c,X-18*drip,Y,5*arc(drip),9*arc(drip),'#c2e1db',.4,.13)
      }
      ripple(c,1522,floor+5,188+flow*28)
      c.restore()
    }
    for(const y of s.heights) {
      const top=y-s.size*.425
      rect(c,1464,top,14,s.size*.734,6,'#73a0a4',.56)
    }
  }
}

const ivory='#eee7ce'
const timber='#be905e'

function mat(c,s) {
  const [base,edge,cloth,hem]={
    blocks:['#d6bd9a','#7a8b6d','#bcc6a4','#ecdfba'],
    balls:['#ddc4a0','#698478','#b2c7b2','#f1e5c4'],
    rockets:['#cfb38b','#658288','#abc6c7','#e6e3c4'],
    robots:['#d4ba96','#b57354','#e1bb91','#9e6140']
  }[s.id]
  sheet(c,base)
  const h=s.rows===1?604:773
  const y=444-h/2
  rect(c,65,y,1646,h,69,edge,1.2)
  rect(c,81,y+14,1614,h-28,57,cloth,.63)
  c.save()
  c.setLineDash([17,14])
  const seam=new Path2D()
  seam.roundRect(96,y+29,1584,h-58,46)
  line(c,seam,hem,4.3)
  c.restore()
  if(s.id==='rockets') {
    for(const p of s.slots) {
      oval(c,p.x,p.y+s.size*.421,s.size*.36,s.size*.061,'#7498a0',.46)
      oval(c,p.x,p.y+s.size*.405,s.size*.28,s.size*.043,'#e1dbc2',.19)
    }
  }
}

function road(c,s) {
  sheet(c,'#d3d9bd')
  const radius=s.size*.424
  const top=s.heights[0]-radius-57
  const end=s.heights.at(-1)+radius+48
  rect(c,1368,top,308,end-top,27,'#759899',1.25)
  rect(c,1383,top,276,end-top-12,24,'#9bb5ad',.82)
  for(const y of s.heights) {
    const floor=y+s.size*.308
    const h=s.size*.73
    rect(c,1435,floor-h,206,h+6,15,'#476361',.82)
    rect(c,-30,floor,1593,67,0,'#93918a',.91)
    for(let x=10;x<1350;x+=155) rect(c,x,floor+32,96,6,3,ivory,.17)
    rect(c,1402,floor-h-26,269,31,7,'#486f74',.61)
    rect(c,1640,floor-h,36,h+49,8,'#577f80',.58)
    for(const x of [0,1,2,3,4]) {
      const xx=1460+x*35
      line(c,`M${xx} ${floor-h+5}v${h*.4}`,'#86b4b7',9)
      oval(c,xx,floor-h*.49,4.7,9,'#b6dad7',.22)
    }
  }
  reeds(c,1740,871,166,-.2,true)
}

function shelves(c,s) {
  sheet(c,'#d5ded0')
  const base=s.id==='teddies'?.44:.385
  for(const y of s.heights) {
    c.save()
    c.translate(0,y+s.size*base)
    cut(c,'M100 16L164 0H1616L1672 16L1648 61H118Z','#a47951',1.22)
    rect(c,93,11,1584,46,7,timber,.79)
    rect(c,93,11,1584,11,4,'#dbb27b',.46)
    for(const x of [194,1509]) cut(c,`M${x} 58h81l-64 85h-17Z`,'#9c7858',.68)
    c.restore()
  }
  for(const p of s.slots) p.hintY=p.y+s.size*base+116
}

function back(c,s) {
  switch(s.id) {
    case 'blocks': case 'balls': case 'rockets': case 'robots':
      mat(c,s)
      return
    case 'cars':
      road(c,s)
      return
    case 'teddies': case 'drums':
      shelves(c,s)
      return
    case 'boats':
      water(c,'river')
      for(const p of s.still) {
        if(!s.loose.includes(p)) ripple(c,p.x,p.y+s.size*.296,s.size)
      }
      return
    case 'balloons':
      sheet(c,'#e3dcc8')
      for(const end of [0,1]) {
        c.save()
        if(end) { c.translate(1776,0); c.scale(-1,1) }
        if(s.rows===2) c.scale(.88,.59)
        line(c,'M-28 33Q275 153 606 -35','#977f5a',4)
        cut(c,'M22 55L103 72L36 157Z','#769382',.77)
        cut(c,'M139 77L219 77L163 162Z','#c39660',.81)
        cut(c,'M254 76L333 65L304 147Z','#87a4a5',.79)
        cut(c,'M362 61L441 38L422 125Z','#a57862',.85)
        c.restore()
      }
      return
    case 'kites':
      sheet(c,'#c0d4d1')
      cut(c,'M-27 -45L439 -25Q431 71 284 63Q243 133 106 99Q45 168 -27 121Z','#e7e9dc',.59)
      cut(c,'M1260 914Q1273 830 1436 854Q1476 760 1610 791Q1696 730 1810 804V911Z','#e0e3d9',.52)
      return
    case 'marbles':
      sheet(c,'#ced7bf')
      for(const y of s.heights) {
        c.save()
        c.translate(0,y+s.size*.4)
        cut(c,'M65 0H1810V80H87L65 66Z','#91724e',1.06)
        rect(c,65,-6,1745,65,8,timber,.82)
        rect(c,70,-4,1741,15,3,'#e2b882',.34)
        line(c,'M95 42H1776','#ab7b51',4)
        c.restore()
      }
      for(const p of s.slots) p.hintY=p.y+s.size*.4+136
      return
    case 'tops':
      sheet(c,'#dbbf9c')
      rect(c,0,0,1776,53,0,'#b58a5c',.79)
      rect(c,0,826,1776,62,0,'#ac7c52',.71)
      line(c,'M0 68H1776M0 812H1776','#e6cda4',6)
      return
    case 'pinwheels':
      meadow(c)
      for(const y of s.heights) {
        const base=y+s.size*.458
        cut(c,`M-18 ${base-25}Q776 ${base+12} 1820 ${base-37}V${base+62}H-18Z`,'#b0bd92',.54)
      }
      reeds(c,106,807,264,-.07)
      reeds(c,1682,826,252,.09,true)
      return
    default:
      workshop(c,s)
  }
}

// Small impact shadows belong to the landing, not to the final illustration.
function contact(c,x,y,width,strength) {
  if(strength<=0) return
  c.save()
  c.globalAlpha*=strength*.4
  oval(c,x,y,width,7,'#635641',0)
  c.restore()
}

function bounce(c,s,p,t,x) {
  const r=s.size
  const first=.514+.029*(p.i%3)
  const second=first+.271
  const phase=t<first?t/first:t<second?(t-first)/(second-first):(t-second)/(1-second)
  const peak=t<first?1:t<second?.36:.096
  const h=4*phase*(1-phase)*peak
  const lift=h*Math.min(r*.715,s.rows===1?239:106)
  const impact=arc((t-first+.042)/.093)+.49*arc((t-second+.038)/.081)
  contact(c,x,p.y+r*.43,r*(.346-.119*h),envelope(t)*(1-.52*h))
  hinge(c,x,p.y+r*.43,0,()=>{
    piece(c,s,x,p.y-lift,r,(x-p.x)/(r*.43))
  },1+.045*impact,1-.081*impact)
}

function shelfArrival(c,s,p,t) {
  const toy=s.id==='teddies'
  const r=s.size
  const x=travel(s,p,Math.min(1,t/.838),true)
  const set=ease(t,.47,.754)
  const rock=wave((t-.714)/.286,1)*arc((t-.714)/.286)
  const height=(s.rows===2?67:119)*(1-set)+17*arc((t-.754)/.173)
  const lean=-.14*(1-set)+.112*rock
  const contactY=p.y+r*(toy?.44:.385)
  contact(c,x,contactY,r*.27,envelope(t)*(.39+.61*set))
  hinge(c,x,contactY,lean,()=>{
    const swing=wave(t,2.35+p.i*.15)*envelope(t)
    piece(c,s,x,p.y-height,r,0,toy?{stroke:swing}:undefined)
  })
}

function move(c,s,p,t,i,frame) {
  const r=s.size
  const force=envelope(t)
  const a=arc(t)
  const u=ease(t,.023,.978)
  const x=travel(s,p,t,true)
  const y=p.y
  const phase=p.i*.97
  switch(s.id) {
    case 'blocks': {
      // Leading corner tips as the block catches the edge of the mat.
      const tip=arc((t-.32)/.432)
      const settle=arc((t-.752)/.248)
      const foot=y+r*.303
      contact(c,x,foot+9,r*.291,force*.76)
      hinge(c,x-.34*r,foot,-.124*tip+.034*settle,()=>piece(c,s,x,y,r))
      break
    }
    case 'cars': {
      c.save()
      c.beginPath()
      c.rect(0,0,1471,888)
      c.clip()
      const turn=(x-p.x)/(r*.12)
      piece(c,s,x,y,r,0,{turn,stroke:Math.sin(turn*1.38)*force})
      c.restore()
      break
    }
    case 'balls':
      bounce(c,s,p,t,x)
      break
    case 'teddies': case 'drums':
      shelfArrival(c,s,p,t)
      break
    case 'boats': {
      const swell=Math.sin(phase+19*t)*force
      const shoulder=wave(t,1.31)*force
      const drift=y-42*a+11*swell
      piece(c,s,x+9*shoulder,drift,r,p.angle+.071*swell+.031*shoulder)
      ripple(c,x+26*force,drift+r*.296,r*(1+.24*force))
      if(force>0) ripple(c,x+r*.622,drift+r*.257+5*swell,r*.467,.74*force)
      break
    }
    case 'balloons': {
      const breeze=Math.sin(phase+8*t)*force
      piece(c,s,p.x+66*breeze,mix(y,-r*.68,t**1.47),r,.163*breeze,
        {stroke:Math.sin(phase+12*t)*force})
      break
    }
    case 'kites': {
      const gust=Math.sin(phase+8.2*t)*force
      const dip=(.59+.41*Math.cos(phase+12*t))*a
      piece(c,s,x+32*gust,y+127*dip,r,p.angle+.282*gust,{stroke:Math.sin(phase+14*t)*a})
      break
    }
    case 'marbles':
      contact(c,x,y+.42*r,r*.18,.81*force)
      piece(c,s,x,y,r,(x-p.x)/(r*.42))
      break
    case 'tops': {
      const wobble=Math.sin(phase+17*t)*force
      const tip=p.y+r*.455
      contact(c,x,tip,r*.134,force)
      hinge(c,x,tip,.177*wobble,()=>{
        piece(c,s,x,y,r,p.angle,{turn:-6*Math.PI*(1-t)**1.51})
      })
      break
    }
    case 'rockets': {
      // Build thrust before take-off, then accelerate through the top.
      const launch=Math.max(0,(t-.155)/.845)**1.735
      const shake=Math.sin(phase+28*t)*force
      const tilt=.065*wave(t,1.32)*force
      const burn=ease(t,.013,.196)
      const press=arc(t/.204)
      contact(c,p.x,p.y+r*.417,r*(.26-.15*launch),.77*press)
      piece(c,s,p.x+4*shake+25*tilt,mix(y,-r*.69,launch)+6*press,r,tilt,{stroke:shake,reach:burn})
      break
    }
    case 'robots': {
      const gait=stride(s,p,t,.55)
      piece(c,s,gait.x,y-r*.048*gait.step,r,.066*gait.stroke,gait)
      break
    }
    case 'pinwheels': {
      const swing=Math.sin(phase+11*t)*force
      const rise=ease(t,.134,.811)
      piece(c,s,x,y-Math.min(174,r*.52)*rise+19*swing,r,.29*a+.091*swing,
        {turn:Math.PI*(4.7+p.i*.26)*u})
      break
    }
    default:
      service(c,s,p,t,i,frame)
  }
}
