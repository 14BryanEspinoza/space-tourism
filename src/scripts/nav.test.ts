// @vitest-environment happy-dom

import { beforeEach, describe, expect, it, vi } from "vitest";

import { initSiteNav } from "./nav";

let mediaChange: ((event: MediaQueryListEvent) => void) | null = null;

function render(): void {
  document.body.innerHTML = `
    <a href="#contenido" id="skip">Saltar al contenido</a>
    <header data-site-header>
      <button type="button" data-nav-toggle aria-expanded="false" aria-controls="site-nav">
        <span data-nav-label>Abrir menú</span>
      </button>
      <nav id="site-nav" data-site-nav>
        <a href="/">Inicio</a>
        <a href="/crew">Tripulación</a>
      </nav>
    </header>
    <main id="contenido" tabindex="-1"></main>
  `;

  mediaChange = null;
  window.matchMedia = vi.fn().mockReturnValue({
    matches: false,
    addEventListener: (
      _: string,
      listener: (event: MediaQueryListEvent) => void,
    ) => {
      mediaChange = listener;
    },
  });
}

const toggle = (): HTMLButtonElement =>
  document.querySelector<HTMLButtonElement>("[data-nav-toggle]")!;
const main = (): HTMLElement => document.querySelector<HTMLElement>("main")!;
const skip = (): HTMLAnchorElement =>
  document.querySelector<HTMLAnchorElement>("#skip")!;

describe("initSiteNav", () => {
  beforeEach(() => {
    render();
    initSiteNav();
  });

  it("opens the panel, locks scroll, moves focus and hides the page behind it", () => {
    toggle().click();

    expect(toggle().getAttribute("aria-expanded")).toBe("true");
    expect(document.body.classList.contains("overflow-hidden")).toBe(true);
    expect(document.querySelector("[data-nav-label]")?.textContent).toBe(
      "Cerrar menú",
    );
    expect(document.activeElement).toBe(
      document.querySelector("[data-site-nav] a"),
    );
    expect(main().hasAttribute("inert")).toBe(true);
    expect(skip().hasAttribute("inert")).toBe(true);
  });

  it("closes on Escape and returns focus to the toggle", () => {
    toggle().click();

    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );

    expect(toggle().getAttribute("aria-expanded")).toBe("false");
    expect(document.body.classList.contains("overflow-hidden")).toBe(false);
    expect(document.activeElement).toBe(toggle());
    expect(main().hasAttribute("inert")).toBe(false);
    expect(skip().hasAttribute("inert")).toBe(false);
  });

  it("closes when a navigation link is clicked", () => {
    toggle().click();

    const link =
      document.querySelector<HTMLAnchorElement>("[data-site-nav] a")!;
    link.dispatchEvent(
      new MouseEvent("click", { bubbles: true, cancelable: true }),
    );

    expect(toggle().getAttribute("aria-expanded")).toBe("false");
    expect(main().hasAttribute("inert")).toBe(false);
  });

  it("closes on an outside click", () => {
    toggle().click();

    main().dispatchEvent(new MouseEvent("click", { bubbles: true }));

    expect(toggle().getAttribute("aria-expanded")).toBe("false");
  });

  it("closes when the viewport switches to desktop", () => {
    toggle().click();

    mediaChange?.({ matches: true } as MediaQueryListEvent);

    expect(toggle().getAttribute("aria-expanded")).toBe("false");
    expect(main().hasAttribute("inert")).toBe(false);
  });
});
