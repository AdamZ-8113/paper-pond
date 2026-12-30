// Faces and clothing are shared with verb and sentence illustrations.
// Every face has a consistent eye line and mouth position for posing props.
import { cut, oval, rect, line, place } from './paper.js';
import { flower } from './words-nature.js';

const ink = '#352a25', white = '#fff5de', red = '#bb5e49', green = '#54836c';
const blue = '#4e788d', navy = '#355265', honey = '#dfa84c', lilac = '#967896';
const dark = '#42342c', black = '#332c29', brown = '#77472e', copper = '#ac6035';
const blond = '#cc9147', silver = '#c5bfaf';

// Skin and a slightly deeper tone for a folded nose or the inside of an ear.
const peach = ['#efc5a7', '#d59a75'], gold = ['#d39968', '#b07445'];
const tan = ['#dfab7c', '#c3875d'], bronze = ['#b8744b', '#945536'];
const umber = ['#995f41', '#78402c'], blush = ['#e4af90', '#c58665'];

function person([skin, shade], hair, style, shirt, details = {}) {
  return { skin, shade, hair, style, shirt, ...details };
}

// A recurring group of children helps identify who is doing each action.
export const kids = {
  boy: person(tan, brown, 'crop', blue, { clothes: 'stripes' }),
  girl: person(umber, black, 'puffs', honey, { clothes: 'overalls' }),
  sibling: person(peach, copper, 'braids', green, { freckles: true, clothes: 'collar' }),
  reader: person(gold, dark, 'straight', red, { glasses: true, clothes: 'overalls' }),
  toddler: person(blush, blond, 'curl', '#608e87', { clothes: 'overalls' }),
  curly: person(bronze, black, 'curly', green, { clothes: 'stripes' }),
  bob: person(tan, black, 'bob', lilac, { clothes: 'collar' })
};

const mother = person(blush, brown, 'long', '#8d738b', { clothes: 'v' });
const father = person(bronze, dark, 'curly', green, { beard: true, clothes: 'collar' });
const family = {
  mom: mother, mother, dad: father, father,
  sister: kids.sibling, brother: kids.reader, cousin: kids.curly,
  grandma: person(peach, silver, 'bun', red, { glasses: true, clothes: 'cardigan' }),
  grandpa: person(umber, silver, 'bald', '#7e9566', { glasses: true, moustache: true, clothes: 'vest' }),
  aunt: person(umber, dark, 'coils', '#cd7f55', { earrings: true, clothes: 'v' }),
  uncle: person(peach, copper, 'side', '#47817e', { beard: true, clothes: 'stripes' }),
  boy: kids.boy, girl: kids.girl, child: kids.toddler,
  teacher: person(tan, black, 'bob', blue, { glasses: true, clothes: 'cardigan' }),
  neighbor: person(bronze, dark, 'bun', '#b87671', { clothes: 'v' }),
  doctor: person(gold, black, 'side', '#faf0db', { clothes: 'lab' }),
  nurse: person(peach, copper, 'bun', '#408781', { freckles: true, clothes: 'scrubs' }),
  firefighter: person(umber, black, 'crop', '#9e6239', { hat: 'helmet', clothes: 'coat' }),
  police: person(blush, brown, 'long', blue, { hat: 'police', clothes: 'uniform' }),
  mailman: person(tan, dark, 'crop', blue, { hat: 'post', clothes: 'collar', moustache: true }),
  chef: person(bronze, dark, 'curly', white, { hat: 'chef', clothes: 'apron' }),
  farmer: person(peach, blond, 'braids', red, { freckles: true, hat: 'straw', clothes: 'overalls' })
};

