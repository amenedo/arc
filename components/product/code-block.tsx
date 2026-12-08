"use client";

import { useState } from "react";
import { Icon } from "@/components/brand/icon";
import { Tabs } from "@/components/ui/tabs";
import { requestExamples } from "@/data/code-examples";

export function CodeSample({
  code,
  language = "json",
  highlighted,
}: {
  code: string;
  language?: string;
  highlighted?: string;
}) {
  const [copy, setCopy] = useState("");
  return (
    <div className="code-sample" data-tone="inverse">
      <div className="code-top">
        <span>{language} · Ejemplo</span>
        <button
          type="button"
          className="icon-button"
          aria-label="Copiar código"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(code);
              setCopy("Copiado");
            } catch {
              setCopy("No se pudo copiar. Selecciona el código para copiarlo.");
            }
          }}
        >
          <Icon name="copy" size={17} />
        </button>
      </div>
      <pre tabIndex={0} aria-label="Ejemplo de código">
        {highlighted === undefined ? (
          <code>{code}</code>
        ) : (
          <code dangerouslySetInnerHTML={{ __html: highlighted }} />
        )}
      </pre>
      <span role="status" className={copy ? "code-feedback" : "sr-only"}>
        {copy}
      </span>
    </div>
  );
}

export function CodeTabs({
  prompt,
  examples,
}: {
  prompt?: string;
  examples?: readonly { title: string; code: string; language: string; highlighted?: string }[];
}) {
  const snippets = examples ?? requestExamples(prompt);
  return (
    <Tabs
      label="Lenguaje del ejemplo"
      items={snippets.map((snippet) => ({
        title: snippet.title,
        content: (
          <CodeSample
            code={snippet.code}
            language={snippet.language}
            highlighted={"highlighted" in snippet ? snippet.highlighted : undefined}
          />
        ),
      }))}
    />
  );
}
