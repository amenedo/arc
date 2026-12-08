import hljs from "highlight.js/lib/core";
import bash from "highlight.js/lib/languages/bash";
import javascript from "highlight.js/lib/languages/javascript";
import python from "highlight.js/lib/languages/python";
import json from "highlight.js/lib/languages/json";
import { apiErrors, apiFields, requestExamples } from "@/data/code-examples";
import { examples, simulate } from "@/data/simulation";
import { Table } from "@/components/ui/system";
import { CodeSample as ClientCodeSample, CodeTabs as ClientCodeTabs } from "./code-block";

hljs.registerLanguage("bash", bash);
hljs.registerLanguage("javascript", javascript);
hljs.registerLanguage("python", python);
hljs.registerLanguage("json", json);

function highlight(code: string, language: string) {
  return hljs.highlight(code, { language }).value;
}

export function CodeTabs() {
  const snippets = requestExamples().map((entry) => ({
    ...entry,
    highlighted: highlight(entry.code, entry.language),
  }));
  return <ClientCodeTabs examples={snippets} />;
}
export function CodeSample({ code }: { code: string }) {
  return <ClientCodeSample code={code} highlighted={highlight(code, "json")} />;
}

export function ApiFields() {
  return (
    <Table
      label="Campos de chat completions"
      columns={["Campo", "Tipo", "Descripción"]}
      rows={apiFields}
    />
  );
}
export function ErrorCodes() {
  return (
    <Table
      label="Códigos de error de ejemplo"
      columns={["HTTP", "Código", "Acción"]}
      rows={apiErrors}
    />
  );
}
export function ResponseExample() {
  const { response } = simulate(examples[0].prompt, "balanced");
  return <CodeSample code={JSON.stringify(response, null, 2)} />;
}
