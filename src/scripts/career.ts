import { find, findAll } from "./env.js";

/** Pointing at a company in the bar, its name or the list shows it in colour everywhere and says how long it was. */
export function initCareer() {
  const root = find("[data-career]");
  const detail = root && find("[data-career-detail]", root);
  if (!root || !detail) return;

  const items = findAll("[data-job]", root);

  const show = (target: EventTarget | null) => {
    const id = target instanceof Element ? target.closest<HTMLElement>("[data-job]")?.dataset.job : undefined;
    if (id === root.dataset.active) return;

    for (const item of items) item.toggleAttribute("data-on", item.dataset.job === id);
    if (id === undefined) {
      delete root.dataset.active;
      return;
    }
    root.dataset.active = id;
    detail.textContent = find(`button[data-job="${id}"]`, root)?.dataset.detail ?? "";
  };

  root.addEventListener("pointerover", ({ target }) => show(target));
  // A finger leaves right after the tap, what it chose stays.
  root.addEventListener("pointerleave", ({ pointerType }) => pointerType === "mouse" && show(null));
  root.addEventListener("focusin", ({ target }) => show(target));
  root.addEventListener("focusout", ({ relatedTarget }) => show(relatedTarget));
}
