import { cut, line, oval, rect } from './paper.js'
import { hinge } from './objects-joints.js'

const eyeInk = '#372f28'
const cream = '#f4dfb5'
const butter = '#e6b35e'
const wing = '#bcd3d1'
const eye = (c,x,y,r=2.6) => oval(c,x,y,r,r,eyeInk,.22)

// Look left by default. The scene can mirror the entire figure for a
// departure. Only the wing cutouts turn in flight, around their roots.
function butterfly(c, {stroke=0} = {}) {
  line(c,'M49 39Q46 22 37 13M51 39Q55 22 63 13',eyeInk,1.3)
  eye(c,37,13,1.7)
  eye(c,63,13,1.7)
  for (const side of [1,-1]) {
    hinge(c,50,50,0,()=>{
      cut(c,'M48 46Q21 38 13 60Q7 91 27 90Q44 90 48 57Z','#ac573d',1.05)
      cut(c,'M46 54Q18 48 20 74Q28 95 46 54Z','#ecab5f',.38)
      oval(c,28,72,5,6,'#f7d893',.26,.42)
      cut(c,'M49 48Q37 18 12 14C0 12 3 33 12 46Q23 61 48 55Z','#8e4933',1.15)
      cut(c,'M47 48Q36 27 15 20Q11 32 26 48L45 52Z','#dd8052',.55)
      cut(c,'M17 21Q35 24 40 40Z','#ebb560',.28)
      oval(c,13,32,2.5,3.1,cream,.2)
      oval(c,20,43,2.5,3,cream,.2)
    }, side*(1-.54*Math.abs(stroke)))
  }
  cut(c,'M46 45Q50 36 54 45Q54 68 50 77Q46 66 46 45Z','#554234',.76)
  eye(c,50,39,4.6)
}

function turtle(c, {stroke=0,reach=0}={}) {
  const skin='#75905b'
  hinge(c,26,61,-.23*reach+.098*stroke,()=>{
    cut(c,'M39 68L15 65Q3 64 3 53Q4 42 17 43Q31 43 32 55L41 56Z',skin,.99)
    cut(c,'M4 58Q12 62 23 59L34 65L34 69L13 65Q6 64 4 58Z','#b2ba7a',.28)
    eye(c,13,52,2.35)
  })
  cut(c,'M77 63L96 56Q93 68 78 69Z',skin,.67)
  for (const [x,k] of [[38,1],[76,-1]]) {
    hinge(c,x,64,k*.65*stroke,()=>{
      oval(c,x-1,70,6.7,10.7,skin,.67,.31*k)
      oval(c,x,78,8,3.5,'#6b8553',.24)
    })
  }
  cut(c,'M23 61C26 38 37 23 58 23Q84 24 90 58L90 64L25 65Z','#496f55',1.32)
  cut(c,'M28 60L31 43L39 38L47 46L44 60ZM42 35L50 27L62 27L67 35L57 43L49 43ZM48 60L50 46L59 46L67 53L66 60ZM61 43L69 36L79 40L82 49L70 51ZM71 60L72 54L84 52L86 60Z','#87994f',.35)
  cut(c,'M24 60Q56 63 90 58Q93 62 90 67Q53 74 25 68Z','#d4b566',.85)
}

