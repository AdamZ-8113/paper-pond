import { cut, oval, line } from './paper.js'

const stem = '#785437'
const leaf = '#808e53'
const darkLeaf = '#566f48'
const fruitLeaf = (c) => {
  cut(c,'M50 23Q55 4 83 5Q77 25 50 23Z',leaf,.74)
  cut(c,'M50 23Q69 12 83 5Q77 25 50 23Z',darkLeaf,.18)
}

function apple(c) {
  cut(c,'M48 31Q48 15 39 9L45 6Q55 16 53 32Z',stem,.8)
  fruitLeaf(c)
  cut(c,'M49 30C72 17 94 29 92 51C91 71 79 94 64 95Q56 95 49 91Q40 96 32 94C15 90 4 55 9 42Q15 17 49 30Z','#ba4f3e',1.5)
  cut(c,'M68 27C88 36 79 84 59 94C77 99 92 67 92 50C92 37 85 26 68 27Z','#a54337',.1)
  cut(c,'M17 57Q15 35 34 33Q22 41 22 57Z','#db8a65',.28)
}

function cookie(c) {
  cut(c,'M51 7C76 6 93 23 95 49Q97 74 76 87Q49 105 23 87C-4 67 1 33 21 17Q35 5 51 7Z','#b67943',1.4)
  cut(c,'M47 5Q63 4 74 12Q90 23 92 43C97 71 75 91 50 91C26 92 4 73 6 47Q7 27 23 14Q31 7 47 5Z','#e2ae66',.65)
  const chocolate = '#764c37'
  cut(c,'M31 20Q42 14 43 24L42 30Q39 33 32 31L27 27ZM18 49L22 39L29 42L31 52L21 54ZM44 47L48 39L56 41L58 48Q53 55 48 54ZM65 20L73 23L74 34L64 36L59 28ZM68 59L73 48Q84 47 82 58L77 64ZM36 75L32 68L39 60L46 65L47 73ZM58 69L64 65L69 71L66 80L56 78Z',chocolate,.36)
  for (const [x,y] of [[35,40],[69,44],[53,62],[23,65],[51,17],[58,24],[78,42],[48,83],[26,31]]) {
    oval(c,x,y,1.4,1.2,'#c88b4f',0)
  }
}

function carrot(c) {
  cut(c,'M61 38Q46 17 54 5Q61 9 61 17Q65 1 72 5L68 21Q78 4 90 6Q88 14 75 24Q86 18 94 22Q92 27 82 30Q89 31 91 37Q80 40 61 38Z',darkLeaf,1)
  cut(c,'M60 35Q57 16 61 8Q67 16 64 29Q76 11 84 11L68 33Q82 27 96 34Q78 43 60 35Z','#91a462',.48)
  cut(c,'M44 29Q57 20 69 33Q83 45 70 57C59 68 13 96 7 94C2 90 25 46 44 29Z','#d97d41',1.35)
  cut(c,'M69 33C83 46 73 56 59 65L7 94Q75 47 69 33Z','#bf6338',.08)
  cut(c,'M7 91Q29 36 45 30Q30 49 26 61Z','#efa464',.18)
  line(c,'M41 34L50 42M28 51L34 56M60 62L52 54M34 77L29 72','#a85d37',1.8)
}

function strawberry(c) {
  cut(c,'M13 44C11 14 83 11 88 40C90 60 64 94 50 95C34 94 13 64 13 44Z','#c94f44',1.45)
  cut(c,'M81 32Q88 40 83 54Q72 84 50 95C67 94 101 44 81 32Z','#a84439',.06)
  for (const [x,y] of [[26,43],[42,43],[57,41],[74,43],[34,56],[50,55],[65,55],[41,68],[57,68],[49,81]]) {
    cut(c,`M${x-1.6} ${y}q1.6 -5 3.2 0q.2 2 -1.6 5q-2 -3 -1.6 -5Z`,'#f4cc8a',.16)
  }
  cut(c,'M48 20Q45 12 49 5L54 6Q51 14 54 21Q68 13 82 20Q77 25 65 25L73 34Q64 36 54 29Q50 38 47 38Q42 32 42 28L25 33L33 24Q21 22 18 18Q37 13 48 20Z',darkLeaf,.98)
  cut(c,'M24 19Q39 16 49 24Q58 17 73 20L53 26L47 36L43 26Z','#879454',.2)
}

