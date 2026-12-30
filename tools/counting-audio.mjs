// Only the local source import invokes FFmpeg. The site uses ordinary MP3s.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync,writeFileSync,rmSync,mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {createHash} from 'node:crypto';

const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
export const encoding={codec:'libmp3lame',quality:2,channels:1,sampleRate:22050};

export function verifyMaster(bytes,id) {
  assert.equal(bytes.toString('ascii',0,4),'RIFF',id);
  assert.equal(bytes.toString('ascii',8,12),'WAVE',id);
  const header=bytes.indexOf('fmt ')+8;
  assert.deepEqual([bytes.readUInt16LE(header),bytes.readUInt16LE(header+2),bytes.readUInt32LE(header+4),bytes.readUInt16LE(header+14)],
    [1,1,22050,16],id);
  const start=bytes.indexOf('data',header+16)+8;
  const length=bytes.readUInt32LE(start-4);
  assert.ok(start>=44 && length>14112 && length%2===0 && length+start===bytes.length,id);
  const pcm=bytes.subarray(start);
  const samples=length/2;
  const head=Math.round(.12*22050), tail=Math.round(.2*22050), edge=Math.round(.008*22050);
  let peak=0,boundary=0,noise=0;
  for(let i=0;i<samples;i++) {
    const value=Math.abs(pcm.readInt16LE(2*i));
    if(i<=head || i>=samples-tail-1) noise=Math.max(noise,value);
    if(i<head+edge || i>=samples-tail-edge) boundary=Math.max(boundary,value);
    peak=Math.max(peak,value);
  }
  assert.ok(peak>500 && peak<=Math.ceil(32767*10**(-3/20)),id+' peak');
  assert.equal(noise,0,id+' guard');
  assert.ok(boundary<=64,id+' boundary');
  return pcm;
}

// Decode the file we will ship, with no resampling, trimming, fades or gain.
// A lossy codec can introduce low-level ringing next to digital silence.
export function verifyDecoded(pcm,decoded,id,decodedSamples) {
  const samples=pcm.length/2;
  assert.equal(decoded.length,decodedSamples*4,id+' decoded sample count');
  assert.ok(decodedSamples>=samples,id+' missing audio');
  let peak=0,boundary=0,power=0,error=0;
  for(let i=0;i<decodedSamples;i++) {
    const sample=decoded.readFloatLE(i*4);
    const source=i<samples ? pcm.readInt16LE(i*2)/32768 : 0;
    power+=source*source;
    error+=(sample-source)**2;
    peak=Math.max(peak,Math.abs(sample));
    if(i<2646 || i>=samples-4410) boundary=Math.max(boundary,Math.abs(sample));
  }
  assert.ok(peak>0 && peak<1,id+' clipped or silent MP3');
  assert.ok(boundary<=64/32768,id+' noisy MP3 guard');
  // Reject shifted, unrelated or severely degraded audio even at equal length.
  assert.ok(error<power*.1,id+' MP3 differs too much from the master');
}

// The FFmpeg VBR output has an MPEG-2 Layer III mono frame followed by
// a Xing header with the frame count and encoder delay/padding. This check
// runs in CI without requiring an encoder, a decoder or the source WAVs.
export function verifyMP3(bytes,samples,id) {
  const xing=bytes.indexOf('Xing');
  const frame=xing-13; // four header bytes plus nine bytes of mono side information
  assert.ok(frame>=0 && frame<1024 && bytes.length>xing+144,id+' missing Xing header');
  assert.equal(bytes.readUInt16BE(frame),0xfff3,id+' MPEG-2 Layer III');
  assert.equal(bytes[frame+2]&12,0,id+' 22050 Hz');
  assert.equal(bytes[frame+3]>>6,3,id+' mono');
  assert.equal(bytes.readUInt32BE(xing+4),15,id+' missing VBR fields');
  assert.equal(bytes.readUInt32BE(xing+12),bytes.length-frame,id+' MP3 size');
  const frames=bytes.readUInt32BE(xing+8);
  const padding=bytes.readUIntBE(xing+141,3);
  assert.ok(samples>7056 && frames>0,id+' invalid audio duration');
  const decodedSamples=frames*576-(padding>>12)-(padding&4095);
  // LAME can leave a partial final frame of extra silence. Never remove
  // samples to compensate. The decoded guard check covers the entire tail.
  assert.ok(decodedSamples>=samples && decodedSamples<samples+576,id+' MP3 duration');
  return decodedSamples;
}

export function encodeCounting(source,stage,lines,recordings,clips,audit) {
  const dir=join(stage,'site','media','counting');
  mkdirSync(dir,{recursive:true});
  const run=args=>execFileSync('ffmpeg',['-nostdin','-hide_banner','-loglevel','error','-xerror',
    '-filter_threads','1',...args],{cwd:dir,windowsHide:true,stdio:'inherit'});
  // Keep command lines short on Windows. Each output is a separate full utterance.
  for(let start=0;start<lines.length;start+=16) {
    const batch=lines.slice(start,start+16);
    const raw=batch.map(({id,text})=>{
      assert.match(id,/^[a-z0-9-]+(?:[.][a-z0-9-]+)*$/);
      const metadata=recordings[id];
      const bytes=readFileSync(join(source,id+'.wav'));
      assert.equal(sha(bytes),metadata.audioSha256,id);
      assert.equal(sha(text),metadata.textSha256,id);
      const pcm=verifyMaster(bytes,id);
      writeFileSync(join(dir,id+'.wav'),bytes);
      return pcm;
    });
    const inputs=ext=>batch.flatMap(({id})=>['-threads','1','-i',id+ext]);
    run([...inputs('.wav'),...batch.flatMap(({id},i)=>['-map',i+':a:0','-map_metadata','-1',
      '-c:a',encoding.codec,'-q:a',String(encoding.quality),'-write_xing','1',id+'.mp3'])]);
    run([...inputs('.mp3'),...batch.flatMap(({id},i)=>['-map',i+':a:0','-f','f32le',id+'.pcm'])]);
    batch.forEach(({id,text},i)=>{
      const metadata=recordings[id];
      const bytes=readFileSync(join(dir,id+'.mp3'));
      const samples=raw[i].length/2;
      const decodedSamples=verifyMP3(bytes,samples,id);
      verifyDecoded(raw[i],readFileSync(join(dir,id+'.pcm')),id,decodedSamples);
      const mp3=sha(bytes);
      clips[id]={text,file:'counting/'+id+'.mp3',sha:mp3,samples};
      audit.clips[id]={text:metadata.textSha256,audio:metadata.audioSha256,
        source:metadata.boundaryConditioning.inputAudioSha256,generated:metadata.generatedUtc,
        mp3,samples};
      rmSync(join(dir,id+'.wav'));
      rmSync(join(dir,id+'.pcm'));
    });
    if ((start+batch.length)%800===0) console.log('Encoded and checked',start+batch.length,'counting clips.');
  }
}
