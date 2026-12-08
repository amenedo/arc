import { DocsShell } from "@/components/layout/docs-shell";
import { LinkRows } from "@/components/product/content";
import { Callout } from "@/components/ui/system";
import { docs, getPage } from "@/data/inventory";
import { pageMetadata } from "@/lib/page-meta";

const page = getPage("/docs");
export const metadata = pageMetadata(page);
const headings = [
  { id: "primeros-pasos", title: "Primeros pasos" },
  { id: "referencia", title: "Referencia" },
];

export default function DocsPage() {
  return (
    <DocsShell page={page} headings={headings}>
      <Callout>
        Explora los ejemplos con datos ficticios. El playground funciona en el navegador y no
        necesita claves.
      </Callout>
      <h2 id="primeros-pasos">Primeros pasos</h2>
      <LinkRows
        entries={docs
          .filter(({ meta }) => meta.tags.includes("Guía"))
          .map((entry) => getPage(entry.path))}
      />
      <h2 id="referencia">Referencia</h2>
      <LinkRows
        entries={docs
          .filter(({ meta }) => meta.tags.includes("API"))
          .map((entry) => getPage(entry.path))}
      />
    </DocsShell>
  );
}
