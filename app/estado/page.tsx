import { PageShell } from "@/components/layout/page-shell";
import { ActionLink, Cluster, SwissSection, Table } from "@/components/ui/system";
import { getPage } from "@/data/inventory";
import { status } from "@/data/status";
import { pageMetadata } from "@/lib/page-meta";

const page = getPage("/estado");
export const metadata = pageMetadata(page);
export default function StatusPage() {
  return (
    <PageShell page={{ ...page, title: "Recursos del sitio" }}>
      <SwissSection number="01" title="Qué puedes consultar" label="Accesos">
        <Table label="Recursos de arc." columns={["Recurso", "Qué incluye"]} rows={status} />
        <Cluster>
          <ActionLink href="/playground">Abrir el simulador</ActionLink>
          <ActionLink href="/docs">Leer la documentación</ActionLink>
          <ActionLink href="/aviso-legal">Aviso legal</ActionLink>
        </Cluster>
      </SwissSection>
    </PageShell>
  );
}
