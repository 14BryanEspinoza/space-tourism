import { describe, expect, it } from "vitest";

import { joinPath } from "./paths";

describe("joinPath", () => {
  it("keeps the root inside a base path", () => {
    expect(joinPath("/space-tourism/", "/")).toBe("/space-tourism/");
  });

  it("appends nested paths to the base", () => {
    expect(joinPath("/space-tourism/", "/crew")).toBe("/space-tourism/crew");
  });

  it("normalises a missing leading slash", () => {
    expect(joinPath("/space-tourism/", "technology")).toBe(
      "/space-tourism/technology",
    );
  });

  it("works from the domain root", () => {
    expect(joinPath("/", "/")).toBe("/");
    expect(joinPath("/", "/destination")).toBe("/destination");
  });

  it("tolerates a base without a trailing slash", () => {
    expect(joinPath("/space-tourism", "/crew")).toBe("/space-tourism/crew");
  });
});
