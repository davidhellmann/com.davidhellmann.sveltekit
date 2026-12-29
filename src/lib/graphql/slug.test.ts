import { describe, expect, it } from "vitest";
import { isSlug } from "./slug.js";

describe("isSlug", () => {
  it.each(["2010-das-neue-jahr", "legal-notice", "a_b", "für-dich", "not-today"])("lets %s through", (slug) => {
    expect(isSlug(slug)).toBe(true);
  });

  it.each([
    "",
    "*",
    "a*",
    ":notempty:",
    ":empty:",
    "not",
    "NOT",
    "or",
    "a,b",
    "a b",
    "favicon.ico",
    "../x",
    "a".repeat(256)
  ])("stops %j", (slug) => {
    expect(isSlug(slug)).toBe(false);
  });
});
