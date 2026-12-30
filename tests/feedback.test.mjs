import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Feedback,successClips,retryClips} from '../site/game/feedback.js';
import {variants} from '../site/game/rules.js';

const content=name=>JSON.parse(readFileSync(new URL('../site/content/'+name+'.json',import.meta.url)));
const {scenes}=content('scenes');
const clips=content('audio');
const all=scenes.flatMap(variants);
const numbers=all.filter(s=>s.scene.operation!=='choice');
const pictures=all.filter(s=>s.scene.operation==='choice');
const words='zero one two three four five six seven eight nine ten'.split(' ');
const text=id=>clips[id].text;

test('each success speaks the correct amount or a picture ending for this story',()=>{
  for (const s of all) {
    const choice=s.scene.operation==='choice';
    const success=successClips(s);
    const retry=retryClips(s);
    assert.equal(new Set(success.map(text)).size,choice?2:5);
    assert.equal(new Set(retry.map(text)).size,5);
    const emptyOrMatching=!choice && (!s.answer || s.targetsPlaces);
    assert.equal(retry.includes(s.retryClip),!emptyOrMatching);
    assert.equal(retry.includes('retry.listen'),emptyOrMatching);
    assert.equal(retry.includes('retry.notice'),emptyOrMatching);
    assert.ok(success.includes(s.correctClip));
    assert.equal(retry.includes('retry.picture'),choice);
    assert.equal(retry.includes('retry.count'),!choice && !emptyOrMatching);
    for (const id of success) {
      const amounts=text(id).toLowerCase().match(/[a-z]+/g).filter(word=>words.includes(word));
      if (choice) {
        assert.ok(id.startsWith(s.scene.id+'.'));
        assert.deepEqual(amounts,[]);
      } else {
        assert.deepEqual(amounts,[words[s.answer]],id);
        if (id.startsWith(s.scene.id+'.') && s.answer>0) {
          const noun=s.answer===1?s.scene.singular:s.scene.plural;
          const phrase=' '+text(id).toLowerCase().replace(/[^a-z]+/g,' ')+' ';
          assert.ok(phrase.includes(' '+noun.toLowerCase()+' '),id);
        }
      }
    }
  }
});

test('phrasing rotates across answers, themes and previews without repeating at a refill',()=>{
  for (const random of [()=>0,()=>.999,()=>.45]) {
    const f=new Feedback(random);
    const orders={success:[],retry:[]};
    for (let i=0;i<300;i++) {
      const s=numbers[i*157%numbers.length];
      const r=i%2?s:pictures[i%pictures.length];
      const success=f.peek(s,'success');
      const retry=f.peek(r,'retry');
      f.peek(numbers[0],'success');
      f.peek(pictures[0],'retry');
      assert.equal(f.take(r,'retry'),retry);
      assert.equal(f.take(s,'success'),success);
      orders.success.push(successClips(s).indexOf(success));
      orders.retry.push(retryClips(r).indexOf(retry));
    }
    for (const order of Object.values(orders)) {
      assert.notEqual(order[0],0);
      for(let i=0;i<order.length;i++) {
        assert.notEqual(order[i],order[i-1]);
        assert.notEqual(order[i],order[i-2]);
        if (i%5===0) assert.deepEqual(order.slice(i,i+5).sort(),[0,1,2,3,4]);
      }
    }
  }
});

test('each adventure alternates its endings independently of picture position',()=>{
  const f=new Feedback();
  const first=new Map();
  for (const s of pictures.filter(s=>s.answer===0)) first.set(s.scene.id,f.take(s,'success'));
  for (const s of pictures.filter(s=>s.answer===2)) assert.notEqual(f.take(s,'success'),first.get(s.scene.id));
  for (const s of pictures.filter(s=>s.answer===1)) assert.equal(f.take(s,'success'),first.get(s.scene.id));
});

test('short responses preserve the target, singular, zero and matching relationship',()=>{
  assert.equal(text('ducks.response.03'),'Three ducks altogether.');
  assert.equal(text('apples.response.01'),'One apple left.');
  assert.equal(text('apples.response.00'),'Zero apples left.');
  assert.equal(text('dino-eggs.response.03'),'We need three more eggs.');
  assert.equal(text('dino-bowls.response.01'),'There is one extra bowl.');
  assert.equal(text('dino-raft.response.01'),'One dinosaur needs the next ride.');
});
