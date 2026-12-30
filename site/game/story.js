import {Activity,byId as el} from './activity.js';
import {Digits,choiceAt} from './rules.js';
import {drawDucks} from '../art/duck.js';
import {drawClassic} from '../art/classic.js';
import {choiceBoxes,drawFocused} from '../art/focused.js';
import {pondTiming} from '../art/pond.js';

function button(label,handler) {
  const b=document.createElement('button');
  b.textContent=label;
  b.onclick=handler;
  return b;
}

export function paintStory(c,story,frame) {
  const {id,theme}=story.scene;
  c.save();
  try {
    if (id==='ducks') drawDucks(c,story,frame);
    else if (['food','nature','toys'].includes(theme)) drawClassic(c,story,frame);
    else drawFocused(c,story,frame);
  } finally { c.restore(); }
}

export function actionDuration({scene,start,change}) {
  if (scene.id==='ducks' && start===2 && change===1) return pondTiming.still-pondTiming.action;
  if (scene.operation==='choice') return 2.4;
  if (scene.theme==='food') {
    // Sam can carry a piece in each hand in a larger round.
    const single=['eat','squeeze'].includes(scene.motion)?1.65:1.42;
    if (change<=5) return Math.max(3.6,1+change*single);
    const paired=scene.motion==='eat'?2.4:2;
    return 1+Math.max(5*single,Math.ceil(change/2)*paired);
  }
  const amount=scene.theme==='dinosaurs'?start:change;
  return Math.max(3.8,(amount-1)*.48+2.9);
}

export class Counting extends Activity {
  digits=new Digits();
  constructor(context,story) {
    super(context);
    this.story=story;
    this.choice=story.scene.operation==='choice';
    this.c=el('scene').getContext('2d',{alpha:false});
    el('scene').setAttribute('aria-label',story.scene.title);
    el('replay').onclick=()=>this.start();
    el('help').onclick=()=>this.assist();
    el('next').onclick=this.next;
    el('answers').replaceChildren();
    el('pictures').replaceChildren();
    el('choices').replaceChildren();
    if (!this.choice) {
      for (let n=0;n<=10;n++) el('answers').append(button(n,()=>this.submit(n)));
      el('help').textContent='Count with me';
    } else {
      el('help').textContent='Hint';
      choiceBoxes.forEach(({x,y,w,h},slot)=>{
        const {label}=choiceAt(story,slot);
        const picture=button('',()=>this.submit(slot));
        picture.setAttribute('aria-label',label);
        // Matching labelled buttons beneath the picture are keyboard accessible.
        picture.tabIndex=-1;
        picture.setAttribute('aria-hidden','true');
        Object.assign(picture.style,{
          left:x/17.76+'%',top:y/8.88+'%',width:w/17.76+'%',height:h/8.88+'%'
        });
        el('pictures').append(picture);
        el('choices').append(button(label,()=>this.submit(slot)));
      });
    }
  }

  clearEntry() {
    clearTimeout(this.timer);
    this.digits.reset();
    el('answers').querySelector('.pending')?.classList.remove('pending');
  }

  stop() {
    this.clearEntry();
    super.stop();
  }

  key(key) {
    if (!this.asking || this.choice) return;
    if (key==='Backspace') return this.clearEntry();
    if (key==='Enter' && this.digits.pending) return this.submit(this.digits.flush());
    if (!/^[0-9]$/.test(key)) return;
    clearTimeout(this.timer);
    const number=this.digits.push(Number(key),this.story.answer);
    if (number===null) {
      el('answers').children[1].classList.add('pending');
      // Never time out the first half of a correct 10. An incorrect
      // standalone 1 keeps the original four-second retry behavior.
      if (this.story.answer===10) return;
      this.timer=setTimeout(()=>{
        const digit=this.digits.flush();
        if (digit!==null) this.submit(digit);
      },4000);
    } else this.submit(number);
  }

