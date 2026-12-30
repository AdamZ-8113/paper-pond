// Function words make sense in a sentence. Paired scenes keep the child
// or animal the same as its position, size or relationship changes.
import { cut, oval, rect, line, place } from './paper.js';
import { object } from './objects.js';
import { animalWord } from './words-animals.js';
import { cloud, tree, flower } from './words-nature.js';
import { foodWord } from './words-food.js';
import { kids, portrait } from './words-people.js';
import { figure, ground, limb, palm } from './words-pose.js';
import { blocks, jump } from './words-action.js';

const straw = '#e5b060', strawLight = '#f2ce88', brick = '#b65840', ivory = '#fdf3dc';
const grass = '#93a875', darkGreen = '#568267', blue = '#628ea0', wood = '#97603d';

const examples = {
  the: 'The red apple.',
  and: 'A pear and a plum.',
  is: 'The sky is blue.',
  it: 'It is a ball.',
  in: 'A cat in a basket.',
  on: 'A cat on a box.',
  at: 'At the door.',
  to: 'To the house.',
  go: 'Go, little boat!',
  see: 'I see a bird.',
  me: 'This is me.',
  you: 'A flower for you.',
  my: 'My teddy bear.',
  we: 'We hold hands.',
  he: 'He has a kite.',
  she: 'She has a kite.',
  they: 'They play ball.',
  this: 'This little tree.',
  that: 'That tall tree.',
  here: 'The dog is here.',
  there: 'The dog is over there.',
  can: 'I can jump.',
  like: 'I like apples.',
  look: 'Look at the moon.',
  play: 'We play with blocks.'
};

export function sightExample(word) {
  return examples[word];
}

function smallObject(c, id, x, y, size, angle = 0, flip = false) {
  place(c, x, y, size, ctx => object(ctx, id), angle, flip);
}

function sky(c) {
  oval(c, 50, 50, 43, 43, '#6a9bb7', 1.09);
  oval(c, 67, 31, 11, 11, straw, .81);
  place(c, 27, 32, 43, ctx => cloud(ctx));
  place(c, 77, 58, 33, ctx => cloud(ctx));
  cut(c, 'M16 76Q47 64 83 77Q51 110 16 76Z', grass, .83);
}

function ball(c) {
  oval(c, 50, 83, 44, 7.8, grass, .7);
  cut(c, 'M17 83Q17 73 9 69Q17 69 20 77Q20 66 31 61L22 83Z', darkGreen, .84);
  smallObject(c, 'ball', 54, 48, 83, -.27);
}

function basket(c) {
  line(c, 'M12 54Q16 8 48 8Q84 8 88 54', wood, 4.71);
  oval(c, 50, 56, 41, 8.53, '#86512d', .84);
  place(c, 44, 49, 69, ctx => animalWord(ctx, 'cat'));
  cut(c, 'M9 55H91Q86 85 74 89Q50 96 26 89Q13 86 9 55Z', '#b5783c', 1.12);
  cut(c, 'M11 60Q50 67 89 60L87 68Q50 75 13 68Z M16 76Q50 82 84 76L80 83Q50 90 20 83Z', straw, .58);
  for (const x of [19, 29, 39, 49, 59, 69, 79]) {
    const d = (50 - x) / 6;
    cut(c, `M${x} 61l5 0l${d} 9h-5Z M${x+d} 77l5 0l${d} 8h-5Z`, '#c18c4c', .3);
  }
  cut(c, 'M7 51Q50 59 93 51L92 58Q50 66 8 58Z', strawLight, .89);
}

function box(c) {
  cut(c, 'M15 55H85V87L73 94H15Z', '#c68c50', .9);
  cut(c, 'M73 62L85 55V87L73 94Z', wood, .29);
  cut(c, 'M15 55L25 50H85L73 62H15Z', '#f2ce8d', .46);
  rect(c, 38, 62, 12, 11, .5, '#ede0b8', .48);
  place(c, 47, 30, 59, ctx => animalWord(ctx, 'cat'));
}

function door(c) {
  rect(c, 6, 13, 57, 77, 2, '#e4bc88', 1);
  rect(c, 12, 18, 44, 72, 2, brick, .69);
  rect(c, 19, 24, 30, 21, .9, '#e3d0a5', .61);
  for (const x of [21, 35]) rect(c, x, 26, 12, 17, .8, blue, .42);
  rect(c, 19, 63, 29, 19, 1.44, '#9c4633', .43);
  oval(c, 47, 54, 3.38, 3.38, straw, .74);
  rect(c, 4, 88, 60, 4, .52, wood, .82);
  place(c, 74, 60, 69, ctx => figure(ctx, kids.reader, {
    rightArm: [74, 44, 86, 38], look: 4
  }), 0, true);
}

