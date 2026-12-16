import { describe, expect, it } from "vitest";

import { crew, destinations, technology } from "./dataset";
import {
  crewImage,
  destinationImage,
  technologyLandscape,
  technologyPortrait,
} from "./images";

describe("image resolution", () => {
  it("resolves an image for every destination", () => {
    for (const destination of destinations) {
      expect(destinationImage(destination)).toBeTruthy();
    }
  });

  it("resolves an image for every crew member", () => {
    for (const member of crew) {
      expect(crewImage(member)).toBeTruthy();
    }
  });

  it("resolves both orientations for every technology", () => {
    for (const item of technology) {
      expect(technologyPortrait(item)).toBeTruthy();
      expect(technologyLandscape(item)).toBeTruthy();
    }
  });
});
