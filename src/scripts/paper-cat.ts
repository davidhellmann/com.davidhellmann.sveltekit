import { blend, createCat, leg, SWAT, turning, type Pose } from "./cat.js";
import { clamp, findAll, motion } from "./env.js";
import { POSES, type PoseName } from "./paper-cat-poses.js";
import { SCENES, type Step } from "./paper-cat-scenes.js";

/** So long both stay on their feet at the end of the page, and so long they rest after a scene. */
const STAY_SECONDS = 0.8;
const REST_SECONDS = 9;
const TURN_SECONDS = 0.7;
/** Pixels in a second. */
const WALK = 46;
const RUN = 125;

const toWalk = (phase: number): Pose => {
  const bob = Math.sin(2 * phase) * 0.8;
  const front = [41, 21.8 + bob] as const;
  const back = [19, 23.5 + bob] as const;
  return [
    [15, 21 + bob],
    [8, 20],
    [6 + Math.sin(phase), 12],
    [5 + Math.sin(phase + 1) * 2.4, 4],
    back,
    [30, 21 + bob],
    front,
    ...leg([40, front[1]], phase + 2.5, true, 8, 5),
    ...leg([20, back[1]], phase + 5.4, false, 8, 5),
    ...leg(front, phase + 1.7, true, 8, 5),
    ...leg(back, phase + 4.6, false, 8, 5),
    [49, 13.5 + bob * 0.7]
  ];
};

/** One cat: it goes where it should, turns around when it has to, and takes its pose there. */
function createActor(svg: SVGElement, place: number, way: 1 | -1, seed: number) {
  const draw = createCat(svg);
  let name: PoseName = "stand";
  let pose = POSES.stand(0, 0);
  let goal = place;
  let goalWay = way;
  let how: Step[5];
  /** From 0 to 1 while it turns to `way`. */
  let turn = 1;
  let phase = seed;
  let wag = seed;
  /** Seconds in this pose. */
  let held = 0;
  /** From 0 to 1: how much it looks ahead, how much of the face can be seen. */
  let ahead = 1;
  let shown = 1;

  const show = (isAwake: boolean, crouch = 0, body = 1, head = 1) => {
    draw(blend(pose, SWAT, crouch), way * body, way * head, Math.min(ahead, Math.abs(head)), isAwake, shown);
    svg.style.translate = `${place.toFixed(2)}px`;
  };

  return {
    act(next: PoseName, to = goal, side = goalWay, manner?: Step[5]) {
      if (next !== name) held = 0;
      name = next;
      goal = to;
      goalWay = side;
      how = manner;
    },
    getUp() {
      name = "stand";
      goal = place;
      goalWay = way;
      how = undefined;
    },
    update(seconds: number, now: number) {
      const ease = (speed: number) => 1 - Math.exp(-seconds * speed);
      const rest = goal - place;
      const isGoing = Math.abs(rest) > 0.5;
      const side = isGoing ? (rest > 0 ? 1 : -1) : goalWay;
      if (turn === 1 && side !== way) {
        way = side;
        turn = 0;
      }
      turn = Math.min(1, turn + seconds / TURN_SECONDS);
      const isWalking = isGoing && turn === 1;
      const reach = (how === "run" ? RUN : WALK) * seconds;
      const step = isWalking ? clamp(rest, -reach, reach) : 0;
      place += step;
      phase += Math.abs(step) * 0.236;
      held = isGoing ? 0 : held + seconds;
      wag += seconds * (name === "stand" ? 4.2 : name === "sleep" ? 1.3 : 2);

      const isQuick = isWalking || name === "wash" || name === "swat" || name === "beg";
      const next = isWalking ? toWalk(phase) : POSES[isGoing ? "stand" : name](Math.sin(wag), now + seed);
      pose = blend(pose, next, ease(isQuick && (isWalking || held > 0.4) ? 16 : 6));
      ahead += ((isGoing || how ? 1 : 0) - ahead) * ease(8);
      shown += ((name === "back" && !isGoing ? 0 : 1) - shown) * ease(9);
      const isShut = (name === "sleep" && held > 0.45) || (name === "wash" && held > 0.3) || (now + seed) % 4.3 < 0.15;
      const { paw, body, head } = turning(turn);
      show(!isShut, paw, body, head);
    },
    /** The calm version: there at once and still. */
    rest(next: PoseName) {
      pose = POSES[next](0.3, 0);
      ahead = 0;
      shown = 1;
      show(true);
    }
  };
}

/**
 * Two cats on the lower edge of the paper. They stand there and wag their tails. When the reader stays at the end of the
 * page a scene begins, each time another one, and after a rest the next. On the way back both get up. A tap starts another
 * scene.
 */
export function startPaperCats(stage: HTMLElement) {
  const [dark, light] = findAll<SVGElement>("svg", stage);
  if (!light || !dark) return;

  const cats = [createActor(light, 0, 1, 0), createActor(dark, 110, -1, 1.9)] as const;
  let isVisible = false;
  let frame = 0;
  let last = 0;
  let steps: Step[] = [];
  let scene = -1;
  /** Seconds at the end of the page, in the scene and since its last step. */
  let stayed = 0;
  let time = 0;
  let rested = 0;

  const begin = () => {
    // Any scene but the last one.
    scene = (scene + 1 + Math.floor(Math.random() * (SCENES.length - (scene < 0 ? 0 : 1)))) % SCENES.length;
    steps = [...(SCENES[scene] ?? [])].sort(([one], [other]) => one - other);
    time = 0;
    rested = 0;
  };

  const update = (now: number) => {
    const seconds = Math.min(now - last, 50) / 1000;
    last = now;
    // A few pixels of play, because the window of a phone changes its height at the end of the page.
    const isEnd = document.documentElement.scrollHeight - innerHeight - scrollY < (stayed ? 24 : 6);
    if (isEnd) {
      const before = stayed;
      stayed += seconds;
      time += seconds;
      if (!steps.length) rested += seconds;
      if ((before < STAY_SECONDS && stayed >= STAY_SECONDS) || (stayed > STAY_SECONDS && rested > REST_SECONDS))
        begin();
      for (; steps[0] && steps[0][0] <= time; steps.shift()) {
        const [, cat, ...what] = steps[0];
        cats[cat].act(...what);
      }
    } else if (stayed) {
      stayed = 0;
      steps = [];
      for (const cat of cats) cat.getUp();
    }
    for (const cat of cats) cat.update(seconds, now / 1000);
    frame = isVisible && motion.matches ? requestAnimationFrame(update) : 0;
  };

  const start = () => {
    cancelAnimationFrame(frame);
    last = performance.now();
    if (motion.matches) frame = requestAnimationFrame(update);
    else {
      cats[0].rest("lie");
      cats[1].rest("sit");
    }
  };

  stage.addEventListener("click", () => {
    if (stayed > STAY_SECONDS) begin();
  });
  motion.addEventListener("change", start);
  new IntersectionObserver(([entry]) => {
    isVisible = entry?.isIntersecting ?? false;
    if (isVisible) start();
  }).observe(stage);
  start();
}
