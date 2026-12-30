import { cut, oval, rect, line, place } from './paper.js';
import { object } from './objects.js';

const leaf = '#6f915a', sage = '#9eae62', deep = '#507651';
const cream = '#faedce', brown = '#865232';

function sprig(c) {
  cut(c, 'M47 34Q52 23 47 10L51 9Q56 23 51 34Z', brown, .65);
  cut(c, 'M51 24Q48 4 23 8Q31 28 51 24Z', leaf, 1.1);
  line(c, 'M50 23Q40 16 31 13', '#acb978', .95);
}

function cob(c) {
  cut(c, 'M50 6Q67 6 70 41L70 68Q68 86 50 86Q31 86 30 68L30 41Q33 6 50 6Z', '#d59539', 1.15);
  for (let row = 0; row < 6; row++) {
    const width = [6,7.7,8.8,9,9.3,9.4][row];
    for (let j = 0; j < 4; j++) {
      const y = 11 + row*9 + (j===0 || j===3 ? 2 : 0);
      rect(c, 50+(j-2)*width+.5, y, width-1, 8, 2.7, j<2 ? '#f5cf64' : '#f3be49', .27);
    }
  }
  cut(c, 'M48 86Q23 75 20 38Q20 26 14 18Q33 31 44 58L56 84Z', sage);
  cut(c, 'M43 79Q45 58 65 48Q75 43 83 28Q84 67 59 82L57 94H44Z', leaf, 1.15);
  line(c, 'M50 83Q63 64 72 51', '#a7b977', 1.4);
}

function peas(c) {
  cut(c, 'M5 71Q14 67 16 58Q24 40 48 38Q70 37 77 24L83 30Q85 56 61 67Q38 77 5 71Z', deep, 1.3);
  cut(c, 'M7 71Q29 38 50 43Q71 41 82 27Q66 60 7 71Z', '#bdce83', .4);
  const green = ['#85ac61', '#9abf6d', '#91b967', '#8ba756'];
  for (const [i, [x,y,r]] of [[23,60,7.5],[38,54,9],[55,47,9],[70,39,7.5]].entries()) {
    oval(c,x,y,r,r,green[i],.9);
    oval(c,x-r*.32,y-r*.37,r*.25,r*.17,'#bdcf7f',.15,-.65);
  }
  cut(c, 'M5 71Q54 65 82 26Q86 44 69 62C55 78 28 81 5 71Z', leaf, 1.1);
  cut(c, 'M68 21Q80 26 83 13Q83 23 94 25L85 28L80 40L76 27Z', deep, .6);
  line(c, 'M84 25C99 19 94 7 89 12Q86 16 90 16', deep, 1.5);
}

function potato(c) {
  cut(c, 'M12 46C17 29 34 32 45 23C59 12 78 15 87 30C99 51 86 72 67 73C53 74 37 90 20 77C11 70 7 59 12 46Z', '#ba8851', 1.25);
  cut(c, 'M13 46C18 29 34 33 45 24C59 14 76 15 83 28C93 46 70 61 53 62C38 63 26 78 16 68Q8 58 13 46Z', '#d5a96c', .3);
  for (const [x,y] of [[22,56],[34,41],[50,48],[60,28],[74,37],[69,61],[36,71]]) {
    oval(c,x,y,2.3,1.3,'#916236',.08,-.5);
    oval(c,x-4,y+4,.9,.7,'#a57846',.03);
  }
}

function tomato(c) {
  cut(c, 'M50 27C23 15 6 35 12 60C17 83 38 94 51 88C70 94 90 74 90 51C90 28 72 16 50 27Z', '#c7523e', 1.4);
  cut(c, 'M50 29Q36 49 47 84Q26 67 33 40Q36 31 50 29Z', '#d85f47', .15);
  cut(c, 'M50 28L28 22L40 33L22 41L45 37L53 51L57 35L80 39L63 30L71 20L55 26Q61 10 53 8L50 11Q55 14 50 28Z', deep, 1.1);
}

