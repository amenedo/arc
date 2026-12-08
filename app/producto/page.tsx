import { PageShell } from "@/components/layout/page-shell";
import { ActionLink, Cluster, SwissSection } from "@/components/ui/system";
import { WaitlistForm } from "@/components/ui/waitlist-form";
import { IndexRows } from "@/components/product/content";
import { Diagram } from "@/components/product/diagram";
import { getPage } from "@/data/inventory";
import { routerParts } from "@/data/product";
import { pageMetadata } from "@/lib/page-meta";

const page = getPage("/producto");
export const metadata = pageMetadata(page);
export default function ProductPage() {
  return (
    <PageShell page={page}>
      <SwissSection number="01" title="Una interfaz para tareas distintas." label="Enrutador">
        <div className="stack">
          <p className="lede">
            El enrutador recibe la petición, evalúa los modelos que pueden resolverla y añade a la
            respuesta la decisión de ruta.
          </p>
          <Diagram />
          <Cluster>
            <ActionLink href="/como-funciona">Ver las cinco etapas</ActionLink>
            <ActionLink href="/modelos">Consultar compatibilidad</ActionLink>
          </Cluster>
        </div>
      </SwissSection>
      <SwissSection number="02" title="Qué decide el enrutador" label="Arquitectura">
        <IndexRows rows={routerParts} />
      </SwissSection>
      <SwissSection number="03" title="De la prueba a la integración" label="Desarrollo">
        <div className="stack">
          <p className="lede">
            Reúne ejemplos representativos y fija el umbral que te permitiría aceptar una respuesta.
            La misma muestra sirve para estimar la comparación de coste.
          </p>
          <Cluster>
            <ActionLink href="/docs">Revisar el contrato de la API</ActionLink>
            <ActionLink href="/precios">Ver el modelo de precios</ActionLink>
          </Cluster>
        </div>
      </SwissSection>
      <SwissSection number="04" title="Recibe noticias de arc." label="Noticias">
        <WaitlistForm />
      </SwissSection>
    </PageShell>
  );
}
