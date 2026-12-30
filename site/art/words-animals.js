// The counting characters keep their own faces when they visit word practice.
import { cut, oval, rect, line, place } from './paper.js';
import { focusedIcon } from './focused.js';
import { object } from './objects.js';
import { duckIcon } from './duck.js';

const ink = '#37302a', cream = '#fbf0d5', charcoal = '#4d4744', cocoa = '#744932';

function dot(c, x, y, r = 1.8, hue = ink) {
  oval(c, x, y, r, r, hue, .22);
}

function hoof(c, x, top, w, bottom, hue, foot = charcoal) {
  c.save();
  c.translate(x, top);
  const h = bottom - top;
  cut(c, `M0 0 q${w*.55} -5 ${w+1} 0 L${w} ${h} H1Z`, hue, .82);
  cut(c, `M1 ${h-4} H${w} l1.5 4 H1Z`, foot, .35);
  c.restore();
}

function cow(c) {
  // Tail and cream legs, then the black patches of a Holstein.
  line(c, 'M29 34Q13 32 12 54Q12 63 9 66', charcoal, 2.3);
  cut(c, 'M10 60Q14 69 5 74Q2 65 10 60Z', charcoal);
  hoof(c, 28, 55, 9, 84, '#bdac97');
  hoof(c, 57, 55, 9, 84, '#bdac97');
  oval(c, 36, 66, 11, 6.8, '#df9e83', .7);
  rect(c, 30, 69, 3.3, 7, 1.65, '#dd9c80', .5);
  rect(c, 38, 69, 3.3, 7, 1.65, '#dd9c80', .5);
  cut(c, 'M15 51C15 33 24 30 41 30H66Q73 47 68 60C65 74 20 74 16 60Z', cream, 1.25);
  cut(c, 'M19 37Q25 29 45 30C52 39 46 48 38 45C31 43 25 51 19 37Z M47 69C40 59 51 55 54 58C62 58 62 49 70 49Q70 68 47 69Z', charcoal, .27);
  hoof(c, 18, 54, 9, 88, cream);
  hoof(c, 47, 56, 9, 88, cream);
  cut(c, 'M47 57Q52 52 57 56L56.6 65Q52 68 47 64Z', charcoal, .3);
  cut(c, 'M59 24Q50 22 56 11Q58 19 65 15L80 15Q87 19 90 11Q96 23 84 24Z', '#c89a58');
  cut(c, 'M58 24Q43 16 41 22Q43 33 58 31Z M85 24Q93 17 98 22Q97 31 85 31Z', charcoal);
  oval(c, 72, 35, 18.6, 20.8, cream, 1.15);
  cut(c, 'M55 27Q61 14 69 15Q68 22 61 25Q59 35 54 36Z', charcoal, .27);
  dot(c, 64, 31, 2);
  dot(c, 81, 31, 2);
  oval(c, 72, 46, 17.4, 10.8, '#e5ac94');
  dot(c, 65, 44, 1.9, '#874d3c');
  dot(c, 79, 44, 1.9, '#874d3c');
}

function pig(c) {
  const rose = '#df9f8d', pink = '#e8ac9a', mauve = '#b16c5c';
  line(c, 'M23 50C7 50 6 36 12 37C18 39 12 47 5 41', mauve, 2.5);
  hoof(c, 28, 59, 9, 81, mauve, cocoa);
  hoof(c, 57, 59, 9, 81, mauve, cocoa);
  oval(c, 44, 51, 30, 22, rose, 1.3);
  hoof(c, 19, 60, 9, 85, rose, cocoa);
  hoof(c, 48, 60, 9, 85, rose, cocoa);
  cut(c, 'M53 39Q47 31 50 17Q62 15 66 29L77 30Q82 18 93 19Q93 31 88 39Z', rose);
  cut(c, 'M55 33L53 21Q61 22 63 30Z M81 31Q85 23 90 23L88 34Z', '#b85d57', .25);
  oval(c, 71, 45, 23, 21, pink, 1.12);
  dot(c, 62, 40, 2);
  dot(c, 82, 40, 2);
  oval(c, 73, 52, 11.5, 8.7, '#d8766c');
  oval(c, 68.5, 52, 1.64, 2.65, '#774137', .2);
  oval(c, 77.5, 52, 1.64, 2.65, '#774137', .2);
}

