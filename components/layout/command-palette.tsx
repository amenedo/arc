"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/brand/icon";
import { Dialog } from "@/components/ui/dialog";
import { searchIndex } from "@/data/generated/search-index";
import { setTheme } from "./theme-toggle";

const actions = [
  {
    path: "/#lista-de-espera",
    title: "Ir a la lista de espera",
    description: "",
    section: "Acción",
  },
  { path: "theme:system", title: "Cambiar tema a sistema", description: "", section: "Acción" },
  { path: "theme:light", title: "Cambiar tema a claro", description: "", section: "Acción" },
  { path: "theme:dark", title: "Cambiar tema a oscuro", description: "", section: "Acción" },
] as const;
const entries = [...actions, ...searchIndex];

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

function rank(query: string, value: string) {
  if (value.startsWith(query)) return 3;
  if (value.includes(query)) return 2;
  let index = 0;
  for (const letter of value) if (query[index] === letter) index++;
  return index === query.length ? 1 : 0;
}

type Entry = (typeof entries)[number];
export function CommandPalette({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const resultList = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const term = normalize(query.trim());
  const matches = term
    ? entries
        .map((entry) => ({
          entry,
          score:
            rank(term, normalize(entry.title)) * 4 +
            rank(term, normalize(`${entry.section} ${entry.description}`)),
        }))
        .filter(({ score }) => score)
        .sort((a, b) => b.score - a.score)
        .slice(0, 10)
        .map(({ entry }) => entry)
    : entries.slice(0, 9);
  const current = Math.min(selected, Math.max(0, matches.length - 1));
  useEffect(() => {
    const frame = requestAnimationFrame(() => input.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, []);
  useEffect(() => {
    resultList.current?.children[current]?.scrollIntoView({ block: "nearest" });
  }, [current]);

  function activate(entry: Entry) {
    if (entry.path === "theme:system") setTheme("system");
    else if (entry.path === "theme:light") setTheme("light");
    else if (entry.path === "theme:dark") setTheme("dark");
    else router.push(entry.path);
    onClose();
  }

  return (
    <Dialog open onClose={onClose} title="Buscar en arc." className="search-dialog">
      <div className="search-field">
        <Icon name="search" size={19} />
        <label htmlFor={id} className="sr-only">
          Buscar páginas y acciones
        </label>
        <input
          id={id}
          ref={input}
          role="combobox"
          aria-expanded="true"
          aria-controls={`${id}-resultados`}
          aria-activedescendant={matches.length ? `${id}-r-${current}` : undefined}
          aria-autocomplete="list"
          type="search"
          value={query}
          placeholder="Buscar páginas y acciones"
          onChange={(event) => {
            setQuery(event.target.value);
            setSelected(0);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault();
              if (matches.length)
                setSelected(
                  (current + (event.key === "ArrowDown" ? 1 : -1) + matches.length) %
                    matches.length,
                );
            }
            if (event.key === "Enter" && matches[current]) {
              event.preventDefault();
              activate(matches[current]);
            }
          }}
        />
      </div>
      <p className="sr-only" aria-live="polite">
        {matches.length} resultados
      </p>
      <ul
        className="search-results"
        role="listbox"
        aria-label="Resultados"
        id={`${id}-resultados`}
        ref={resultList}
      >
        {matches.map((entry, index) => (
          <li
            key={entry.path}
            id={`${id}-r-${index}`}
            role="option"
            aria-selected={current === index}
            onClick={() => activate(entry)}
          >
            <span>{entry.title}</span>
            <small>{entry.section}</small>
            <Icon name="arrow" size={16} />
          </li>
        ))}
      </ul>
      {!matches.length && (
        <p className="search-empty">No hay coincidencias. Prueba otro término.</p>
      )}
      <div className="search-shortcuts">
        <span>↑ ↓ Elegir</span>
        <span>↵ Abrir</span>
        <span>Esc Cerrar</span>
        <Link href="/mapa-del-sitio" onClick={onClose}>
          Mapa del sitio
        </Link>
      </div>
    </Dialog>
  );
}
