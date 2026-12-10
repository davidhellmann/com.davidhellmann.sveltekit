import { describe, expect, it } from "vitest";
import { ardManifest, ardResponse } from "./ard.js";

describe("ARD manifest", () => {
  it("has a non-empty entries array", () => {
    expect(ardManifest.entries.length).toBeGreaterThan(0);
  });

  it.each(ardManifest.entries)("entry $identifier matches the Lighthouse entry rules", (entry) => {
    expect(entry.identifier).toMatch(/^urn:air:[a-zA-Z0-9.-]+(:[a-zA-Z0-9._-]+)+$/);
    expect(entry.displayName.trim()).not.toBe("");
    expect(entry.type).toMatch(/^[a-z]+\/[a-z0-9.+-]+$/);
    expect(new URL(entry.url).origin).toBe("https://davidhellmann.com");
    expect("data" in entry).toBe(false);
    expect(entry.representativeQueries.length).toBeGreaterThanOrEqual(2);
    expect(entry.representativeQueries.length).toBeLessThanOrEqual(5);
  });

  it("uses unique identifiers", () => {
    const ids = ardManifest.entries.map((entry) => entry.identifier);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("serves the manifest as JSON", async () => {
    const response = ardResponse();

    expect(response.headers.get("Content-Type")).toBe("application/json; charset=utf-8");
    expect(await response.json()).toEqual(ardManifest);
  });
});
