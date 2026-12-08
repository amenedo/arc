import { z } from "zod";

const useCaseSchema = z.object({
  slug: z.string().regex(/^[a-z-]+$/),
  title: z.string().min(2),
  description: z.string().min(10),
  problem: z.string().min(10),
  small: z.string().min(10),
  advanced: z.string().min(10),
  prompt: z.string().min(10),
  check: z.string().min(10),
});

export const useCases = z
  .array(useCaseSchema)
  .length(6)
  .parse([
    {
      slug: "atencion-al-cliente",
      title: "Atención al cliente",
      description: "Distingue consultas de rutina y conversaciones que necesitan contexto.",
      problem:
        "Una misma cola recibe preguntas sobre envíos, peticiones de facturación y reclamaciones que requieren revisar varios mensajes.",
      small:
        "Clasifica el motivo de contacto y redacta respuestas sobre información ya confirmada en la ayuda.",
      advanced:
        "Lee conversaciones largas y prepara un resumen para revisión humana cuando hay instrucciones contradictorias.",
      prompt:
        "Clasifica este mensaje como envío, factura u otro: «¿Dónde aparece el estado de mi pedido de prueba?»",
      check:
        "Comprueba la categoría y exige confirmación humana antes de tomar decisiones sobre una cuenta.",
    },
    {
      slug: "resumen-de-documentos",
      title: "Resumen de documentos",
      description: "Ajusta el modelo a la extensión y a la precisión de las referencias.",
      problem:
        "El equipo necesita extraer decisiones de actas cortas y reconciliar prioridades dispersas en informes relacionados.",
      small: "Extrae tres puntos de un texto breve que ya está ordenado por secciones.",
      advanced:
        "Cruza secciones distantes y conserva una referencia para cada decisión cuando hay varias versiones del documento.",
      prompt:
        "Resume este acta ficticia en decisiones y preguntas abiertas. Cita el párrafo de origen.",
      check: "Verifica con una muestra si los hechos del resumen aparecen en las fuentes.",
    },
    {
      slug: "asistentes-de-codigo",
      title: "Asistentes de código",
      description: "Diferencia un cambio local de una revisión que cruza módulos.",
      problem:
        "Las pequeñas consultas y las revisiones de arquitectura comparten el mismo asistente, aunque utilizan un contexto muy distinto.",
      small: "Convierte un ejemplo aislado de formato JSON o explica la firma de una función.",
      advanced:
        "Relaciona cambios de tipos entre módulos y propone pruebas para los contratos públicos.",
      prompt:
        "Explica cómo validar el resultado de esta función ficticia que transforma un objeto en una etiqueta.",
      check: "Ejecuta pruebas unitarias y revisa cómo se tratan los casos vacíos.",
    },
    {
      slug: "extraccion-de-datos",
      title: "Clasificación y extracción de datos",
      description: "Usa esquemas de salida y deriva los casos ambiguos.",
      problem:
        "Los formularios y documentos llegan con formatos distintos y algunos campos están incompletos.",
      small: "Extrae campos de ejemplo con etiquetas constantes y un esquema corto.",
      advanced:
        "Asocia campos distribuidos entre líneas o resuelve ambigüedades con el contexto disponible.",
      prompt:
        "Extrae producto y cantidad: «Cuaderno ficticio, 3 unidades». Devuelve un objeto JSON.",
      check: "Valida tipo y rango. Marca un campo como desconocido si no consta en el documento.",
    },
    {
      slug: "busqueda-y-rag",
      title: "Búsqueda y RAG",
      description: "Responde con contexto recuperado y conserva sus referencias.",
      problem:
        "Un buscador interno recupera fragmentos cercanos a una pregunta, con distinta relevancia y fecha.",
      small: "Reordena resultados breves a partir de una consulta específica.",
      advanced:
        "Contrasta pasajes en conflicto y sintetiza una respuesta con referencias trazables.",
      prompt:
        "Responde con una de las dos notas de prueba. Da su identificador y di si faltan datos.",
      check:
        "Mide cobertura de citas y comprueba que las respuestas quedan limitadas al material recuperado.",
    },
    {
      slug: "educacion",
      title: "Educación y tutorías",
      description: "Reserva atención adicional para las explicaciones con varios pasos.",
      problem:
        "Un asistente de estudio combina preguntas cortas con ejercicios que requieren detectar un razonamiento incorrecto.",
      small: "Genera tarjetas de repaso a partir de definiciones ya revisadas.",
      advanced:
        "Propone una secuencia de pistas o analiza distintos enfoques para resolver un ejercicio.",
      prompt: "Prepara tres pistas para resolver 2x + 3 = 9. Deja el resultado al final.",
      check:
        "Revisa exactitud y adecuación al nivel. Evita introducir datos personales del alumnado.",
    },
  ]);
