import { cut, line, oval, rect } from './paper.js'
import { hinge } from './objects-joints.js'

const red = '#bd5c42'
const amber = '#e8b058'
const blue = '#4d7988'
const deep = '#335966'
const sky = '#b6cdca'
const cream = '#f4e3c5'
const ink = '#3a3e3b'
const brown = '#805137'

export const toys = {
  block,car,ball,parcel,teddy,boat,balloon,kite,train,marble,top,rocket,robot,puzzle,
  drum,pinwheel,gear,brick,bubble
}

function marble(c) {
  oval(c,50,50,42,42,deep,1.25)
  oval(c,48,47,37,37,'#67978f',.55)
  cut(c,'M16 64C19 17 69 63 72 16C81 63 29 49 16 64Z','#d7d19e',.48)
  cut(c,'M18 68C39 44 60 77 83 33C90 68 47 87 18 68Z','#38737a',.44)
  cut(c,'M23 70Q65 65 71 45Q69 77 23 70Z','#8fbeb8',.35)
  oval(c,30,25,10,4,'#dae8d7',.16,-.66)
  oval(c,20,36,2.4,2.5,'#dae8d7',.16)
}

function top(c,{turn=0}={}) {
  rect(c,47,74,7,21,3,brown,.7)
  cut(c,'M8 44Q8 25 50 22Q92 24 92 44L56 83Q50 87 44 83Z',red,1.2)
  cut(c,'M8 44Q50 62 92 44L83 54Q50 72 17 54Z',amber,.48)
  cut(c,'M24 62Q50 75 76 62L66 73Q50 80 34 73Z',deep,.48)
  oval(c,50,40,41,12,amber,.7)
  oval(c,50,36,32,10,blue,.59)
  for (let i=0;i<5;i++) {
    const a=turn+i*Math.PI*.4
    oval(c,50+Math.sin(a)*26,36+Math.cos(a)*7,3,1.3,'#b7d1cb',.23)
  }
  oval(c,50,31,17,6,cream,.48)
  rect(c,45,12,10,20,2,'#af7742',.43)
  oval(c,50,10,8,5.5,'#c49361',.56)
}

function rocket(c,{stroke=0,reach=0}={}) {
  if (reach>.05) {
    hinge(c,50,83,0,()=>{
      cut(c,'M41 83L48 100L54 96L58 83Z','#d87e42',.7)
      cut(c,'M44 84L50 93L55 84Z','#f3c867',.43)
    },1,reach*(1.3+.22*stroke))
  }
  cut(c,'M34 50Q17 60 18 91L38 74L64 74L82 91Q83 60 66 50Z',red,1)
  cut(c,'M38 83Q16 40 50 4Q84 40 62 83Z','#e7e2cc',1.35)
  cut(c,'M50 4Q84 40 62 83H54Q68 34 50 4Z','#9eb7b6',.48)
  cut(c,'M34 26Q39 14 50 4Q60 14 66 26Z',red,.63)
  cut(c,'M34 73H66L62 84H38Z',blue,.6)
  oval(c,50,44,12,12,deep,.64)
  oval(c,50,44,8.5,8.5,'#82b5ba',.46)
  line(c,'M44 44Q45 39 50 38',cream,1.6)
}

function robot(c,{stroke=0,reach=0,lift=0,tool=false}={}) {
  for (const s of [1,-1]) {
    const x=50+12*s
    hinge(c,x,71,.46*stroke*s,()=>{
      rect(c,x-5,68,10,20,1,'#6a675d',.7)
      line(c,`M${x-5} 78h10m-10 4h10`,sky,1.3)
      rect(c,x-10,85,20,9,3,deep,.71)
    },1,1-.46*Math.max(0,lift*s))
    if(tool && s>0) continue
    hinge(c,50+s*21,50,-s*(.18+.46*stroke*s+1.13*reach),()=>{
      rect(c,45+s*27,48,10,19,3,'#8e8d78',.68)
      oval(c,50+s*27,49,6,6,deep,.6)
      oval(c,50+s*27,67,7,7,'#ca7d4c',.66)
    })
  }
  rect(c,28,41,44,33,5,blue,1.05)
  rect(c,36,50,28,14,2,cream,.5)
  for (const i of [0,1,2]) rect(c,41+i*7,53,4,8,1,[red,amber,deep][i],.32)
  hinge(c,50,42,-.077*stroke+.103*reach,()=>{
    rect(c,47,7,6,11,1,deep,.49)
    oval(c,50,8,5,5,red,.5)
    rect(c,21,23,58,13,3,'#b35c40',.55)
    rect(c,27,15,46,28,6,'#84aaa7',1.04)
    rect(c,32,21,36,13,4,deep,.45)
    for (const x of [41,59]) oval(c,x,27,3,3,cream,.24)
    line(c,'M45 38H55',deep,1.5)
  })
}

