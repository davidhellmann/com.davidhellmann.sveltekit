import { describe, expect, it } from "vitest";
import { getArchivePlate, isUpright, toFolio } from "./plates.js";
import { splitPhotoTitle } from "./photoTitle.js";
import { getCameraLabel, getExifSettings, parseExif } from "./exif.js";

const landscape = { width: 3000, height: 2000 };
const portrait = { width: 2000, height: 3000 };
const square = { width: 2000, height: 2000 };

describe("archive plate rhythm", () => {
  it("opens with a feature plate and repeats every six collections", () => {
    expect(getArchivePlate(0).role).toBe("feature");
    expect(getArchivePlate(1).role).toBe("half-start");
    expect(getArchivePlate(2).role).toBe("half-end");
    expect(getArchivePlate(6).role).toBe("feature");
    expect(getArchivePlate(11).role).toBe("inset");
  });

  it("keeps the feature plate inside the content columns", () => {
    expect(getArchivePlate(0).sizes).not.toBe("100vw");
    expect(getArchivePlate(0).aspect).toBe("landscape");
  });
});

describe("gallery shapes", () => {
  it("treats portraits and squares as upright and unknown sizes as landscape", () => {
    expect(isUpright(portrait)).toBe(true);
    expect(isUpright(square)).toBe(true);
    expect(isUpright(landscape)).toBe(false);
    expect(isUpright({ width: null, height: 1000 })).toBe(false);
    expect(isUpright(undefined)).toBe(false);
  });

  it("pads folios to two digits", () => {
    expect(toFolio(3)).toBe("03");
    expect(toFolio(24)).toBe("24");
  });
});

describe("photo titles", () => {
  it("splits the parenthetical suffix into a handwritten note", () => {
    expect(splitPhotoTitle("Tokyo (Spring 2024)")).toEqual({ title: "Tokyo", note: "Spring 2024" });
    expect(splitPhotoTitle("Lisbon")).toEqual({ title: "Lisbon" });
    expect(splitPhotoTitle("Porto ()")).toEqual({ title: "Porto" });
    expect(splitPhotoTitle(undefined)).toEqual({ title: "" });
  });
});

describe("EXIF parsing", () => {
  it("parses settings in reading order and survives invalid JSON", () => {
    const exif = parseExif(
      JSON.stringify({ focalLength: "23mm", aperture: "f/2", shutterSpeed: "1/250", iso: 200, cameraModel: "X100V" })
    );

    expect(getExifSettings(exif)).toEqual(["23mm", "f/2", "1/250", "ISO 200"]);
    expect(parseExif("{not json")).toBeUndefined();
    expect(parseExif("")).toBeUndefined();
    expect(parseExif(JSON.stringify({ unrelated: true }))).toBeUndefined();
  });

  it("prefixes the make for fixed-lens cameras only", () => {
    expect(getCameraLabel({ cameraMake: "FUJIFILM", cameraModel: "X100V", lensModel: "X100V" })).toBe("FUJIFILM X100V");
    expect(getCameraLabel({ cameraMake: "SONY", cameraModel: "ILCE-7M3", lensModel: "FE 35mm F1.8" })).toBe("ILCE-7M3");
  });
});
