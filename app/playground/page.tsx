import { PageShell } from "@/components/layout/page-shell";
import { GrokExtraction } from "@/components/product/grok-extraction";
import { PlaygroundPanel } from "@/components/product/playground-panel";
import { ActionLink, Cluster, Prose, SwissSection } from "@/components/ui/system";
import { getPage } from "@/data/inventory";
import { pageMetadata } from "@/lib/page-meta";

const page = getPage("/playground");
export const metadata = pageMetadata(page);
export default function PlaygroundPage() {
  return (
    <PageShell page={page}>
      <SwissSection number="01" title="Extrae campos de un pedido con Grok" label="Salida JSON">
        <GrokExtraction />
      </SwissSection>
      <SwissSection number="02" title="Simula una petición" label="Demostración">
        <PlaygroundPanel />
      </SwissSection>
      <SwissSection number="03" title="Cómo leer la simulación" label="Criterios">
        <Prose>
          <p>
            El navegador estima una ruta a partir de la política y el ejemplo. Cada escenario
            preparado tiene una salida fija. Si escribes otro texto, obtienes una estimación simple
            de ruta.
          </p>
          <p>
            Utiliza datos ficticios. El JSON muestra los campos de la petición y la respuesta, junto
            con el nivel de coste.
          </p>
        </Prose>
        <Cluster>
          <ActionLink href="/docs/api/chat-completions">Consultar los campos</ActionLink>
          <ActionLink href="/como-funciona">Ver el flujo completo</ActionLink>
        </Cluster>
      </SwissSection>
    </PageShell>
  );
}
