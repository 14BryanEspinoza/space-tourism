import { describe, expect, it } from "vitest";

import { parseSelection, resolveActiveIndex, selectionSearch } from "./tabs";

describe("parseSelection", () => {
  it("reads the item parameter", () => {
    expect(parseSelection("?item=mars")).toBe("mars");
  });

  it("returns null when the parameter is missing or empty", () => {
    expect(parseSelection("")).toBeNull();
    expect(parseSelection("?item=")).toBeNull();
  });
});

describe("resolveActiveIndex", () => {
  const slugs = ["moon", "mars", "europa", "titan"];

  it("returns the requested index", () => {
    expect(resolveActiveIndex(slugs, "europa")).toBe(2);
  });

  it("falls back to the first item when the selection is unknown or missing", () => {
    expect(resolveActiveIndex(slugs, "pluto")).toBe(0);
    expect(resolveActiveIndex(slugs, null)).toBe(0);
  });

  it("returns -1 for an empty list", () => {
    expect(resolveActiveIndex([], "moon")).toBe(-1);
  });
});

describe("selectionSearch", () => {
  it("builds an encoded query string", () => {
    expect(selectionSearch("space-capsule")).toBe("?item=space-capsule");
  });
});