function bird(c, {stroke=0,reach=0,settle=0}={}) {
  const blue='#608796'
  hinge(c,44,73,-.93*reach+.24*settle,()=>{
    line(c,'M40 72L37 87H30M52 72L49 87H42','#7b5431',2.3)
  })
  hinge(c,63,60,.17*stroke-.23*settle,()=>{
    cut(c,'M62 57L96 45L91 55L98 61L64 70Z','#44677a',.84)
  })
  hinge(c,46,45,-.35*reach+.87*stroke,()=>{
    cut(c,'M42 45Q63 31 82 41L74 47L78 52Q55 63 42 45Z','#557d88',.76)
  })
  cut(c,'M14 44Q13 20 33 17Q48 14 57 32Q62 42 80 56Q70 79 46 79Q14 78 14 44Z',blue,1.4)
  cut(c,'M14 46Q26 43 36 42Q38 68 65 74C48 86 17 77 14 46Z','#ede1c1',.31)
  cut(c,'M14 45Q30 37 36 41Q35 58 21 66Q14 56 14 45Z','#ce815a',.39)
  cut(c,'M3 42L18 35L18 46Z','#bb7838',.49)
  eye(c,26,33)
  hinge(c,42,47,-.49*reach+.785*stroke,()=>{
    cut(c,'M39 43Q49 35 70 46Q82 53 90 51Q87 56 81 59L85 60Q78 64 71 64L74 67Q45 71 39 43Z','#3e677c',1)
    cut(c,'M42 44Q53 39 66 47Q72 51 79 52Q51 57 42 44Z','#89a39c',.37)
    line(c,'M50 54Q58 61 69 60','#799baa',1.4)
  })
}

function frog(c, {stroke=0,reach=0}={}) {
  const skin='#7f9b4e'
  hinge(c,72,68,-.18*stroke-.39*reach,()=>{
    cut(c,'M63 56Q82 53 87 63Q91 77 70 79L83 86Q62 88 51 81L51 72Z','#536f43',.78)
  })
  cut(c,'M20 59Q19 37 43 36Q66 32 79 55Q92 79 59 80Q32 82 20 59Z',skin,1.33)
  cut(c,'M12 54Q38 52 61 65L62 78Q29 91 12 54Z','#ded393',.5)
  oval(c,32,44,26,17,'#92ab57',.79,-.12)
  oval(c,24,30,11,12,skin,.72)
  oval(c,23,30,8,8,'#e9dfaf',.28)
  eye(c,21,30,4.2)
  oval(c,12,44,1.5,1.4,'#546a34',.04)
  line(c,'M8 52Q24 58 36 51','#536635',1.5)
  hinge(c,39,56,-.17*stroke+.83*reach,()=>{
    cut(c,'M35 57Q31 65 33 80L17 81L24 85L20 88L38 87Q43 72 44 61Z','#72944b',.73)
  })
  hinge(c,70,59,-.28*stroke-.84*reach,()=>{
    cut(c,'M52 74Q69 40 83 52Q98 71 67 78L58 83L43 82Q45 74 52 74Z','#607e3f',.88)
    cut(c,'M53 73Q70 42 83 55Q89 67 76 70Z','#88a14f',.49)
    hinge(c,69,74,.49*reach,()=>{
      cut(c,'M75 72L92 78L87 80L94 85L76 83L62 77Z','#719046',.45)
    },1+.45*reach)
    oval(c,73,59,3,3,'#536f42',.12)
    oval(c,67,64,2,2,'#536f42',.12)
  })
}

function fish(c, {stroke=0}={}) {
  const russet='#b7593d'
  hinge(c,70,51,.465*stroke,()=>{
    cut(c,'M68 51Q83 34 96 30Q90 49 97 69Q82 66 68 54Z',russet,.94)
    line(c,'M78 51L90 44M79 53L90 59','#db8251',1.6)
  },1-.22*Math.abs(stroke))
  cut(c,'M25 36Q42 12 64 20L58 35ZM37 70L60 82L59 62Z','#c67545',.72)
  cut(c,'M3 49Q14 27 39 26C58 26 71 37 79 51Q68 72 40 74Q14 73 3 49Z','#de8750',1.3)
  cut(c,'M4 51Q33 68 69 63Q56 75 35 74Q11 70 4 51Z',cream,.28)
  line(c,'M26 32Q39 47 28 62M47 34Q53 37 47 42M57 39Q64 42 57 47',russet,1.55)
  eye(c,18,45,3.4)
  hinge(c,37,50,-.48*stroke,()=>{
    cut(c,'M35 51Q49 45 62 56Q46 63 35 51Z','#bd6342',.83)
  })
}

