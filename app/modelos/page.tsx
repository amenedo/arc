import { PageShell } from "@/components/layout/page-shell";
import { ActionLink, Cluster, Prose, SwissSection } from "@/components/ui/system";
import { LinkRows } from "@/components/product/content";
import { ModelTable } from "@/components/product/model-table";
import { getPage } from "@/data/inventory";
import { providers } from "@/data/models";
import { pageMetadata } from "@/lib/page-meta";

const page = getPage("/modelos");
export const metadata = pageMetadata(page);
export default function ModelsPage() {
  return (
    <PageShell page={page}>
      <SwissSection number="01" title="Catálogo por familia" label="Familias y capacidades">
        <Prose>
          <p>
            El nivel orienta sobre el tipo de tarea. Las capacidades y las licencias varían entre
            versiones. «Abierto» identifica familias con variantes de pesos abiertos.
          </p>
        </Prose>
        <ModelTable />
      </SwissSection>
      <SwissSection number="02" title="Proveedores" label="Fichas">
        <LinkRows entries={providers.map((provider) => getPage(`/modelos/${provider}`))} />
        <Cluster>
          <ActionLink href="/docs/api/modelos">Ver el esquema del catálogo</ActionLink>
          <ActionLink href="/playground">Simular una ruta</ActionLink>
        </Cluster>
      </SwissSection>
    </PageShell>
  );
}
