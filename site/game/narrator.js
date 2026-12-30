// One output stream for both games. All normal completions wait for onended,
// including the silent guards of each recording. Only a user interruption
// (pause, replay or leave) fades and stops a running source.
const tick = () => new Promise(resolve => requestAnimationFrame(resolve));
const now = () => performance.now()/1000;

class Voice {
  constructor(owner,preview=false) {
    this.owner=owner;
    this.preview=preview;
  }

  sync() {
    if (!this.source) return;
    const t=this.owner.ctx.currentTime;
    this.offset += (t-this.started) * this.speed;
    this.started=t;
  }

  rate(speed) {
    this.sync();
    this.speed=speed;
    if (this.source) this.source.playbackRate.setValueAtTime(speed,this.started);
  }

  run() {
    if (this.source || !this.buffer) return;
    if (this.offset >= this.buffer.duration) return this.finish();
    const {ctx,output} = this.owner;
    const source=ctx.createBufferSource(), level=ctx.createGain();
    source.buffer=this.buffer;
    this.started=ctx.currentTime;
    source.playbackRate.value=this.speed;
    if (this.offset>0) {
      level.gain.setValueAtTime(0,this.started);
      level.gain.linearRampToValueAtTime(1,this.started+.012);
    }
    source.connect(level).connect(output);
    this.level=level;
    this.source=source;
    source.onended=()=>{
      level.disconnect();
      if (this.source===source) {
        this.source=null;
        this.finish();
      }
    };
    source.start(this.started,this.offset);
  }

  suspend() {
    if (!this.source) return;
    this.sync();
    const gain=this.level.gain;
    gain.cancelScheduledValues(this.started);
    gain.setValueAtTime(gain.value,this.started);
    gain.linearRampToValueAtTime(0,this.started+.015);
    this.source.stop(this.started+.018);
    this.source=null;
  }

  play(buffer,signal) {
    signal.throwIfAborted();
    return new Promise(resolve=>{
      const cancel=()=>{ this.suspend(); this.finish(); };
      this.finish=()=>{
        signal.removeEventListener('abort',cancel);
        this.buffer=null;
        resolve();
      };
      signal.addEventListener('abort',cancel,{once:true});
      this.buffer=buffer;
      this.offset=0;
      this.speed=this.owner.rate;
      if (this.preview || !this.owner.paused) this.run();
    });
  }
}

export class Narrator {
  constructor(clips,settings,warn) {
    this.clips=clips;
    this.warn=warn;
    this.master=settings.volume/100;
    this.rate=settings.speed/100;
    this.main=new Voice(this);
    this.preview=new Voice(this,true);
    this.cache=new Map();
    this.paused=false;
    this.anchor=now();
    this.position=0;
    this.elapsed=0;
  }

  // Called from a trusted click or keypress before fetching media.
  unlock() {
    try {
      if (!this.ctx) {
        this.ctx=new AudioContext();
        this.output=this.ctx.createGain();
        this.output.gain.value=this.master;
        this.output.connect(this.ctx.destination);
      }
      if (this.ctx.state!=='running') {
        this.starting=this.ctx.resume().catch(()=>{});
      }
    } catch { this.warn(true); }
  }

  // Safari may resolve resume() after a locally cached clip has decoded.
  // Give the output stream a chance to start before falling back to captions.
  async outputReady(buffer) {
    if (!buffer || !this.ctx) return false;
    if (this.ctx.state!=='running' && this.starting) {
      let timer;
      await Promise.race([this.starting,new Promise(done=>{ timer=setTimeout(done,1800); })]);
      clearTimeout(timer);
    }
    return this.ctx.state==='running';
  }

  volume(percent) {
    this.master=percent/100;
    if (this.output) this.output.gain.setTargetAtTime(this.master,this.ctx.currentTime,.008);
  }

  sync() {
    const t=now();
    if (!this.paused) {
      this.position+=(t-this.anchor)*this.rate;
      this.elapsed+=t-this.anchor;
    }
    this.anchor=t;
  }

