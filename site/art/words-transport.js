import { cut, oval, rect, line, place } from './paper.js';
import { object } from './objects.js';

const tire = '#3d4140', hub = '#938b76', windowBlue = '#a8ccc8', ivory = '#faf1d7';
const brick = '#b95440', red = '#cc6547', ochre = '#e6ad4c', wood = '#825133';
const teal = '#537f73', blue = '#557e94', navy = '#365668';

function wheel(c, x, y, r, spokes = false) {
  if (!spokes) {
    oval(c, x, y, r, r, tire, .94);
    oval(c, x, y, r * .62, r * .62, ivory, .44);
    oval(c, x, y, r * .39, r * .39, hub, .28);
    return;
  }
  // A transparent rim so spokes show the paper behind them.
  c.save();
  c.translate(x, y);
  const a = r * .8;
  for (let i = 0; i < 5; ++i) {
    c.rotate(Math.PI / 5);
    line(c, `M${-a} 0H${a}`, hub, .72);
  }
  cut(c, `M${-r} 0 a${r} ${r} 0 1 0 ${2*r} 0 a${r} ${r} 0 1 0 ${-2*r} 0Z
          M${-a} 0 a${a} ${a} 0 1 1 ${2*a} 0 a${a} ${a} 0 1 1 ${-2*a} 0Z`, tire);
  c.restore();
  oval(c, x, y, r * .22, r * .22, hub, .7);
}

function bus(c) {
  cut(c, 'M6 66V32Q6 24 14 24H76Q80 24 80 30V45L91 46Q95 47 95 54V66Q95 69 91 69H9Z', ochre, 1.17);
  for (const x of [10, 21, 32, 43]) {
    rect(c, x, 32, 9, 13.2, 1.6, navy, .41);
    rect(c, x + .9, 33, 7.25, 11.25, 1.3, windowBlue, .29);
  }
  rect(c, 69, 32, 9, 14, 1, navy, .4);
  rect(c, 70, 33, 8, 12, .9, windowBlue, .33);
  rect(c, 6, 49, 74, 3.1, .6, '#624e35', .34);
  rect(c, 6, 56, 75, 2, .4, '#624e35', .32);
  rect(c, 55, 31, 11, 34, 1.4, '#564a3c', .65);
  for (const x of [56.3, 61]) rect(c, x, 33, 3.5, 27, .5, windowBlue, .2);
  rect(c, 4, 64, 93, 5, .9, hub, .52);
  rect(c, 91, 51, 4, 6, 1.2, ivory, .5);
  for (const x of [14, 72]) oval(c, x, 28, 1.8, 1.8, brick, .3);
  wheel(c, 23, 67, 10);
  wheel(c, 79, 67, 10);
}

function plane(c) {
  cut(c, 'M48 48L35 13Q41 11 47 15L70 47Z', blue);
  cut(c, 'M13 52L4 24Q12 20 18 26L31 43Z', brick, 1.1);
  cut(c, 'M8 44Q13 41 42 41H71Q85 41 96 53Q100 60 85 62H42C26 62 7 53 8 44Z', ivory, 1.28);
  cut(c, 'M26 57H96Q96 62 85 62H41Q32 62 26 57Z', blue, .42);
  cut(c, 'M77 43Q86 43 93 51H79Z', navy, .49);
  for (const x of [32, 41, 50, 59, 68]) oval(c, x, 49, 2.75, 3.2, navy, .53);
  cut(c, 'M30 53L16 63H7L17 53Z', brick, 1.07);
  cut(c, 'M48 56H69L42 83Q37 87 29 85Z', '#7ba2ac', 1.22);
  cut(c, 'M29 85L32 80H45L42 83Q37 87 29 85Z', brick, .4);
}

function ship(c) {
  for (const x of [28, 47]) {
    rect(c, x, 18, 12, 23, .8, brick, .76);
    rect(c, x, 18, 12, 6, .7, navy, .31);
  }
  line(c, 'M68 31V12', tire, 1.65);
  cut(c, 'M68 11L86 16L68 21Z', red, .73);
  rect(c, 23, 29, 53, 24, 2.8, ivory, .93);
  for (const x of [29, 38, 47, 56, 65]) rect(c, x, 33, 6.4, 6, 1.1, blue, .46);
  rect(c, 15, 42, 67, 17, 2.8, '#e0d8bc', .82);
  for (let x = 20; x < 78; x += 9) oval(c, x, 48, 2.2, 2.2, blue, .42);
  cut(c, 'M4 54H66L70 50H96Q92 71 77 81H18Z', navy, 1.27);
  cut(c, 'M13 71H87Q81 79 76 81H18Z', brick, .53);
  for (const x of [23, 36, 49, 62, 75]) oval(c, x, 62, 2.72, 2.72, ivory, .42);
  cut(c, 'M4 78Q17 84 26 78Q38 84 50 78Q61 84 73 78Q86 85 96 78L96 84Q87 90 73 84Q62 90 50 84Q37 90 26 84Q14 90 4 84Z', '#82aeb5', .83);
}

