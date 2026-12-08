import { PageShell } from "@/components/layout/page-shell";
import { ActionLink, Cluster, CompareTable, Prose, SwissSection } from "@/components/ui/system";
import { getPage } from "@/data/inventory";
import { comparison } from "@/data/product";
import { pageMetadata } from "@/lib/page-meta";

const page = getPage("/por-que-arc");
export const metadata = pageMetadata(page);
export default function ComparePage() {
  return (
    <PageShell page={page}>
      <SwissSection number="01" title="Cuatro formas de integrar modelos" label="Comparación">
        <CompareTable
          label="Comparación cualitativa de alternativas"
          columns={["Criterio", "Proveedor directo", "Un solo modelo", "Enrutador propio", "arc."]}
          rows={comparison}
        />
      </SwissSection>
      <SwissSection number="02" title="Qué criterio pesa más" label="Decisión">
        <Prose>
          <p>
            Para un conjunto homogéneo de tareas, la integración con un solo modelo reduce la
            configuración. Las rutas propias dan más control cuando un equipo ya mantiene una capa
            interna de políticas. Un enrutador compartido puede ayudar cuando hay tareas distintas y
            un coste de integración creciente.
          </p>
          <p>
            Trata esta tabla como punto de partida. Define capacidades obligatorias, un conjunto de
            pruebas y una referencia de coste antes de evaluar una opción.
          </p>
        </Prose>
        <Cluster>
          <ActionLink href="/precios">Medir costes por tarea</ActionLink>
          <ActionLink href="/producto">Ver cómo funciona el enrutador</ActionLink>
        </Cluster>
      </SwissSection>
    </PageShell>
  );
}
