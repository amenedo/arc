"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Calculator } from "./calculator";
import { RouteDemo } from "./route-demo";
import { CodeTabs } from "./code-block";

function DeferredPanel({ children, label }: { children: ReactNode; label: string }) {
  const [ready, setReady] = useState(false);
  const target = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = target.current;
    if (!node || ready) return;
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setReady(true);
      },
      { rootMargin: "200px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [ready]);
  return (
    <div ref={target} className="deferred-panel" tabIndex={-1}>
      {ready ? (
        children
      ) : (
        <button
          className="swiss-button button-outline"
          type="button"
          onClick={() => {
            setReady(true);
            requestAnimationFrame(() => target.current?.focus());
          }}
        >
          {label}
        </button>
      )}
    </div>
  );
}

export function CalculatorPanel() {
  return (
    <DeferredPanel label="Cargar calculadora">
      <Calculator />
    </DeferredPanel>
  );
}
export function DemoPanel() {
  return (
    <DeferredPanel label="Cargar demostración">
      <RouteDemo />
    </DeferredPanel>
  );
}
export function CodePanel({ prompt }: { prompt?: string }) {
  return (
    <DeferredPanel label="Cargar ejemplo de código">
      <CodeTabs prompt={prompt} />
    </DeferredPanel>
  );
}
