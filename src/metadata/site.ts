export const SITE = {
  name: "Space Tourism",
  locale: "es_ES",
  author: "Bryan Espinoza",
  /**
   * Declared dimensions must match the file in `public/`, because scrapers
   * trust the meta tags and crop the card using those numbers.
   */
  ogImage: {
    path: "og-image.png",
    width: 1440,
    height: 820,
    alt: "Turismo espacial: destinos, tripulación y tecnología para viajar al espacio",
  },
} as const;
