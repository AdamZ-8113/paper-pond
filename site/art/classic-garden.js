import { cut, line, oval, sheet } from './paper.js'
import { arc, clamp, ease, envelope, mix, piece, travel, wave } from './classic-motion.js'
import { bough, flowers, ice, meadow, reeds, splash, stride, water } from './classic-outdoors.js'
import { hinge } from './objects-joints.js'
import { habitat, guide, carry } from './classic-forage.js'

export const garden={back,actor:guide,move}

function back(c,s) {
  const r=s.size
  switch(s.id) {
    case 'turtles':
      water(c)
      for(const y of s.heights) {
        c.save()
        c.translate(0,y+r*.315)
        cut(c,'M63 34Q84 -6 122 0L1660 -4Q1753 2 1661 109L120 117Q62 112 63 34Z','#916b4b',1.25)
        cut(c,'M74 18L120 0L1659 -4L1685 19Q824 34 74 18Z','#ad8752',.52)
        line(c,'M152 51L540 47M201 92L303 89M380 79L648 78M919 85L1441 74M1192 39H1579','#73543c',4.5)
        oval(c,1664,53,43,57,'#d4ad74',.8,.12)
        oval(c,1664,53,33,46,'#9e7449',.37,.12)
        oval(c,1664,53,27,39,'#d7b079',.31,.12)
        oval(c,1664,53,12,20,'#ae7b4d',.32,.12)
        c.restore()
      }
      for(const p of s.slots) p.hintY=p.y+r*.315+75
      return
    case 'frogs':
      water(c)
      for(const p of s.slots) {
        c.save()
        c.translate(p.x,p.y+r*.347)
        c.scale(r/100,r/100)
        cut(c,'M-50 0A50 14 0 1 1 5 14L-3 3L-16 13A50 14 0 0 1 -50 0Z','#628460',.89)
        cut(c,'M-48 -2A48 12 0 1 1 9 10L-3 3L-21 9A48 12 0 0 1 -48 -2Z','#8fa96f',.46)
        c.restore()
      }
      return
    case 'birds':
      sheet(c,'#cedbd4')
      cut(c,'M-33 -19H76Q49 104 74 179Q124 316 88 557Q74 671 100 913H-33Z','#927251',1.08)
      for(const y of s.heights) bough(c,y+r*.361)
      for(const p of s.slots) p.hintY=p.y+r*.361+138
      return
    case 'butterflies': case 'bees':
      flowers(c,s)
      return
    case 'dragonflies':
      meadow(c)
      cut(c,'M-18 760Q807 727 1807 787V910H-18Z','#9abcb4',.73)
      for(const i of [0,1,2,3,4,5]) {
        const height=s.rows===1?[408,277,252,207,263,450][i]:[247,182,165,190,180,280][i]
        reeds(c,64+i*328,919-height*.5,height,i%2===0?.08:-.1,i%2===0)
      }
      return
    case 'fish':
      water(c)
      cut(c,'M-10 38Q239 6 618 41Q260 11 -10 90Z','#93b7ae',.56)
      cut(c,'M1058 910Q1468 788 1810 820V839Q1544 792 1058 910Z','#94b9b4',.72)
      return
    case 'ladybugs':
      sheet(c,'#d4ddc4')
      cut(c,'M12 519Q42 28 724 14C1343 0 1752 95 1757 367Q1790 831 971 862Q289 898 12 519Z','#78985e',1.35)
      cut(c,'M15 519Q41 31 725 14Q1745 -5 1757 367Q968 396 15 519Z','#92ad71',.56)
      cut(c,'M-35 496L1757 367Q1468 426 -36 542Z','#b0bb7c',.58)
      line(c,'M271 487L689 161M654 448L1064 128M1107 429L1470 165M361 496L750 763M760 462L1113 737M1104 423L1463 681','#a7b673',6)
      return
    case 'snails':
      sheet(c,'#bdc6a6')
      for(const y of s.heights) {
        c.save()
        c.translate(0,y+r*.14)
        cut(c,'M-20 -115Q389 -75 971 -123Q1392 -143 1810 -90V130Q1418 99 817 131Q339 160 -20 102Z','#d9c39c',.73)
        cut(c,'M-20 102Q338 155 815 131Q1418 99 1810 130Q1435 118 855 143Q328 162 -20 115Z','#b6996f',.39)
        c.restore()
      }
      reeds(c,45,839,243,.1)
      reeds(c,1728,858,177,-.05,true)
      return
    case 'hedgehogs':
      sheet(c,'#babe93')
      cut(c,'M-30 703Q386 635 872 704Q1281 787 1800 613V920H-30Z','#ccb282',.67)
      cut(c,'M-30 -20H1810V850Q1675 815 1650 699C1737 200 1580 44 894 44C154 36 91 254 131 712Q127 811 -30 855Z','#846145',1.32)
      cut(c,'M-30 740Q68 601 32 -33H304Q10 112 89 615Q89 687 -30 740Z','#a78254',.77)
      cut(c,'M1562 -30H1662Q1711 71 1742 211Q1703 153 1562 -30Z','#b18b60',.57)
      reeds(c,46,812,210,.14)
      reeds(c,1717,801,240,-.16,true)
      return
    case 'penguins':
      ice(c)
      return
    case 'crabs':
      sheet(c,'#e3cda3')
      cut(c,'M-55 161Q192 71 534 107Q813 118 1147 75Q1449 30 1800 128V-20H-55Z','#f1e3c3',.83)
      cut(c,'M-55 135Q192 56 534 86Q785 99 1147 58Q1449 18 1800 105V-20H-55Z','#99bbb2',.86)
      cut(c,'M73 791Q133 747 207 772L259 827Q102 876 73 791Z','#c8ad85',.67)
      cut(c,'M1233 874Q1514 808 1766 832L1800 920Z','#d2b68a',.62)
      return
    default:
      habitat(c,s)
  }
}

