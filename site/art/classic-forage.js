import { cut, line, oval, rect, sheet } from './paper.js'
import { actor, arc, ease, envelope, mix, piece, wave } from './classic-motion.js'
import { ice, reeds, ripple, splash, water } from './classic-outdoors.js'

// The larger animals are companions. They never repeat when several
// things are being carried. Only the pieces in the story's group repeat.
export function habitat(c,s) {
  switch(s.id) {
    case 'rabbits':
      sheet(c,'#c1c7a1')
      cut(c,'M-30 595Q97 349 522 340Q1237 298 1812 425V915H-30Z','#a9b188',.57)
      cut(c,'M-30 659Q-1 209 255 250Q397 297 447 652Z','#b48c62',1.1)
      cut(c,'M10 636Q50 306 201 330Q366 342 353 636Z','#765339',.9)
      cut(c,'M-34 391Q-10 157 214 211Q325 226 372 385Q267 315 217 272Q68 255 -34 391Z','#82985f',1)
      for(const y of s.heights) {
        const h=s.rows===2?159:Math.max(165,s.size*.68)
        rect(c,455,y-h,1269,h*2.16,73,'#956c46',.86)
        rect(c,457,y-h,1264,h*2,71,'#b98c5c',.66)
        line(c,`M511 ${y+h*.82}q566 -8 1155 0`,'#a4764c',3.5)
      }
      for(const p of s.slots) p.hintY=p.y+s.size*.63+52
      cut(c,'M-10 619Q165 590 369 605L392 644Q283 735 -10 695Z','#839957',.78)
      reeds(c,89,674,219,.1)
      return
    case 'squirrels':
      sheet(c,'#ced4a7')
      cut(c,'M-30 573Q938 841 1810 487V917H-30Z','#aeb486',.7)
      cut(c,'M-36 -26H315Q211 208 245 465Q270 594 420 640L256 644L72 699L-36 687Z','#866046',1.1)
      cut(c,'M10 -20L86 -20Q32 353 102 485Q24 376 10 -20Z','#a27d54',.74)
      oval(c,167,271,77,119,'#ac895e',.71,.08)
      oval(c,167,265,66,106,'#604537',.91,.08)
      cut(c,'M108 119L119 78L448 -30H555Q310 85 108 119Z','#77553d',.58)
      cut(c,'M279 68Q408 6 491 114Q380 171 279 68Z','#859555',.85)
      reeds(c,35,714,276,.21)
      return
    case 'bird-nest':
      sheet(c,'#cbd9d2')
      cut(c,'M410 134Q975 28 1808 91V929H-32V695Q278 504 410 134Z','#c2c7a0',.81)
      cut(c,'M323 193Q1125 67 1800 112V917H-38V773Q354 773 323 193Z','#d0bc91',.62)
      cut(c,'M-32 267Q215 358 450 269Q293 418 -38 366Z','#866245',1.16)
      cut(c,'M352 317Q460 275 470 413Q379 435 352 317Z','#80975c',.71)
      cut(c,'M37 230Q68 349 206 341Q340 338 381 217Z','#966a43',1.1)
      oval(c,207,226,174,48,'#b27d50',.83)
      oval(c,207,227,145,28,'#68513a',.49)
      line(c,'M42 265L260 335M106 324L352 267M132 288L382 233M64 293L254 302M93 263L265 329','#d9b06d',6)
      reeds(c,111,824,264,.1)
      break
    case 'beaver-dam':
      water(c,'river')
      cut(c,'M-42 42L199 58L305 176L239 268L319 461L208 640L284 786L181 897H-42Z','#7d6244',.86)
      for(const j of [0,1,2]) {
        c.save()
        c.translate(51+(j%2)*37,71+j*298)
        cut(c,'M-70 -26L118 -65L174 191L-49 266Z','#997251',.92)
        line(c,'M14 -39L78 202M139 -3L73 158M-37 147L150 98M-17 266L161 104M-11 210L133 6','#5e4836',15)
        line(c,'M20 -49L80 202M146 1L80 166M-33 157L155 102M-10 265L170 109M-7 201L126 6','#c09b68',9)
        c.restore()
      }
      for(const p of s.still) ripple(c,p.x,p.y+s.size*.26,s.size*.94)
      break
    case 'penguin-fishing':
      ice(c)
      oval(c,296,642,191,77,'#abc6c7',1)
      oval(c,296,652,174,61,'#6e9aa1',.57)
      ripple(c,310,651,232)
      break
  }
}

