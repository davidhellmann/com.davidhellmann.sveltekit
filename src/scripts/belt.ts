import EmblaCarousel, { type EmblaCarouselType } from "embla-carousel";
import AutoScroll, { type AutoScrollType } from "embla-carousel-auto-scroll";
import { clamp, findAll, getZoom, motion, wide } from "./env.js";

/* How lazily a row reaches its speed, in ms. */
const INERTIA = 260;
/* Share of the speed for visitors who asked for less movement. */
const CALM = 0.3;
/* The space a focused slide keeps to the edge. */
const MARGIN = 24;

const belts = new Set<Belt>();
let isPaused = false;

class Belt {
  readonly #root: HTMLElement;
  readonly #track: HTMLElement;
  readonly #speed: number;
  #embla: EmblaCarouselType | undefined;
  #scroll: AutoScrollType | undefined;
  #isVisible = false;
  #isHovered = false;
  #isFocused = false;
  /** Someone drags the row, or it still rolls out. */
  #isBusy = false;
  #velocity = 0;
  #frame = 0;
  #last = 0;

  constructor(root: HTMLElement) {
    this.#root = root;
    this.#track = root.firstElementChild as HTMLElement;
    // Embla counts in pixels per frame at 60 frames per second.
    this.#speed = Number(root.dataset.speed) / 60;

    new IntersectionObserver(([entry]) => {
      this.#isVisible = Boolean(entry?.isIntersecting);
      this.update();
    }).observe(root);

    root.addEventListener("pointerenter", ({ pointerType }) => {
      this.#isHovered = pointerType === "mouse";
      this.update();
    });
    root.addEventListener("pointerleave", () => {
      this.#isHovered = false;
      this.update();
    });
    root.addEventListener("focusout", () => {
      this.#isFocused = false;
      this.update();
    });
    root.addEventListener("wheel", (event) => this.#push(event), { passive: false });
    this.build();
  }

  /** Starts Embla. Copies fill the row, however wide the window is. */
  build() {
    this.#embla?.destroy();
    this.#embla = undefined;
    // The new Embla stands still, so the row has to ease in again.
    cancelAnimationFrame(this.#frame);
    this.#frame = 0;
    this.#velocity = 0;
    this.#isBusy = false;
    for (const clone of findAll("[data-clone]", this.#track)) clone.remove();
    this.#root.toggleAttribute("data-running", false);

    const slides = [...this.#track.children] as HTMLElement[];
    const length = slides.reduce(
      (sum, slide) => sum + slide.offsetWidth + parseFloat(getComputedStyle(slide).marginRight),
      0
    );
    const view = this.#root.clientWidth;
    if (length <= 0 || (this.#root.dataset.canRest !== undefined && length <= view)) return;

    const margin = MARGIN * getZoom();
    const widest = Math.max(...slides.map(({ offsetWidth }) => offsetWidth));
    for (let total = length; total < view + widest + margin; total += length)
      this.#track.append(...slides.map(toClone));

    this.#root.toggleAttribute("data-running", true);
    this.#scroll = AutoScroll({ speed: 0, startDelay: 0, defaultInteraction: false });
    this.#embla = EmblaCarousel(
      this.#root,
      { align: () => margin, loop: true, dragFree: true, duration: 40, resize: false, slideChanges: false },
      [this.#scroll]
    );
    this.#placeAtStart();

    this.#embla
      .on("pointerdown", () => {
        this.#hold();
        this.#root.toggleAttribute("data-dragging", true);
      })
      .on("pointerup", () => {
        this.#root.toggleAttribute("data-dragging", false);
        // A plain click moves nothing, so nothing will settle either.
        if (this.#embla?.internalEngine().scrollBody.settled()) this.#release();
      })
      .on("settle", () => this.#release())
      .on("slidefocus", () => {
        this.#isFocused = true;
        this.#hold();
        // Embla does not report when it has settled on a focused slide.
        this.#isBusy = false;
      });
    this.update();
  }

  /** Moves on by one slide, in the direction the row is running. */
  step(direction: 1 | -1) {
    this.#hold();
    if (direction * this.#speed > 0) this.#embla?.goToNext(!motion.matches);
    else this.#embla?.goToPrev(!motion.matches);
  }

  /** Eases to the speed that fits the current state. */
  update() {
    if (!this.#embla || this.#isBusy || this.#frame) return;
    if (this.#velocity === this.#goal) return;
    this.#last = performance.now();
    this.#frame = requestAnimationFrame(this.#ease);
  }

  get #goal() {
    if (isPaused || !this.#isVisible || this.#isHovered || this.#isFocused) return 0;
    return motion.matches ? this.#speed : this.#speed * CALM;
  }

  #ease = (now: number) => {
    const goal = this.#goal;
    this.#velocity += (goal - this.#velocity) * (1 - Math.exp((this.#last - now) / INERTIA));
    this.#last = now;
    if (Math.abs(goal - this.#velocity) < 0.004) this.#velocity = goal;

    this.#scroll?.setSpeed(() => this.#velocity);
    if (this.#velocity === 0) this.#scroll?.stop();
    else this.#scroll?.play(0);

    this.#frame = this.#velocity === goal ? 0 : requestAnimationFrame(this.#ease);
  };

  /** Hands the row over to the visitor. It runs again as soon as it has settled. */
  #hold() {
    cancelAnimationFrame(this.#frame);
    this.#frame = 0;
    this.#velocity = 0;
    this.#isBusy = true;
    this.#scroll?.stop();
  }

  #release() {
    this.#isBusy = false;
    this.update();
  }

  /** Two fingers on a trackpad push the row. */
  #push(event: WheelEvent) {
    if (!this.#embla || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    event.preventDefault();
    this.#isBusy = false;
    this.#velocity = clamp(event.deltaX, -90, 90);
    this.update();
  }

  #placeAtStart() {
    const engine = this.#embla?.internalEngine();
    const [start = 0, phoneStart = 0] = (this.#root.dataset.from ?? "").split(",").map(Number);
    if (!engine) return;
    const from = wide.matches ? start : phoneStart;
    // Embla counts to the left, and wraps around once per round.
    const place = from > engine.limit.max ? from - engine.contentSize : from;
    for (const vector of [engine.location, engine.previousLocation, engine.offsetLocation, engine.target]) {
      vector.set(place);
    }
    engine.slideLooper.loop();
    engine.translate.to(engine.location);
  }
}

/** A copy to look at and to click, but not to reach by keyboard or screen reader. */
function toClone(slide: HTMLElement) {
  const clone = slide.cloneNode(true) as HTMLElement;
  clone.dataset.clone = "";
  clone.ariaHidden = "true";
  for (const target of findAll("a, button", clone)) target.tabIndex = -1;
  return clone;
}

const drawToggles = () => {
  for (const toggle of findAll("[data-belt-toggle]")) {
    toggle.toggleAttribute("data-paused", isPaused);
    toggle.ariaLabel = `${isPaused ? "Play" : "Pause"} ${toggle.dataset.beltToggle}`;
  }
};

const pause = (value: boolean) => {
  isPaused = value;
  drawToggles();
  for (const belt of belts) belt.update();
};

export const startBelt = (root: HTMLElement) => belts.add(new Belt(root));

for (const toggle of findAll("[data-belt-toggle]")) toggle.addEventListener("click", () => pause(!isPaused));
for (const [name, direction] of [
  ["prev", -1],
  ["next", 1]
] as const) {
  for (const button of findAll(`[data-belt-${name}]`)) {
    button.addEventListener("click", () => belts.forEach((belt) => belt.step(direction)));
  }
}
motion.addEventListener("change", () => belts.forEach((belt) => belt.update()));
drawToggles();

let width = innerWidth;
let timer = 0;
addEventListener("resize", () => {
  if (innerWidth === width) return;
  width = innerWidth;
  clearTimeout(timer);
  timer = window.setTimeout(() => belts.forEach((belt) => belt.build()), 200);
});
