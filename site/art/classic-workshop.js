import { cut, line, oval, rect, sheet } from './paper.js'
import { actor, amount, arc, ease, mix, piece, wave } from './classic-motion.js'
import { hinge } from './objects-joints.js'

const blue='#65888d'
const gold='#d4a451'
const grey='#969a8c'
const dark='#425650'
const cream='#efe2c7'
const steel='#526c6d'

export function workshop(c,s) {
  switch(s.id) {
    case 'trains':
      sheet(c,'#d6dfd1')
      cut(c,'M-21 448Q126 326 422 339Q789 356 1810 319V913H-21Z','#c1c7a3',.6)
      for(let x=5;x<471;x+=76) rect(c,x,639,56,48,4,'#916c49',.62)
      rect(c,0,635,562,14,1,dark,.81)
      rect(c,0,590,562,13,1,dark,.81)
      rect(c,456,98,1270,704,29,'#8e6a4b',1.3)
      rect(c,456,98,1270,666,29,'#cfa977',.95)
      rect(c,477,105,13,655,6,cream,.48)
      for(const y of [313,532]) line(c,`M499 ${y}h1221`,'#bc966b',3.2)
      break
    case 'puzzles':
      sheet(c,'#ddc5a0')
      line(c,'M4 72H1772M4 805H1772','#c6a77a',3.6)
      rect(c,55,266,371,326,14,'#5a7a77',1.09)
      rect(c,71,282,339,293,9,'#79998f',.64)
      rect(c,88,299,304,259,4,'#466461',.4)
      rect(c,55,590,371,69,7,'#466963',.77)
      break
    case 'robot-workshop':
      sheet(c,'#d6d9c6')
      rect(c,465,79,1256,733,32,steel,1.29)
      rect(c,474,87,1238,714,26,'#90aaa3',.68)
      rect(c,488,101,1210,686,20,'#ddd9bd',.46)
      // Machine housing and a recessed spindle.
      rect(c,49,225,371,351,29,'#7c6e55',1.26)
      rect(c,58,205,357,340,29,'#b78553',.86)
      oval(c,285,364,108,108,'#90613c',.96)
      oval(c,285,358,91,91,'#5b5949',.49)
      oval(c,285,358,23,23,'#cdb187',.64)
      for(const x of [96,131]) oval(c,x,259,12,12,x===96?steel:cream,.54)
      for(const y of [318,343,368]) rect(c,84,y,63,10,4,'#7e5c3c',.49)
      break
    case 'toy-crane':
      sheet(c,'#ccd6c5')
      rect(c,466,97,1249,694,21,'#9ba79e',1.17)
      rect(c,475,107,1230,672,19,'#e3d4ae',.59)
      rect(c,492,125,1196,636,16,'#cab78e',.41)
      for(const x of [0,1,2,3,4,5,6]) {
        const y=x*94+92
        rect(c,33,y,61,92,2,'#b49256',.58)
        line(c,`M40 ${y}l48 90M88 ${y}l-48 90`,'#edc675',7)
      }
      rect(c,31,21,1683,45,7,'#ac7840',1.06)
      rect(c,33,19,1683,28,5,gold,.76)
      rect(c,21,761,408,49,8,grey,.89)
      for(let i=0;i<6;i++) {
        const b=wall(i)
        rect(c,b.x-50,b.y-25,102,48,3,i%2===0?'#9b604e':'#a87058',.78)
      }
      break
    case 'bubble-maker':
      sheet(c,'#d3e0d5')
      cut(c,'M452 737Q466 686 579 695H1649Q1742 698 1750 760L1740 838H458Z','#97b4a2',1.03)
      cut(c,'M456 716Q466 677 566 684H1640Q1756 686 1750 738L1740 811H449Z','#abc7b4',.67)
      line(c,'M484 787H1709','#dfdebb',6)
      rect(c,59,735,321,47,11,dark,.91)
      rect(c,69,504,305,242,27,blue,1.23)
      rect(c,84,524,267,203,18,'#85a6a2',.64)
      oval(c,217,631,79,79,dark,.81)
      oval(c,217,631,66,66,'#456765',.68)
      break
  }
}

