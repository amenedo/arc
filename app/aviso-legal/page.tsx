import Link from "next/link";
import { LegalShell } from "@/components/layout/legal-shell";
import { DraftNotice, Placeholder } from "@/components/ui/system";
import { getPage } from "@/data/inventory";
import { legalSources } from "@/data/legal";
import { legal } from "@/data/legal-placeholders";
import { pageMetadata } from "@/lib/page-meta";

const page = getPage("/aviso-legal");
export const metadata = pageMetadata(page);
export default function LegalNoticePage() {
  return (
    <LegalShell
      page={page}
      sources={[legalSources[2]]}
      chapters={[
        [
          "Estado del servicio",
          <div key="disponibilidad">
            <DraftNotice />
            <p>
              La API, las rutas, los planes y los importes son material de referencia. El simulador
              funciona en el navegador y no envía peticiones a proveedores de modelos. La
              publicación del sitio informativo no abre el acceso al servicio.
            </p>
          </div>,
        ],
        [
          "Datos de identificación",
          <p key="id">
            Datos registrales, cuando correspondan: <Placeholder>{legal.registry}</Placeholder>.
          </p>,
        ],
        [
          "Actividad",
          "arc. explora cómo asignar cada petición a un modelo según la tarea, sus restricciones y el coste.",
        ],
        [
          "Comunicaciones",
          <p key="contact">
            Consulta la <Link href="/privacidad">política de privacidad</Link> para el ejercicio de
            derechos y la sección de contacto para recursos del proyecto.
          </p>,
        ],
        [
          "Información del sitio",
          <p key="links">
            Puedes consultar los <Link href="/terminos">términos de uso</Link>, la{" "}
            <Link href="/privacidad">política de privacidad</Link> y las{" "}
            <Link href="/cookies">preferencias y funciones de cookies</Link>.
          </p>,
        ],
      ]}
    />
  );
}
