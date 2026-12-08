"use client";

import { useState } from "react";
import { Icon } from "@/components/brand/icon";
import { simulatedModels } from "@/data/simulation";
import { Diagram } from "./diagram";

export function HeroRouting() {
  const [route, setRoute] = useState(0);
  return (
    <div className="hero-diagram">
      <div className="hero-diagram-label">
        <span>Ruta de ejemplo</span>
        <button
          type="button"
          className="hero-route-button"
          onClick={() => setRoute((current) => (current + 1) % simulatedModels.length)}
          aria-label={`${simulatedModels[route]}. Cambiar modelo de ejemplo`}
        >
          <span key={route} className="route-state" aria-live="polite">
            {simulatedModels[route]}
          </span>
          <Icon name="route" size={16} />
        </button>
      </div>
      <Diagram compact active={route} />
    </div>
  );
}
