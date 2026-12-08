export const endpoint = "https://api.arc.example/v1/chat/completions";

export function requestExamples(prompt = "Clasifica este mensaje ficticio: ¿Dónde veo mi pedido?") {
  const request = {
    model: "arc-auto",
    messages: [{ role: "user", content: prompt }],
    routing: { policy: "balanced" },
  };
  const json = JSON.stringify(request, null, 2);
  return [
    {
      title: "curl",
      language: "bash",
      code: `curl "${endpoint}" \\\n  -H "Authorization: Bearer CLAVE_DE_EJEMPLO" \\\n  -H "Content-Type: application/json" \\\n  --data-binary @peticion.json\n\n# peticion.json\n${json}`,
    },
    {
      title: "JavaScript",
      language: "javascript",
      code: `const respuesta = await fetch("${endpoint}", {\n  method: "POST",\n  headers: {\n    "Authorization": "Bearer CLAVE_DE_EJEMPLO",\n    "Content-Type": "application/json"\n  },\n  body: JSON.stringify(${json})\n});\nconsole.log(await respuesta.json());`,
    },
    {
      title: "Python",
      language: "python",
      code: `import json\nfrom urllib.request import Request, urlopen\n\ndatos = ${json}\npeticion = Request(\n    "${endpoint}",\n    data=json.dumps(datos).encode(),\n    headers={"Authorization": "Bearer CLAVE_DE_EJEMPLO",\n             "Content-Type": "application/json"},\n    method="POST",\n)\nwith urlopen(peticion) as respuesta:\n    print(respuesta.read().decode())`,
    },
  ] as const;
}
export const apiFields = [
  ["model", "Texto", "Identificador general arc-auto en las peticiones de ejemplo."],
  ["messages", "Lista", "Mensajes con rol y contenido enviados por el cliente."],
  ["routing.policy", "Texto", "Prioridad de coste y capacidad dentro de las rutas elegibles."],
  ["choices[].message", "Objeto", "Contenido devuelto por el modelo de la simulación."],
  ["routing.selected_model", "Texto", "Nivel o modelo que eligió la política."],
  [
    "routing.estimated_cost",
    "Número o null",
    "Coste estimado de la ruta. Los ejemplos no lo fijan.",
  ],
  ["routing.relative_cost", "Texto", "Coste relativo bajo, medio o alto."],
] as const;
export const apiErrors = [
  ["400", "invalid_request", "Revisa los campos y el formato de la petición."],
  ["401", "invalid_key", "Comprueba la credencial y el encabezado."],
  ["403", "insufficient_scope", "Comprueba el ámbito del proyecto."],
  ["422", "no_eligible_model", "Revisa las capacidades o familias permitidas."],
  ["429", "rate_limit", "Reduce el ritmo y respeta el intervalo indicado."],
  ["503", "route_unavailable", "Revisa la política de respaldo y el límite de intentos."],
] as const;