  speed(percent) {
    this.sync();
    this.rate=percent/100;
    this.main.rate(this.rate);
    this.preview.rate(this.rate);
  }

  pause(value) {
    if (value===this.paused) return;
    this.sync();
    this.paused=value;
    if (value) this.main.suspend();
    else this.main.run();
  }

  async decode(id) {
    const clip=this.clips[id];
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),10000);
    try {
      const response=await fetch('./media/'+clip.file+'?v='+clip.sha.slice(0,12),{signal:controller.signal});
      if (!response.ok) throw Error('Missing audio '+id);
      const bytes=await response.arrayBuffer();
      if (globalThis.crypto?.subtle) {
        const hash=await crypto.subtle.digest('SHA-256',bytes);
        const hex=Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('');
        if (hex!==clip.sha) throw Error('Recording mismatch '+id);
      }
      const buffer=await this.ctx.decodeAudioData(bytes);
      // Firefox can omit up to two MP3 frames from the trailing silence.
      // Restore the master's length at the device rate, preserving every
      // decoded sample. Longer buffers and typing recordings play as-is.
      if (clip.samples) {
        const frames=Math.round(clip.samples*buffer.sampleRate/22050);
        if (buffer.length<frames) {
          if (frames-buffer.length>buffer.sampleRate*.06 || buffer.numberOfChannels!==1)
            throw Error('Incomplete recording '+id);
          const padded=this.ctx.createBuffer(1,frames,buffer.sampleRate);
          padded.copyToChannel(buffer.getChannelData(0),0);
          return padded;
        }
      }
      return buffer;
    } finally { clearTimeout(timeout); }
  }

  load(id) {
    if (!this.ctx) return Promise.resolve(null);
    const key=this.clips[id].sha;
    const value=this.cache.get(key) ?? this.decode(id).catch(()=>{
      if (this.cache.get(key)===value) this.cache.delete(key);
      return null; // A missing clip still gets its full caption and action.
    });
    this.cache.delete(key);
    this.cache.set(key,value);
    if (this.cache.size>40) this.cache.delete(this.cache.keys().next().value);
    return value;
  }

  preload(ids) {
    for (const id of new Set(ids)) this.load(id);
  }

  async ready(signal) {
    signal.throwIfAborted();
    while (this.paused) {
      await tick();
      signal.throwIfAborted();
    }
  }

  async wait(seconds,signal,paint,realTime=false) {
    await this.ready(signal);
    this.sync();
    const key=realTime?'elapsed':'position';
    let previous=this[key], advanced=0;
    let last=-1;
    for (;;) {
      signal.throwIfAborted();
      this.sync();
      // After a slow paint or a stalled tab, let the eye follow the rest of
      // the action. Never skip a whole movement just to catch up to audio.
      const delta=this[key]-previous;
      previous=this[key];
      advanced+=paint ? Math.min(delta,.08) : delta;
      const progress=Math.min(1,advanced/seconds);
      if (!this.paused && progress!==last) {
        // A change to still pictures can finish the visual phase early.
        if (paint?.(progress)===false) return;
        last=progress;
        if (progress>=1) return;
      }
      await tick();
    }
  }

  async say(id,signal,animate,current) {
    signal.throwIfAborted();
    const buffer=await this.load(id);
    signal.throwIfAborted();
    const available=await this.outputReady(buffer);
    await this.ready(signal);
    signal.throwIfAborted();
    if (current && !current()) return;
    const fallback=id.includes('/') ? .34 : Math.max(1.25,this.clips[id].text.length/13);
    this.warn(!available);
    const duration=available ? buffer.duration : fallback;
    await Promise.all([
      available ? this.main.play(buffer,signal) : this.wait(duration,signal),
      animate?.(duration)
    ]);
    await this.ready(signal);
  }

  async sample(id,signal) {
    const buffer=await this.load(id);
    const available=await this.outputReady(buffer);
    if (signal.aborted) return;
    this.warn(!available);
    if (available) await this.preview.play(buffer,signal);
  }
}