function horse(c, zebra = false) {
  const [hide, shade, mane, muzzle] = zebra
    ? [cream, '#afa99c', '#393b3b', '#666762']
    : ['#b86e40', '#804927', '#603a2c', '#dfac76'];
  cut(c, 'M27 36C7 30 10 57 3 70C18 72 18 53 28 48Z', mane);
  if (!zebra) cut(c, 'M21 40Q13 40 12 58Q17 47 21 40Z', '#865438', .4);
  hoof(c, 31, 51, 8, 87, shade);
  hoof(c, 60, 49, 8, 87, shade);
  cut(c, 'M43 41Q48 15 65 14Q78 12 82 21L64 43Z', mane, 1.1);
  cut(c, 'M19 48C21 29 36 34 46 35Q54 36 60 23L67 18L78 29L70 51C66 69 36 64 27 63Q17 61 19 48Z', hide, 1.2);
  hoof(c, 20, 51, 9, 91, hide);
  hoof(c, 49, 53, 9, 91, hide);
  cut(c, 'M65 23Q59 17 63 7Q71 11 72 20L75 17Q75 10 83 8L81 26Z', hide);
  cut(c, 'M65 11L69 19L66 18Z', muzzle, .18);
  cut(c, 'M66 18Q78 12 84 22L94 35Q98 41 93 45Q88 50 82 45L68 39C61 37 57 24 66 18Z', hide, 1);
  if (zebra) {
    cut(c, 'M22 40Q25 35 29 35L30 43L21 52L28 41Z M34 34L39 34L43 56Z M44 35Q50 35 52 33L48 51Z M55 30L59 24L60 48Z M69 39L67 46L61 37Z M65 51L61 56L54 43Z M23 49L28 46L26 53L21 54Z M32 52L37 58L40 62L34 61Z', mane, .18);
    cut(c, 'M20 55L29 57L29 60L20 59Z M21 64L29 65L29 69L21 67Z M21 72L29 73L29 76L21 75Z M49 53L59 55L59 60L49 58Z M49 63L58 65L58 69L49 67Z M50 73L58 73L58 77L50 76Z', mane, .2);
    cut(c, 'M63 21L69 25L61 26Z M62 30L72 34L64 34Z M77 18L78 24L82 20Z M82 22L81 30L86 26Z M88 29L85 34L91 32Z', mane, .17);
  } else {
    cut(c, 'M61 17Q71 12 80 18Q76 22 68 23L69 20Q65 20 63 25Z', mane);
    cut(c, 'M78 19L82 20L88 31L84 33Z', cream, .3);
  }
  oval(c, 88, 39, 8.3, 8, muzzle, .6, .6);
  dot(c, 91, 37, 1.3);
  dot(c, 74, 27, 1.96);
}

function wool(c) {
  const fleece = '#f8efd8', face = '#786454';
  for (const x of [19, 32, 46, 59]) hoof(c, x, 55, 7.7, x % 2 ? 84 : 88, face);
  oval(c, 15, 47, 9, 8.3, '#ded0b1', .65);
  cut(c, 'M15 44Q10 33 22 29Q24 20 35 23Q46 13 54 23Q65 21 67 33L71 53Q69 71 59 68Q51 78 42 72Q32 77 25 68C13 70 7 54 15 44Z', fleece, 1.38);
  cut(c, 'M18 45Q15 36 26 36Q27 29 37 31Q30 34 30 40Q19 37 18 45Z M38 58Q49 65 53 56Q53 69 38 58Z', '#e2d3b7', .21);
  oval(c, 55, 38, 10, 5, face, 1, -.63);
  oval(c, 86, 38, 10, 5, face, 1, .63);
  cut(c, 'M54 32Q69 19 85 32Q88 58 70 59Q53 58 54 32Z', face);
  dot(c, 63.8, 40, 2.05, ink);
  dot(c, 76.5, 40, 2.05, ink);
  cut(c, 'M66 46Q70 45 74 46Q72 50 70 50Q68 50 66 46Z', ink, .35);
  cut(c, 'M53 30Q49 20 59 19Q66 10 73 17Q82 13 86 23Q92 34 80 32Q73 37 66 32Q57 36 53 30Z', fleece);
}