function backHair(c, p) {
  const h = p.hair;
  switch (p.style) {
    case 'coils':
      for (let i = 0; i < 15; ++i) {
        const a = i * Math.PI * 2 / 15;
        if (Math.sin(a) > .88) continue;
        oval(c, 50 + 32 * Math.cos(a), 45 + 28 * Math.sin(a), 12, 13, h, .67);
      }
      oval(c, 50, 46, 39, 34, h, .45);
      break;
    case 'puffs':
      for (const x of [20, 80]) {
        for (let i = 0; i < 7; ++i) {
          const a = i * Math.PI * 2 / 7;
          oval(c, x + 8 * Math.cos(a), 20 + 8 * Math.sin(a), 8.4, 8.4, h, .62);
        }
        oval(c, x, 20, 11, 11, h, .35);
        oval(c, x + (x < 50 ? 5 : -5), 28, 8, 3, honey, .73, x < 50 ? -.68 : .68);
      }
      break;
    case 'braids':
      for (const x of [22, 78]) {
        for (let i = 0; i < 4; ++i) {
          oval(c, x + (i % 2 ? 1 : -1), 54 + 6 * i, 6, 7, h, .69, i % 2 ? -.56 : .56);
        }
        cut(c, `M${x} 76l-6 11q5 3 13 0Z`, h, .77);
        rect(c, x - 4.4, 74, 9.3, 4.2, 1.8, '#d8a74e', .55);
      }
      break;
    case 'bob':
      cut(c, 'M16 67Q10 13 51 13Q88 13 84 67Q72 76 52 73Q29 75 16 67Z', h, 1.02);
      break;
    case 'long':
      cut(c, 'M8 74C23 63 4 12 52 12C91 12 78 60 92 73Q86 83 65 82L52 68L36 82Q16 82 8 74Z', h, 1.03);
      break;
    case 'bun':
      oval(c, 61, 19, 19.7, 16, h, .92);
      oval(c, 50, 41, 33, 26, h, .7);
      break;
    case 'bald':
      cut(c, 'M23 57Q11 32 29 27L72 27Q88 33 77 57Z', h, .72);
      break;
  }
}

function frontHair(c, p) {
  const h = p.hair;
  switch (p.style) {
    case 'bald':
      cut(c, 'M18 50Q16 34 28 29Q21 33 25 50Z M82 50Q84 34 72 29Q79 33 75 50Z', h, .74);
      break;
    case 'curl':
      cut(c, 'M19 45Q14 12 57 17Q83 18 80 46Q75 32 64 32Q44 42 40 30Q21 31 19 45Z', h, .94);
      cut(c, 'M50 28Q34 6 56 8Q67 10 62 19Q58 23 53 17Q58 18 58 13Q48 10 50 28Z', h, .71);
      break;
    case 'curly':
      oval(c, 50, 31, 31.8, 16.5, h, .76);
      for (const [x, y, r] of [[24,36,9],[30,23,9],[41,18,9],[51,22,12],[63,20,9],[73,27,9],[76,37,8],[62,32,8],[40,31,9]]) {
        oval(c, x, y, r, r, h, .52);
      }
      break;
    case 'bob':
      cut(c, 'M19 51Q13 16 50 14Q90 16 81 53L72 36L72 41L62 40L59 30L57 41H28L26 33Z', h, .84);
      break;
    case 'puffs': case 'coils':
      cut(c, 'M19 49Q13 20 33 16Q44 12 50 17Q60 10 75 22Q84 29 81 48Q67 44 64 33Q50 42 34 31Q27 44 19 49Z', h, .97);
      break;
    case 'braids':
      cut(c, 'M19 50Q11 17 44 14L51 17Q63 8 75 25Q83 30 81 49Q68 40 54 24Q38 43 19 50Z', h, .96);
      break;
    case 'crop':
      cut(c, 'M19 49Q12 31 22 22L17 20Q23 14 35 16L34 10Q44 10 51 15Q64 10 77 21L72 22Q87 32 80 49L73 35Q64 38 53 31Q45 38 35 38L38 34Q24 35 19 49Z', h, .96);
      break;
    case 'straight':
      cut(c, 'M19 51Q9 24 36 14Q65 4 76 24Q87 34 81 49L76 41H67L64 33L62 41L40 40L37 35L36 40H25Z', h, .96);
      break;
    case 'side':
      cut(c, 'M19 51Q10 30 27 20L22 15Q45 8 64 18Q87 19 80 49L74 44Q74 34 65 29Q55 38 25 37L24 49Z', h, 1.02);
      break;
    case 'long': case 'bun':
      cut(c, 'M19 47Q10 13 54 13Q86 13 81 49Q67 43 61 26Q54 40 19 47Z', h, 1.02);
      break;
  }
}