function bee(c, {stroke=0}={}) {
  line(c,'M19 49Q14 39 6 39M26 48Q20 31 13 30','#524131',1.6)
  eye(c,6,39,1.7)
  eye(c,13,30,1.7)
  line(c,'M27 66L23 76M44 70L40 81M62 69L66 78','#524131',2.4)
  cut(c,'M77 56L97 61L77 66Z','#493a2c',.7)
  hinge(c,45,45,-.56*stroke,()=>{
    oval(c,40,31,12,19,'#dce6dd',.62,-.32)
  })
  oval(c,55,58,31,20,butter,1.24,.08)
  cut(c,'M51 38Q44 55 48 78L38 75Q36 53 42 40ZM71 41Q63 57 67 77L58 78Q55 59 62 38ZM81 47Q92 61 79 72L74 74Q72 56 78 45Z','#55402d',.31)
  oval(c,25,56,16,16,'#624932',.92)
  oval(c,23,57,12,13,'#d9a455',.42)
  eye(c,19,54,2.7)
  hinge(c,42,48,.54*stroke,()=>{
    cut(c,'M41 49Q44 24 61 16Q77 10 77 25Q76 45 41 49Z','#e7ede4',.88)
    line(c,'M44 46Q62 38 70 25','#b1c7bb',1.45)
  })
}

function ladybug(c, {stroke=0,lift=0}={}) {
  for(const [x,d] of [[32,1],[50,-1],[67,1]]){
    hinge(c,x,67,d*stroke*.65,()=>line(c,`M${x} 67l-2 9l-6 3`,eyeInk,3),1,1-.36*Math.max(0,lift*d))
  }
  cut(c,'M13 60Q9 39 32 31Q64 10 89 42Q96 54 95 66Q65 78 26 68Q14 70 13 60Z','#42362f',1)
  cut(c,'M34 34Q85 9 95 62Q49 74 34 34Z','#c24f3d',1.27)
  for (const [x,y,r] of [[48,38,4.5],[58,52,5.5],[71,37,5],[81,53,5]]) eye(c,x,y,r)
  oval(c,25,49,5,5,'#dbcba1',.08)
  eye(c,24,49)
  hinge(c,21,40,.195*stroke,()=>{
    line(c,'M18 42Q16 36 7 35M25 38L20 28',eyeInk,1.6)
    eye(c,7,35,1.5)
    eye(c,20,28,1.5)
  })
}

function snail(c, {stroke=0}={}) {
  const skin='#8b975d'
  cut(c,'M14 63Q16 55 31 62Q69 68 96 77Q79 85 28 84Q11 84 14 63Z',skin,.93)
  hinge(c,25,64,.16*stroke,()=>{
    line(c,'M15 57L9 30M24 57L31 26',skin,3)
    oval(c,9,30,4,4,'#819051',.36)
    oval(c,31,26,4,4,'#819051',.36)
    eye(c,8,29,2.1)
    eye(c,30,25,2.1)
    cut(c,'M14 70Q-1 65 5 52Q15 42 27 51Q30 54 29 64L41 71L29 81L16 78Z',skin,.48)
    line(c,'M7 64Q11 67 16 64','#5b622e',1.45)
  })
  hinge(c,60,69,-.095*stroke,()=>{
    cut(c,'M40 72C19 49 34 17 61 16Q92 16 90 51C89 75 58 80 40 72Z','#bf7043',1.23)
    cut(c,'M49 66C28 50 45 21 66 25C94 30 87 64 66 65C45 66 39 40 56 35Q72 30 74 46Q75 56 63 56Q54 55 56 47Q57 44 61 45Q63 51 66 48C72 42 53 35 53 49C54 65 83 59 77 41C71 19 28 36 49 66Z','#e6b566',.53)
  })
}

