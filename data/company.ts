export const company = {
  mission:
    "Ayudar a los equipos a usar la capacidad de IA que requiere cada tarea y a entender el coste de sus decisiones.",
  values: [
    [
      "Coste por tarea",
      "Medimos el recorrido completo, incluidos los reintentos y verificaciones.",
    ],
    [
      "Capacidades explícitas",
      "La política parte de requisitos que el equipo puede leer y ajustar.",
    ],
    ["Decisiones revisables", "Cada ruta debería dejar un motivo que se pueda explicar."],
    [
      "Pruebas reproducibles",
      "Preparamos entradas y criterios compartidos antes de medir resultados.",
    ],
    [
      "Datos mínimos",
      "Diseñamos la integración para limitar el contenido que se guarda y para aislar las credenciales.",
    ],
  ],
  work: "Partimos de tareas representativas y contrastamos qué rutas satisfacen el mismo criterio. Documentamos los supuestos, los casos límite y la forma en que el equipo puede corregir una política.",
  team: "[equipo pendiente]",
  author: "[nombre pendiente]",
  contactTypes: ["Producto", "Empresa", "Seguridad", "Prensa", "Otra consulta"],
  arcOne: [
    [
      "Coordinar",
      "Dividir una petición en aportaciones de varios modelos cuando el trabajo lo necesite.",
    ],
    ["Sintetizar", "Combinar aportaciones en una respuesta única que el usuario pueda revisar."],
    [
      "Usar capacidad con criterio",
      "Aprovechar modelos pequeños en tareas acotadas y reservar más capacidad para decisiones complejas.",
    ],
  ],
} as const;
