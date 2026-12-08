import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/page-shell";
import { IndexRows } from "@/components/product/content";
import { CodePanel } from "@/components/product/interactive";
import { ActionLink, Cluster, Prose, SwissSection } from "@/components/ui/system";
import { getPage } from "@/data/inventory";
import { useCases } from "@/data/use-cases";
import { pageMetadata } from "@/lib/page-meta";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return useCases.map(({ slug }) => ({ slug }));
}
async function scenario(params: Props["params"]) {
  const { slug } = await params;
  return useCases.find((item) => item.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  return pageMetadata(getPage(`/casos-de-uso/${(await scenario(params)).slug}`));
}
export default async function CasePage({ params }: Props) {
  const item = await scenario(params);
  const page = getPage(`/casos-de-uso/${item.slug}`);
  return (
    <PageShell
      page={{ ...page, title: item.title, description: item.description }}
      trail={[getPage("/casos-de-uso")]}
    >
      <SwissSection number="01" title="El problema" label="Escenario hipotético">
        <Prose>
          <p>{item.problem}</p>
        </Prose>
      </SwissSection>
      <SwissSection number="02" title="Cómo se repartirían las tareas" label="Política de ejemplo">
        <IndexRows
          rows={[
            ["Modelo pequeño", item.small],
            ["Modelo avanzado", item.advanced],
          ]}
        />
      </SwissSection>
      <SwissSection number="03" title="Ejemplo de integración" label="Código">
        <CodePanel prompt={item.prompt} />
      </SwissSection>
      <SwissSection number="04" title="Comprueba el resultado" label="Evaluación">
        <p className="lede">{item.check}</p>
        <Cluster>
          <ActionLink href="/docs/enrutamiento">Definir una política</ActionLink>
          <ActionLink href="/modelos">Consultar capacidades</ActionLink>
        </Cluster>
      </SwissSection>
    </PageShell>
  );
}
