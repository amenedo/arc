"use client";

import Link from "next/link";
import { useId, useState } from "react";
import {
  capabilities,
  contextWindow,
  levels,
  models,
  providerRegistry,
  providers,
  relativeCost,
  type Model,
} from "@/data/models";
import { Placeholder } from "@/components/ui/system";
import { Icon } from "@/components/brand/icon";

export function ModelTable() {
  const id = useId();
  const [filters, setFilters] = useState({ provider: "", level: "", type: "", capability: "" });
  const [sort, setSort] = useState<{
    by: "family" | "provider" | "level" | "cost";
    ascending: boolean;
  }>({ by: "family", ascending: true });
  const compare = (a: Model, b: Model) => {
    if (sort.by === "level" || sort.by === "cost")
      return levels.indexOf(a.level) - levels.indexOf(b.level);
    if (sort.by === "provider")
      return providerRegistry[a.provider].name.localeCompare(
        providerRegistry[b.provider].name,
        "es",
      );
    return a.family.localeCompare(b.family, "es");
  };
  const visible = models
    .filter(
      (model) =>
        (!filters.provider || model.provider === filters.provider) &&
        (!filters.level || model.level === filters.level) &&
        (!filters.type || model.type === filters.type) &&
        (!filters.capability ||
          model.capabilities.some((capability) => capability === filters.capability)),
    )
    .sort((a, b) => compare(a, b) * (sort.ascending ? 1 : -1));
  const controls = [
    [
      "provider",
      "Proveedor",
      providers.map((provider) => [provider, providerRegistry[provider].name]),
    ],
    ["level", "Nivel", levels.map((level) => [level, level])],
    ["type", "Tipo", ["Abierto", "Cerrado"].map((type) => [type, type])],
    ["capability", "Capacidad", capabilities.map((capability) => [capability, capability])],
  ] as const;
  const sortBy = [
    ["family", "Familia"],
    ["provider", "Proveedor"],
    ["level", "Nivel"],
  ] as const;
  function sortable(by: typeof sort.by, label: string) {
    return (
      <th
        scope="col"
        key={by}
        aria-sort={sort.by === by ? (sort.ascending ? "ascending" : "descending") : undefined}
      >
        <button
          type="button"
          className="table-sort"
          onClick={() =>
            setSort((current) => ({ by, ascending: by === current.by ? !current.ascending : true }))
          }
        >
          {label}
          <Icon name={sort.by === by && sort.ascending ? "collapse" : "expand"} size={14} />
        </button>
      </th>
    );
  }
  return (
    <div className="model-catalog">
      <div className="filter-grid">
        {controls.map(([key, label, options]) => (
          <label key={key} htmlFor={`${id}-${key}`}>
            {label}
            <select
              id={`${id}-${key}`}
              aria-label={label}
              value={filters[key]}
              onChange={(event) => setFilters({ ...filters, [key]: event.target.value })}
            >
              <option value="">Cualquiera</option>
              {options.map(([value, name]) => (
                <option key={value} value={value}>
                  {name}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <p className="catalog-count" aria-live="polite">
        {visible.length} {visible.length === 1 ? "familia" : "familias"}
      </p>
      <div className="table-scroll" tabIndex={0} role="region" aria-label="Catálogo de modelos">
        <table className="data-table">
          <thead>
            <tr>
              {sortBy.map(([by, label]) => sortable(by, label))}
              <th scope="col">Tipo</th>
              <th scope="col">Capacidades</th>
              {sortable("cost", "Coste relativo")}
              <th scope="col">Contexto</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((model) => (
              <tr key={model.family}>
                <th scope="row">{model.family}</th>
                <td>
                  <Link href={`/modelos/${model.provider}`}>
                    {providerRegistry[model.provider].name}
                  </Link>
                </td>
                <td>{model.level}</td>
                <td>{model.type}</td>
                <td>{model.capabilities.join(", ")}</td>
                <td>{relativeCost[model.level]}</td>
                <td>
                  <Placeholder>{contextWindow}</Placeholder>
                </td>
              </tr>
            ))}
            {!visible.length && (
              <tr>
                <td colSpan={7}>No hay familias para estos filtros.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
