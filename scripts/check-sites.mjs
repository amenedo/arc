import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import { basename, dirname, join, relative, resolve, sep } from "node:path";
import { load } from "cheerio";
import { strFromU8, unzipSync } from "fflate";

const directory = resolve("out");
const entries = await readdir(directory, { recursive: true, withFileTypes: true });
const html = entries
  .filter((entry) => entry.isFile() && basename(entry.name) === "index.html")
  .map((entry) => join(entry.parentPath, entry.name));
const pathFor = (file) => "/" + relative(directory, dirname(file)).split(sep).join("/");
const pages = new Map(
  await Promise.all(html.map(async (file) => [pathFor(file), load(await readFile(file, "utf8"))])),
);
const origin = new URL(pages.get("/")('link[rel="canonical"]').attr("href")).origin;
const aliases = new Set(["/marca", "/branding", "/comparar"]);
const findings = [];
const fileCache = new Map();
let references = 0;

function fileExists(file) {
  if (!fileCache.has(file))
    fileCache.set(
      file,
      stat(file)
        .then((entry) => entry.isFile())
        .catch(() => false),
    );
  return fileCache.get(file);
}

for (const [path, $] of pages) {
  if (aliases.has(path)) continue;
  assert.equal($("h1").length, 1, path);
  const mentionsDevelopment =
    /\b(preliminar|borrador|versión de prueba|en construcción|diseño propuesto|próximamente)\b/i.test(
      $("main").text(),
    );
  if (mentionsDevelopment !== (path === "/aviso-legal"))
    findings.push(`${path}: aviso de disponibilidad`);
  if ($('form input[type="email"]').length) findings.push(`${path}: formulario sin servidor`);
  for (const element of $(
    "a[href], link[rel=manifest], img[src], meta[property='og:image'], meta[name='twitter:image']",
  ).toArray()) {
    const href = $(element).attr("href") ?? $(element).attr("src") ?? $(element).attr("content");
    if (!href) continue;
    const url = new URL(href, new URL(path.endsWith("/") ? path : path + "/", origin));
    if (url.origin !== origin) continue;
    references++;
    const pathname = decodeURIComponent(url.pathname).replace(/\/$/, "") || "/";
    const asset = resolve(directory, "." + pathname);
    const page = pages.get(pathname);
    if (!page && (!asset.startsWith(directory + sep) || !(await fileExists(asset)))) {
      findings.push(`${path} → ${href}: destino ausente`);
      continue;
    }
    const id = decodeURIComponent(url.hash.slice(1));
    if (
      id &&
      (!page ||
        !page("[id]")
          .toArray()
          .some((node) => node.attribs.id === id))
    )
      findings.push(`${path} → ${href}: ancla ausente`);
  }
}
const zip = unzipSync(await readFile(join(directory, "brand", "arc-brand-kit.zip")));
assert.equal(strFromU8(zip["ESLOGAN.txt"]).trim(), "Cada petición, al modelo justo.");
assert.ok(zip["arc-eslogan-claro.svg"] && zip["arc-eslogan-oscuro.svg"]);
assert.equal(findings.length, 0, findings.join("\n"));
console.log(
  `${pages.size - aliases.size} páginas, ${references} referencias, ${Object.keys(zip).length} archivos de marca.`,
);
