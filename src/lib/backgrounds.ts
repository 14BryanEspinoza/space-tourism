import type { ImageMetadata } from "astro";

import crewDesktop from "@assets/backgrounds/background-crew-desktop.jpg";
import crewMobile from "@assets/backgrounds/background-crew-mobile.jpg";
import crewTablet from "@assets/backgrounds/background-crew-tablet.jpg";
import destinationDesktop from "@assets/backgrounds/background-destination-desktop.jpg";
import destinationMobile from "@assets/backgrounds/background-destination-mobile.jpg";
import destinationTablet from "@assets/backgrounds/background-destination-tablet.jpg";
import homeDesktop from "@assets/backgrounds/background-home-desktop.jpg";
import homeMobile from "@assets/backgrounds/background-home-mobile.jpg";
import homeTablet from "@assets/backgrounds/background-home-tablet.jpg";
import technologyDesktop from "@assets/backgrounds/background-technology-desktop.jpg";
import technologyMobile from "@assets/backgrounds/background-technology-mobile.jpg";
import technologyTablet from "@assets/backgrounds/background-technology-tablet.jpg";

export type Section = "home" | "destination" | "crew" | "technology";

export interface SectionBackground {
  mobile: ImageMetadata;
  tablet: ImageMetadata;
  desktop: ImageMetadata;
}

/**
 * Art-directed page backgrounds. The breakpoints match the layout: below 768px
 * is mobile, 768px to 1023px is tablet, and 1024px and up is desktop.
 */
export const backgrounds: Record<Section, SectionBackground> = {
  home: { mobile: homeMobile, tablet: homeTablet, desktop: homeDesktop },
  destination: {
    mobile: destinationMobile,
    tablet: destinationTablet,
    desktop: destinationDesktop,
  },
  crew: { mobile: crewMobile, tablet: crewTablet, desktop: crewDesktop },
  technology: {
    mobile: technologyMobile,
    tablet: technologyTablet,
    desktop: technologyDesktop,
  },
};
