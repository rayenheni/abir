"use client";

import { useEffect } from "react";

/**
 * Opens the <details> element named in the URL hash (for example
 * /services#civil) and scrolls it into view. Browsers only do this by
 * themselves for content hidden *inside* a closed <details>, not for the
 * <details> element that carries the id.
 */
export default function OpenOnHash() {
  useEffect(() => {
    function openTarget() {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      const el = document.getElementById(id);
      if (el instanceof HTMLDetailsElement) {
        el.open = true;
        el.scrollIntoView({ block: "start" });
      }
    }
    openTarget();
    window.addEventListener("hashchange", openTarget);
    return () => window.removeEventListener("hashchange", openTarget);
  }, []);

  return null;
}
