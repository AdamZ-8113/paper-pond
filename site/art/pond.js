"use strict";

// All times are seconds from the beginning of the original setup clip.
// The player and the movie both use this same, finite sequence.
export const pondTiming = { action: 2.96, swim: 3.12, still: 6.74, question: 6.88 };

export function pondAnimator(stock) {
  const tau = Math.PI * 2;
  const rad = Math.PI / 180;
  const clamp = u => Math.min(1, Math.max(0, u));
  function ease(u) {
    u = clamp(u);
    return u*u*(3 - 2*u);
  }

  // Constant paddling followed by a smooth glide. Integrating the change
  // in speed gives a stop with zero forward speed and no reversal.
  function glide(u) {
    const cut = .46;
    const v = clamp((u - cut) / (1 - cut));
    return (Math.min(cut,u) + (1-cut) * (v - v**3 + .5*v**4)) / ((1+cut)/2);
  }

  // A paper crescent has a shadow, a cool underside and a pale cut edge.
  function crescent(c, x, y, length, rise, bend, thickness, pigment, opacity) {
    c.save();
    c.globalAlpha = opacity;
    c.translate(x,y);
    for (const shadow of [true,false]) {
      c.save();
      if (shadow) c.translate(.9,2);
      c.beginPath();
      c.moveTo(0,0);
      c.quadraticCurveTo(length*.49,rise*.5+bend,length,rise);
      c.quadraticCurveTo(length*.5,rise*.5+bend+2*thickness,0,0);
      c.fillStyle = shadow ? "#32494c47" : pigment;
      c.fill();
      c.restore();
    }
    c.strokeStyle = "#fffef98c";
    c.lineWidth = .9;
    c.beginPath();
    c.moveTo(0,0);
    c.quadraticCurveTo(length*.49,rise*.5+bend,length,rise);
    c.stroke();
    c.restore();
  }

  function ripples(c, x, base, force, phase) {
    const trail = force * (112 + 10*Math.sin(phase));
    const swell = 4*force*Math.sin(phase-.49);
    crescent(c,x-9-7*force,base-15+swell,116,24,6,5.2,"#ebede5",.9);
    crescent(c,x+97-6*force,base+22-swell,228+trail*.52,-2+swell,18+force*6,6.3,"#acccd1",.89);
    crescent(c,x+250,base+11,129+trail*.35,-21-swell,7,4.1,"#d3e4e4",.93);
    if (force > .001) {
      crescent(c,x+326,base+14,76+trail,8+swell,5,4.8,"#d9e9e6",.88*force);
      crescent(c,x+364,base-3,trail+57,-18-swell,2,3.2,"#e3efeb",.76*force);
    }
  }

  function bird(c, id, x, base, bob, pitch, tilt, wing, force, phase) {
    c.save();
    c.translate(x+175,base+bob);
    c.rotate(pitch*rad);
    c.translate(-175,-268);
    stock.actors[id](c, (tilt-pitch)*rad, (wing-pitch)*rad);
    c.restore();
    ripples(c, x, base, force, phase);
  }

  function paint(c, at, count=0) {
    const time = Math.max(0, Math.min(pondTiming.still, at));
    c.save();
    c.scale(c.canvas.width/stock.width, c.canvas.height/stock.height);
    c.drawImage(stock.pond,0,0);

    // The pair is already afloat. Their short initial drift comes to rest
    // before the newcomer appears. They stay in their own places.
    const first = 1 - ease((time+.6)/3.22);
    const second = 1 - ease((time+.2)/3.09);
    const firstLift = first*Math.sin(3*time);
    const secondLift = second*Math.sin(3.4*time);
    bird(c,0,190+47*first,558-4*first,
      3.6*firstLift, -.78*first, 1.4-5*first-2.5*firstLift, -.9+1.8*first, .25*first, time*3);
    bird(c,1,714+41*second,573+5*second,
      -4*secondLift, 1.1*second, -16+12*second+2*secondLift, 1.8*second, .2*second, time*3.4+1);

    if (time >= pondTiming.swim) {
      const elapsed = time - pondTiming.swim;
      const u = clamp(elapsed/3.23);
      const stroke = tau * (1.48*elapsed - .078*elapsed*elapsed);
      const push = 1 - ease((u - .49)/.41);
      const coast = 1 - ease((u - .46)/.54);
      const wake = 1 - ease((elapsed-2.04)/1.57);
      const progress = glide(u);
      // The head leads each stroke. The body rides a shallow curve into
      // the line, with a little residual lift as the last wake disperses.
      const x = 1798 - 555*progress - 4.7*push*Math.sin(stroke);
      const base = 518 + 44*ease(progress) + 15*Math.sin(Math.PI*progress);
      const bob = 6.2*push*Math.sin(stroke-1.1) + 2.4*wake*Math.sin(5*elapsed);
      const pitch = push*(1.5*Math.sin(stroke-.6) - .8) + coast*1.9*Math.sin(elapsed*3.4);
      const tilt = 6 - 9*coast + 3.55*push*Math.sin(stroke+.44) + 2.9*wake*Math.sin(3.4*elapsed+.6);
      const wing = pitch + push*2.1*Math.sin(stroke-1.34);
      bird(c,2,x,base,bob,pitch,tilt,wing,wake,stroke);
    }

    // Only used if the player asks for counting help.
    if (count > 0) {
      c.fillStyle = "#304c47";
      c.font = "56px Georgia, serif";
      c.textAlign = "center";
      c.fillText(String(count),[361,885,1414][count-1],701);
    }
    c.restore();
  }
  return { paint, bird };
}