function bread(c) {
  cut(c, 'M6 46Q2 21 37 15H63Q89 17 95 40L90 71L62 85H15Z', '#af6d36', 1.3);
  cut(c, 'M6 42Q3 19 37 15H63Q91 17 95 40L65 54Q54 31 6 42Z', '#d79a50', .25);
  cut(c, 'M35 16L41 15Q57 19 62 33Q51 22 35 16Z M50 15H56Q74 17 79 30Q66 19 50 15Z', cream, .2);
  cut(c, 'M10 54C-1 40 14 26 36 26C61 26 75 43 63 54V81Q63 87 57 87H16Q10 87 10 81Z', '#bb7837');
  cut(c, 'M14 53C3 40 19 30 36 30C57 30 70 43 59 53V80Q59 83 56 83H17Q14 83 14 80Z', cream, .35);
  for (const [x,y,r] of [[21,45,2],[41,40,1.5],[33,54,2.3],[52,62,2],[24,68,2],[39,74,1]]) oval(c,x,y,r,r,'#e7cb9b',.1);
}

function milk(c) {
  cut(c, 'M35 13H65V28C65 40 77 43 77 57V86Q77 94 69 94H31Q23 94 23 86V57C23 43 35 40 35 28Z', '#96b5ba', 1.4);
  cut(c, 'M38 29H62C62 41 74 45 74 57V85Q74 91 68 91H32Q26 91 26 85V57C26 45 38 41 38 29Z', '#fff8e6', .3);
  rect(c, 32, 7, 36, 12, 3, '#587e90', .9);
  line(c,'M39 10V16M45 10V16M51 10V16M57 10V16M63 10V16','#93b6bb',1.4);
  oval(c, 50, 63, 16, 16, '#88a9b6', .6);
  cut(c, 'M50 52C48 56 43 61 43 66A7 7 0 0 0 57 66Q57 61 50 52Z', '#fff8e6', .55);
}

function citrus(c, rind, pulp) {
  oval(c, 50, 50, 42, 42, rind, 1.2);
  oval(c, 50, 50, 36, 36, cream, .45);
  // Eight separate wedges leave natural pith between the cut surfaces.
  for (let i=0; i<8; ++i) {
    place(c,50,50,100,() => cut(c,'M51.5 46L51.5 20 Q52 16 56 18 Q65 19 71 25 Q73 27 70 30 L54 47Z',pulp,.23),i*Math.PI/4);
  }
}

function juice(c) {
  cut(c, 'M19 30H76L69 88Q69 94 64 94H31Q26 94 26 88Z', '#98bcbf', 1.1);
  cut(c, 'M22 33H73L66 88Q66 91 62 91H33Q29 91 29 88Z', '#e5ead4', .16);
  line(c, 'M43 66L55 12L73 6', '#b85944', 4);
  cut(c, 'M24 43H71L66 88H30Z', '#eaa448', .38);
  line(c, 'M31 47L35 81', '#f5c979', 3);
  place(c, 73, 35, 41, () => citrus(c,'#df8834','#eda745'));
}

function egg(c) {
  cut(c, 'M35 11C19 11 6 43 6 64C6 96 64 96 64 64C64 43 51 11 35 11Z','#cf9d70',1.2);
  cut(c, 'M66 20C50 20 37 48 37 65C37 100 95 100 95 65C95 48 82 20 66 20Z', '#fff8e3', 1.3);
  oval(c,66,62,18,18,'#e9aa3d',.8);
}

