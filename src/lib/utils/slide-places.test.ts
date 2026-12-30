import { describe, expect, it } from "vitest";
import { toPlaces } from "./slide-places.js";

const photos = Array.from({ length: 200 }, (_, i) => (i % 3 ? { width: 3, height: 2 } : { width: 2, height: 3 }));
const places = toPlaces(photos, "vockla");
const pairs = places.slice(1).map((place, i) => [places[i], place] as const);

describe("toPlaces", () => {
  it("starts large and in the middle", () => {
    expect(places[0]).toEqual({ size: 1, x: 0.5, y: 0.5 });
    expect(toPlaces([], "vockla")).toEqual([]);
  });

  it("gives a gallery the same places on every visit, and another gallery others", () => {
    expect(toPlaces(photos, "vockla")).toEqual(places);
    expect(toPlaces(photos, "gmunden")).not.toEqual(places);
  });

  it("never repeats a size or a stop", () => {
    for (const [last, place] of pairs) {
      expect(place.size).not.toBe(last?.size);
      expect(place.x).not.toBe(last?.x);
      expect(place.y).not.toBe(last?.y);
      if (last?.size === 0.58) expect(place.size).toBe(1);
    }
  });

  it("changes the side after two photos", () => {
    const sides = places.map(({ x }) => Math.sign(x - 0.5));
    for (const [i, side] of sides.entries()) {
      if (side !== 0) expect([sides[i + 1], sides[i + 2]]).not.toEqual([side, side]);
    }
  });

  it("keeps small and upright photos away from the edges", () => {
    for (const [i, { size, x }] of places.entries()) {
      if (i % 3 === 0 || size === 0.58) expect([0.25, 0.5, 0.75]).toContain(x);
    }
  });
});
