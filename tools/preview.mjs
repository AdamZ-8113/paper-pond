import {chromium} from 'playwright';
import {serve} from '../tools/serve.mjs';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
const server=await serve(0,'/preview/');
const browser=await chromium.launch();
try {
 const page=await browser.newPage();
 await page.goto(server.url);
 await page.waitForSelector('.tile');
 const fps=30;
 const input=[['frogs',4,2],['oranges',3,1],['toy-crane',4,2],['dino-footprints',3,5],
  ['treasure-crates',4,2],['adventure-pup-kitten',1,2],['berries',2,1],['dino-raft',4,3]];
 const durations=await page.evaluate(async input=>{
  const {paintStory,actionDuration}=await import('./game/story.js');
  const {makeScenario}=await import('./game/rules.js');
  const {scenes}=await (await fetch('content/scenes.json')).json();
  const clips=await (await fetch('content/audio.json')).json();
  const c=document.getElementById('scene').getContext('2d',{alpha:false});
  const film=document.createElement('canvas');
  film.width=1280;film.height=720;
  const f=film.getContext('2d',{alpha:false});
  const stories=input.map(([id,a,b])=>makeScenario(scenes.find(s=>s.id===id),a,b));
  const lengths=stories.map(s=>s.scene.operation==='choice'?2.1:actionDuration(s));
  window.draw=(i,n)=>{
    const s=stories[i],choice=s.scene.operation==='choice';
    const t=Math.min(1,Math.max(0,n/lengths[i]));
    paintStory(c,s,{intro:1,action:choice?1:t,success:choice?t:0,help:false,count:0,reduced:false});
    f.fillStyle='#faf7ef';f.fillRect(0,0,1280,720);
    f.imageSmoothingQuality='high';
    f.drawImage(c.canvas,0,0,1280,640);
    f.fillStyle='#244a42';f.textAlign='center';f.font='32px Georgia,serif';
    f.fillText(clips[choice?s.correctClip:s.actionClip].text,640,691,1234);
    return film.toDataURL('image/jpeg',.951).split(',')[1];
  };
  return lengths;
 },input);
 const ff=spawn('ffmpeg',['-nostdin','-v','error','-y','-f','image2pipe','-vcodec','mjpeg','-framerate',String(fps),'-i','pipe:0','-an','-c:v','libx264','-threads','4','-crf','17','-pix_fmt','yuv420p','-movflags','+faststart','docs/story-motion.mp4'],{stdio:['pipe','ignore','inherit']});
 const completed=once(ff,'close');
 try{
  for(const [idx,seconds] of durations.entries()){
    for(let n=-8;n<=Math.ceil(seconds*fps)+14;n++) {
      const data=await page.evaluate(([i,t])=>draw(i,t),[idx,n/fps]);
      if(!ff.stdin.write(Buffer.from(data,'base64')))await once(ff.stdin,'drain');
    }
    console.log(input[idx][0],seconds);
  }
 }finally{ff.stdin.end()}
 const [status]=await completed;
 if(status!==0)throw new Error('Video encoding failed');
} finally {await browser.close();server.close()}
