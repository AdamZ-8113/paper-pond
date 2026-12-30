import { cut, line, oval, place, sheet } from './paper.js'
import { hinge } from './objects-joints.js'
import { arc, ease, travel } from './classic-motion.js'

// A foot pushes while it is planted, then lifts for its return. Phase
// depends on how far this animal has walked, so the feet slow with it.
export function stride(s,p,t,span) {
  const x = travel(s,p,t)
  const d = s.adding ? 1-t : t
  const moving = ease(d,0,.18)
  const length = Math.abs(travel(s,p,s.adding?0:1)-p.x)
  const cycle = Math.max(span*s.size,length/6.2)
  const phase = (x-p.x)/cycle * 2*Math.PI + 1.45*p.i
  const stroke = Math.sin(phase)*moving
  const lift = Math.cos(phase)*moving
  const push = Math.sin(phase*2)*moving*s.size*.015
  return {x:x+push,stroke,lift,step:Math.abs(lift)}
}

// Two low rings and a couple of falling paper drops follow a splash.
export function splash(c,x,y,size,t) {
  if(t<=0 || t>=1) return
  const spread=1-(1-t)**2
  const power=arc(t)**.6
  c.save()
  c.globalAlpha*=power
  for (const [scale,pigment] of [[.62,'#e5eee5'],[.42,'#79a8ac']]) {
    const contour = new Path2D()
    contour.ellipse(x,y,(.14+scale*spread)*size,(.03+scale*spread*.2)*size,0,0,Math.PI*2)
    line(c,contour,pigment,4.3*(1-.58*t))
  }
  const flight=Math.min(1,t*1.68)
  if(flight<1) {
    for(const side of [-1,1]) {
      const h=4*flight*(1-flight)
      const X=x+side*(.15+.32*flight)*size
      const Y=y-(side<0?.23:.15)*size*h
      oval(c,X,Y,6*h,13*h,'#e8f0e8',.39,side*.52)
    }
  }
  c.restore()
}

// The foreground is deliberately spare. Every stalk and paper hill is
// anchored to the edge of the frame, leaving the middle for the story.
export function reeds(c,x,y,size,angle=0,mirror=false) {
  place(c,x,y,size,c=>{
    cut(c,'M40 99Q39 32 82 5Q52 31 47 99Z','#a8a672',.9)
    cut(c,'M29 99Q34 30 9 9Q39 27 37 99Z','#959c70',.96)
    cut(c,'M52 99Q56 55 95 43Q65 62 59 99Z','#adb07e',.86)
  },angle,mirror)
}

export function water(c,kind='pond') {
  sheet(c,kind==='river'?'#aecac5':'#b8cfca')
  if(kind==='river') {
    cut(c,'M-14 4Q387 140 975 70Q1590 -5 1810 103V-20H-14Z','#99b9af',.51)
    cut(c,'M-14 -26Q439 117 972 48Q1495 -16 1810 83V-20H-14Z','#b0b78c',.87)
    cut(c,'M638 915Q1470 748 1820 844V915Z','#99b9af',.57)
    cut(c,'M791 915Q1440 786 1820 868V915Z','#adb886',.87)
  }
  reeds(c,76,751,289,-.12)
  reeds(c,1742,22,295,.54,true)
}

export function ripple(c,x,y,r,strength=1) {
  c.save()
  c.globalAlpha*=strength
  place(c,x,y,r,c=>{
    cut(c,'M-1 46Q28 56 59 51Q31 58 -1 46Z','#e3ede3',.41)
    cut(c,'M34 57Q75 56 101 45Q81 56 34 57Z','#8bafaf',.44)
    cut(c,'M76 49Q90 46 93 42Q93 46 76 49Z','#e1ece2',.31)
  })
  c.restore()
}

export function ice(c) {
  sheet(c,'#b9d0d1')
  cut(c,'M-30 160L246 86L490 102L733 57L1170 92L1692 73L1820 129V798L1562 854L1120 829L734 879L319 821L-30 851Z','#86abb2',1)
  cut(c,'M-30 160L246 86L490 102L733 57L1170 92L1692 73L1820 129V770L1562 817L1120 784L734 827L319 782L-30 807Z','#e4e9dc',.98)
  cut(c,'M46 774L359 711L119 779Z','#c7d6d2',.32)
  cut(c,'M1701 172L1418 130L1654 140Z','#cfdbd6',.36)
}

export function meadow(c) {
  sheet(c,'#d4ddcc')
  cut(c,'M-50 708Q647 573 1630 715L1800 761V900H-50Z','#b4bf9a',.86)
  cut(c,'M-50 785Q792 824 1800 665V900H-50Z','#9fae87',1.04)
}

function flower(c,x,y,size,a) {
  place(c,x,y,size,c=>{
    cut(c,'M47 116Q58 51 48 18Q62 36 54 116Z','#617d5b',.74)
    cut(c,'M53 82Q52 53 20 61Q28 82 53 82Z','#80945d',.67)
    cut(c,'M54 68Q58 47 88 49Q75 67 54 68Z','#708754',.64)
    for(let i=0;i<6;i++) {
      hinge(c,50,27,Math.PI*i/3,()=>oval(c,50,15,7,11,'#f3e5bf',.56))
    }
    oval(c,50,27,8,8,'#cd9347',.62)
  },a)
}

export function flowers(c,s) {
  meadow(c)
  const high=s.rows<2
  flower(c,81,high?727:829,high?352:217,.14)
  flower(c,high?250:192,high?818:854,high?233:157,-.12)
  flower(c,1685,high?767:820,high?342:220,-.15)
}

export function bough(c,top) {
  c.save()
  c.translate(0,top)
  cut(c,'M-15 -8Q474 4 933 -6Q1277 -16 1746 4Q1753 14 1734 38Q1075 36 802 58Q394 75 -15 97Z','#846345',1.18)
  cut(c,'M-9 -8Q482 9 938 -6Q1346 -15 1734 4Q1383 2 939 12Q385 35 -9 20Z','#ac8556',.45)
  line(c,'M321 39L469 39M222 60L368 56M761 33L996 24M1331 14L1512 14','#67492f',3.2)
  cut(c,'M1561 23Q1695 -44 1762 -147Q1728 -35 1600 34Z','#886344',.86)
  cut(c,'M1722 -91Q1632 -80 1630 -172Q1717 -156 1722 -91Z','#8fa075',.94)
  cut(c,'M1711 -60Q1773 -132 1801 -78Q1776 -46 1711 -60Z','#92a378',.84)
  c.restore()
}
