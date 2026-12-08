import { describe, expect, it } from "vitest";
import { numberWorkMediaGroups, resolveWorkMediaGroups } from "./work-media";

const image = (id: string) => ({
  id,
  url: `/${id}.jpg`,
  width: 100,
  height: 100,
  title: id,
  alt: id,
  filename: `${id}.jpg`,
  focalPoint: [0.5, 0.5],
  svgCode: "",
  base64BlurHash: "",
  srcset: ""
});

describe("work media groups", () => {
  it("uses contentBuilderWork before top-level images", () => {
    const groups = resolveWorkMediaGroups({
      images: [image("fallback")],
      contentBuilderWork: [
        {
          __typename: "block_images_Entry",
          id: "block-1",
          imageRatio: "aspect-square",
          showCaption: false,
          imagesViewMode: "gallery",
          images: [image("builder")]
        }
      ]
    } as never);

    expect(groups).toEqual([
      {
        images: [image("builder")],
        ratio: "aspect-square",
        showCaption: false
      }
    ]);
  });

  it("falls back to top-level images", () => {
    const groups = resolveWorkMediaGroups({
      images: [image("fallback")],
      contentBuilderWork: []
    } as never);

    expect(groups).toEqual([
      {
        images: [image("fallback")]
      }
    ]);
  });

  it("ignores empty builder blocks", () => {
    const groups = resolveWorkMediaGroups({
      images: [],
      contentBuilderWork: [{}]
    } as never);

    expect(groups).toEqual([]);
  });

  it("numbers plates continuously across groups", () => {
    const numbered = numberWorkMediaGroups([
      { images: [image("a"), image("b")] },
      { images: [image("c")] },
      { images: [image("d"), image("e"), image("f")] }
    ] as never);

    expect(numbered.map((group) => group.firstPlate)).toEqual([1, 3, 4]);
  });
});
