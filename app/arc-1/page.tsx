import { PageShell } from "@/components/layout/page-shell";
import { IndexRows } from "@/components/product/content";
import { ActionLink, Cluster, Prose, SwissSection } from "@/components/ui/system";
import { WaitlistForm } from "@/components/ui/waitlist-form";
import { company } from "@/data/company";
import { getPage } from "@/data/inventory";
import { pageMetadata } from "@/lib/page-meta";

const page = getPage("/arc-1");
export const metadata = pageMetadata(page);
export default function ArcOnePage() {
  return (
    <PageShell
      page={{
        ...page,
        description:
          "Cómo coordinar varios modelos para resolver una tarea y reunir sus aportaciones en una respuesta.",
      }}
    >
      <SwissSection
        number="01"
        title="Una respuesta coordinada"
        label="Arquitectura"
        tone="inverse"
      >
        <Prose>
          <p>
            El objetivo de Arc 1 es resolver tareas con poca carga de cómputo y mantener un coste
            bajo. Distribuiría el trabajo entre modelos especializados y reuniría sus resultados en
            una respuesta única.
          </p>
          <p>
            Las señales de enrutamiento, como dificultad estimada, capacidades requeridas y
            reintentos, orientarían el diseño. El tratamiento de los datos quedará sujeto a las
            políticas que se aprueben para un servicio real.
          </p>
        </Prose>
        <Cluster>
          <ActionLink href="/producto">Conocer el enrutador</ActionLink>
          <ActionLink href="/seguridad">Leer el diseño de seguridad</ActionLink>
        </Cluster>
      </SwissSection>
      <SwissSection number="02" title="Principios del modelo" label="Diseño">
        <IndexRows rows={company.arcOne} />
      </SwissSection>
      <SwissSection number="03" title="Recibe novedades" label="Noticias">
        <WaitlistForm />
      </SwissSection>
    </PageShell>
  );
}
