"use client";

import { useId, useState, type FormEvent } from "react";
import Link from "next/link";
import { Icon } from "@/components/brand/icon";
import { site } from "@/data/site";
import { Toast } from "./controls";

export function WaitlistForm({ compact = false }: { compact?: boolean }) {
  if (site.staticHosting) {
    return (
      <a className="swiss-button button-outline" href="/blog/rss.xml">
        <Icon name="rss" size={16} />
        Seguir por RSS
      </a>
    );
  }
  return <EmailWaitlistForm compact={compact} />;
}

function EmailWaitlistForm({ compact }: { compact: boolean }) {
  const id = useId();
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; message: string }>();
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    setPending(true);
    setResult(undefined);
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(values)),
      });
      const data: { ok?: boolean; preview?: boolean; error?: string; fields?: { email?: string } } =
        await response.json();
      if (!response.ok || !data.ok)
        throw new Error(data.fields?.email ?? data.error ?? "No se ha podido guardar el correo.");
      setResult({
        ok: true,
        message: data.preview
          ? "Envío de prueba completado. El correo no se ha guardado."
          : "Correo registrado en la lista de espera.",
      });
      form.reset();
    } catch (error) {
      setResult({
        ok: false,
        message: error instanceof Error ? error.message : "Inténtalo de nuevo.",
      });
    } finally {
      setPending(false);
    }
  }
  return (
    <form onSubmit={submit} className={`waitlist-form ${compact ? "waitlist-compact" : ""}`}>
      <label htmlFor={id}>Correo electrónico</label>
      <div className="form-row">
        <input
          id={id}
          type="email"
          name="email"
          autoComplete="email"
          required
          maxLength={254}
          placeholder="tu@ejemplo.es"
          aria-invalid={result?.ok === false || undefined}
          aria-describedby={`${id}-info ${id}-estado`}
        />
        <button type="submit" className="swiss-button button-signal" disabled={pending}>
          {pending ? "Enviando…" : "Apuntarme"}
          <Icon name="arrow" size={16} />
        </button>
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor={`${id}-hp`}>Deja este campo vacío</label>
        <input id={`${id}-hp`} name="arc_hp" tabIndex={-1} autoComplete="off" />
      </div>
      <p id={`${id}-info`}>
        Usaremos tu correo para avisos sobre arc. Consulta la{" "}
        <Link href="/privacidad">política de privacidad</Link>.
      </p>
      <div id={`${id}-estado`}>
        <Toast error={result?.ok === false}>{result?.message}</Toast>
      </div>
    </form>
  );
}
