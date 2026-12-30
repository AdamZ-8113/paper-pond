import { cut, oval, rect, line, place } from './paper.js';
import { kids, portrait, head } from './words-people.js';
import { figure, ground, limb, palm } from './words-pose.js';
import { object } from './objects.js';
import { transportWord } from './words-transport.js';

const white = '#fdf4dd', wood = '#95603d', red = '#be5944';
const blue = '#4d7c90', green = '#6e965f', gold = '#e4ae50', graphite = '#464b4c';

function notes(c, x, y, size = 1) {
  c.save();
  c.translate(x, y);
  c.scale(size, size);
  cut(c, 'M0 0L13 -3V12H11V2L2 4V15H0Z', blue, .62);
  for (const [px, py] of [[-1.7,15],[9.2,12]]) oval(c, px, py, 3.95, 2.7, blue, .41, -.36);
  c.restore();
}

function walk(c) {
  ground(c, 49, 93, 36);
  figure(c, kids.sibling, {
    face: [54, 24, .08], look: 4, shoulder: [52, 41], hips: [49, 59],
    leftArm: [34, 49, 21, 53], rightArm: [64, 55, 76, 60],
    leftLeg: [34, 72, 22, 84, .52], rightLeg: [61, 73, 68, 88, -.07],
    forward: true
  });
}

function run(c) {
  ground(c, 49, 92, 34);
  figure(c, kids.boy, {
    face: [59, 23, .21], shoulder: [53, 40], hips: [44, 57], look: 5,
    leftArm: [32, 40, 24, 53], rightArm: [69, 51, 81, 39],
    rightLeg: [65, 58, 71, 76, -.21], leftLeg: [31, 73, 14, 63, 1.24],
    forward: true
  });
}

export function jump(c, p = kids.girl) {
  ground(c, 49, 92, 24);
  figure(c, p, {
    face: [50, 25], shoulder: [50, 40], hips: [50, 56],
    leftArm: [30, 33, 21, 20], rightArm: [70, 32, 81, 20],
    leftLeg: [33, 66, 40, 75, -.4], rightLeg: [67, 66, 60, 75, .4]
  });
}

function hop(c) {
  // A single supporting leg over a hopscotch square.
  cut(c, 'M8 96L20 79H81L93 96Z', '#8ca6a3', .46);
  line(c, 'M17 93L25 82H76L84 93Z', white, 1.34);
  figure(c, kids.reader, {
    face: [47, 25, -.09], shoulder: [48, 41], hips: [52, 59],
    leftArm: [24, 44, 10, 41], rightArm: [72, 40, 86, 34],
    leftLeg: [46, 73, 47, 84, -.36], rightLeg: [68, 56, 65, 71, .56]
  });
}

function skip(c) {
  ground(c, 50, 94, 23);
  line(c, 'M22 48C-8 109 108 108 78 48', '#915338', 1.94);
  figure(c, kids.curly, {
    face: [50, 22, -.08], shoulder: [51, 39], hips: [50, 55],
    leftArm: [35, 50, 23, 51], rightArm: [65, 50, 77, 51],
    leftLeg: [42, 69, 43, 78, -.31], rightLeg: [66, 58, 61, 73, .73]
  });
  line(c, 'M21 48L25 55M79 48L75 55', '#6d4531', 3.36);
}

function sit(c) {
  ground(c, 47, 94, 39);
  rect(c, 20, 36, 6.5, 57, 2.3, wood, .92);
  rect(c, 50, 65, 6, 28, 2.1, wood, .82);
  rect(c, 18, 63, 43, 6, 1.8, '#c78c59', .87);
  figure(c, kids.bob, {
    face: [42, 24, -.08], shoulder: [41, 41], hips: [40, 58], look: 4,
    leftArm: [31, 54, 44, 58], rightArm: [55, 53, 67, 56],
    leftLeg: [56, 61, 62, 88], rightLeg: [69, 60, 78, 84],
    forward: true, frontArm: true
  });
}

function dance(c) {
  ground(c, 52, 92, 27);
  notes(c, 13, 19);
  figure(c, kids.sibling, {
    face: [53, 24, .29], shoulder: [48, 40], hips: [42, 58],
    leftArm: [23, 49, 12, 42], rightArm: [73, 36, 81, 20],
    leftLeg: [41, 72, 48, 85, -.27], rightLeg: [61, 64, 77, 69, -.14]
  });
}

function wave(c) {
  const p = kids.boy;
  place(c, 39, 50, 89, ctx => portrait(ctx, p, { tilt: -.08 }));
  limb(c, [64, 72], [78, 81], 14, p.shirt, .87);
  limb(c, [78, 81], [83, 56], 11, p.skin, .88, 9);
  palm(c, p, 84, 50, .12, .97);
  line(c, 'M72 26Q78 20 87 21M76 18Q80 15 84 15', blue, 1.35);
}