// A single trip passes the objects in order. Each stays on the ground
// until the paw or beak is close, then follows that point back home.
function trip(s,t,bird) {
  const end=s.active.at(-1)
  const leave=ease(t,.043,.451)
  const back=ease(t,.553,.874)
  const travel=leave*(1-back)
  const anchor=bird?151:189
  const grip=bird?144:175
  const x=mix(anchor,end.x-grip,travel)
  const y0=bird?146:502
  const twoBeds=s.active.some(p=>p.row!==end.row)
  const target=(twoBeds?421:end.y)-(bird?40:26)
  const steps=end.x>1040?3:2
  const phase=travel*steps
  const hop=Math.sin(phase*Math.PI)**2
  const rise=bird?Math.min(98,.29*target)*arc(travel):hop*63
  const y=mix(y0,target,travel)-rise
  const reach=ease(t,.235,.445)*(1-ease(t,.884,.99))
  const stroke=bird ? wave(t,6.25)*envelope(t) : wave(phase,1)
  const pitch=bird?.064*stroke+.19*arc(leave)-.135*arc(back):.101*stroke+.083*reach
  const contactX=x+grip
  const contactY=y+(bird?-21:68)+grip*pitch
  return {x,y,reach,stroke,pitch,contactX,contactY}
}

function squirrel(s,t) {
  const p=s.active[0]
  const walk=ease(t,.245,.58)*(1-ease(t,.73,.994))
  const gather=s.change>1
  const x=mix(207,gather?336:p.x-170,walk)
  const y=mix(513,gather?445:p.y-43,walk)-41*Math.sin(2*Math.PI*walk)**2
  return {x,y,stroke:wave(t,4.45)*envelope(t),reach:arc(t)}
}

function beaver(s,t) {
  const end=s.active.at(-1)
  const out=ease(t,.035,.335)
  const push=ease(t,.369,.922)
  const x=mix(357,end.x+s.size*.45,out*(1-push))
  const y=mix(486,end.y-s.size*.31-28,out*(1-ease(t,.773,.99)))-89*arc(out)-15*arc(push)
  const stroke=wave(t,4.8)*envelope(t)
  return {x,y:y+stroke*6,stroke,reach:envelope(t),push}
}

function penguin(t) {
  const reach=ease(t,.02,.254)*(1-ease(t,.481,.695))
  const pitch=.56*reach
  const x=201+82*reach
  const y=419+9*reach
  const billX=x+157*Math.cos(pitch)+40*Math.sin(pitch)
  const billY=y+157*Math.sin(pitch)-40*Math.cos(pitch)
  return {x,y,pitch,billX,billY,stroke:wave(t,2)*arc(t),reach}
}

export function guide(c,s,{intro,action:t}) {
  const glance=arc(intro)*.032
  switch(s.id) {
    case 'rabbits': case 'bird-nest': {
      const bird=s.id==='bird-nest'
      const r=trip(s,t,bird)
      actor(c,bird?'bird':'rabbit',r.x,r.y,bird?272:352,r,glance+r.pitch,true)
      break
    }
    case 'squirrels': {
      const r=squirrel(s,t)
      actor(c,'squirrel',r.x,r.y,379,r,glance+.075*r.stroke,true)
      break
    }
    case 'beaver-dam': {
      const b=beaver(s,t)
      if(t===0) {
        for(const p of s.active) ripple(c,p.x,p.y+s.size*.26,s.size*.94)
      }
      actor(c,'beaver',b.x,b.y,305,b,glance+.074*b.stroke,false)
      ripple(c,b.x+8,b.y+82,344+28*arc(t))
      break
    }
    case 'penguin-fishing': {
      const r=penguin(t)
      actor(c,'penguin',r.x,r.y,365,r,r.pitch+glance,true)
      break
    }
  }
}

