"use client";

import { useId, useState } from "react";
import { Icon } from "@/components/brand/icon";

const money = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 2,
});
const fields = [
  ["tasks", "Peticiones al mes", 10000, 0, 100000000, 1],
  ["baseline", "Coste de referencia por 1.000 peticiones (€)", 8, 0, 100000, ".01"],
  ["routed", "Coste de la ruta por 1.000 peticiones (€)", 4, 0, 100000, ".01"],
  ["share", "Porcentaje de comisión (%)", 20, 0, 100, ".1"],
] as const;
type Field = (typeof fields)[number][0];

const initial = Object.fromEntries(fields.map(([key, , value]) => [key, String(value)])) as Record<
  Field,
  string
>;

export function Calculator() {
  const [values, setValues] = useState(initial);
  const id = useId();
  const number = (key: Field) => Number(values[key]);
  const valid = fields.every(
    ([key, , , min, max]) =>
      values[key].trim() !== "" &&
      Number.isFinite(number(key)) &&
      number(key) >= min &&
      number(key) <= max,
  );
  const base = (number("tasks") / 1000) * number("baseline");
  const route = (number("tasks") / 1000) * number("routed");
  const difference = base - route;
  const fee = (Math.max(0, difference) * number("share")) / 100;
  const net = difference - fee;
  return (
    <div className="calculator">
      <div className="calculator-inputs">
        <span className="section-label">
          <span>Cálculo</span> Supuestos editables
        </span>
        {fields.map(([key, label, , min, max, step]) => (
          <label key={key} htmlFor={`${id}-${key}`}>
            {label}
            <input
              type="number"
              id={`${id}-${key}`}
              min={min}
              max={max}
              step={step}
              value={values[key]}
              onChange={(event) =>
                setValues((current) => ({ ...current, [key]: event.target.value }))
              }
            />
          </label>
        ))}
        <button
          className="swiss-button button-outline"
          type="button"
          onClick={() => setValues(initial)}
        >
          Restablecer ejemplo
        </button>
      </div>
      <div className="calculator-result" data-tone="inverse" aria-live="polite">
        <span className="section-label">
          <span>Resultado</span> Estimación mensual
        </span>
        {valid ? (
          <>
            <p className="counter-readout" key={net}>
              <span className="sr-only">{money.format(net)}</span>
              <span aria-hidden="true">
                {Array.from(money.format(net), (digit, index) => (
                  <span className="counter-digit" key={index}>
                    {digit}
                  </span>
                ))}
              </span>
            </p>
            <p>Diferencia tras la comisión</p>
            <dl>
              {[
                ["Referencia", base],
                ["Ruta", route],
                ["Comisión", fee],
              ].map(([label, amount]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{money.format(Number(amount))}</dd>
                </div>
              ))}
            </dl>
          </>
        ) : (
          <p className="cluster">
            <Icon name="notice" />
            Introduce valores dentro de los rangos indicados.
          </p>
        )}
      </div>
    </div>
  );
}
