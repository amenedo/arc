"use client";

import { useEffect, useState } from "react";

export function GridOverlay({ demo = false }: { demo?: boolean }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!demo && process.env.NODE_ENV !== "development") return;
    function toggle(event: KeyboardEvent) {
      if (!demo && window.location.pathname === "/brand") return;
      if (
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.repeat ||
        (event.target instanceof HTMLElement &&
          event.target.closest("input, textarea, select, [contenteditable], dialog"))
      )
        return;
      if (event.key.toLowerCase() === "g") setVisible((current) => !current);
    }
    document.addEventListener("keydown", toggle);
    return () => document.removeEventListener("keydown", toggle);
  }, [demo]);

  return (
    <>
      {demo && (
        <button
          className="swiss-button button-outline"
          type="button"
          aria-pressed={visible}
          onClick={() => setVisible((current) => !current)}
        >
          Superponer rejilla (G)
        </button>
      )}
      {visible && (
        <div className="grid-overlay" aria-hidden="true">
          <div className="frame grid-system">
            {Array.from({ length: 12 }, (_, index) => (
              <i key={index} />
            ))}
          </div>
        </div>
      )}
    </>
  );
}
