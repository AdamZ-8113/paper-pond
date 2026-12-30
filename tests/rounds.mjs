// Trace every round controller without waiting through hours of narration.
// The real audio clock, visual frames and browser input are checked separately.
import {chromium} from 'playwright';
import {serve} from '../tools/serve.mjs';
import assert from 'node:assert/strict';

const server=await serve(0,'/test-game/');
const browser=await chromium.launch();
try {
  const page=await browser.newPage();
  await page.goto(server.url);
  await page.waitForSelector('.tile');
  const result=await page.evaluate(async()=>{
    const {Counting}=await import('./game/story.js');
    const {Feedback}=await import('./game/feedback.js');
    const {Typing}=await import('./game/typing.js');
    const {variants,letterKey}=await import('./game/rules.js');
    const [{scenes},groups,clips]=await Promise.all(['scenes','words','audio'].map(
      name=>fetch('content/'+name+'.json').then(response=>response.json())));
    const spoken=[],failures=[],preloads=[];
    let advanced=0,stories=0,words=0;
    const context={
      feedback:new Feedback(),
      settings:{auto:true,gap:3,keyboard:true,casing:'lower',prompt:'after',motion:'still'},
      next:()=>advanced++,
      report:error=>failures.push(error.message),
      voice:{
        clips,
        preload(ids){ preloads.push([...ids]); },
        async wait(){},
        async say(key,signal,animate,current) {
          signal.throwIfAborted();
          if(current && !current()) return;
          if(!clips[key]) throw Error('Unknown clip '+key);
          spoken.push(key);
          await animate?.(1);
        }
      }
    };
    // Flush all controller promise continuations before checking the phase.
    const step=()=>new Promise(resolve=>setTimeout(resolve,0));
    const match=(id,expected)=>{
      if (expected.join('|')!==spoken.join('|')) failures.push(id+' played '+spoken.join(','));
      spoken.length=0;
    };
    for(const scene of scenes) {
      const list=variants(scene);
      const choice=scene.operation==='choice';
      const zero=list.find(s=>!s.answer);
      const most=list.reduce((a,b)=>a.answer>b.answer?a:b);
      for(const s of choice?list:[...new Set([most,zero].filter(Boolean))]) {
        const game=new Counting(context,s);
        game.start();
        await step();
        match(scene.id,[s.setupClip,s.actionClip,s.questionClip]);
        const retry=context.feedback.peek(s,'retry');
        const success=context.feedback.peek(s,'success');
        if (preloads.at(-1).join('|')!==[success,s.helpClip,retry].join('|')) failures.push(scene.id+' wrong initial preload');
        const miss=()=>game.submit((s.answer+1)%(choice?3:11));
        miss();
        await step();
        match(scene.id,[retry,s.questionClip]);
        if (preloads.at(-1).join('|')!==[success,s.helpClip].join('|')) failures.push(scene.id+' wrong retry preload');
        const nextRetry=context.feedback.peek(s,'retry');
        miss();
        await step();
        const counts=Array.from({length:s.answer},(_,i)=>s.countClip(i+1));
        match(scene.id,[s.helpClip,...(choice?[]:s.answer?counts:[s.zeroClip]),s.questionClip]);
        if (nextRetry!==context.feedback.peek(s,'retry')) failures.push(scene.id+' used another retry during help');
        if (preloads.at(-1).join('|')!==[success,s.helpClip].join('|')) failures.push(scene.id+' wrong help preload');
        if (choice) document.getElementById('pictures').children[s.answer].click();
        else for (const digit of String(s.answer)) game.key(digit);
        await step();
        match(scene.id,[success]);
        if (document.getElementById('line').textContent!==clips[success].text) failures.push(scene.id+' success caption');
        if (advanced!==++stories) failures.push(scene.id+' failed to advance');
        game.stop();
      }
    }
    for(const group of groups) for (const raw of group.words) {
      const game=new Typing(context,group,raw);
      const key=group.id+'/'+raw;
      const text=clips[key].text;
      game.start();
      for(const char of text) game.key(char.toUpperCase());
      await step();
      match(key,[key,...[...text].map(letterKey),key]);
      if (!game.complete || advanced!==stories+words+1) failures.push(key+' failed to complete');
      game.stop();
      words++;
    }
    return {words,stories,advanced,failures};
  });
  assert.deepEqual(result.failures.slice(0,10),[]);
  assert.equal(result.words,316);
  assert.equal(result.advanced,result.stories+316);
  console.log('Verified cue order and round transitions for',result.stories,'story cases and',result.words,'typing entries.');
} finally {await browser.close();server.close();}