function wall(i) {
  return {x:155+i%3*104,y:736-Math.floor(i/3)*51}
}

// One crane, with a yoke and a sling per load. The trolley, hooks and
// bricks all read this same motion, including when two rows are lifted.
function sling(s,p,t,i) {
  const dest=wall(i+6)
  const stagger=.064*i/Math.max(1,s.change-1)
  const grip=ease(t,.016,.204+stagger)
  const lift=ease(t,.242+stagger,.451+stagger)
  const shift=ease(t,.352+stagger,.685+stagger)
  const lower=ease(t,.623+stagger,.807+stagger)
  const release=ease(t,.816+stagger,.98)
  const swing=arc(shift)*wave(t,2.45+i*.06)
  const pulley=mix(mix(301,p.x,grip),dest.x,shift)
  const x=mix(p.x,dest.x,shift)+22*swing
  const h=mix(p.y,153+Math.floor(i/3)*84,lift)
  const y=mix(h,dest.y,lower)
  const size=mix(s.size,111,lift)
  const hook=mix(102,y-size*.22,grip*(1-release))
  const seated=ease(t,.798+stagger,.906+stagger)
  return {x,y,size,hook,hookX:pulley+22*swing,pulley,swing,seated}
}

// The hand moves down to the tray and turns back to seat the gear on
// the spindle. The drawing of the arm and the payload use this same point.
function tool(t) {
  const reach=ease(t,.01,.342)
  const swing=ease(t,.407,.771)
  const home=ease(t,.801,1)
  const x=mix(mix(mix(306,454,reach),285,swing),306,home)
  const y=mix(mix(mix(592,502,reach),358,swing)-55*arc(swing),592,home)
  return {x,y,reach:reach*(1-home),swing}
}

function locomotive(t) {
  const roll=ease(t,.012,.342)
  return {x:166+129*roll,turn:-3.66*roll}
}

export function machine(c,s,{action:t}) {
  switch(s.id) {
    case 'trains': {
      const {x,turn}=locomotive(t)
      rect(c,x-307,574,177,26,6,'#86613c',.8)
      for(const xWheel of [x-284,x-182]) {
        oval(c,xWheel,611,23,23,dark,.71)
        oval(c,xWheel,611,16,16,cream,.42)
        oval(c,xWheel+8*Math.cos(turn),611+8*Math.sin(turn),5,5,steel,.36)
      }
      actor(c,'train',x,522,326,{turn},0,true)
      break
    }
    case 'robot-workshop': {
      const placed=amount(s,t,.78,.95)
      const hand=tool(t)
      if(placed>0) {
        c.save()
        c.globalAlpha=placed
        oval(c,285,358,85,85,'#c7a673',.8)
        oval(c,285,358,65,65,'#806344',.73)
        oval(c,285,358,16,16,cream,.64)
        c.restore()
      }
      actor(c,'robot',177,622,336,{reach:hand.reach,tool:true},-.08*arc(t))
      const wristX=hand.x-36
      const wristY=hand.y+44
      const elbowX=303+34*hand.reach
      const elbowY=607-81*hand.reach
      const arm=`M250 612L${elbowX} ${elbowY}L${wristX} ${wristY}`
      line(c,arm,steel,34)
      line(c,arm,'#9db0a0',19)
      oval(c,elbowX,elbowY,20,20,steel,.72)
      oval(c,elbowX,elbowY,9,9,cream,.43)
      oval(c,wristX,wristY,23,23,'#c57e4a',.74)
      break
    }
    case 'toy-crane': {
      const loads=s.active.map((p,i)=>sling(s,p,t,i))
      const minX=Math.min(...loads.map(d=>d.pulley))
      const maxX=Math.max(...loads.map(d=>d.pulley))
      rect(c,minX-31,47,maxX-minX+62,34,6,steel,.68)
      for(const b of loads) {
        if(b.seated>0) {
          c.save()
          c.globalAlpha=b.seated
          rect(c,b.x-50,b.y-25,102,48,3,'#a76b50',.78)
          c.restore()
        }
        line(c,`M${b.pulley} 81L${b.hookX} ${b.hook}`,dark,4)
        rect(c,b.hookX-24,b.hook-11,48,22,4,gold,.71)
      }
      break
    }
    case 'bubble-maker':
      hinge(c,217,631,Math.PI*3*ease(t),()=>{
        for(const a of [0,1,2]) hinge(c,217,631,a*2*Math.PI/3,()=>{
          cut(c,'M216 639Q177 606 205 581Q228 567 235 591Q241 603 216 639Z','#91ad9c',.66)
        })
        oval(c,217,631,14,14,gold,.53)
      })
      hinge(c,217,528,-.06*arc(t),()=>{
        cut(c,'M143 518L175 442L358 359L402 443L273 528Z',blue,.94)
        cut(c,'M184 455L359 376L368 393L176 479Z','#9bb9b3',.41)
        oval(c,377,393,32,76,steel,.91,-.52)
        oval(c,377,393,21,61,'#273f40',.47,-.52)
      })
      break
  }
}

