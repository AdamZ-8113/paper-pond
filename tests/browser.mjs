import assert from 'node:assert/strict';
import {chromium,firefox} from 'playwright';
import {serve} from '../tools/serve.mjs';

const server=await serve(0,'/paper-pond/');
const engine=process.argv.includes('--firefox') ? firefox : chromium;
const browser=await engine.launch();
const errors=[];

// Observe real decodes, playheads and natural endings without changing any
// application timing. Tests use isolated browser profiles and private storage.
async function open(options={},before) {
  const page=await browser.newPage({viewport:{width:1366,height:768},...options});
  page.setDefaultTimeout(16000);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if (r.status()>=400) errors.push(r.url());});
  page.on('request',r=>{if(!r.url().startsWith(server.url)) errors.push('Unexpected request '+r.url());});
  await page.addInitScript(()=>{
    window.probe={streams:0,started:[],ended:[],peak:0};
    const original=window.AudioContext;
    window.AudioContext=class extends original {
      constructor(...args) {
        super(...args);
        probe.streams++;
        window.audioTime=()=>this.currentTime;
        const analyser=this.createAnalyser();
        const create=this.createGain.bind(this);
        const master=create();
        // Observe the real signal and clock without sending sound to the
        // speakers. This gain exists only in the isolated test page.
        const silent=create();
        silent.gain.value=0;
        const connect=master.connect.bind(master);
        master.connect=(dest)=>{connect(analyser);analyser.connect(silent);return silent.connect(dest);};
        this.createGain=()=>{this.createGain=create;return master;};
        const data=new Float32Array(512);
        setInterval(()=>{
          analyser.getFloatTimeDomainData(data);
          for (const x of data) probe.peak=Math.max(probe.peak,Math.abs(x));
        },25);
      }
      createBufferSource() {
        const s=super.createBufferSource();
        const start=s.start.bind(s);
        s.start=(at,offset)=>{
          const id=probe.started.length;
          probe.started.push({at,offset,duration:s.buffer.duration,speed:s.playbackRate.value,
            caption:document.querySelector('#line')?.textContent});
          s.addEventListener('ended',()=>probe.ended.push({id,at:this.currentTime}));
          return start(at,offset);
        };
        return s;
      }
    };
  });
  if (before) await page.addInitScript(before);
  await page.goto(server.url);
  await page.waitForSelector('[data-id=counting]');
  assert.equal(await page.locator('#percent').textContent(),'80%');
  assert.equal(await page.evaluate(()=>probe.streams),0);
  return page;
}
const wait=(page,css)=>page.locator(css).first().waitFor();
function tails(probe,from=0) {
  for(const [id,clip] of probe.started.entries()) {
    if(id<from) continue;
    const end=probe.ended.find(e=>e.id===id);
    assert(end && end.at>=clip.at+clip.duration/clip.speed-.03,'Truncated normal playback '+id);
  }
}
async function grownups(p) {
  await p.keyboard.press('Escape');
  await wait(p,'#panel[open]');
}
async function choose(p,id) {
  await grownups(p);
  await p.selectOption('#pick',id);
  await p.click('#go');
  await wait(p,'#listening');
}
async function answerReady(p,id='#answers') {
  if (await p.isVisible(id)) return;
  await p.locator('#fast').hover();
  await p.mouse.down();
  try { await wait(p,id); } finally { await p.mouse.up(); }
}

