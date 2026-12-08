"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Dialog } from "@/components/ui/dialog";

const key = "arc.cookies.v1";
const eventName = "arc:cookie-choice";
const openName = "arc:cookie-open";
let sessionChoice: string | null = null;
const serverSnapshot = () => "unset";
function snapshot() {
  try {
    return localStorage.getItem(key) ?? sessionChoice ?? "unset";
  } catch {
    return sessionChoice ?? "unset";
  }
}
function subscribe(callback: () => void) {
  window.addEventListener(eventName, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(eventName, callback);
    window.removeEventListener("storage", callback);
  };
}

export function CookiePreferencesButton() {
  return (
    <button
      type="button"
      className="footer-link"
      onClick={() => window.dispatchEvent(new Event(openName))}
    >
      Preferencias de cookies
    </button>
  );
}

export function CookieBanner() {
  const consent = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const [preferences, setPreferences] = useState(false);
  const [checked, setChecked] = useState<boolean | null>(null);
  useEffect(() => {
    const open = () => {
      setChecked(null);
      setPreferences(true);
    };
    window.addEventListener(openName, open);
    return () => window.removeEventListener(openName, open);
  }, []);

  function save(enabled: boolean) {
    sessionChoice = enabled ? "analytics" : "essential";
    document.documentElement.dataset.cookieChoice = "";
    try {
      localStorage.setItem(key, sessionChoice);
    } catch {
      /* La selección rige en esta sesión. */
    }
    window.dispatchEvent(new Event(eventName));
    setPreferences(false);
  }
  return (
    <>
      {consent === "unset" && !preferences && (
        <aside className="cookie-banner" aria-label="Cookies y almacenamiento local">
          <div>
            <strong>Preferencias de cookies</strong>
            <p>
              Guardamos tu elección en este navegador. La analítica está desactivada.{" "}
              <Link href="/cookies">Política de cookies</Link>
            </p>
          </div>
          <div className="cookie-actions">
            <button type="button" onClick={() => save(true)}>
              Aceptar todo
            </button>
            <button type="button" onClick={() => save(false)}>
              Rechazar todo
            </button>
            <button
              type="button"
              onClick={() => {
                setChecked(null);
                setPreferences(true);
              }}
            >
              Configurar
            </button>
          </div>
        </aside>
      )}
      <Dialog open={preferences} title="Configurar cookies" onClose={() => setPreferences(false)}>
        <p>
          El almacenamiento técnico recuerda el tema y esta elección. La analítica requiere tu
          permiso.
        </p>
        <label className="checkbox-line">
          <input
            type="checkbox"
            checked={checked ?? consent === "analytics"}
            onChange={(event) => setChecked(event.target.checked)}
          />
          Permitir analítica opcional
        </label>
        <button
          type="button"
          className="swiss-button button-primary"
          onClick={() => save(checked ?? consent === "analytics")}
        >
          Guardar preferencias
        </button>
      </Dialog>
    </>
  );
}
