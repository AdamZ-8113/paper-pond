import {byId as el} from './activity.js';

const key='paper-pond.settings.1';
const deviceMotion=matchMedia('(prefers-reduced-motion: reduce)');
const defaultMotion=()=>deviceMotion.matches?'action':'gentle';
export function readSettings() {
  let saved;
  try { saved=JSON.parse(localStorage.getItem(key)); } catch { /* Private browsing. */ }
  const number=(name,lo,hi,fallback)=>{
    const n=saved?.[name];
    return Number.isInteger(n) && n>=lo && n<=hi ? n : fallback;
  };
  // Preserve an explicit request for stills. Windows can report reduced
  // motion even on a first visit. Keep the story itself visible there.
  const choice=['gentle','action','still'].includes(saved?.motion) ? saved.motion :
    saved?.reduce===true ? 'still' : null;
  return {
    volume:number('volume',0,100,80),speed:number('speed',85,110,100),gap:number('gap',1,5,3),
    auto:saved?.auto!==false,motion:choice??defaultMotion(),followDevice:!choice,dark:saved?.dark===true,
    casing:saved?.casing==='lower'?'lower':'upper',prompt:saved?.prompt==='before'?'before':'after',
    keyboard:saved?.keyboard!==false
  };
}

export function controls({settings,voice,session,catalog,jump,home,skip}) {
  const panel=el('panel');
  const screen=document.documentElement;
  let previous=settings.volume || 80;
  let sample=null;
  let fast=false;
  let typingAtPause;
  const save=()=>{
    const {motion,followDevice,...saved}=settings;
    if (!followDevice) saved.motion=motion;
    try { localStorage.setItem(key,JSON.stringify(saved)); } catch { /* Keep changes in memory. */ }
  };
  const volume=n=>{
    settings.volume=n;
    if (n) previous=n;
    el('mute').setAttribute('aria-pressed',String(!n));
    el('mute').title=n?'Mute narration':'Unmute narration';
    el('mute').setAttribute('aria-label',el('mute').title);
    el('volume').value=el('loudness').value=n;
    el('percent').value=el('loud-label').value=n+'%';
    voice.volume(n);
  };
  const pace=()=>{
    voice.speed(fast ? 300 : settings.speed);
    el('speed').value=settings.speed;
    el('speed-label').value=settings.speed+'%';
    el('gap').value=settings.gap;
    el('gap-label').value=settings.gap+' s';
    el('fast').classList.toggle('active',fast);
  };
  const release=()=>{
    if (fast) { fast=false; pace(); }
  };
  const hold=()=>{
    if (!panel.open && !fast && !el('listening').hidden) {
      fast=true;
      pace();
    }
  };
  volume(settings.volume);
  pace();
  screen.classList.toggle('dark',settings.dark);
  for (const name of ['auto','motion','dark','keyboard','casing','prompt']) {
    const input=el(name);
    const field=input.type==='checkbox'?'checked':'value';
    input[field]=settings[name];
    input.onchange=()=>{
      settings[name]=input[field];
      if (name==='motion') settings.followDevice=false;
      screen.classList.toggle('dark',settings.dark);
      save();
    };
  }
  deviceMotion.addEventListener('change',()=>{
    if (settings.followDevice) el('motion').value=settings.motion=defaultMotion();
  });
  el('volume').oninput=el('loudness').oninput=e=>{ volume(+e.target.value); save(); };
  el('mute').onclick=()=>{ volume(settings.volume?0:previous); save(); };
  el('speed').oninput=el('gap').oninput=e=>{ settings[e.target.id]=+e.target.value; pace(); save(); };
  el('normal').onclick=()=>{ settings.speed=100; pace(); save(); };

  const fastButton=el('fast');
  fastButton.onpointerdown=e=>{
    if (e.button!==0) return;
    fastButton.setPointerCapture(e.pointerId);
    hold();
  };
  fastButton.onlostpointercapture=fastButton.onpointercancel=fastButton.onpointerup=release;
  fastButton.oncontextmenu=e=>e.preventDefault();
  fastButton.onkeydown=e=>{ if (e.key===' ' || e.key==='Enter') hold(); };
  fastButton.onkeyup=fastButton.onblur=release;
  window.addEventListener('blur',release);
  new MutationObserver(()=>{ if(el('listening').hidden) release(); })
    .observe(el('listening'),{attributes:true,attributeFilter:['hidden']});

  for (const theme of catalog.themes) {
    const group=document.createElement('optgroup');
    group.label=theme.title;
    for (const scene of catalog.scenes.filter(s=>s.theme===theme.id)) group.append(new Option(scene.title,scene.id));
    el('pick').append(group);
  }
  const fullscreen=el('fullscreen');
  fullscreen.hidden=!document.fullscreenEnabled;
  fullscreen.onclick=async ()=>{
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await screen.requestFullscreen();
    } catch { fullscreen.hidden=true; }
  };
  document.addEventListener('fullscreenchange',()=>{
    fullscreen.textContent=document.fullscreenElement?'Exit full screen':'Full screen';
  });
  function open() {
    if (panel.open) return;
    release();
    const {mode,current,playing}=session();
    current?.clearEntry?.();
    voice.pause(true);
    typingAtPause={...settings};
    el('story-options').hidden=mode==='typing';
    el('type-options').hidden=mode==='counting';
    el('skip').hidden=!playing;
    el('skip').textContent=mode==='counting'?'Next story':current?.numeric?'Next number':'Next word';
    el('home').hidden=!mode;
    el('resume').textContent=playing?'Resume':'Done';
    el('panel-title').textContent=playing?'Paused':'Grown-ups';
    el('pick').value=current?.story?.scene.id || 'ducks';
    panel.showModal();
  }
  function close(resume=true) {
    if (!panel.open) return;
    sample?.abort();
    panel.close();
    const {current}=session();
    if (resume && current?.layout) {
      if (typingAtPause.casing!==settings.casing || typingAtPause.keyboard!==settings.keyboard) current.layout();
      if (typingAtPause.prompt!==settings.prompt) current.start();
    }
    if (!resume) current?.stop();
    voice.pause(document.hidden);
  }
  el('settings').onclick=el('pause').onclick=open;
  el('close').onclick=el('resume').onclick=()=>close();
  el('sample').onclick=()=>{
    sample?.abort();
    sample=new AbortController();
    voice.sample('menu.choose',sample.signal);
  };
  el('home').onclick=()=>{ close(false); home(); };
  el('skip').onclick=()=>{ close(false); skip(); };
  el('go').onclick=()=>{ close(false); jump(el('pick').value); };
  panel.oncancel=e=>{ e.preventDefault(); close(); };
  return {open,close,release};
}
