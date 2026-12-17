/**
 * Helpers shared by the tabbed sections (destination, crew, technology).
 * The active item lives in the URL as `?item=<slug>` so a tab is linkable and
 * survives a reload; these functions keep the parsing and fallback rules pure
 * and testable.
 */

export const SELECTION_PARAM = "item";

/**
 * Reads the requested slug from a location search string (`?item=mars`).
 * Returns `null` when the parameter is absent or empty.
 */
export function parseSelection(search: string): string | null {
  const value = new URLSearchParams(search).get(SELECTION_PARAM);

  return value ? value : null;
}

/**
 * Resolves the active index for a list of slugs. Unknown or missing selections
 * fall back to the first item; an empty list has no active index.
 */
export function resolveActiveIndex(
  slugs: readonly string[],
  requested: string | null | undefined,
): number {
  if (slugs.length === 0) return -1;
  if (!requested) return 0;

  const index = slugs.indexOf(requested);

  return index === -1 ? 0 : index;
}

/**
 * Builds the search string that represents a selection for `history.replaceState`.
 */
export function selectionSearch(slug: string): string {
  return `?${SELECTION_PARAM}=${encodeURIComponent(slug)}`;
}
