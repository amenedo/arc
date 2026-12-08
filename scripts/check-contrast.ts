import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { accent } from "../data/brand.ts";
import { contrastPairs, ratio } from "../lib/contrast.ts";

const css = await readFile(new URL("../styles/tokens.css", import.meta.url), "utf8");
const signalValues = [...css.matchAll(/--signal:\s*(#[\da-f]+);/gi)].map(([, color]) => color);
assert.deepEqual(signalValues, [accent.light, accent.dark, accent.dark]);

let failures = 0;
for (const pair of contrastPairs) {
  const actual = ratio(pair.first, pair.second);
  console.log(`${pair.use}: ${actual.toFixed(2)}:1 (mínimo ${pair.minimum}:1)`);
  if (actual < pair.minimum) failures++;
}
if (failures) process.exitCode = 1;
