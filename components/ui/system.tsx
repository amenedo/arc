import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Icon } from "@/components/brand/icon";

export const Frame = ({ className, ...props }: ComponentProps<"div">) => (
  <div className={`frame ${className ?? ""}`} {...props} />
);
export const Grid12 = ({ className, ...props }: ComponentProps<"div">) => (
  <div className={`grid-system ${className ?? ""}`} {...props} />
);
export const Stack = ({ className, ...props }: ComponentProps<"div">) => (
  <div className={`stack ${className ?? ""}`} {...props} />
);
export const Cluster = ({ className, ...props }: ComponentProps<"div">) => (
  <div className={`cluster ${className ?? ""}`} {...props} />
);
export const Lede = ({ className, ...props }: ComponentProps<"p">) => (
  <p className={`lede ${className ?? ""}`} {...props} />
);
export const Prose = ({ className, ...props }: ComponentProps<"div">) => (
  <div className={`prose ${className ?? ""}`} {...props} />
);
export const Display = ({ className, ...props }: ComponentProps<"h1">) => (
  <h1 className={`display ${className ?? ""}`} {...props} />
);
export const Heading = ({ className, ...props }: ComponentProps<"h2">) => (
  <h2 className={`heading ${className ?? ""}`} {...props} />
);
export const Hairline = () => <hr className="hairline" />;
export const SectionLabel = ({ number, children }: { number: string; children?: ReactNode }) => (
  <span className="section-label">
    <span>{number}</span>
    {children && <span>{children}</span>}
  </span>
);

export function SwissSection({
  id,
  number,
  title,
  label,
  tone,
  children,
}: {
  id?: string;
  number: string;
  title: string;
  label?: string;
  tone?: "inverse";
  children: ReactNode;
}) {
  return (
    <section id={id} className="swiss-section" data-tone={tone}>
      <Frame className="grid-system section-grid">
        <SectionLabel number={number}>{label}</SectionLabel>
        <div className="section-body">
          <Heading>{title}</Heading>
          {children}
        </div>
      </Frame>
    </section>
  );
}

export function ActionLink({
  href,
  children,
  tone = "outline",
}: {
  href: string;
  children: ReactNode;
  tone?: "outline" | "primary" | "signal" | "text";
}) {
  return (
    <Link className={`swiss-button button-${tone}`} href={href}>
      {children}
      <Icon name="arrow" size={17} />
    </Link>
  );
}

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="external-link" href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <Icon name="external" size={16} />
      <span className="sr-only"> (abre otra pestaña)</span>
    </a>
  );
}

export const Tag = ({ children }: { children: ReactNode }) => (
  <span className="tag">{children}</span>
);
export const Placeholder = ({ children }: { children: ReactNode }) => (
  <span className="placeholder" data-placeholder="true">
    {children}
  </span>
);
export const DraftNotice = () => (
  <p className="draft-notice">
    <Icon name="notice" size={16} />
    El servicio de enrutamiento y Arc 1 están en fase preliminar y no se ofrecen para uso comercial.
  </p>
);
export const Callout = ({ children }: { children: ReactNode }) => (
  <aside className="callout">{children}</aside>
);
export const Figure = ({ children, caption }: { children: ReactNode; caption?: string }) => (
  <figure className="tech-figure">
    {children}
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
);
export const Stat = ({ children, label }: { children: ReactNode; label: string }) => (
  <dl className="stat">
    <dt>{label}</dt>
    <dd>{children}</dd>
  </dl>
);

export function Accordion({
  items,
}: {
  items: readonly { question: string; answer: ReactNode }[];
}) {
  return (
    <div className="accordion">
      {items.map(({ question, answer }) => (
        <details key={question}>
          <summary>
            {question}
            <Icon name="expand" size={18} />
          </summary>
          <div className="accordion-body">{answer}</div>
        </details>
      ))}
    </div>
  );
}

export const FaqList = Accordion;
export function Tooltip({ label, children }: { label: string; children: ReactNode }) {
  return (
    <span className="tooltip-holder" tabIndex={0} aria-label={label}>
      {children}
      <span role="tooltip" className="tooltip">
        {label}
      </span>
    </span>
  );
}

export type DataTableProps = {
  columns: readonly string[];
  rows: readonly (readonly ReactNode[])[];
  label: string;
};

export function Table({ columns, rows, label }: DataTableProps) {
  return (
    <div className="table-scroll" tabIndex={0} role="region" aria-label={label}>
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {row.map((cell, cellIndex) =>
                cellIndex === 0 ? (
                  <th key={cellIndex} scope="row">
                    {cell}
                  </th>
                ) : (
                  <td key={cellIndex}>{cell}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export const CompareTable = Table;

export function PricingCard({
  title,
  price,
  children,
}: {
  title: string;
  price: ReactNode;
  children: ReactNode;
}) {
  return (
    <article className="pricing-card">
      <h3>{title}</h3>
      <div className="price">{price}</div>
      {children}
    </article>
  );
}
