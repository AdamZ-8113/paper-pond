import {cover,category} from './art/covers.js';
import {StoryPicker,WordPicker} from './game/rules.js';
import {Narrator} from './game/narrator.js';
import {Activity,byId as el} from './game/activity.js';
import {Counting} from './game/story.js';
import {Feedback} from './game/feedback.js';
import {Typing} from './game/typing.js';
import {readSettings,controls} from './game/settings.js';

const games=[{id:'counting',title:'Counting Stories'},{id:'typing',title:'Typing for Kids'}];
const settings=readSettings();
document.documentElement.classList.toggle('dark',settings.dark);

// A tap may replace the button under the finger with an entirely different
// control. Suppress just that second tap at the same spot. Repeated letters
// on the virtual keyboard must always work.
function protectTaps() {
  let last;
  document.addEventListener('click',e=>{
    if (!e.detail) return;
    const target=e.target.closest('button');
    if (!target) return;
    if (last && e.timeStamp-last.at<380 && Math.hypot(e.clientX-last.x,e.clientY-last.y)<18
        && (target!==last.target || target.id==='next-word') && !target.closest('#keys')) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }
    last={target,x:e.clientX,y:e.clientY,at:e.timeStamp};
  },true);
}

async function read(name) {
  const response=await fetch('./content/'+name+'.json');
  if (!response.ok) throw Error('Could not load '+name);
  return response.json();
}

function report(error) {
  console.error(error);
  el('loading').textContent='Couldn’t open this page. Please reload and try again.';
  el('loading').hidden=false;
}

function tile(entry,mode,select) {
  const b=document.createElement('button');
  b.className='tile';
  b.dataset.id=entry.id;
  const canvas=document.createElement('canvas');
  canvas.setAttribute('aria-hidden','true');
  const [w,h]=!mode?[1080,612]:mode==='counting'?[720,384]:[480,392];
  canvas.width=w; canvas.height=h;
  const c=canvas.getContext('2d',{alpha:false});
  if (mode) category(c,mode,entry.id);
  else cover(c,entry.id);
  const title=document.createElement('span');
  title.textContent=entry.title;
  b.append(canvas,title);
  b.onclick=select;
  return b;
}

async function start() {
  const [catalog,groups,clips]=await Promise.all(['scenes','words','audio'].map(read));
  const storyPicker=new StoryPicker(catalog);
  const wordPicker=new WordPicker();
  const voice=new Narrator(clips,settings,unavailable=>{ el('warning').hidden=!unavailable; });
  protectTaps();
  const book=el('book'),shelf=el('shelf');
  const state={current:null,mode:null,group:null,playing:false};
  const context={voice,settings,next,report,feedback:new Feedback()};
  const panel=controls({settings,voice,catalog,session:()=>state,home:()=>show(),skip:next,jump:storyId=>{
    const scene=catalog.scenes.find(s=>s.id===storyId);
    if (state.current?.story?.scene.id===storyId) return state.current.start();
    show('counting',scene.theme,storyId);
  }});

  function next() { show(state.mode,state.group); }
  function show(mode=null,group=null,requested=null) {
    state.current?.stop();
    panel.release();
    el('warning').hidden=true;
    const playing=Boolean(group);
    const story=mode==='counting' && playing ? storyPicker.next(group,requested) : null;
    const list=mode==='counting'?catalog.themes:groups;
    const selection=playing && list.find(g=>g.id===group);
    Object.assign(state,{mode,group,playing,current:null});
    el('title').textContent=story?.scene.title || selection?.title || games.find(g=>g.id===mode)?.title || 'Paper Pond';
    document.title=mode?el('title').textContent+' - Paper Pond':'Paper Pond';
    book.dataset.page=playing?story?'story':'word':mode?'menu':'home';
    el('back').hidden=!mode;
    el('back').title=playing?'Choose another category':'Home';
    el('back').setAttribute('aria-label',el('back').title);
    shelf.hidden=playing;
    el('counting').hidden=!story;
    el('typing').hidden=!playing || mode!=='typing';
    if (!playing) {
      shelf.className=mode || '';
      shelf.setAttribute('aria-label',mode?'Choose a category':'Choose a game');
      shelf.replaceChildren(...(mode?list:games).map(item=>tile(item,mode,()=>{
        if (!mode) show(item.id); else show(mode,item.id);
      })));
      if (mode==='counting') {
        state.current=new Activity(context);
        state.current.run(signal=>voice.say('menu.choose',signal));
      }
    } else {
      state.current=story?new Counting(context,story):new Typing(context,selection,wordPicker.next(selection));
      state.current.start();
    }
    if (mode) document.querySelector('h1').focus({preventScroll:true});
    window.scrollTo(0,0);
  }

  el('back').onclick=()=>show(state.playing?state.mode:null);
  el('warning').onclick=()=>{
    el('warning').hidden=true;
    if (state.playing) state.current.start();
    else if (state.mode==='counting') show('counting');
  };
  // Browsers require a gesture to open the persistent Web Audio stream.
  document.addEventListener('visibilitychange',()=>{
    panel.release();
    state.current?.clearEntry?.();
    if (!document.hidden && voice.ctx) voice.unlock();
    voice.pause(document.hidden || el('panel').open);
  });
  document.addEventListener('pointerdown',()=>voice.unlock(),true);
  document.addEventListener('click',()=>voice.unlock(),true);
  document.addEventListener('keydown',event=>{
    if (event.altKey || event.metaKey || event.ctrlKey || event.repeat || event.isComposing) return;
    voice.unlock();
    if (el('panel').open || document.hidden) return;
    if (event.key==='Escape') {
      event.preventDefault();
      panel.open();
      return;
    }
    const key=event.key;
    if (key==='Enter' && state.current?.digits?.pending) {
      event.preventDefault();
      state.current.key(key);
      return;
    }
    if (!/^[A-Za-z0-9]$/.test(key) && key!=='Backspace') return;
    if (!state.playing && /^[0-9]$/.test(key)) {
      const index=key==='0'?9:Number(key)-1;
      shelf.children[index]?.click();
    } else if (state.playing) state.current.key(key);
    else return;
    event.preventDefault();
  });
  el('loading').hidden=true;
  document.querySelector('.tools').hidden=false;
  show();
}

start().catch(report);
