import { PageShell } from "@/components/layout/page-shell";
import { IndexRows } from "@/components/product/content";
import { ActionLink, Cluster, SwissSection } from "@/components/ui/system";
import { company } from "@/data/company";
import { getPage } from "@/data/inventory";
import { pageMetadata } from "@/lib/page-meta";

const page = getPage("/empresa");
export const metadata = pageMetadata(page);
export default function CompanyPage() {
  return (
    <PageShell page={page}>
      <SwissSection number="01" title="Misión" label="Propósito">
        <p className="lede">{company.mission}</p>
      </SwissSection>
      <SwissSection number="02" title="Principios" label="Forma de trabajar">
        <IndexRows rows={company.values} />
        <p className="lede">{company.work}</p>
      </SwissSection>
      <SwissSection number="03" title="Prensa y marca" label="Recursos">
        <Cluster>
          <ActionLink href="/brand">Manual y archivos de marca</ActionLink>
          <ActionLink href="/contacto">Contacto de prensa</ActionLink>
        </Cluster>
      </SwissSection>
    </PageShell>
  );
}
