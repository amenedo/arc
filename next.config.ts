import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const staticExport = process.env.ARC_EXPORT_BUILD === "1";
const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "mdx"],
  ...(staticExport
    ? { output: "export", trailingSlash: true }
    : {
        async redirects() {
          return [
            { source: "/marca", destination: "/brand", permanent: true },
            { source: "/branding", destination: "/brand", permanent: true },
            { source: "/comparar", destination: "/por-que-arc", permanent: true },
          ];
        },
      }),
  turbopack: {
    ...(process.env.ARC_TURBO_ROOT ? { root: process.env.ARC_TURBO_ROOT } : {}),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default createMDX({
  options: { rehypePlugins: ["rehype-slug", "rehype-highlight"] },
})(nextConfig);
