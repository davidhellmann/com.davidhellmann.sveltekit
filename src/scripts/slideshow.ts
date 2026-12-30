import { toPlaces, type Place } from "#lib/utils/slide-places.js";
import { find, findAll, wrap } from "./env.js";

type Slide = { image: HTMLImageElement; width: number; height: number; values: string[]; place: Place };

/** Seconds per photo. A click on the clock leads to the next one. */
const TIMES = [10, 15, 5];
/** How long the controls stay after the mouse has stopped, after a tap, and at the start. */
const AWAKE = 2000;
const AWAKE_TAP = 4000;
const AWAKE_START = 3000;
/** A photo that leaves has faded by then (Slideshow.module.css). */
const LEAVE = 600;
const SWIPE = 40;

/** Every photo of the gallery already stands on the page, with all its sizes. */
const getSlides = (): Slide[] => {
  const photos = findAll("[data-slide]").flatMap((element) => {
    const image = find<HTMLImageElement>("img", element);
    if (!image) return [];
    // The attributes hold the real size, the properties the one on the page.
    const [width, height] = ["width", "height"].map((name) => Number(image.getAttribute(name)) || 1);
    return [{ image, width: width ?? 1, height: height ?? 1, values: (element.dataset.slide ?? "").split("\n") }];
  });
  const places = toPlaces(photos, location.pathname);
  return photos.map((photo, i) => ({ ...photo, place: places[i] ?? { size: 1, x: 0.5, y: 0.5 } }));
};

