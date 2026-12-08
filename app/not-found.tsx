import { ActionLink, Cluster, Frame } from "@/components/ui/system";

import { SearchTrigger } from "@/components/layout/header";

export default function NotFound() {
  return (
    <main className="missing-page" id="contenido" tabIndex={-1}>
      <Frame>
        <h1>
          404<span>.</span>
        </h1>
        <p>No encontramos esa página.</p>
        <Cluster>
          <ActionLink href="/">Volver al inicio</ActionLink>
          <ActionLink href="/docs">Documentación</ActionLink>
          <ActionLink href="/mapa-del-sitio">Mapa del sitio</ActionLink>
          <SearchTrigger className="swiss-button button-outline" />
        </Cluster>
      </Frame>
    </main>
  );
}
