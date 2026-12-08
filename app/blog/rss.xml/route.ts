import { articles } from "@/data/inventory";
import { site } from "@/data/site";

const xml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
export const dynamic = "force-static";
export function GET() {
  const items = articles
    .map(({ path, meta }) => {
      const url = new URL(path, site.url).href;
      const date = meta.date.startsWith("[")
        ? ""
        : `<pubDate>${new Date(meta.date).toUTCString()}</pubDate>`;
      return `<item><title>${xml(meta.title)}</title><link>${xml(url)}</link><guid>${xml(url)}</guid><description>${xml(meta.description)}</description>${date}</item>`;
    })
    .join("");
  return new Response(
    `<?xml version="1.0" encoding="utf-8"?><rss version="2.0"><channel><title>Blog de arc.</title><link>${xml(new URL("/blog", site.url).href)}</link><description>Diseño de enrutamiento, coste y calidad.</description><language>es-ES</language>${items}</channel></rss>`,
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } },
  );
}
