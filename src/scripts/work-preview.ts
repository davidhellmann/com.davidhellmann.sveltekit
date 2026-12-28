import { clamp, find, findAll, motion } from "./env.js";

/*
 * Pointing at a project: the others fade, its picture detaches, grows and follows the mouse. Afterwards it returns to
 * its place. With the keyboard or reduced motion it stands next to its place instead. Nothing on the page moves.
 */
const WIDTH = 620;
const HEIGHT = 388;
const GAP = 28;
const EDGE = 24;
/* How lazily the picture grows and follows, in ms. */
const GROW = 130;
const FOLLOW = 110;

interface Flight {
  link: HTMLAnchorElement;
  place: HTMLElement;
  view: HTMLElement;
  image: HTMLImageElement;
  /** Position and scale of the crop at rest. */
  rest: { x: number; y: number; scale: number };
  progress: number;
  x: number;
  y: number;
}

export function initWorkPreview() {
  const list = find("[data-work-list]");
  if (!list) return;

  const wide = matchMedia("(width > 790px)");
  const flights = new Map<HTMLAnchorElement, Flight>();
  const mouse = { x: 0, y: 0 };
  let current: HTMLAnchorElement | null = null;
  let byKeyboard = false;
  let timer = 0;
  let frame = 0;
  let last = 0;

  /** Right of the pointer and on its height, but always completely inside the window. */
  const getGoal = (place: DOMRect) => {
    const width = Math.min(WIDTH, innerWidth - 2 * EDGE, ((innerHeight - 2 * EDGE) * WIDTH) / HEIGHT);
    const height = (width * HEIGHT) / WIDTH;
    const isStill = byKeyboard || !motion.matches;
    const x = isStill ? place.left : mouse.x + GAP;
    const y = isStill ? place.top + place.height / 2 : mouse.y;
    return {
      width,
      height,
      x: clamp(x, EDGE, Math.max(EDGE, innerWidth - EDGE - width)),
      y: clamp(y - height / 2, EDGE, Math.max(EDGE, innerHeight - EDGE - height))
    };
  };

  const draw = ({ view, image, rest, progress, x, y }: Flight, place: DOMRect, goal: ReturnType<typeof getGoal>) => {
    const mix = (from: number, to: number) => from + (to - from) * progress;
    view.style.width = `${mix(place.width, goal.width)}px`;
    view.style.height = `${mix(place.height, goal.height)}px`;
    view.style.transform = `translate(${mix(0, x - place.left)}px, ${mix(0, y - place.top)}px)`;
    image.style.transform = `translate(${rest.x * (1 - progress)}px, ${rest.y * (1 - progress)}px) scale(${mix(rest.scale, goal.width / WIDTH)})`;
  };

  const step = (now: number) => {
    const elapsed = Math.min(50, now - last);
    const approach = (inertia: number) => (motion.matches ? 1 - Math.exp(-elapsed / inertia) : 1);
    last = now;

    for (const [link, flight] of flights) {
      const place = flight.place.getBoundingClientRect();
      const goal = getGoal(place);
      const isActive = link === current;

      if (isActive) {
        flight.x += (goal.x - flight.x) * approach(FOLLOW);
        flight.y += (goal.y - flight.y) * approach(FOLLOW);
      }
      flight.progress += (Number(isActive) - flight.progress) * approach(GROW);

      if (!isActive && flight.progress < 0.002) {
        flight.view.removeAttribute("style");
        flight.image.style.transform = "";
        delete link.dataset.preview;
        flights.delete(link);
      } else {
        draw(flight, place, goal);
      }
    }

    frame = flights.size ? requestAnimationFrame(step) : 0;
  };

  const show = (link: HTMLAnchorElement | null) => {
    clearTimeout(timer);
    if (link === current) return;
    if (current?.dataset.preview) current.dataset.preview = "off";
    current = link;
    list.toggleAttribute("data-active", Boolean(link));

    const place = link && find("[data-work-pic]", link);
    const image = place && find<HTMLImageElement>("img", place);
    if (link && place && image) {
      link.dataset.preview = "on";
      image.sizes = `${WIDTH}px`;

      if (!flights.has(link)) {
        const read = (name: string) => Number(place.style.getPropertyValue(name));
        const { x, y } = getGoal(place.getBoundingClientRect());
        const rest = { x: read("--x"), y: read("--y"), scale: read("--s") };
        flights.set(link, {
          link,
          place,
          view: place.firstElementChild as HTMLElement,
          image,
          rest,
          progress: 0,
          x,
          y
        });
      }
    }

    if (!frame && flights.size) {
      last = performance.now();
      frame = requestAnimationFrame(step);
    }
  };

  /** A short pause, so nothing flickers while the mouse only passes by. */
  const showSoon = (link: HTMLAnchorElement | null, delay: number) => {
    clearTimeout(timer);
    timer = window.setTimeout(show, delay, link);
  };

  addEventListener(
    "pointermove",
    ({ clientX, clientY }) => {
      mouse.x = clientX;
      mouse.y = clientY;
    },
    { passive: true }
  );

  for (const link of findAll<HTMLAnchorElement>("[data-work]", list)) {
    link.addEventListener("pointerenter", ({ pointerType, clientX, clientY }) => {
      if (pointerType !== "mouse" || !wide.matches) return;
      Object.assign(mouse, { x: clientX, y: clientY });
      byKeyboard = false;
      showSoon(link, current ? 40 : 90);
    });
    link.addEventListener("pointerleave", () => byKeyboard || showSoon(null, 60));
    link.addEventListener("focus", () => {
      if (!wide.matches || !link.matches(":focus-visible")) return;
      byKeyboard = true;
      show(link);
    });
    link.addEventListener("blur", () => byKeyboard && show(null));
    // The picture becomes the large window of the next page.
    link.addEventListener("click", () => {
      const view = find("[data-work-pic]", link)?.firstElementChild as HTMLElement | undefined;
      if (view) view.style.viewTransitionName = "hero";
    });
  }

  wide.addEventListener("change", () => show(null));
  addEventListener("pageshow", ({ persisted }) => {
    if (!persisted) return;
    for (const view of findAll("[data-work-pic] > *", list)) view.style.viewTransitionName = "";
    show(null);
  });
}
