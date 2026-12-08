import Link from "next/link";
import { site } from "@/data/site";
import { jsonLd } from "@/lib/page-meta";

export type Crumb = { title: string; path: string };

export function Breadcrumbs({ trail }: { trail: readonly Crumb[] }) {
  const items = [{ title: "Inicio", path: "/" }, ...trail];
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(({ path, title }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: title,
      item: new URL(path, site.url).href,
    })),
  };
  return (
    <nav className="breadcrumb" aria-label="Ruta de navegación">
      <ol>
        {items.map(({ title, path }, index) => (
          <li key={path}>
            {index === items.length - 1 ? (
              <span aria-current="page">{title}</span>
            ) : (
              <Link href={path}>{title}</Link>
            )}
          </li>
        ))}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(data) }} />
    </nav>
  );
}
