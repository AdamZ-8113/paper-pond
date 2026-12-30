// Validated import from the two original projects, never run by Pages.
// Usage: node tools/import.mjs <Counting Stories folder> <Typing For Kids folder>
import { strict as assert } from 'node:assert';
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, existsSync, renameSync, rmSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { resolve, join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { encodeCounting, encoding } from './counting-audio.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const [counting, typing] = process.argv.slice(2).map(p => resolve(p));
if (!counting || !typing) throw Error('Pass paths to Counting Stories and Typing For Kids.');
const read = path => readFileSync(path,'utf8').replace(/^\uFEFF/,'');
const json = path => JSON.parse(read(path));
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
mkdirSync(join(root,'work'),{recursive:true});
const stage = mkdtempSync(join(root, 'work', 'validated-'));
const out = (path, data) => {
  const target = join(stage, path.startsWith('audit/') ? '' : 'site', path);
  mkdirSync(dirname(target), {recursive:true});
  writeFileSync(target, data);
};
const asJson = data => JSON.stringify(data,null,2)+'\n';

const groups = [
  ['Animals','Animals'], ['Food','Food'], ['Colors','Colors'],
  ['Action_Words','Action Words'], ['Basic_Sight_Words','Sight Words'],
  ['Family_People','Family & People'], ['Transportation','Transportation'],
  ['Weather_Nature','Weather & Nature'], ['Shapes','Shapes'],
  ['Numbers_Counting','Numbers']
];

function build() {
  // Validate the complete waveform, provenance and transcript set FIRST.
  execFileSync('python',['-E','-B',join(counting,'tools','Validate-Audio.py'),'--root',counting],
    {stdio:'inherit', windowsHide:true});
  const source = join(counting,'audio','en-US');
  const catalog = json(join(counting,'scenes.json'));
  const dialogue = json(join(counting,'dialogue.json'));
  const manifest = json(join(source,'manifest.json'));
  const clips = {};
  const encoder = execFileSync('ffmpeg',['-version'],{encoding:'utf8',windowsHide:true}).split(/\r?\n/)[0];
  const audit = { profile: manifest.kokoroBatchV9.profile, encoding, encoder, clips:{}, typing:{} };
  encodeCounting(source,stage,dialogue.lines,manifest.recordings,clips,audit);

  const vocabulary = [];
  const record = (folder, raw, ext) => {
    assert.match(raw, /^[a-z0-9]+$/);
    const key = folder.toLowerCase()+'/'+raw;
    const bytes = readFileSync(join(typing,'assets','Audio',folder,raw+'.'+ext));
    assert.ok(bytes.length > 1000, key);
    const file = 'typing/'+key+'.'+ext;
    clips[key] = { text: raw === 'burgendy' ? 'burgundy' : raw, file, sha: sha(bytes) };
    audit.typing[key] = { audio: clips[key].sha, text: sha(clips[key].text), original: folder+'/'+raw+'.'+ext };
    out('media/'+file,bytes);
  };
  for (const [folder,title] of groups) {
    const id = folder.toLowerCase();
    const words = read(join(typing,'assets','Wordlists','wordlist_'+id+'.txt'))
      .trim().toLowerCase().split(/\r?\n/).map(s=>s.trim());
    vocabulary.push({id,title,words});
    for (const word of words) record(folder,word,id==='numbers_counting' ? 'wav' : 'mp3');
  }
  record('Numbers_Counting','0','wav');
  for (const letter of 'abcdefghijklmnopqrstuvwxyz') record('Letters',letter,'wav');
  out('content/scenes.json',asJson(catalog));
  out('content/words.json',asJson(vocabulary));
  out('content/audio.json',asJson(clips));
  out('audit/narration.json',asJson(audit));
  execFileSync(process.execPath,[join(root,'tools','verify.mjs'),stage],{stdio:'inherit',windowsHide:true});
  return audit;
}

// Prepare a whole import before touching the working copy. Roll back a failed swap.
const destinations = ['site/media','site/content','audit'];
const installed = [];
try {
  const audit=build();
  for (const folder of destinations) {
    const path = join(root,folder);
    if (!existsSync(path)) continue;
    for (const entry of readdirSync(path,{recursive:true})) {
      if (existsSync(join(stage,folder,entry))) continue;
      // Allow the one-time WAV to MP3 migration only for exact copies of
      // verified masters. Preserve the existing refusal for unknown files.
      const wav=folder==='site/media' && /^counting[\\/]([a-z0-9.-]+)\.wav$/.exec(entry);
      if (wav && audit.clips[wav[1]]?.audio===sha(readFileSync(join(path,entry)))) continue;
      throw Error('Refusing to replace unrecognized file '+join(path,entry));
    }
  }
  for (const folder of destinations) {
    const path = join(root,folder);
    const prior = join(stage,folder.split('/').pop()+'-prior');
    if (existsSync(path)) renameSync(path,prior);
    installed.push({path,prior,folder});
    renameSync(join(stage,folder),path);
  }
} catch (error) {
  const failures = [error];
  for (const {path,prior,folder} of installed.reverse()) {
    try {
      if (existsSync(path)) renameSync(path,join(stage,folder));
      if (existsSync(prior)) renameSync(prior,path);
    } catch (restoreError) { failures.push(restoreError); }
  }
  if (failures.length > 1) throw new AggregateError(failures,'Check backup files in '+stage);
  rmSync(stage,{recursive:true,force:true});
  throw error;
}
rmSync(stage,{recursive:true,force:true});
