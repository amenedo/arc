export const examples = [
  {
    title: "Clasificación",
    prompt: "Clasifica el mensaje de prueba como envío, factura u otro: ¿Dónde veo mi pedido?",
    task: "Etiqueta de una lista cerrada",
    reply: "envío",
    level: 0,
  },
  {
    title: "Resumen",
    prompt:
      "Resume las decisiones de una reunión ficticia sobre documentación, soporte e integración.",
    task: "Resumen breve con temas definidos",
    reply:
      "La reunión de ejemplo deja tres acciones: revisar la documentación, ordenar las consultas de soporte y probar la integración en un entorno local.",
    level: 1,
  },
  {
    title: "Análisis",
    prompt:
      "Compara dos propuestas ficticias de arquitectura, explica sus riesgos y decide qué validar primero.",
    task: "Comparación de criterios y riesgos",
    reply:
      "Evalúa primero los puntos que pueden invalidar una propuesta: las restricciones de datos y el coste de los reintentos. Después compara la complejidad de cada integración.",
    level: 2,
  },
] as const;
export const policies = [
  ["lowest_cost", "Más barato"],
  ["balanced", "Equilibrado"],
  ["quality", "Mejor calidad"],
] as const;

export type Policy = (typeof policies)[number][0];
export const simulatedModels = ["Modelo pequeño", "Modelo medio", "Modelo avanzado"] as const;
export const simulatedCost = ["Bajo", "Medio", "Alto"] as const;

export function simulate(prompt: string, policy: Policy) {
  const match = examples.find((example) => example.prompt === prompt);
  const words = prompt.trim().split(/\s+/).length;
  const difficulty = match?.level ?? Math.min(2, Math.floor(words / 12));
  const index =
    policy === "quality" ? 2 : policy === "lowest_cost" ? Math.max(0, difficulty - 1) : difficulty;
  const model = simulatedModels[index];
  const request = {
    model: "arc-auto",
    messages: [{ role: "user", content: prompt }],
    routing: { policy },
  };
  const reply =
    match?.reply ??
    "Esta simulación solo estima una ruta. Prueba uno de los ejemplos para ver una respuesta de ejemplo asociada a la tarea.";
  const response = {
    id: "demo_001",
    object: "chat.completion",
    model,
    choices: [{ index: 0, message: { role: "assistant", content: reply }, finish_reason: "stop" }],
    routing: {
      selected_model: model,
      task: match?.task ?? "Longitud aproximada del ejemplo",
      relative_cost: simulatedCost[index],
      estimated_cost: null,
      status: "illustrative",
    },
  };
  return { request, response, reply, index };
}