function goat(c) {
  const fawn = '#c69a68', tan = '#a5774e';
  cut(c, 'M24 40Q15 30 5 34Q6 46 22 48Z', fawn);
  for (const x of [30, 57]) hoof(c, x, 53, 7, 87, tan);
  cut(c, 'M14 46C19 28 38 42 54 36Q64 28 64 23L76 27Q73 65 54 66Q18 71 14 46Z', fawn, 1.16);
  cut(c, 'M18 42Q25 34 42 38Q37 43 38 49Q28 46 18 42Z', tan, .27);
  hoof(c, 16, 52, 8, 91, fawn);
  hoof(c, 47, 55, 8, 91, fawn);
  cut(c, 'M73 24Q75 13 63 4Q81 8 80 23Z M61 24Q61 14 48 7Q66 8 67 23Z', cocoa, .9);
  cut(c, 'M65 26Q54 20 46 29Q56 35 65 30Z M80 23Q89 18 97 23Q90 31 80 29Z', tan);
  cut(c, 'M67 43Q67 54 74 63L78 56L80 60L82 45Z', cream, .86);
  cut(c, 'M58 26Q67 14 83 24L87 38Q92 50 79 51Q61 47 58 26Z', fawn, 1);
  cut(c, 'M73 20L77 20L85 39L78 42Z', cream, .22);
  oval(c, 79.8, 43, 10, 7.4, '#e1c194', .8, .35);
  dot(c, 68, 31, 1.9);
  dot(c, 81, 29, 1.6);
  cut(c, 'M79 39Q83 38 87 39Q84 43 82 43Z', charcoal, .25);
}

function deer(c) {
  const fur = '#c58b52';
  cut(c, 'M22 51Q12 40 6 43Q7 57 22 57Z', cream);
  for (const x of [31, 55]) hoof(c, x, 62, 5.8, 91, '#99643f');
  cut(c, 'M16 56Q20 43 33 45C52 49 53 49 61 33L74 35Q70 64 60 68Q44 75 23 67Q15 64 16 56Z', fur, 1.1);
  cut(c, 'M69 40Q61 54 55 58Q56 68 29 66Q63 80 68 54L72 40Z', '#ebcf9d', .26);
  hoof(c, 19, 58, 6, 95, fur);
  hoof(c, 46, 62, 6, 95, fur);
  for (const [x, y, r] of [[26,51,1.8],[31,55,1.6],[36,51,2],[41,56,1.8],[47,53,1.3],[37,60,1.2],[23,56,1]]) dot(c, x, y, r, cream);
  line(c, 'M64 31Q49 21 51 8M57 24Q45 22 43 14M54 18Q59 14 58 8M73 30Q84 24 82 6M80 23Q89 21 90 14M82 18Q75 14 76 9', '#7c5033', 2.65);
  cut(c, 'M64 32Q45 21 42 28Q51 41 65 37Z M75 30Q83 21 95 25Q89 36 78 35Z', fur);
  cut(c, 'M62 35Q55 30 48 30Q54 34 62 35Z', '#e8bb87', .2);
  oval(c, 69, 38, 14.5, 13.6, fur);
  oval(c, 79, 45, 9.3, 6.5, '#eed5aa', .6, .14);
  oval(c, 86, 43, 3.6, 2.6, charcoal, .46);
  dot(c, 68, 38, 1.98);
}