function toHouse(c) {
  cut(c, 'M7 83Q6 62 32 55Q68 44 94 54L94 88Q65 96 7 83Z', grass, .82);
  cut(c, 'M72 54Q84 68 55 77Q46 81 49 91L72 92Q52 84 70 77Q96 66 77 54Z', '#d9bd87', .68);
  place(c, 49, 35, 38, tree);
  rect(c, 53, 27, 36, 31, .8, ivory, .79);
  rect(c, 70, 40, 9, 18, .37, brick, .55);
  rect(c, 57, 38, 9, 11, .37, blue, .43);
  cut(c, 'M47 31L71 10L95 31Z', brick, 1.04);
  place(c, 29, 62, 64, ctx => figure(ctx, kids.reader, {
    face: [55, 25, .07], shoulder: [52, 41], hips: [49, 59],
    leftArm: [31, 50, 20, 56], rightArm: [70, 50, 77, 45],
    leftLeg: [35, 73, 22, 84, .5], rightLeg: [64, 73, 71, 88],
    forward: true, look: 5
  }));
}

function boat(c) {
  oval(c, 79, 20, 10, 10, straw, .74);
  place(c, 21, 20, 32, ctx => cloud(ctx));
  cut(c, 'M5 57Q16 51 28 57Q40 62 51 57Q62 52 73 57Q88 62 95 57V80H5Z', '#85afba', .94);
  smallObject(c, 'boat', 58, 45, 81, -.12);
  cut(c, 'M4 70Q15 77 29 71Q40 65 51 71Q64 77 73 71Q86 65 96 71V84Q88 79 73 84Q61 90 51 84Q40 78 29 84Q15 90 4 84Z', blue, .98);
  line(c, 'M8 63H19M16 68H24M57 78Q64 82 72 78', ivory, 1.31);
}

function seeBird(c) {
  cut(c, 'M57 43Q81 41 96 34V40Q83 46 57 47Z', wood);
  cut(c, 'M91 37Q86 24 96 19Q99 30 91 37Z', darkGreen, .74);
  smallObject(c, 'bird', 70, 27, 40);
  place(c, 35, 61, 79, ctx => portrait(ctx, kids.boy, { look: 5, tilt: -.17 }));
}

function me(c) {
  const p = kids.curly;
  portrait(c, p);
  limb(c, [24, 73], [30, 86], 15.54, p.shirt, .87);
  limb(c, [30, 86], [39, 78], 11, p.skin, .78);
  palm(c, p, 42, 76, .97, .73);
}

function forYou(c) {
  const p = kids.girl;
  place(c, 37, 50, 83, ctx => portrait(ctx, p, { tilt: .06 }));
  limb(c, [22, 72], [37, 86], 14, p.shirt, .83);
  limb(c, [37, 86], [65, 75], 10, p.skin, .86, 8);
  place(c, 72, 59, 62, flower, .32);
  oval(c, 66, 77, 7.2, 6.5, p.skin, .87);
  oval(c, 65, 72, 5.6, 2.3, p.skin, .34, .42);
}

function hug(c, what) {
  const p = what === 'apple' ? kids.sibling : kids.toddler;
  place(c, 41, 44, 86, ctx => portrait(ctx, p, { tilt: .14, look: 3 }));
  const isApple = what === 'apple';
  smallObject(c, what, isApple ? 63 : 68, 66, isApple ? 47 : 58, .18);
  limb(c, [19, 69], [30, 83], 15, p.shirt, .94);
  limb(c, [30, 83], [51, 77], 10, p.skin, .74);
  oval(c, 51, 76, 6.85, 5.96, p.skin, .77, -.2);
  oval(c, isApple ? 78 : 84, 71, 4.46, 6.2, p.skin, .67, .41);
  if (isApple) cut(c, 'M79 32C58 17 74 12 79 21C83 12 97 18 79 32Z', brick, .83);
}

function holdHands(c) {
  ground(c, 50, 86, 45);
  for (const [p, x, flip] of [[kids.curly, 30, false], [kids.bob, 70, true]]) {
    place(c, x, 53, 73, ctx => figure(ctx, p, {
      face: [50, 24, -.04], look: 1.8, leftArm: [31, 53, 25, 65], rightArm: [69, 49, 77, 58]
    }), 0, flip);
  }
}

function kite(c, p) {
  ground(c, 29, 90, 23);
  line(c, 'M51 55Q72 51 75 19', wood, 1.18);
  smallObject(c, 'kite', 75, 31, 54, .18);
  place(c, 29, 54, 81, ctx => figure(ctx, p, {
    face: [50, 25, -.12], look: 3.6, rightArm: [68, 53, 77, 51]
  }));
}

