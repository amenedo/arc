"use client";

import { useEffect, useState } from "react";

export function TableOfContents({
  headings,
  className = "",
  numbered = false,
}: {
  headings: readonly { id: string; title: string }[];
  className?: string;
  numbered?: boolean;
}) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const elements = headings
      .map(({ id }) => document.getElementById(id))
      .filter((node) => node !== null);
    if (!elements.length) return;
    let frame = 0;
    function update() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const last = elements.findLast((node) => node.getBoundingClientRect().top <= 144);
        setActive(last?.id ?? "");
      });
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [headings]);
  if (!headings.length) return null;
  return (
    <nav className={`article-toc ${className}`} aria-label="En esta página">
      {!numbered && <p>En esta página</p>}
      <ul>
        {headings.map(({ id, title }, index) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={active === id ? "location" : undefined}>
              {numbered && <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>}
              {title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