function expression(c, p, mood, look) {
  const mouth = p.shade === '#78402c' ? '#43281e' : '#824732';
  c.save();
  c.translate(look, 0);
  for (const x of [38, 62]) {
    if (mood === 'sleep' || mood === 'cry' || mood === 'down') {
      line(c, `M${x-4} 53q4 4 8 0`, ink, 1.7);
    } else if (mood === 'laugh') {
      line(c, `M${x-4} 54q4 -5 8 0`, ink, 1.78);
    } else {
      oval(c, x, 53, 2.24, 2.51, ink, .22);
    }
    if (p.freckles) {
      for (const [dx, dy] of [[-3,0],[0,2],[3,-.5]]) oval(c, x + dx, 59 + dy, .9, .9, '#a4653e', .03);
    }
    if (p.glasses) {
      line(c, `M${x-9} 53a9 8.8 0 1 0 18 0a9 8.8 0 1 0 -18 0Z`, '#43382f', 1.82);
    }
  }
  if (p.glasses) line(c, 'M47 52Q50 49 53 52M29 52H23M71 52H77', '#43382f', 1.82);
  cut(c, 'M50 53Q51 58 53 59Q51 61 47 59Z', p.shade, .16);
  if (p.moustache) cut(c, 'M50 61Q39 61 37 68Q47 69 50 65Q55 70 63 68Q61 62 50 61Z', p.hair, .62);
  switch (mood) {
    case 'sleep':
      line(c, 'M46 65Q50 67 54 65', mouth, 1.36);
      break;
    case 'sing': case 'eat':
      oval(c, 50, 66.5, 4.38, 5.05, '#683427', .27);
      cut(c, 'M46.5 69Q49 66 53.5 69Q50 74 46.5 69Z', '#be745e', .1);
      break;
    case 'laugh':
      cut(c, 'M39 63Q50 65 61 63C60 77 40 77 39 63Z', '#602e26', .27);
      cut(c, 'M40 63Q50 65 60 63L59 66Q49 68 41 66Z', white, .16);
      cut(c, 'M43 71Q50 67 57 71Q50 77 43 71Z', '#c47862', .14);
      break;
    case 'cry':
      line(c, 'M44 68Q50 62 56 68M34 48Q39 48 41 44M66 48Q61 48 59 44', ink, 1.42);
      for (const x of [36, 64]) cut(c, `M${x} 56q-7 10 0 10q7 0 0 -10Z`, '#86bacc', .66);
      break;
    default:
      line(c, p.moustache ? 'M46 69Q50 71 54 69' : p.beard ? 'M43 65Q50 71 57 65' : 'M43 64Q50 70 57 64', p.beard ? '#f4cea6' : mouth, 1.66);
  }
  c.restore();
}

