import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync,readFileSync} from 'node:fs';
import {posix} from 'node:path';
import {serve} from '../tools/serve.mjs';

const site=new URL('../site/',import.meta.url);
const files=new Set(readdirSync(site,{recursive:true}).map(f=>f.replaceAll('\\','/')));

test('Every local module and style resolves with exact spelling under a Pages project path',()=>{
  const todo=['index.html'];
  const visited=new Set();
  while (todo.length) {
    const file=todo.pop();
    if (visited.has(file)) continue;
    visited.add(file);
    const text=readFileSync(new URL(file,site),'utf8');
    for (const [,name] of text.matchAll(/\b(?:from\s*|import\(\s*|src=|href=)["']([^"']+)["']/g)) {
      assert(!name.startsWith('/') && !name.includes(':'),name);
      const target=posix.join(posix.dirname(file),name);
      assert(files.has(target),file+' references '+target);
      if(target.endsWith('.js')) todo.push(target);
    }
  }
  for (const file of files) if(file.endsWith('.js')) assert(visited.has(file),'Orphan module '+file);
  assert(files.has('content/audio.json'));
  assert(files.has('content/scenes.json'));
  assert(files.has('content/words.json'));
});

test('Local preview only serves the expected site directory',async()=>{
  const server=await serve(0,'/test-game/');
  try {
    for(const name of ['','style.css','app.js','content/scenes.json','media/typing/letters/a.wav']) {
      const r=await fetch(server.url+name,{method:'HEAD'});
      assert.equal(r.status,200,name);
    }
    const duck=await fetch(server.url+'media/counting/ducks.setup.02.mp3',{method:'HEAD'});
    assert.equal(duck.status,200);
    assert.equal(duck.headers.get('content-type'),'audio/mpeg');
    assert.ok(![...files].some(path=>/^media\/counting\/.*\.wav$/.test(path)));
    for(const name of ['../package.json','%2e%2e%2faudit/narration.json','content/','anything.js']) {
      const r=await fetch(server.url+name);
      assert.equal(r.status,404,name);
    }
    assert.equal((await fetch(server.url,{method:'POST'})).status,405);
  } finally {server.close();}
});