function bike(c) {
  wheel(c, 22, 63, 18, true);
  wheel(c, 78, 63, 18, true);
  line(c, 'M22 63L36 40L46 63Z M36 40H69L46 63M78 63L65 28', brick, 3.24);
  line(c, 'M66 31V23H79M33 36L30 29', tire, 2.1);
  rect(c, 73, 21, 9, 4.3, 1.7, wood, .66);
  cut(c, 'M21 26Q32 25 40 28L40 31H22Q19 30 21 26Z', wood, .95);
  line(c, 'M36 40L33 34M69 40L67 32', brick, 3.7);
  oval(c, 46, 63, 5, 5, navy, .88);
  line(c, 'M46 63L49 72', hub, 2.4);
  line(c, 'M45 72H53', tire, 3.2);
}

function scooter(c) {
  wheel(c, 21, 76, 8.3);
  wheel(c, 78, 76, 8.3);
  cut(c, 'M14 68Q23 59 30 69L29 72Q20 65 16 71ZM26 73H60L70 59L76 61L64 79H26Z', '#b66c46');
  line(c, 'M78 76L66 20', blue, 5.25);
  line(c, 'M66 29L64 17', hub, 3.8);
  line(c, 'M52 17H75', navy, 3.8);
  line(c, 'M51 17H58M70 17H77', wood, 5.45);
  rect(c, 68, 47, 8.8, 5, 1, navy, .78);
}

function cab(c, paint) {
  cut(c, 'M58 31H78Q83 31 86 39L94 53V68H58Z', paint, 1.11);
  cut(c, 'M69 36H79L87 51H69Z', windowBlue, .53);
  line(c, 'M68 55H72', ivory, 1.8);
  rect(c, 90, 57, 4, 5.6, 1, ivory, .55);
}

function truck(c) {
  rect(c, 8, 58, 86, 11, 2, navy, 1.1);
  cab(c, brick);
  rect(c, 4, 22, 59, 38, 2.43, teal, 1.25);
  for (let x = 10; x <= 58; x += 7.3) rect(c, x, 27, 3.5, 28, 1.5, '#749b8c', .44);
  rect(c, 64, 65, 32, 5, 1.2, hub, .58);
  for (const x of [18, 39, 79]) wheel(c, x, 68, 9.74);
}

function van(c) {
  cut(c, 'M6 65V37Q6 24 18 24H69Q79 24 86 40L93 52V67L89 70H8Z', '#77a9a1', 1.21);
  cut(c, 'M6 37Q6 24 18 24H69Q79 24 86 40L91 49H6Z', ivory, .4);
  for (const x of [11, 29, 47]) rect(c, x, 31, 15, 14, 1.94, blue, .52);
  cut(c, 'M67 31H74Q79 32 85 45H67Z', blue, .51);
  line(c, 'M65 51V64M41 54H46M69 54H74', navy, 1.35);
  rect(c, 89, 53, 4, 6, 1.1, '#edc369', .45);
  rect(c, 4, 64, 92, 6, 1.8, '#617973', .75);
  for (const x of [22, 78]) wheel(c, x, 68, 11.1);
}

function taxi(c) {
  rect(c, 38.5, 16, 16, 11, 3.3, '#896135', .8);
  rect(c, 41.5, 18, 10, 5, 1.2, ivory, .44);
  cut(c, 'M6 49Q7 45 19 44L26 28Q28 23 33 23H56Q63 23 68 31L77 44Q94 45 94 54L95 67H5Z', ochre, 1.18);
  cut(c, 'M25 44L32 29H44L43 44Z M50 29H59L70 44H50Z', blue, .52);
  rect(c, 5.5, 50, 88, 7, .4, ivory, .33);
  for (let i = 0; i < 25; ++i) rect(c, 6 + i * 3.5, 50 + i % 2 * 3.5, 3.5, 3.5, 0, tire, .2);
  rect(c, 4, 63, 92, 5, 1.3, hub, .57);
  for (const x of [22, 77]) wheel(c, x, 69, 10.67);
}