function clap(c) {
  const p = kids.girl;
  place(c, 50, 42, 84, ctx => portrait(ctx, p, { tilt: -.05 }));
  limb(c, [25, 72], [33, 87], 15, p.shirt, .98);
  limb(c, [75, 72], [67, 87], 15, p.shirt, .98);
  limb(c, [33, 87], [41, 79], 10, p.skin, .68);
  palm(c, p, 42, 75, .2, .79);
  limb(c, [67, 87], [59, 79], 10, p.skin, .74);
  palm(c, p, 58, 75, -.2, .79, true);
  line(c, 'M23 63L30 67M70 67L77 63M29 57L34 63M66 63L71 57', '#75472c', 1.45);
}

function sing(c) {
  place(c, 42, 50, 91, ctx => portrait(ctx, kids.bob, { mood: 'sing', tilt: -.13, look: 2.36 }));
  notes(c, 78, 20, 1.16);
  oval(c, 81, 52, 4.44, 3.19, red, .63, -.45);
  cut(c, 'M83 52L82 38L91 41L90 45L85 43L85 52Z', red, .48);
}

function laugh(c) {
  const p = kids.curly;
  portrait(c, p, { mood: 'laugh', tilt: -.086 });
  limb(c, [20, 81], [37, 85], 13, p.skin, .7, 10);
  palm(c, p, 43, 83, 1.39, .77);
}

function eat(c) {
  const p = kids.reader;
  place(c, 42, 49, 95, ctx => portrait(ctx, p, { mood: 'eat', tilt: -.03, look: 4.28 }));
  limb(c, [70, 75], [80, 86], 14, p.shirt, .85);
  limb(c, [80, 86], [68, 69], 10, p.skin, .75);
  place(c, 61, 60, 32, ctx => object(ctx, 'apple'), .32);
  oval(c, 72, 68, 5.84, 7.16, p.skin, .92, -.23);
  oval(c, 68, 66, 4.81, 2.6, p.skin, .53, .58);
}

function drink(c) {
  const p = kids.sibling;
  place(c, 42, 47, 88, ctx => portrait(ctx, p, { look: 4 }));
  line(c, 'M45 52H59L70 78', '#f8f4e1', 2.53);
  cut(c, 'M55 64H85L81 92H59Z', '#72a6b0', 1);
  rect(c, 54, 62, 32, 4.4, 1, blue, .67);
  cut(c, 'M60 69H64L66 85H62Z', '#b4d4cf', .32);
  oval(c, 57, 79, 5.49, 7.47, p.skin, .79, -.13);
  oval(c, 84, 78, 5.49, 7.47, p.skin, .79, .14);
}

function sleep(c) {
  rect(c, 6, 24, 88, 64, 7, '#536e7d', 1.09);
  cut(c, 'M11 66Q7 62 14 48Q15 35 10 31Q29 28 36 32Q55 25 62 32L56 69Z', white, .81);
  head(c, kids.boy, 37, 50, 60, { tilt: -.65, mood: 'sleep' });
  cut(c, 'M6 66Q43 74 57 55Q76 40 94 52V81Q94 88 87 88H13Q6 88 6 81Z', '#7ea59e', 1.24);
  cut(c, 'M6 64Q37 73 56 54Q76 36 94 49V56Q74 46 57 61Q36 81 6 71Z', '#d7d2a8', .78);
  oval(c, 30, 66, 7, 5, kids.boy.skin, .86, .07);
  cut(c, 'M79 6Q67 22 87 24C75 36 57 12 79 6Z', gold, 1.07);
}

function read(c) {
  const p = kids.bob;
  place(c, 50, 46, 94, ctx => portrait(ctx, p, { mood: 'down' }));
  cut(c, 'M12 61Q36 60 50 69Q66 60 88 61L85 88Q66 87 50 95Q35 87 15 88Z', '#865131', 1);
  cut(c, 'M17 56Q31 54 50 67Q69 54 83 56L82 83Q67 83 50 94Q33 83 18 83Z', white, .65);
  cut(c, 'M12 63Q33 61 50 71Q67 61 88 63L85 90Q65 89 50 96Q35 89 15 90Z', '#507c67', .9);
  line(c, 'M50 72V94', '#365546', 2.7);
  rect(c, 26, 70, 12, 7, 1.2, '#f1c16c', .4);
  for (const x of [15, 85]) oval(c, x, 78, 5.86, 7, p.skin, .87, .16);
}

