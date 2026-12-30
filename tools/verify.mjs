import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { variants, letterKey } from '../site/game/rules.js';
import { successClips, retryClips } from '../site/game/feedback.js';

import { encoding, verifyMP3 } from './counting-audio.mjs';

const root = process.argv[2] ? resolve(process.argv[2]) : dirname(fileURLToPath(import.meta.url)) + '/..';
const read = path => readFileSync(join(root,path));
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const catalog = JSON.parse(read('site/content/scenes.json'));
const groups = JSON.parse(read('site/content/words.json'));
const clips = JSON.parse(read('site/content/audio.json'));
const audit = JSON.parse(read('audit/narration.json'));
const p = audit.profile;
assert.deepEqual([p.voice,p.speed,p.language,p.synthesisTrim,p.model],['af_heart',.95,'en-us',false,'Kokoro-82M-v1.0']);
const post = p.postProcessing;
assert.deepEqual([post.sampleRateHz,post.peakCeilingDbfs,post.maximumGainDb,post.activeRmsTargetDbfs],[22050,-3,3,-16]);
assert.deepEqual(post.boundaryConditioning, { version:2, fadeMs:8, leadSilenceMs:120, tailSilenceMs:200,
  curve:'raised-cosine',speechTrimming:false,maxFadePeakPcm16:64 });

assert.deepEqual(audit.encoding,encoding);
assert.match(audit.encoder,/^ffmpeg version /);

const required = new Set(['menu.choose']);
for (const s of catalog.scenes.flatMap(variants)) {
  for (const id of [s.setupClip,s.actionClip,s.questionClip,s.helpClip]) required.add(id);
  for (const alternatives of [successClips(s),retryClips(s)]) {
    for (const id of alternatives) required.add(id);
    assert.equal(new Set(alternatives.map(id=>clips[id].sha)).size,alternatives.length,s.scene.id);
  }
  if (s.scene.operation==='choice') continue;
  if (!s.answer) required.add(s.zeroClip);
  for(let i=1;i<=s.answer;i++) required.add(s.countClip(i));
}
assert.equal(required.size,3733);
assert.deepEqual(new Set(Object.keys(audit.clips)),required);
for(const group of groups) {
  for(const raw of group.words) {
    const id = group.id+'/'+raw;
    required.add(id);
    const actual = clips[id].text;
    assert.equal(actual, raw==='burgendy' ? 'burgundy' : raw);
    for(const ch of actual) required.add(letterKey(ch));
  }
}
for(const letter of 'abcdefghijklmnopqrstuvwxyz0123456789') required.add(letterKey(letter));
assert.equal(required.size,4076);
assert.equal(Object.keys(audit.typing).length,343);
assert.deepEqual(new Set(Object.keys(clips)),required);
const allFiles = readdirSync(join(root,'site/media'), {recursive:true,withFileTypes:true}).filter(f=>f.isFile());
assert.equal(allFiles.length,required.size);
let bytesTotal=0;
const seen=new Set();
for(const [id,clip] of Object.entries(clips)) {
  const counting = !id.includes('/');
  const ext = /^(letters|numbers_counting)\//.test(id) ? 'wav':'mp3';
  assert.match(id,/^[a-z0-9_-]+(?:[./][a-z0-9_-]+)*$/);
  assert.equal(clip.file,(counting ? 'counting/' : 'typing/')+id+'.'+ext);
  assert(!seen.has(clip.file));
  seen.add(clip.file);
  const bytes = read('site/media/'+clip.file);
  assert.equal(sha(bytes),clip.sha,id);
  assert(bytes.length>1000,id);
  if (counting) {
    const proof=audit.clips[id];
    assert.equal(clip.sha,proof.mp3,id);
    assert.match(proof.audio,/^[a-f0-9]{64}$/,id);
    assert.match(proof.source,/^[a-f0-9]{64}$/,id);
    assert.equal(sha(clip.text),audit.clips[id].text,id);
    assert.equal(clip.samples,proof.samples,id);
    verifyMP3(bytes,proof.samples,id);
  } else {
    assert.equal(clip.sha,audit.typing[id].audio,id);
    assert.equal(sha(clip.text),audit.typing[id].text,id);
    if (ext==='wav') {
      assert.equal(bytes.toString('ascii',0,4),'RIFF',id);
      assert.equal(bytes.readUInt32LE(4)+8,bytes.length,id);
      assert.equal(bytes.toString('ascii',8,16),'WAVEfmt ',id);
      assert.equal(bytes.readUInt16LE(20),1,id);
    } else {
      assert.ok(bytes.toString('ascii',0,3)==='ID3' || (bytes.readUInt16BE(0)&0xffe0)===0xffe0,id);
    }
  }
  bytesTotal+=bytes.length;
}
console.log('Verified '+seen.size+' active recordings ('+bytesTotal.toLocaleString('en-US')+' bytes). All scenario and vocabulary cues resolve.');