function hat(c, kind) {
  switch (kind) {
    case 'chef':
      cut(c, 'M23 34L20 23C3 23 6 -1 25 3Q30 -10 47 -5C57 -15 74 -8 74 2C92 -4 99 20 80 23L77 34Z', white, 1.12);
      rect(c, 20, 28, 60, 10, 2.3, '#ece5d1', .75);
      line(c, 'M36 26L34 17M50 26L50 13M64 26L66 17', '#cfc4b1', 1.58);
      break;
    case 'helmet':
      cut(c, 'M15 34Q14 7 45 7L50 3L55 7Q87 7 85 34Z', red, 1);
      cut(c, 'M39 31Q37 14 50 3Q62 14 61 31Z', '#933d30', .48);
      rect(c, 5, 32, 90, 6, 2, '#9d4733', .96);
      cut(c, 'M38 13L50 11L62 13L61 26Q50 37 39 26Z', '#f2c264', .87);
      cut(c, 'M51 14Q61 23 52 28Q52 24 49 22Q47 25 48 28Q40 25 44 18L46 21Z', red, .34);
      break;
    case 'post':
      cut(c, 'M17 34Q17 6 50 6Q82 6 83 34Z', blue, 1);
      rect(c, 35, 14, 29, 16, 1.9, white, .67);
      line(c, 'M35 15L49 24L63 15', navy, 1.44);
      cut(c, 'M16 33Q50 29 84 33Q69 45 50 45Q29 45 16 33Z', navy, .88);
      break;
    case 'police':
      cut(c, 'M16 35L8 19L50 4L92 19L84 35Z', navy, 1.12);
      rect(c, 15, 31, 70, 4.7, .9, honey, .65);
      cut(c, 'M18 35H82Q68 45 50 45Q32 45 18 35Z', '#2e3943', .74);
      shield(c, 50, 21, 10);
      break;
    case 'straw':
      cut(c, 'M19 35L26 15Q31 4 48 7Q69 2 76 18L82 35Z', '#e5b767', 1);
      rect(c, 20, 23, 60, 11, 2, '#915130', .55);
      oval(c, 50, 35, 53, 6, '#ecc982', .88);
      for (const y of [14, 18]) line(c, 'M32 '+y+'h36', '#ce9951', 1.32);
      break;
  }
}

function shield(c, x, y, r) {
  c.save();
  c.translate(x, y);
  c.scale(r / 10, r / 10);
  cut(c, 'M0 -10Q4 -7 10 -8L9 1Q7 7 0 10Q-7 7 -9 1L-10 -8Q-4 -7 0 -10Z', '#edc261', .65);
  cut(c, 'M0 -6L2 -2L6 -2L3 1L4 5L0 3L-4 5L-3 1L-6 -2L-2 -2Z', '#a27229', .2);
  c.restore();
}

// Center and size refer to the full 100-unit drawing, including hair.
// A smile sits 15 units below center. Shift the gaze for three-quarter views.
export function head(c, p, x, y, size, { mood = 'smile', look = 0, tilt = 0 } = {}) {
  place(c, x, y, size, () => {
    backHair(c, p);
    for (const ear of [21, 79]) {
      oval(c, ear, 55, 6.3, 7.3, p.skin, .63);
      oval(c, ear, 55, 3.5, 4.1, p.shade, .26);
      if (p.earrings) oval(c, ear, 63, 3.2, 3.2, honey, .73);
    }
    cut(c, 'M21 47Q20 19 50 19Q80 19 79 47L78 56Q76 80 50 80Q24 80 22 56Z', p.skin, 1);
    frontHair(c, p);
    if (p.beard) {
      cut(c, 'M22 45L31 62Q50 58 69 62L78 45Q82 78 50 82Q18 78 22 45Z', p.hair, .76);
    }
    expression(c, p, mood, look);
    if (p.hat) hat(c, p.hat);
  }, tilt);
}

function collar(c) {
  cut(c, 'M41 59L50 68L39 75L32 62Z M59 59L50 68L61 75L68 62Z', white, .74);
}

