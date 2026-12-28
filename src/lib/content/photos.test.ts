import { describe, expect, it } from "vitest";
import { getGalleryTitle, getGear, readExif, toMasonry } from "./photos.js";

const exif = (data: object) => ({ exif: JSON.stringify(data) });
const leica = exif({
  cameraMake: "Leica Camera AG",
  cameraModel: "LEICA M11-P",
  lensMake: "Leica Camera AG",
  lensModel: "Apo-Summicron-M 1:2/75 ASPH .",
  focalLength: "75mm",
  aperture: "f/2",
  shutterSpeed: "1/750s",
  iso: 64
});

describe("getGalleryTitle", () => {
  it("drops the date", () => {
    expect(getGalleryTitle("Vockla (2026-11-14)")).toBe("Vockla");
    expect(getGalleryTitle("Au - Donau (2026-10-24)")).toBe("Au – Donau");
    expect(getGalleryTitle("2025-05-18-Wels-I")).toBe("Wels I");
  });
});

describe("readExif", () => {
  it("reads the values as they are shown", () => {
    expect(readExif(leica)).toEqual({
      camera: "Leica M11-P",
      lens: "Apo-Summicron-M 1:2/75 ASPH.",
      focal: "75 mm",
      aperture: "f/2",
      shutter: "1/750 s",
      iso: "64"
    });
    expect(readExif(exif({ cameraMake: "FUJIFILM", cameraModel: "X100VI", lensModel: "23 mm f/2" }))).toMatchObject({
      camera: "Fujifilm X100VI",
      lens: undefined
    });
  });

  it("knows nothing about scans and broken data", () => {
    expect(readExif(exif({ cameraMake: "Adobe Systems Inc.", cameraModel: "Tiff File" })).camera).toBeUndefined();
    expect(readExif({ exif: "{" })).toEqual({});
    expect(readExif(undefined)).toEqual({});
  });
});

describe("getGear", () => {
  it("names each camera once, the most used first", () => {
    const other = exif({ cameraMake: "Leica Camera AG", cameraModel: "LEICA M11 Monochrom" });
    expect(getGear([other, leica, leica]).cameras).toEqual(["Leica M11-P", "Leica M11 Monochrom"]);
  });
});

describe("toMasonry", () => {
  const images = Array.from({ length: 14 }, (_, i) => ({ width: 1200, height: i % 4 ? 800 : 1800 }));

  it("fills every column completely", () => {
    const { tiles } = toMasonry(images, 3);
    for (const column of [0, 1, 2]) {
      const share = tiles.filter((tile) => tile.column === column).reduce((sum, tile) => sum + tile.share, 0);
      expect(share).toBeCloseTo(1);
    }
    expect(tiles).toHaveLength(14);
  });

  it("starts with the first photos next to each other", () => {
    expect(
      toMasonry(images, 3)
        .tiles.slice(0, 3)
        .map(({ column }) => column)
    ).toEqual([0, 1, 2]);
  });
});
