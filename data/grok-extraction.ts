import { z } from "zod";

export const extractionSchema = z.strictObject({
  producto: z.string(),
  cantidad: z.number().int().positive(),
  fecha_entrega: z.iso.date().nullable(),
});

export type Extraction = z.infer<typeof extractionSchema>;

export const extractionExamples = [
  {
    id: "fecha",
    label: "Pedido con fecha",
    text: "Necesitamos doce filtros de repuesto. Entrega el 15 de enero de 2027.",
    expected: { producto: "filtros de repuesto", cantidad: 12, fecha_entrega: "2027-01-15" },
  },
  {
    id: "sin-fecha",
    label: "Pedido sin fecha",
    text: "Por favor, enviad tres cajas de tornillos. Confirmaremos la fecha más adelante.",
    expected: { producto: "cajas de tornillos", cantidad: 3, fecha_entrega: null },
  },
  {
    id: "rectificacion",
    label: "Cantidad corregida",
    text: "Cambia el pedido de cinco adaptadores USB a siete. Entrega el 2 de febrero de 2027.",
    expected: { producto: "adaptadores USB", cantidad: 7, fecha_entrega: "2027-02-02" },
  },
] as const satisfies readonly {
  id: string;
  label: string;
  text: string;
  expected: Extraction;
}[];

export const grokExtractionRoute = {
  provider: "Grok (xAI)",
  reason:
    "La política de esta demo dirige a Grok las tareas de extracción que requieren un esquema JSON.",
};
