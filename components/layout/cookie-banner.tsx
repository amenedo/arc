"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import type { BeforeSend } from "@vercel/analytics/next";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Dialog } from "@/components/ui/dialog";
import { site } from "@/data/site";
import { cookiePreferenceKey } from "@/lib/cookie-preferences";

const Analytics = dynamic(
  () => import("@vercel/analytics/next").then((module) => module.Analytics),
  {
    ssr: false,
  },
);

const eventName = "arc:cookie-choice";
const openName = "arc:cookie-open";
type Choice = "analytics" | "essential" | "unset";
let sessionChoice: Choice = "unset";
const serverSnapshot = (): Choice => "unset";
function snapshot(): Choice {
  try {
    const stored = localStorage.getItem(cookiePreferenceKey);
    return stored === "analytics" || stored === "essential" ? stored : sessionChoice;
  } catch {
    return sessionChoice;
  }
}

const beforeSend: BeforeSend = (event) => {
  // The downloaded script can outlive the React component after consent is withdrawn.
  if (snapshot() !== "analytics" || event.type !== "pageview") return null;
  const url = new URL(event.url, window.location.origin);
  return { ...event, url: url.origin + url.pathname };
};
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
    const choice = enabled ? "analytics" : "essential";
    document.documentElement.dataset.cookieChoice = "";
    try {
      localStorage.setItem(cookiePreferenceKey, choice);
    } catch {
      sessionChoice = choice;
    }
    window.dispatchEvent(new Event(eventName));
    setPreferences(false);
  }
  return (
    <>
      {site.analyticsEnabled && consent === "analytics" && <Analytics beforeSend={beforeSend} />}
      {consent === "unset" && !preferences && (
        <aside className="cookie-banner" aria-label="Cookies y almacenamiento local">
          <div>
            <strong>Preferencias de cookies</strong>
            <p>
              {site.analyticsEnabled
                ? "Guardamos tu elección en este navegador. Si aceptas, Vercel mide las visitas al sitio."
                : "Guardamos tu elección en este navegador. Esta edición utiliza almacenamiento técnico."}{" "}
              <Link href="/cookies">Política de cookies</Link>
            </p>
          </div>
          <div className="cookie-actions">
            {site.analyticsEnabled && (
              <button type="button" onClick={() => save(true)}>
                Aceptar todo
              </button>
            )}
            <button type="button" onClick={() => save(false)}>
              {site.analyticsEnabled ? "Rechazar todo" : "Entendido"}
            </button>
            {site.analyticsEnabled && (
              <button
                type="button"
                onClick={() => {
                  setChecked(null);
                  setPreferences(true);
                }}
              >
                Configurar
              </button>
            )}
          </div>
        </aside>
      )}
      <Dialog open={preferences} title="Configurar cookies" onClose={() => setPreferences(false)}>
        <p>
          El almacenamiento técnico recuerda el tema y esta elección.
          {site.analyticsEnabled && " La analítica de Vercel requiere tu permiso."}
        </p>
        {site.analyticsEnabled && (
          <label className="checkbox-line">
            <input
              type="checkbox"
              checked={checked ?? consent === "analytics"}
              onChange={(event) => setChecked(event.target.checked)}
            />
            Permitir analítica opcional
          </label>
        )}
        <button
          type="button"
          className="swiss-button button-primary"
          onClick={() => save(site.analyticsEnabled && (checked ?? consent === "analytics"))}
        >
          Guardar preferencias
        </button>
      </Dialog>
    </>
  );
}