function acorn(c) {
  cut(c,'M45 27Q53 16 64 7L69 12Q57 20 57 33Z','#70482e',.61)
  cut(c,'M21 40Q17 78 43 89L50 96Q86 73 79 40Z','#c58444',1.28)
  cut(c,'M62 46Q77 64 55 90Q83 76 79 40Z','#ac6237',.26)
  cut(c,'M30 47Q24 68 39 79Q32 65 36 49Z','#e6af65',.22)
  cut(c,'M16 43Q13 18 49 21Q87 19 84 44Q55 53 16 43Z','#815331',.96)
  line(c,'M23 34L30 39L37 33L44 40L51 34L58 40L65 33L72 38L78 34','#a27641',2.3)
}

function hedgehog(c, {stroke=0,lift=0}={}) {
  const skin='#e7bd88'
  for(const [x,d] of [[35,-1],[74,1]]) {
    hinge(c,x,70,.61*stroke*d,()=>{
      oval(c,x-1,76,5,7,'#825538',.5)
      oval(c,x-4,83,7,2.6,'#815135',.4)
    },1,1-.39*Math.max(0,lift*d))
  }
  cut(c,'M9 62Q25 54 31 37Q45 23 64 32Q91 44 84 67Q70 78 32 76Z',skin,1.12)
  cut(c,'M29 39L27 30L35 32L40 20L46 24L53 15L57 21L68 16L69 23L81 22L80 29L91 29L88 37L97 42L92 47L98 54L92 58L96 66L87 66L85 74L79 72Q51 75 41 57Q34 45 29 39Z','#865134',1.16)
  cut(c,'M41 38L42 27L49 35L57 24L59 35L71 28L69 39L83 35L79 47L91 46L82 57L88 60Q54 67 41 38Z','#a86d43',.52)
  line(c,'M58 45L63 41M72 53L76 48M69 64L75 62M47 43L51 39M79 42L83 39','#d8ab77',1.85)
  oval(c,35,40,7,8,skin,.58)
  oval(c,36,42,4.7,5,'#b77851',.15)
  eye(c,22,56)
  oval(c,7,62,4,3.7,eyeInk,.45)
  line(c,'M19 68Q24 69 27 67','#985638',1.32)
}

function penguin(c, {stroke=0,reach=0,lift=0}={}) {
  for(const [x,d] of [[35,1],[61,-1]]) {
    hinge(c,x,79,.45*stroke*d,()=>{
      cut(c,`M${x+5} 81q6 8 3 11l-22 2q-5 -8 19 -13`,'#c37c40',.72)
    },1,1-.43*Math.max(0,d*lift))
  }
  cut(c,'M22 42C12 16 33 3 48 4Q73 3 76 34Q75 64 84 81L74 78C66 96 22 91 19 68Q16 58 22 42Z','#3e5255',1.27)
  cut(c,'M22 42Q32 21 46 23Q59 25 49 42Q76 52 65 82C41 96 8 76 22 42Z','#eee7d0',.32)
  cut(c,'M7 39L25 32L27 44Z','#d99247',.6)
  eye(c,34,30,2.8)
  hinge(c,59,43,.42*stroke-.52*reach,()=>{
    cut(c,'M53 44Q72 32 75 54L84 73Q60 69 53 44Z','#293e43',1)
  })
}

function crab(c, {stroke=0}={}) {
  for (const side of [1,-1]) {
    hinge(c,50,50,0,()=>{
      for (let i=0;i<3;i++) {
        const x=25+5*i,y=55+7*i
        hinge(c,x,y,.58*side*stroke*(i===1?-1:1),()=>{
          line(c,`M${x} ${y}l-13 4l-6 9`,'#ac5939',4.5)
        })
      }
      hinge(c,29,54,-.31*stroke*side,()=>{
        line(c,'M29 54L17 46L14 37','#aa5737',5)
        cut(c,'M13 42Q-3 33 6 15L16 29L21 11Q33 29 13 42Z','#c76a47',.83)
      })
      line(c,'M39 47L37 31','#b45939',5)
      eye(c,37,29,4.1)
    },side)
  }
  cut(c,'M18 51C31 33 69 33 82 51Q73 77 50 76Q27 76 18 51Z','#ce6544',1.25)
  cut(c,'M24 51Q46 31 76 51Q51 43 24 51Z','#e49768',.34)
  line(c,'M42 62Q50 64 57 62','#a04e35',1.8)
}

