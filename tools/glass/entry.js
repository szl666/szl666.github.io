// Upgrades every [data-glass] host on the page to Glisse's Liquid Glass.
// The hosts are already frosted in plain CSS (style.css), so the page looks
// right before this loads and if it never does.
import { createElement, useLayoutEffect } from "react";
import { createRoot } from "react-dom/client";
import { Glass } from "glisse";

function Pane({ host }) {
  // The host hands its frost over only once the real pane is in the DOM.
  useLayoutEffect(() => {
    host.classList.add("is-live");
    return () => host.classList.remove("is-live");
  }, [host]);
  return createElement(Glass, { variant: "regular", className: "glass-pane" });
}

function mount() {
  document.querySelectorAll("[data-glass]").forEach((host) => {
    createRoot(host).render(createElement(Pane, { host }));
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", mount, { once: true });
} else {
  mount();
}
