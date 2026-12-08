export const home = {
  kicker: "Enrutador de modelos de IA",
  title: ["Cada petición,", "al modelo justo."],
  description:
    "Clasificar un mensaje y revisar un documento largo piden modelos distintos. arc. parte de la tarea, sus requisitos y su coste.",
} as const;

export const steps = [
  ["Petición", "El cliente envía mensajes y señala requisitos de formato, contexto o capacidades."],
  ["Análisis", "La política clasifica la dificultad y descarta rutas que incumplen restricciones."],
  ["Elección", "Se estima el coste entre los modelos elegibles y se evalúa el umbral de calidad."],
  [
    "Respuesta",
    "El modelo seleccionado devuelve contenido. Un fallo elegible puede activar un respaldo.",
  ],
  ["Registro", "Se adjuntan el nivel elegido, la razón y los costes estimados de la operación."],
] as const;

export const routerParts = [
  [
    "Clasificador de dificultad",
    "Describe la tarea, el formato y las señales de complejidad. Una pista de usuario ayuda a decidir el umbral.",
  ],
  [
    "Tabla de modelos",
    "Propone un inventario de capacidades, tipos y restricciones por familia. Los valores confirmados se incorporarán tras validar cada despliegue.",
  ],
  [
    "Política de coste y calidad",
    "Busca la opción elegible de menor coste esperado que alcance el umbral configurado para la tarea.",
  ],
  [
    "Respaldo",
    "Conserva las restricciones si la ruta inicial falla. El motivo del intento alternativo quedaría registrado.",
  ],
  [
    "Registro y panel",
    "Presenta el modelo elegido, los intentos y el presupuesto estimado para que el equipo pueda revisar la política.",
  ],
] as const;

export const limitations = [
  "La dificultad solo se estima. Para una tarea nueva, define casos de prueba antes de delegar la ruta.",
  "La calidad depende de la entrada, la familia y la política. Los resultados que afecten a personas pueden necesitar revisión.",
  "Una restricción puede excluir todas las rutas. En ese caso, el diseño devuelve un error explicable.",
] as const;

export const comparison = [
  [
    "Coste",
    "Tarifa del proveedor y sus reintentos",
    "Un perfil de coste para todas las tareas",
    "Ahorro sujeto a reglas y mantenimiento",
    "Coste ligado al ahorro medido",
  ],
  [
    "Mantenimiento",
    "Una integración por proveedor",
    "Un solo cliente y una configuración",
    "Mapas, pruebas y reglas propios",
    "Catálogo y políticas gestionados en el diseño",
  ],
  [
    "Cambio de proveedor",
    "Cambios en clientes o adaptadores",
    "Migración del modelo común",
    "Adaptador definido por el equipo",
    "Selección por políticas",
  ],
  [
    "Control",
    "Ajustes directos del proveedor",
    "Control centrado en un modelo",
    "Control fino por tarea",
    "Restricciones por capacidad y proveedor",
  ],
  [
    "Observabilidad",
    "Trazas por integración",
    "Vista agregada de un modelo",
    "Instrumentación a cargo del equipo",
    "Ruta y coste estimado en la respuesta",
  ],
  [
    "Complejidad",
    "Crece al añadir proveedores",
    "Baja con tareas homogéneas",
    "Crece con el número de reglas",
    "Requiere definir prioridades por tarea",
  ],
] as const;

export const securityPractices = [
  [
    "Claves y permisos",
    "Separa credenciales por proyecto y entorno. Conserva las credenciales de los proveedores en el servidor y asigna permisos por operación.",
  ],
  [
    "Cifrado",
    "Usa conexiones cifradas y cifra los registros que debas conservar. Limita quién puede acceder a las claves y define cómo sustituirlas.",
  ],
  [
    "Retención y registro",
    "Distingue los metadatos de ruta del contenido de cada petición. Conserva la información mínima para diagnóstico y facturación.",
  ],
  [
    "Destinos del procesamiento",
    "El proveedor elegido necesita recibir el contenido que exige la tarea. Antes de activar rutas, se documentarán los destinatarios y el tipo de almacenamiento.",
  ],
] as const;