function puzzle(c) {
  const d='M9 31L36 31C46 31 28 8 48 8C68 8 51 31 60 31H74V50C74 58 95 41 95 60C95 78 74 62 74 71V90H50C42 90 60 69 41 69C23 69 40 90 32 90H9V68C9 60 30 78 30 59C30 40 9 58 9 50Z'
  c.save()
  c.translate(1,3)
  cut(c,d,deep,1)
  c.restore()
  cut(c,d,'#5a9490',.56)
  line(c,'M14 44V36H33M53 85H69V74','#91b8aa',2.2)
}

function drum(c) {
  cut(c,'M10 28H90V72Q89 88 50 88Q11 88 10 72Z',red,1.18)
  cut(c,'M74 34H90V72Q89 80 74 85Z','#9b4830',.32)
  line(c,'M11 67L18 34L33 77L49 38L65 77L80 34L89 67','#ead2aa',2.1)
  cut(c,'M10 62C10 83 90 83 90 62V72C90 94 10 94 10 72Z',blue,.58)
  cut(c,'M10 25H90V34C90 56 10 56 10 34Z',blue,.58)
  oval(c,50,26,40,14,deep,.81)
  oval(c,50,26,35,10,cream,.45)
  for (const x of [33,65]) oval(c,x,81,1.8,1.8,amber,.2)
}

function pinwheel(c,{turn=0}={}) {
  rect(c,48,36,5,61,2,'#a37549',.67)
  hinge(c,50,40,turn,()=>{
    const blades=[[red,'#963f2b'],[amber,'#b0783c'],[blue,deep],['#8ba484','#587b6d']]
    blades.forEach(([front,back],i)=>hinge(c,50,40,i*Math.PI/2,()=>{
      cut(c,'M50 40L16 20Q24 2 37 6L50 40Z',back,.56)
      cut(c,'M50 40Q21 36 32 10Q35 4 44 4L70 6Q51 17 50 40Z',front,.84)
    }))
    oval(c,50,40,6,6,cream,.77)
    oval(c,50,40,2.5,2.5,brown,.26)
  })
}

function gear(c) {
  const cog=new Path2D()
  for (let i=0;i<10;i++) {
    for (const [r,t] of [[34,-.49],[34,-.27],[44,-.18],[44,.18],[34,.27]]) {
      const a=(i+t)*Math.PI/5
      cog.lineTo(50+r*Math.sin(a),50+r*Math.cos(a))
    }
  }
  cog.closePath()
  cog.moveTo(63,50)
  cog.arc(50,50,13,0,Math.PI*2)
  cut(c,cog,blue,1.26)
  const rim=new Path2D()
  rim.arc(50,50,22,0,Math.PI*2)
  rim.moveTo(63,50)
  rim.arc(50,50,13,0,-Math.PI*2,true)
  cut(c,rim,'#7fa5a6',.65)
  for(let i=0;i<5;i++) {
    const a=i*Math.PI*.4
    oval(c,50+Math.sin(a)*28,50+Math.cos(a)*28,3,3,deep,.3)
  }
}

function brick(c) {
  cut(c,'M4 37L27 22L96 29L96 65L73 80L4 73Z',red,1.17)
  cut(c,'M73 44L96 29V65L73 80Z','#91442f',.35)
  cut(c,'M4 37L27 22L96 29L73 44Z','#d9865a',.35)
  for(const i of [0,1,2]) oval(c,30+i*19,31+i*2,7.5,3,'#91442f',.19,.09)
  line(c,'M9 45V41L18 42','#da855b',1.43)
}

