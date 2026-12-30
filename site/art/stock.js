"use strict";

// All distances are in the same units as the 2:1 paper study.
// The original illustration is only a visual reference. Each piece is cut,
// lit and textured independently, so the paper grain stays with the piece.
export function paperTheatre(createCanvas, Path) {
  const width = 1776, height = 888;
  let seed = 0x31288349;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  // Form a sheet of toothy stock. Different length scales give the paper
  // broad uneven areas, clumps of pulp, and the small raised fibres.
  const N = 1024;
  const relief = new Float32Array(N * N);
  const colour = new Float32Array(N * N);
  const index = (x, y) => (x & 1023) + ((y & 1023) << 10);
  function grain(step, depth, tint, target) {
    const len = N / step;
    const source = Float32Array.from({length: len * len}, () => random() - .5);
    const mask = len - 1;
    for (let y = 0; y < N; y++) {
      const v = y / step;
      const row = Math.floor(v) * len, row2 = ((Math.floor(v) + 1) & mask) * len;
      const f = v % 1;
      for (let x = 0; x < N; x++) {
        const u = (x + y * target) / step;
        const a = Math.floor(u) & mask, b = (a+1) & mask;
        const g = u % 1;
        const n = ((1-g)*source[row+a] + g*source[row+b]) * (1-f)
          + ((1-g)*source[row2+a] + g*source[row2+b]) * f;
        relief[N*y+x] += n * depth;
        colour[N*y+x] += n * tint;
      }
    }
  }

  grain(128, 2, 6, 0);
  grain(32, 5, 4, 0);
  grain(16, 14, 3, 1);
  grain(8, 20, 6, 1);
  grain(4, 20, 7, 0);
  grain(2, 12, 4, 1);
  grain(1, 4, 5, 0);
  for (let i = 0; i < 19600; i++) {
    const u = random() * N, v = random() * N;
    const a = (random() - .73) * 2.6;
    const distance = 3 + random() ** 2 * 23;
    const value = (random() - .38) * 12;
    for (let j = 0; j < distance; j++) {
      const x = Math.round(u + j * Math.cos(a));
      const y = Math.round(v + j * Math.sin(a));
      const k = index(x, y);
      const d = Math.sin(Math.PI * j / distance) * value;
      relief[k] += d;
      colour[k] += d * .65;
      relief[index(x, y+1)] += d * .65;
    }
  }
  const light = new Float32Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const k = index(x, y);
    light[k] = colour[k] + .78*(relief[index(x+1, y+1)] - relief[index(x-1, y-1)])
      + .29*(relief[index(x+2, y+2)] - relief[index(x-2, y-2)]);
  }

  const pond = createCanvas(width, height);
  const water = pond.getContext("2d");
  const surface = water.createImageData(width, height);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const p = 4 * (y * width + x);
    const lum = 7 - 8 * y / height - 6 * x / width
      + .54 * light[index(x, y)] + .32 * light[index(y * 2, x * 2)]
      + .21 * light[index(x+238, y+37)];
    surface.data[p] = 181 + lum*1.1;
    surface.data[p+1] = 202 + lum;
    surface.data[p+2] = 196 + lum * .93;
    surface.data[p+3] = 255;
  }
  water.putImageData(surface, 0, 0);

  // Make a high-resolution cut edge with a slender raised lip. Bake the
  // contact shadow into the sprite, keeping costly lighting out of the loop.
  const resolution = 2;
  function cut(w, h, shape, rgb, depth, edge = 1, grainStrength = 1, neck = false) {
    const margin = 32;
    const W = (w + margin*2)*resolution, H = (h + margin*2)*resolution;
    const piece = createCanvas(W, H);
    const c = piece.getContext("2d");
    c.scale(resolution, resolution);
    c.translate(margin, margin);
    c.fill(new Path(shape));
    const pixels = c.getImageData(0, 0, W, H);
    const data = pixels.data;
    const alpha = new Uint8ClampedArray(W * H);
    const offX = Math.floor(random() * N), offY = Math.floor(random() * N);
    for (let y = 3; y < H-3; y++) for (let x = 3; x < W-3; x++) {
      const p = x + y*W;
      const k = index(x+offX,y+offY);
      const dx = Math.min(2, Math.max(-2, relief[k] * .079 * edge));
      const dy = Math.min(2, Math.max(-2, colour[k] * .146 * edge));
      const src = 4 * (p + Math.floor(dx) + Math.floor(dy)*W) + 3;
      const f = dx - Math.floor(dx), g = dy - Math.floor(dy);
      alpha[p] = (1-g) * ((1-f) * data[src] + f * data[src+4])
         + g * ((1-f) * data[src+4*W] + f * data[src+4*W+4]);
    }
    for (let y = 4; y < H-4; y++) for (let x = 4; x < W-4; x++) {
      const p = x + y*W;
      data[4*p+3] = alpha[p];
      if (!alpha[p]) continue;
      const back = alpha[p-2*W-1] + alpha[p-2*W-2] + alpha[p-W-1] + alpha[p-3*W-2];
      const front = alpha[p+2*W+1] + alpha[p+2*W+2] + alpha[p+W+1] + alpha[p+3*W+2];
      const overlap = neck && y > (margin+100)*resolution;
      const rim = (front-back) / 1020 * (overlap ? .22 : 1);
      const value = 12 - (x/W)*9 - (y/H)*14
          + light[index(x+offX,y+offY)] * grainStrength
          + (rim > 0 ? 53 : 32) * rim;
      data[4*p] = rgb[0] + value * .8;
      data[4*p+1] = rgb[1] + value;
      data[4*p+2] = rgb[2] + value * 1.13;
    }
    c.putImageData(pixels,0,0);
    const composite = createCanvas(W,H);
    const ctx = composite.getContext("2d");
    if (depth > 0) {
      ctx.shadowColor = "rgba(46,37,17,.28)";
      ctx.shadowOffsetX = depth * 1.45;
      ctx.shadowOffsetY = depth * 2.2;
      ctx.shadowBlur = depth * 3.3;
      ctx.drawImage(piece, 0, 0);
      ctx.shadowColor = "rgba(54,35,11,.27)";
      ctx.shadowOffsetX = depth * .58;
      ctx.shadowOffsetY = depth * 1.18;
      ctx.shadowBlur = depth * 1.35;
      if (neck) {
        // Shadow on the pond around the head, but no dark ring at the neck.
        ctx.drawImage(piece, 0, 0);
        ctx.shadowColor = "transparent";
        ctx.globalCompositeOperation = "destination-out";
        const mask = ctx.createLinearGradient(0, (margin+87)*resolution, 0, (margin+124)*resolution);
        mask.addColorStop(0, "transparent");
        mask.addColorStop(1, "#000");
        ctx.fillStyle = mask;
        ctx.fillRect(0,0,W,H);
        ctx.globalCompositeOperation = "source-over";
      }
    }
    ctx.drawImage(piece, 0, 0);
    return (context, x=0, y=0) => context.drawImage(composite, x-margin, y-margin, W/resolution, H/resolution);
  }

  const grass = [163,163,112];
  cut(198,350,"M0 347 L0 118 Q17 50 69 5 Q16 65 16 347 Z M15 347 Q37 152 153 82 Q58 156 46 347 Z M55 347 Q102 243 187 194 Q99 265 74 347 Z",grass,3, .85)(water, -2,546);
  cut(177,188,"M7 0 Q108 50 137 181 L123 181 Q99 65 0 3 Z M80 0 Q146 68 150 181 L144 181 Q131 62 66 0 Z M178 30 Q146 96 160 181 L170 181 Q159 102 178 58 Z",grass,3, .85)(water,1608,-3);

  const golden = [230,181,96];
  function duckParts() {
    // Origin at the tip of the bill in x, at the crown in y.
    const body = cut(349,274,
      "M76 96 C105 86 144 91 164 130 Q226 111 281 143 C304 157 326 155 341 141 C345 183 324 235 289 261 Q280 268 261 267 L168 268 C109 269 67 253 50 216 Q35 176 68 142 Q79 130 76 96Z",
      golden,7.3);
    const bib = cut(181,273,
      "M74 113 Q94 113 95 132 Q96 173 123 187 Q135 243 176 268 C127 269 78 260 57 228 Q31 184 68 142 Q80 128 74 113Z",
      [239,214,167],.8,.8,.84);
    const head = cut(200,141,
      "M51 53 C61 16 98 -5 130 1 C169 8 193 40 188 79 Q185 105 164 130 C145 139 116 143 86 123 C64 111 42 91 51 53Z",
      [231,188,108],6.5,.94,1.03,true);
    const beak = cut(65,91,
      "M1 72 C0 66 16 71 32 63 Q39 59 47 52 Q53 49 56 57 L62 78 Q53 92 21 85 Q3 81 1 72Z",
      [192,105,59],2.5,.65,.72);
    const upper = cut(65,90,
      "M1 72 C0 66 16 71 32 63 Q39 59 47 52 Q53 49 56 57 L62 77 Q34 88 10 78 Q3 76 1 72Z",
      [201,120,76],.48,.4,.73);
    const wing = cut(197,93,
      "M2 42 C24 4 80 -10 132 12 Q163 24 193 34 C149 77 86 104 26 72 Q4 60 2 42Z",
      [231,184,114],5.5,.8);
    const eye = cut(17,17,"M1 8 A7.4 7.4 0 1 1 15.8 8 A7.4 7.4 0 1 1 1 8Z",
      [58,50,41],.45,.28,.4);
    return (ctx, headAngle, wingAngle) => {
      body(ctx);
      bib(ctx);
      ctx.save();
      ctx.translate(122,108);
      ctx.rotate(headAngle);
      ctx.translate(-122,-108);
      head(ctx);
      beak(ctx);
      upper(ctx);
      ctx.fillStyle = "#944324";
      ctx.beginPath();
      ctx.arc(41,66,1.9,0,Math.PI * 2);
      ctx.fill();
      eye(ctx,84,52);
      ctx.restore();
      ctx.save();
      ctx.translate(140,183);
      ctx.rotate(wingAngle);
      wing(ctx,-20,-42);
      ctx.restore();
    };
  }

  // Each piece has its own grain, including the three wings.
  return { width, height, pond, light, actors: [duckParts(), duckParts(), duckParts()] };
}
