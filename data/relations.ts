import type { PageInfo } from "./site.ts";

const relations: Readonly<Record<string, readonly string[]>> = {
  "/": ["/producto", "/playground", "/docs", "/modelos"],
  "/producto": ["/como-funciona", "/modelos", "/docs", "/precios"],
  "/como-funciona": ["/playground", "/docs/enrutamiento", "/modelos", "/producto"],
  "/modelos": ["/como-funciona", "/casos-de-uso", "/docs/api/modelos", "/seguridad"],
  "/precios": ["/por-que-arc", "/producto", "/contacto", "/como-funciona"],
  "/arc-1": ["/producto", "/como-funciona", "/estado", "/changelog"],
  "/playground": [
    "/como-funciona",
    "/docs/inicio-rapido",
    "/docs/api/chat-completions",
    "/modelos",
  ],
  "/casos-de-uso": ["/producto", "/playground", "/modelos", "/precios"],
  "/por-que-arc": ["/producto", "/precios", "/seguridad", "/docs"],
  "/seguridad": ["/docs/autenticacion", "/privacidad", "/estado", "/contacto"],
  "/blog": ["/docs", "/producto", "/precios", "/changelog"],
  "/brand": ["/empresa", "/mapa-del-sitio", "/blog", "/producto"],
  "/contacto": ["/empresa", "/seguridad", "/privacidad", "/estado"],
};
const groupRelations: Readonly<Record<string, readonly string[]>> = {
  Producto: ["/producto", "/como-funciona", "/modelos", "/playground"],
  Soluciones: ["/casos-de-uso", "/modelos", "/playground", "/docs"],
  Desarrolladores: [
    "/docs",
    "/docs/inicio-rapido",
    "/docs/api/chat-completions",
    "/playground",
    "/producto",
  ],
  Recursos: ["/blog", "/brand", "/producto", "/mapa-del-sitio", "/docs"],
  Empresa: ["/empresa", "/contacto", "/brand", "/estado", "/producto"],
  Legal: ["/privacidad", "/cookies", "/aviso-legal", "/terminos", "/contacto"],
};
export function relatedFor(page: PageInfo, inventory: readonly PageInfo[]) {
  const sources = [
    ...(relations[page.path] ?? []),
    ...(groupRelations[page.section] ?? []),
    "/mapa-del-sitio",
  ];
  return [...new Set(sources)]
    .filter((path) => path !== page.path)
    .flatMap((path) => {
      const target = inventory.find((item) => item.path === path);
      return target ? [target] : [];
    })
    .slice(0, 4);
}