function haul(c,s,p,i,t) {
  const bird=s.id==='bird-nest'
  const r=trip(s,t,bird)
  const fan=(i-(s.change-1)*.5)/s.change
  // Invert the outbound smoothstep to find the exact time the animal
  // passes this object. Give it a short lift *before* that contact.
  const startX=bird?295:364
  const fraction=(p.x-startX)/(s.active.at(-1).x-startX)
  const contact=.043+.408*(.5-Math.sin(Math.asin(1-2*fraction)/3))
  const grasp=ease(t,Math.max(.06,contact-.135),contact+.023)
  const unload=ease(t,.809+fan*.051,.963+fan*.042)
  const x=mix(mix(p.x,r.contactX+fan*(bird?40:114),grasp),bird?220:241,unload)
  const y=mix(mix(p.y,r.contactY+fan*24,grasp),bird?338:735,unload)-27*arc(grasp)
  const angle=mix(p.angle,(bird?.38:.154)+fan*.905,grasp)-.12*unload
  const size=mix(s.size,bird?157:138,grasp)
  c.save()
  if(unload>0) {
    // The actual rim of the nest or burrow hides the descending load.
    c.beginPath()
    c.rect(0,0,1776,bird?252:607)
    c.clip()
  }
  piece(c,s,x,y,size,angle)
  c.restore()
}

export function carry(c,s,p,u,i,{action:t}) {
  const {x,y,angle}=p
  const size=s.size
  switch(s.id) {
    case 'rabbits': case 'bird-nest':
      haul(c,s,p,i,t)
      return
    case 'squirrels': {
      const r=squirrel(s,t)
      const fetch=ease(u,.015,.276)
      const place=ease(u,s.change===1?.54:.236,.929)
      const drop=arc((u-.808)/.192)
      const X=mix(mix(58,r.x+127,fetch),x,place)
      const Y=mix(mix(267,r.y+36,fetch),y,place)+108*arc(fetch)-78*arc(place)-13*drop
      c.save()
      c.beginPath()
      c.rect(112,0,1776,888)
      c.clip()
      piece(c,s,X,Y,mix(122,size,place),mix(.12,angle,place)-.29*arc(place)+.08*drop)
      c.restore()
      return
    }
    case 'beaver-dam': {
      const {push}=beaver(s,t)
      const distance=s.active.at(-1).x+size*.49-144
      const X=x-distance*push
      const Y=y-17*arc(push)+9*arc(push)*wave(t,1)
      const tuck=ease(X,448,138)
      // Keep the timber solid and pass it behind the retaining bank.
      c.save()
      c.beginPath()
      c.rect(204,0,1776,888)
      c.clip()
      piece(c,s,X,Y,size,-.2*tuck+.058*arc(push)*wave(t,2.7+i*.15))
      ripple(c,X,Y+size*.26,size*.94)
      c.restore()
      return
    }
    case 'penguin-fishing': {
      const r=penguin(t)
      const caught=ease(u,.026,.315)
      const slide=ease(u,.415,.937)
      const X=mix(mix(308,r.billX+31,caught),x,slide)
      const Y=mix(mix(727,r.billY+19,caught),y,slide)-103*arc(slide)-13*arc((u-.866)/.134)
      c.save()
      if(caught<1) {
        c.beginPath()
        c.rect(0,0,1776,655)
        c.clip()
      }
      piece(c,s,X,Y,mix(138,size,slide),.91*arc(caught)-.21*arc(slide),{stroke:wave(u,3.3+i*.17)*arc(u)})
      c.restore()
      splash(c,330,650,181,(u-.087)/.298)
    }
  }
}
