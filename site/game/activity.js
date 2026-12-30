export const byId=id=>document.getElementById(id);

// One activity owns all pending sound, motion and timers on a screen.
// Navigation and replay invalidate the entire sequence synchronously.
export class Activity {
  constructor(context) {
    Object.assign(this,context);
    this.controller=new AbortController();
  }

  stop() { this.controller.abort(); }

  run(task) {
    this.stop();
    this.controller=new AbortController();
    const {signal}=this.controller;
    return task(signal).catch(error=>{
      if (signal.aborted) return;
      this.stop();
      this.report(error);
    });
  }

  async finish(signal) {
    await this.voice.wait(this.settings.gap,signal,null,true);
    signal.throwIfAborted();
    if (this.settings.auto) this.next();
  }
}
