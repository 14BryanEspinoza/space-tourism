import rawDataset from "@data/data.json";

import {
  datasetSchema,
  type CrewMember,
  type Destination,
  type Technology,
} from "./schema";

const parsed = datasetSchema.safeParse(rawDataset);

if (!parsed.success) {
  const details = parsed.error.issues
    .slice(0, 5)
    .map((issue) => `${issue.path.join(".") || "(root)"}: ${issue.message}`);

  throw new Error(`Invalid space tourism dataset:\n${details.join("\n")}`);
}

function indexBySlug<T extends { slug: string }>(
  items: readonly T[],
  collection: string,
): Map<string, T> {
  const index = new Map<string, T>();

  for (const item of items) {
    if (index.has(item.slug)) {
      throw new Error(`Duplicate slug "${item.slug}" in ${collection}`);
    }

    index.set(item.slug, item);
  }

  return index;
}

export const destinations: readonly Destination[] = parsed.data.destinations;
export const crew: readonly CrewMember[] = parsed.data.crew;
export const technology: readonly Technology[] = parsed.data.technology;

const destinationIndex = indexBySlug(destinations, "destinations");
const crewIndex = indexBySlug(crew, "crew");
const technologyIndex = indexBySlug(technology, "technology");

export function getDestination(slug: string): Destination | undefined {
  return destinationIndex.get(slug);
}

export function getCrewMember(slug: string): CrewMember | undefined {
  return crewIndex.get(slug);
}

export function getTechnology(slug: string): Technology | undefined {
  return technologyIndex.get(slug);
}