function helicopter(c) {
  line(c, 'M53 60L49 76H87Q92 76 94 73M73 63L78 76M36 76H49M60 23V36', tire, 3.1);
  cut(c, 'M57 21Q22 17 19 22Q22 27 57 24H62Q93 27 96 22Q92 17 62 21Z', navy, .84);
  oval(c, 59, 22, 4.8, 4.6, red, .73);
  cut(c, 'M9 33L17 31L22 39L53 43L42 56L13 45Z', blue);
  cut(c, 'M37 50C39 25 81 23 92 49Q99 64 79 67H53Q36 67 37 50Z', brick, 1.14);
  cut(c, 'M65 34Q84 35 89 54H65Z', windowBlue, .62);
  rect(c, 48, 38, 13, 16, 2.8, windowBlue, .6);
  cut(c, 'M39 57H93Q92 65 79 67H53Q44 67 39 57Z', '#eab973', .44);
  line(c, 'M7 28L21 50M4 46L24 33', navy, 3.9);
  oval(c, 14, 39, 3.83, 3.83, ochre, .67);
}

function tractor(c) {
  rect(c, 32, 45, 60, 22, 4, teal, 1.2);
  cut(c, 'M20 54V21H48L56 50L50 67H25Z', '#7a986a', 1.08);
  cut(c, 'M25 26H44L50 48H25Z', windowBlue, .58);
  rect(c, 15, 17, 38, 7, 1.6, teal, .93);
  line(c, 'M76 44V27L79 24', tire, 3.7);
  rect(c, 71.8, 30, 8.4, 14.5, 1.8, navy, .72);
  rect(c, 54, 41, 39, 5, 1.6, '#86a26c', .68);
  for (const x of [61, 67, 73]) line(c, 'M'+x+' 50v8', '#324b3f', 2.37);
  oval(c, 90, 51, 3.4, 3.4, '#f7d893', .83);
  for (const [cx, cy, radius] of [[28, 62, 21.6], [80, 71, 12.7]]) {
    c.save();
    c.translate(cx, cy);
    for (let i = 0; i < 13; ++i) {
      c.rotate(Math.PI * 2 / 13);
      rect(c, -radius * .17, -radius * 1.04, radius * .34, radius * .22, 1, tire, .55);
    }
    wheel(c, 0, 0, radius * .92);
    oval(c, 0, 0, radius * .53, radius * .53, ochre, .27);
    oval(c, 0, 0, radius * .2, radius * .2, wood, .3);
    c.restore();
  }
}

function ambulance(c) {
  rect(c, 7, 53, 86, 16, 2, navy);
  cab(c, ivory);
  rect(c, 5, 23, 58, 44, 3.2, ivory, 1.21);
  rect(c, 5, 53, 58, 8, 1, red, .63);
  rect(c, 71, 25, 8, 7.4, 2.1, brick, .79);
  rect(c, 64, 25, 8, 7.4, 2.1, blue, .58);
  rect(c, 62.5, 30, 18, 2.5, .5, tire, .37);
  rect(c, 12, 28, 11, 18, 2, blue, .61);
  cut(c, 'M39 28H46V35H53V42H46V49H39V42H32V35H39Z', '#377d89', .78);
  rect(c, 3, 64, 94, 5, .7, hub, .81);
  for (const x of [21, 78]) wheel(c, x, 68, 10.68);
}

function firetruck(c) {
  rect(c, 6, 36, 59, 32, 2.2, red, 1.16);
  rect(c, 9, 42, 23, 20, .9, '#d9c29f', .66);
  for (const y of [47, 52, 57]) line(c, 'M11 '+y+'h19', hub, 1.1);
  oval(c, 46, 51, 11, 11, navy, .74);
  oval(c, 46, 51, 8, 8, ivory, .4);
  oval(c, 46, 51, 4, 4, navy, .28);
  cab(c, brick);
  rect(c, 66, 27, 14, 4, .8, navy, .49);
  rect(c, 69, 22, 8, 6.6, 2, '#df8d3d', .72);
  rect(c, 3.5, 64, 93, 5, 1, hub, .72);
  rect(c, 8, 30, 16, 9, 3.1, navy, .7);
  c.save();
  c.translate(5, 25);
  c.rotate(-.14);
  for (let x = 3; x < 61; x += 7.3) rect(c, x, 0, 2.2, 10, .35, hub, .4);
  for (const y of [0, 9]) rect(c, 0, y, 64, 2.63, .33, '#695d51', .83);
  c.restore();
  for (const x of [21, 78]) wheel(c, x, 68, 10.68);
}

