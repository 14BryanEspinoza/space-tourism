import { describe, expect, it } from "vitest";

import { activeNavPath, NAV_ITEMS, normalizePath } from "./nav";

const BASE = "/space-tourism/";

describe("normalizePath", () => {
  it("strips the base and the trailing slash", () => {
    expect(normalizePath("/space-tourism/crew/", BASE)).toBe("/crew");
    expect(normalizePath("/space-tourism/technology", BASE)).toBe(
      "/technology",
    );
  });

  it("maps the base root to /", () => {
    expect(normalizePath("/space-tourism/", BASE)).toBe("/");
    expect(normalizePath("/space-tourism", BASE)).toBe("/");
  });

  it("works from the domain root", () => {
    expect(normalizePath("/", "/")).toBe("/");
    expect(normalizePath("/crew/", "/")).toBe("/crew");
  });
});

describe("activeNavPath", () => {
  it("matches every navigation route", () => {
    for (const item of NAV_ITEMS) {
      const pathname =
        item.path === "/" ? BASE : `${BASE}${item.path.slice(1)}/`;

      expect(activeNavPath(pathname, BASE)).toBe(item.path);
    }
  });

  it("returns null for routes outside the navigation", () => {
    expect(activeNavPath("/space-tourism/404", BASE)).toBeNull();
  });
});
