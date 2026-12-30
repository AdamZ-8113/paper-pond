import { cut, line, oval, rect } from './paper.js'
import { hinge } from './objects-joints.js'
import { arc, ease } from './classic-motion.js'

const cream='#f3ead5'
const straw='#e4b473'
const green='#517e78'
const shade='#3a625f'
const light='#99b9aa'

// The serving trolley travels with Sam. The wheels turn by the distance
// covered, including on the return trip. Its front edge hides the apron.
function cart(c,s,dx) {
  const small=s.motion==='eat'
  const h=small?526:812
  oval(c,236,h+40,200,13,'#a8825b',.12)
  for(const x of [102,371]) {
    oval(c,x,h+14,30,30,'#5a5041',.82)
    oval(c,x,h+14,20,20,'#e2cca3',.56)
    hinge(c,x,h+14,dx/30,()=>{
      line(c,`M${x-14} ${h+14}h28M${x} ${h}v28`,'#b0916f',4.6)
    })
    oval(c,x,h+14,7,7,'#855335',.4)
  }
  if(!small) rect(c,38,460,400,h-470,22,'#c69868',.92)
  rect(c,29,441,417,48,14,'#a16c48',1)
  rect(c,29,441,417,26,12,straw,.72)
  rect(c,28,h-47,418,53,14,shade,1.03)
  rect(c,28,h-48,418,31,10,green,.7)
  if(small) line(c,'M62 492H412',light,4)
}

function lunchbox(c,close) {
  // A hinged lid rotates down through edge-on, then overlaps the near rim.
  const rotation=Math.cos(close*Math.PI)
  hinge(c,240,589,0,()=>{
    rect(c,62,502,358,100,26,green,1.15)
    rect(c,77,515,328,76,18,light,.59)
  },1,Math.max(.005,rotation))
  rect(c,64,585,354,185,30,shade,1.36)
  rect(c,78,601,326,107,23,'#314c49',.49)
  rect(c,64,654,354,126,29,'#739b92',.96)
  line(c,'M83 743Q84 761 108 761H379',green,6)
  if(rotation<0) {
    hinge(c,240,589,0,()=>{
      rect(c,61,589,360,82,20,green,1)
      rect(c,82,598,318,64,18,'#668e81',.56)
      rect(c,210,650,62,42,9,'#d4ad70',.85)
    },1,-rotation)
  }
}

// The bag is empty when the story begins. Its top folds down once the
// last carrot or muffin has passed behind the lip.
function bag(c,close) {
  cut(c,'M106 548H368L357 764H116Z','#935e3d',1.1)
  cut(c,'M106 548L150 618L124 767L83 713Z M368 548L323 618L349 767L389 713Z','#bd8851',.67)
  cut(c,'M89 608H382L359 782H114Z','#edc48a',1.12)
  cut(c,'M383 609L359 782H332L352 609Z','#dcad71',.48)
  const y=555+close*76
  cut(c,`M89 608H382L368 ${y}H106Z`,y>608?'#cb9556':'#956240',.47)
  rect(c,90,600+close*18,290,21,3,'#dba16b',.8)
  line(c,'M120 744H350M124 758H345','#b67548',6)
}

function basket(c,close) {
  // A hand-carried basket overlaps the apron and hides the food supply.
  // Its shoulder strap supports the basket when both hands are occupied.
  cut(c,'M122 319Q122 302 143 307L207 419H177Z','#8c6343',.72)
  rect(c,38,383,357,146,47,'#996642',1.2)
  oval(c,215,420,172,35,'#684633',.56)
  cut(c,'M36 419Q197 433 396 418L371 548Q232 572 57 547Z','#bb8151',.91)
  for(const y of [468,512]) {
    rect(c,57+(y-468)*.16,y,315-(y-468)*.3,18,7,'#d59c5d',.6)
    for(let i=0;i<5;i++) rect(c,87+i*58,y-6,24,31,5,'#e5ba7f',.51)
  }
  rect(c,29,418,374,27,10,'#dfaf74',.92)
  const h=14+close*33
  rect(c,42,376,350,h,13,'#6c9188',.9)
  line(c,`M60 ${365+h}H363`,'#bdd1ba',4.4)
}

function pie(c,filled,close) {
  oval(c,235,697,190,106,'#637e84',1.21)
  oval(c,235,679,194,105,'#b87542',.93)
  oval(c,235,669,190,104,'#e4ac5a',.56)
  oval(c,235,667,163,85,'#ad703c',.53)
  c.save()
  c.beginPath()
  c.ellipse(235,667,161,83,0,0,Math.PI*2)
  c.clip()
  if(filled>0) {
    // Baked fruit settles into broad peach-coloured swirls beneath pastry.
    const y=745-160*filled
    cut(c,`M55 ${y}Q167 ${y-23} 255 ${y}T421 ${y}V761H55Z`,'#d77d45',.56)
    c.save()
    c.clip(new Path2D(`M55 ${y}Q167 ${y-23} 255 ${y}T421 ${y}V761H55Z`))
    for(let i=0;i<3;i++) {
      const top=631+i*44
      cut(c,`M82 ${top}q67 -50 117 -7q40 29 82 0q71 -40 117 0q-52 -23 -117 20q-45 30 -91 0q-42 -36 -108 -13Z`,'#eea85b',.4)
    }
    c.restore()
  }
  if(close>0) for(const side of [-1,1]) hinge(c,235,667,side*.58,()=>{
    for(let j=-2;j<=2;j++) {
      const f=ease(close,Math.abs(j)*.045+(side>0?.12:0),.86+Math.abs(j)*.05)
      if(f>0) rect(c,side>0?54:417-363*f,656+42*j,363*f,23,5,'#f1bd78',.68)
    }
  })
  c.restore()
}

