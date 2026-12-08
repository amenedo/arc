"use client";

import { useState } from "react";
import { extractionExamples, extractionSchema, grokExtractionRoute } from "@/data/grok-extraction";
import { CodeSample } from "./code-block";

export function GrokExtraction() {
  const [example, setExample] = useState<(typeof extractionExamples)[number]>(
    extractionExamples[0],
  );
  const [result, setResult] = useState<typeof example.expected | null>(null);

  return (
    <div className="playground-board">
      <form
        className="playground-input stack"
        onSubmit={(event) => {
          event.preventDefault();
          setResult(example.expected);
        }}
      >
        <p>Extrae el producto, la cantidad y la fecha de entrega de un pedido en español.</p>
        <label htmlFor="grok-extraction-example">Pedido ficticio</label>
        <select
          id="grok-extraction-example"
          value={example.id}
          onChange={(event) => {
            const selected = extractionExamples.find(({ id }) => id === event.target.value);
            if (selected) {
              setExample(selected);
              setResult(null);
            }
          }}
        >
          {extractionExamples.map(({ id, label }) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
        <p>{example.text}</p>
        <button className="swiss-button button-primary" type="submit">
          Simular extracción
        </button>
      </form>
      <div className="playground-output" data-tone="inverse">
        <div className="playground-result stack">
          <strong>Resultado simulado</strong>
          <p>La demo usa ejemplos preparados y funciona sin llamar a la API de Grok.</p>
          <p>Proveedor previsto: {grokExtractionRoute.provider}</p>
          <p>{grokExtractionRoute.reason}</p>
          <p role="status">
            {result
              ? extractionSchema.safeParse(result).success
                ? "La salida cumple el esquema."
                : "La salida no cumple el esquema."
              : "Ejecuta la simulación para ver el JSON."}
          </p>
          {result && <CodeSample code={JSON.stringify(result, null, 2)} />}
        </div>
      </div>
    </div>
  );
}
