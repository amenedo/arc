"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export function Tabs({
  label,
  items,
  onChange,
}: {
  label: string;
  items: readonly { title: string; content: ReactNode }[];
  onChange?: (index: number) => void;
}) {
  const [selected, setSelected] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const bar = useRef<HTMLDivElement>(null);
  const indicator = useRef<HTMLSpanElement>(null);
  const id = useId();
  useEffect(() => {
    const container = bar.current;
    const line = indicator.current;
    const active = buttons.current[selected];
    if (!container || !line || !active) return;
    let frame = 0;
    function measure() {
      if (!container || !line || !active || !active.offsetWidth) return;
      line.style.setProperty("--tab-x", `${active.offsetLeft}px`);
      line.style.setProperty("--tab-y", `${active.offsetTop + active.offsetHeight - 2}px`);
      line.style.setProperty("--tab-width", String(active.offsetWidth));
      line.dataset.ready = "";
      container.dataset.indicator = "";
    }
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    observer.observe(active);
    frame = requestAnimationFrame(measure);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [selected]);
  function activate(index: number) {
    setSelected(index);
    onChange?.(index);
  }
  function handleKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: items.length - 1 }[
      event.key
    ];
    if (next === undefined) return;
    event.preventDefault();
    const wrapped = (next + items.length) % items.length;
    activate(wrapped);
    buttons.current[wrapped]?.focus();
  }
  return (
    <div className="tabs">
      <div className="tabs-bar" role="tablist" aria-label={label} ref={bar}>
        {items.map(({ title }, index) => (
          <button
            key={title}
            type="button"
            ref={(node) => {
              buttons.current[index] = node;
            }}
            role="tab"
            id={`${id}-tab-${index}`}
            aria-controls={`${id}-panel-${index}`}
            aria-selected={selected === index}
            tabIndex={selected === index ? 0 : -1}
            onClick={() => activate(index)}
            onKeyDown={(event) => handleKey(event, index)}
          >
            {title}
          </button>
        ))}
        <span className="tab-indicator" ref={indicator} aria-hidden="true" />
      </div>
      {items.map(({ title, content }, index) => (
        <div
          key={title}
          className="tab-content"
          role="tabpanel"
          id={`${id}-panel-${index}`}
          aria-labelledby={`${id}-tab-${index}`}
          hidden={selected !== index}
          tabIndex={0}
        >
          {content}
        </div>
      ))}
    </div>
  );
}