function giraffe(c) {
  const hide = '#e3b362', shade = '#c89141', spots = '#9d5d33';
  line(c, 'M22 52Q12 51 11 68', shade, 2.2);
  cut(c, 'M11 65Q15 72 7 76Q3 71 11 65Z', spots);
  for (const x of [29, 51]) hoof(c, x, 59, 6, 90, shade, cocoa);
  cut(c, 'M44 53Q57 30 57 17L65 18L55 54Z', spots, .9);
  cut(c, 'M18 56Q20 47 30 47Q48 48 49 42Q54 35 59 18L70 20L59 58Q55 69 38 68Q16 67 18 56Z', hide, 1.1);
  hoof(c, 18, 57, 6.8, 94, hide, cocoa);
  hoof(c, 43, 59, 6.8, 94, hide, cocoa);
  line(c, 'M63 17L60 7 M72 17L75 7', shade, 2.7);
  dot(c, 60, 6, 2.55, spots);
  dot(c, 75, 6, 2.55, spots);
  cut(c, 'M64 17Q58 9 49 12Q53 21 64 20Z M72 17Q82 8 88 12Q86 21 72 21Z', shade);
  oval(c, 68.8, 22, 13, 10.9, hide);
  for (const [x, y, r] of [[24,53,3.3],[32,57,3],[37,51,3],[41,62,2.5],[49,55,4.3],[56,46,3],[58,35,3.4],[63,27,3],[21,66,2],[46,70,1.9]]) {
    oval(c, x, y, r, r * .84, spots, .27, x * .7);
  }
  oval(c, 79, 28, 11.6, 6.5, '#f3d59d', .9, .16);
  dot(c, 86, 27, 1.2, cocoa);
  dot(c, 72, 20, 1.72);
}

function chicken(c) {
  const russet = '#b76035', orange = '#dfa047', red = '#b3483a';
  line(c, 'M44 66L39 85H47M39 85L35 87M62 68L63 85H71M63 85L59 87', '#b67c38', 3.25);
  cut(c, 'M38 61C20 62 9 46 4 28Q20 26 34 47Q21 30 20 17Q41 22 44 46Z', '#4a7062');
  cut(c, 'M41 61Q19 68 5 49Q21 45 41 61Z', '#62877d');
  cut(c, 'M64 27Q58 14 67 14Q67 6 73 9L77 16Q84 9 86 17L82 26Z', red);
  oval(c, 82, 39, 6, 9, red, .65, -.15);
  cut(c, 'M18 47Q35 49 48 40Q56 16 70 20Q85 19 85 32C84 40 80 45 80 59C75 82 26 84 18 47Z', russet, 1.25);
  cut(c, 'M43 43Q54 17 70 20Q84 20 85 32L80 50L74 45L68 52L65 45L56 51L56 45Z', '#f1d8ac', .65);
  cut(c, 'M25 45Q40 47 52 43C65 40 68 62 53 65Q32 66 25 45Z', '#d78d4d');
  cut(c, 'M82 29L97 35L83 38Z', orange, .75);
  dot(c, 74, 30, 2.1);
}

function elephant(c) {
  const gray = '#7a9097', light = '#91a7a8', shade = '#546b77';
  line(c, 'M26 38Q12 35 10 56', shade, 2);
  oval(c, 9, 57.5, 2.7, 4.1, shade, .55, .34);
  for (const x of [30, 55]) rect(c, x, 55, 13, 27, 3, shade, .9);
  oval(c, 42, 49, 28, 25, gray, 1.22, -.12);
  for (const x of [16, 41]) {
    rect(c, x, 53, 14.8, 33, 3, gray, .8);
    for (const dx of [6, 11]) oval(c, x + dx, 83.5, 2.25, 2, '#bac4bd', .35);
  }
  cut(c, 'M44 38Q44 15 63 16C90 15 82 52 86 60Q89 65 92 58L97 60C96 77 79 75 77 63L74 49Q63 59 48 50Z', light, 1.03);
  line(c, 'M82 42l2 -.4M82.5 47l2 -.3M83.5 52l1.6 -.4', shade, 1.2);
  cut(c, 'M62 27Q34 10 32 31C29 48 54 67 59 51Q63 41 62 27Z', '#63808d', 1.12);
  cut(c, 'M55 30Q40 21 40 34Q42 48 55 47Z', '#bf9991', .4);
  cut(c, 'M66 50Q70 60 81 57Q74 55 73 48Z', cream, .68);
  dot(c, 73, 35, 2.12);
}

