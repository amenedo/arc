export const site = {
  name: "arc.",
  slogan: "Cada petición, al modelo justo.",
  staticHosting: process.env.NEXT_PUBLIC_ARC_STATIC_SITE === "1",
  analyticsEnabled: process.env.NEXT_PUBLIC_ARC_ANALYTICS === "1",
  url: process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "") || "https://arc.example",
  description:
    "Enrutamiento de modelos de IA por tarea. Explora el simulador, el catálogo y la referencia de la API de arc.",
  locale: "es-ES",
} as const;

export type PageInfo = {
  path: string;
  title: string;
  description: string;
  section: string;
  number: string;
};
