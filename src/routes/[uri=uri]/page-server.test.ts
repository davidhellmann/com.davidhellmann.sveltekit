import { beforeEach, describe, expect, it, vi } from "vitest";

const cmsMocks = vi.hoisted(() => ({
  getPageByUri: vi.fn()
}));

vi.mock("#lib/graphql/cms-content.js", () => cmsMocks);

import { load } from "./+page.server";

const text = (id: string) => ({ __typename: "block_text_Entry", id, richText: `<p>${id}</p>` });
const event = (locals = {}) => ({ locals, params: { uri: "legal-notice" }, setHeaders: vi.fn() }) as never;

describe("content page server load", () => {
  beforeEach(() => {
    cmsMocks.getPageByUri.mockReset();
  });

  it("joins the blocks of all sections in order", async () => {
    cmsMocks.getPageByUri.mockResolvedValue({
      title: "Legal notice",
      pageBuilder: [{ contentBuilder: [text("1"), text("2")] }, {}, { contentBuilder: [text("3")] }]
    });

    expect(await load(event())).toEqual({
      entry: { title: "Legal notice", contentBuilder: [text("1"), text("2"), text("3")] }
    });
  });

  it("passes Craft preview tokens through and accepts a page without content", async () => {
    const preview = { token: "t0k3n" };
    cmsMocks.getPageByUri.mockResolvedValue({ title: "Empty" });

    expect(await load(event({ preview }))).toEqual({ entry: { title: "Empty", contentBuilder: [] } });
    expect(cmsMocks.getPageByUri).toHaveBeenCalledWith("legal-notice", preview);
  });

  it("answers with 404 when there is no entry", async () => {
    cmsMocks.getPageByUri.mockResolvedValue(undefined);

    await expect(load(event())).rejects.toMatchObject({ status: 404 });
  });
});
