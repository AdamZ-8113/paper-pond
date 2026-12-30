import {test} from 'node:test';
import assert from 'node:assert/strict';
import {variants} from '../site/game/rules.js';
import {swimmers} from '../site/art/duck.js';
import {choiceBoxes} from '../site/art/focused.js';

test('Adding ducks never overtakes a neighbour or crowds the edges of the pond',()=>{
  for(const story of variants({id:'ducks',operation:'add'})) {
    if (story.start===2 && story.answer===3) continue; // hand animated opening
    for(let t=0;t<=50;t++) {
      const ducks=swimmers(story,{intro:1,action:t/50});
      if (t===0) assert.equal(ducks.length,story.start);
      if (t===50) assert.equal(ducks.length,story.answer);
      for(const {x,y,scale,i} of ducks) {
        if (t===50) {
          assert(x-171*scale>=0 && x+171*scale<=1776);
          assert(y-287*scale>=0 && y+106<=888);
        }
        for(const other of ducks) {
          if (other.i>=i) continue;
          assert(Math.abs(y-other.y)>300*scale || x-other.x>=342*scale);
        }
      }
    }
  }
});
test('Adventure hit targets are wide disjoint rectangles inside the illustration',()=>{
  assert.equal(choiceBoxes.length,3);
  let right=0;
  for(const {x,y,w,h} of choiceBoxes) {
    assert(w>400 && h>300 && x>=right && y>=0 && x+w<=1776 && y+h<=888);
    right=x+w;
  }
});
