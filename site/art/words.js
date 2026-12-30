// Vocabulary is keyed by category so "orange" and "peach" can have two meanings.
import { cut, oval, rect } from './paper.js';
import { foodWord } from './words-food.js';
import { natureWord, rainbow } from './words-nature.js';
import { animalWord } from './words-animals.js';
import { transportWord } from './words-transport.js';
import { peopleWord } from './words-people.js';
import { actionWord } from './words-action.js';
import { sightWord } from './words-sight.js';
export { sightExample } from './words-sight.js';

// Preserve the original recording key for burgundy.
const swatches = {
  red: '#ca3e38', blue: '#396eae', yellow: '#f4ce44', green: '#548952',
  orange: '#e98938', purple: '#804d8f', pink: '#ef9eb3', brown: '#915937',
  black: '#232523', white: '#fffefa', gray: '#919593', gold: '#d3a038',
  silver: '#b7c4cc', tan: '#ceac80', peach: '#f5b692', teal: '#247d79',
  indigo: '#413f85', cyan: '#37bfd0', violet: '#8c61c3', magenta: '#c23c89',
  maroon: '#7e2629', burgendy: '#762339', burgundy: '#762339'
};

function color(c, word) {
  if (word === 'rainbow') return rainbow(c, false);
  const paint = swatches[word];
  if (!paint) throw Error('Missing color ' + word);
  // A cut swatch with a corner turned up. A darker mat keeps white visible.
  if (word === 'white') rect(c, 6, 6, 88, 88, 4, '#90aaa8', .6);
  cut(c, 'M12 11 H88 Q89 11 89 12 V72 L72 89 H12 Q11 89 11 88 V12 Q11 11 12 11Z', paint, 1.4);
  if (word === 'gold' || word === 'silver') {
    const glint = word === 'gold' ? '#e8c366' : '#dae2e5';
    cut(c, 'M11 53L53 11H72L11 72Z M11 81L81 11H87L11 87Z', glint, .05);
  }
  const fold = 'M72 89 Q74 80 72 72 Q82 74 89 72Z';
  cut(c, fold, paint, 1.4);
  c.save();
  c.globalAlpha *= .27;
  cut(c, fold, word === 'white' ? '#80766b' : '#fff6df', 0);
  c.restore();
}

// Every disk is one unit. Rows of ten have a gutter between the two fives.
// Incomplete rows have no printed slots that might be mistaken for disks.
function number(c, word) {
  const n = Number(word);
  if (!Number.isInteger(n) || n < 1 || n > 100) throw Error('Invalid number ' + word);
  const columns = Math.min(n, n <= 10 ? 5 : 10);
  const rows = Math.ceil(n / columns);
  const size = Math.min(35, 90 / (columns === 10 ? 10.4 : columns));
  const gap = columns === 10 ? size * .4 : 0;
  const halfway = rows > 5 ? size * .38 : 0;
  for (let i = 0; i < n; ++i) {
    const col = i % columns;
    const row = Math.floor(i / columns);
    const x = 50 + (col - (columns - 1) / 2) * size + (col < 5 ? -.5 : .5) * gap;
    const y = 50 + (row - (rows - 1) / 2) * size + (row < 5 ? -.5 : .5) * halfway;
    oval(c, x, y, size * .406, size * .406, '#427b73', n <= 10 ? .95 : .58);
  }
}

function polygon(c, sides, radius, angle, hue) {
  let path = '';
  for (let i = 0; i < sides; ++i) {
    const a = angle + Math.PI * 2 * i / sides;
    path += (i ? ' L' : 'M') + (50 + radius * Math.cos(a)) + ' ' + (50 + radius * Math.sin(a));
  }
  cut(c, path + 'Z', hue, 1.35);
}

function shape(c, word) {
  const blue = '#568b9b', rose = '#c56759', green = '#699372', gold = '#e2ad4e';
  switch (word) {
    case 'circle': oval(c, 50, 50, 40, 40, blue, 1.4); break;
    case 'square': rect(c, 13, 13, 74, 74, 0, rose, 1.4); break;
    case 'triangle': cut(c, 'M50 10L94 87H6Z', gold, 1.4); break;
    case 'rectangle': rect(c, 5, 25, 90, 50, 0, green, 1.4); break;
    case 'oval': oval(c, 50, 50, 46, 29, green, 1.4); break;
    case 'star': cut(c, 'M50 5L64 34L96 39L73 61L78 93L50 78L22 93L27 61L4 39L36 34Z', gold, 1.4); break;
    case 'heart': cut(c, 'M50 89C31 74 7 55 7 34C7 11 35 2 50 26C65 2 93 11 93 34C93 55 69 74 50 89Z', rose, 1.4); break;
    case 'diamond': cut(c, 'M50 4L84 50L50 96L16 50Z', blue, 1.4); break;
    case 'cube':
      cut(c, 'M12 28L50 7L88 28V72L50 93L12 72Z', blue, 1.4);
      cut(c, 'M50 49L88 28V72L50 93Z', '#38636f', .1);
      cut(c, 'M12 28L50 7L88 28L50 49Z', '#8fb7bb', .1);
      break;
    case 'sphere':
      oval(c, 50, 50, 40, 40, '#ae5943', 1.4);
      cut(c, 'M66 13.4A40 40 0 0 0 16.6 72C55 89 92 47 66 13.4Z', '#d67b5e', .15);
      oval(c, 34, 32, 11, 7.5, '#efb299', .1, -.7);
      break;
    case 'cone':
      cut(c, 'M50 6L88 77C88 95 12 95 12 77Z', gold, 1.4);
      cut(c, 'M50 6L88 77Q88 86 60 90Z', '#c48240', .15);
      break;
    case 'cylinder':
      cut(c, 'M16 21H84V79C84 97 16 97 16 79Z', green, 1.4);
      cut(c, 'M68 21H84V79Q84 87 68 90Z', '#46735e', .2);
      oval(c, 50, 21, 34, 13, '#9eb688', .6);
      break;
    case 'hexagon': polygon(c, 6, 45, 0, green); break;
    case 'pentagon': polygon(c, 5, 45, -Math.PI/2, blue); break;
    case 'octagon': polygon(c, 8, 44, Math.PI/8, rose); break;
    case 'spade':
      cut(c, 'M50 5C36 24 10 34 10 56C10 76 34 83 46 66Q44 85 34 92H66Q56 85 54 66C66 83 90 76 90 56C90 34 64 24 50 5Z', '#374c55', 1.4);
      break;
    case 'crescent': cut(c, 'M62 7C25 25 42 81 88 68A42 42 0 1 1 62 7Z', gold, 1.4); break;
    case 'trapezoid': cut(c, 'M27 21H73L95 79H5Z', blue, 1.4); break;
    default: throw Error('Missing shape ' + word);
  }
}

const renderers = {
  shapes: shape, colors: color, numbers_counting: number, food: foodWord,
  weather_nature: natureWord, animals: animalWord, transportation: transportWord,
  family_people: peopleWord, action_words: actionWord, basic_sight_words: sightWord
};

export function drawWord(c, category, word) {
  const render = renderers[category];
  if (!render) throw Error('Missing word category ' + category);
  c.save();
  try { render(c, word); } finally { c.restore(); }
  return true;
}