function monkey(c) {
  const body = '#975f38', fur = '#af7340', face = '#efd09c';
  cut(c, 'M45 72C31 88 12 82 10 70C7 56 23 54 24 63C25 69 20 69 20 65Q19 62 16 66C13 76 31 80 40 64Z', body, 1.12);
  oval(c, 52, 61, 18, 25, body);
  oval(c, 54, 65, 12, 18, face, .56);
  for (const side of [false, true]) {
    place(c, 53, 50, 100, ctx => {
      cut(ctx, 'M39 49Q27 52 27 73Q30 80 35 75Q35 63 43 56Z', fur, .8);
      oval(ctx, 31, 74, 4.4, 4, face, .6);
      cut(ctx, 'M44 82Q44 68 37 72Q30 74 34 83Q38 88 48 88Z', fur, .85);
      oval(ctx, 44, 85, 6, 4.2, face, .75, .1);
      oval(ctx, 29, 32, 10.4, 9.7, body, .9);
      oval(ctx, 29, 32, 6.3, 6.4, '#d49368', .4);
    }, 0, side);
  }
  oval(c, 53, 33, 23, 22.2, body, 1.18);
  cut(c, 'M53 26C37 8 27 40 43 42Q40 52 53 52Q66 52 63 42C79 40 69 8 53 26Z', face, .73);
  dot(c, 45, 33, 1.9);
  dot(c, 61, 33, 1.9);
  oval(c, 53, 40, 3.2, 1.86, cocoa, .32);
  line(c, 'M48 44Q53 48 58 44', cocoa, 1.32);
}

function tiger(c) {
  const fur = '#d98540', under = '#f4deb8', stripes = '#483c32';
  cut(c, 'M30 52C17 53 17 42 16 29Q15 20 8 21Q4 22 6 26C14 26 0 65 29 60Z', fur);
  cut(c, 'M6 26Q4 18 14 23L15 26L10 29Z M10 34L16 31L16 34L10 37Z M10 40L16 38L17 42L10 45Z M12 51L18 46L19 50L15 55Z', stripes, .24);
  for (const x of [33, 60]) {
    rect(c, x, 54, 8.5, 28, 3.1, '#a86334', .7);
    rect(c, x, 78, 13, 6, 2, '#c89c6f', .43);
  }
  cut(c, 'M21 56Q23 41 40 41H67Q80 58 67 68Q50 74 28 64Z', fur, 1.16);
  cut(c, 'M25 60Q54 67 70 56Q71 77 25 64Z', under, .26);
  cut(c, 'M30 43L35 42L39 55Z M40 41H47L45 57Z M51 41H57L51 53Z', stripes, .32);
  for (const x of [22, 49]) {
    rect(c, x, 53, 10.8, 36, 4.4, fur, .89);
    rect(c, x, 81.5, 14, 7.5, 3.2, under, .53);
    cut(c, `M${x} 60l7 3 -7 1Z M${x} 69l7 2 -7 2Z`, stripes, .19);
  }
  for (const x of [55, 86]) {
    dot(c, x, 20, 8, stripes);
    dot(c, x, 20, 4.6, '#d99968');
  }
  cut(c, 'M48 35Q49 14 70 14Q91 14 92 34L94 44Q92 56 70 57Q47 55 47 44Z', fur, 1.12);
  cut(c, 'M57 18L62 15L64 27Z M67 14H73L70 26Z M79 16L83 19L77 27Z M49 32L56 37L48 36Z M92 32L85 37L92 36Z M47 40L56 42L48 45Z M93 40L84 42L93 45Z', stripes, .22);
  cut(c, 'M56 44C57 38 66 38 70 41C74 38 83 38 84 44Q84 54 70 54Q56 54 56 44Z', under, .73);
  dot(c, 60, 34, 1.94);
  dot(c, 80, 34, 1.94);
  cut(c, 'M65 39Q70 37 75 39Q73 43 70 43Q67 43 65 39Z', ink, .43);
  line(c, 'M70 43V47Q67 50 65 47M70 47Q73 50 75 47', ink, 1.22);
}

