import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";

const origin = new URL(process.argv[2] ?? "http://127.0.0.1:4173");
const executablePath = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].find((file) => file && existsSync(file));
if (!executablePath) throw new Error("Indica CHROME_PATH para usar un navegador Chromium local.");
const browser = await chromium.launch({ executablePath, headless: true });
const folder = ".qa";
await mkdir(folder, { recursive: true });

const findings = [];
const errors = [];
const pages = [
  "/",
  "/producto",
  "/precios",
  "/docs",
  "/docs/api/chat-completions",
  "/modelos",
  "/playground",
  "/brand",
  "/contacto",
  "/blog/coste-ia-por-tarea",
  "/privacidad",
];
const widths = [360, 768, 1024, 1440, 1920];
const axeTargets = new Set(pages);
let layouts = 0;
let scans = 0;

async function createContext(theme, reducedMotion = "reduce") {
  const context = await browser.newContext({
    colorScheme: theme,
    reducedMotion,
    locale: "es-ES",
    permissions: ["clipboard-read", "clipboard-write"],
  });
  await context.addInitScript(() => {
    localStorage.setItem("arc.cookies.v2", "essential");
  });
  return context;
}

try {
  for (const theme of ["light", "dark"]) {
    const context = await createContext(theme);
    const page = await context.newPage();
    page.on("pageerror", (error) => errors.push(`${page.url()}: ${error.message}`));
    for (const width of widths) {
      await page.setViewportSize({ width, height: width <= 768 ? 900 : 1000 });
      for (const path of pages) {
        const response = await page.goto(new URL(path, origin).href, { waitUntil: "load" });
        assert.equal(response.status(), 200, path);
        await page.evaluate(() => document.fonts.ready);
        const metrics = await page.evaluate(() => ({
          screen: document.documentElement.clientWidth,
          content: document.documentElement.scrollWidth,
          headings: document.querySelectorAll("h1").length,
          paper: getComputedStyle(document.documentElement).getPropertyValue("--paper").trim(),
        }));
        if (metrics.content > metrics.screen + 1)
          findings.push({ type: "overflow", path, width, theme, ...metrics });
        if (metrics.headings !== 1 || metrics.paper !== (theme === "light" ? "#fff" : "#0a0a0a"))
          findings.push({ type: "structure", path, width, theme, ...metrics });
        layouts++;
        if (
          path === "/" ||
          (width === 1440 && ["/docs", "/modelos", "/brand", "/producto"].includes(path))
        ) {
          await page.screenshot({
            path: `${folder}/${path.slice(1) || "inicio"}-${theme}-${width}.png`,
            animations: "disabled",
          });
        }
        if (
          (width === 1440 && axeTargets.has(path)) ||
          (width === 360 && ["/", "/docs", "/modelos", "/playground"].includes(path))
        ) {
          const axe = await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
            .analyze();
          scans++;
          for (const violation of axe.violations)
            findings.push({
              type: "axe",
              path,
              width,
              theme,
              id: violation.id,
              nodes: violation.nodes.map(({ target, failureSummary }) => ({
                target,
                failureSummary,
              })),
            });
        }
      }
    }
    await context.close();
  }

  const context = await createContext("light");
  const page = await context.newPage({ viewport: { width: 1440, height: 900 } });
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(origin.href);
  await page.getByRole("button", { name: "Recursos" }).focus();
  await page.keyboard.press("ArrowDown");
  await page.waitForFunction(() => document.activeElement?.closest(".mega-panel") !== null);
  assert.equal(
    await page.evaluate(() => document.activeElement?.closest(".mega-panel") !== null),
    true,
  );
  await page.keyboard.press("Escape");
  assert.equal(
    await page.getByRole("button", { name: "Recursos" }).getAttribute("aria-expanded"),
    "false",
  );
  await page.keyboard.press("Control+k");
  const search = page.getByRole("combobox", { name: "Buscar páginas y acciones" });
  await search.fill("playground");
  await page.keyboard.press("Enter");
  await page.waitForURL("**/playground");
  await page.getByRole("button", { name: "Análisis" }).click();
  await page.getByLabel("Política").selectOption("quality");
  await page.getByRole("button", { name: "Simular petición" }).click();
  await page.getByText("Modelo avanzado", { exact: false }).first().waitFor();
  const responseTab = page.getByRole("tab", { name: "Respuesta", exact: true });
  await page.getByRole("tab", { name: "Petición", exact: true }).focus();
  await page.keyboard.press("ArrowRight");
  assert.equal(await responseTab.getAttribute("aria-selected"), "true");
  await page.getByRole("tabpanel").getByRole("button", { name: "Copiar código" }).click();
  await page.getByText("Copiado", { exact: true }).waitFor();
  await page.getByLabel("Tema", { exact: true }).first().selectOption("dark");
  await page.reload();
  assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
  await page.goto(new URL("/modelos", origin).href);
  await page.getByLabel("Proveedor", { exact: true }).selectOption("meta");
  await page.getByText("1 familia", { exact: true }).waitFor();
  await page.getByRole("rowheader", { name: "Llama", exact: true }).waitFor();
  await page.goto(new URL("/precios", origin).href);
  await page.getByRole("heading", { name: "Edita los supuestos" }).scrollIntoViewIfNeeded();
  await page.getByLabel("Peticiones al mes").fill("20000");
  await page.locator(".counter-readout .sr-only").filter({ hasText: "64,00" }).waitFor();
  await page.getByText("¿Cómo se mediría el ahorro?", { exact: true }).press("Enter");
  await page.getByText("Comparando el coste de tareas equivalentes", { exact: false }).waitFor();
  await page.setViewportSize({ width: 360, height: 800 });
  await page.getByRole("button", { name: "Abrir menú" }).click();
  await page.getByRole("dialog", { name: "Menú" }).waitFor();
  await page.getByRole("dialog").locator("summary").filter({ hasText: "Desarrolladores" }).click();
  await page.getByRole("dialog").getByRole("link", { name: "Inicio rápido" }).click();
  await page.waitForURL("**/docs/inicio-rapido");
  await page.goto(new URL("/brand", origin).href);
  const gridToggle = page.getByRole("button", { name: "Superponer rejilla (G)", exact: true });
  const overlay = page.locator(".grid-overlay");
  await gridToggle.click();
  await overlay.waitFor();
  await page.keyboard.press("g");
  await overlay.waitFor({ state: "detached" });
  await page.keyboard.press("g");
  await overlay.waitFor();
  await context.close();

  const consentContext = await browser.newContext({
    viewport: { width: 360, height: 800 },
    reducedMotion: "reduce",
    userAgent: `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${browser.version()} Safari/537.36`,
  });
  const consentPage = await consentContext.newPage();
  const analyticsRequests = [];
  const viewEndpoint = /\/(?:_vercel\/insights|[a-f0-9]{16})\/view(?:\?|$)/;
  await consentPage.route(viewEndpoint, async (route) => {
    analyticsRequests.push(route.request().postDataJSON());
    await route.fulfill({ status: 204 });
  });
  await consentPage.addInitScript(() => {
    // Let the vendor script run in this test context. Beacons are intercepted above.
    Object.defineProperty(navigator, "webdriver", { get: () => false });
    localStorage.setItem("arc.cookies.v1", "analytics");
  });
  await consentPage.goto(origin.href);
  const script = consentPage.locator('script[data-sdkn*="@vercel/analytics"]');
  assert.equal(await script.count(), 0, "La analítica requiere un consentimiento nuevo");
  const configure = consentPage.getByRole("button", { name: "Configurar", exact: true });
  if (await configure.isVisible()) {
    await consentPage.getByRole("button", { name: "Rechazar todo" }).click();
    await consentPage.reload();
    assert.equal(await script.count(), 0, "Rechazar impide cargar el script");
    await consentPage.getByRole("button", { name: "Preferencias de cookies" }).click();
    await consentPage.getByLabel("Permitir analítica opcional").check();
    const visit = consentPage.waitForResponse(viewEndpoint);
    await consentPage.getByRole("button", { name: "Guardar preferencias" }).click();
    await visit;
    await consentPage.getByRole("button", { name: "Preferencias de cookies" }).click();
    await consentPage.getByLabel("Permitir analítica opcional").uncheck();
    await consentPage.getByRole("button", { name: "Guardar preferencias" }).click();
    const events = analyticsRequests.length;
    await consentPage
      .getByRole("link", { name: "Probar el simulador", exact: true })
      .first()
      .click();
    await consentPage.waitForURL(/\/playground\/?$/);
    // Let the previously loaded analytics listener process the client-side navigation.
    await consentPage.waitForTimeout(500);
    assert.equal(analyticsRequests.length, events, "Retirar el permiso corta los nuevos eventos");
  } else {
    await consentPage.getByRole("button", { name: "Entendido" }).click();
  }
  assert.equal(
    await consentPage.evaluate(() => localStorage.getItem("arc.cookies.v2")),
    "essential",
  );
  await consentContext.close();
} catch (error) {
  findings.push({
    type: "interaction",
    message: error instanceof Error ? error.stack : String(error),
  });
} finally {
  await browser.close();
  await writeFile(
    `${folder}/browser.json`,
    JSON.stringify({ layouts, scans, findings, errors }, null, 2),
  );
}
console.log(
  `${layouts} composiciones, ${scans} auditorías axe, ${findings.length} hallazgos, ${errors.length} errores de navegador.`,
);
assert.equal(findings.length + errors.length, 0, JSON.stringify({ findings, errors }, null, 2));
