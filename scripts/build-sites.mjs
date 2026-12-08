import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  renameSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { basename, dirname, join, relative, resolve, sep } from "node:path";

const root = process.cwd();
const scratch = join(root, ".qa");
mkdirSync(scratch, { recursive: true });
const staging = mkdtempSync(join(scratch, "sites-build-"));
const output = join(root, "out");
const localModules = resolve("node_modules");
const source = [
  "app",
  "components",
  "content",
  "data",
  "lib",
  "public",
  "scripts",
  "styles",
  ".gitignore",
  "mdx-components.tsx",
  "next.config.ts",
  "package.json",
  "package-lock.json",
  "tsconfig.json",
];
const env = {
  ...process.env,
  ARC_EXPORT_BUILD: "1",
  ARC_TURBO_ROOT: root,
  NEXT_PUBLIC_ARC_STATIC_SITE: "1",
  NEXT_PUBLIC_ARC_ANALYTICS: "0",
  NEXT_PUBLIC_SITE_URL:
    process.env.NEXT_PUBLIC_SITE_URL || "https://arc-enrutador.viridcurlew2.chatgpt.site",
};

function run(args) {
  const result = spawnSync(process.execPath, args, { cwd: staging, stdio: "inherit", env });
  if (result.error) throw result.error;
  if (result.status !== 0)
    throw new Error(`Falló la compilación para Sites (${result.status ?? result.signal}).`);
}

function removeOwnedDirectory(path, parent, expectedName) {
  assert.equal(dirname(path), parent);
  assert.ok(basename(path).startsWith(expectedName));
  rmSync(path, { force: true, recursive: true, maxRetries: 5, retryDelay: 200 });
}

try {
  assert.ok(staging.startsWith(scratch + sep));
  for (const name of source) {
    cpSync(join(root, name), join(staging, name), {
      recursive: true,
      filter: (file) =>
        !["app/api", "app/interno"].includes(relative(root, file).split(sep).join("/")),
    });
  }
  symlinkSync(
    localModules,
    join(staging, "node_modules"),
    process.platform === "win32" ? "junction" : "dir",
  );
  run(["scripts/generate-content.ts"]);
  run([join(localModules, "next", "dist", "bin", "next"), "build"]);
  const built = join(staging, "out");
  assert.ok(existsSync(join(built, "index.html")));
  for (const [from, to] of [
    ["marca", "/brand/"],
    ["branding", "/brand/"],
    ["comparar", "/por-que-arc/"],
  ]) {
    const directory = join(built, from);
    mkdirSync(directory, { recursive: true });
    writeFileSync(
      join(directory, "index.html"),
      `<!doctype html><html lang="es"><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=${to}"><link rel="canonical" href="${to}"><title>arc.</title><main><a href="${to}">Continuar</a></main></html>\n`,
    );
  }
  removeOwnedDirectory(output, root, "out");
  renameSync(built, output);
} finally {
  try {
    removeOwnedDirectory(staging, scratch, "sites-build-");
  } catch {
    console.warn("La carpeta temporal de Sites sigue ocupada en .qa/.");
  }
}
