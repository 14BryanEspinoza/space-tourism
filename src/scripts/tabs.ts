import { parseSelection, resolveActiveIndex, selectionSearch } from "@lib/tabs";

/**
 * Wires every `[data-tabs]` group on the page.
 *
 * The markup is server-rendered: the tab list, one `role="tabpanel"` per item
 * and (optionally) one `[data-tab-image]` per item. This module only moves the
 * selection, the focus and the `?item=` entry, so every panel is real HTML for
 * crawlers and for readers without JavaScript.
 */
export function initTabs(): void {
  const groups = document.querySelectorAll<HTMLElement>("[data-tabs]");

  for (const group of groups) {
    const tabs = Array.from(
      group.querySelectorAll<HTMLButtonElement>('[role="tab"]'),
    );
    const panels = Array.from(
      group.querySelectorAll<HTMLElement>('[role="tabpanel"]'),
    );
    const images = Array.from(
      group.querySelectorAll<HTMLElement>("[data-tab-image]"),
    );

    if (tabs.length === 0) continue;

    const slugs = tabs.map((tab) => tab.dataset.slug ?? "");

    const activate = (
      index: number,
      { focus = false, updateUrl = true } = {},
    ): void => {
      const slug = slugs[index];

      if (!slug) return;

      tabs.forEach((tab, tabIndex) => {
        const selected = tabIndex === index;

        tab.setAttribute("aria-selected", String(selected));
        tab.tabIndex = selected ? 0 : -1;
      });

      for (const panel of panels) {
        panel.hidden = panel.dataset.slug !== slug;
      }

      for (const image of images) {
        image.hidden = image.dataset.slug !== slug;
      }

      if (focus) {
        tabs[index].focus();
      }

      if (updateUrl) {
        const url = `${window.location.pathname}${selectionSearch(slug)}${window.location.hash}`;

        window.history.replaceState(null, "", url);
      }
    };

    activate(
      resolveActiveIndex(slugs, parseSelection(window.location.search)),
      {
        updateUrl: false,
      },
    );

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => {
        activate(index);
      });
    });

    group.addEventListener("keydown", (event) => {
      const current = tabs.indexOf(document.activeElement as HTMLButtonElement);

      if (current === -1) return;

      let next: number;

      switch (event.key) {
        case "ArrowRight":
        case "ArrowDown":
          next = (current + 1) % tabs.length;
          break;
        case "ArrowLeft":
        case "ArrowUp":
          next = (current - 1 + tabs.length) % tabs.length;
          break;
        case "Home":
          next = 0;
          break;
        case "End":
          next = tabs.length - 1;
          break;
        default:
          return;
      }

      event.preventDefault();
      activate(next, { focus: true });
    });
  }
}
