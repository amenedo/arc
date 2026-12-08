import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import type { z } from "zod";

const maxFormBytes = 24 * 1024;

export async function receiveForm<Input extends { arc_hp?: string }>(
  request: Request,
  schema: z.ZodType<Input>,
  table: "waitlist" | "contact_messages",
  payload: (input: Input) => Record<string, string>,
) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) {
    return NextResponse.json(
      { ok: false, error: "Origen del envío no permitido." },
      { status: 403 },
    );
  }
  const contentType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (contentType !== "application/json") {
    return NextResponse.json({ ok: false, error: "Envía el formulario en JSON." }, { status: 415 });
  }
  let json: unknown;
  try {
    const body = request.body?.getReader();
    let remaining = maxFormBytes;
    let text = "";
    const decoder = new TextDecoder("utf-8", { fatal: true });
    if (body) {
      try {
        for (;;) {
          const { done, value } = await body.read();
          if (done) break;
          remaining -= value.byteLength;
          if (remaining < 0) {
            await body.cancel().catch(() => undefined);
            return NextResponse.json(
              { ok: false, error: "El envío es demasiado largo." },
              { status: 413 },
            );
          }
          text += decoder.decode(value, { stream: true });
        }
      } finally {
        body.releaseLock();
      }
    }
    json = JSON.parse(text + decoder.decode());
  } catch {
    return NextResponse.json(
      { ok: false, error: "El envío debe tener un formato válido." },
      { status: 400 },
    );
  }
  const parsed = schema.safeParse(json);
  if (!parsed.success) {
    const fieldErrors = Object.fromEntries(
      parsed.error.issues.map(({ path, message }) => [String(path[0]), message]),
    );
    return NextResponse.json(
      { ok: false, error: "Revisa los campos indicados.", fields: fieldErrors },
      { status: 400 },
    );
  }
  if (parsed.data.arc_hp?.trim()) return NextResponse.json({ ok: true });
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    console.info(`[arc.][${table}] envío ilustrativo válido`);
    return NextResponse.json({ ok: true, preview: true });
  }

  try {
    const client = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { error } = await client.from(table).insert(payload(parsed.data));
    if (!error || (table === "waitlist" && error.code === "23505"))
      return NextResponse.json({ ok: true });
    console.error(`[arc.][${table}] error de almacenamiento: ${error.code}`);
  } catch {
    console.error(`[arc.][${table}] error de conexión con almacenamiento`);
  }
  return NextResponse.json(
    { ok: false, error: "No se ha podido guardar el envío. Inténtalo más tarde." },
    { status: 503 },
  );
}
