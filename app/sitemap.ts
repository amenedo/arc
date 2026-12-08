import type { MetadataRoute } from "next";
import { inventory } from "@/data/inventory";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return inventory.map(({ path }) => {
    const url = new URL(path, site.url).href;
    return { url, alternates: { languages: { "es-ES": url } } };
  });
}
export const dynamic = "force-static";
