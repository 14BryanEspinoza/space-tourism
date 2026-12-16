import type { ImageMetadata } from "astro";

import type { CrewMember, Destination, Technology } from "./schema";

type ImageModules = Record<string, { default: ImageMetadata }>;

const destinationFiles = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/destination/*.png",
  { eager: true },
);
const crewFiles = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/crew/*.png",
  { eager: true },
);
const technologyFiles = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/technology/*.jpg",
  { eager: true },
);

function toImageMap(
  modules: ImageModules,
  label: string,
): Map<string, ImageMetadata> {
  const map = new Map<string, ImageMetadata>();

  for (const [path, module] of Object.entries(modules)) {
    const fileName = path.split("/").pop();

    if (!fileName) continue;

    if (map.has(fileName)) {
      throw new Error(`Duplicate image "${fileName}" in ${label}`);
    }

    map.set(fileName, module.default);
  }

  return map;
}

const destinationImages = toImageMap(destinationFiles, "destinations");
const crewImages = toImageMap(crewFiles, "crew");
const technologyImages = toImageMap(technologyFiles, "technology");

function requireImage(
  map: Map<string, ImageMetadata>,
  fileName: string,
  label: string,
): ImageMetadata {
  const image = map.get(fileName);

  if (!image) {
    throw new Error(`Missing ${label} image: ${fileName}`);
  }

  return image;
}

export function destinationImage(destination: Destination): ImageMetadata {
  return requireImage(destinationImages, destination.image, "destination");
}

export function crewImage(member: CrewMember): ImageMetadata {
  return requireImage(crewImages, member.image, "crew");
}

export function technologyPortrait(technology: Technology): ImageMetadata {
  return requireImage(
    technologyImages,
    technology.images.portrait,
    "technology",
  );
}

export function technologyLandscape(technology: Technology): ImageMetadata {
  return requireImage(
    technologyImages,
    technology.images.landscape,
    "technology",
  );
}
