import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {verifyMP3,verifyDecoded} from '../tools/counting-audio.mjs';
import {Narrator} from '../site/game/narrator.js';

test('MP3 checks reject missing frames, bad format and a shortened master duration',()=>{
  const bytes=readFileSync(new URL('../site/media/counting/ducks.setup.02.mp3',import.meta.url));
  const audit=JSON.parse(readFileSync(new URL('../audit/narration.json',import.meta.url)));
  const {samples}=audit.clips['ducks.setup.02'];
  const frames=verifyMP3(bytes,samples,'duck');
  assert.ok(frames>=samples && frames<samples+576);
  assert.throws(()=>verifyMP3(bytes.subarray(0,-1),samples,'duck'),/MP3 size/);
  assert.throws(()=>verifyMP3(bytes,frames+1,'duck'),/duration/);
  assert.throws(()=>verifyMP3(bytes,frames-576,'duck'),/duration/);
  const damaged=Buffer.from(bytes);
  damaged[damaged.indexOf('Xing')-10]=0;
  assert.throws(()=>verifyMP3(damaged,samples,'duck'),/mono/);
});

test('full decoded audio allows quiet padding but rejects cuts, swaps, clipping and noisy edges',()=>{
  const count=22050;
  const master=Buffer.alloc(count*2);
  const decoded=Buffer.alloc((count+44)*4);
  master.writeInt16LE(16384,10000);
  decoded.writeFloatLE(.5,20000);
  const check=()=>verifyDecoded(master,decoded,'test',count+44);
  check();
  assert.throws(()=>verifyDecoded(master,decoded.subarray(0,-4),'test',count+44),/sample count/);
  decoded.writeFloatLE(.25,decoded.length-4);
  assert.throws(check,/guard/);
  decoded.writeFloatLE(0,decoded.length-4);
  decoded.writeFloatLE(1,20000);
  assert.throws(check,/clipped/);
  decoded.writeFloatLE(-.5,20000);
  assert.throws(check,/differs/);
});

test('short browser decodes regain only missing silence, longer audio is left intact',async t=>{
  t.mock.method(globalThis,'fetch',async()=>new Response(new Uint8Array([1])));
  const voice=new Narrator({example:{file:'counting/test.mp3',samples:22050,
    sha:'4bf5122f344554c53bde2ebb8cd2b7e3d1600ad631c385a5d7cce23c7785459a'}},{volume:80,speed:100},()=>{});
  for (const rate of [44100,48000]) {
    const createBuffer=(channels,length,sampleRate)=>{
      const data=new Float32Array(length);
      return {numberOfChannels:channels,length,sampleRate,getChannelData:()=>data,
        copyToChannel:(source,channel)=>{assert.equal(channel,0);data.set(source);}};
    };
    let input=createBuffer(1,rate-Math.round(.052*rate),rate);
    input.getChannelData(0).fill(.2,4000,12000);
    voice.ctx={createBuffer,decodeAudioData:async()=>input};
    const restored=await voice.decode('example');
    assert.equal(restored.length,rate);
    assert.deepEqual(restored.getChannelData(0).subarray(0,input.length),input.getChannelData(0));
    assert.ok(restored.getChannelData(0).subarray(input.length).every(n=>n===0));
    input=createBuffer(1,rate+44,rate);
    assert.equal(await voice.decode('example'),input);
    input=createBuffer(1,Math.round(.8*rate),rate);
    await assert.rejects(voice.decode('example'),/Incomplete/);
  }
});