// The frog coils over its toes, pushes clear of the pad, then follows a
// parabola to the water. A turtle instead paddles down the sloping log.
function dive(c,s,p,t) {
  const frog=s.id==='frogs'
  const r=s.size
  const variation=1-.053*(p.i%3)
  const surface=p.y+(frog?r*.55:r*.315+121)
  const distance=Math.min(r*(frog?.95:.61)*variation,p.x-r*.535)
  let x, y, angle, stroke, reach, squash
  if(frog) {
    const crouch=ease(t,.025,.14)*(1-ease(t,.14,.223))
    const flight=clamp((t-.16)/.462)
    const kick=ease(t,.14,.259)*(1-ease(t,.47,.72))
    const rise=(s.rows===1?.655:.38)*r*variation
    x=p.x-distance*flight-.07*r*ease(t,.622,.758)
    y=mix(p.y,surface,flight)-4*rise*flight*(1-flight)+.6*r*clamp((t-.622)/.136)
    angle=-.065*crouch+.32*ease(t,.15,.29)-.95*ease(t,.315,.635)
    stroke=-.73*crouch+.74*arc(flight)
    reach=kick
    squash=1-.18*crouch
  } else {
    const creep=ease(t,.03,.48)
    const slide=ease(t,.335,.815)
    x=p.x-distance*(.42*creep+.58*slide)
    y=p.y+13*creep+slide*(surface-p.y+.47*r)
    angle=-.055*creep-.63*ease(t,.32,.615)
    stroke=wave(t,3.28+.17*p.i)*envelope(t)
    reach=creep*(1-slide)
    squash=1
  }
  c.save()
  c.beginPath()
  c.rect(0,0,1776,surface)
  c.clip()
  hinge(c,x,y+.36*r,0,()=>piece(c,s,x,y,r,angle,{stroke,reach}),1,squash)
  c.restore()
  const impact=frog?.538:.483
  splash(c,p.x-distance,surface,r,(t-impact)/(1-impact))
}

function arrive(c,s,p,t) {
  const r=s.size
  const phase=p.i*.83
  const strength=1-ease(t,.71,1)
  const incoming=travel(s,p,t)
  if (s.id==='hedgehogs' || s.id==='snails') {
    if(s.id==='hedgehogs') {
      const gait=stride(s,p,t,.48)
      piece(c,s,gait.x,p.y-r*.029*gait.step,r,.047*gait.stroke,gait)
    } else {
      const stroke=Math.sin(t*16+phase)*strength
      const trail=Math.cos(t*16+phase)*strength
      piece(c,s,incoming+stroke*r*.037,p.y-3*trail,r,.029*trail,{stroke})
    }
    return
  }
  if (s.id==='fish') {
    const stroke=Math.sin(24*t+phase)*strength
    const swing=Math.sin(24*t+phase-.86)*strength
    const x=incoming-11*swing
    const y=p.y-47*arc(t)+r*.056*stroke
    piece(c,s,x,y,r,p.angle+.082*swing,{stroke})
    return
  }
  if(s.id==='birds') {
    const flapping=1-ease(t,.69,.875)
    const stroke=Math.sin(34*t+phase)*flapping
    const up=(s.rows===1?176:93)*(1-ease(t,.43,.802))
    const settle=arc((t-.79)/.21)
    const y=p.y-up+16*stroke+6*settle
    const x=travel(s,p,Math.min(t/.884,1))
    const pitch=.14*arc(t/.77)+.075*stroke-.066*settle
    piece(c,s,x,y,r,pitch,{stroke,reach:1-ease(t,.581,.802),settle})
    return
  }
  const bee=s.id==='bees'
  const wingSpeed=bee?6.8:s.id==='dragonflies'?5.5:3.42
  const stroke=Math.sin(t*wingSpeed*2*Math.PI+phase)*strength
  const turn=Math.sin(t*9.4+phase)*strength
  const x=incoming+18*turn
  const y=p.y-36*arc(t)+Math.cos(t*10.65+phase)*r*.113*strength
  piece(c,s,x,y,r,p.angle+.16*turn,{stroke})
}

function leave(c,s,p,t) {
  const march=s.id==='penguins'
  const crab=s.id==='crabs'
  const gait=stride(s,p,t,march?.51:crab?.39:.34)
  const y=p.y-(march?.046:.023)*s.size*gait.step
  const lean=gait.stroke*(march?.156:crab?.064:.049)
  const sway=march?gait.stroke*s.size*.03:0
  piece(c,s,gait.x+sway,y,s.size,lean,gait)
}

function move(c,s,p,t,i,frame) {
  switch(s.id) {
    case 'frogs': case 'turtles':
      dive(c,s,p,t)
      return
    case 'fish': case 'bees': case 'butterflies': case 'dragonflies': case 'birds':
    case 'hedgehogs': case 'snails':
      arrive(c,s,p,t)
      return
    case 'penguins': case 'crabs': case 'ladybugs':
      leave(c,s,p,t)
      return
    default: carry(c,s,p,t,i,frame)
  }
}