function chest(c, p) {
  cut(c, 'M10 86Q12 61 41 59H59Q88 61 90 86Q54 100 10 86Z', p.shirt, 1.18);
  rect(c, 41, 50, 18, 18, 5.2, p.skin, .48);
  switch (p.clothes) {
    case 'v':
      cut(c, 'M37 60L50 74L63 60L58 58H42Z', p.skin, .43);
      line(c, 'M37 61L50 76L63 61', '#e5bd96', 2);
      break;
    case 'overalls':
      cut(c, 'M26 63L33 60Q37 69 37 77H63Q63 69 67 60L74 63Q70 73 72 91Q50 95 28 91Q30 73 26 63Z', blue, .75);
      for (const x of [33, 67]) oval(c, x, 79, 2, 2, '#eca94e', .4);
      cut(c, 'M42 81H58L57 88Q50 93 43 88Z', '#678fa2', .51);
      break;
    case 'stripes':
      cut(c, 'M15 72Q50 79 85 72L88 77Q50 85 12 77Z M11 83Q50 91 89 83L90 86Q50 100 10 86Z', '#f4d79b', .34);
      break;
    case 'collar':
      collar(c);
      for (const y of [78, 86]) oval(c, 50, y, 1.6, 1.6, white, .42);
      break;
    case 'cardigan':
      cut(c, 'M32 61L50 90L68 61L58 60L50 67L42 60Z', white, .57);
      line(c, 'M31 63L50 91L69 63', '#d7a889', 2.8);
      break;
    case 'vest':
      cut(c, 'M33 61Q50 91 67 61L58 60L50 67L42 60Z', white, .57);
      collar(c);
      line(c, 'M16 81Q50 90 84 81', '#5d7751', 2.1);
      break;
    case 'lab':
      cut(c, 'M34 61H43Q50 69 57 61H66L58 92H42Z', blue, .72);
      cut(c, 'M26 64L33 72L29 79L44 92L38 60Z M74 64L67 72L71 79L56 92L62 60Z', '#e7dec6', .68);
      break;
    case 'scrubs':
      cut(c, 'M36 60L50 76L64 60H58L50 65L42 60Z', p.skin, .46);
      line(c, 'M36 61L50 77L64 61', '#245956', 3.7);
      rect(c, 60, 74, 15, 12, 1.62, white, .58);
      line(c, 'M62 80H65L67 76L69 84L71 80H73', green, 1.26);
      rect(c, 65, 72, 5, 3, .6, navy, .35);
      break;
    case 'coat':
      cut(c, 'M13 76Q50 82 87 76L89 83Q50 91 11 83Z', '#f7d073', .53);
      line(c, 'M50 62V92', '#513b31', 4.4);
      rect(c, 26, 58, 48, 11, 2.1, '#694e35', .63);
      break;
    case 'uniform':
      collar(c);
      cut(c, 'M46 68H54L53 73L57 90L50 93L43 90L47 73Z', navy, .52);
      shield(c, 69, 79, 6.88);
      break;
    case 'apron':
      cut(c, 'M42 69H58L61 92Q50 94 39 92Z', '#e5dbc5', .38);
      cut(c, 'M28 59Q50 72 72 59L68 71L54 74L61 84L53 81L49 88L45 74L32 71Z', red, .8);
      for (const x of [36, 64]) for (const y of [78, 86]) oval(c, x, y, 1.55, 1.55, dark, .3);
      break;
  }
}

function stethoscope(c) {
  line(c, 'M31 61Q17 80 34 83Q48 76 36 58M35 82Q39 94 51 88C62 84 53 58 65 58Q77 59 75 75', navy, 2.58);
  line(c, 'M31 61Q22 71 28 78M36 59Q45 71 39 78', '#8b938d', 2.12);
  oval(c, 75, 79, 6.3, 6.3, '#424e52', .85);
  oval(c, 75, 79, 4.4, 4.4, '#b1bbb7', .33);
}

function book(c, p) {
  cut(c, 'M21 68Q37 66 51 73Q62 66 79 68V91L51 95L21 91Z', '#76422b', .88);
  cut(c, 'M24 65Q37 63 51 71Q62 63 76 65V90L51 94L24 90Z', white, .48);
  cut(c, 'M20 69Q35 67 51 74Q64 67 80 69L79 91Q69 90 51 96Q34 90 21 91Z', red, .88);
  line(c, 'M51 75L51 94', '#913d32', 2.66);
  rect(c, 32, 75, 10, 6, .7, '#edcb8b', .44);
  oval(c, 22, 82, 5, 6, p.skin, .74, .27);
  oval(c, 78, 82, 5, 6, p.skin, .74, -.27);
}

