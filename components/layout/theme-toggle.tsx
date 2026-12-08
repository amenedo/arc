"use client";

import { useSyncExternalStore } from "react";
import { themeKey } from "@/lib/theme";
import { Icon } from "@/components/brand/icon";

type Theme = "system" | "light" | "dark";
const change = "arc:theme";
const themes: Record<Theme, string> = { system: "Sistema", light: "Claro", dark: "Oscuro" };
function subscribe(callback: () => void) {
  window.addEventListener(change, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(change, callback);
    window.removeEventListener("storage", callback);
  };
}
function snapshot(): Theme {
  const value = document.documentElement.dataset.theme;
  return value === "light" || value === "dark" ? value : "system";
}
export function setTheme(theme: Theme) {
  if (theme === "system") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(themeKey, theme);
  } catch {
    /* El tema funciona durante esta visita. */
  }
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
    const dark = theme === "dark" || (theme === "system" && meta.media.includes("dark"));
    meta.content = dark ? "#0a0a0a" : "#ffffff";
  });
  window.dispatchEvent(new Event(change));
}
export function ThemeToggle() {
  const current = useSyncExternalStore(subscribe, snapshot, () => "system" as Theme);
  return (
    <label className="theme-toggle">
      <Icon name={current === "dark" ? "moon" : current === "light" ? "sun" : "system"} size={17} />
      <select
        aria-label="Tema"
        value={current}
        onChange={(event) => setTheme(event.target.value as Theme)}
      >
        {Object.entries(themes).map(([key, title]) => (
          <option key={key} value={key}>
            {title}
          </option>
        ))}
      </select>
    </label>
  );
}
