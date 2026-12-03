import { describe, expect, it } from "vitest";

import { cn, cx } from "./classNames.js";

describe("classNames", () => {
  it("cx joins strings and skips falsy values", () => {
    expect(cx("stack-2", undefined, false, null, "span-md")).toBe("stack-2 span-md");
  });

  it("cx resolves conditional objects and nested arrays", () => {
    expect(cx(["base-card", { "is-active": true, "is-disabled": false }])).toBe("base-card is-active");
  });

  it("cn aliases cx", () => {
    expect(cn).toBe(cx);
    expect(cn("a", "b")).toBe("a b");
  });
});