function bubble(c) {
  c.save()
  c.globalAlpha*=.78
  oval(c,50,50,42,42,'#619ba0',1.04)
  oval(c,49,49,37,37,'#c6e4d9',.26)
  c.restore()
  cut(c,'M15 40Q19 15 50 12Q21 22 24 44Z','#f4f1da',.42)
  cut(c,'M88 54Q83 84 50 89Q78 81 79 57Z','#ead1aa',.41)
  line(c,'M39 85Q12 75 13 49M53 13Q79 13 87 42','#608f96',1.75)
  oval(c,30,42,3.5,4,'#f4f4e8',.22)
}

function block(c) {
  cut(c,'M8 25L38 8L92 21L92 77L60 93L8 80Z',blue,1.2)
  cut(c,'M8 25L38 8L92 21L60 39Z','#86adb3',.27)
  cut(c,'M60 39L92 21L92 77L60 93Z',deep,.27)
  line(c,'M14 33L54 43V85L14 75Z','#cddecf',2)
  cut(c,'M34 42L39 54L50 58L42 64L44 76L34 68L24 71L26 60L18 50L29 51Z','#e8bc75',.49)
}

function wheel(c,x,y,r,turn) {
  oval(c,x,y,r,r,ink,.97)
  oval(c,x,y,r*.61,r*.61,cream,.39)
  oval(c,x,y,r*.37,r*.37,'#a58366',.26)
  for(let i=0;i<3;i++) {
    const a=turn+i*Math.PI*2/3
    oval(c,x+r*.45*Math.cos(a),y+r*.45*Math.sin(a),r*.148,r*.148,'#866747',.12)
  }
}

function car(c,{turn=0,stroke=0}={}) {
  c.save()
  c.translate(0,1.4*stroke)
  cut(c,'M6 56Q6 46 14 44L22 42Q30 19 46 19Q62 19 73 43L85 45Q95 47 95 63L94 69L6 69Z',red,1.2)
  cut(c,'M26 43Q31 28 44 26L44 43Z',sky,.47)
  cut(c,'M50 26Q59 26 67 43L50 43Z',sky,.47)
  line(c,'M51 51L58 51M16 48L11 48','#efc595',2)
  cut(c,'M6 59H94V69H6Z','#97422f',.3)
  rect(c,3,64,94,7,3,'#c5b6a2',.57)
  oval(c,92,54,4,5,'#ebc270',.41,-.3)
  c.restore()
  wheel(c,24,69,12,turn)
  wheel(c,77,69,12,turn)
}

function ball(c) {
  oval(c,50,50,43,43,cream,1.28)
  cut(c,'M36 35Q59 4 84 24Q63 -2 29 12Q24 15 36 35Z','#d47e51',.35)
  cut(c,'M36 35Q17 67 40 92Q48 94 65 90Q28 77 36 35Z',blue,.35)
  cut(c,'M36 35Q12 32 9 62Q3 36 24 16Q25 27 36 35Z',amber,.39)
  cut(c,'M36 35Q65 28 93 53Q92 71 79 82Q79 47 36 35Z',red,.38)
  oval(c,36,35,9,8,'#dbb375',.55,-.3)
  oval(c,36,35,7,6,cream,.35,-.3)
}

function parcel(c) {
  cut(c,'M8 30L33 14L92 23L92 72L65 87L8 78Z','#c8965b',1.19)
  cut(c,'M65 39L92 23L92 72L65 87Z','#9c693f',.24)
  cut(c,'M8 30L33 14L92 23L65 39Z','#dcb37c',.24)
  cut(c,'M29 33L55 17L65 19L39 35V83L29 81Z',red,.51)
  cut(c,'M19 23L77 32V80L85 76V27L27 18Z','#a45036',.36)
  line(c,'M48 26Q24 21 33 14Q45 8 48 26Q50 5 62 9Q71 15 48 26Z','#8d382c',2.6)
  line(c,'M20 69L14 68V59','#926641',1.4)
  rect(c,46,50,12,15,1,cream,.33)
  line(c,'M49 55L55 55M49 59L53 59',brown,1.1)
}

