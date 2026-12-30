// Check the handoff from each resting drawing to its moving parts and back.
// Compare consecutive samples as well as endpoints. A flickering background
// or a small moving hand must not hide a large, sudden relocation.
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {serve} from '../tools/serve.mjs';

const server=await serve(0,'/pictures/');
const browser=await chromium.launch();
try {
  const page=await browser.newPage();
  await page.goto(server.url);
  await page.waitForSelector('.tile');
  const result=await page.evaluate(async()=>{
    const {variants}=await import('./game/rules.js');
    const {paintStory}=await import('./game/story.js');
    const {scenes}=await (await fetch('content/scenes.json')).json();
    const c=document.getElementById('scene').getContext('2d',{alpha:false,willReadFrequently:true});
    const small=document.createElement('canvas');
    small.width=216;
    small.height=108;
    const raster=small.getContext('2d',{willReadFrequently:true});
    let total=0;
    const rows=[];
    function delta(a,b) {
      let changed=0;
      for(let i=0;i<a.length;i+=4) {
        if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>55) changed++;
      }
      return changed;
    }
    for(const scene of scenes) {
      const list=variants(scene);
      const biggest=list.reduce((a,b)=>b.start+b.change>a.start+a.change ||
        (a.start+a.change===b.start+b.change && b.change>a.change) ? b:a);
      const cases=new Set([list[0],biggest]);
      if(scene.id==='ducks') cases.add(list.find(s=>s.start===2 && s.change===1));
      if(scene.theme==='food') cases.add(list.find(s=>s.change===6));
      for(const s of cases) {
        const pose=t=>{
          paintStory(c,s,{intro:1,action:t,success:0,count:0,help:false,reduced:false});
          raster.drawImage(c.canvas,0,0,216,108);
          ++total;
          return raster.getImageData(0,0,216,108).data;
        };
        const N=52;
        const jumps=[];
        let last=pose(0);
        const first=delta(last,pose(.0001));
        for(let i=1;i<=N;i++){
          const image=pose(i/N);
          jumps.push(delta(last,image));
          last=image;
        }
        const end=delta(last,pose(.9999));
        const peak=Math.max(...jumps);
        const fraction=peak/Math.max(1,jumps.reduce((a,b)=>a+b,0));
        const moving=jumps.filter(n=>n>3).length;
        rows.push({scene:scene.id,start:s.start,change:s.change,first,end,peak,fraction,moving});
      }
    }
    return {total,rows};
  });
  console.log(result.total,'frames checked across',result.rows.length,'animation sequences');
  if(process.argv.includes('--verbose')) {
    for (const metric of ['first','end','fraction']) console.table(result.rows.sort((a,b)=>b[metric]-a[metric]).slice(0,6));
  }
  // Small differences come from canvas antialiasing when a drawn part is
  // exchanged for a cached paper cutout. Large differences warrant review.
  const problems=result.rows.filter(r=>r.first>90 || r.end>90 || r.fraction>.24 || r.moving<10);
  assert.deepEqual(problems,[]);
} finally {
  await browser.close();
  server.close();
}
