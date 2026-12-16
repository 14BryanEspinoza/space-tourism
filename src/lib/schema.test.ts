import { describe, expect, it } from "vitest";

import { datasetSchema, destinationSchema } from "./schema";

const destination = {
  slug: "moon",
  name: "Luna",
  description: "Un viaje relajado.",
  distance: "384.400 km",
  travel: "3 días",
  image: "image-moon.png",
};

describe("destinationSchema", () => {
  it("accepts a valid destination", () => {
    expect(destinationSchema.safeParse(destination).success).toBe(true);
  });

  it("rejects a slug that is not kebab-case", () => {
    const result = destinationSchema.safeParse({
      ...destination,
      slug: "Moon",
    });

    expect(result.success).toBe(false);
  });

  it("rejects an image name with spaces or an unsupported extension", () => {
    expect(
      destinationSchema.safeParse({ ...destination, image: "image moon.png" })
        .success,
    ).toBe(false);
    expect(
      destinationSchema.safeParse({ ...destination, image: "image-moon.webp" })
        .success,
    ).toBe(false);
  });

  it("rejects an empty name", () => {
    expect(
      destinationSchema.safeParse({ ...destination, name: "" }).success,
    ).toBe(false);
  });
});

describe("datasetSchema", () => {
  it("requires at least one entry in every collection", () => {
    const result = datasetSchema.safeParse({
      destinations: [],
      crew: [],
      technology: [],
    });

    expect(result.success).toBe(false);
  });
});
