import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { load } from "cheerio";
import { inventory } from "../data/inventory.ts";
import { site } from "../data/site.ts";

const origin = new URL(process.argv[2] ?? "http://127.0.0.1:4173");
const publicOrigin = new URL(site.url).origin;
const build = JSON.parse(await readFile(".next/prerender-manifest.json", "utf8")) as {
  routes: Record<string, unknown>;
};
const pages = Object.keys(build.routes).filter(
  (path) =>
    !path.startsWith("/_") &&
    !path.startsWith("/interno/") &&
    !path.startsWith("/social/") &&
    !path.includes(".") &&
    !path.endsWith("graph-image") &&
    !path.endsWith("twitter-image"),
);
const routes = [...new Set([...inventory.map(({ path }) => path), ...pages])];
const errors: string[] = [];
const cache = new Map<string, Promise<{ status: number; html?: string }>>();
let elements = 0;

function get(path: string) {
  const cached = cache.get(path);
  if (cached) return cached;
  const response = fetch(new URL(path, origin), { signal: AbortSignal.timeout(15000) }).then(
    async (result) => {
      const html = result.headers.get("content-type")?.includes("text/html")
        ? await result.text()
        : undefined;
      if (!html) await result.body?.cancel();
      return { status: result.status, html };
    },
  );
  cache.set(path, response);
  return response;
}
async function inspect(route: string) {
  const response = await get(route);
  if (response.status !== 200 || !response.html) {
    errors.push(`${route}: ${response.status}`);
    return;
  }
  const $ = load(response.html);
  if ($("h1").length !== 1) errors.push(`${route}: ${$("h1").length} titulares h1`);
  if (!$('link[rel="canonical"]').attr("href")) errors.push(`${route}: falta canonical`);
  const links = $(
    "a[href], img[src], link[rel=manifest], meta[property='og:image'], meta[name='twitter:image']",
  ).toArray();
  for (const element of links) {
    const raw = $(element).attr("href") ?? $(element).attr("src") ?? $(element).attr("content");
    if (!raw) continue;
    const url = new URL(raw, new URL(route, origin));
    if (url.origin !== origin.origin && url.origin !== publicOrigin) continue;
    const target = url.pathname + url.search;
    const linked = await get(target);
    elements++;
    if (linked.status !== 200) {
      errors.push(`${route} → ${raw}: ${linked.status}`);
      continue;
    }
    if (url.hash) {
      const anchor = decodeURIComponent(url.hash.slice(1));
      if (
        !linked.html ||
        !load(linked.html)("[id]")
          .toArray()
          .some((node) => node.attribs.id === anchor)
      )
        errors.push(`${route} → ${raw}: falta el ancla ${anchor}`);
    }
  }
}

for (let index = 0; index < routes.length; index += 8)
  await Promise.all(routes.slice(index, index + 8).map(inspect));
for (const path of ["/interno/pendientes", "/interno/componentes", "/ruta-que-no-existe"]) {
  const result = await get(path);
  if (result.status !== 404) errors.push(`${path}: se esperaba 404, llegó ${result.status}`);
}
for (const [from, to] of [
  ["/marca", "/brand"],
  ["/branding", "/brand"],
  ["/comparar", "/por-que-arc"],
]) {
  const result = await fetch(new URL(from, origin), { redirect: "manual" });
  if (result.status !== 308 || result.headers.get("location") !== to)
    errors.push(`${from}: redirección inesperada`);
}
console.log(
  `${routes.length} páginas, ${elements} referencias internas, ${cache.size} destinos únicos.`,
);
assert.equal(errors.length, 0, errors.join("\n"));
