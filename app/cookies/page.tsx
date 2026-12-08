import { LegalShell } from "@/components/layout/legal-shell";
import { CookiePreferencesButton } from "@/components/layout/cookie-banner";
import { ExternalLink, Table } from "@/components/ui/system";
import { getPage } from "@/data/inventory";
import { cookiesTable, legalSources } from "@/data/legal";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/page-meta";

const page = getPage("/cookies");
export const metadata = pageMetadata(page);
export default function CookiesPage() {
  return (
    <LegalShell
      page={page}
      sources={[legalSources[2], legalSources[3]]}
      chapters={[
        [
          "Almacenamiento técnico",
          "El navegador conserva el tema que elijas y tu decisión sobre el almacenamiento opcional.",
        ],
        [
          "Inventario",
          <Table
            key="table"
            label="Inventario de almacenamiento y cookies"
            columns={["Nombre", "Tipo", "Finalidad", "Duración"]}
            rows={cookiesTable}
          />,
        ],
        ...(site.analyticsEnabled
          ? [
              [
                "Analítica opcional",
                <p key="analytics">
                  Si aceptas, Vercel Web Analytics mide las páginas visitadas y genera estadísticas
                  de audiencia sin instalar cookies de seguimiento. Puedes rechazar la medición
                  desde el aviso inicial y seguir usando el sitio.{" "}
                  <ExternalLink href="https://vercel.com/docs/analytics/privacy-policy">
                    Privacidad de Vercel Web Analytics
                  </ExternalLink>
                  .
                </p>,
              ] as const,
            ]
          : []),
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
