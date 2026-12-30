/** Turn a single rigid paper cut around its attachment point. */
export function hinge(c, x, y, angle, draw, sx = 1, sy = 1) {
  c.save()
  c.translate(x,y)
  c.rotate(angle)
  c.scale(sx,sy)
  c.translate(-x,-y)
  draw()
  c.restore()
}
