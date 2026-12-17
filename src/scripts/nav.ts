/**
 * Mobile navigation panel.
 *
 * The open state lives in `aria-expanded` on the toggle, and the stylesheet
 * reads that same attribute, so the panel can never be visually open while
 * assistive technology believes it is closed. This module only manages focus,
 * the body scroll lock and the dismissal gestures.
 */
export function initSiteNav(): void {
  const header = document.querySelector<HTMLElement>("[data-site-header]");
  const toggle = header?.querySelector<HTMLButtonElement>("[data-nav-toggle]");
  const nav = header?.querySelector<HTMLElement>("[data-site-nav]");

  if (!header || !toggle || !nav) return;

  const label = toggle.querySelector<HTMLElement>("[data-nav-label]");
  const firstLink = nav.querySelector<HTMLAnchorElement>("a[href]");
  const desktop = window.matchMedia("(min-width: 768px)");
  // While the panel covers the page, everything behind it leaves the tab order.
  const inertTargets = document.querySelectorAll<HTMLElement>(
    'main, a[href="#contenido"]',
  );

  const isOpen = (): boolean => toggle.getAttribute("aria-expanded") === "true";

  const setOpen = (open: boolean, restoreFocus = false): void => {
    toggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("overflow-hidden", open);

    for (const target of inertTargets) {
      target.toggleAttribute("inert", open);
    }

    if (label) {
      label.textContent = open ? "Cerrar menú" : "Abrir menú";
    }

    if (open) {
      firstLink?.focus();
    } else if (restoreFocus) {
      toggle.focus();
    }
  };

  toggle.addEventListener("click", () => {
    setOpen(!isOpen());
  });

  nav.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a[href]")) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) {
      setOpen(false, true);
    }
  });

  document.addEventListener("click", (event) => {
    if (!isOpen() || !(event.target instanceof Node)) return;
    if (header.contains(event.target)) return;

    setOpen(false);
  });

  const closeOnDesktop = (event: MediaQueryListEvent): void => {
    if (event.matches && isOpen()) {
      setOpen(false);
    }
  };

  desktop.addEventListener("change", closeOnDesktop);
}
