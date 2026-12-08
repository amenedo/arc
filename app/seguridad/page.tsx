import { PageShell } from "@/components/layout/page-shell";
import { IndexRows } from "@/components/product/content";
import { ActionLink, Cluster, Placeholder, SwissSection } from "@/components/ui/system";
import { getPage } from "@/data/inventory";
import { legal } from "@/data/legal-placeholders";
import { securityPractices } from "@/data/product";
import { pageMetadata } from "@/lib/page-meta";

const page = getPage("/seguridad");
export const metadata = pageMetadata(page);
export default function SecurityPage() {
  return (
    <PageShell page={page}>
      <SwissSection number="01" title="Claves y datos" label="Prácticas">
        <IndexRows rows={securityPractices} />
      </SwissSection>
      <SwissSection number="02" title="Información de privacidad" label="Tratamiento">
        <IndexRows
          rows={[
            ["Conservación", <Placeholder key="retention">{legal.retention}</Placeholder>],
            ["Subencargados", <Placeholder key="processors">{legal.processors}</Placeholder>],
            ["Transferencias", <Placeholder key="transfers">{legal.transfers}</Placeholder>],
            ["Contacto de seguridad", <Placeholder key="email">{legal.email}</Placeholder>],
          ]}
        />
        <Cluster>
          <ActionLink href="/privacidad">Leer privacidad</ActionLink>
          <ActionLink href="/docs/autenticacion">Consultar autenticación</ActionLink>
        </Cluster>
      </SwissSection>
    </PageShell>
  );
}
