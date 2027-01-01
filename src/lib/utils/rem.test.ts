import { expect, it } from "vitest";
import { toRem } from "./rem.js";

it("turns pixels of the design into rem", () => {
  expect(toRem(16)).toBe("1rem");
  expect(toRem(790)).toBe("49.375rem");
  expect(toRem(-24)).toBe("-1.5rem");
  expect(toRem(100 / 3)).toBe("2.0833rem");
});
