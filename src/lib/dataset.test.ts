import { describe, expect, it } from "vitest";

import {
  crew,
  destinations,
  getCrewMember,
  getDestination,
  getTechnology,
  technology,
} from "./dataset";

describe("space tourism dataset", () => {
  it("loads every collection", () => {
    expect(destinations).toHaveLength(4);
    expect(crew).toHaveLength(4);
    expect(technology).toHaveLength(3);
  });

  it("uses unique slugs in every collection", () => {
    for (const collection of [destinations, crew, technology]) {
      const slugs = collection.map((item) => item.slug);

      expect(new Set(slugs).size).toBe(slugs.length);
    }
  });

  it("resolves items by slug", () => {
    expect(getDestination("mars")?.name).toBe("Marte");
    expect(getCrewMember("douglas-hurley")?.role).toBe("Comandante");
    expect(getTechnology("space-capsule")?.name).toBe("Cápsula espacial");
  });

  it("returns undefined for unknown slugs", () => {
    expect(getDestination("pluto")).toBeUndefined();
    expect(getCrewMember("nobody")).toBeUndefined();
    expect(getTechnology("warp-drive")).toBeUndefined();
  });

  it("ships the content in Spanish", () => {
    expect(destinations.map((destination) => destination.travel)).toEqual([
      "3 días",
      "9 meses",
      "3 años",
      "7 años",
    ]);
    expect(crew.map((member) => member.role)).toEqual([
      "Comandante",
      "Especialista de misión",
      "Piloto",
      "Ingeniera de vuelo",
    ]);
  });
});
