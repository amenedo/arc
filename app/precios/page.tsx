import { PageShell } from "@/components/layout/page-shell";
import { ActionLink, Cluster, FaqList, SwissSection } from "@/components/ui/system";
import { CalculatorPanel } from "@/components/product/interactive";
import { getPage } from "@/data/inventory";
import { pricingQuestions } from "@/data/plans";
import { pageMetadata } from "@/lib/page-meta";

const page = getPage("/precios");
export const metadata = pageMetadata(page);
export default function PricingPage() {
  return (
    <PageShell page={{ ...page, title: "Coste y ahorro" }}>
      <SwissSection number="01" title="Compara el coste por tarea" label="Método">
        <p className="lede">
          Mide el coste de resolver la misma tarea con dos rutas. Ten en cuenta el volumen, los
          reintentos y el umbral de calidad. La diferencia es el ahorro de referencia.
        </p>
      </SwissSection>
      <SwissSection number="02" title="Edita los supuestos" label="Calculadora">
        <CalculatorPanel />
      </SwissSection>
      <SwissSection number="03" title="Preguntas sobre el coste" label="Preguntas frecuentes">
        <FaqList items={pricingQuestions} />
        <Cluster>
          <ActionLink href="/por-que-arc">Comparar formas de integrar</ActionLink>
          <ActionLink href="/modelos">Ver los niveles del catálogo</ActionLink>
        </Cluster>
      </SwissSection>
    </PageShell>
  );
}
