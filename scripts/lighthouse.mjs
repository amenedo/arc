import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { launch } from "chrome-launcher";
import lighthouse from "lighthouse";

const origin = new URL(process.argv[2] ?? "http://127.0.0.1:4173");
const chromePath = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].find((file) => file && existsSync(file));
if (!chromePath) throw new Error("Indica CHROME_PATH para usar un navegador Chromium local.");

const folder = ".qa";
const categories = ["performance", "accessibility", "best-practices", "seo"];
const paths = ["/", "/producto", "/docs", "/modelos"];
await mkdir(folder, { recursive: true });
const chrome = await launch({
  chromePath,
  chromeFlags: ["--headless=new", "--disable-extensions", "--lang=es"],
});
const results = {};
try {
  for (const path of paths) {
    const run = await lighthouse(new URL(path, origin).href, {
      port: chrome.port,
      output: "json",
      logLevel: "error",
      onlyCategories: categories,
    });
    if (!run?.lhr || run.lhr.runtimeError)
      throw new Error(`${path}: ${run?.lhr.runtimeError?.message ?? "No hay informe"}`);
    const lhr = run.lhr;
    results[path] = Object.fromEntries([
      ...categories.map((category) => [
        category,
        Math.round((lhr.categories[category].score ?? 0) * 100),
      ]),
      ["lcp", lhr.audits["largest-contentful-paint"].displayValue],
      ["cls", lhr.audits["cumulative-layout-shift"].numericValue],
      ["tbt", lhr.audits["total-blocking-time"].displayValue],
      [
        "failures",
        Object.values(lhr.audits)
          .filter(
            (audit) =>
              audit.score !== null &&
              audit.score < 0.85 &&
              categories.some((category) =>
                lhr.categories[category].auditRefs.some(
                  (item) => item.id === audit.id && item.weight > 0,
                ),
              ),
          )
          .map((audit) => audit.id),
      ],
    ]);
    await writeFile(`${folder}/lighthouse-${path.slice(1) || "inicio"}.json`, JSON.stringify(lhr));
    console.log(path, results[path]);
  }
} finally {
  await chrome.kill();
  await writeFile(`${folder}/lighthouse-resumen.json`, JSON.stringify(results, null, 2));
}
