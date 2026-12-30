// Inspect what a player actually sees, including the browser preference and
// the real voice/animation clock. Sampling the art functions alone misses an
// entire skipped animation when the controller jumps to the resting pose.
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {serve} from '../tools/serve.mjs';

const server=await serve(0,'/paper-pond/');
const browser=await chromium.launch({args:['--mute-audio']});
const errors=[];

async function play(id,preference='reduce',legacy=false) {
  const page=await browser.newPage({reducedMotion:preference});
  page.on('pageerror',e=>errors.push(e.message));
  try {
    await page.addInitScript(()=>{
      Math.random=()=>.57; // Pin each quantity so failures are reproducible.
    });
    if(legacy) await page.addInitScript(()=>{
      const key='paper-pond.settings.1';
      if(!localStorage.getItem(key)) localStorage.setItem(key,JSON.stringify({reduce:true,volume:61}));
    });
    await page.goto(server.url);
    await page.waitForSelector('.tile');
    await page.keyboard.press('Escape');
    await page.selectOption('#pick',id);
    const track=()=>page.evaluate(()=>{
      const scene=document.getElementById('scene');
      const strip=document.createElement('canvas');
      strip.width=144;
      strip.height=72;
      const sample=strip.getContext('2d',{willReadFrequently:true});
      const line=document.getElementById('line');
      let previous='',frames;
      const data=[];
      function check() {
        if (line.textContent && !document.getElementById('counting').hidden) {
          if(line.textContent!==previous) {
            previous=line.textContent;
            frames=[];
            data.push(frames);
          }
          sample.drawImage(scene,0,0,144,72);
          const rgb=sample.getImageData(0,0,144,72).data;
          let hash=0;
          for(let i=0;i<rgb.length;i+=4) hash=Math.imul(hash^rgb[i]^rgb[i+1]<<8^rgb[i+2]<<16,16777619);
          frames.push(hash);
        }
        requestAnimationFrame(check);
      }
      window.motionFrames=()=>data.map(a=>new Set(a).size);
      requestAnimationFrame(check);
    });
    await track();
    await page.click('#go');
    await page.waitForSelector('#answers:visible,#choices:visible');
    const [intro,action,rest]=await page.evaluate(()=>motionFrames());
    console.log(id,preference,legacy?'saved still pictures':'default', {intro,action,rest});
    assert.equal(rest,1,id+' should stay still for the question');
    if (legacy) {
      assert.equal(intro,1);
      assert.equal(action,1);
      await page.keyboard.press('Escape');
      assert.equal(await page.inputValue('#motion'),'still');
      await page.selectOption('#motion','gentle');
      await page.reload();
      await page.waitForSelector('.tile');
      await page.keyboard.press('Escape');
      assert.equal(await page.inputValue('#motion'),'gentle');
      assert.equal(await page.inputValue('#loudness'),'61');
    } else {
      assert(action>=15,id+' needs intermediate action frames, saw '+action);
      if(id==='treasure-baskets') assert(intro>=15,'A basket should arrive during the setup');
      if(id==='ducks') {
        if(preference==='reduce') assert.equal(intro,1);
        else assert(intro>=15);
      }
      if(id.startsWith('adventure-')) {
        await page.click('#pictures button[aria-label=Kitten]');
        await page.waitForSelector('#next');
        const success=await page.evaluate(()=>motionFrames().at(-1));
        assert(success>=15,'Animal needs to approach the correct picture');
      }
    }
  } finally { await page.close(); }
}

async function changeMotion() {
  const p=await browser.newPage({reducedMotion:'no-preference'});
  try {
    await p.goto(server.url);
    await p.waitForSelector('.tile');
    await p.keyboard.press('Escape');
    assert.equal(await p.inputValue('#motion'),'gentle');
    await p.locator('#loudness').fill('63');
    await p.emulateMedia({reducedMotion:'reduce'});
    await p.reload();
    await p.waitForSelector('.tile');
    await p.keyboard.press('Escape');
    assert.equal(await p.inputValue('#motion'),'action');
    assert.equal(await p.inputValue('#loudness'),'63');
    await p.selectOption('#pick','ducks');
    await p.click('#go');
    await p.getByText('One more duck swims over.',{exact:true}).waitFor();
    await p.waitForTimeout(920);
    await p.keyboard.press('Escape');
    await p.selectOption('#motion','still');
    await p.click('#resume');
    await p.waitForTimeout(250);
    const stopped=await p.locator('#scene').screenshot();
    await p.waitForSelector('#answers');
    assert.deepEqual(await p.locator('#scene').screenshot(),stopped);
    console.log('Changing volume preserved device motion. Switching to stills stopped the swim.');
  } finally { await p.close(); }
}

try {
  await Promise.all([play('ducks'),changeMotion()]);
  for (const pair of [['apples','balls'],['dino-eggs','treasure-baskets'],['frogs','adventure-pup-kitten']]) {
    await Promise.all(pair.map(id=>play(id)));
  }
  await Promise.all([play('ducks','no-preference'),play('ducks','no-preference',true)]);
  assert.deepEqual(errors,[]);
} finally {
  await browser.close();
  server.close();
}
