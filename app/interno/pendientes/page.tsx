import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { pendingMarkers } from "@/data/generated/pending";
import { Frame, Placeholder, Table } from "@/components/ui/system";

export const metadata: Metadata = {
  title: "Marcadores pendientes | arc.",
  robots: { index: false, follow: false },
};
export default function PendingPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  const rows = pendingMarkers.map(({ marker, source, line, page }) => [
    <Placeholder key="marker">{marker}</Placeholder>,
    `${source}:${line}`,
    page ? (
      <Link key="page" href={page}>
        {page}
      </Link>
    ) : (
      "Contenido compartido"
    ),
  ]);
  return (
    <main id="contenido" tabIndex={-1}>
      <Frame className="system-page stack">
        <h1>Marcadores pendientes</h1>
        <p>{pendingMarkers.length} apariciones en el código y el contenido local.</p>
        <Table
          label="Inventario de marcadores"
          columns={["Marcador", "Origen", "Página"]}
          rows={rows}
        />
      </Frame>
    </main>
  );
}
