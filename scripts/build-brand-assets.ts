import assert from "node:assert/strict";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { load } from "cheerio";
import { strToU8, zipSync } from "fflate";
import opentype from "opentype.js";
import sharp from "sharp";
import { accent, logoVariants } from "../data/brand.ts";
import { icons } from "../data/brand-icons.ts";
import { site } from "../data/site.ts";

const directory = "public/brand";
const originalDir = `${directory}/originales`;
const suppliedInk = "#111111";
function readArtwork(svg: string) {
  const xml = load(svg, { xml: true });
  return xml("svg > path")
    .toArray()
    .map((part) => {
      const path = xml(part).attr("d");
      assert.ok(
        path && /^[MmLlHhVvCcSsQqTtAaZzEe0-9., +\-\s]+$/.test(path),
        "Contorno de marca inválido.",
      );
      return path;
    });
}
const official = await readFile(`${originalDir}/arc_azul.svg`, "utf8");
const black = await readFile(`${originalDir}/arc_negro.svg`, "utf8");
const paths = readArtwork(official);
assert.equal(paths.length, 7);
assert.deepEqual(readArtwork(black), paths);
assert.match(official.toLowerCase(), new RegExp(`fill="${accent.light}"`));

const artwork = {
  horizontal: { viewBox: "824 1768 2672 824", paths },
  symbol: { viewBox: "824 1768 1048 824", paths: [paths[0], ...paths.slice(4)] },
  wordmark: { viewBox: "1905 1910 1590 635", paths: paths.slice(1, 4) },
};
await writeFile("data/brand-artwork.json", JSON.stringify(artwork, null, 2) + "\n");

const svg = (title: string, viewBox: string, inner: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" role="img"><title>${title}</title>${inner}</svg>\n`;
const shapes = (group: keyof typeof artwork, fill: string) =>
  artwork[group].paths.map((path) => `<path fill="${fill}" d="${path}"/>`).join("");
const files: Record<string, string> = {};

for (const [variant, label] of logoVariants) {
  const white = variant === "inverse" || variant === "mono-white";
  const fill = white ? "#ffffff" : variant === "mono-black" ? suppliedInk : accent.light;
  const group = variant === "symbol" || variant === "wordmark" ? variant : "horizontal";
  files[`arc-${variant}.svg`] = svg(label, artwork[group].viewBox, shapes(group, fill));
}

const fontFile = await readFile(
  "node_modules/@fontsource/inter-tight/files/inter-tight-latin-500-normal.woff",
);
const font = opentype.parse(Uint8Array.from(fontFile).buffer);
const slogan = new opentype.Path();
let cursor = 0;
for (const letter of site.slogan) {
  const glyph = font.charToGlyph(letter);
  slogan.extend(glyph.getPath(cursor, 140, 32));
  cursor += ((glyph.advanceWidth ?? 0) * 32) / font.unitsPerEm;
}
for (const [mode, paper, ink, logo] of [
  ["claro", "#ffffff", suppliedInk, accent.light],
  ["oscuro", suppliedInk, "#ffffff", "#ffffff"],
] as const) {
  files[`arc-eslogan-${mode}.svg`] = svg(
    `arc. — ${site.slogan}`,
    `0 0 ${Math.ceil(cursor + 64)} 172`,
    `<rect width="100%" height="100%" fill="${paper}"/><svg x="32" y="22" width="228" height="70" viewBox="${artwork.horizontal.viewBox}">${shapes("horizontal", logo)}</svg><path transform="translate(32 0)" d="${slogan.toPathData(3)}" fill="${ink}"/>`,
  );
}
files["ESLOGAN.txt"] = `${site.slogan}\n`;
files["LEEME.md"] =
  `# Identidad de arc.\n\n**Eslogan:** ${site.slogan}\n\nLa firma utiliza los contornos de los archivos entregados. El azul de marca es ${accent.light.toUpperCase()}, la tinta es #111111 y el papel es blanco. El sitio usa ${accent.dark.toUpperCase()} para los controles en modo oscuro.\n\nLa carpeta originales conserva los archivos de marca entregados. El ZIP también incluye dos firmas con eslogan, la colección de iconos y los tokens en CSS y JSON. Las firmas tienen texto en contornos.\n`;

const iconEntries = Object.entries(icons);
function iconPath(path: string, fill: string) {
  return `<path d="${path}" fill="none" stroke="${fill}" stroke-width="1.5"/>`;
}
for (const [name, [label, path]] of iconEntries) {
  files[`icons/${name}.svg`] = svg(label, "0 0 24 24", iconPath(path, suppliedInk));
}
files["icons.svg"] = svg(
  "Lámina de iconos de arc.",
  "0 0 240 160",
  iconEntries
    .map(
      ([name, [label, path]], index) =>
        `<g id="${name}" transform="translate(${(index % 6) * 40 + 8} ${Math.floor(index / 6) * 40 + 8})"><title>${label}</title>${iconPath(path, "currentColor")}</g>`,
    )
    .join(""),
);

const css = await readFile("styles/tokens.css", "utf8");
files["tokens.css"] = css;
function extractTokens(selector: string) {
  const start = css.indexOf("{", css.indexOf(selector)) + 1;
  return Object.fromEntries(
    [...css.slice(start, css.indexOf("}", start)).matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(
      ([, key, value]) => [key, value.trim()],
    ),
  );
}
files["tokens.json"] =
  JSON.stringify(
    {
      light: extractTokens('[data-theme="light"]'),
      dark: { ...extractTokens('[data-theme="light"]'), ...extractTokens('[data-tone="inverse"]') },
      layout: extractTokens(":root {"),
    },
    null,
    2,
  ) + "\n";

await mkdir(`${directory}/icons`, { recursive: true });
await Promise.all(
  Object.entries(files).map(([name, value]) => writeFile(`${directory}/${name}`, value)),
);
const zip = Object.fromEntries(
  Object.entries(files).map(([name, value]) => [name, strToU8(value)]),
);
for (const name of (await readdir(originalDir)).sort()) {
  zip[`originales/${name}`] = Uint8Array.from(await readFile(`${originalDir}/${name}`));
}
await writeFile(
  `${directory}/arc-brand-kit.zip`,
  zipSync(zip, { mtime: new Date("2000-01-01T00:00:00Z") }),
);

const appIcon = svg(
  "Icono de arc.",
  "0 0 100 100",
  `<rect width="100" height="100" fill="${suppliedInk}"/><svg x="12" y="12" width="76" height="76" viewBox="${artwork.symbol.viewBox}">${shapes("symbol", "#ffffff")}</svg>`,
);
await writeFile("app/icon.svg", appIcon);
await writeFile("public/favicon.svg", appIcon);
const sizes = [
  ["app/apple-icon.png", 180],
  ["public/icon-192.png", 192],
  ["public/icon-512.png", 512],
] as const;
await Promise.all(
  sizes.map(([path, size]) => sharp(Buffer.from(appIcon)).resize(size, size).png().toFile(path)),
);
