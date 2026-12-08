import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";

const files = (await readdir("styles")).filter((file) => file.endsWith(".css"));
const violations = [];
let declarations = 0;
for (const file of files) {
  const css = (await readFile(`styles/${file}`, "utf8")).replace(/\/\*[\s\S]*?\*\//g, "");
  for (const match of css.matchAll(/\b(?:transition|animation)(?:-duration)?\s*:\s*([^;}]+)/g)) {
    const value = match[1];
    if (/\ball\b|\b[1-9]\d*(?:ms|s)\b/.test(value)) violations.push(`${file}: ${match[0]}`);
    declarations++;
  }
}
const motion = await readFile("styles/motion.css", "utf8");
assert.ok(motion.includes("prefers-reduced-motion"), "Falta la regla de movimiento reducido.");
assert.equal(violations.length, 0, violations.join("\n"));
console.log(
  `Review de transitions.dev: ${declarations} declaraciones examinadas en ${files.length} hojas CSS.`,
);
