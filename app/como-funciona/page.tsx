import { PageShell } from "@/components/layout/page-shell";
import { ActionLink, Cluster, Prose, SwissSection, Table } from "@/components/ui/system";
import { Flow, IndexRows } from "@/components/product/content";
import { getPage } from "@/data/inventory";
import { limitations, steps } from "@/data/product";
import { pageMetadata } from "@/lib/page-meta";

const page = getPage("/como-funciona");
export const metadata = pageMetadata(page);
export default function HowPage() {
  return (
    <PageShell page={page}>
      <SwissSection number="01" title="Cinco pasos hasta la respuesta" label="Flujo">
        <Flow />
        <IndexRows rows={steps} />
      </SwissSection>
      <SwissSection number="02" title="Una decisión explicada" label="Ejemplo">
        <div className="stack">
          <p>«¿Dónde veo el estado de mi pedido de prueba?»</p>
          <Table
            label="Decisión de ejemplo"
            columns={["Señal", "Interpretación"]}
            rows={[
              ["Formato", "Etiqueta de una lista cerrada"],
              ["Restricciones", "Texto, sin herramientas externas"],
              ["Selección", "Modelo pequeño"],
              ["Coste relativo", "Bajo, dentro del ejemplo"],
            ]}
          />
          <ActionLink href="/playground">Cambiar la política en el playground</ActionLink>
        </div>
      </SwissSection>
      <SwissSection number="03" title="Qué no hace arc." label="Límites">
        <Prose>
          <ul>
            {limitations.map((limit) => (
              <li key={limit}>{limit}</li>
            ))}
          </ul>
        </Prose>
        <Cluster>
          <ActionLink href="/docs/enrutamiento">Leer políticas y respaldo</ActionLink>
          <ActionLink href="/seguridad">Revisar los controles</ActionLink>
        </Cluster>
      </SwissSection>
    </PageShell>
  );
}
