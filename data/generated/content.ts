// Generado por scripts/generate-content.ts.
import type { Frontmatter } from "../content-schema";

type Entry = { kind: "docs" | "blog"; path: string; slug: string; source: string; meta: Frontmatter; headings: { id: string; title: string }[]; minutes: number };

export const contentEntries: readonly Entry[] = [
  {
    "kind": "blog",
    "path": "/blog/por-que-enrutar-modelos",
    "slug": "por-que-enrutar-modelos",
    "source": "content/blog/por-que-enrutar-modelos.mdx",
    "meta": {
      "title": "Por qué enrutar modelos",
      "description": "Un criterio de selección por tarea permite reservar capacidad cuando aporta valor.",
      "date": "[fecha pendiente]",
      "tags": [
        "Enrutamiento"
      ],
      "order": 1,
      "draft": true,
      "author": "[nombre pendiente]"
    },
    "headings": [
      {
        "title": "Las peticiones llegan mezcladas",
        "id": "las-peticiones-llegan-mezcladas"
      },
      {
        "title": "Primero, decide qué opciones sirven",
        "id": "primero-decide-qué-opciones-sirven"
      },
      {
        "title": "Comprueba el recorrido",
        "id": "comprueba-el-recorrido"
      }
    ],
    "minutes": 1
  },
  {
    "kind": "blog",
    "path": "/blog/coste-ia-por-tarea",
    "slug": "coste-ia-por-tarea",
    "source": "content/blog/coste-ia-por-tarea.mdx",
    "meta": {
      "title": "Cómo pensar el coste de la IA por tarea",
      "description": "Cuenta contexto, salida, validaciones y reintentos antes de comparar rutas.",
      "date": "[fecha pendiente]",
      "tags": [
        "Coste"
      ],
      "order": 2,
      "draft": true,
      "author": "[nombre pendiente]"
    },
    "headings": [
      {
        "title": "El denominador correcto",
        "id": "el-denominador-correcto"
      },
      {
        "title": "Registra el coste de cada paso",
        "id": "registra-el-coste-de-cada-paso"
      },
      {
        "title": "Haz visible el volumen",
        "id": "haz-visible-el-volumen"
      }
    ],
    "minutes": 1
  },
  {
    "kind": "blog",
    "path": "/blog/modelo-suficientemente-bueno",
    "slug": "modelo-suficientemente-bueno",
    "source": "content/blog/modelo-suficientemente-bueno.mdx",
    "meta": {
      "title": "Qué es un modelo suficientemente bueno",
      "description": "Define qué debe cumplir una respuesta antes de decidir cuánta capacidad necesita.",
      "date": "[fecha pendiente]",
      "tags": [
        "Calidad"
      ],
      "order": 3,
      "draft": true,
      "author": "[nombre pendiente]"
    },
    "headings": [
      {
        "title": "Define la respuesta aceptable",
        "id": "define-la-respuesta-aceptable"
      },
      {
        "title": "Revisa resultados a ciegas",
        "id": "revisa-resultados-a-ciegas"
      },
      {
        "title": "Ruta con un margen de seguridad",
        "id": "ruta-con-un-margen-de-seguridad"
      }
    ],
    "minutes": 1
  },
  {
    "kind": "docs",
    "path": "/docs/empezar",
    "slug": "empezar",
    "source": "content/docs/empezar.mdx",
    "meta": {
      "title": "Conceptos de la API",
      "description": "Aprende los conceptos que usa una política de enrutamiento.",
      "date": "[fecha pendiente]",
      "tags": [
        "Guía"
      ],
      "order": 1,
      "draft": true
    },
    "headings": [
      {
        "title": "Petición y tarea",
        "id": "petición-y-tarea"
      },
      {
        "title": "Modelo elegible",
        "id": "modelo-elegible"
      },
      {
        "title": "Referencia y respaldo",
        "id": "referencia-y-respaldo"
      }
    ],
    "minutes": 1
  },
  {
    "kind": "docs",
    "path": "/docs/inicio-rapido",
    "slug": "inicio-rapido",
    "source": "content/docs/inicio-rapido.mdx",
    "meta": {
      "title": "Inicio rápido",
      "description": "Construye una petición de ejemplo y lee el modelo que se habría elegido.",
      "date": "[fecha pendiente]",
      "tags": [
        "Guía"
      ],
      "order": 2,
      "draft": true
    },
    "headings": [
      {
        "title": "1. Prepara el cliente",
        "id": "1-prepara-el-cliente"
      },
      {
        "title": "2. Envía los mensajes",
        "id": "2-envía-los-mensajes"
      },
      {
        "title": "3. Lee la ruta elegida",
        "id": "3-lee-la-ruta-elegida"
      }
    ],
    "minutes": 1
  },
  {
    "kind": "docs",
    "path": "/docs/autenticacion",
    "slug": "autenticacion",
    "source": "content/docs/autenticacion.mdx",
    "meta": {
      "title": "Autenticación",
      "description": "Lee cómo se gestionarían claves, permisos y errores de autorización.",
      "date": "[fecha pendiente]",
      "tags": [
        "Guía"
      ],
      "order": 3,
      "draft": true
    },
    "headings": [
      {
        "title": "Clave del servidor",
        "id": "clave-del-servidor"
      },
      {
        "title": "Ciclo de vida",
        "id": "ciclo-de-vida"
      },
      {
        "title": "Respuestas de autorización",
        "id": "respuestas-de-autorización"
      }
    ],
    "minutes": 1
  },
  {
    "kind": "docs",
    "path": "/docs/enrutamiento",
    "slug": "enrutamiento",
    "source": "content/docs/enrutamiento.mdx",
    "meta": {
      "title": "Enrutamiento",
      "description": "Define la prioridad, las capacidades requeridas y la política de respaldo.",
      "date": "[fecha pendiente]",
      "tags": [
        "Guía"
      ],
      "order": 4,
      "draft": true
    },
    "headings": [
      {
        "title": "Prioridad de la petición",
        "id": "prioridad-de-la-petición"
      },
      {
        "title": "Pistas y restricciones",
        "id": "pistas-y-restricciones"
      },
      {
        "title": "Respaldo",
        "id": "respaldo"
      }
    ],
    "minutes": 1
  },
  {
    "kind": "docs",
    "path": "/docs/api/chat-completions",
    "slug": "api/chat-completions",
    "source": "content/docs/api/chat-completions.mdx",
    "meta": {
      "title": "Chat completions",
      "description": "Referencia de mensajes, parámetros y metadatos de selección.",
      "date": "[fecha pendiente]",
      "tags": [
        "API"
      ],
      "order": 5,
      "draft": true
    },
    "headings": [
      {
        "title": "Petición POST",
        "id": "petición-post"
      },
      {
        "title": "Campos de respuesta",
        "id": "campos-de-respuesta"
      },
      {
        "title": "Respuesta de ejemplo",
        "id": "respuesta-de-ejemplo"
      }
    ],
    "minutes": 1
  },
  {
    "kind": "docs",
    "path": "/docs/api/modelos",
    "slug": "api/modelos",
    "source": "content/docs/api/modelos.mdx",
    "meta": {
      "title": "API de modelos",
      "description": "Consulta la estructura del catálogo y sus campos.",
      "date": "[fecha pendiente]",
      "tags": [
        "API"
      ],
      "order": 6,
      "draft": true
    },
    "headings": [
      {
        "title": "Petición GET",
        "id": "petición-get"
      },
      {
        "title": "Uso del catálogo",
        "id": "uso-del-catálogo"
      }
    ],
    "minutes": 1
  },
  {
    "kind": "docs",
    "path": "/docs/api/errores",
    "slug": "api/errores",
    "source": "content/docs/api/errores.mdx",
    "meta": {
      "title": "Errores de API",
      "description": "Identifica errores de entrada, credenciales, capacidad y respaldo.",
      "date": "[fecha pendiente]",
      "tags": [
        "API"
      ],
      "order": 7,
      "draft": true
    },
    "headings": [
      {
        "title": "Formato",
        "id": "formato"
      },
      {
        "title": "Reintentos",
        "id": "reintentos"
      }
    ],
    "minutes": 1
  },
  {
    "kind": "docs",
    "path": "/docs/sdks",
    "slug": "sdks",
    "source": "content/docs/sdks.mdx",
    "meta": {
      "title": "SDK y clientes",
      "description": "Desarrolla la integración con un cliente HTTP que admita una URL configurable.",
      "date": "[fecha pendiente]",
      "tags": [
        "Guía"
      ],
      "order": 8,
      "draft": true
    },
    "headings": [
      {
        "title": "Clientes compatibles",
        "id": "clientes-compatibles"
      },
      {
        "title": "Adaptar la integración",
        "id": "adaptar-la-integración"
      }
    ],
    "minutes": 1
  },
  {
    "kind": "docs",
    "path": "/docs/limites",
    "slug": "limites",
    "source": "content/docs/limites.mdx",
    "meta": {
      "title": "Límites",
      "description": "Dimensiona el contexto, los tiempos de espera y el presupuesto.",
      "date": "[fecha pendiente]",
      "tags": [
        "Guía"
      ],
      "order": 9,
      "draft": true
    },
    "headings": [
      {
        "title": "Volumen y contexto",
        "id": "volumen-y-contexto"
      },
      {
        "title": "Tiempo y presupuesto",
        "id": "tiempo-y-presupuesto"
      }
    ],
    "minutes": 1
  },
  {
    "kind": "docs",
    "path": "/docs/glosario",
    "slug": "glosario",
    "source": "content/docs/glosario.mdx",
    "meta": {
      "title": "Glosario",
      "description": "Definiciones de política, contexto, calidad, coste y respaldo.",
      "date": "[fecha pendiente]",
      "tags": [
        "Guía"
      ],
      "order": 10,
      "draft": true
    },
    "headings": [
      {
        "title": "Política",
        "id": "política"
      },
      {
        "title": "Ventana de contexto",
        "id": "ventana-de-contexto"
      },
      {
        "title": "Respaldo",
        "id": "respaldo"
      },
      {
        "title": "Calidad suficiente",
        "id": "calidad-suficiente"
      }
    ],
    "minutes": 1
  },
  {
    "kind": "docs",
    "path": "/docs/preguntas-frecuentes",
    "slug": "preguntas-frecuentes",
    "source": "content/docs/preguntas-frecuentes.mdx",
    "meta": {
      "title": "Preguntas frecuentes",
      "description": "Respuestas sobre disponibilidad, compatibilidad y estimaciones.",
      "date": "[fecha pendiente]",
      "tags": [
        "Guía"
      ],
      "order": 11,
      "draft": true
    },
    "headings": [
      {
        "title": "¿Dónde pruebo una petición?",
        "id": "dónde-pruebo-una-petición"
      },
      {
        "title": "¿Puedo exigir capacidades?",
        "id": "puedo-exigir-capacidades"
      },
      {
        "title": "¿Cómo leo el coste estimado?",
        "id": "cómo-leo-el-coste-estimado"
      }
    ],
    "minutes": 1
  }
];
