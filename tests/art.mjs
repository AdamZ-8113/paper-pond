import {chromium} from 'playwright';
import {serve} from '../tools/serve.mjs';
import assert from 'node:assert/strict';

const browser=await chromium.launch();
const server=await serve(0,'/test-site/');
try {
  const page=await browser.newPage();
  await page.goto(server.url);
  await page.waitForSelector('.tile');
  const result=await page.evaluate(async full=>{
    const {variants}=await import('./game/rules.js');
    const {paintStory}=await import('./game/story.js');
    const {sightExample}=await import('./art/words.js');
    const {wordPicture}=await import('./art/covers.js');
    const {scenes}=await (await fetch('content/scenes.json')).json();
    const groups=await (await fetch('content/words.json')).json();
    const stage=document.getElementById('scene').getContext('2d',{alpha:false,willReadFrequently:true});
    const paper=document.getElementById('illustration').getContext('2d',{willReadFrequently:true});
    const preview=document.createElement('canvas');
    preview.width=192;preview.height=96;
    const sample=preview.getContext('2d',{willReadFrequently:true});
    const failures=[];
    const originalText=stage.fillText.bind(stage);
    let labels=[];
    stage.fillText=(value,x,y,...args)=>{
      const point=stage.getTransform().transformPoint({x,y});
      if (point.x>0 && point.x<1776 && point.y>0 && point.y<888) labels.push(value);
      originalText(value,x,y,...args);
    };
    let poses=0,words=0,stories=0;
    function snapshot(c) {
      sample.drawImage(c.canvas,0,0,192,96);
      return sample.getImageData(0,0,192,96).data;
    }
    function changed(a,b) {
      let pixels=0;
      for (let i=0;i<a.length;i+=4) {
        if (Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>25) pixels++;
      }
      return pixels;
    }
    // At small display sizes, the counters must still form n separate
    // teal marks. Count connected components, ignoring isolated fibres.
    const small=document.createElement('canvas');
    small.width=small.height=130;
    const scaled=small.getContext('2d',{willReadFrequently:true});
    function counters(c) {
      const size=c.canvas.width;
      const data=c.getImageData(0,0,size,size).data;
      const teal=new Uint8Array(size*size);
      for(let i=0;i<teal.length;i++) {
        const r=data[i*4],g=data[i*4+1],b=data[i*4+2];
        teal[i]=r<141 && g-r>=15 && b-r>=10;
      }
      let dots=0;
      for(let i=0;i<teal.length;i++) {
        if (!teal[i]) continue;
        const queue=[i];
        teal[i]=0;
        for(let j=0;j<queue.length;j++) {
          const p=queue[j];
          for(const n of [p-1,p+1,p-size,p+size]) {
            if(teal[n]) {teal[n]=0;queue.push(n);}
          }
        }
        if (queue.length>size*size*.00055) dots++;
      }
      return dots;
    }
    for(const scene of scenes) {
      const list=variants(scene);
      const examples=full ? list : new Set([list[0],list[Math.floor(list.length/2)],list.at(-1)]);
      for (const s of examples) {
        const label=[scene.id,s.start,s.change].join(' ');
        const still={intro:1,action:1,count:0,help:false,success:0,reduced:false};
        const pose=(override={})=>{
          paintStory(stage,s,{...still,...override});
          poses++;
          return snapshot(stage);
        };
        try {
          const setup=pose({action:0});
          const moving=pose({action:.52});
          const rest=pose();
          // A change during the first sentence alone cannot pass this check.
          // Require a distinct intermediate pose during the second sentence.
          const inMotion=frame=>changed(setup,frame)>0 && changed(rest,frame)>0;
          if (!inMotion(moving) && !inMotion(pose({action:.28})) && !inMotion(pose({action:.77}))) {
            failures.push(label+' no action between the two resting poses');
          }
          if (!full && changed(rest,pose())) failures.push(label+' moves at rest');
          if(scene.operation==='choice') {
            if (!changed(setup,pose({intro:0,action:0}))) failures.push(label+' no approach during setup');
            if(!changed(rest,pose({help:true}))) failures.push(label+' no picture hint');
            if(!changed(rest,pose({success:1}))) failures.push(label+' no approach');
          } else {
            if (!changed(setup,rest)) failures.push(label+' setup identical to final count');
            for (let count=1;count<=s.answer;count++) {
              labels=[];
              if (!changed(rest,pose({count,help:true}))) failures.push(label+' no counting hint '+count);
              if (labels.join(',')!==String(count)) failures.push(label+' expected hint '+count+' but got '+labels);
            }
          }
          stories++;
        } catch(e) { failures.push(label+' '+e.message); }
      }
    }
    for(const group of groups) for(const raw of group.words) {
      const label=group.id+'/'+raw;
      try {
        wordPicture(paper,group.id,raw);
        const data=snapshot(paper);
        let low=255, high=0;
        for(let i=0;i<data.length;i+=4) {
          const y=(data[i]+data[i+1]+data[i+2])/3;
          low=Math.min(low,y); high=Math.max(high,y);
        }
        if (high-low<40) failures.push(label+' empty illustration');
        if (group.id==='basic_sight_words' && !sightExample(raw)?.toLowerCase().split(/[^a-z]+/).includes(raw)) {
          failures.push(label+' no matching example');
        }
        if (group.id==='numbers_counting') {
          scaled.drawImage(paper.canvas,0,0,130,130);
          if (counters(paper)!==Number(raw) || counters(scaled)!==Number(raw)) failures.push(label+' wrong number of dots');
        }
        words++;
      } catch (e) { failures.push(label+' '+e.message); }
    }
    return {stories,poses,words,failures};
  },process.argv.includes('--all'));
  console.log('Rendered',result.poses,'frames across',result.stories,'story variants and',result.words,'typing entries.');
  assert.deepEqual(result.failures.slice(0,35),[]);
  assert.equal(result.words,316);
  assert.equal(result.stories,process.argv.includes('--all')?3641:258);
} finally { await browser.close();server.close(); }