function dragonfly(c, {stroke=0}={}) {
  for (const side of [1,-1]) {
    hinge(c,32,49,0,()=>{
      cut(c,'M31 48C6 25 10 6 24 9Q40 12 35 48Z',wing,.72)
      cut(c,'M36 49Q48 12 65 16C77 26 59 41 36 49Z','#d9e3d8',.82)
      line(c,'M33 42L22 19M42 43L61 23','#9abdb9',1.28)
      },1,side*(1-.54*Math.abs(stroke)))
  }
  cut(c,'M23 50Q32 42 46 46Q62 49 94 47Q98 50 94 53Q60 52 43 55Q29 58 23 50Z','#4b8381',1.04)
  for(const x of [48,59,70,81]) line(c,`M${x} 48l0 4`,'#abc7ad',1.45)
  oval(c,18,50,8,9,'#4c736b',.8)
  eye(c,15,45,3.5)
  eye(c,15,55,3.5)
}

function twig(c) {
  cut(c,'M4 61L40 42L35 23L41 21L48 40L92 20L96 26L72 40L86 45L84 51L64 45L29 64L49 67L48 74L20 69L9 76Z','#896143',1.22)
  line(c,'M9 65L44 48L66 38M47 45L38 26M23 65L42 70','#b18b5f',1.45)
}

function log(c) {
  cut(c,'M14 27Q50 30 84 25L93 37L93 69L85 76Q50 73 16 76Q-3 50 14 27Z','#9b6a45',1.2)
  cut(c,'M15 28Q25 31 28 39L90 36L86 25Z','#b07d56',.32)
  line(c,'M18 44L40 42M48 43L81 40M14 56L61 53M25 67L79 65','#76503a',2.4)
  oval(c,84,50,12,25,'#dbb37c',.75)
  oval(c,84,50,8,19,'#c08a55',.19)
  oval(c,84,50,6.5,16,'#ecc98d',.12)
  oval(c,84,50,2.4,9,'#b98250',.13)
}

export const wildlife = {
butterfly,turtle,bird,frog,fish,bee,ladybug,snail,acorn,hedgehog,penguin,crab,dragonfly,twig,log,
  rabbit,squirrel,beaver
}

function rabbit(c,{stroke=0,reach=0}={}) {
  const fur = '#c09672'
  const pearl = '#f5e7cd'
  hinge(c,29,40,-.16+.285*stroke,()=>{
    oval(c,30,23,7,21,'#a77c5f',.85,-.07)
    oval(c,30,23,3.6,15,'#d5937b',.22,-.07)
  })
  oval(c,85,67,10,10,pearl,1.15)
  hinge(c,62,76,stroke*.52,()=>oval(c,60,85,17,5,'#9b7456',.55))
  cut(c,'M30 51Q85 26 85 72Q84 87 62 87L28 87Q17 72 30 51Z',fur,1.14)
  cut(c,'M28 52Q55 66 49 86L28 87Q19 66 28 52Z',pearl,.35)
  hinge(c,34,61,.28*stroke+.52*reach,()=>{
    oval(c,29,75,6,14,'#b18561',.65,.24)
    oval(c,21,85,10,4.5,pearl,.65)
  })
  oval(c,64,71,16,15,'#b48861',.5,-.69)
  hinge(c,61,79,-stroke*.44,()=>oval(c,54,85,17,5.4,'#ddbb93',.72))
  hinge(c,38,51,-.25*reach,()=>{
    oval(c,28,49,21,17,fur,.8)
    oval(c,17,57,12,8,pearl,.4)
    cut(c,'M5 52L13 52Q11 62 5 52Z','#684331',.22)
    line(c,'M10 58Q13 63 17 59','#7b5845',1.16)
    eye(c,22,46)
    line(c,'M12 58L0 56M13 61L2 64','#806853',.71)
    hinge(c,39,37,.31*stroke,()=>{
      oval(c,47,23,8.1,21,'#caa480',.8,.49)
      oval(c,47,23,4.1,15,'#da9682',.3,.49)
    })
  })
}

