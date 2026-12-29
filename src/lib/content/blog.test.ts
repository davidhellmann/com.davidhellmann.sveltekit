import { describe, expect, it } from "vitest";
import type { ImageAsset } from "#lib/types/content.js";
import { getBlogCategories, getBlogTags, getPostImages, groupByDate } from "./blog.js";

const post = (postDate: string, title: string) => ({
  id: postDate,
  postDate,
  category: [{ title, slug: title.toLowerCase() }],
  topics: []
});

describe("getBlogCategories", () => {
  it("counts posts and remembers the first year", () => {
    const index = [
      post("1/2/2021, 9:00 AM", "Biking"),
      post("1/2/2020, 9:00 AM", "Design"),
      post("1/2/2011, 9:00 AM", "Design")
    ];
    expect(getBlogCategories(index)).toEqual([
      { title: "Design", href: "/blog/c/design", count: 2, since: "2011" },
      { title: "Biking", href: "/blog/c/biking", count: 1, since: "2021" }
    ]);
  });
});

describe("getBlogTags", () => {
  const tag = (title: string) => ({ title, slug: title });
  const tagged = (...topics: string[]) => ({ ...post("1/2/2020, 9:00 AM", "Design"), topics: topics.map(tag) });
  const index = [tagged("fuji", "linz"), ...Array.from({ length: 4 }, () => tagged("fuji")), tagged("hafen")];

  it("shows the frequent tags", () => {
    expect(getBlogTags(index).map(({ href, count }) => [href, count])).toEqual([["/blog/t/fuji", 5]]);
  });

  it("adds the current tag, however rare", () => {
    expect(getBlogTags(index, "hafen").map(({ title }) => title)).toEqual(["fuji", "hafen"]);
  });
});

describe("getPostImages", () => {
  const image = (id: string): ImageAsset => ({
    __typename: "images_Asset",
    id,
    url: `/${id}.jpg`,
    width: undefined,
    height: undefined,
    title: undefined,
    alt: undefined,
    focalPoint: undefined,
    srcset: undefined
  });

  it("takes three different pictures, the cover first", () => {
    const images = getPostImages({
      image: [image("cover")],
      previewBlocks: [
        { __typename: "block_images_Entry", images: [image("cover"), image("a"), image("b")] },
        { __typename: "block_image_Entry", image: [image("c")] }
      ]
    });
    expect(images.map(({ id }) => id)).toEqual(["cover", "a", "b"]);
  });
});

describe("groupByDate", () => {
  it("keeps the order of the entries", () => {
    const groups = groupByDate([{ postDate: "1/2/2021, 9:00 AM" }, { postDate: "1/2/2020, 9:00 AM" }], "year");
    expect(groups.map(({ name, entries }) => [name, entries.length])).toEqual([
      ["2021", 1],
      ["2020", 1]
    ]);
  });
});