function wagon(c) {
  line(c, 'M60 66L88 26M14 65H58', navy, 3.6);
  line(c, 'M81 20L93 29', tire, 5.34);
  cut(c, 'M5 36H72L67 63H10Z', brick, 1.27);
  rect(c, 4, 35, 69, 6, 1.65, '#d78061', .89);
  rect(c, 13, 47, 51, 6.8, 2.8, red, .65);
  wheel(c, 20, 70, 10.4);
  wheel(c, 57, 70, 10.4);
}

function stroller(c) {
  line(c, 'M27 80L66 55L83 32H93M32 57L67 80', tire, 3.41);
  line(c, 'M85 32H94', wood, 5.4);
  wheel(c, 26, 81, 8.76, true);
  wheel(c, 67, 81, 8.76, true);
  cut(c, 'M10 42Q10 11 41 8Q54 7 65 18L39 45Z', '#cc8e77', 1.24);
  cut(c, 'M39 44L27 12Q33 9 41 8Z M39 43L53 10Q60 13 65 18Z', '#ad644e', .63);
  cut(c, 'M9 41H79Q79 62 62 65H28Q10 64 9 41Z', teal, 1.2);
  rect(c, 8, 40, 72, 5.6, 1.98, '#9db296', .8);
  oval(c, 39, 43, 4.6, 4.6, '#efd49c', .77);
}

function canoe(c) {
  cut(c, 'M3 41Q29 52 50 49Q74 52 97 41L82 59H18Z', wood, .95);
  cut(c, 'M3 41Q40 63 97 41Q90 71 74 71H26Q10 71 3 41Z', '#b7633c', 1.22);
  cut(c, 'M5 46Q39 66 95 46L93 52Q51 69 7 51Z', '#e6ac67', .43);
  line(c, 'M70 20L36 65M66 16L74 22', wood, 3.4);
  cut(c, 'M24 66L36 57Q43 55 41 64L31 81Q26 83 19 76Z', '#d8a056', .79);
  line(c, 'M39 60L27 76', '#a7743f', 1.45);
}

function motorcycle(c) {
  wheel(c, 20, 65, 16, true);
  wheel(c, 80, 65, 16, true);
  line(c, 'M20 65L39 45L49 65ZM80 65L62 29L71 23M46 64L67 38M66 37L37 44', navy, 3.93);
  line(c, 'M66 21L73 25', tire, 4.34);
  cut(c, 'M6 47Q16 35 38 45L31 51Q18 44 6 51Z M63 52Q74 40 94 49L95 55Q80 45 66 57Z', brick, 1);
  cut(c, 'M33 44H48L44 55Q32 53 33 44Z', teal, .84);
  rect(c, 18, 34, 28, 8, 3.36, '#634532', .87);
  oval(c, 51, 55, 12, 11, tire, .8);
  oval(c, 51, 55, 7.3, 7, hub, .62);
  cut(c, 'M40 46Q43 34 54 32Q62 32 66 41Q67 50 53 48Z', red, 1.1);
  oval(c, 71, 35, 6, 4.86, '#e4b25d', .75);
  rect(c, 13, 63, 44, 6.5, 2.8, hub, 1);
  rect(c, 15, 64, 19, 3.8, 1.6, '#c4b292', .4);
}

export function transportWord(c, word) {
  switch (word) {
    case 'car': case 'boat': case 'rocket': return object(c, word);
    case 'train': return place(c, 51, 50, 94, ctx => object(ctx, 'train'));
    case 'bus': return bus(c);
    case 'plane': return plane(c);
    case 'ship': return ship(c);
    case 'bike': return bike(c);
    case 'scooter': return scooter(c);
    case 'truck': return truck(c);
    case 'van': return van(c);
    case 'taxi': return taxi(c);
    case 'helicopter': return helicopter(c);
    case 'tractor': return tractor(c);
    case 'ambulance': return ambulance(c);
    case 'firetruck': return firetruck(c);
    case 'wagon': return wagon(c);
    case 'stroller': return stroller(c);
    case 'canoe': return canoe(c);
    case 'motorcycle': return motorcycle(c);
    default: throw Error('Missing vehicle ' + word);
  }
}
