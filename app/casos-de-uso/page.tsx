import { PageShell } from "@/components/layout/page-shell";
import { LinkRows } from "@/components/product/content";
import { ActionLink, Cluster, SwissSection } from "@/components/ui/system";
import { getPage } from "@/data/inventory";
import { useCases } from "@/data/use-cases";
import { pageMetadata } from "@/lib/page-meta";

const page = getPage("/casos-de-uso");
export const metadata = pageMetadata(page);
export default function CasesPage() {
  return (
    <PageShell page={page}>
      <SwissSection number="01" title="Escenarios hipotéticos" label="Aplicaciones">
        <p className="lede">
          Cada escenario separa tareas sencillas, casos de mayor dificultad y un criterio para
          comprobar el resultado.
        </p>
        <LinkRows entries={useCases.map((item) => getPage(`/casos-de-uso/${item.slug}`))} />
      </SwissSection>
      <SwissSection number="02" title="Prueba una tarea sintética" label="Demostración">
        <Cluster>
          <ActionLink href="/playground">Abrir el playground</ActionLink>
          <ActionLink href="/docs/inicio-rapido">Leer el inicio rápido</ActionLink>
        </Cluster>
      </SwissSection>
    </PageShell>
  );
}