function teddy(c,{stroke=0}={}) {
  const honey = '#cb8e51'
  const ochre = '#ab6d3a'
  const paw = '#e6b775'
  oval(c,50,63,24,27,ochre,1.2)
  oval(c,50,66,16,20,paw,.46)
  for (const s of [1,-1]) {
    const x=50+s*23
      hinge(c,x,54,.44*s*stroke,()=>oval(c,x+s*5,61,8.6,16.5,honey,.78,s*-.54))
    oval(c,x-1.5*s,80,13,14.5,honey,.83,-.42*s)
    oval(c,x-1.5*s,80,8,10,paw,.42,-.42*s)
    oval(c,x-s*4,19,11,11,ochre,.8)
    oval(c,x-s*4,19,6.5,6.5,paw,.43)
  }
  cut(c,'M31 47Q50 54 69 47L65 56L59 57L67 72L57 74L51 57Q31 59 31 47Z','#517d78',.74)
  c.save()
  c.translate(0,2.65*stroke)
  oval(c,50,32,25,21,honey,1.2)
  oval(c,50,39,13,10,'#f2cd91',.58)
  cut(c,'M44 35Q50 32 56 35Q55 40 50 40Q45 40 44 35Z','#573728',.34)
  line(c,'M50 39V42Q47 45 44 42M50 42Q53 45 56 42','#573728',1.15)
  for (const x of [38,62]) oval(c,x,28,2.3,2.5,'#402f28',.3)
  c.restore()
}

function boat(c) {
  cut(c,'M3 53L32 47L70 47L97 53L77 79H22Z',deep,1.08)
  cut(c,'M19 64L50 18L80 64Z',cream,1.1)
  cut(c,'M50 18L80 64H50Z','#c1d3d0',.4)
  cut(c,'M3 53L77 79H22Z','#608ca1',.7)
  cut(c,'M97 53L22 79H77Z',blue,.7)
  line(c,'M9 57L39 68M89 58L45 74','#97b8bd',1.2)
}

function balloon(c,{stroke=0}={}) {
  hinge(c,50,69,.45*stroke,()=>line(c,'M50 66C62 83 38 80 50 97','#805e3f',1.4))
  cut(c,'M50 61L56 73Q50 75 44 73Z','#98412e',.48)
  cut(c,'M50 68C29 68 9 22 33 8Q50 -2 67 8C91 22 71 68 50 68Z',red,1.2)
  cut(c,'M64 8C90 20 71 64 52 68C66 57 78 26 64 8Z','#a64a35',.34)
  cut(c,'M32 34Q30 15 49 13Q38 19 37 34Z','#e89572',.27)
}

function kite(c,{stroke=0}={}) {
  hinge(c,39,65,.33*stroke,()=>{
    line(c,'M39 65Q35 81 56 80Q79 78 76 98',brown,1.75)
    cut(c,'M45 78L34 84L42 90L46 79L53 70L45 68Z',red,.62)
    cut(c,'M69 82L58 91L65 94L69 82L79 76L74 70Z',amber,.67)
  })
  cut(c,'M61 4L83 36L39 69L21 19Z',blue,1.2)
  cut(c,'M21 19L61 4L52 28Z',amber,.4)
  cut(c,'M52 28L39 69L83 36Z',red,.4)
  cut(c,'M52 28L61 4L83 36Z',cream,.4)
  line(c,'M39 69L61 4M21 19L83 36','#d7b78b',1.45)
}

function train(c,{turn=0}={}) {
  rect(c,7,41,57,28,8,blue,1.02)
  rect(c,19,20,13,24,2,deep,.7)
  rect(c,16,16,19,7,2,'#325462',.49)
  rect(c,58,24,32,43,3,red,1.19)
  rect(c,53,19,42,7,3,'#874630',.54)
  rect(c,66,31,16,18,3,cream,.48)
  rect(c,68,33,12,14,2,sky,.27)
  rect(c,10,41,6,27,2,'#e0a044',.39)
  rect(c,40,41,6,27,2,'#e0a044',.39)
  rect(c,4,63,91,9,2,brown,.68)
  cut(c,'M13 66L16 83H0Z',red,.56)
  wheel(c,26,74,10,turn)
  wheel(c,50,74,10,turn)
  wheel(c,74,71,13,turn)
}
