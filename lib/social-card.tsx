import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { ImageResponse } from "next/og";
import { accent } from "@/data/brand";
import artwork from "@/data/brand-artwork.json";

export async function renderOg(number: string, title: string) {
  const font = await readFile(
    resolve("node_modules/@fontsource/inter-tight/files/inter-tight-latin-500-normal.woff"),
  );
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        background: "#ffffff",
        color: "#0a0a0a",
        width: "100%",
        height: "100%",
        padding: "60px 72px",
        justifyContent: "space-between",
        position: "relative",
        fontFamily: "Inter Tight",
      }}
    >
      {Array.from({ length: 13 }, (_, index) => (
        <div
          key={index}
          style={{
            position: "absolute",
            left: 72 + 88 * index,
            top: 0,
            bottom: 0,
            width: 1,
            background: "#e5e5e5",
          }}
        />
      ))}
      <div style={{ display: "flex", alignItems: "center", fontSize: 24, color: accent.light }}>
        {number} / arc.
      </div>
      <div
        style={{
          display: "flex",
          fontSize: title.length > 38 ? 76 : 96,
          maxWidth: 980,
          letterSpacing: "-.045em",
          lineHeight: 1,
        }}
      >
        {title}
      </div>
      <div
        style={{
          display: "flex",
          borderTop: "1px solid #cccccc",
          paddingTop: 24,
          alignItems: "center",
          gap: 20,
        }}
      >
        <svg width="170" height="52" viewBox={artwork.horizontal.viewBox}>
          {artwork.horizontal.paths.map((path, index) => (
            <path key={index} d={path} fill={accent.light} />
          ))}
        </svg>
      </div>
    </div>,
    { width: 1200, height: 630, fonts: [{ name: "Inter Tight", data: font, weight: 500 }] },
  );
}
