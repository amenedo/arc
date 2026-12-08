import { PageShell } from "@/components/layout/page-shell";
import { BlogList } from "@/components/product/blog-list";
import { SwissSection } from "@/components/ui/system";
import { articles, getPage } from "@/data/inventory";
import { pageMetadata } from "@/lib/page-meta";
import { Icon } from "@/components/brand/icon";

const page = getPage("/blog");
export const metadata = pageMetadata(page);
export default function BlogPage() {
  return (
    <PageShell page={page}>
      <SwissSection number="01" title="Notas de diseño" label="Artículos">
        <BlogList entries={articles} />
        <a className="swiss-button button-outline" href="/blog/rss.xml">
          <Icon name="rss" size={17} />
          Suscribirse por RSS
        </a>
      </SwissSection>
    </PageShell>
  );
}
