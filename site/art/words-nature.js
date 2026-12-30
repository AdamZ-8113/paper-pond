import { cut, line, oval, rect, place } from './paper.js';

const deep = '#466b56', green = '#719155', moss = '#91a762', pale = '#bbbe7a';
const wood = '#825a38', sky = '#7fa8bb', water = '#56889d', foam = '#f8f3e5';
const straw = '#ebbd5b', slate = '#657d89', clay = '#c86646';

function sun(c) {
  for (let i = 0; i < 12; i++) {
    place(c,50,50,100,() => cut(c, 'M47 16L50 3L53 16Z', '#df9e3d', .65), i*Math.PI/6);
  }
  oval(c,50,50,28,28,straw,1.4);
}

export function cloud(c, hue = foam, edge = '#d8e2de') {
  cut(c, 'M23 73C-1 73 -2 40 21 40Q27 23 42 29C54 7 81 19 80 42C102 42 102 73 79 73Z', edge, 1.2);
  cut(c, 'M23 66C3 66 3 41 22 41Q27 26 42 30C53 10 79 19 79 43Q94 43 94 56C94 71 40 61 23 66Z', hue, .3);
}

function rain(c) {
  place(c,50,36,91,() => cloud(c,sky,water));
  for (const [x,y] of [[21,64],[51,62],[81,64],[36,76],[66,76]]) {
    cut(c,`M${x+3} ${y} q-13 14 -5 16 q7 1 5 -16Z`,water,.58);
  }
}

function snow(c) {
  for (let i = 0; i < 6; i++) {
    place(c,50,50,100,() => {
      cut(c,'M48 52L48 35L33 24L35 20L48 29V21L39 13L42 10L48 15V5H52V15L58 10L61 13L52 21V29L65 20L67 24L52 35V52Z', '#5e94ac', .85);
      cut(c,'M48 52L48 35L33 24L35 20L50 32L50 52Z', '#bae0e5', .24);
    },i*Math.PI/3);
  }
  oval(c,50,50,7,7,foam,.82);
}

function wind(c) {
  cut(c, 'M5 45Q35 37 66 39C85 39 93 18 78 13C70 11 65 15 64 22C63 10 70 5 79 7C103 12 94 46 68 46Z', water,1.1);
  cut(c, 'M14 55L67 53C97 50 97 83 78 84Q65 84 65 72Q70 83 81 77C91 71 84 59 68 60Z', '#618996',1.1);
  cut(c, 'M21 34L41 30C53 26 44 16 39 23C45 8 69 32 42 34Z', '#809ea2', .84);
  place(c,30,74,32,leaf,1.01);
  place(c,48,80,18,leaf,1.6);
}

function lightning(c) {
  place(c,50,35,89,()=> cloud(c,slate,'#405b6c'));
  cut(c,'M52 41L69 43L55 61H66L32 95L43 69H31Z',straw,1.45);
}

export function rainbow(c, withClouds = true) {
  const colors = ['#c56548','#df9851','#e8c664','#91a866','#5693a2','#58628a','#8a678d'];
  const radius = withClouds ? 43 : 46;
  const width = withClouds ? 4 : 4.5;
  for (let i=0; i<colors.length; i++) {
    const r=radius-width*i, a=r-width-.36;
    cut(c,`M${50-r} 70 A${r} ${r} 0 0 1 ${50+r} 70 L${50+a} 70 A${a} ${a} 0 0 0 ${50-a} 70Z`, colors[i],.58);
  }
  if (!withClouds) return;
  place(c,20,70,36,cloud);
  place(c,80,69,35,cloud);
}

export function tree(c) {
  cut(c,'M48 66Q41 76 28 67Q7 65 10 46Q5 32 25 24Q26 5 46 8Q64 1 73 21Q91 20 88 39Q99 61 75 65Q68 74 48 66Z',deep,1.25);
  cut(c,'M20 60Q8 58 11 42Q8 28 25 25Q30 5 46 8Q65 1 71 22Q74 38 63 41Q71 62 52 55Q40 68 20 60Z',green,.5);
  cut(c,'M16 45Q10 33 26 26Q31 7 47 8Q63 7 64 26Q48 18 42 37Q31 33 16 45Z',moss,.5);
  cut(c,'M40 95Q46 81 46 62L24 40L44 53L42 30L50 46L61 25L54 55L77 42L54 63Q53 87 61 95Z',wood,1);
  cut(c,'M48 87L49 55L53 64Q52 84 57 93H50Z','#664834',.18);
}

