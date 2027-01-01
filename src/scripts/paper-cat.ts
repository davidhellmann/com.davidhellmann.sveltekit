import { blend, createCat, leg, SWAT, turning, type Pose } from "./cat.js";
import { clamp, findAll, getZoom, motion } from "./env.js";
import { DUETS, SOLOS, WALKS, type Act } from "./paper-cat-acts.js";
import { POSES, type PoseName } from "./paper-cat-poses.js";

/** So long both stay on their feet at the end of the page, and so much longer the dark one. */
const STAY_SECONDS = 0.6;
const LATE_SECONDS = 2.2;
const TURN_SECONDS = 0.7;
/** How often they go for a walk. */
const WALK_CHANCE = 0.5;
/** How often they meet instead of going their own ways, so many seconds after the last time, and only this near. */
const MEET_CHANCE = 0.3;
const MEET_PAUSE = 25;
const MEET_REACH = 360;
/** So many pixels apart they do not cover each other. */
const ROOMY = 60;
/** Width of a cat and what stays free on the right: a share of the window, but always the quick menu. */
const CAT = 48;
const FREE = 0.15;
const MENU = 100;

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

type Goal = { to?: number; way?: 1 | -1; ahead?: boolean; speed: number };

/** One cat: it goes where it should, turns around when it has to, takes its pose there and holds it for its time. */
function createActor(svg: SVGElement, place: number, way: 1 | -1, seed: number) {
  const draw = createCat(svg);
  let name: PoseName = "stand";
  let pose = POSES.stand(0, 0);
  let goal = place;
  let goalWay = way;
  let speed = 0;
  let isAhead = true;
  /** From 0 to 1 while it turns to `way`. */
  let turn = 1;
  let phase = seed;
  let wag = seed;
  /** Seconds in this pose, and how many it should be. */
  let held = 0;
  let time = 0;
  /** From 0 to 1: how much it looks ahead, how much of the face can be seen. */
  let ahead = 1;
  let shown = 1;

  const show = (isAwake: boolean, crouch = 0, body = 1, head = 1) => {
    draw(blend(pose, SWAT, crouch), way * body, way * head, Math.min(ahead, Math.abs(head)), isAwake, shown);
    svg.style.translate = `${place.toFixed(2)}px`;
  };

  return {
    /** What it does alone, so the other one does something else. */
    solo: -1,
    acts: [] as Act[],
    home: place,
    get place() {
      return place;
    },
    get pose() {
      return name;
    },
    get way() {
      return way;
    },
    get isDone() {
      return held >= time && turn === 1;
    },
    act(next: PoseName, seconds: number, { to = place, way: side, ahead: isLooking = false, speed: pace }: Goal) {
      name = next;
      time = seconds;
      held = 0;
      goal = to;
      speed = pace;
      isAhead = isLooking;
      // It keeps looking where it went.
      goalWay = side ?? (Math.abs(to - place) > 0.5 ? (to > place ? 1 : -1) : way);
    },
    update(seconds: number, now: number, room: number) {
      const ease = (rate: number) => 1 - Math.exp(-seconds * rate);
      goal = Math.min(goal, room);
      const rest = goal - place;
      const isGoing = Math.abs(rest) > 0.5;
      const side = isGoing ? (rest > 0 ? 1 : -1) : goalWay;
      if (turn === 1 && side !== way) {
        way = side;
        turn = 0;
      }
      turn = Math.min(1, turn + seconds / TURN_SECONDS);
      const isWalking = isGoing && turn === 1;
      const step = isWalking ? clamp(rest, -speed * seconds, speed * seconds) : 0;
      place += step;
      // Its legs only get so fast.
      phase += Math.min(Math.abs(step) * 0.236, seconds * 26);
      held = isGoing ? 0 : held + seconds;
      wag += seconds * (name === "stand" ? 4.2 : name === "sleep" ? 1.3 : 2);

      const isQuick = isWalking || (held > 0.4 && ["wash", "swat", "beg"].includes(name));
      const next = isWalking ? toWalk(phase) : POSES[isGoing ? "stand" : name](Math.sin(wag), now + seed);
      pose = blend(pose, next, ease(isQuick ? 16 : 6));
      ahead += ((isGoing || isAhead ? 1 : 0) - ahead) * ease(8);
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

const pick = (length: number) => Math.floor(Math.random() * length);

/**
 * Two cats on the lower edge of the paper. They stand there and wag their tails. When the reader stays at the end of the
 * page each goes its own way: it walks, naps, washes, and never does what the other one does. Now and then they meet. On
 * the way back both get up. A tap on one of them gives it something else to do.
 */
export function startPaperCats(stage: HTMLElement) {
  const [dark, light] = findAll<SVGElement>("svg", stage);
  if (!light || !dark) return;

  /** How far right they may go. */
  const measure = () =>
    Math.max(
      0,
      Math.min(innerWidth * (1 - FREE), innerWidth - MENU * getZoom()) - CAT - stage.getBoundingClientRect().left
    );
  let room = measure();
  type Actor = ReturnType<typeof createActor>;
  const cats = [createActor(light, 0, 1, 0), createActor(dark, room * 0.62, -1, 1.9)] as const;
  let isVisible = false;
  let frame = 0;
  let last = 0;
  /** Seconds at the end of the page. */
  let stayed = 0;
  /** What is left of what they do together, and where. */
  let rounds: (typeof DUETS)[number][number][] = [];
  let isDuet = false;
  let meeting = 0;
  /** When they last met. The first time may come a little sooner. */
  let met = -10;

  const other = (cat: Actor) => (cat === cats[0] ? cats[1] : cats[0]);

  /** Of some places the one that is away from the other cat, better ahead than behind. */
  const findFar = (cat: Actor) => {
    const rate = (place: number) =>
      Math.min(Math.abs(place - other(cat).place), room * 0.5) +
      Math.min(Math.abs(place - cat.place), room * 0.4) +
      (Math.sign(place - cat.place) === cat.way ? room * 0.3 : 0);
    return Array.from({ length: 5 }, () => Math.random() * room).reduce((one, two) =>
      rate(two) > rate(one) ? two : one
    );
  };

  const next = (cat: Actor) => {
    const act = cat.acts.shift();
    if (!act) return;
    const [wanted, seconds, { to, way, ahead, run } = {}] = act;
    // On their own they never sit or lie there in the same way.
    const isSame = !isDuet && wanted !== "stand" && wanted === other(cat).pose;
    const pose = isSame ? (wanted === "sit" ? "lie" : "sit") : wanted;
    const places = {
      far: () => findFar(cat),
      home: () => (Math.abs(cat.home - other(cat).place) > ROOMY ? cat.home : findFar(cat)),
      end: () => room - (cat === cats[0] ? 62 : 0)
    };
    if (to === "far") cat.home = cat.place;
    // Everyone has a pace of their own, wide windows a quicker one.
    const speed = run ? 130 + room / 10 : (30 + room / 40) * (0.8 + Math.random() * 0.5);
    cat.act(pose, seconds, {
      to: typeof to === "number" ? meeting + to : to && places[to](),
      way,
      ahead,
      speed
    });
  };

  const beginSolo = (cat: Actor) => {
    // One of them walks at most, but then often.
    const { solo: taken } = other(cat);
    const isWalking = taken >= 0 && taken < WALKS;
    let solo = cat.solo;
    while (solo === cat.solo || solo === taken || (isWalking && solo < WALKS))
      solo = pick(!isWalking && Math.random() < WALK_CHANCE ? WALKS : SOLOS.length);
    cat.solo = solo;
    cat.acts = [...(SOLOS[solo] ?? [])];
  };

  const beginRound = () => {
    const round = rounds.shift();
    for (const [i, cat] of cats.entries()) {
      cat.acts = [...(round?.[i] ?? [])];
      next(cat);
    }
  };

  /** Gives everyone something to do who has nothing left. */
  const direct = () => {
    const [one, two] = cats;
    const isIdle = (cat: Actor) => cat.isDone && !cat.acts.length;
    if (isDuet && isIdle(one) && isIdle(two)) {
      if (rounds.length) beginRound();
      else {
        isDuet = false;
        met = stayed;
      }
    }
    for (const cat of cats) {
      if (!cat.isDone) continue;
      if (!cat.acts.length) {
        if (isDuet) continue;
        const isNear = Math.abs(one.place - two.place) < MEET_REACH;
        if (stayed - met > MEET_PAUSE && isNear && Math.random() < MEET_CHANCE) {
          isDuet = true;
          rounds = [...(DUETS[pick(DUETS.length)] ?? [])];
          meeting = clamp((one.place + two.place) / 2 - 20, 0, Math.max(0, room - 60));
          beginRound();
          return;
        }
        beginSolo(cat);
      }
      next(cat);
    }
  };

  const update = (now: number) => {
    const seconds = Math.min(now - last, 50) / 1000;
    last = now;
    // A few pixels of play, because the window of a phone changes its height at the end of the page.
    const isEnd = document.documentElement.scrollHeight - innerHeight - scrollY < (stayed ? 24 : 6);
    if (isEnd) {
      if (!stayed)
        for (const [i, cat] of cats.entries()) cat.act("stand", STAY_SECONDS + i * LATE_SECONDS, { speed: 0 });
      stayed += seconds;
      direct();
    } else if (stayed) {
      stayed = 0;
      met = -10;
      isDuet = false;
      for (const cat of cats) {
        cat.acts = [];
        cat.act("stand", 0, { ahead: true, speed: 0 });
      }
    }
    for (const cat of cats) cat.update(seconds, now / 1000, room);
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

  stage.addEventListener("click", ({ target }) => {
    if (!stayed || !motion.matches) return;
    const cat = dark.contains(target as Node) ? cats[1] : cats[0];
    isDuet = false;
    beginSolo(cat);
    next(cat);
  });
  addEventListener("resize", () => (room = measure()));
  motion.addEventListener("change", start);
  new IntersectionObserver(([entry]) => {
    isVisible = entry?.isIntersecting ?? false;
    if (isVisible) start();
  }).observe(stage);
  start();
}
