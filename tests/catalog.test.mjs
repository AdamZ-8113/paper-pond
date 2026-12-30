import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { variants, choiceAt, StoryPicker, WordPicker, Digits, makeScenario, typingPrompt } from '../site/game/rules.js';

const catalog = JSON.parse(readFileSync(new URL('../site/content/scenes.json', import.meta.url)));
const groups = JSON.parse(readFileSync(new URL('../site/content/words.json', import.meta.url)));
let seed=256;
function random() { return (seed = Math.imul(seed,1664525)+1013904223>>>0)/2**32; }

test('All six original modes and all variants',()=>{
  assert.equal(catalog.scenes.length,86);
  assert.deepEqual(catalog.themes.map(t=>catalog.scenes.filter(s=>s.theme===t.id).flatMap(variants).length),
    [920,890,890,505,400,36]);
  for (const story of catalog.scenes.flatMap(variants)) {
    let {scene,answer,start,change} = story;
    if (scene.operation==='choice') {
      assert.equal(choiceAt(story,answer),scene.choices[0]);
      assert.equal(new Set([0,1,2].map(n=>choiceAt(story,n).asset)).size,3);
      continue;
    }
    assert(answer>=0 && answer<=10);
    if (story.targetsPlaces) {
      assert.equal(answer,Math.abs(change-start));
      assert.equal(story.actionQuantity,start);
      assert.equal(story.setupQuantity,change);
    } else if (['add','combine'].includes(scene.operation)) assert.equal(answer,start+change);
    else if (scene.operation==='select') assert.equal(answer,start);
    else if (scene.operation==='empty') assert.equal(answer,0);
    else assert.equal(answer,start-change);
  }
  assert.throws(()=>makeScenario(catalog.scenes[0],2,4),RangeError);
});

test('Each bag includes each story exactly once and avoids adjacent equivalent activities',()=>{
  const picker=new StoryPicker(catalog,random);
  for(const {id} of catalog.themes) {
    const set=catalog.scenes.filter(s=>s.theme===id);
    let last='';
    const lastPair=new Map();
    for(let n=0;n<50;n++) {
      const seen=new Set();
      for (let i=0;i<set.length;i++) {
        const {scene,start,change}=picker.next(id);
        const event=[scene.asset,scene.setting,scene.motion].join('/');
        assert.notEqual(event,last);
        last=event;
        assert.notDeepEqual([start,change],lastPair.get(scene.id));
        lastPair.set(scene.id,[start,change]);
        seen.add(scene.id);
      }
      assert.equal(seen.size,set.length);
    }
  }
});
test('Nature begins with the approved duck round. Specific stories can also be chosen',()=>{
  const picker=new StoryPicker(catalog,random);
  const s=picker.next('nature');
  assert.deepEqual([s.scene.id,s.start,s.change],['ducks',2,1]);
  assert.equal(picker.next('food','muffins').scene.id,'muffins');
  assert.throws(()=>picker.next('nature','muffins'));
});
test('Physical keypad accepts ten, immediate one, pending one and zero',()=>{
  const d=new Digits();
  assert.equal(d.push(1,1),1);
  assert.equal(d.push(1,10),null);
  assert.equal(d.push(0,10),10);
  assert.equal(d.push(0,0),0);
  assert.equal(d.push(1,3),null);
  assert.equal(d.push(3,3),3);
  d.push(1,10);
  d.reset();
  assert.equal(d.push(0,0),0);
  d.push(1,10);
  assert.equal(d.flush(),1);
  assert.equal(d.flush(),null);
});
test('Manual picks cannot strand two identical activities next to each other',()=>{
  const picker = new StoryPicker(catalog, random);
  const dinos = catalog.scenes.filter(s=>s.theme==='dinosaurs');
  let last='';
  for(let i=0;i<1500;i++) {
    const manual=random()<.25 ? dinos[Math.floor(random()*dinos.length)].id : undefined;
    const {scene}=picker.next('dinosaurs',manual);
    const key=[scene.setting,scene.asset,scene.motion].join('/');
    if (!manual) assert.notEqual(key,last);
    last=key;
  }
});
test('Keep the recording and use the correct spelling',()=>{
  const clips=JSON.parse(readFileSync(new URL('../site/content/audio.json',import.meta.url)));
  assert.deepEqual(typingPrompt({id:'colors'},'burgendy',clips),
    {raw:'burgendy',key:'colors/burgendy',text:'burgundy'});
});
test('Ten word lists, 316 entries, no immediate repeats across reshuffles',()=>{
  assert.equal(groups.length,10);
  assert.equal(groups.flatMap(g=>g.words).length,316);
  const picker=new WordPicker(random);
  for (const g of groups) {
    for (const raw of g.words) assert.match(raw,/^[a-z0-9]+$/);
    let previous='';
    for(let i=0;i<8;i++) {
      const bag = new Set();
      for(let j=0;j<g.words.length;j++) {
        const next=picker.next(g);
        assert.notEqual(next,previous);
        previous=next;
        bag.add(next);
      }
      assert.deepEqual(bag,new Set(g.words));
    }
  }
});
