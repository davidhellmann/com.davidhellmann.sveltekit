import { describe, expect, it } from "vitest";
import { getWorkDesign } from "#lib/data/work-design.js";
import type { WorkEntry } from "#lib/types/content.js";
import { contrast, createWorkPalette } from "./palette";
import { createWorkShowcase, distribute, splitProjectText } from "./showcase";

const image = (file: string, width = 1600, height = 3200) => ({
  id: file,
  url: `https://static.example.com/work/${file}`,
  width,
  height
});

const leipzigFiles = getWorkDesign("rb-leipzig")!.blocks.flatMap((block) => {
  if (block.type === "comparison") return block.images.map(({ file }) => file);
  if (block.type === "phones") return block.images;
  return block.image ? [block.image] : [];
});

const leipzig = (files = leipzigFiles) =>
  ({
    title: "RB Leipzig",
    colors: [{ color: "#ff0037" }, { color: "#ffffff" }, { color: "#03122d" }],
    images: files.map((file) => image(file)),
    projectDescription:
      '<p>Eins.</p><p>Zwei. Fußball Fans sind schwierig. Sie mögen was sie kennen und neues ist nicht immer gern gesehen. </p><p>Ein Job für Team Online! <a href="https://example.com">Drei</a>.</p><p>Vier.</p>'
  }) as unknown as WorkEntry;

const build = (entry = leipzig(), slug = "rb-leipzig") => createWorkShowcase(entry, getWorkDesign(slug));

describe("getWorkDesign", () => {
  it("knows the first three projects only", () => {
    expect(getWorkDesign("best-website-gallery")?.edge).toBe("straight");
    expect(getWorkDesign("stempelwiese")?.edge).toBe("teeth");
    expect(getWorkDesign("fanatic")).toBeUndefined();
    expect(getWorkDesign("constructor")).toBeUndefined();
  });
});

describe("createWorkShowcase", () => {
  it("leaves projects without a design on the classic page", () => {
    expect(build(leipzig(), "fanatic")).toBeUndefined();
  });

  it("finds images by file name, whatever their order", () => {
    const rooms = build(leipzig([...leipzigFiles].reverse()))!.showcase.rooms;
    expect(rooms.map((room) => room.type)).toEqual(["passage", "statement", "comparison", "phones"]);
    expect(rooms[0].type === "passage" && rooms[0].image.url).toContain("image-02.jpg");
  });

  it("drops blocks without their images and keeps all text", () => {
    const { rooms } = build(leipzig(leipzigFiles.filter((file) => !file.startsWith("red-bull"))))!.showcase;
    expect(rooms.map((room) => room.type)).toEqual(["passage", "statement", "phones"]);
    const copy = rooms.map((room) => ("copy" in room ? room.copy : "")).join("");
    for (const word of ["Eins", "Zwei", "Drei", "Vier"]) expect(copy).toContain(word);
  });

  it("still shows the text when no image is left", () => {
    const { rooms, images } = build(leipzig([]))!.showcase;
    expect(images).toEqual([]);
    expect(rooms.at(-1)).toMatchObject({ type: "text", copy: expect.stringContaining("Vier") });
  });

  it("spreads the Craft text over the blocks without repeating headlines", () => {
    const { rooms } = build()!.showcase;
    expect(rooms[1]).toMatchObject({ copy: "" });
    expect(rooms[2]).toMatchObject({ copy: expect.stringMatching(/^<p>Eins\.<\/p><p>Zwei\.\s*<\/p>$/) });
    expect(rooms[3]).toMatchObject({ copy: expect.stringMatching(/^<p>\s*<a [^>]+>Drei<\/a>\.<\/p><p>Vier\.<\/p>$/) });
  });

  it("gives neighbouring rooms different colours and ends the footer on the album", () => {
    const { showcase, theme } = build()!;
    const backgrounds = [...showcase.rooms.map((room) => room.surface.background), showcase.album.background];
    backgrounds.slice(1).forEach((background, index) => expect(background).not.toBe(backgrounds[index]));
    expect(theme.footer).toEqual(showcase.album);
    expect(showcase.rooms.map((room) => room.next)).toEqual(backgrounds.slice(1));
  });
});

describe("text helpers", () => {
  it("removes headlines that contain markup characters", () => {
    expect(splitProjectText("<p>Look &amp; Feel. Rest.</p><p>&nbsp;</p>", ["Look & Feel."])).toEqual(["<p> Rest.</p>"]);
    expect(splitProjectText(undefined, [])).toEqual([]);
  });

  it("hands out paragraphs in order", () => {
    expect(distribute(["a", "b", "c"], 2)).toEqual(["ab", "c"]);
    expect(distribute(["a"], 2)).toEqual(["a", ""]);
    expect(distribute(["a"], 0)).toEqual([]);
  });
});

describe("createWorkPalette", () => {
  it.each([
    [["#ff0037", "#ffffff", "#03122d"], "#03122d", "#ff0037"],
    [["#e6e6e6", "#ff2235", "#fafbfb", "#1a2633", "#17212c"], "#fafbfb", "#1a2633"],
    [["#d04d6d", "#faf9f2", "#fbb5b9", "#a8d7d2", "#367c8d", "#3d2f29"], "#fbb5b9", "#faf9f2"],
    [[], "#808080", "#7f7f7f"]
  ])("keeps navigation and copy readable for %j", (colors, primary, accent) => {
    const palette = createWorkPalette(colors, primary, accent);
    expect(contrast(palette.nav.background, palette.nav.ink)).toBeGreaterThanOrEqual(4.5);
    for (const background of palette.surfaces([true, true, true])) {
      expect(contrast(background, palette.ink(background))).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("ignores broken colour values from the CMS", () => {
    expect(() => createWorkPalette([undefined, "", "red"], "#03122d", "#ff0037")).not.toThrow();
  });
});