export function flower(c) {
  cut(c,'M49 94Q51 54 42 32H47Q54 47 53 94Z',deep,.8);
  cut(c,'M52 81Q50 56 86 51Q80 77 52 81Z',green);
  cut(c,'M50 87Q19 90 13 64Q39 65 50 87Z',moss);
  line(c, 'M52 81L74 60 M48 86L24 70',deep,1);
  for (let i=0;i<7;i++) {
    place(c,46,32,100,() => oval(c,50,34,10,13,i%2 ? '#cf795d' : '#c76554',.75),i*Math.PI*2/7);
  }
  oval(c,46,32,11,11,straw,1.1);
  oval(c,43,29,5,4,'#f6d88a',.17);
}

function grass(c) {
  cut(c,'M20 88Q21 62 6 43Q26 53 31 69Q29 34 12 24Q36 24 45 66Q48 25 57 12Q54 43 57 64Q63 30 86 23Q71 38 72 71Q76 55 95 50Q81 67 80 88Z',deep,1.2);
  cut(c,'M27 88Q28 71 12 49Q31 56 38 79Q42 50 30 30Q52 45 50 73Q54 43 69 35Q61 53 60 82Q66 75 86 66Q73 75 72 88Z',green,.76);
  cut(c, 'M42 88Q40 75 36 69Q46 71 49 85Q50 71 60 62Q55 73 56 88Z',moss,.54);
}

export function leaf(c) {
  cut(c,'M19 79C3 39 41 21 89 8C90 48 73 91 19 79Z',deep,1.23);
  cut(c,'M19 79C3 39 41 21 89 8Q47 45 19 79Z',moss,.45);
  cut(c,'M9 90Q52 35 89 8Q60 40 13 94Z',green,.64);
  line(c,'M33 66L27 44 M49 48L47 28 M36 65L65 65 M58 43L78 41','#bbca7d',1.3);
}

function rock(c) {
  cut(c,'M5 61L25 27L61 17L90 37L96 71L77 84L21 81Z','#758389',1.35);
  cut(c,'M25 27L61 17L87 35L54 44L5 61Z','#a8b2af',.28);
  cut(c,'M5 61L54 44L42 82L21 81Z','#8c999c',.25);
  cut(c,'M77 84L90 37L96 71Z','#52666b',.35);
}

function dirt(c) {
  cut(c,'M5 78Q7 67 20 66Q24 53 34 52C39 31 66 28 73 51Q84 57 84 68Q94 70 95 78Z','#875633',1.24);
  cut(c,'M6 77Q7 67 20 66Q24 53 34 52C39 32 62 27 73 51Q48 53 42 66Q16 67 6 77Z','#ad7749',.36);
  for (const [x,y,w] of [[19,84,5],[45,49,3],[30,61,2.7],[56,69,4],[75,61,3],[87,86,4],[69,75,2.2],[34,82,2]]) {
    oval(c,x,y,w,w*.67,x%2?'#bc8854':'#6b4c34',.42,-.3);
  }
  place(c,57,29,25,leaf,.17);
  place(c,44,31,21,leaf,-1.1);
  line(c,'M50 43L50 35',deep,1.7);
}

function sand(c) {
  cut(c,'M4 78Q12 65 23 67Q37 52 52 61Q70 58 72 73Q89 70 96 85H4Z','#d6a969',1.24);
  cut(c,'M14 70L21 67V37H16V22H25V27H32V22H40V27H47V22H56V37H51V67L59 70Z','#e1b473',.92);
  cut(c,'M16 22H25V27H32V22H40V27H47V22H56V36H16Z','#f0c985',.6);
  cut(c,'M29 68V54Q36 44 43 54V68Z','#9d7048',.41);
  cut(c,'M65 38H95L89 70H71Z',clay,.98);
  rect(c,63,36,34,5,1.5,'#df8663',.63);
  line(c, 'M66 39C55 4 104 4 93 39','#4d8589',2.7);
  cut(c,'M23 77Q32 65 51 70Q63 56 79 69Q87 73 94 79Z','#f0c884',.8);
  for (const [x,y] of [[23,81],[59,74],[43,78],[65,70],[79,81]]) oval(c,x,y,1.35,.94,'#bd884f',.07);
}

function pine(c, hue = deep) {
  rect(c,46,67,8,31,1,wood,.8);
  cut(c,'M50 2L70 35H63L81 60H71L93 89H7L29 60H19L37 35H30Z',hue,1.1);
  cut(c,'M50 2V89H7L29 60H19L37 35H30Z',hue===deep?'#5b8660':'#90a55e',.29);
}

function hills(c) {
  oval(c,66,27,12,12,straw,1);
  cut(c,'M6 54Q21 15 56 43Q71 30 94 46L94 55Z',green,.84);
  cut(c,'M6 51Q48 56 86 34L94 51V64H6Z',moss,.82);
}

