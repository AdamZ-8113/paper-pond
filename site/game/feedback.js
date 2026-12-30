// Matching positions share a phrasing across all answers and scenes. Each
// candidate is a complete recording with its own matching caption.
export function successClips(story) {
  const {scene,answer,correctClip}=story;
  if (scene.operation==='choice') return [correctClip,scene.id+'.response'];
  const n=String(answer).padStart(2,'0');
  return [correctClip,scene.id+'.response.'+n,scene.id+'.got.'+n,
    'success.yes.'+n,'success.exact.'+n];
}

export function retryClips(story) {
  // Avoid asking children to point to each item in an empty or missing group.
  if (story.scene.operation!=='choice' && (!story.answer || story.targetsPlaces))
    return ['retry.listen','retry.time','retry.look','retry.again','retry.notice'];
  return [story.retryClip,'retry.time','retry.look','retry.again',
    story.scene.operation==='choice'?'retry.picture':'retry.count'];
}

// Keep a rotation for the whole play session. A replay or a skipped story
// can preload the next phrasing without using up a turn in the rotation.
export class Feedback {
  rotations=new Map();
  constructor(random=Math.random) {
    this.random=random;
  }

  peek(story,kind) { return this.pick(story,kind,false); }
  take(story,kind) { return this.pick(story,kind,true); }

  pick(story,kind,consume) {
    const key=kind==='retry'?'retry':story.scene.operation==='choice'?story.scene.id:'number';
    const options=kind==='retry'?retryClips(story):successClips(story);
    if (!this.rotations.has(key)) {
      // Reserve the familiar original line for later in the first cycle.
      this.rotations.set(key,{remaining:[],recent:[0]});
    }
    const rotation=this.rotations.get(key);
    if (!rotation.remaining.length) rotation.remaining=options.map((_,i)=>i);
    if (rotation.pending===undefined) {
      const allowed=rotation.remaining.filter(i=>!rotation.recent.includes(i));
      rotation.pending=allowed[Math.floor(this.random()*allowed.length)];
    }
    const index=rotation.pending;
    if (consume) {
      rotation.remaining.splice(rotation.remaining.indexOf(index),1);
      rotation.recent.push(index);
      if (rotation.recent.length>Math.min(2,options.length-1)) rotation.recent.shift();
      rotation.pending=undefined;
    }
    return options[index];
  }
}