async function counting() {
  const p=await open();
  await p.keyboard.press('1');
  assert.equal(await p.locator('#shelf .tile').count(),6);
  await p.keyboard.press('2');
  // Pause only after actual playback has advanced, even on a busy device.
  await p.waitForFunction(()=>probe.started.some((s,i)=>s.caption==='There are two ducks on the pond.' &&
    audioTime()-s.at>=.38 && !probe.ended.some(e=>e.id===i)));
  await grownups(p);
  const frame=()=>p.locator('#scene').evaluate(c=>c.toDataURL().slice(-3000));
  const paused=await frame();
  await p.locator('#speed').fill('91');
  await p.locator('#gap').fill('1');
  await p.locator('#loudness').fill('65');
  await p.click('#sample');
  await p.waitForTimeout(340);
  assert.equal(await frame(),paused);
  await p.click('#resume');
  assert.equal(await p.locator('#volume').inputValue(),'65');
  await p.waitForFunction(()=>probe.started.some(s=>s.offset>.2 && Math.abs(s.speed-.91)<.01));
  await p.waitForTimeout(200);
  await p.click('#replay');
  await wait(p,'#answers');
  assert.equal(await p.locator('#title').textContent(),'Duck Pond');
  assert.equal(await p.locator('#line').textContent(),'How many ducks are on the pond now?');
  const still=await p.locator('#scene').screenshot();
  await p.waitForTimeout(280);
  assert.deepEqual(await p.locator('#scene').screenshot(),still);
  const probe=await p.evaluate(()=>window.probe);
  assert.equal(probe.streams,1);
  assert(probe.peak>.03);
  tails(probe,probe.started.length-3);
  await p.keyboard.press('1');
  await wait(p,'.pending');
  await grownups(p);
  await p.click('#normal');
  await p.click('#resume');
  assert.equal(await p.locator('.pending').count(),0);
  await p.keyboard.press('8');
  const retry=await p.locator('#line').textContent();
  assert.ok(['Take your time.',"Let's take another look.",'Give it another try.',
    'Try counting slowly.'].includes(retry),retry);
  await answerReady(p);
  await p.click('#answers button:nth-child(6)');
  await p.waitForFunction(()=>document.querySelector('#line').textContent.includes('together'));
  await answerReady(p);
  await p.keyboard.press('3');
  await wait(p,'#next');
  const response=await p.locator('#line').textContent();
  assert.ok(['You got it. Three ducks.','Three ducks altogether.',"Yes, it's three.",'Three. Exactly.'].includes(response),response);
  const confirmation=await p.evaluate(()=>window.probe);
  tails(confirmation,confirmation.started.length-1);
  await p.waitForFunction(()=>document.getElementById('title').textContent!=='Duck Pond');
  await choose(p,'dino-enough');
  await answerReady(p);
  await p.click('#help');
  await p.waitForFunction(()=>document.getElementById('line').textContent.toLowerCase().includes('zero'));
  await answerReady(p);
  await p.keyboard.press('0');
  await wait(p,'#next');
  await choose(p,'adventure-pup-bridge');
  await answerReady(p,'#pictures');
  await p.keyboard.press('3');
  assert(await p.isVisible('#pictures'));
  await p.locator('#choices button').filter({hasText:'Broken'}).click();
  await answerReady(p,'#pictures');
  await p.locator('#choices button').filter({hasText:'Rocks'}).click();
  await answerReady(p,'#pictures');
  const right=p.locator('#choices button').filter({hasText:'Whole bridge'});
  await right.focus();
  await p.keyboard.press('Enter');
  await wait(p,'#next');
  assert.equal(await p.locator('#line').textContent(),'The pup can cross that bridge.');
  await p.click('#replay');
  await answerReady(p,'#pictures');
  const start=await p.locator('#scene').screenshot();
  await right.click();
  await p.waitForFunction(()=>document.querySelector('#line').textContent.startsWith('A safe crossing.'));
  await p.waitForTimeout(850);
  const approach=await p.locator('#scene').screenshot();
  await wait(p,'#next');
  assert.notDeepEqual(approach,start,'The pup never moved');
  assert.notDeepEqual(approach,await p.locator('#scene').screenshot(),'The pup jumped straight to the bridge');
  const replayProbe=await p.evaluate(()=>window.probe);
  tails(replayProbe,replayProbe.started.length-1);
  await p.click('#back');
  await p.click('#back');
  assert.equal(await p.locator('#shelf .tile').count(),2);
  assert.equal(await p.evaluate(()=>window.probe.streams),1);
  assert(!await p.isVisible('#warning'));
  await p.reload();
  await wait(p,'#shelf');
  assert.equal(await p.locator('#percent').textContent(),'65%');
  await p.close();
  console.log('Counting passed. Real speech, interruption, help, zero, restored settings and picture choices.');
}

async function typing() {
  const p=await open();
  await p.click('[data-id=typing]');
  assert.equal(await p.locator('.tile').count(),10);
  await p.click('[data-id=animals]');
  const target=await p.locator('#spelling').textContent();
  await p.keyboard.press(target.startsWith('Q')?'x':'q');
  assert.equal(await p.locator('#spelling .done').count(),0);
  await p.keyboard.down(target[0].toLowerCase());
  await p.keyboard.down(target[0].toLowerCase());
  await p.keyboard.up(target[0].toLowerCase());
  assert.equal(await p.locator('#spelling .done').count(),1);
  await p.keyboard.type(target.slice(1).toLowerCase());
  assert.equal(await p.locator('#spelling .done').count(),target.length);
  await p.waitForFunction(n=>probe.ended.length===n,target.length+2,{timeout:28000});
  const probe=await p.evaluate(()=>window.probe);
  assert(probe.peak>.03);
  assert.equal(probe.started[0].duration,probe.started.at(-1).duration);
  tails(probe);
  assert.equal(probe.streams,1);
  await p.waitForFunction(t=>document.getElementById('spelling').textContent!==t,target);
  await grownups(p);
  await p.selectOption('#prompt','before');
  await p.selectOption('#casing','lower');
  await p.uncheck('#auto');
  await p.check('#dark');
  await p.click('#resume');
  const lower=await p.locator('#spelling').textContent();
  assert.equal(lower,lower.toLowerCase());
  await p.waitForFunction(()=>probe.started.at(-1).duration<1.9);
  await p.click('#repeat');
  assert.equal(await p.locator('#spelling .done').count(),0);
  await p.click('#keys button.cue');
  await p.click('#repeat');
  assert.equal(await p.locator('#spelling .done').count(),1);
  await p.click('#back');
  await p.click('[data-id=numbers_counting]');
  assert.equal(await p.locator('#keys button').count(),10);
  const digits=await p.locator('#spelling').textContent();
  for(const digit of digits) await p.click('[data-key="'+digit+'"]');
  assert.equal(await p.locator('#spelling .done').count(),digits.length);
  await p.waitForTimeout(8400);
  assert.equal(await p.locator('#spelling').textContent(),digits);
  await p.click('#next-word');
  assert.notEqual(await p.locator('#spelling').textContent(),digits);
  await p.click('#back');
  for(const id of await p.locator('.tile').evaluateAll(tiles=>tiles.map(t=>t.dataset.id))) {
    await p.click('[data-id="'+id+'"]');
    assert(await p.isVisible('#illustration'));
    assert.equal(await p.isVisible('#example'),id==='basic_sight_words');
    await p.click('#back');
  }
  assert(!await p.isVisible('#warning'));
  await p.close();
  console.log('Typing passed. Correct key, FIFO audio, case, replay, digits, both prompt modes and every category.');
}

