import { food } from './objects-food.js'
import { wildlife } from './objects-wildlife.js'
import { toys } from './objects-toys.js'

const painters = { ...food, ...wildlife, ...toys }

// Pieces use a 100-unit square. The static pose is shared by the word
// illustrations and the counting stage. Joint angles only move in-story.
export function object(c, id, pose = {}) {
  const draw = painters[id]
  if (!Object.hasOwn(painters,id)) throw new RangeError('Unknown paper object ' + id)
  draw(c, pose)
}
