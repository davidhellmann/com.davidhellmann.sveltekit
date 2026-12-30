/**
 * Where the photos of a slideshow stand. A place only holds proportions: how large the photo is compared to the largest
 * one that fits, and at which part of the free room it stops. The pixels come from the style sheet.
 */
export type Place = { size: number; x: number; y: number };

const LARGE = 1;
const MEDIUM = 0.78;
const SMALL = 0.58;
/** The size always changes, and after a small photo comes a large one. */
const FOLLOWERS = new Map([
  [LARGE, [MEDIUM, MEDIUM, SMALL]],
  [MEDIUM, [LARGE, LARGE, SMALL]],
  [SMALL, [LARGE]]
]);

const INNER = [0.25, 0.5, 0.75];
const ALL = [0, ...INNER, 1];

/** Random numbers from 0 to 1. The same name always gives the same ones. */
function toRandom(name: string) {
  let seed = 0;
  for (const char of name) seed = (Math.imul(seed, 31) + char.charCodeAt(0)) | 0;
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let value = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 2 ** 32;
  };
}

/** One place per photo. A gallery looks the same on every visit, so going back shows the same picture again. */
export function toPlaces(photos: readonly { width: number; height: number }[], name: string): Place[] {
  const random = toRandom(name);
  const pick = (list: readonly number[]) => list[Math.floor(random() * list.length)] ?? 0.5;
  const places: Place[] = [];

  for (const { width, height } of photos) {
    const last = places.at(-1);
    if (!last) {
      places.push({ size: LARGE, x: 0.5, y: 0.5 });
      continue;
    }
    const size = pick(FOLLOWERS.get(last.size) ?? [LARGE]);
    // Small and upright photos keep away from the edges, or they look lost.
    const isSmall = size === SMALL;
    const side = Math.sign(last.x - 0.5);
    // Two on the same side are enough.
    const isStuck = side !== 0 && side === Math.sign((places.at(-2)?.x ?? 0.5) - 0.5);
    const columns = (isSmall || width < height ? INNER : ALL).filter(
      (stop) => stop !== last.x && !(isStuck && Math.sign(stop - 0.5) === side)
    );
    const rows = (isSmall ? INNER : ALL).filter((stop) => stop !== last.y);
    places.push({ size, x: pick(columns), y: pick(rows) });
  }
  return places;
}
