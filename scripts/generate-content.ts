import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { z } from "zod";
import { frontmatterSchema, type Frontmatter, pendingPattern } from "../data/content-schema.ts";
import { pageGroups } from "../data/navigation.ts";
import { capabilities, levels, models, providerRegistry, providers } from "../data/models.ts";

const modelSchema = z.object({
  family: z.string().min(1),
  provider: z.enum(providers),
  level: z.enum(levels),
  type: z.enum(["Abierto", "Cerrado"]),
  capabilities: z.array(z.enum(capabilities)).nonempty(),
});
z.array(modelSchema).parse(models);

type Entry = {
  kind: "docs" | "blog";
  path: string;
  slug: string;
  source: string;
  meta: Frontmatter;
  headings: { id: string; title: string }[];
  minutes: number;
};
const entries: Entry[] = [];
const generated = "data/generated";

async function files(dir: string) {
  const list = await readdir(dir, { recursive: true, withFileTypes: true });
  return list.filter((entry) => entry.isFile()).map((entry) => join(entry.parentPath, entry.name));
}
function unix(file: string) {
  return relative(process.cwd(), file).replaceAll("\\", "/");
}

for (const kind of ["docs", "blog"] as const) {
  for (const file of (await files(`content/${kind}`))
    .filter((path) => path.endsWith(".mdx"))
    .sort()) {
    const text = await readFile(file, "utf8");
    const header = text.match(/^\{\/\*\s*(@meta\s+)(\{[\s\S]+?\})\s*\*\/\}/);
    if (!header) throw new Error(`Falta frontmatter en ${file}`);
    const meta = frontmatterSchema.parse(JSON.parse(header[2]));
    const source = unix(file);
    const slug = source.slice(kind.length + 9, -4);
    const body = text.slice(header[0].length).replace(/^```[^\n]*\n[\s\S]*?^```[ \t]*$/gm, "");
    const headings = [...body.matchAll(/^#{2,3}\s+(.+)$/gm)].map(([, title]) => ({
      title,
      id: title
        .trim()
        .toLowerCase()
        .replace(/[^\p{L}\p{N}\s-]/gu, "")
        .replace(/\s/g, "-"),
    }));
    entries.push({
      kind,
      path: `/${kind}/${slug}`,
      slug,
      source,
      meta,
      headings,
      minutes: Math.max(1, Math.ceil(body.trim().split(/\s+/).length / 200)),
    });
  }
}
entries.sort((a, b) => a.kind.localeCompare(b.kind) || a.meta.order - b.meta.order);
for (const kind of ["docs", "blog"] as const) {
  const group = entries.filter((entry) => entry.kind === kind);
  if (new Set(group.map((entry) => entry.meta.order)).size !== group.length)
    throw new Error(`Orden repetido en ${kind}`);
}
await mkdir(generated, { recursive: true });
const header = "// Generado por scripts/generate-content.ts.\n";
const encode = (value: unknown) => JSON.stringify(value, null, 2);

await writeFile(
  `${generated}/content.ts`,
  header +
    `import type { Frontmatter } from "../content-schema";\n
type Entry = { kind: "docs" | "blog"; path: string; slug: string; source: string; meta: Frontmatter; headings: { id: string; title: string }[]; minutes: number };\n
export const contentEntries: readonly Entry[] = ${encode(entries)};\n`,
);
await writeFile(
  `${generated}/imports.ts`,
  header +
    `export const contentImports = {\n${entries
      .map((entry) => `  "${entry.path}": () => import("../../${entry.source}"),`)
      .join("\n")}\n};\n`,
);
const search = [
  ...pageGroups.filter(({ path }) => !entries.some((entry) => entry.path === path)),
  ...providers.map((id) => ({
    path: `/modelos/${id}`,
    title: providerRegistry[id].name,
    description: providerRegistry[id].note,
    section: "Modelos",
  })),
  ...entries.flatMap(({ path, kind, meta, headings }) => {
    const section = kind === "docs" ? "Documentación" : "Blog";
    return [
      { path, title: meta.title, description: meta.description, section },
      ...headings.map(({ id, title }) => ({
        path: `${path}#${id}`,
        title,
        description: meta.title,
        section,
      })),
    ];
  }),
].map(({ path, title, description, section }) => ({ path, title, description, section }));
await writeFile(
  `${generated}/search-index.ts`,
  header + `export const searchIndex = ${encode(search)};\n`,
);

const paths = (await Promise.all(["app", "components", "content", "data"].map(files)))
  .flat()
  .filter(
    (name) =>
      /\.(tsx?|mdx)$/.test(name) &&
      !unix(name).startsWith("data/generated/") &&
      !unix(name).endsWith("content-schema.ts") &&
      !unix(name).startsWith("app/interno/"),
  );
const pending = [];
for (const file of paths.sort()) {
  const source = unix(file);
  const text = await readFile(file, "utf8");
  for (const match of text.matchAll(pendingPattern)) {
    const marker = match[0];
    const page =
      entries.find((entry) => entry.source === source)?.path ??
      (source.startsWith("app/") && source.endsWith("/page.tsx") && !source.includes("[")
        ? source.slice(3, -9) || "/"
        : null);
    pending.push({ marker, source, line: text.slice(0, match.index).split("\n").length, page });
  }
}
await writeFile(
  `${generated}/pending.ts`,
  header + `export const pendingMarkers = ${encode(pending)} as const;\n`,
);
console.log(
  `${entries.length} documentos, ${search.length} entradas de búsqueda, ${pending.length} marcadores.`,
);
