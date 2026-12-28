import { clamp, find, findAll, motion, wrap } from "./env.js";

/* From here on a card counts as covered: its tab takes over and its content rests. */
const COVERED = 0.78;

/** The project cards of the home page: how far they cover each other, their tabs, switches and arrows. */
export function initDeck() {
  const deck = find("[data-deck]");
  if (!deck) return;

  const cards = findAll("[data-card]", deck);
  for (const card of cards) initViews(card);
  initStack(deck, cards);
}

function initStack(deck: HTMLElement, cards: readonly HTMLElement[]) {
  const wide = matchMedia("(width > 1000px)");
  const parts = cards.map((card) => ({
    card,
    tab: find("[data-tab]", card),
    stage: find("[data-stage]", card),
    title: find("h2", card)
  }));
  const readSize = (name: string) => parseFloat(getComputedStyle(deck).getPropertyValue(name));
  let frame = 0;
  /** The card someone chose by its tab. It gets the focus as soon as it lies open. */
  let wanted: HTMLElement | null = null;

  const setCovered = ({ card, tab, stage, title }: (typeof parts)[number], value: number) => {
    const isCovered = value >= COVERED;
    card.style.setProperty("--covered", value.toFixed(3));
    card.toggleAttribute("data-covered", isCovered);
    if (tab) tab.inert = !isCovered;
    if (stage) stage.inert = isCovered;
    if (wanted === card && !isCovered) {
      wanted = null;
      title?.focus({ preventScroll: true });
    }
  };

  /** Measures all cards first and writes afterwards, so the browser lays out the page only once. */
  const update = () => {
    frame = 0;
    const height = cards[0]?.offsetHeight ?? 0;
    const tab = readSize("--tab-height");
    const tops = cards.map((card) => card.getBoundingClientRect().top);

    for (const [i, part] of parts.entries()) {
      const [top = 0, next] = [tops[i], tops[i + 1]];
      const share = !wide.matches || next === undefined ? 0 : clamp((top + height - next) / (height - tab), 0, 1);
      setCovered(part, motion.matches ? share : Number(share > 0.8));
    }
  };
  const schedule = () => {
    frame ||= requestAnimationFrame(update);
  };

  /** Scrolls to the place where this card lies open. */
  const open = (card: HTMLElement, index: number) => {
    const sticky = parseFloat(getComputedStyle(cards[0] ?? card).top) || 0;
    const start = deck.getBoundingClientRect().top + scrollY;
    wanted = card;
    scrollTo({
      top: start + index * (card.offsetHeight + readSize("--gap") - readSize("--tab-height")) - sticky,
      behavior: motion.matches ? "smooth" : "instant"
    });
  };

  for (const [i, { card, tab }] of parts.entries()) tab?.addEventListener("click", () => open(card, i));

  new IntersectionObserver(([entry]) => {
    if (entry?.isIntersecting) addEventListener("scroll", schedule, { passive: true });
    else removeEventListener("scroll", schedule);
    schedule();
  }).observe(deck);
  addEventListener("resize", schedule);
  addEventListener("wheel", () => (wanted = null), { passive: true });
}

/** Switch and arrows of one card. The arrows leaf through the view that is open. */
function initViews(card: HTMLElement) {
  const buttons = findAll("[data-switch] button", card);
  const arrows = findAll("[data-step]", card);
  const output = find("[data-name]", card);
  const views = findAll("[data-view]", card).map((element) => ({
    element,
    row: find("[data-row]", element),
    frames: Number(element.dataset.frames ?? 1),
    names: element.dataset.names?.split("|") ?? [],
    frame: 0
  }));
  let active = 0;

  for (const [i, button] of buttons.entries()) {
    button.addEventListener("click", () => {
      active = i;
      for (const [k, { element }] of views.entries()) element.inert = k !== i;
      for (const [k, other] of buttons.entries()) other.ariaPressed = String(k === i);
    });
  }

  for (const arrow of arrows) {
    // The next pictures are on their way before the first click.
    for (const type of ["pointerenter", "focus"]) {
      arrow.addEventListener(type, () => {
        const row = views[active]?.row;
        if (row) loadPhones(row);
      });
    }
    arrow.addEventListener("click", () => {
      const view = views[active];
      if (!view) return;
      const direction = Number(arrow.dataset.step);
      const { element, row, frames, names } = view;
      if (row) {
        view.frame = moveRow(row, direction);
      } else {
        view.frame = wrap(view.frame + direction, frames);
        void showFrame(element, view.frame, frames);
      }
      if (output) output.textContent = names[view.frame] ?? "";
    });
  }
}

const readStep = (row: HTMLElement) => Number(row.style.getPropertyValue("--step"));

/** The phones around the open ones. Those of the last step wait at the other end of the row. */
function loadPhones(row: HTMLElement) {
  const count = Number(row.dataset.row);
  const step = readStep(row);
  const images = findAll<HTMLImageElement>("img", row);
  for (const [i, image] of images.entries()) {
    if (wrap(i - step + 1, count) < 6) image.loading = "eager";
  }
}

/** Moves on by one phone and returns the one that stands first now. */
function moveRow(row: HTMLElement, direction: number) {
  const count = Number(row.dataset.row);
  let step = readStep(row);

  // Both ends show the same phones. Changing from one to the other cannot be seen.
  const isAtEnd = direction > 0 ? step === count : step === 0;
  if (isAtEnd) {
    step = direction > 0 ? 0 : count;
    row.toggleAttribute("data-jump", true);
    row.style.setProperty("--step", String(step));
    void row.offsetWidth;
    row.toggleAttribute("data-jump", false);
  }

  step += direction;
  row.style.setProperty("--step", String(step));
  loadPhones(row);
  if (!motion.matches) row.animate([{ opacity: 0.25 }, { opacity: 1 }], { duration: 400 });
  return wrap(step, count);
}

/** Loads the picture first and then fades it in. The neighbours follow, so the next step is instant. */
async function showFrame(view: HTMLElement, frame: number, count: number) {
  view.dataset.frame = String(frame);
  const images = findAll<HTMLImageElement>("img[data-frame]", view);
  const at = (index: number) => images.filter((image) => Number(image.dataset.frame) === wrap(index, count));
  const next = at(frame).filter((image) => image.hidden);
  if (!next.length) return;

  for (const image of next) image.loading = "eager";
  await Promise.allSettled(next.map((image) => image.decode()));
  if (view.dataset.frame !== String(frame)) return;

  for (const image of images) image.hidden = Number(image.dataset.frame) !== frame;
  for (const image of next) {
    image.animate([{ opacity: 0.25 }, { opacity: 1 }], { duration: 240 });
  }
  for (const image of [...at(frame + 1), ...at(frame - 1)]) image.loading = "eager";
}
