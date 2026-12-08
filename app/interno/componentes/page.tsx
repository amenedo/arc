import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Accordion,
  ActionLink,
  Callout,
  DraftNotice,
  Frame,
  Placeholder,
  Stat,
  Table,
  Tag,
  Tooltip,
} from "@/components/ui/system";
import { Tabs } from "@/components/ui/tabs";
import { Checkbox, Slider, Switch } from "@/components/ui/controls";

export const metadata: Metadata = {
  title: "Componentes | arc.",
  robots: { index: false, follow: false },
};

export default function ComponentsPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  return (
    <main id="contenido" tabIndex={-1}>
      <Frame className="system-page stack">
        <h1>Biblioteca de componentes</h1>
        <DraftNotice />
        <ActionLink href="/brand">Manual de marca</ActionLink>
        <Tag>Etiqueta</Tag>
        <Callout>Ejemplo de aviso informativo</Callout>
        <Stat label="Contexto">
          <Placeholder>[dato pendiente]</Placeholder>
        </Stat>
        <Accordion
          items={[
            { question: "¿Cómo se abre?", answer: "Pulsa el encabezado con teclado o ratón." },
          ]}
        />
        <Tabs
          label="Ejemplo de pestañas"
          items={[
            { title: "Primera", content: "Panel uno" },
            { title: "Segunda", content: "Panel dos" },
          ]}
        />
        <Tooltip label="Ayuda del componente">Ayuda</Tooltip>
        <Table
          label="Ejemplo de tabla"
          columns={["Tarea", "Modelo"]}
          rows={[["Clasificación", "Pequeño"]]}
        />
        <label className="checkbox-line">
          <Checkbox />
          Casilla
        </label>
        <label className="checkbox-line">
          <Switch />
          Interruptor
        </label>
        <label>
          Rango <Slider defaultValue={20} />
        </label>
      </Frame>
    </main>
  );
}
