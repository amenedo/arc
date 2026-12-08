import { PageShell } from "@/components/layout/page-shell";
import { GrokExtraction } from "@/components/product/grok-extraction";
import { PlaygroundPanel } from "@/components/product/playground-panel";
import { ActionLink, Cluster, Prose, SwissSection } from "@/components/ui/system";
import { extractionExamples } from "@/data/grok-extraction";
import { getPage } from "@/data/inventory";
import { extractWithGrok } from "@/lib/grok-extraction";
import { pageMetadata } from "@/lib/page-meta";

const page = getPage("/playground");
export const metadata = pageMetadata(page);
export const dynamic = "force-static";

async function loadGrokResults() {
  const apiKey = process.env.XAI_API_KEY?.trim();
  const model = process.env.XAI_MODEL?.trim();
  if (!apiKey || !model || process.env.ARC_EXPORT_BUILD === "1") return null;

  return Promise.all(
    extractionExamples.map(async ({ id, text }) => {
      try {
        return { id, response: await extractWithGrok(text, { apiKey, model }) };
      } catch {
        console.warn(`[arc.][grok] No se pudo obtener el caso ${id}.`);
        return { id, response: null };
      }
    }),
  );
}

export default async function PlaygroundPage() {
  const grokResults = await loadGrokResults();
  return (
    <PageShell page={page}>
      <SwissSection number="01" title="Extrae campos de un pedido con Grok" label="Salida JSON">
        <GrokExtraction results={grokResults} />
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
