"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Icon } from "@/components/brand/icon";
import { Tabs } from "@/components/ui/tabs";
import { examples, policies, simulate, type Policy } from "@/data/simulation";
import { CodeSample } from "./code-block";
import { StreamingText } from "./route-demo";

export function Playground() {
  const ids = useId();
  const [prompt, setPrompt] = useState<string>(examples[0].prompt);
  const [policy, setPolicy] = useState<Policy>("balanced");
  const [result, setResult] = useState<ReturnType<typeof simulate>>();
  const [running, setRunning] = useState(false);
  const [error, setError] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  function run(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (running) return;
    const value = prompt.trim();
    if (!value) {
      setError("Introduce una petición o elige un ejemplo.");
      return;
    }
    setError("");
    setRunning(true);
    setResult(undefined);
    function finish() {
      setRunning(false);
      setResult(simulate(value, policy));
    }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) finish();
    else timer.current = setTimeout(finish, 250);
  }
  return (
    <div className="playground-board">
      <form className="playground-input stack" onSubmit={run}>
        <div className="trace-header">
          <span>
            <Icon name="code" size={16} />
            Petición
          </span>
          <span>Simulación</span>
        </div>
        <label htmlFor={`${ids}-prompt`}>Texto de ejemplo</label>
        <textarea
          id={`${ids}-prompt`}
          value={prompt}
          maxLength={2000}
          rows={6}
          required
          disabled={running}
          aria-invalid={Boolean(error)}
          aria-describedby={`${ids}-error`}
          onChange={(event) => {
            setPrompt(event.target.value);
            setError("");
          }}
        />
        <div id={`${ids}-error`} role="alert">
          {error}
        </div>
        <div className="cluster playground-examples">
          {examples.map((example) => (
            <button
              key={example.title}
              className="swiss-button button-outline"
              type="button"
              disabled={running}
              onClick={() => {
                setPrompt(example.prompt);
                setError("");
              }}
            >
              {example.title}
            </button>
          ))}
        </div>
        <label htmlFor={`${ids}-policy`}>Política</label>
        <select
          id={`${ids}-policy`}
          disabled={running}
          value={policy}
          onChange={(event) => setPolicy(event.target.value as Policy)}
        >
          {policies.map(([value, name]) => (
            <option key={value} value={value}>
              {name}
            </option>
          ))}
        </select>
        <button type="submit" className="swiss-button button-signal" disabled={running}>
          {running ? "Simulando…" : "Simular petición"}
          <Icon name="arrow" size={17} />
        </button>
      </form>
      <div className="playground-output" data-tone="inverse" aria-busy={running}>
        <div className="trace-header">
          <span>
            <Icon name="route" size={16} />
            Resultado
          </span>
          <span>Simulación</span>
        </div>
        <div className="playground-result stack">
          {running ? (
            <div className="playground-skeleton" role="status">
              Evaluando una ruta simulada…
            </div>
          ) : result ? (
            <>
              <p aria-live="polite">
                <strong>Modelo elegido</strong>
                <br />
                {result.response.model}
              </p>
              <div
                className="cost-bar"
                role="img"
                aria-label={`Coste relativo: ${result.response.routing.relative_cost}`}
              >
                {[0, 1, 2].map((unit) => (
                  <i key={unit} data-active={unit <= result.index} />
                ))}
                <span>{result.response.routing.relative_cost}</span>
              </div>
              <p className="section-label">
                <span>Salida</span> Respuesta simulada
              </p>
              <StreamingText value={result.reply} />
              <Tabs
                label="JSON de la simulación"
                items={(
                  [
                    ["Petición", result.request],
                    ["Respuesta", result.response],
                  ] as const
                ).map(([title, data]) => ({
                  title,
                  content: <CodeSample code={JSON.stringify(data, null, 2)} />,
                }))}
              />
            </>
          ) : (
            <p>
              Ejecuta la petición para ver el modelo, la estimación relativa y el JSON de ejemplo.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
