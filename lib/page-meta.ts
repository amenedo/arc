import type { Metadata } from "next";
import { site, type PageInfo } from "@/data/site";
import { socialImageFile } from "./social-path";

export function pageMetadata({ path, title, description }: PageInfo): Metadata {
  const image = `/social/${socialImageFile(path)}`;
  const pagePath = site.staticHosting && path !== "/" ? `${path}/` : path;
  return {
    title: path === "/" ? title : `${title} | arc.`,
    description,
    alternates: {
      canonical: pagePath,
      languages: { "es-ES": pagePath },
      types: { "application/rss+xml": "/blog/rss.xml" },
    },
    openGraph: {
      title,
      description,
      url: pagePath,
      locale: "es_ES",
      siteName: site.name,
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function jsonLd(value: Record<string, unknown> | Record<string, unknown>[]) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
