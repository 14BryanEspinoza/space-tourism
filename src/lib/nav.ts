export interface NavItem {
  index: string;
  label: string;
  path: string;
}

/**
 * Primary navigation, in design order. `path` is base-relative; the header
 * resolves it with `withBase`.
 */
export const NAV_ITEMS: readonly NavItem[] = [
  { index: "00", label: "Inicio", path: "/" },
  { index: "01", label: "Destino", path: "/destination" },
  { index: "02", label: "Tripulación", path: "/crew" },
  { index: "03", label: "Tecnología", path: "/technology" },
];

/**
 * Removes the deployment base and trailing slash so a route can be compared
 * with `NavItem.path` regardless of how the host served it.
 */
export function normalizePath(pathname: string, base: string): string {
  const basePath = `/${base.replace(/^\/+|\/+$/g, "")}`;
  let path = pathname;

  if (
    basePath !== "/" &&
    (path === basePath || path.startsWith(`${basePath}/`))
  ) {
    path = path.slice(basePath.length);
  }

  const normalized = `/${path}`.replace(/\/+/g, "/");

  return normalized.length > 1 ? normalized.replace(/\/$/, "") : "/";
}

/**
 * Returns the nav path that matches the current route, or `null` when the
 * route is not part of the primary navigation (for example the 404 page).
 */
export function activeNavPath(pathname: string, base: string): string | null {
  const normalized = normalizePath(pathname, base);
  const match = NAV_ITEMS.find((item) => item.path === normalized);

  return match ? match.path : null;
}