async function missingAudio() {
  const p=await open();
  await p.route('**/media/**',route=>route.fulfill({status:200,body:'broken file'}));
  await p.click('[data-id=counting]');
  await p.click('[data-id=nature]');
  await wait(p,'#warning');
  await p.click('#back');
  await p.click('#back');
  assert(!await p.isVisible('#warning'));
  await p.click('[data-id=counting]');
  await p.click('[data-id=nature]');
  await wait(p,'#warning');
  await answerReady(p);
  await p.unroute('**/media/**');
  await p.click('#warning');
  await p.waitForFunction(()=>probe.peak>.03);
  await p.click('#back');
  await p.click('#back');
  await p.waitForTimeout(300);
  assert(!await p.isVisible('#warning'));
  assert.equal(await p.locator('.tile').count(),2);
  await p.close();
  console.log('Corrupt recordings rejected. Captions, silent play and retry passed.');
}

async function interruptions() {
  const p=await open({reducedMotion:'reduce'},()=>{
    Math.random=()=>.99999; // Last addition pair is 9 + 1.
    const Real=window.AudioContext;
    window.AudioContext=class extends Real {
      get state() { return this.delayed ? super.state : 'suspended'; }
      async resume() {
        await super.resume();
        await new Promise(resolve=>setTimeout(resolve,550));
        this.delayed=true;
      }
    };
  });
  await p.click('[data-id=counting]');
  await p.waitForFunction(()=>probe.peak>.03);
  assert(!await p.isVisible('#warning'));
  await p.route('**/media/**/cookies.setup.*',async route=>{
    await new Promise(done=>setTimeout(done,650));
    await route.continue();
  });
  await choose(p,'cookies');
  await p.click('#replay');
  await grownups(p);
  await p.waitForTimeout(850);
  const starts=await p.evaluate(()=>probe.started.length);
  await p.click('#resume');
  await p.waitForFunction(n=>probe.started.length>n,starts);
  const visibility=hidden=>p.evaluate(value=>{
    Object.defineProperty(document,'hidden',{configurable:true,value});
    document.dispatchEvent(new Event('visibilitychange'));
  },hidden);
  await p.waitForTimeout(200);
  await visibility(true);
  const pause=await p.evaluate(()=>probe.started.length);
  await p.waitForTimeout(430);
  assert.equal(await p.evaluate(()=>probe.started.length),pause);
  await visibility(false);
  await p.waitForFunction(n=>probe.started.length===n+1,pause);
  await answerReady(p);
  await p.keyboard.press('1');
  await p.waitForTimeout(4100);
  assert(await p.isVisible('.pending'));
  await p.keyboard.press('0');
  await wait(p,'#next');
  await choose(p,'adventure-pup-kitten');
  await answerReady(p,'#pictures');
  await p.click('#pictures button[aria-label=Kitten]');
  await wait(p,'#next');
  await p.close();
  console.log('Delayed audio startup, pause during fetch, hidden tab, 10, reduced motion and direct picture clicks passed.');
}

async function touch() {
  const p=await open({viewport:{width:390,height:844},hasTouch:true});
  await p.locator('[data-id=typing]').dblclick({delay:35});
  assert(await p.isVisible('[data-id=food]'));
  await p.tap('[data-id=food]');
  await grownups(p);
  await p.selectOption('#prompt','before');
  await p.uncheck('#auto');
  await p.tap('#resume');
  const seen=await p.evaluate(()=>{
    const before=probe.started.length;
    document.querySelector('#repeat').click();
    const word=document.querySelector('#spelling').textContent.toLowerCase();
    for (const char of word) document.querySelector('[data-key="'+char+'"]').click();
    return before;
  });
  await p.waitForFunction(n=>probe.ended.length>=n+2,seen);
  assert.equal(await p.evaluate(()=>probe.started.length),seen+2,'Stale hints survived fast typing');
  assert.match(await p.textContent('#typed-status'),/complete/);
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await p.close();
  console.log('Narrow viewport, repeat tap, screen reader status and obsolete pre-key prompts passed.');
}

try {
  const checks=await Promise.allSettled(process.argv.includes('--counting') ?
    [counting()] : [counting(),typing(),missingAudio(),interruptions(),touch()]);
  for(const result of checks) if(result.status==='rejected') errors.push(result.reason.stack);
  assert.deepEqual(errors,[]);
} finally { await browser.close(); server.close(); }