function squirrel(c,{stroke=0,reach=0}={}) {
  hinge(c,65,75,.17*stroke,()=>{
    cut(c,'M64 81C100 73 100 49 92 35C85 20 71 16 70 5C40 8 37 37 55 44Q72 51 64 81Z','#a75231',1.18)
    cut(c,'M68 7C50 25 73 27 82 42Q92 58 73 72C81 45 54 38 54 26Q52 15 68 7Z','#d68b54',.6)
    cut(c,'M69 6Q53 13 54 29Q59 24 64 28Q62 24 69 20Q66 12 69 6Z','#eed0a0',.49)
  })
  cut(c,'M33 38Q67 39 73 77Q66 90 42 86Q19 80 33 38Z','#b75d35',1.1)
  cut(c,'M31 42Q50 76 48 85Q20 81 31 42Z',cream,.35)
  oval(c,56,72,15,15,'#c8753d',.7)
  hinge(c,51,77,.27*stroke,()=>oval(c,45,86,14,5,'#814330',.5))
  hinge(c,35,42,-.17*reach,()=>{
    cut(c,'M8 37Q13 12 40 21Q51 32 39 44Q25 55 6 43L3 41Z','#c8753d',.87)
    cut(c,'M5 40Q15 45 29 35Q41 36 34 46Q8 52 5 40Z',cream,.4)
    cut(c,'M28 23L30 8L36 16L43 9Q46 24 38 27Z','#b75d35',.65)
    cut(c,'M33 23L34 15L40 23Z','#e0a073',.26)
    eye(c,19,31,2.55)
    eye(c,5,40,2.3)
    line(c,'M7 42Q11 47 16 43','#79412c',1)
  })
  hinge(c,41,51,.36*reach+.15*stroke,()=>{
    oval(c,33,56,12,5.6,'#c8753d',.64,-.49)
    oval(c,21,61,6,4,'#864530',.26,-.31)
  })
}

function beaver(c,{stroke=0,reach=0}={}) {
  hinge(c,62,66,.33*stroke,()=>{
    cut(c,'M61 66C77 62 80 30 95 40Q109 55 79 72L63 74Z','#603c2b',1.1)
    line(c,'M84 46L94 55M79 52L89 62M75 59L83 67M87 42L91 46M93 44L75 64M95 52L81 68','#865740',1.3)
  })
  oval(c,47,59,30,19,'#875236',1.25,.08)
  oval(c,60,67,9,6,'#683e2e',.54,.47)
  hinge(c,37,52,-.2*reach,()=>{
    oval(c,23,45,19,17,'#965e3d',1)
    oval(c,35,31,6,6,'#865235',.62)
    oval(c,35,31,3.4,3.4,'#c78d65',.2)
    rect(c,8,54,6,9,.82,'#f0e1bd',.4)
    oval(c,15,52,13,7,'#c48f65',.48,-.08)
    oval(c,6,49,4,3,eyeInk,.21)
    line(c,'M12 54L27 54M13 55L25 59','#715139',.7)
    eye(c,16,42)
  })
  hinge(c,36,62,.55*reach+.18*stroke,()=>oval(c,29,68,12,5.5,'#744833',.8,-.58))
}