function makeMark(c, writing) {
  const p = writing ? kids.curly : kids.bob;
  rect(c, 7, 16, 78, 71, 1.9, white, 1.22);
  if (writing) {
    for (const y of [28, 46, 64, 82]) line(c, 'M10 '+y+'H82', '#a3b7bb', .8);
    line(c, 'M16 17V85', '#c77460', .82);
    // Lower-case manuscript. Hand-drawn strokes avoid platform font differences.
    line(c, 'M34 35V46M34 40Q34 35 29 35C21 35 22 46 29 46Q34 46 34 40Z M40 29V46M40 40Q40 35 45 35C53 35 53 46 45 46Q40 46 40 40Z M64 36C53 31 52 50 64 45 M33 47V64 M33 58Q33 53 28 53C21 53 21 64 28 64Q33 64 33 58Z M47 62Q40 67 39 59L49 58C48 51 39 50 39 59', graphite, 1.58);
  } else {
    line(c, 'M13 78Q34 73 58 78M34 76Q38 57 32 43M35 70Q26 68 22 57Q31 59 35 70Q40 53 53 54Q48 63 35 70', green, 2.33);
    for (let i = 0; i < 6; ++i) {
      place(c, 33, 40, 100, () => line(c, 'M47 45C35 27 65 27 53 45', red, 2.52), Math.PI * i / 3);
    }
    oval(c, 33, 40, 6, 6, gold, .39);
  }
  // A bent wrist resting on the paper, with a thumb over the pencil.
  const x = writing ? 49 : 51, y = writing ? 59 : 54;
  c.save();
  c.translate(x, y);
  limb(c, [32, 14], [24, -1], 14.3, p.skin, .75, 13.3);
  limb(c, [32, 14], [36, 24], 18.37, p.shirt, .91, 20.12);
  oval(c, 19, -6, 12.62, 9.5, p.skin, .74, .52);
  c.save();
  c.rotate(-.78);
  if (writing) {
    cut(c, 'M0 0L8 -4H62V4H8Z', '#d9ab74', .87);
    cut(c, 'M0 0L4 -2V2Z', graphite, .53);
    rect(c, 8, -4, 46, 8, .34, '#dea341', .47);
    rect(c, 8, -4, 46, 2.6, .15, '#f4cb75', .37);
    rect(c, 52, -4.4, 4.3, 8.8, .66, '#7a8782', .51);
    rect(c, 56, -4, 6, 8, 1.25, '#c47866', .64);
  } else {
    cut(c, 'M0 -1.1L9 -5H52Q55 -5 55 -2V3Q55 5 52 5H9L0 1Z', '#347054', .9);
    rect(c, 12, -5.1, 34, 10.2, .6, '#7f9f5f', .54);
    for (const x of [15, 41]) rect(c, x, -5.1, 2.67, 10.2, .38, '#4f7140', .33);
  }
  c.restore();
  limb(c, [22, -4], [9, -5], 7, p.skin, .71, 6.2);
  limb(c, [26, -8], [18, -16], 6.9, p.skin, .68, 7.2);
  limb(c, [18, -16], [9, -11], 7.2, p.skin, .47, 6);
  c.restore();
}

export function blocks(c) {
  for (const [x, y, hue] of [[3,69,blue],[26,69,red],[49,69,gold],[72,69,blue],[14.5,46,green],[60.5,46,red],[37.5,46,blue]]) {
    rect(c, x, y, 22.5, 22.5, 1.7, hue, 1);
    line(c, `M${x+3} ${y+18}h16`, 'rgba(57,32,9,.17)', 1.49);
  }
  cut(c, 'M14 45L37 18L60 45Z', gold, 1.04);
}

function build(c) {
  const p = kids.boy;
  limb(c, [43, 62], [74, 63], 10, p.shirt, .85);
  limb(c, [74, 63], [85, 45], 8, p.skin, .65);
  place(c, 31, 43, 71, ctx => portrait(ctx, p, { look: 4, tilt: .16 }));
  place(c, 63, 65, 66, blocks);
  rect(c, 72, 32, 15, 15, 1.74, red, 1.01);
  oval(c, 86, 44, 4.62, 5.64, p.skin, .94, -.22);
  limb(c, [12, 63], [31, 76], 11, p.shirt, .8);
  oval(c, 34, 77, 5, 6.37, p.skin, .85, .4);
}

function ball(c, x, y, size) { place(c, x, y, size, ctx => object(ctx, 'ball')); }

function throwBall(c) {
  ground(c, 40, 93, 36);
  figure(c, kids.curly, {
    face: [41, 27, -.19], shoulder: [40, 43], hips: [32, 60], look: 5,
    leftArm: [19, 48, 11, 60], rightArm: [59, 36, 70, 25],
    leftLeg: [19, 73, 13, 86, .51], rightLeg: [50, 72, 58, 88],
    forward: true
  });
  ball(c, 85, 14.5, 25);
  line(c, 'M72 16L67 18M78 26L74 31', blue, 1.5);
}