function playBall(c) {
  ground(c, 50, 84, 43);
  for (const [p, x, flip] of [[kids.boy, 22, false], [kids.girl, 78, true]]) {
    place(c, x, 54, 69, ctx => figure(ctx, p, {
      face: [51, 28, -.13, 46], shoulder: [51, 45], hips: [47, 62], look: 5,
      leftArm: [57, 55, 72, 55], rightArm: [71, 41, 81, 31],
      leftLeg: [37, 74, 28, 88], rightLeg: [61, 72, 67, 88], forward: true, frontArm: true
    }), 0, flip);
  }
  smallObject(c, 'ball', 49, 24, 27, .44);
}

function point(c, x, y, size, up = false) {
  place(c, x, y, size, ctx => figure(ctx, kids.reader, {
    face: [50, 24, up ? -.17 : .1], look: 4,
    rightArm: up ? [73, 35, 85, 24] : [74, 45, 86, 50]
  }));
}

function trees(c, tall) {
  ground(c, 50, 89, 44);
  c.save();
  c.translate(66, 89);
  c.scale(tall ? .63 : .42, tall ? .88 : .42);
  c.translate(-50, -95);
  tree(c);
  c.restore();
  point(c, 27, tall ? 65 : 56, tall ? 53 : 73, tall);
}

function dog(c, far) {
  if (far) {
    cut(c, 'M6 88Q20 51 55 42Q82 42 95 56V88Q45 96 6 88Z', grass, .62);
    cut(c, 'M47 90Q82 69 66 58Q58 52 74 50Q68 54 72 57Q88 68 71 90Z', '#d2b675', .4);
    place(c, 45, 26, 35, tree);
    place(c, 81, 41, 30, ctx => animalWord(ctx, 'dog'), 0, true);
  } else {
    ground(c, 50, 90, 45);
    place(c, 70, 65, 59, ctx => animalWord(ctx, 'dog'), 0, true);
  }
  place(c, 26, 56, 75, ctx => figure(ctx, kids.reader, {
    face: [50, 24, far ? -.04 : .15], look: 4,
    rightArm: far ? [73, 40, 87, 36] : [71, 40, 84, 43]
  }));
}

function look(c) {
  oval(c, 53, 46, 42, 42, '#465f79', .96);
  cut(c, 'M68 14Q58 38 84 38A16 16 0 1 1 68 14Z', '#f8dfa2', 1.08);
  for (const [x, y, r] of [[34,22,1.45],[46,14,.88],[79,49,1.33],[40,34,.83],[55,43,1]]) {
    oval(c, x, y, r, r, ivory, .42);
  }
  cut(c, 'M6 84Q47 64 95 82Q58 99 6 84Z', darkGreen, .83);
  point(c, 29, 62, 64, true);
}

function play(c) {
  place(c, 28, 48, 60, ctx => portrait(ctx, kids.curly, { tilt: .08, look: 3 }));
  place(c, 72, 48, 60, ctx => portrait(ctx, kids.sibling, { tilt: -.09, look: -3 }));
  place(c, 53, 69, 58, blocks);
  rect(c, 8, 78, 14, 14, 1.23, straw, .9);
  rect(c, 78, 71, 14, 14, 1.23, blue, .9);
  oval(c, 24, 74, 4.54, 4.81, kids.curly.skin, .68);
  oval(c, 84, 68, 4.54, 4.81, kids.sibling.skin, .68);
}

export function sightWord(c, word) {
  switch (word) {
    case 'the':
      oval(c, 50, 79, 44, 12, blue, .91);
      oval(c, 50, 78, 36, 8.7, '#a2c5c2', .41);
      return smallObject(c, 'apple', 49, 44, 86);
    case 'and':
      smallObject(c, 'pear', 34, 48, 77);
      return place(c, 68, 57, 63, ctx => foodWord(ctx, 'plum'));
    case 'is': return sky(c);
    case 'it': return ball(c);
    case 'in': return basket(c);
    case 'on': return box(c);
    case 'at': return door(c);
    case 'to': return toHouse(c);
    case 'go': return boat(c);
    case 'see': return seeBird(c);
    case 'me': return me(c);
    case 'you': return forYou(c);
    case 'my': return hug(c, 'teddy');
    case 'we': return holdHands(c);
    case 'he': return kite(c, kids.boy);
    case 'she': return kite(c, kids.girl);
    case 'they': return playBall(c);
    case 'this': return trees(c, false);
    case 'that': return trees(c, true);
    case 'here': return dog(c, false);
    case 'there': return dog(c, true);
    case 'can': return jump(c, kids.reader);
    case 'like': return hug(c, 'apple');
    case 'look': return look(c);
    case 'play': return play(c);
    default: throw Error('Missing sight word ' + word);
  }
}
