import type { ReactNode } from "react";
import Link from "next/link";
import { Icon } from "@/components/brand/icon";
import { Breadcrumbs } from "./breadcrumbs";
import { RelatedLinks } from "./page-shell";
import { SearchTrigger } from "./header";
import { TableOfContents } from "./table-of-contents";
import { Display, Frame, Prose, SectionLabel } from "@/components/ui/system";
import { docs, getPage, inventory } from "@/data/inventory";
import { relatedFor } from "@/data/relations";
import type { PageInfo } from "@/data/site";

function SideNav({ current }: { current: string }) {
  const title = "Documentación";
  return (
    <nav className="docs-side-nav" aria-label="Páginas de documentación">
      <Link
        href="/docs"
        className="docs-sidebar-title"
        aria-current={current === "/docs" ? "page" : undefined}
      >
        {title}
      </Link>
      <SearchTrigger className="swiss-button button-outline docs-search" />
      {["Guía", "API"].map((tag) => (
        <div key={tag} className="docs-nav-group">
          <p>{tag}</p>
          <ul>
            {docs
              .filter(({ meta }) => meta.tags.includes(tag))
              .map(({ path, meta }) => (
                <li key={path}>
                  <Link href={path} aria-current={current === path ? "page" : undefined}>
                    {meta.title}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function Pagination({ current }: { current: string }) {
  const index = docs.findIndex(({ path }) => path === current);
  if (index < 0) return null;
  const previous = docs[index - 1] ? getPage(docs[index - 1].path) : getPage("/docs");
  const next = docs[index + 1] && getPage(docs[index + 1].path);
  return (
    <nav aria-label="Anterior y siguiente" className="docs-pagination">
      <Link href={previous.path}>
        <small>Anterior</small>
        <span>{previous.title}</span>
      </Link>
      {next && (
        <Link href={next.path}>
          <small>Siguiente</small>
          <span>
            {next.title}
            <Icon name="arrow" size={16} />
          </span>
        </Link>
      )}
    </nav>
  );
}

export function DocsShell({
  page,
  headings = [],
  children,
}: {
  page: PageInfo;
  headings?: readonly { id: string; title: string }[];
  children: ReactNode;
}) {
  const trail = page.path === "/docs" ? [page] : [getPage("/docs"), page];
  return (
    <main className="docs-page" id="contenido" tabIndex={-1}>
      <Frame>
        <Breadcrumbs trail={trail} />
      </Frame>
      <Frame className="docs-grid">
        <div className="docs-side-desktop">
          <SideNav current={page.path} />
        </div>
        <details className="docs-side-mobile">
          <summary>Índice de documentación</summary>
          <SideNav current={page.path} />
        </details>
        <article className="docs-article">
          <header>
            <SectionLabel number={page.number}>Documentación</SectionLabel>
            <Display>{page.title}</Display>
            <p className="lede">{page.description}</p>
          </header>
          <TableOfContents headings={headings} className="docs-toc-mobile" />
          <Prose>{children}</Prose>
          <Pagination current={page.path} />
        </article>
        <TableOfContents headings={headings} className="docs-toc-desktop" />
      </Frame>
      <RelatedLinks links={relatedFor(page, inventory)} />
    </main>
  );
}