function sandwich(c) {
  cut(c,'M7 49Q6 44 13 44L85 48L94 61L56 92Q53 96 45 92L6 69Z','#9d623a',1.1)
  cut(c,'M7 53L50 78L94 52L94 64L53 91L7 65Z','#d8a264',.52)
  cut(c,'M6 50L49 74L94 44L95 55L51 82L5 57Z','#c3614b',.47)
  cut(c,'M8 44L43 52L94 41L87 57L73 78L57 73L49 76L34 69L22 70L7 54Z','#ebc060',.6)
  cut(c,'M6 45Q2 59 18 54Q25 68 34 62Q42 76 51 69Q61 70 69 62Q81 67 83 55Q95 54 96 44L81 32L24 31Z','#85964e',.77)
  cut(c,'M6 34L41 14L94 32L93 46L51 72L6 46Z','#bd7c45',.89)
  cut(c,'M5 34Q4 30 13 28L43 10Q48 5 55 9L92 29Q98 32 93 37L54 61Q50 65 45 61L9 41Q4 39 5 34Z','#db9c59',.47)
  cut(c,'M12 34L49 13L89 33L50 57Z','#f5dfaf',.42)
  line(c,'M29 30L33 31M58 26L61 26M60 43L64 41M42 44L46 46','#d4b484',1.9)
}

function banana(c) {
  cut(c,'M9 66Q31 75 54 55Q71 39 67 26Q65 22 71 15L74 8L83 11L79 21Q98 42 88 62C76 92 29 100 8 75Z','#d7a242',1.4)
  cut(c,'M10 67Q33 74 53 55Q73 37 67 26Q66 20 74 12L81 14L77 22L82 34C79 67 45 86 10 72Z','#efc65c',.38)
  cut(c,'M16 66Q58 72 68 29C69 44 59 71 16 70Z','#f6d985',.12)
  cut(c,'M12 66L9 76L5 72Q5 65 12 66ZM70 11L74 4L85 8L83 14Z','#846140',.36)
  line(c,'M67 26Q73 23 79 23','#9c7436',1.9)
}

function orange(c) {
  cut(c,'M49 26L47 11L52 10L54 24Z', stem,.6)
  cut(c,'M48 19Q31 26 12 7Q37 1 48 19Z',leaf,.87)
  cut(c,'M48 19Q32 21 12 7Z',darkLeaf,.32)
  oval(c,50,56,39,39,'#dd8a3c',1.5)
  cut(c,'M35 28Q16 39 19 54Q25 40 35 28Z','#efb45e',.26)
  cut(c,'M41 20Q48 15 58 20L54 21L55 25L48 22L43 24Z','#797340',.4)
  for(const [x,y] of [[63,77],[70,69],[76,64],[72,77],[73,58],[64,82]]) oval(c,x,y,1,1,'#bf6d32',.02)
}

function pear(c) {
  cut(c,'M50 31Q48 8 35 8L40 3Q53 5 55 30Z',stem,.8)
  fruitLeaf(c)
  cut(c,'M48 18Q63 14 66 35Q69 51 79 59C94 83 73 96 52 96Q8 97 15 68Q18 59 29 47Q35 40 36 30Q37 18 48 18Z','#b4b65f',1.33)
  cut(c,'M31 57Q25 66 28 81Q19 78 20 71Q20 66 31 57Z','#d7ce83',.25)
  cut(c,'M60 22Q65 24 67 43Q93 70 78 86Q69 93 61 94Q82 79 65 56Q60 46 60 22Z','#9e9d4c',.16)
  for (const [x,y] of [[51,60],[53,70],[63,71],[55,83],[45,79],[42,69]]) oval(c,x,y,.97,1.2,'#856c38',.08)
}

