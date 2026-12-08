import assert from "node:assert/strict";
import { extractionExamples } from "../data/grok-extraction.ts";
import { extractWithGrok } from "../lib/grok-extraction.ts";

const mockResponse = (result: unknown) =>
  Response.json({
    status: "completed",
    model: "grok-simulado",
    output: [{ type: "message", content: [{ type: "output_text", text: JSON.stringify(result) }] }],
  });
const simulatedConfig = { apiKey: "clave-ficticia", model: "grok-simulado" };

if (process.argv[2] === "--live") {
  const example = extractionExamples.find(({ id }) => id === (process.argv[3] ?? "fecha"));
  const apiKey = process.env.XAI_API_KEY?.trim();
  const model = process.env.XAI_MODEL?.trim();
  if (!example || !apiKey || !model)
    throw new Error(
      "Indica un caso válido y configura XAI_API_KEY y XAI_MODEL en el entorno local.",
    );
  const response = await extractWithGrok(example.text, { apiKey, model });
  console.log(JSON.stringify(response, null, 2));
  assert.deepEqual(response.result, example.expected);
} else {
  for (const example of extractionExamples) {
    const response = await extractWithGrok(example.text, simulatedConfig, async (url, init) => {
      assert.equal(url, "https://api.x.ai/v1/responses");
      const request = JSON.parse(String(init?.body));
      assert.equal(request.input[1].content, example.text);
      assert.equal(request.store, false);
      assert.equal(request.text.format.type, "json_schema");
      assert.equal(request.text.format.schema.additionalProperties, false);
      return mockResponse(example.expected);
    });
    assert.deepEqual(response.result, example.expected);
  }
  await assert.rejects(() =>
    extractWithGrok(extractionExamples[0].text, simulatedConfig, async () =>
      mockResponse({ producto: "filtros", cantidad: "doce", fecha_entrega: null }),
    ),
  );
  await assert.rejects(
    () =>
      extractWithGrok(
        extractionExamples[0].text,
        simulatedConfig,
        async () => new Response(null, { status: 429 }),
      ),
    /HTTP 429/,
  );
  console.log(
    "Tres respuestas simuladas, un resultado inválido y un error de proveedor verificados.",
  );
}