function setup(dialog: HTMLDialogElement) {
  const part = (selector: string) => find(selector, dialog) as HTMLElement;
  const stage = part("[data-stage]");
  const area = part("[data-area]");
  const bar = part("[data-bar]");
  const timeButton = part('[data-do="time"]');
  const template = find<HTMLTemplateElement>("[data-slide-template]", dialog);
  const slides = getSlides();

  let index = 0;
  /** Counts every change, so a photo that comes too late notices that it is no longer wanted. */
  let turn = 0;
  let seconds = TIMES[0] ?? 10;
  let isPaused = false;
  let isLoading = false;
  let opener: HTMLElement | null = null;
  let lock: WakeLockSentinel | undefined;

  // ---------- The clock ----------
  // The button fills, then the next photo follows. One clock for both, so they can never disagree.
  const clock = part("[data-level]").animate({ scale: ["0 1", "1 1"] }, { duration: seconds * 1000, fill: "both" });
  clock.pause();
  clock.onfinish = () => show(index + 1);
  const tick = () => {
    if (dialog.open && !isPaused && !isLoading && !document.hidden) clock.play();
    else clock.pause();
  };

  const setSeconds = (value: number) => {
    seconds = value;
    clock.effect?.updateTiming({ duration: value * 1000 });
    clock.currentTime = 0;
    timeButton.ariaLabel = `${value} seconds per photo`;
    part("[data-seconds]").textContent = `${value}s`;
  };

  const setPaused = (value: boolean) => {
    isPaused = value;
    stage.toggleAttribute("data-paused", value);
    part('[data-do="hold"]').ariaLabel = value ? "Play" : "Pause";
    tick();
  };

  // ---------- The photos ----------
  /** Puts a photo in its place, still invisible. */
  function place({ image: { srcset, src, alt }, width, height, values, place }: Slide) {
    const figure = template?.content.firstElementChild?.cloneNode(true) as HTMLElement;
    const { style } = figure;
    style.setProperty("--ratio", String(width / height));
    style.setProperty("--size", String(place.size));
    style.setProperty("--x", String(place.x));
    style.setProperty("--y", String(place.y));
    for (const [i, element] of findAll("[data-value]", figure).entries()) element.textContent = values[i] ?? "";
    area.append(figure);
    const image = find<HTMLImageElement>("img", figure) as HTMLImageElement;
    Object.assign(image, { alt, sizes: `${figure.offsetWidth}px`, srcset, src });
    // A photo that does not load leaves its place empty, the next one follows.
    return { figure, loaded: image.decode().catch(() => {}) };
  }

  async function show(next: number, isQuick = false) {
    const now = ++turn;
    index = wrap(next, slides.length);
    const slide = slides[index];
    if (!slide) return;
    isLoading = true;
    tick();
    const { figure, loaded } = place(slide);
    await loaded;
    if (now !== turn) return figure.remove();

    stage.toggleAttribute("data-quick", isQuick);
    for (const old of findAll("[data-shown]", area)) {
      old.removeAttribute("data-shown");
      setTimeout(() => old.remove(), LEAVE);
    }
    // Reading the size makes the browser notice that it was invisible, so it fades in.
    void figure.offsetWidth;
    figure.dataset.shown = "";
    isLoading = false;
    clock.currentTime = 0;
    tick();

    // The next one is fetched in the size it will have.
    const following = slides[wrap(index + 1, slides.length)];
    if (!following) return;
    const ahead = place(following);
    ahead.loaded.then(() => ahead.figure.remove());
  }

  // ---------- The controls ----------
  let sleep: ReturnType<typeof setTimeout> | undefined;
  const rest = () => {
    clearTimeout(sleep);
    delete stage.dataset.awake;
  };
  const wake = (time = AWAKE) => {
    stage.dataset.awake = "";
    clearTimeout(sleep);
    // They stay for as long as the mouse is on them.
    sleep = setTimeout(() => (time === AWAKE && bar.matches(":hover") ? wake() : rest()), time);
  };

  const actions: Record<string, () => void> = {
    previous: () => show(index - 1, true),
    next: () => show(index + 1, true),
    hold: () => setPaused(!isPaused),
    time: () => {
      setSeconds(TIMES[(TIMES.indexOf(seconds) + 1) % TIMES.length] ?? seconds);
      tick();
    },
    close: () => dialog.close()
  };

  bar.addEventListener("click", (event) => {
    const button = (event.target as Element).closest<HTMLElement>("[data-do]");
    if (!button) return;
    actions[button.dataset.do ?? ""]?.();
    // A click gives the keys back to the slideshow. `detail` is 0 when it came from the keyboard.
    if (event.detail && dialog.open) stage.focus();
  });

  dialog.addEventListener("keydown", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const isOnButton = Boolean((event.target as Element).closest("button"));
    if (event.key === "ArrowRight") actions.next?.();
    else if (event.key === "ArrowLeft") actions.previous?.();
    else if (event.key === " " && !isOnButton) actions.hold?.();
    else return;
    event.preventDefault();
  });

  // Browsers also report a mouse that stands still while something below it changes.
  let mouse: { x: number; y: number } | undefined;
  stage.addEventListener("pointermove", ({ pointerType, screenX: x, screenY: y }) => {
    if (pointerType !== "mouse") return;
    if (mouse && Math.hypot(x - mouse.x, y - mouse.y) > 3) wake();
    mouse = { x, y };
  });

  // Fingers swipe to the next photo, a tap brings the controls and sends them away.
  let down: number | undefined;
  stage.addEventListener("pointerdown", ({ pointerType, target, clientX }) => {
    down = pointerType === "mouse" || bar.contains(target as Node) ? undefined : clientX;
  });
  stage.addEventListener("pointercancel", () => (down = undefined));
  stage.addEventListener("pointerup", ({ clientX }) => {
    if (down === undefined) return;
    const distance = clientX - down;
    down = undefined;
    if (Math.abs(distance) > SWIPE) show(index - Math.sign(distance), true);
    else if ("awake" in stage.dataset) rest();
    else wake(AWAKE_TAP);
  });

  // ---------- Open and close ----------
  /** Keeps the screen on. The browser lets go of it whenever the page is hidden. */
  const holdScreen = async () => {
    try {
      const sentinel = await navigator.wakeLock?.request("screen");
      if (dialog.open) lock = sentinel;
      else await sentinel?.release();
    } catch {
      // A battery that runs low is more important.
    }
  };

  const fillScreen = async () => {
    try {
      // iPhones have no full screen for this, there it fills the window.
      await stage.requestFullscreen?.({ navigationUI: "hide" });
      if (!dialog.open) await document.exitFullscreen();
    } catch {
      // The browser does not allow it, then it fills the window as well.
    }
  };

  const fit = () => Object.assign(dialog.style, { top: `${scrollY}px`, height: `${innerHeight}px` });

  dialog.addEventListener("close", async () => {
    turn++;
    clock.pause();
    rest();
    for (const type of ["scroll", "resize"]) removeEventListener(type, fit);
    lock?.release().catch(() => {});
    lock = undefined;
    // The focus only finds its way back once the browser has left full screen.
    if (document.fullscreenElement) await document.exitFullscreen().catch(() => {});
    opener?.focus({ preventScroll: true });
  });

  // In full screen the browser keeps Escape for itself and only reports that it has ended.
  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement && dialog.open) dialog.close();
  });

  document.addEventListener("visibilitychange", () => {
    if (!dialog.open) return;
    tick();
    if (!document.hidden) holdScreen();
  });

  setSeconds(seconds);

  return (from: HTMLElement | null) => {
    if (dialog.open || slides.length === 0) return;
    opener = from;
    mouse = undefined;
    area.replaceChildren();
    // First the place, then the dialog: it takes the focus, and the page would scroll to where it was.
    fit();
    dialog.showModal();
    for (const type of ["scroll", "resize"]) addEventListener(type, fit);
    stage.focus({ preventScroll: true });
    setPaused(false);
    // Whoever starts it sees once what there is to press.
    wake(AWAKE_START);
    fillScreen();
    holdScreen();
    show(0);
  };
}

let open: ReturnType<typeof setup> | undefined;

/** Shows all photos of the page one after the other. The focus returns to `opener`. */
export function openSlideshow(opener: HTMLElement | null) {
  const dialog = find<HTMLDialogElement>("[data-slideshow]");
  if (!dialog) return;
  open ??= setup(dialog);
  open(opener);
}
