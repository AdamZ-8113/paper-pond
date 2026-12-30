export function allows(scene, start, change) {
  if (start < 1 || start > 10) return false;
  switch (scene.operation) {
    case "add":
    case "combine":
    case "select":
      return change >= 1 && start + change <= 10;
    case "subtract":
    case "remaining":
      return change >= 1 && change <= start;
    case "missing":
      return change >= start && change <= 10;
    case "extra":
      return change >= 1 && change <= start;
    case "matched":
    case "packed":
      return change === start;
    case "empty":
      return change === 0;
    case "choice":
      return start === 1 && change >= 0 && change < 3;
    default:
      return false;
  }
}
export function answerFor(scene, start, change) {
  switch (scene.operation) {
    case "add":
    case "combine": return start + change;
    case "subtract":
    case "remaining":
    case "packed":
    case "extra": return start - change;
    case "missing": return change - start;
    case "select": return start;
    case "matched":
    case "empty": return 0;
    case "choice": return change;
    default: throw new Error(`Unknown operation: ${scene.operation}`);
  }
}

export function variants(scene) {
  const result = [];
  for (let start = 1; start <= 10; start += 1) {
    for (let change = 0; change <= 10; change += 1) {
      if (allows(scene, start, change)) result.push(makeScenario(scene, start, change));
    }
  }
  return result;
}

export function makeScenario(scene, start, change) {
  if (!allows(scene, start, change)) throw new RangeError("Invalid story quantities.");
  const targetsPlaces = ["missing", "extra", "matched"].includes(scene.operation);
  const answer = answerFor(scene, start, change);
  const shared = (id) => scene.narration ? `${scene.narration}.${id}` : id;
  return {
    scene,
    start,
    change,
    answer,
    targetsPlaces,
    setupQuantity: targetsPlaces ? change : start,
    actionQuantity: targetsPlaces ? start : change,
    setupClip: scene.operation === "choice" ? `${scene.id}.setup` : `${scene.id}.setup.${String(targetsPlaces ? change : start).padStart(2, "0")}`,
    actionClip: scene.operation === "choice" ? `${scene.id}.action` : `${scene.id}.action.${String(targetsPlaces ? start : change).padStart(2, "0")}`,
    questionClip: `${scene.id}.question`,
    helpClip: `${scene.id}.help`,
    zeroClip: scene.operation !== "add" && scene.operation !== "subtract" ? `${scene.id}.zero` : "help.zero",
    retryClip: scene.operation === "choice" ? "choice.retry" : shared("feedback.retry"),
    countClip: (number) => shared(`count.${String(number).padStart(2, "0")}`),
    correctClip: scene.operation === "choice" ? `${scene.id}.correct` : `${scene.id}.correct.${String(answer).padStart(2, "0")}`,
  };
}

function shuffle(values, random) {
  for (let i = values.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [values[i], values[j]] = [values[j], values[i]];
  }
  return values;
}

const eventOf = scene => [scene.setting,scene.asset,scene.motion].join('/');

// Shuffle the whole theme and leave enough intervening activities for the
// two leaf lunches, both inside one bag and across its refill boundary.
function arrange(scenes, previous) {
  const remaining = [...scenes];
  const counts = new Map();
  for (const s of remaining) counts.set(eventOf(s), (counts.get(eventOf(s)) || 0) + 1);
  const ordered = [];
  while (remaining.length) {
    const i = remaining.findIndex(s => {
      const key = eventOf(s);
      if (key === previous) return false;
      for (const [event,n] of counts) {
        const same = key === event;
        if (n - Number(same) > Math.floor((remaining.length - Number(same)) / 2)) return false;
      }
      return true;
    });
    // A manual pick may have consumed the last separating activity.
    // Any trailing duplicates rejoin the pool on the next full shuffle.
    if (i < 0) break;
    const [next] = remaining.splice(i,1);
    ordered.push(next);
    previous = eventOf(next);
    counts.set(previous, counts.get(previous)-1);
  }
  return ordered;
}

export class StoryPicker {
  constructor(catalog, random = Math.random) {
    this.catalog = catalog;
    this.random = random;
    this.bags = new Map();
    this.lastEvent = new Map();
    this.lastVariant = new Map();
  }

  next(theme, requested) {
    let bag = this.bags.get(theme);
    const previous = this.lastEvent.get(theme);
    const firstVisit = previous === undefined;
    if (!bag?.length) {
      bag = shuffle(this.catalog.scenes.filter(s => s.theme === theme), this.random);
      if (!bag.length) throw Error('Unknown theme ' + theme);
      if (firstVisit && theme === 'nature' && !requested) {
        const i = bag.findIndex(s => s.id === 'ducks');
        if (i >= 0) bag.unshift(...bag.splice(i,1));
      }
      bag = arrange(bag,previous);
    }
    let scene;
    if (requested) {
      scene = this.catalog.scenes.find(s => s.id === requested && s.theme === theme);
      if (!scene) throw Error('Unknown story ' + requested);
      // Choosing a specific story is a deliberate override. Resume the bag
      // where possible, postponing a duplicate activity if it is the only one left.
      bag = arrange(bag.filter(s => s.id !== requested),eventOf(scene));
    } else {
      scene = bag.shift();
    }
    this.bags.set(theme,bag);
    this.lastEvent.set(theme,eventOf(scene));
    const last = this.lastVariant.get(scene.id);
    const choices = variants(scene).filter(x => !last || x.start !== last.start || x.change !== last.change);
    const story = scene.id === 'ducks' && !last ? makeScenario(scene,2,1)
      : choices[Math.floor(this.random()*choices.length)];
    this.lastVariant.set(scene.id,story);
    return story;
  }
}

export class WordPicker {
  constructor(random=Math.random) {
    this.random = random;
    this.bags = new Map();
    this.last = new Map();
  }

  next(group) {
    let bag = this.bags.get(group.id);
    if (!bag?.length) {
      bag = shuffle([...group.words],this.random);
      if (bag.length>1 && bag[0] === this.last.get(group.id)) [bag[0],bag[1]] = [bag[1],bag[0]];
      this.bags.set(group.id,bag);
    }
    const picked = bag.shift();
    this.last.set(group.id,picked);
    return picked;
  }
}

// The keyboard can send 10 as two digits. The keypad sends it directly.
export class Digits {
  pending = false;
  reset() { this.pending = false; }
  flush() {
    const answer = this.pending ? 1 : null;
    this.reset();
    return answer;
  }
  push(digit, answer) {
    if (this.pending && digit === 0) {
      this.pending = false;
      return 10;
    }
    this.pending = digit === 1 && answer !== 1;
    return this.pending ? null : digit;
  }
}

// Raw keys match the original artwork and recording filenames. Only
// the reviewed transcript is used for spelling and letter prompts.
export function typingPrompt(group, raw, clips) {
  const key = group.id + '/' + raw;
  return {raw, key, text:clips[key].text};
}

export function letterKey(letter) {
  return (/^\d$/.test(letter) ? 'numbers_counting/' : 'letters/') + letter;
}

export function choiceAt(story, slot) {
  const choices = story.scene.choices;
  return choices[(slot - story.answer + 3) % 3];
}