function owl(c) {
  const bark = '#785840', feathers = '#ab7852', belly = '#e2b876';
  cut(c, 'M41 74L36 94H65L59 74Z', bark);
  oval(c, 50, 52, 31.5, 35, feathers, 1.24);
  oval(c, 50, 61, 21, 23, belly, .75);
  for (let i = 0; i < 3; ++i) {
    for (let j = 0; j < 3 - i; ++j) cut(c, `M${36+i*5+j*10} ${57+i*7}q4 2 8 0q-4 7 -8 0Z`, '#a36538', .23);
  }
  cut(c, 'M29 39Q41 55 21 77Q7 45 29 39Z M71 39Q59 55 79 77Q93 45 71 39Z', bark);
  cut(c, 'M23 10L36 17Q50 12 64 17L77 10L75 30Q77 53 50 53Q23 53 25 30Z', bark, 1.1);
  for (const x of [38, 62]) {
    oval(c, x, 35, 12.8, 13.7, cream, .71);
    dot(c, x, 35, 7.6, '#c49242');
    dot(c, x, 35, 5.3);
    dot(c, x - 1.5, 33, 1.22, cream);
    rect(c, x - 3, 80, 7, 7, 3.2, '#bc7c38', .8);
  }
  cut(c, 'M45 44L50 41L55 44L50 52Z', '#d7843c', .85);
}

function whale(c) {
  const skin = '#568799', water = '#6badb9';
  cut(c, 'M5 37Q15 35 21 47Q21 36 32 32Q34 45 24 51L30 61L20 66Q19 55 17 52Q6 49 5 37Z', skin);
  cut(c, 'M17 49Q28 63 43 46C63 21 94 37 95 57C96 89 26 90 17 49Z', skin, 1.26);
  cut(c, 'M29 67Q51 76 94 60C91 84 46 84 29 67Z', '#b8d1d0', .47);
  cut(c, 'M61 61Q63 77 38 80Q45 60 61 61Z', '#3a6c81');
  dot(c, 77, 54, 2.3);
  cut(c, 'M62 29C60 15 44 13 42 23Q50 20 62 29Z M65 29Q65 14 80 16Q84 16 83 22Q73 19 65 29Z M62 21Q54 5 63 7Q68 10 62 21Z', water, .86);
}

function dolphin(c) {
  cut(c, 'M38 46Q52 29 42 17Q60 18 62 40Z', '#617d8d');
  cut(c, 'M27 65Q18 61 4 70Q14 75 24 72Q23 82 36 87Q41 76 27 65Z', '#598196');
  cut(c, 'M24 72C26 26 73 19 82 44L96 49C96 56 82 53 79 54Q39 55 27 73Z', '#779bab', 1.21);
  cut(c, 'M29 71Q46 46 75 49Q87 53 96 49C95 57 84 54 76 56Q44 55 29 71Z', '#c4d5d1', .47);
  cut(c, 'M50 46Q51 66 73 66Q62 51 61 47Z', '#52798c', .88);
  dot(c, 73, 42, 1.87);
}

export function animalWord(c, word) {
  switch (word) {
    case 'dog': case 'cat': case 'lion': case 'bear': case 'snake':
    case 'leopard': case 'cheetah': return focusedIcon(c, word);
    case 'bird': case 'fish': case 'frog': case 'turtle':
    case 'penguin': return object(c, word);
    case 'rabbit': return place(c, 52, 50, 93, ctx => object(ctx, word));
    case 'duck': return place(c, 47, 50, 92, duckIcon);
    case 'cow': return cow(c);
    case 'pig': return pig(c);
    case 'horse': return horse(c);
    case 'zebra': return horse(c, true);
    case 'sheep': return wool(c);
    case 'goat': return goat(c);
    case 'deer': return deer(c);
    case 'giraffe': return giraffe(c);
    case 'chicken': return chicken(c);
    case 'elephant': return elephant(c);
    case 'monkey': return monkey(c);
    case 'tiger': return tiger(c);
    case 'owl': return owl(c);
    case 'whale': return whale(c);
    case 'dolphin': return dolphin(c);
    default: throw Error('Missing animal ' + word);
  }
}
