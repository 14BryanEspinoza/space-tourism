// @vitest-environment happy-dom

import { beforeEach, describe, expect, it } from "vitest";

import { initTabs } from "./tabs";

const BASE = "/space-tourism/destination";

function render(search = ""): void {
  document.body.innerHTML = `
    <div data-tabs>
      <button type="button" role="tab" id="tab-moon" aria-controls="panel-moon" aria-selected="true" tabindex="0" data-slug="moon">La Luna</button>
      <button type="button" role="tab" id="tab-mars" aria-controls="panel-mars" aria-selected="false" tabindex="-1" data-slug="mars">Marte</button>
      <div role="tabpanel" id="panel-moon" aria-labelledby="tab-moon" data-slug="moon"></div>
      <div role="tabpanel" id="panel-mars" aria-labelledby="tab-mars" data-slug="mars" hidden></div>
      <div data-tab-image data-slug="moon"></div>
      <div data-tab-image data-slug="mars" hidden></div>
    </div>
  `;

  window.history.replaceState(null, "", `${BASE}${search}`);
}

const tab = (slug: string): HTMLButtonElement =>
  document.querySelector<HTMLButtonElement>(`#tab-${slug}`)!;
const panel = (slug: string): HTMLElement =>
  document.querySelector<HTMLElement>(`#panel-${slug}`)!;
const image = (slug: string): HTMLElement =>
  document.querySelector<HTMLElement>(`[data-tab-image][data-slug="${slug}"]`)!;

describe("initTabs", () => {
  beforeEach(() => {
    render();
  });

  it("initialises the active tab from the query string", () => {
    render("?item=mars");
    initTabs();

    expect(tab("mars").getAttribute("aria-selected")).toBe("true");
    expect(tab("mars").tabIndex).toBe(0);
    expect(tab("moon").getAttribute("aria-selected")).toBe("false");
    expect(tab("moon").tabIndex).toBe(-1);
    expect(panel("mars").hidden).toBe(false);
    expect(panel("moon").hidden).toBe(true);
    expect(image("mars").hidden).toBe(false);
    expect(image("moon").hidden).toBe(true);
    expect(window.location.search).toBe("?item=mars");
  });

  it("falls back to the first tab for an unknown selection", () => {
    render("?item=pluto");
    initTabs();

    expect(tab("moon").getAttribute("aria-selected")).toBe("true");
    expect(panel("moon").hidden).toBe(false);
    expect(panel("mars").hidden).toBe(true);
  });

  it("activates a tab on click and rewrites the URL", () => {
    initTabs();

    tab("mars").click();

    expect(tab("mars").getAttribute("aria-selected")).toBe("true");
    expect(tab("mars").tabIndex).toBe(0);
    expect(tab("moon").getAttribute("aria-selected")).toBe("false");
    expect(panel("mars").hidden).toBe(false);
    expect(panel("moon").hidden).toBe(true);
    expect(image("mars").hidden).toBe(false);
    expect(image("moon").hidden).toBe(true);
    expect(`${window.location.pathname}${window.location.search}`).toBe(
      `${BASE}?item=mars`,
    );
  });

  it("moves selection and focus with the arrow keys, Home and End", () => {
    initTabs();

    const press = (key: string): void => {
      const active = document.activeElement as HTMLElement;

      active.dispatchEvent(
        new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }),
      );
    };

    tab("moon").focus();
    press("ArrowRight");
    expect(tab("mars").getAttribute("aria-selected")).toBe("true");
    expect(document.activeElement).toBe(tab("mars"));

    press("ArrowRight");
    expect(tab("moon").getAttribute("aria-selected")).toBe("true");
    expect(document.activeElement).toBe(tab("moon"));

    press("ArrowLeft");
    expect(tab("mars").getAttribute("aria-selected")).toBe("true");
    expect(document.activeElement).toBe(tab("mars"));

    press("Home");
    expect(tab("moon").getAttribute("aria-selected")).toBe("true");
    expect(document.activeElement).toBe(tab("moon"));

    press("End");
    expect(tab("mars").getAttribute("aria-selected")).toBe("true");
    expect(document.activeElement).toBe(tab("mars"));
  });

  it("ignores unrelated keys", () => {
    initTabs();
    tab("moon").focus();

    tab("moon").dispatchEvent(
      new KeyboardEvent("keydown", { key: "a", bubbles: true }),
    );

    expect(tab("moon").getAttribute("aria-selected")).toBe("true");
    expect(window.location.search).toBe("");
  });
});
