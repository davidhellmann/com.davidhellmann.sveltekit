import { describe, expect, it } from "vitest";
import { renderAbout } from "./about.js";
import { renderBlog } from "./blog.js";
import { renderWork } from "./work.js";

const link = [{ url: "https://example.com", text: "Example" }];

describe("markdown pages", () => {
  it("writes a post with its day in Linz, sources and clean links", () => {
    const text = renderBlog({
      slug: "post",
      title: "Post",
      postDate: "11/30/2024, 11:00 PM",
      contentBuilder: [
        { __typename: "block_text_Entry", richText: '<p>See <a href="{entry:12:url||}">this</a></p>' },
        { __typename: "block_quote_Entry", quote: "Less\nis more", source: "Rams", hyperLink: link },
        { __typename: "block_cta_Entry", headline: "More", hyperLinks: link }
      ]
    } as unknown as Parameters<typeof renderBlog>[0]);

    expect(text).toContain('date: "2024-12-01"');
    expect(text).toContain("<p>See this</p>");
    expect(text).toContain("> Less\n> is more\n>\n> — [Rams](https://example.com)");
    expect(text).toContain("### More\n\n[Example](https://example.com)");
  });

  it("links the website of a project", () => {
    const text = renderWork({ slug: "site", title: "Site", projectLink: link } as unknown as Parameters<
      typeof renderWork
    >[0]);
    expect(text).toContain("**Project:** [Example](https://example.com)");
  });

  it("writes awards and jobs with readable dates", () => {
    const company = [{ title: "Dynatrace" }];
    const text = renderAbout({
      title: "About",
      awards: [{ award: "Site of the day", date: "5/7/2021, 9:51 AM", company, hyperLink: link }],
      curriculumVitae: [
        { position: "Developer", company, dateStart: "11/30/2024, 11:00 PM", currentPosition: true },
        { position: "Designer", company, dateStart: "1/1/2020, 9:00 AM", dateEnd: "11/30/2024, 10:00 AM" }
      ]
    } as unknown as Parameters<typeof renderAbout>[0]);

    expect(text).toContain("- Site of the day — Dynatrace — 7 May 2021 ([Example](https://example.com))");
    expect(text).toContain("- **Developer · Dynatrace** _(December 2024 – present)_");
    expect(text).toContain("- **Designer · Dynatrace** _(January 2020 – November 2024)_");
  });
});
