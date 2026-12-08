export const levels = ["Pequeño", "Medio", "Avanzado"] as const;
export const capabilities = ["Texto", "Visión", "Herramientas", "Contexto largo"] as const;
export const providerRegistry = {
  openai: {
    name: "OpenAI",
    note: "Familias para texto, herramientas y trabajo con imágenes según la variante y la política del equipo.",
  },
  anthropic: {
    name: "Anthropic",
    note: "Familia para tareas de texto, revisión de documentos y análisis con variantes multimodales.",
  },
  google: {
    name: "Google",
    note: "Familias para procesamiento de texto y entradas multimodales. La selección dependerá de cada variante.",
  },
  meta: {
    name: "Meta",
    note: "Familia de pesos abiertos. Cada despliegue necesitaría validar capacidades, licencia y límites de contexto.",
  },
  mistral: {
    name: "Mistral",
    note: "Familia que contempla variantes de pesos abiertos. La política de uso dependerá del despliegue.",
  },
  qwen: {
    name: "Qwen",
    note: "Familia con variantes de pesos abiertos para texto. Las capacidades se validarían por variante y por despliegue.",
  },
} as const;

export type Provider = keyof typeof providerRegistry;
export type Model = {
  family: string;
  provider: Provider;
  level: (typeof levels)[number];
  type: "Abierto" | "Cerrado";
  capabilities: readonly (typeof capabilities)[number][];
};
export const providers = Object.keys(providerRegistry) as Provider[];
export const models: readonly Model[] = [
  {
    family: "GPT mini",
    provider: "openai",
    level: "Pequeño",
    type: "Cerrado",
    capabilities: ["Texto", "Herramientas"],
  },
  {
    family: "GPT",
    provider: "openai",
    level: "Avanzado",
    type: "Cerrado",
    capabilities: ["Texto", "Visión", "Herramientas"],
  },
  {
    family: "Claude Sonnet",
    provider: "anthropic",
    level: "Medio",
    type: "Cerrado",
    capabilities: ["Texto", "Visión", "Contexto largo"],
  },
  {
    family: "Claude Opus",
    provider: "anthropic",
    level: "Avanzado",
    type: "Cerrado",
    capabilities: ["Texto", "Herramientas", "Contexto largo"],
  },
  {
    family: "Gemini Flash",
    provider: "google",
    level: "Pequeño",
    type: "Cerrado",
    capabilities: ["Texto", "Visión", "Contexto largo"],
  },
  {
    family: "Gemini Pro",
    provider: "google",
    level: "Avanzado",
    type: "Cerrado",
    capabilities: ["Texto", "Visión", "Herramientas", "Contexto largo"],
  },
  { family: "Llama", provider: "meta", level: "Medio", type: "Abierto", capabilities: ["Texto"] },
  {
    family: "Mistral Small",
    provider: "mistral",
    level: "Pequeño",
    type: "Abierto",
    capabilities: ["Texto", "Herramientas"],
  },
  { family: "Qwen", provider: "qwen", level: "Medio", type: "Abierto", capabilities: ["Texto"] },
];
export const relativeCost = { Pequeño: "Bajo", Medio: "Medio", Avanzado: "Alto" } as const;
export const contextWindow = "Varía según la versión";