  controls(mode) {
    this.clearEntry();
    const old=document.activeElement;
    const restore=old?.matches(':focus-visible') && old.closest('#choices,#answers,#listening,#pictures,#help,#next');
    this.asking=mode==='ask';
    el('listening').hidden=mode!=='listen';
    el('answers').hidden=!this.asking || this.choice;
    el('pictures').hidden=el('choices').hidden=!this.asking || !this.choice;
    el('help').hidden=!this.asking;
    el('next').hidden=mode!=='done';
    if (restore) {
      const group=el(this.choice?'choices':'answers');
      const focus=this.asking ? group.firstElementChild : el(mode==='done'?'next':'pause');
      focus.focus({preventScroll:true});
    }
  }

  paint(update={}) {
    Object.assign(this.frame,update);
    paintStory(this.c,this.story,this.frame);
  }

  line(id,signal,motion) {
    signal.throwIfAborted();
    const text=this.voice.clips[id].text;
    el('line').textContent=text;
    el('line').classList.toggle('long',text.length>48);
    return this.voice.say(id,signal,motion);
  }

  animate(part,time,signal) {
    if (this.settings.motion==='still' || this.frame[part]===1) return this.paint({[part]:1});
    return this.voice.wait(time,signal,n=>{
      const stop=this.settings.motion==='still';
      this.paint({[part]:stop?1:n});
      return !stop;
    });
  }

  start() {
    const s=this.story;
    this.tries=0;
    this.controls('listen');
    // Some setups show information, e.g. a boat arriving with treasure.
    // Leave those in action mode. Omit the introductory drift elsewhere.
    const reduced=this.settings.motion!=='gentle';
    const skipIntro=this.settings.motion==='still' || (reduced && s.scene.theme!=='treasure');
    this.frame={intro:skipIntro?1:0,action:0,success:0,help:false,count:0,reduced};
    this.voice.preload([s.setupClip,s.actionClip,s.questionClip]);
    this.paint();
    const pond=s.scene.id==='ducks' && s.start===2 && s.change===1;
    const duration=actionDuration(s);
    this.run(async signal=>{
      await this.line(s.setupClip,signal,length=>{
        // Keep the pond's action cue on the same clock with or without the
        // opening drift. Decoders can report slightly different MP3 lengths.
        if (pond && skipIntro) return this.voice.wait(pondTiming.action,signal);
        return this.animate('intro',pond?pondTiming.action:Math.max(2.2,length),signal);
      });
      if (!pond) await this.voice.wait(.23,signal);
      await this.line(s.actionClip,signal,()=>this.animate('action',duration,signal));
      await this.voice.wait(pond ? pondTiming.question-pondTiming.still : .16,signal);
      await this.ask(signal);
    });
  }

  async ask(signal) {
    signal.throwIfAborted();
    const clips=[this.feedback.peek(this.story,'success'),this.story.helpClip];
    if (!this.tries) clips.push(this.feedback.peek(this.story,'retry'));
    this.voice.preload(clips);
    await this.line(this.story.questionClip,signal);
    signal.throwIfAborted();
    this.controls('ask');
  }

  assist() {
    if (!this.asking) return;
    const s=this.story;
    this.controls('listen');
    this.run(async signal=>{
      const keys=[];
      if (!this.choice) {
        if (!s.answer) keys.push(s.zeroClip);
        for(let i=1;i<=s.answer;i++) keys.push(s.countClip(i));
      }
      this.voice.preload(keys);
      this.paint({help:true});
      await this.line(s.helpClip,signal);
      for(let i=0;i<keys.length;i++) {
        await this.voice.wait(.18,signal);
        signal.throwIfAborted();
        this.paint({count:s.answer?i+1:0});
        await this.line(keys[i],signal);
      }
      await this.voice.wait(.24,signal);
      signal.throwIfAborted();
      this.paint({help:this.choice,count:0});
      await this.ask(signal);
    });
  }

  submit(value) {
    if (!this.asking || this.voice.paused) return;
    const s=this.story;
    if (value!==s.answer && ++this.tries>=2) return this.assist();
    this.controls('listen');
    this.run(async signal=>{
      if (value!==s.answer) {
        await this.line(this.feedback.take(s,'retry'),signal);
        await this.voice.wait(.2,signal);
        return this.ask(signal);
      }
      await this.line(this.feedback.take(s,'success'),signal,this.choice ? ()=>this.animate('success',2.1,signal) : undefined);
      signal.throwIfAborted();
      this.controls('done');
      await this.finish(signal);
    });
  }
}
