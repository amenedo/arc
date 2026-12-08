import { PageShell } from "@/components/layout/page-shell";
import { LinkRows } from "@/components/product/content";
import { SwissSection } from "@/components/ui/system";
import { getPage, inventory } from "@/data/inventory";
import { pageMetadata } from "@/lib/page-meta";

const page = getPage("/mapa-del-sitio");
export const metadata = pageMetadata(page);
export default function SitemapPage() {
  const sections = [...new Set(inventory.map((entry) => entry.section))];
  return (
    <PageShell page={page}>
      {sections.map((section, index) => (
        <SwissSection key={section} number={String(index + 1).padStart(2, "0")} title={section}>
          <LinkRows entries={inventory.filter((entry) => entry.section === section)} />
        </SwissSection>
      ))}
    </PageShell>
  );
}