export function finish(c,s,t) {
  if(s.id!=='puzzles') return
  rect(c,55,531,371,95,8,'#71998e',.68)
  rect(c,75,556,330,8,3,cream,.3)
  // The lid unfolds from behind the box, pivots over the rim and closes.
  const fold=mix(-.49,1,ease(t,.82,.994))
  if(Math.abs(fold)>.003) hinge(c,239,259,0,()=>{
    rect(c,47,259,385,337,16,blue,1.02)
    rect(c,59,272,359,311,11,'#94b0a3',.76)
    if(fold>0) line(c,'M98 457L239 351L380 457M132 432V512H346V432',cream,11)
  },1,fold)
}

export function service(c,s,p,u,i,{action:t}) {
  const {x,y}=p
  const size=s.size
  switch(s.id) {
    case 'trains': {
      const train=locomotive(t)
      const collect=ease(u,0,.234)
      const release=ease(u,.234,.918)
      const X=mix(mix(-102,train.x-221,collect),x,release)
      const Y=mix(513,y,release)-Math.min(263,y*.48+69)*arc(release)-13*arc((u-.869)/.131)
      piece(c,s,X,Y,mix(157,size,release),-.206*arc(release)+.049*arc((u-.855)/.145))
      break
    }
    case 'puzzles': {
      const f=ease(u,.019,.722)
      const down=ease(u,.651,.955)
      c.save()
      if(down>0) {
        c.beginPath()
        c.rect(0,0,1776,531)
        c.clip()
      }
      piece(c,s,mix(x,245,f),mix(y,408,f)-63*arc(f)+224*down,mix(size,147,f),.423*arc(f)+.31*down)
      c.restore()
      break
    }
    case 'robot-workshop': {
      const hand=tool(t)
      const pick=ease(u,.015,.44)
      const fit=ease(u,.567,.806)
      const seat=ease(u,.793,.975)
      const X=mix(mix(x,hand.x,pick),285,fit)
      const Y=mix(mix(y,hand.y,pick)+64*arc(pick),358,fit)
      c.save()
      if(seat>0) {
        c.beginPath()
        c.rect(0,268+180*seat,1776,888)
        c.clip()
      }
      piece(c,s,X,Y,mix(size,173,pick),-Math.PI*(.56*pick+.37*fit))
      c.restore()
      break
    }
    case 'toy-crane': {
      const b=sling(s,p,t,i)
      c.save()
      c.globalAlpha=1-b.seated
      if(b.seated<1) piece(c,s,b.x,b.y,b.size,b.swing*.077)
      c.restore()
      break
    }
    case 'bubble-maker': {
      const expand=ease(u,0,.261)
      const fly=ease(u,.196,.968)
      const X=mix(371+61*expand,x,fly)
      const Y=mix(406-46*expand,y,fly)-121*arc(fly)+wave(u,1.36+.07*i)*arc(u)*23
      const wobble=wave(u,2.6)*arc(u)
      hinge(c,X,Y,0,()=>{
        piece(c,s,X,Y,mix(133,size,fly)*expand,p.angle+.126*arc(fly))
      },1+.047*wobble,1-.047*wobble)
      break
    }
  }
}
