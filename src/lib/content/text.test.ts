import { describe, expect, it } from "vitest";
import { freeSpaces } from "./text.js";

describe("freeSpaces", () => {
  it("lets lines break around links again", () => {
    expect(freeSpaces("<p>Team&nbsp;<a>Stefan</a>\u00a0und</p>")).toBe("<p>Team <a>Stefan</a> und</p>");
  });
});