function grape(c) {
  cut(c,'M50 26Q47 12 58 5L62 8Q53 19 57 29Z',stem,.8)
  cut(c,'M53 19Q48 3 25 5Q28 20 53 19Z',leaf,.84)
  oval(c,50,56,35,39,'#785b80',1.45,.14)
  cut(c,'M22 62Q17 28 48 24Q30 32 29 57Z','#a0829f',.28)
  cut(c,'M72 30Q93 58 70 84Q60 95 42 93Q79 83 72 30Z','#67496e',.11)
}

function blueberry(c) {
  oval(c,50,51,41,40,'#587795',1.5)
  cut(c,'M29 76Q12 59 24 33Q33 18 55 17Q17 28 29 76Z','#88a4b5',.2)
  oval(c,60,43,15,15,'#496783',.2)
  cut(c,'M48 29Q57 38 62 25Q63 38 77 34Q65 43 77 50Q62 45 61 60Q56 46 45 50Q55 43 48 29Z','#354861',.55)
  oval(c,60,43,5,5,'#283649',.04)
}

function cracker(c) {
  cut(c,'M13 19L72 8Q79 7 81 16L94 72Q96 80 86 83L28 95Q21 96 19 86L6 30Q5 22 13 19Z','#b67940',1.3)
  cut(c,'M13 16L73 5Q79 5 80 11L93 68Q96 77 87 79L27 91Q20 93 18 85L6 28Q4 19 13 16Z','#e2ba76',.65)
  line(c,'M13 27L74 15L85 70L26 82Z','#f1d397',2)
  for (const x of [-18,0,18]) for (const y of [-17,0,17]) {
    oval(c,49+x+y*.2,49+y-x*.2,2.9,2.8,'#f9dc9a',.13)
    oval(c,49+x+y*.2,48+y-x*.2,2.4,2.3,'#ab743e',0)
  }
}

function cheese(c) {
  cut(c,'M9 24L59 6L92 25L91 75L44 95L9 74Z','#d29a38',1.3)
  cut(c,'M44 44L92 25L91 75L44 95Z','#efb84e',.4)
  cut(c,'M9 24L59 6L92 25L44 44Z','#f6d478',.54)
  oval(c,45,23,10,5,'#c38d38',0,.12)
  oval(c,63,59,8,9,'#c08536',.04,.26)
  oval(c,78,72,5,6,'#c38b34',0,.25)
  oval(c,24,61,6,8,'#ac7534',0,-.36)
}

function muffin(c) {
  cut(c,'M13 51L87 51L79 87Q49 99 21 88Z','#a45742',1.1)
  cut(c,'M24 89L19 53L27 53L31 91ZM39 92L35 55L44 55L46 93ZM54 93L57 55L65 55L61 92ZM69 91L74 54L81 54L76 89Z','#cf7e59',.43)
  cut(c,'M8 42Q7 30 18 28Q20 16 34 16Q40 7 54 9Q70 10 73 21Q88 22 89 34Q103 58 73 61L31 61Q5 60 8 42Z','#bc783a',1.35)
  cut(c,'M12 45Q8 34 21 29Q21 18 35 18Q54 0 71 22Q82 22 87 36Q88 56 68 52Q51 63 39 52Q21 56 12 45Z','#dda260',.48)
  cut(c,'M28 38L35 33L41 38L35 44ZM57 31L61 25L66 29L64 37ZM70 45L73 40L79 43L76 48ZM41 23L45 18L51 22L46 28Z','#80513a',.26)
}

function peach(c) {
  cut(c,'M48 23Q49 3 82 5Q74 24 48 23Z',darkLeaf,.87)
  cut(c,'M49 22Q61 6 82 5L55 19Z',leaf,.22)
  cut(c,'M48 29Q47 20 39 15L44 11Q51 15 53 28Z',stem,.51)
  cut(c,'M50 26C76 12 96 35 91 56Q86 87 49 95C29 87 7 74 9 49Q14 12 50 26Z','#d27d59',1.45)
  cut(c,'M47 26Q67 56 47 92Q4 73 11 44Q16 18 47 26Z','#e89b6a',.38)
  cut(c,'M51 26Q68 19 78 28Q93 40 89 59Q85 82 51 94Q70 61 51 26Z','#d97e59',.28)
  cut(c,'M19 58Q16 38 31 32Q22 44 24 58Z','#f0b779',.23)
}

