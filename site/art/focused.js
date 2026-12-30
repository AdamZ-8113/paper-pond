import { animal, animalKinds } from './focused-animals.js';
import { item } from './focused-items.js';
import { drawValley } from './focused-dinosaurs.js';
import { drawIsland } from './focused-treasure.js';
import { drawAdventure } from './focused-adventures.js';

export { choiceBoxes } from './focused-adventures.js';

export function focusedIcon(c, id) {
  if (animalKinds.has(id)) animal(c, id);
  else item(c, id);
}

export function drawFocused(c, story, frame) {
  switch (story.scene.theme) {
    case 'dinosaurs': drawValley(c, story, frame); break;
    case 'treasure': drawIsland(c, story, frame); break;
    case 'adventures': drawAdventure(c, story, frame); break;
    default: throw new RangeError('Unknown picture story ' + story.scene.id);
  }
}