function river(c) {
  hills(c);
  cut(c,'M6 50H94V88H6Z',pale,.8);
  cut(c,'M56 49C36 58 82 57 78 67C74 75 32 76 74 88H14C16 70 65 75 60 68C57 63 19 60 51 49Z',water,1);
  cut(c,'M56 49C36 58 82 57 78 67Q75 72 61 74C91 57 27 65 55 49Z',sky,.36);
  line(c,'M26 82Q35 79 44 79M42 62L49 63','#a6c7c7',1.4);
  place(c,18,40,28,pine);
  place(c,29,45,21,pine);
  place(c,86,66,25,pine);
}

function lake(c) {
  hills(c);
  cut(c,'M6 49H94C93 80 66 85 47 85C19 85 8 75 6 49Z',water,1.25);
  cut(c,'M9 49H92Q75 69 43 68Q15 68 9 49Z',sky,.3);
  cut(c,'M4 47L41 53L4 57ZM97 46L76 54L97 57Z',green,.85);
  line(c, 'M57 55H74M63 59H70M52 65H66M27 73H44','#e5dfc3',1.55);
  place(c,17,35,34,pine);
  place(c,87,39,23,pine);
  place(c,22,77,21,grass);
}

function ocean(c) {
  oval(c,69,30,14,14,straw,.85);
  cut(c,'M4 37Q22 31 50 38Q70 42 96 35V63H4Z', sky, 1.1);
  cut(c,'M4 51Q17 40 29 47T53 46Q62 57 75 49Q90 43 96 49V71H4Z',foam,.7);
  cut(c,'M4 54Q17 43 29 50T53 49Q62 60 75 52Q90 46 96 52V73H4Z',water,.4);
  cut(c,'M4 68Q19 76 40 63Q55 73 76 61Q88 72 96 66V79Q59 89 4 80Z','#3a7077',1.1);
  line(c,'M14 76Q25 78 36 72M56 73Q66 72 74 68','#9ac3c3',1.4);
}

function mountain(c) {
  cut(c,'M35 83L69 22L97 83Z',slate,1.1);
  cut(c,'M57 43L69 22L80 45L72 40L68 45L63 39Z',foam,.51);
  cut(c,'M3 83L42 9L82 83Z','#829a9c',1.32);
  cut(c,'M42 9L82 83H58L45 57L48 46L39 34Z','#537582',.6);
  cut(c,'M42 9L59 41L48 36L43 46L36 34L27 38Z',foam,.61);
  cut(c,'M3 83Q30 66 57 77Q82 67 97 72V89H3Z',green,1);
}

function forest(c) {
  cut(c,'M3 91Q51 76 97 91Z',moss,.75);
  for (const [x,y,size,hue] of [[50,41,77,green],[29,57,66,deep],[68,53,64,deep],[49,66,58,green],[83,72,39,green],[19,72,46,green]]) {
    c.save();c.translate(x,y);c.scale(size*.006,size*.01);c.translate(-50,-50);
    pine(c,hue);
    c.restore();
  }
}

function seed(c) {
  line(c,'M47 67Q39 75 32 89M40 77L28 80M47 71Q62 80 56 94M56 83L69 86','#ae8050',2);
  oval(c,48,63,29,16,'#835734',1.08,-.33);
  cut(c,'M43 61Q48 41 45 27L49 25Q57 57 50 66Z',green,.9);
  cut(c,'M46 34Q16 39 13 12Q35 7 46 34Z',moss,.85);
  cut(c,'M48 34Q47 5 84 7Q77 36 48 34Z',green,1);
  line(c,'M21 17L47 34L73 14',deep,1.2);
  cut(c,'M21 66Q32 53 52 58L62 51L74 52Q77 71 54 77Q28 91 21 66Z','#af7849',1.1);
  line(c,'M29 69Q34 77 51 69','#d8b076',2.1);
}

function branch(c) {
  cut(c,'M6 84Q49 56 84 17L64 46L91 42L60 51Q32 82 12 91Z',wood,1.15);
  cut(c,'M33 70L29 26L38 61L46 35L42 68Z',wood,.75);
  for (const [x,y,size,a] of [[23,25,27,-1.54],[40,28,31,-.26],[78,20,35,.13],[82,52,27,1.32],[48,63,23,1.54]]) {
    place(c,x,y,size,leaf,a);
  }
}

const pictures = { sun, rain, snow, wind, cloud, lightning, rainbow, tree, flower, grass, leaf, rock,
  dirt, sand, river, lake, ocean, mountain, forest, seed, branch };

export function natureWord(c, word) {
  pictures[word](c);
}
