import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/page-shell";
import { ActionLink, Cluster, Placeholder, SwissSection, Table } from "@/components/ui/system";
import { getPage } from "@/data/inventory";
import { contextWindow, models, providers, relativeCost, type Provider } from "@/data/models";
import { pageMetadata } from "@/lib/page-meta";

type Props = { params: Promise<{ proveedor: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return providers.map((proveedor) => ({ proveedor }));
}
async function providerFrom(params: Props["params"]) {
  const { proveedor } = await params;
  if (!providers.some((id) => id === proveedor)) notFound();
  return proveedor as Provider;
}
export async function generateMetadata({ params }: Props) {
  return pageMetadata(getPage(`/modelos/${await providerFrom(params)}`));
}
export default async function ProviderPage({ params }: Props) {
  const provider = await providerFrom(params);
  const page = getPage(`/modelos/${provider}`);
  const rows = models
    .filter((model) => model.provider === provider)
    .map((model) => [
      model.family,
      model.level,
      model.type,
      model.capabilities.join(", "),
      relativeCost[model.level],
      <Placeholder key="context">{contextWindow}</Placeholder>,
    ]);
  return (
    <PageShell page={page} trail={[getPage("/modelos")]}>
      <SwissSection number="01" title="Familias de modelos" label="Catálogo">
        <Table
          label={`Familias de ${page.title}`}
          columns={["Familia", "Nivel", "Tipo", "Capacidades", "Coste relativo", "Contexto"]}
          rows={rows}
        />
      </SwissSection>
      <SwissSection number="02" title="Evalúa la ruta para tu tarea" label="Criterios">
        <p className="lede">
          Empieza por las capacidades obligatorias y comprueba restricciones de despliegue, datos y
          latencia. Mantén una ruta alternativa para las tareas que puedan completarse con otra
          familia.
        </p>
        <Cluster>
          <ActionLink href="/modelos">Catálogo completo</ActionLink>
          <ActionLink href="/docs/enrutamiento">Políticas de selección</ActionLink>
          <ActionLink href="/playground">Simular decisión</ActionLink>
        </Cluster>
      </SwissSection>
    </PageShell>
  );
}