function watermelon(c) {
  cut(c,'M47 8L96 67Q50 112 4 67Z','#54805c',1.45)
  cut(c,'M47 8L91 61Q50 100 9 61Z','#cccd85',.45)
  cut(c,'M47 8L87 56Q48 89 13 56Z','#cf6052',.52)
  cut(c,'M48 25Q53 36 48 36Q44 35 48 25ZM33 42Q34 52 30 51Q26 50 33 42ZM62 39Q69 46 66 49Q62 49 62 39ZM48 50Q53 61 48 61Q43 61 48 50ZM73 51Q80 57 77 60Q73 61 73 51Z','#604033',.2)
}

function bananaPiece(c) {
  cut(c,'M13 26Q35 8 77 24Q90 30 89 40L81 75Q64 99 24 84Q7 78 8 67Z','#dfb956',1.2)
  cut(c,'M40 59L71 57L64 86Q49 92 35 88Z','#ebcb75',.3)
  oval(c,51,37,39,24,'#f7dfa0',.62,.1)
  oval(c,51,37,33,19,'#efd48b',.12,.1)
  cut(c,'M39 34L50 33L62 27L56 37L64 45L50 41L38 43L44 37Z','#fce8ae',.24)
  for(const [x,y] of [[48,36],[52,34],[53,39]]) oval(c,x,y,1,1,'#aa7e4a',.06)
}

function tomatoSlice(c) {
  oval(c,50,50,43,42,'#af4235',1.3)
  oval(c,50,50,39,38,'#df7050',.36)
  for(let i=0; i<4; i++) {
    c.save()
    c.translate(50,50)
    c.rotate(i*Math.PI/2)
    cut(c,'M-21 -24Q0 -40 21 -24L9 -10Q0 -16 -9 -10Z','#c54d39',.09)
    for(const j of [-1,0,1]) oval(c,j*10,-22+j*j*3,1.9,3.1,'#eec474',.15,j*.55)
    c.restore()
  }
  oval(c,50,50,8,8,'#ef9b72',.22)
}

function potatoPiece(c) {
  cut(c,'M15 35L44 12L78 20L90 37L83 72L56 88L21 82L9 59Z','#b88b4f',1.2)
  cut(c,'M15 35L44 12L78 20L90 37L61 57L25 52Z','#f1da96',.43)
  cut(c,'M61 57L90 37L83 72L56 88Z','#e1bf79',.3)
  oval(c,31,66,3.4,2.7,'#936736',.12)
  oval(c,39,77,1.9,1.4,'#936736',.09)
}

export const food = {
  apple, cookie, carrot, strawberry, sandwich, banana, orange, pear, grape,
  blueberry, cracker, cheese, muffin, peach, watermelon,
  'banana-piece': bananaPiece, 'tomato-slice': tomatoSlice, 'potato-piece': potatoPiece
}

// A bite has a scalloped edge. Keep the original size of the paper cut
// while that edge moves through it, leaving a little exposed apple flesh.
export function biteEdge(c,asset,size,eaten,draw) {
  if(eaten<=0) return draw()
  if(eaten>=1) return
  const x=size*(-.56+eaten*1.16)
  const d=size*.106
  const edge=new Path2D()
  edge.moveTo(x,-6*d)
  for(let i=-3;i<3;i++) edge.quadraticCurveTo(x+d,(2*i+1)*d,x,(2*i+2)*d)
  edge.lineTo(size,6*d)
  edge.lineTo(size,-6*d)
  edge.closePath()
  c.save()
  c.clip(edge)
  draw()
  if(asset==='apple') {
    const pulp=new Path2D()
    const depth=Math.max(0,Math.min(1,(eaten-.12)*12,(.85-eaten)*6))
    if(depth>0) {
      const r=d*.72*depth
      pulp.moveTo(x,-2*d)
      for(let i=-1;i<1;i++) pulp.quadraticCurveTo(x+d+r,(2*i+1)*d,x+r,(2*i+2)*d)
      pulp.lineTo(x,2*d)
      pulp.closePath()
      cut(c,pulp,'#f7ddad',.31)
    }
  }
  c.restore()
}