function soup(c,{filled,splash,close}) {
  rect(c,43,656,390,37,13,'#745141',.96)
  cut(c,'M77 630H397L374 733Q370 782 237 782Q103 782 97 733Z','#ae593e',1.2)
  cut(c,'M95 675L110 731Q117 758 166 761Q137 747 132 731L116 678Z','#c57452',.44)
  oval(c,236,629,161,62,'#79513c',.68)
  oval(c,236,629,145,50,'#543d31',.44)
  oval(c,236,642-12*filled,132+10*filled,32+12*filled,'#dd9a47',.48)
  hinge(c,156,646,-.19*splash-.38*arc(close),()=>{
    cut(c,'M139 651L75 524Q69 506 91 507L174 644Z','#916243',.72)
    oval(c,156,643,29,9,'#cb843a',.42)
  })
}

function pitcher(c,s,{filled,splash,close}) {
  const juice=s.motion==='squeeze'
  if(juice) {
    oval(c,112,651,73,98,'#749999',.93)
    oval(c,112,651,51,75,'#c69868',.41)
  }
  cut(c,'M95 539H415L378 579L352 780H156Z','#89ada8',1.13)
  cut(c,'M116 550H392L359 578L338 762H170Z','#d3dfcb',.54)
  oval(c,249,547,138,23,'#759998',.62)
  if(filled>0) {
    const h=filled*(juice?160:119)
    const y=(juice?761:708)-h, dx=h*.124
    const a=170-dx, b=338+dx
    cut(c,`M170 762L${a} ${y}H${b}L338 762Z`,juice?'#e99d37':'#e1c16d',.5)
    oval(c,254,y,84+dx,Math.min(h*.35,13)+splash*3,juice?'#f4b950':'#f5dc94',.58)
    if(!juice && close>0) {
      const stir=arc(close)
      line(c,`M170 640q83 ${32*stir} 167 -10 M186 692q61 ${25*stir} 130 -8`,'#f2d98c',8*stir+.1)
    }
  }
  line(c,'M146 588L161 712',cream,8)
  if(juice) {
    // The press sits above the jug. Juice passes through the central spout.
    cut(c,'M82 474H414L374 499H285L265 524H226L210 500H101Z',shade,.95)
    rect(c,78,467,339,17,7,green,.83)
  } else {
    rect(c,128,706,249,79,14,green,1.1)
    oval(c,254,742,25,25,cream,.59)
    hinge(c,254,742,arc(close)*1.33,()=>line(c,'M254 742V724','#ad6b47',5))
  }
}

export function station(c,s,state) {
  if(s.adding) return basket(c,state.close)
  cart(c,s,state.dx)
  switch(s.motion) {
    case 'eat': return
    case 'take': return bag(c,state.close)
    case 'pack': return lunchbox(c,state.close)
    case 'pie': return pie(c,state.filled,state.close)
    case 'soup': return soup(c,state)
    case 'blend': case 'squeeze': return pitcher(c,s,state)
    default: throw Error('Unhandled kitchen action '+s.motion)
  }
}

// Front ripples cover the ingredient right at the water line, and stop
// as soon as it has sunk. There is no idle clock behind the answer.
export function surface(c,s,state) {
  const {splash,close,filled}=state
  if(s.motion==='blend') {
    // A hinged cap waits against the side, then closes before the blade turns.
    const cap=ease(close,0,.66)
    hinge(c,98,550,1.64*(1-cap),()=>{
      rect(c,90,529,316,30,11,shade,.93)
      rect(c,215,508,73,24,9,green,.78)
    },.7+.3*cap,1)
    oval(c,98,550,12,12,green,.68)
  }
  if(s.motion==='squeeze') {
    if(splash>.0001) {
      const bottom=761-filled*160
      const fall=518+(bottom-518)*Math.max(...state.times.map(t=>ease(t,.605,.696)))
      c.save()
      c.translate(248,0)
      c.scale(splash,1)
      cut(c,`M-14 518H14Q9 557 15 ${fall}H-15Q-7 556 -14 518Z`,'#eda851',.49)
      oval(c,0,fall,33,9,'#f8cb62',.44)
      c.restore()
    }
    return
  }
  if(splash<.0001 || (s.motion!=='soup' && s.motion!=='blend')) return
  const y=s.motion==='soup' ? 647-14*filled : 705-119*filled
  for(const {x,ripple} of state.spots) {
    if(ripple<.0001) continue
    const r=28+49*ripple
    line(c,`M${x-r} ${y} q${r} ${33*ripple} ${2*r} 0`,'#f2cb78',3+4*ripple)
    for(const side of [-1,1]) oval(c,x+side*r*.86,y-44*ripple,6*ripple,15*ripple,'#eeb660',.56,side*.44)
  }
}