function frontProps(c, word, p) {
  switch (word) {
    case 'teacher':
      book(c, p);
      break;
    case 'doctor':
      stethoscope(c);
      break;
    case 'neighbor':
      place(c, 77, 61, 44, flower, .15);
      cut(c, 'M60 73H90L86 93H65Z', '#b15f41', .94);
      rect(c, 58, 72, 34, 6.5, 1, '#d98857', .81);
      oval(c, 88, 86, 5, 6, p.skin, .85, -.57);
      break;
    case 'mailman':
      line(c, 'M20 67L54 89', '#704930', 8.15);
      cut(c, 'M42 77L83 67L88 86L47 96Z', white, 1);
      line(c, 'M42 77L66 84L83 67', '#a87d4f', 1.4);
      oval(c, 86, 80, 5, 6.2, p.skin, .73, -.6);
      break;
    case 'farmer':
      line(c, 'M73 92L84 38', '#976132', 2.26);
      for (let i = 0; i < 4; ++i) {
        oval(c, 82 - i * 1.7, 43 + 8 * i, 2.74, 6.4, '#df9e41', .66, -.37);
        oval(c, 89 - i * 1.7, 45 + 8 * i, 2.74, 6.4, '#ecc05b', .66, .83);
      }
      oval(c, 76, 82, 5.44, 6.42, p.skin, .88, -.28);
      break;
  }
}

export function portrait(c, p, pose = {}) {
  chest(c, p);
  const high = p.hat || ['bun','puffs','coils','curl'].includes(p.style);
  const y = p.hat === 'chef' ? 48 : high ? 43 : 40;
  const size = p.hat === 'chef' ? 73 : high ? 81 : 87;
  head(c, p, 50, y, size, pose);
}

export function baby(c, sleeping = false) {
  const skin = '#d5986a';
  cut(c, 'M50 95C30 95 22 63 22 36C22 -3 78 -3 78 36C78 63 70 95 50 95Z', '#789f9b', 1.28);
  oval(c, 50, 34, 22.5, 23.6, white, .52);
  oval(c, 50, 35, 20, 19.35, skin, .79);
  cut(c, 'M42 17Q55 10 60 19Q62 25 53 25Q58 21 54 19Q47 23 42 17Z', dark, .43);
  for (const x of [42, 58]) {
    if (sleeping) line(c, `M${x-3} 37q3 3 6 0`, ink, 1.5);
    else oval(c, x, 36, 1.8, 2, ink, .18);
  }
  line(c, 'M45 44Q50 48 55 44', '#743b29', 1.4);
  cut(c, 'M24 56L76 40Q81 73 50 92Q23 87 24 56Z', '#ebd4a5', .87);
  cut(c, 'M22 39Q54 52 70 75Q62 95 50 95Q18 96 22 39Z', '#a4beb2', .87);
  cut(c, 'M22 46Q48 55 67 79L65 83Q41 58 22 51Z', '#e8dfbe', .37);
}

function holdingBaby(c, p) {
  place(c, 42, 45, 89, () => portrait(c, p, { tilt: .08, look: 2.32 }));
  place(c, 64, 70, 64, () => baby(c, true), .65);
  cut(c, 'M21 71Q39 85 62 83L63 92Q15 100 16 78Z', p.shirt, .91);
  oval(c, 62, 87, 8.6, 5.33, p.skin, .76, -.13);
  oval(c, 78, 77, 4.43, 6.85, p.skin, .73, .5);
}

export function peopleWord(c, word) {
  const p = family[word];
  switch (word) {
    case 'baby':
      return place(c, 50, 50, 103, ctx => baby(ctx), .23);
    case 'mother': case 'father':
      return place(c, 50, 50, 100, ctx => holdingBaby(ctx, p), 0, word === 'father');
    case 'friend':
      place(c, 30, 51, 65, ctx => portrait(ctx, kids.boy, { tilt: .15, look: 1.2 }));
      place(c, 70, 54, 65, ctx => portrait(ctx, kids.girl, { tilt: -.12, look: -1.2 }));
      return;
    default:
      if (!p) throw Error('Missing person ' + word);
      portrait(c, p);
      frontProps(c, word, p);
  }
}
