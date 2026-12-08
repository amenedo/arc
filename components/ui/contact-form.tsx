"use client";

import Link from "next/link";
import { useId, useRef, useState, type FormEvent } from "react";
import { company } from "@/data/company";
import { Icon } from "@/components/brand/icon";
import { Toast } from "./controls";

type Field = "name" | "email" | "type" | "message";
const fields: readonly Field[] = ["name", "email", "type", "message"];

export function ContactForm() {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [failure, setFailure] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const element = event.currentTarget;
    const values = Object.fromEntries(new FormData(element));
    setPending(true);
    setMessage("");
    setErrors({});
    setFailure(false);
    try {
      const response = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data: {
        ok?: boolean;
        preview?: boolean;
        error?: string;
        fields?: Partial<Record<Field, string>>;
      } = await response.json();
      if (!data.ok || !response.ok) {
        setFailure(true);
        setMessage(data.error ?? "No se ha podido enviar el mensaje.");
        setErrors(data.fields ?? {});
        const first = fields.find((field) => data.fields?.[field]);
        if (first)
          requestAnimationFrame(() => {
            (form.current?.elements.namedItem(first) as HTMLElement | null)?.focus();
          });
      } else {
        setMessage(
          data.preview
            ? "Envío de prueba completado. El mensaje no se ha guardado."
            : "Hemos recibido tu consulta.",
        );
        element.reset();
      }
    } catch {
      setFailure(true);
      setMessage("No se ha podido enviar el mensaje. Inténtalo de nuevo.");
    } finally {
      setPending(false);
    }
  }
  const input = (field: Field) => ({
    id: `${id}-${field}`,
    name: field,
    required: true,
    "aria-invalid": !!errors[field] || undefined,
    "aria-describedby": errors[field] ? `${id}-error-${field}` : undefined,
    onChange: () => {
      if (errors[field]) setErrors((previous) => ({ ...previous, [field]: undefined }));
    },
  });
  const error = (field: Field) =>
    errors[field] && (
      <span className="field-error" id={`${id}-error-${field}`}>
        <Icon name="notice" size={16} />
        {errors[field]}
      </span>
    );
  return (
    <form ref={form} onSubmit={submit} className="contact-form">
      <div>
        <label htmlFor={`${id}-name`}>Nombre</label>
        <input {...input("name")} autoComplete="name" minLength={2} maxLength={100} />
        {error("name")}
      </div>
      <div>
        <label htmlFor={`${id}-email`}>Correo electrónico</label>
        <input {...input("email")} type="email" autoComplete="email" maxLength={254} />
        {error("email")}
      </div>
      <div>
        <label htmlFor={`${id}-type`}>Tipo de consulta</label>
        <select {...input("type")} defaultValue="">
          <option value="" disabled>
            Elige un tipo
          </option>
          {company.contactTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {error("type")}
      </div>
      <div>
        <label htmlFor={`${id}-message`}>Mensaje</label>
        <textarea {...input("message")} rows={6} minLength={10} maxLength={3000} />
        {error("message")}
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor={`${id}-hp`}>Deja este campo vacío</label>
        <input name="arc_hp" id={`${id}-hp`} tabIndex={-1} autoComplete="off" />
      </div>
      <p>
        Usaremos los datos para gestionar tu consulta. Consulta la{" "}
        <Link href="/privacidad">política de privacidad</Link>.
      </p>
      <button className="swiss-button button-signal" type="submit" disabled={pending}>
        {pending ? "Enviando…" : "Enviar consulta"}
        <Icon name="arrow" size={17} />
      </button>
      <Toast error={failure}>{message}</Toast>
    </form>
  );
}
