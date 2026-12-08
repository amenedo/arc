import { useId } from "react";
import artwork from "@/data/brand-artwork.json";
import { simulatedModels } from "@/data/simulation";

export function Diagram({ compact = false, active = 0 }: { compact?: boolean; active?: number }) {
  const id = useId();
  const y = [70, 180, 290][active];
  return (
    <svg
      viewBox="0 0 640 360"
      className={`routing-diagram ${compact ? "diagram-compact" : ""}`}
      role="img"
      aria-labelledby={id}
    >
      <title
        id={id}
      >{`Una petición entra en arc. y sigue la ruta hacia: ${simulatedModels[active]}.`}</title>
      <defs>
        <pattern id={`${id}-grid`} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke="var(--hairline)" />
        </pattern>
      </defs>
      <path d="M0 0h640v360H0z" fill={`url(#${id}-grid)`} />
      <g fill="none" stroke="var(--ink-2)" strokeWidth="1.25">
        <path d="M108 180H234M366 180h79V70h75M366 180h154M366 180h79v110h75" />
      </g>
      <path
        key={active}
        className="diagram-active-route"
        pathLength="1"
        d={`M108 180H234m132 0h79V${y}h75`}
        fill="none"
        stroke="var(--signal)"
        strokeWidth="2.5"
      />
      <g fill="var(--paper)" stroke="var(--ink-2)">
        <path d="M16 144h92v72H16z" />
        <path d="M234 120h132v120H234z" />
        {[70, 180, 290].map((center, index) => (
          <rect
            key={center}
            x="520"
            y={center - 36}
            width="104"
            height="72"
            stroke={index === active ? "var(--signal-ink)" : undefined}
          />
        ))}
      </g>
      <g className="diagram-text" fill="var(--ink)" textAnchor="middle">
        <text x="62" y="185">
          Petición
        </text>
        <text x="572" y="76">
          Pequeño
        </text>
        <text x="572" y="186">
          Medio
        </text>
        <text x="572" y="296">
          Avanzado
        </text>
      </g>
      <svg
        x="254"
        y="144"
        width="92"
        height="72"
        viewBox={artwork.symbol.viewBox}
        fill="var(--brand-logo)"
      >
        {artwork.symbol.paths.map((path, index) => (
          <path key={index} d={path} />
        ))}
      </svg>
      <circle cx="445" cy={y} r="5" fill="var(--signal)" />
      <circle cx="172" cy="180" r="5" fill="var(--signal)" />
    </svg>
  );
}
