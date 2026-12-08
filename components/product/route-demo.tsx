"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/brand/icon";
import { Tabs } from "@/components/ui/tabs";
import { examples, simulate } from "@/data/simulation";

export function StreamingText({ value }: { value: string }) {
  const [length, setLength] = useState(0);
  useEffect(() => {
    const words = value.split(" ");
    let count = 0;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const frame = requestAnimationFrame(() => setLength(words.length));
      return () => cancelAnimationFrame(frame);
    }
    const timer = setInterval(() => {
      count += 2;
      setLength(count);
      if (count >= words.length) clearInterval(timer);
    }, 40);
    return () => clearInterval(timer);
  }, [value]);
  return (
    <p className="stream-text">
      <span aria-hidden="true">{value.split(" ").slice(0, length).join(" ")}</span>
      <span className="sr-only">{value}</span>
    </p>
  );
}

export function RouteDemo() {
  const [selected, setSelected] = useState(0);
  const items = examples.map((example, index) => {
    const { response, reply } = simulate(example.prompt, "balanced");
    return {
      title: example.title,
      content: (
        <div className="demo-trace">
          <div>
            <p className="section-label">
              <span>01</span> Petición
            </p>
            <p>{example.prompt}</p>
          </div>
          <div>
            <p className="section-label">
              <span>02</span> Decisión
            </p>
            <p>{response.model}</p>
            <small>{response.routing.task}</small>
          </div>
          <div>
            <p className="section-label">
              <span>03</span> Respuesta
            </p>
            {selected === index && <StreamingText value={reply} />}
          </div>
        </div>
      ),
    };
  });
  return (
    <div className="route-demo" data-tone="inverse">
      <div className="trace-header">
        <span>
          <Icon name="route" size={17} /> Trazado de decisión
        </span>
        <span>Simulación</span>
      </div>
      <Tabs label="Tareas de ejemplo" items={items} onChange={setSelected} />
    </div>
  );
}
