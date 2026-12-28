import { find, findAll, motion, wrap } from "./env.js";

/** Switch and arrows of a card on the home page or a tile on /projects. The arrows leaf through the view that is open. */
export function initViews(card: HTMLElement) {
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
