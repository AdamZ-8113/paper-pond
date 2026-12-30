// A pose is described by shoulders and hips, with one bend in each limb.
// Coordinates stay in the vocabulary illustration's 100-unit square.
import { cut, oval, rect, line } from './paper.js';
import { head } from './words-people.js';

const denim = '#51738a', seam = '#3c586c', sole = '#f4ddaf';

function between(c, [x, y], [u, v], draw) {
  c.save();
  c.translate(x, y);
  c.rotate(Math.atan2(v - y, u - x) - Math.PI / 2);
  draw(Math.hypot(u - x, v - y));
  c.restore();
}

// Paper strokes with softly rounded ends, including an optional taper.
export function limb(c, start, end, width, hue, depth = .68, tip = width) {
  between(c, start, end, length => {
    const a = width / 2, b = tip / 2;
    cut(c, `M${-a} 0 A${a} ${a} 0 0 1 ${a} 0 L${b} ${length}
            a${b} ${b} 0 0 1 ${-tip} 0Z`, hue, depth);
  });
}

function arm(c, p, shoulder, [ex, ey, hx, hy]) {
  const elbow = [ex, ey], wrist = [hx, hy];
  const sleeve = [(shoulder[0] + ex) / 2, (shoulder[1] + ey) / 2];
  limb(c, shoulder, elbow, 6.4, p.skin, .52, 5.75);
  limb(c, shoulder, sleeve, 8.45, p.shirt, .73, 7.9);
  limb(c, elbow, wrist, 5.82, p.skin, .46, 5.1);
  oval(c, hx, hy, 3.52, 3.67, p.skin, .51);
}

function shoe(c, x, y, angle, flip) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  if (flip) c.scale(-1, 1);
  cut(c, 'M-4 -3H3Q4 -1 8 -.5Q12 0 11 5H-4.5Z', '#9e5039', .82);
  rect(c, -4.9, 3.1, 16.4, 2.41, .78, sole, .36);
  line(c, 'M2 -.8L4 -1.2', sole, 1.13);
  c.restore();
}

function leg(c, hip, [kx, ky, ax, ay, angle = 0], far, flip) {
  const knee = [kx, ky], ankle = [ax, ay];
  const tone = far ? seam : denim;
  limb(c, hip, knee, 10.18, tone, .71, 8.75);
  limb(c, knee, ankle, 8.82, tone, .6, 7.63);
  shoe(c, ax, ay, angle, flip);
}

function shirt(c, p, shoulder, hips) {
  between(c, shoulder, hips, h => {
    const hem = h + 2;
    rect(c, -4, -8, 8, 11, 1.95, p.skin, .41);
    cut(c, `M-4 -3Q0 0 4 -3Q12 -2 11 5L12 ${hem}
            Q0 ${hem+3} -12 ${hem}L-11 4Q-12 -1 -4 -3Z`, p.shirt, 1.02);
    switch (p.clothes) {
      case 'overalls':
        cut(c, `M-9 -1L-6 -2L-4 9H4L6 -2L9 -1L10 ${hem}
                Q2 ${hem+3} -10 ${hem}Z`, denim, .59);
        for (const x of [-6, 6]) oval(c, x, 10, 1.03, 1.03, '#eeb960', .26);
        break;
      case 'stripes':
        cut(c, 'M-11 5H11L11 8H-11Z M-11.5 13H11.5L11.5 16H-11.5Z', sole, .32);
        break;
      case 'collar':
        cut(c, 'M-9 -1Q-1 7 0 0Q1 7 9 -1L5 -3H-5Z', sole, .46);
        for (const y of [7, 12]) oval(c, 0, y, .8, .8, sole, .29);
        break;
    }
  });
}

// Face is [x, y, rotation, size]. Each arm is [elbow x, elbow y, hand x,
// hand y]. Legs use the same convention and an optional angle for the shoe.
export function figure(c, p, {
  face: [fx, fy, tilt = 0, size = 47] = [50, 24],
  shoulder = [50, 41], hips = [50, 59], mood = 'smile', look = 0,
  leftArm = [35, 55, 34, 68], rightArm = [65, 55, 66, 68],
  leftLeg = [43, 74, 41, 88], rightLeg = [57, 74, 59, 88],
  forward = false, frontArm = false
} = {}) {
  const [x, y] = shoulder, [u, v] = hips;
  const a = Math.atan2(x - u, v - y), width = forward ? 6 : 8.9;
  const left = [x - width * Math.cos(a), y - width * Math.sin(a)];
  const right = [x + width * Math.cos(a), y + width * Math.sin(a)];
  const spread = forward ? 3.4 : 5.55;
  leg(c, [u + spread, v + 1], rightLeg, true, false);
  leg(c, [u - spread, v + 1], leftLeg, false, !forward);
  rect(c, u - 9, v - 2, 18, 7.32, 2.48, denim, .46);
  arm(c, p, right, rightArm);
  if (!frontArm) arm(c, p, left, leftArm);
  shirt(c, p, shoulder, hips);
  if (frontArm) arm(c, p, left, leftArm);
  head(c, p, fx, fy, size, { tilt, mood, look });
}

// Larger gestures seen in the close-ups. The origin is the palm.
export function palm(c, p, x, y, angle = 0, scale = 1, flip = false) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  c.scale(flip ? -scale : scale, scale);
  cut(c, 'M-5 9L-13 -2Q-14 -7 -10 -6L-7 -3L-8 -14C-8 -18 -4 -18 -4 -14L-3 -6L-3 -18C-3 -22 1 -22 1 -18L1 -6L2 -16C2 -20 6 -19 6 -15L5 -4L7 -11C8 -14 11 -13 10 -9L9 -1Q8 5 5 9Z', p.skin, .91);
  c.restore();
}

export function ground(c, x = 50, y = 92, r = 29) {
  oval(c, x, y, r, 2.6, '#a0ac94', .34);
}
