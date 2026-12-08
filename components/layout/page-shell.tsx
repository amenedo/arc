import type { ReactNode } from "react";
import Link from "next/link";
import type { PageInfo } from "@/data/site";
import { inventory } from "@/data/inventory";
import { relatedFor } from "@/data/relations";
import { Breadcrumbs, type Crumb } from "./breadcrumbs";
import { Display, Frame, SectionLabel } from "@/components/ui/system";

export function RelatedLinks({ links }: { links: readonly PageInfo[] }) {
  return (
    <section className="related">
      <Frame>
        <h2>Sigue explorando</h2>
        <div className="related-grid">
          {links.map(({ path, title, description }) => (
            <Link key={path} href={path}>
              <span>{title}</span>
              <span className="sr-only">. {description}</span>
            </Link>
          ))}
        </div>
      </Frame>
    </section>
  );
}

export function PageShell({
  page,
  trail = [],
  links = relatedFor(page, inventory),
  children,
}: {
  page: PageInfo;
  trail?: readonly Crumb[];
  links?: readonly PageInfo[];
  children: ReactNode;
}) {
  return (
    <main id="contenido" tabIndex={-1} className="page-shell">
      <Frame>
        <Breadcrumbs trail={[...trail, page]} />
      </Frame>
      <Frame className="grid-system page-intro">
        <SectionLabel number={page.number}>{page.section}</SectionLabel>
        <div className="section-body">
          <Display>{page.title}</Display>
          <p className="lede">{page.description}</p>
        </div>
      </Frame>
      {children}
      {links?.length ? <RelatedLinks links={links} /> : null}
    </main>
  );
}
