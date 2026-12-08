import assert from "node:assert/strict";
import { contactSchema, waitlistSchema } from "../lib/form-schemas.ts";

const origin = new URL(process.argv[2] ?? "http://127.0.0.1:4173");
const example = {
  name: "Persona Ficticia",
  email: " prueba@ejemplo.example ",
  type: "Producto",
  message: "Mensaje de prueba sin datos reales.",
};
assert.equal(
  waitlistSchema.parse({ email: "NOMBRE@EJEMPLO.EXAMPLE " }).email,
  "nombre@ejemplo.example",
);
assert.equal(contactSchema.safeParse({ ...example, type: "Inexistente" }).success, false);
async function submit(path: string, value: unknown, headers: Record<string, string> = {}) {
  const response = await fetch(new URL(path, origin), {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(value),
  });
  return { status: response.status, data: await response.json() };
}

const invalid = await submit("/api/waitlist", { email: "invalido" });
assert.equal(invalid.status, 400);
assert.ok(invalid.data.fields.email);

const duplicate = { email: "prueba@ejemplo.example" };
for (let index = 0; index < 2; index++) {
  const valid = await submit("/api/waitlist", duplicate);
  assert.equal(valid.status, 200);
  assert.equal(valid.data.ok, true);
}
const trap = await submit("/api/waitlist", { ...duplicate, arc_hp: "bot" });
assert.deepEqual(trap.data, { ok: true });

const failure = await submit("/api/contacto", { ...example, message: "corto" });
assert.equal(failure.status, 400);
assert.ok(failure.data.fields.message);
const success = await submit("/api/contacto", example);
assert.equal(success.status, 200);
assert.equal(success.data.ok, true);
const oversized = await submit("/api/contacto", { ...example, message: "x".repeat(25 * 1024) });
assert.equal(oversized.status, 413);
const crossSite = await submit("/api/contacto", example, { Origin: "https://otra-web.example" });
assert.equal(crossSite.status, 403);
const wrongType = await submit("/api/contacto", example, { "Content-Type": "text/plain" });
assert.equal(wrongType.status, 415);
console.log("9 peticiones verificadas: validación, honeypot, tipo, tamaño y origen.");
