import type { ReactNode } from "react";
import Link from "next/link";
import { Icon } from "@/components/brand/icon";
import { SectionLabel } from "@/components/ui/system";
import { steps } from "@/data/product";

export function IndexRows({ rows }: { rows: readonly (readonly [string, ReactNode])[] }) {
  return (
    <ol className="index-rows">
      {rows.map(([title, description], index) => (
        <li key={title}>
          <SectionLabel number={String(index + 1).padStart(2, "0")} />
          <h3>{title}</h3>
          <div>{description}</div>
        </li>
      ))}
    </ol>
  );
}

export function LinkRows({
  entries,
}: {
  entries: readonly { title: string; description: string; path: string }[];
}) {
  return (
    <ul className="link-rows">
      {entries.map(({ title, description, path }, index) => (
        <li key={path}>
          <Link href={path}>
            <SectionLabel number={String(index + 1).padStart(2, "0")} />
            <div>
              <strong>{title}</strong>
              <p>{description}</p>
            </div>
            <Icon name="arrow" size={18} />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Flow() {
  return (
    <ol className="flow-chart" aria-label="Flujo de una petición">
      {steps.map(([title], index) => (
        <li key={title}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <strong>{title}</strong>
          {index !== steps.length - 1 && <Icon name="arrow" />}
        </li>
      ))}
    </ol>
  );
}
