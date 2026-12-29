import { describe, getOpening, stops } from "#lib/data/sunny.js";
import { clamp, find } from "./env.js";

/** The drawn lens of Sunny16: its ring opens and closes the blades, the display next to it shows the time for it. */
export function initSunny() {
  const range = find<HTMLInputElement>("[data-aperture]");
  const lens = range?.parentElement;
  if (!range || !lens) return;

  const display = find("[data-exposure]");
  const speed = find("[data-speed]");
  const aperture = find("[data-stop]");

  const update = () => {
    const step = Number(range.value);
    const stop = stops[step];
    if (!stop) return;
    range.ariaValueText = describe(step);
    lens.style.setProperty("--step", String(step));
    lens.style.setProperty("--open", String(getOpening(step)));
    display?.style.setProperty("--step", String(step));
    if (speed) speed.textContent = stop.speed;
    if (aperture) aperture.textContent = `f/${stop.aperture}`;
  };

  range.addEventListener("input", update);
  // A mouse turns the ring by moving across, a finger drags it.
  range.addEventListener("pointermove", ({ pointerType, clientX }) => {
    if (pointerType !== "mouse") return;
    const { left, width } = range.getBoundingClientRect();
    const step = String(clamp(Math.floor(((clientX - left) / width) * stops.length), 0, stops.length - 1));
    if (step === range.value) return;
    range.value = step;
    update();
  });
}
