"use client";

import { ActionLink, Frame } from "@/components/ui/system";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main id="contenido" tabIndex={-1}>
      <Frame className="system-page">
        <h1>Algo se ha interrumpido</h1>
        <p>Vuelve a intentar cargar la página.</p>
        <button className="swiss-button button-primary" type="button" onClick={reset}>
          Reintentar
        </button>
        <ActionLink href="/">Inicio</ActionLink>
      </Frame>
    </main>
  );
}