function catchBall(c) {
  ground(c, 34, 93, 30);
  figure(c, kids.girl, {
    face: [35, 29, -.25, 45], shoulder: [35, 45], hips: [30, 62], look: 5,
    leftArm: [39, 56, 56, 52], rightArm: [55, 41, 66, 37],
    leftLeg: [26, 75, 17, 88], rightLeg: [49, 66, 53, 86],
    forward: true, frontArm: true
  });
  ball(c, 68, 22, 29);
  line(c, 'M82 13Q88 11 94 11M81 8L87 6', blue, 1.5);
}

function push(c) {
  ground(c, 49, 92, 45);
  figure(c, kids.reader, {
    face: [46, 30, .29, 43], shoulder: [37, 45], hips: [26, 60], look: 5,
    leftArm: [44, 54, 62, 56], rightArm: [55, 46, 64, 44],
    leftLeg: [15, 74, 9, 85, .57], rightLeg: [43, 69, 44, 87],
    forward: true, frontArm: true
  });
  rect(c, 64, 36, 32, 55, 1.4, '#b57944', 1.14);
  rect(c, 64, 39, 32, 48, 1.4, '#d39c61', .31);
  rect(c, 75, 36, 10, 15, .8, '#f0c990', .43);
  line(c, 'M70 80H90', wood, 1.46);
}

function pull(c) {
  ground(c, 52, 94, 44);
  place(c, 30, 72, 58, ctx => transportWord(ctx, 'wagon'));
  figure(c, kids.sibling, {
    face: [74, 28, .09], shoulder: [71, 44], hips: [68, 61], look: 4,
    leftArm: [56, 49, 51, 57], rightArm: [82, 55, 92, 53],
    leftLeg: [61, 75, 57, 87, .38], rightLeg: [78, 73, 82, 88],
    forward: true
  });
}

function wash(c) {
  const p = kids.bob;
  // Basin, tap, and a single stream of water.
  cut(c, 'M10 72H90Q87 94 69 94H31Q13 94 10 72Z', '#78a4b3', 1.07);
  cut(c, 'M20 74V26C20 1 60 1 60 26V33H48V26C48 15 32 15 32 26V74Z', '#73898c', 1);
  cut(c, 'M20 72V26Q20 6 42 7Q23 10 24 28V72Z', '#a6b8b7', .35);
  rect(c, 46, 27, 16, 8, 1.23, '#526c74', .7);
  rect(c, 14, 44, 23, 6, 1.8, '#829aa0', .65);
  rect(c, 22, 40, 8, 8, 1.2, red, .49);
  rect(c, 7, 70, 86, 7, 2, '#b8cecd', .84);
  cut(c, 'M49 35H59Q57 47 63 62H46Q51 47 49 35Z', '#85bdc5', .55);
  line(c, 'M53 38V48M56 40V45', white, 1.21);
  limb(c, [15, 61], [41, 62], 13.1, p.skin, .82, 9.9);
  limb(c, [12, 61], [22, 61], 17, blue, .79);
  palm(c, p, 46, 61, 1.23, .91);
  limb(c, [85, 63], [65, 56], 12.8, p.skin, .86, 9.9);
  limb(c, [88, 64], [80, 61], 17, blue, .79);
  palm(c, p, 58, 54, -1.13, .86, true);
  for (const [x, y, r] of [[42,43,3.7],[46,49,4.7],[52,51,3.5],[55,46,2.8],[54,59,2.6],[63,51,3.6],[67,45,2.8],[40,62,2]]) {
    oval(c, x, y, r, r, '#f8f7e8', .64);
  }
}

export function actionWord(c, word) {
  switch (word) {
    case 'walk': return walk(c);
    case 'run': return run(c);
    case 'jump': return jump(c);
    case 'hop': return hop(c);
    case 'skip': return skip(c);
    case 'sit': return sit(c);
    case 'stand':
      ground(c);
      return figure(c, kids.boy);
    case 'clap': return clap(c);
    case 'wave': return wave(c);
    case 'dance': return dance(c);
    case 'sing': return sing(c);
    case 'laugh': return laugh(c);
    case 'cry': return portrait(c, kids.toddler, { mood: 'cry', tilt: .026 });
    case 'eat': return eat(c);
    case 'drink': return drink(c);
    case 'sleep': return sleep(c);
    case 'read': return read(c);
    case 'draw': return makeMark(c, false);
    case 'write': return makeMark(c, true);
    case 'build': return build(c);
    case 'throw': return throwBall(c);
    case 'catch': return catchBall(c);
    case 'push': return push(c);
    case 'pull': return pull(c);
    case 'wash': return wash(c);
    default: throw Error('Missing verb ' + word);
  }
}
