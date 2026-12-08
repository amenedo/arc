export const share = "[PORCENTAJE POR DEFINIR]";
export const plans = [
  {
    title: "Pruebas",
    price: "[precio pendiente]",
    description: "Para evaluar el flujo con ejemplos y preparar un conjunto de tareas.",
    audience: "Evaluar",
    support: "[soporte pendiente]",
  },
  {
    title: "Pago por ahorro",
    price: share,
    description: "Coste basado en el ahorro demostrado respecto a una referencia acordada.",
    audience: "Integrar",
    support: "[soporte pendiente]",
  },
  {
    title: "Empresa",
    price: "[precio pendiente]",
    description:
      "Para equipos que necesitan revisar políticas, registros y requisitos de compra con antelación.",
    audience: "Acordar condiciones",
    support: "Contacto",
  },
] as const;
export const pricingQuestions = [
  {
    question: "¿Cómo se mediría el ahorro?",
    answer:
      "Comparando el coste de tareas equivalentes frente a una referencia definida contigo. La comparación debe incluir los reintentos y aplicar los mismos criterios de calidad.",
  },
  {
    question: "¿Qué ocurre si el ahorro es cero?",
    answer:
      "La fórmula de ejemplo no genera una comisión sobre un ahorro nulo o negativo. Ajusta el porcentaje de comisión para comparar distintos escenarios.",
  },
  {
    question: "¿La calculadora incluye facturación real?",
    answer:
      "Usa volúmenes y precios editables para mostrar cómo funciona el cálculo. Los importes no son tarifas ni previsiones.",
  },
] as const;