function cake(c) {
  cut(c, 'M10 56L76 41L91 49V81H10Z', '#854b36', 1.3);
  rect(c,10,57,81,7,0,'#edc788',.28);
  rect(c,10,70,81,6,0,'#f7dfb8',.28);
  cut(c, 'M10 49L72 31Q89 36 91 49V56Q86 60 81 56Q75 49 70 56Q64 64 60 56Q54 49 49 56Q44 62 38 56Q33 49 27 56Q24 62 18 56L10 56Z', '#f8ead3', .8);
  cut(c, 'M59 39C49 30 54 20 64 23C74 19 81 31 71 39Q64 43 59 39Z', '#b64744', .85);
  line(c,'M64 25Q65 15 75 10',deep,1.8);
}

// A grape beside the vine distinguishes it from the much larger plum.
function grape(c) {
  line(c,'M42 8Q30 17 34 41M34 28L16 38M34 30L50 34',brown,2.7);
  cut(c,'M33 23Q44 7 56 9L54 14Q67 11 72 19L65 23Q75 28 71 33L58 29L55 35Q51 26 33 23Z',leaf,.91);
  line(c,'M35 23Q52 17 60 22',deep,1.2);
  const hues = ['#735282', '#634671', '#86618b'];
  for (const [x, y, i] of [[30,75,1],[19,59,0],[40,57,1],[49,38,2],[17,39,1],[32,51,2],[32,33,0]]) {
    oval(c,x,y,11.4,12.6,hues[i],.85);
    oval(c,x-4,y-5,2.27,3.47,'#b899b9',.12,.63);
  }
  place(c,73,71,51,ctx => object(ctx,'grape'),.57);
}

function fruit(c, word) {
  if (word === 'kiwi') {
    oval(c,40,46,30,38,'#906441',1.3,.45);
    oval(c,62,60,33,32,'#754f31',1.12);
    oval(c,62,60,30,29,'#93b052',.52);
    oval(c,62,60,9,10,'#efe6a9',.35);
    for (let i=0;i<16;i++) {
      const a = i*Math.PI/8;
      oval(c,62+Math.cos(a)*15,60+Math.sin(a)*15,2.2,1.15,'#49412e',.1,a);
    }
    return;
  }
  if (word === 'lemon') {
    cut(c,'M7 52Q5 48 11 45Q16 44 19 39C34 13 77 17 84 42Q86 46 90 47Q99 51 92 57L86 59C70 91 25 87 16 58Q8 58 7 52Z','#e9bd41',1.35);
    cut(c, 'M23 43C36 20 70 24 77 36Q49 30 23 43Z', '#f5d85b',.2);
    cut(c, 'M20 38Q18 4 55 11Q47 34 20 38Z', leaf,.8);
    line(c,'M20 38L44 19',deep,1);
    return;
  }
  if (word === 'lime') {
    oval(c,40,45,38,30,'#658b3d',1.2,-.72);
    place(c,62,59,78,()=> citrus(c,'#507d41','#b7c965'));
    return;
  }
  if (word === 'apricot') {
    oval(c,38,46,31,33,'#e6944b',1.3,-.1);
    line(c,'M32 15Q47 29 38 44','#bd6534',1.3);
    cut(c,'M33 17Q16 20 11 5Q29 1 33 17Z',leaf,.8);
    oval(c,63,61,30,31,'#d67840',1.25);
    oval(c,62,60,27,29,'#f4b762',.45);
    cut(c,'M63 41Q84 63 63 79Q42 66 63 41Z','#aa633b',.75);
    line(c,'M63 45Q52 63 63 75','#d28b54',1.3);
    return;
  }
  if (word === 'plum') {
    cut(c,'M50 28C67 13 86 30 83 53C81 74 69 92 50 92C29 92 16 74 16 51C16 31 34 15 50 28Z','#704266',1.3);
    cut(c,'M50 28Q65 65 41 86Q22 75 21 53Q20 19 50 28Z','#8c5b83',.3);
    sprig(c);
  }
}

