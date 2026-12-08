import type { PageInfo } from "./site.ts";

export const navGroups = [
  [
    "Producto",
    [
      ["/producto", "Enrutador", "Componentes y criterios de decisión."],
      ["/como-funciona", "Cómo funciona", "Recorre las cinco etapas."],
      ["/modelos", "Modelos", "Familias, capacidades y tipos de modelos."],
      ["/precios", "Precios", "Compara costes por tarea."],
      ["/playground", "Playground", "Simula el recorrido de una petición."],
      ["/arc-1", "Arc 1", "El próximo paso del enrutador."],
      ["/seguridad", "Seguridad", "Claves, permisos y tratamiento de datos."],
    ],
  ],
  [
    "Soluciones",
    [
      ["/casos-de-uso", "Casos de uso", "Seis tareas con rutas distintas."],
      ["/casos-de-uso/atencion-al-cliente", "Atención al cliente", "Clasifica y deriva consultas."],
      [
        "/casos-de-uso/resumen-de-documentos",
        "Resumen de documentos",
        "Conserva las referencias relevantes.",
      ],
      [
        "/casos-de-uso/asistentes-de-codigo",
        "Asistentes de código",
        "Ajusta el alcance de cada cambio.",
      ],
      [
        "/casos-de-uso/extraccion-de-datos",
        "Extracción de datos",
        "Devuelve campos y valida el formato.",
      ],
      ["/casos-de-uso/busqueda-y-rag", "Búsqueda y RAG", "Responde con contexto recuperado."],
      ["/casos-de-uso/educacion", "Educación y tutorías", "Explica y adapta ejercicios."],
    ],
  ],
  [
    "Desarrolladores",
    [
      ["/docs", "Documentación", "Guías y referencia de la API."],
      ["/docs/inicio-rapido", "Inicio rápido", "Anatomía de una petición."],
      ["/docs/api/chat-completions", "Referencia de API", "Campos, tipos y respuesta."],
      ["/docs/sdks", "SDK", "Integración con clientes compatibles."],
      ["/changelog", "Registro de cambios", "Evolución del proyecto."],
      ["/estado", "Estado", "Herramientas disponibles en esta web."],
    ],
  ],
  [
    "Recursos",
    [
      ["/blog", "Blog", "Notas sobre coste, calidad y enrutamiento."],
      ["/por-que-arc", "Comparar opciones", "Criterios para elegir arquitectura."],
      ["/brand", "Marca", "Identidad y archivos descargables."],
      ["/mapa-del-sitio", "Mapa del sitio", "Índice de páginas públicas."],
    ],
  ],
  [
    "Empresa",
    [
      ["/empresa", "Sobre arc.", "Misión y forma de trabajar."],
      ["/contacto", "Contacto", "Envía una consulta."],
    ],
  ],
] as const;

export const legalLinks = [
  ["/privacidad", "Privacidad"],
  ["/terminos", "Términos"],
  ["/cookies", "Cookies"],
  ["/aviso-legal", "Aviso legal"],
] as const;

export const primaryNav = [
  ["/producto", "Producto"],
  ["/modelos", "Modelos"],
  ["/precios", "Precios"],
  ["/docs", "Docs"],
] as const;

export const pageGroups: readonly PageInfo[] = [
  {
    path: "/",
    title: "Cada petición, al modelo justo.",
    description: "Enrutamiento de modelos de IA por tarea.",
    section: "Producto",
    number: "01",
  },
  ...navGroups.flatMap(([section, links], groupIndex) =>
    links.map(([path, title, description], index) => ({
      path,
      title,
      description,
      section,
      number: String(groupIndex * 10 + index + 2).padStart(2, "0"),
    })),
  ),
  ...legalLinks.map(([path, title], index) => ({
    path,
    title,
    description: `Información sobre ${title.toLowerCase()} en arc.`,
    section: "Legal",
    number: String(61 + index),
  })),
];
