import { pageGroups } from "./navigation.ts";
import { providerRegistry, providers } from "./models.ts";
import { contentEntries } from "./generated/content.ts";
import type { PageInfo } from "./site.ts";

export const docs = contentEntries.filter((entry) => entry.kind === "docs");
export const articles = contentEntries.filter((entry) => entry.kind === "blog");
const docsRoot: PageInfo = {
  path: "/docs",
  title: "Documentación",
  description: "Guías y referencia de la API de arc.",
  section: "Desarrolladores",
  number: "01",
};
export const inventory: readonly PageInfo[] = [
  ...pageGroups.filter(
    ({ path }) => path !== "/docs" && !docs.some((entry) => entry.path === path),
  ),
  docsRoot,
  ...providers.map((provider, index) => ({
    path: `/modelos/${provider}`,
    title: providerRegistry[provider].name,
    description: providerRegistry[provider].note,
    section: "Producto",
    number: String(index + 1).padStart(2, "0"),
  })),
  ...contentEntries.map((entry) => ({
    path: entry.path,
    title: entry.meta.title,
    description: entry.meta.description,
    section: entry.kind === "docs" ? "Desarrolladores" : "Recursos",
    number: String(entry.meta.order).padStart(2, "0"),
  })),
];

export function getPage(path: string) {
  const page = inventory.find((entry) => entry.path === path);
  if (!page) throw new Error(`Ruta no inventariada: ${path}`);
  return page;
}
