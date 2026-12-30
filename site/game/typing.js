import {Activity,byId as el} from './activity.js';
import {letterKey,typingPrompt} from './rules.js';
import {wordPicture} from '../art/covers.js';
import {sightExample} from '../art/words.js';

const ink=['#386e61','#446688','#925633','#775581','#66733e','#8e4f53'];

export class Typing extends Activity {
  cursor=0;
  constructor(context,group,raw) {
    super(context);
    this.group=group;
    this.prompt=typingPrompt(group,raw,this.voice.clips);
    this.numeric=group.id==='numbers_counting';
    const picture=el('illustration');
    picture.setAttribute('aria-label',this.prompt.text);
    wordPicture(picture.getContext('2d'),group.id,raw);
    el('example').hidden=group.id!=='basic_sight_words';
    el('example').textContent=el('example').hidden?'':sightExample(raw);
    el('repeat').onclick=()=>this.start();
    el('next-word').onclick=this.next;
    el('next-word').querySelector('span').textContent=this.numeric?'Next number':'Next word';
    this.layout();
  }

  display(text) { return this.settings.casing==='upper'?text.toUpperCase():text; }
  get complete() { return this.cursor===this.prompt.text.length; }

  layout() {
    const {text}=this.prompt;
    const letters=el('spelling');
    letters.replaceChildren();
    letters.style.setProperty('--fit',Math.min(19,90/(text.length*1.08))+'vw');
    letters.setAttribute('aria-label',this.display(text));
    for (const [index,char] of [...text].entries()) {
      const span=document.createElement('span');
      span.textContent=this.display(char);
      span.setAttribute('aria-hidden','true');
      span.style.setProperty('--typed',ink[index%ink.length]);
      letters.append(span);
    }
    const keys=el('keys');
    keys.hidden=!this.settings.keyboard;
    keys.replaceChildren();
    for (const row of this.numeric ? ['1234567890'] : ['qwertyuiop','asdfghjkl','zxcvbnm']) {
      const strip=document.createElement('div');
      for (const char of row) {
        const button=document.createElement('button');
        button.textContent=this.display(char);
        button.dataset.key=char;
        button.onclick=()=>this.key(char);
        strip.append(button);
      }
      keys.append(strip);
    }
    this.update();
  }

  update() {
    const next=this.prompt.text[this.cursor];
    const target=this.display(this.prompt.text);
    el('typed-status').textContent=this.complete ? target+' complete.' :
      target+'. Key '+(this.cursor+1)+' of '+target.length+'. Type '+this.display(next)+'.';
    Array.from(el('spelling').children).forEach((letter,index)=>{
      letter.className=index===this.cursor?'current':index<this.cursor?'done':'';
    });
    for (const key of el('keys').querySelectorAll('button')) {
      key.classList.toggle('cue',key.dataset.key===next);
      key.disabled=this.complete;
    }
    if (this.complete && el('keys').contains(document.activeElement)) el('next-word').focus({preventScroll:true});
  }

  start() {
    const {key,text}=this.prompt;
    this.voice.preload([key,...[...text].map(letterKey)]);
    this.run(async signal=>{
      this.queue=[];
      this.enqueue(key,signal);
      if (this.settings.prompt==='before' && !this.complete) this.cue();
      if (this.complete) this.enqueue(null,signal);
    });
  }

  // A fast typist can move on immediately. Speech follows in key order
  // even when the recording for a later key downloads first.
  cue() {
    this.enqueue(letterKey(this.prompt.text[this.cursor]),this.controller.signal,this.cursor);
  }

  enqueue(id,signal=this.controller.signal,cursor) {
    if (signal.aborted) return;
    this.queue.push({id,cursor});
    if (this.speaking===signal) return;
    this.speaking=signal;
    this.drain(signal).catch(error=>{ if (!signal.aborted) this.report(error); });
  }

  async drain(signal) {
    while (this.queue.length) {
      signal.throwIfAborted();
      const {id,cursor}=this.queue.shift();
      if (id===null) await this.finish(signal);
      else if (cursor===undefined) await this.voice.say(id,signal);
      else if (cursor===this.cursor) {
        // Ignore an unspoken advance prompt if the child has already
        // typed the letter, including while its file was downloading.
        await this.voice.say(id,signal,null,()=>cursor===this.cursor);
      }
    }
    if (this.speaking===signal) this.speaking=null;
  }

  key(key) {
    const {text}=this.prompt;
    if (this.voice.paused || this.complete || key.toLowerCase()!==text[this.cursor]) return;
    const typed=text[this.cursor++];
    this.update();
    if (this.settings.prompt==='after') this.enqueue(letterKey(typed));
    else if (!this.complete) this.cue();
    if (this.complete) {
      this.enqueue(this.prompt.key);
      this.enqueue(null);
    }
  }
}