function cabbage(c) {
  oval(c,50,50,36,37,'#bdc97f',1.25);
  cut(c,'M27 32Q50 9 72 32Q48 31 41 61Z','#dae098',.54);
  cut(c,'M12 73Q18 52 8 42Q3 28 19 33C48 34 63 70 54 88Q27 96 12 73Z',leaf,.92);
  cut(c,'M33 77C49 42 70 27 87 29Q99 32 90 47L90 65C84 84 62 93 46 89Q28 87 33 77Z','#84a65f',1.1);
  line(c,'M41 85Q57 65 76 43 M54 69L56 54 M60 61L76 60 M33 72Q25 49 18 43','#c4d290',2);
}

function lettuce(c) {
  cut(c,'M47 92L22 69Q1 64 12 49Q1 34 18 29Q13 14 31 17Q36 1 49 12Q60 3 67 17Q88 11 83 31Q100 38 89 52Q96 65 75 71L57 92Z',deep,1.3);
  cut(c, 'M50 91L29 67Q17 59 28 47Q17 38 32 33Q26 22 43 23Q53 13 61 25Q76 22 72 36Q85 42 73 53Q81 60 65 73L57 92Z',sage,.85);
  cut(c, 'M47 90Q47 65 38 54L50 65L51 33L54 61L64 50L56 73L57 93L47 94Z','#e1d99c',.35);
}

function bulb(c, word) {
  if (word === 'radish') {
    for (const i of [-1,0,1]) {
      c.save(); c.translate(50,42); c.rotate(i*.83);
      cut(c,'M0 4Q-3 -15 -9 -18Q-16 -37 -2 -37Q13 -35 9 -20Q3 -15 0 4Z',i===0?sage:leaf,.85);
      c.restore();
    }
    oval(c,50,59,28,26,'#bf4651',1.27);
    cut(c,'M24 69Q44 76 68 64Q76 60 78 58Q78 78 57 85Q50 94 62 95Q49 97 46 85Q30 84 24 69Z','#fff2d7',.34);
    return;
  }
  if (word === 'garlic') {
    cut(c,'M28 8L44 10Q41 27 54 32C84 42 71 89 41 85Q11 91 5 63Q2 43 21 35Q34 30 28 8Z','#c8b795',1.2);
    cut(c,'M31 9Q35 27 25 38Q2 72 31 85Q16 71 36 37L37 9Z','#f8e8c8',.74);
    cut(c,'M39 10Q35 28 44 36C62 52 70 76 45 85Q57 71 39 42Z','#ebe1c9',.68);
    cut(c,'M38 29C13 58 24 86 37 86Q54 89 51 62Q50 44 38 29Z','#fff5de',.77);
    line(c,'M34 85L29 90M38 85V92M42 85L46 90',brown,1.18);
    cut(c,'M86 48C87 66 96 70 93 80Q88 96 67 87C55 80 60 66 72 63Q81 60 86 48Z','#d2be99',1.23);
    cut(c,'M86 50Q83 59 72 66C60 76 69 92 82 87Q91 85 90 76Z','#fff3d4',.62);
    return;
  }
  line(c,'M50 80L36 92M50 80V95M50 80L65 91',brown,1.6);
  cut(c, 'M42 9L56 7C51 34 86 32 86 59C86 95 14 95 14 59C14 30 48 33 42 9Z','#bc7841',1.35);
  cut(c,'M44 8Q48 24 37 33C16 53 18 76 45 85Q35 53 46 35Q50 22 48 8Z','#e6b968',.52);
  cut(c,'M52 8Q50 27 63 37Q86 67 55 84Q65 64 52 31Z','#d99b53',.5);
}

const pictures = { corn: c => place(c,50,50,99,cob,.39), peas, potato, tomato, bread, grape,
  milk, juice, egg, cake, cabbage, lettuce };

export function foodWord(c, word) {
  if (pictures[word]) return pictures[word](c);
  if (['lime','lemon','apricot','plum','kiwi'].includes(word)) return fruit(c,word);
  if (['radish','onion','garlic'].includes(word)) return bulb(c,word);
  object(c,word);
}
