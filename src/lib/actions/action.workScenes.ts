import type { ScrollTrigger as ScrollTriggerPlugin } from "gsap/ScrollTrigger";

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = (value: number) => value * value * (3 - 2 * value);
const shift = (y: number) => `translate3d(0, ${y.toFixed(2)}px, 0)`;

/** `measure` runs on every layout change and returns the function that draws one scroll position. */
type Scene = { trigger: HTMLElement; start: string; end: string; measure: () => (progress: number) => void };

const part = (scene: HTMLElement, name: string) => scene.querySelector<HTMLElement>(`[data-part="${name}"]`);

function passage(scene: HTMLElement): Scene | undefined {
  const stage = part(scene, "stage");
  const zoom = part(scene, "zoom");
  const focus = part(scene, "focus");
  const view = part(scene, "view");
  const sheet = part(scene, "sheet");
  const floor = part(scene, "floor");
  const ghost = part(scene, "ghost");
  const ghostImage = ghost?.querySelector("img");
  const field = part(scene, "field");
  if (!stage || !zoom || !focus || !view || !sheet || !floor || !ghost || !ghostImage) return undefined;

  const measure = () => {
    const travel = scene.offsetHeight - stage.offsetHeight;
    const zoomEnd = zoom.offsetHeight / travel;
    const distance = Math.max(0, sheet.offsetHeight - view.offsetHeight);
    const viewTop = focus.offsetTop + focus.offsetHeight - view.offsetHeight;
    const cut = Number.parseFloat(getComputedStyle(floor, "::before").height) || 0;
    // The next colour rises with the page and reaches the top of the screen when the excerpt ends.
    const rise = Math.max(distance, stage.offsetHeight - viewTop + cut);

    return (progress: number) => {
      const grow = zoomEnd > 0 ? ease(clamp((progress / zoomEnd - 0.1) / 0.9)) : 1;
      const through = clamp((progress - zoomEnd) / (1 - zoomEnd));
      const position = distance * through;

      focus.style.setProperty("--grow", grow.toFixed(4));
      if (field) field.style.opacity = String(1 - ease(clamp(grow * 1.5)));
      sheet.style.transform = shift(-position);
      ghostImage.style.transform = shift(viewTop - position);
      ghost.style.opacity = String(0.07 * ease(clamp((grow - 0.7) / 0.3)));
      floor.style.transform = shift(viewTop + cut / 2 + rise * (1 - through));
    };
  };

  return { trigger: scene, start: "top top", end: "bottom bottom", measure };
}

function phones(scene: HTMLElement): Scene | undefined {
  const all = scene.querySelectorAll<HTMLElement>('[data-part="phone"]');
  const bar = part(scene, "bar");
  if (all.length === 0 || !bar) return undefined;

  const measure = () => {
    const step = all.length > 1 ? all[1].offsetLeft - all[0].offsetLeft : all[0].offsetWidth;
    const last = all.length - 1;
    // The wide window opens on a row of whole pages, the phone goes on from there to the last page.
    const gap = step - all[0].offsetWidth;
    const first = (Math.min(Math.max(1, Math.round((bar.offsetWidth + gap) / step)), all.length) - 1) / 2;
    const rest = Math.ceil(first);
    const narrowEnd = 0.5 / (0.5 + 0.42 * last);

    return (progress: number) => {
      const lane = clamp((progress - narrowEnd) / (0.96 - narrowEnd)) * (last - rest);
      const narrow = ease(clamp(progress / narrowEnd));
      const start = first + (rest - first) * narrow;
      scene.style.setProperty("--narrow", narrow.toFixed(4));
      // Every page rests in the phone for a moment without snapping.
      scene.style.setProperty("--lane", (start + Math.floor(lane) + ease(lane % 1)).toFixed(4));
    };
  };

  return { trigger: scene, start: "top top", end: "bottom bottom", measure };
}

function pan(box: HTMLElement): Scene | undefined {
  const image = box.querySelector("img");
  if (!image) return undefined;

  const measure = () => {
    const distance = Math.min(Math.max(0, image.offsetHeight - box.offsetHeight), box.offsetHeight * 0.8);
    return (progress: number) => {
      image.style.transform = shift(-distance * progress);
    };
  };

  return { trigger: box, start: "top 70%", end: "bottom 20%", measure };
}

const builders: Record<string, (element: HTMLElement) => Scene | undefined> = { passage, phones, pan };

/** Same condition as the media queries of the scenes. */
const MOTION = "(prefers-reduced-motion: no-preference) and (min-height: 32.5rem)";

export function useWorkScenes(node: HTMLElement) {
  const motion = window.matchMedia(MOTION);
  const elements = [...node.querySelectorAll<HTMLElement>("[data-scene]")];
  let plugin: typeof ScrollTriggerPlugin | undefined;
  let triggers: ScrollTriggerPlugin[] = [];
  let resizeObserver: ResizeObserver | undefined;
  let destroyed = false;

  const stop = () => {
    resizeObserver?.disconnect();
    resizeObserver = undefined;
    triggers.forEach((trigger) => trigger.kill());
    triggers = [];
    for (const element of elements) {
      element.style.removeProperty("--narrow");
      element.style.removeProperty("--lane");
      for (const child of element.querySelectorAll<HTMLElement>("[data-part], img")) {
        child.style.removeProperty("transform");
        child.style.removeProperty("opacity");
        child.style.removeProperty("--grow");
      }
    }
  };

  const start = (ScrollTrigger: typeof ScrollTriggerPlugin) => {
    for (const element of elements) {
      const scene = builders[element.dataset.scene ?? ""]?.(element);
      if (!scene) continue;
      let draw = scene.measure();
      triggers.push(
        ScrollTrigger.create({
          trigger: scene.trigger,
          start: scene.start,
          end: scene.end,
          onUpdate: (self) => draw(self.progress),
          onRefresh: (self) => {
            draw = scene.measure();
            draw(self.progress);
          }
        })
      );
    }
    // Late fonts or images may still change the length of the page.
    resizeObserver = new ResizeObserver(() => ScrollTrigger.refresh(true));
    resizeObserver.observe(node);
  };

  const update = async () => {
    stop();
    if (!motion.matches) return;
    try {
      if (!plugin) {
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
        gsap.registerPlugin(ScrollTrigger);
        plugin = ScrollTrigger;
      }
    } catch {
      // Without the library the page falls back to its still version.
      node.dataset.still = "";
      return;
    }
    if (destroyed || !motion.matches || triggers.length > 0) return;
    start(plugin);
  };

  motion.addEventListener("change", update);
  void update();

  return {
    destroy() {
      destroyed = true;
      motion.removeEventListener("change", update);
      stop();
    }
  };
}
