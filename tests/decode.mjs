// Exercise the browser decoders without opening a device or playing audio.
import assert from 'node:assert/strict';
import {chromium,firefox} from 'playwright';
import {readFileSync} from 'node:fs';
import {serve} from '../tools/serve.mjs';

const server=await serve(0,'/paper-pond/');
const engine=process.argv.includes('--firefox') ? firefox : chromium;
const browser=await engine.launch();
try {
  const {clips:proof}=JSON.parse(readFileSync(new URL('../audit/narration.json',import.meta.url)));
  const samples=Object.fromEntries(Object.entries(proof).map(([id,record])=>[id,record.samples]));
  const page=await browser.newPage();
  await page.goto(server.url);
  const summary=await page.evaluate(async ({url,samples})=>{
    const clips=await (await fetch(url+'content/audio.json')).json();
    const queue=Object.keys(clips);
    const ctx=new OfflineAudioContext(1,1,48000);
    const {Narrator}=await import(url+'game/narrator.js');
    const {pondTiming}=await import(url+'art/pond.js');
    let counting=0,rawShortestDelta=0,rawLongestDelta=0;
    let earliest=0,latest=0,guardPeak=0;
    let count=0, seconds=0, shortest=Infinity;
    async function scan() {
      // One observer per worker so simultaneous decodes cannot mix durations.
      let rawDuration;
      const narrator=new Narrator(clips,{volume:80,speed:100},()=>{});
      narrator.ctx={
        async decodeAudioData(bytes) {
          const raw=await ctx.decodeAudioData(bytes);
          rawDuration=raw.duration;
          return raw;
        },
        createBuffer:ctx.createBuffer.bind(ctx)
      };
      while(queue.length) {
        const key=queue.shift();
        const audio=await narrator.decode(key);
        const pcm=audio.getChannelData(0);
        let max=0;
        for (const sample of pcm) max=Math.max(max,Math.abs(sample));
        if (!(max>.005 && audio.duration>.1 && audio.duration<20)) throw Error('Check '+key);
        if (!key.includes('/')) {
          counting++;
          const rawDelta=rawDuration-samples[key]/22050;
          rawShortestDelta=Math.min(rawShortestDelta,rawDelta);
          rawLongestDelta=Math.max(rawLongestDelta,rawDelta);
          if (key==='ducks.setup.02' && audio.duration>pondTiming.action)
            throw Error('Duck Pond setup runs past the action cue');
          const delta=audio.duration-samples[key]/22050;
          earliest=Math.min(earliest,delta);
          latest=Math.max(latest,delta);
          // Some decoders retain MP3 frame padding. Check actual signal at
          // both boundaries as well as duration, including single numbers.
          if (!(delta>=-1/ctx.sampleRate && delta<.060 && max<1 && audio.numberOfChannels===1)) {
            throw Error('Bad counting decode '+key+' '+JSON.stringify({delta,max}));
          }
          let edge=0;
          for(let i=0;i<.115*ctx.sampleRate;i++) edge=Math.max(edge,Math.abs(pcm[i]));
          for(let i=pcm.length-Math.round(.195*ctx.sampleRate);i<pcm.length;i++) edge=Math.max(edge,Math.abs(pcm[i]));
          if (!(edge<.002)) throw Error('Noisy edge '+key+' '+edge);
          guardPeak=Math.max(guardPeak,edge);
        }
        shortest=Math.min(shortest,audio.duration);
        seconds+=audio.duration;
        count++;
      }
    }
    await Promise.all(Array.from({length:4},scan));
    return {count,counting,seconds,shortest,rawShortestDelta,rawLongestDelta,earliest,latest,guardPeak};
  },{url:server.url,samples});
  assert.equal(summary.count,4076);
  assert.equal(summary.counting,3733);
  console.log(engine.name(),'decoded non-silent recordings',summary);
} finally { await browser.close(); server.close(); }
