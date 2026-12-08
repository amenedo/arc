import { LegalShell } from "@/components/layout/legal-shell";
import { CookiePreferencesButton } from "@/components/layout/cookie-banner";
import { Placeholder, Table } from "@/components/ui/system";
import { getPage } from "@/data/inventory";
import { cookiesTable, legalSources } from "@/data/legal";
import { pageMetadata } from "@/lib/page-meta";

const page = getPage("/cookies");
export const metadata = pageMetadata(page);
export default function CookiesPage() {
  const rows = cookiesTable.map(([name, type, purpose, duration]) => [
    name,
    type,
    purpose,
    duration.startsWith("[") ? <Placeholder key="duration">{duration}</Placeholder> : duration,
  ]);
  return (
    <LegalShell
      page={page}
      sources={[legalSources[2], legalSources[3]]}
      chapters={[
        [
          "Almacenamiento técnico",
          "Este sitio guarda la preferencia de tema y la elección de cookies mediante almacenamiento local. Los valores quedan en este navegador. La configuración actual no carga scripts de analítica.",
        ],
        [
          "Inventario",
          <Table
            key="table"
            label="Inventario de almacenamiento y cookies"
            columns={["Nombre", "Tipo", "Finalidad", "Duración"]}
            rows={rows}
          />,
        ],
        [
          "Consentimiento",
          "Si se configurara analítica, solo se cargaría después de una aceptación expresa. El banner permite aceptar, rechazar o configurar con el mismo nivel de acceso. Rechazar las finalidades opcionales conserva las funciones técnicas.",
        ],
        [
          "Cambiar o retirar la elección",
          <div key="preferences">
            <p>
              Abre las preferencias en cualquier momento. También puedes borrar el almacenamiento de
              este sitio desde los ajustes del navegador.
            </p>
            <CookiePreferencesButton />
          </div>,
        ],
      ]}
    />
  );
}
