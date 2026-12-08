"use client";

import { useState } from "react";
import { extractionExamples, grokExtractionRoute } from "@/data/grok-extraction";
import type { GrokExtractionResponse } from "@/lib/grok-extraction";
import { CodeSample } from "./code-block";

export function GrokExtraction({
  results,
}: {
  results: { id: string; response: GrokExtractionResponse | null }[] | null;
}) {
  const [example, setExample] = useState<(typeof extractionExamples)[number]>(
    extractionExamples[0],
  );
  const [showResult, setShowResult] = useState(false);
  const response = results?.find(({ id }) => id === example.id)?.response;

  return (
    <div className="playground-board">
      <form
        className="playground-input stack"
        onSubmit={(event) => {
          event.preventDefault();
          setShowResult(true);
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
              setShowResult(false);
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
        {response && (
          <button className="swiss-button button-primary" type="submit">
            Ver extracción de Grok
          </button>
        )}
      </form>
      <div className="playground-output" data-tone="inverse">
        <div className="playground-result stack">
          <strong>Respuesta de la API de Grok</strong>
          <p>{grokExtractionRoute.reason}</p>
          {response ? (
            <p role="status">
              {showResult
                ? `Modelo: ${response.model}. La respuesta cumple el esquema JSON.`
                : "Grok procesó este pedido al preparar el despliegue. Abre la respuesta para ver el JSON."}
            </p>
          ) : (
            <p role="status">
              {results
                ? "No se pudo obtener una respuesta válida de Grok para este pedido."
                : "La conexión a Grok todavía está pendiente de configuración."}
            </p>
          )}
          {showResult && response && <CodeSample code={JSON.stringify(response.result, null, 2)} />}
        </div>
      </div>
    </div>
  );
}
